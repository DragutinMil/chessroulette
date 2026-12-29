import { DispatchOf, DistributivePick } from '@xmatter/util-kit';
import { useEffect, useState, useRef } from 'react';
import { GameNotationWidget } from '@app/modules/Game/widgets';
import { UserId, UsersMap } from '@app/modules/User';
import { ResizableDesktopLayout } from '@app/templates/ResizableDesktopLayout';
import { PlayContainer, PlayerContainerProps } from './Play/PlayContainer';
import { MatchActions, MatchState } from './movex';
import { MatchProvider } from './providers';
import { findIfBots } from './utils';
import { getMakeFakeName, getUserInfo, getBotRating } from './utils';
import { VideoCameraIcon } from '@heroicons/react/24/solid';
import { useIsTablet } from '@app/hooks/useIsTablet';
import {
  MatchStateDialogContainer,
  MatchStateDisplayContainer,
} from './containers';
import { PlayControlsContainer } from './Play/containers';
import { PeerToPeerCameraWidget } from '../PeerToPeer';
import { ChatWidget } from './widgets/ChatWidget';
import { useMatchViewState } from './hooks/useMatch';
import { useCurrentOrPrevMatchPlay } from './Play/hooks';
import { usePlayActionsDispatch } from './Play/hooks';
import { FreeBoardNotation } from '@app/components/FreeBoardNotation';
import socketUtil from '../../socketUtil';
import { ActiveBot } from '@app/modules/Match/movex/types';
import {
  botSendRematchOffer,
  botRejectDrawOffer,
  onTakeBackOfferBot,
  botTalkInitiation,
  botAcceptRematchOffer,
} from './bots/botActions';
import { noop } from '@xmatter/util-kit';
import { useGame } from '../Game/hooks';
import { getIsFirstGame, getLossPaywallKind } from './utilsOutpost';

type Props = DistributivePick<
  PlayerContainerProps,
  'rightSideClassName' | 'rightSideComponent' | 'rightSideSizePx'
> & {
  rightSideSizePx: NonNullable<PlayerContainerProps['rightSideSizePx']>; // re-enforcing this
  match: NonNullable<MatchState>;
  userId: UserId;
  participants?: UsersMap;
  dispatch: DispatchOf<MatchActions>;
  inviteLink?: string;
};

export const MatchContainer = ({
  match,
  userId,
  inviteLink,
  participants,
  dispatch,
  ...boardProps
}: Props) => {
  const [activeWidget, setActiveWidget] = useState<'chat' | 'camera'>('chat');
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

  return (
    <MatchProvider match={match} userId={userId} dispatch={dispatch}>
      <MatchContainerInner
        match={match}
        userId={userId}
        inviteLink={inviteLink}
        participants={participants}
        dispatch={dispatch}
        activeWidget={activeWidget}
        setActiveWidget={setActiveWidget}
        isMobileChatOpen={isMobileChatOpen}
        setIsMobileChatOpen={setIsMobileChatOpen}
        {...boardProps}
      />
    </MatchProvider>
  );
};

const MatchContainerInner = ({
  match,
  userId,
  inviteLink,
  participants,
  dispatch,
  activeWidget,
  setActiveWidget,
  isMobileChatOpen,
  setIsMobileChatOpen,
  ...boardProps
}: Props & {
  activeWidget: 'chat' | 'camera';
  setActiveWidget: (widget: 'chat' | 'camera') => void;
  isMobileChatOpen: boolean;
  setIsMobileChatOpen: (open: boolean) => void;
}) => {
  const { match: matchState } = useMatchViewState();
  const { playersBySide, canUserPlay } = useCurrentOrPrevMatchPlay();
  const dispatchPlay = usePlayActionsDispatch();
  const { displayState, actions } = useGame();
  const [cameraExpanded, setCameraExpanded] = useState(false);
  //const [cameraVisible, setCameraVisible] = useState(true);
  const [camera, setCamera] = useState(true);
  const [cameraOnAgain, setCameraOnAgain] = useState(false);
  const [botTalkInitiated, setBotTalkInitiated] = useState(false);
  const [userRating, setUserRating] = useState<number | undefined>();
  const [botRating, setBotRating] = useState<number>();
  const { isMobile, isTablet } = useIsTablet();
  const [stopEngineMove, setStopEngineMove] = useState(false);
  const lastTakebackHandledAtRef = useRef<number>(0);
  const lastProcessedTimestamp = useRef<number | null>(null);
  // jedno bot prihvatanje rematcha po sobi - inace svaka nova ponuda pravi jos jedan challenge
  const rematchAcceptInFlightRef = useRef(false);
  // svez offer za proveru u trenutku slanja (bot prihvata posle delay-a i HTTP poziva)
  const latestRematchOfferRef = useRef(match?.endedGames[0]?.offers[0]);
  latestRematchOfferRef.current = match?.endedGames[0]?.offers[0];
  // svez offer tekuce partije za proveru pre bot odgovora na takeback
  const latestGameOfferRef = useRef(match?.gameInPlay?.offers.at(-1));
  latestGameOfferRef.current = match?.gameInPlay?.offers.at(-1);
  const isSameTakebackPending = (offer: { timestamp?: number }) => () => {
    const current = latestGameOfferRef.current;
    return (
      current?.type === 'takeback' &&
      current.status === 'pending' &&
      current.timestamp === offer.timestamp
    );
  };
  //const [offersWithChatBot, setOffersWithChatBot] = useState('');

  const [activeBot, setActiveBot] = useState<ActiveBot>();
  const [oponentColor, setOponentColor] = useState<string>();
  const { userAsPlayer } = useMatchViewState();

  // const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Resize i socket connection

  const playerNames = playersBySide
    ? {
        [playersBySide.home.id]:
          playersBySide.home.displayName || activeBot?.name || 'Player 1',
        [playersBySide.away.id]:
          playersBySide.away.displayName || activeBot?.name || 'Player 2',
      }
    : {};

  const [isChatEnabled, setIsChatEnabled] = useState(() => {
    const savedState = localStorage.getItem(`chessroulette-chat-enabled`);
    return savedState === null ? true : savedState === 'true';
  });

  const handleSendMessage = (
    content: string,
    responseId?: string,
    senderId?: string
  ) => {
    // da povuce istoriju neophodno je da ide bez id prva poruka

    dispatch({
      type: 'play:sendMessage',
      payload: {
        senderId: senderId || userId,
        content,
        timestamp: Date.now(),
        responseId: responseId,
      },
    });
  };

  useEffect(() => {
    if (isMobileChatOpen === false && isMobile) {
      setActiveWidget('camera');
      localStorage.setItem('chessroulette-active-widget', 'camera');
      return;
    }
    localStorage.setItem('chessroulette-active-widget', activeWidget);
    // isMobile je false na prvom renderu (useIsTablet), bez njega u deps mobile ostaje na 'chat' i badge nepročitanih ne radi
  }, [activeWidget, isMobileChatOpen, isMobile]);

  useEffect(() => {
    localStorage.setItem(
      `chessroulette-chat-enabled`,
      isChatEnabled.toString()
    );
  }, [isChatEnabled]);

  const handleToggleChat = (enabled: boolean) => {
    // dodatna logika po potrebi
  };
  const cameraOff = () => {
    setCameraExpanded(false);
    setTimeout(() => {
      setCamera(false);
      setCameraOnAgain(false);
    }, 200);
  };
  
  useEffect(() => {
    if (isMobile) {
      setCamera(false);
    }
    if (match) {
      const bot = findIfBots(match?.challengee.id, match?.challenger.id);
      
      if (bot) {
        if (bot.botType !== 'basic') {
          const botData = async () => {
            const players = await getBotRating();

            const rating = Number(
              players?.find((player: any) => player.user_id === bot.id)?.rejting
            );

            setBotRating(rating);
          };
          botData();
        }

        if (bot.id == 'TbN0mQQJy8s2-') {
          const botFakeGuest = getMakeFakeName();
          setActiveBot(botFakeGuest);
        } else {
          setActiveBot(bot);
        }
        // console.log('bot', activeBot);
        if (bot.botType == 'matchFake') {
          const userData = async () => {
            if (playersBySide?.home?.rating) {
              setUserRating(Number(playersBySide?.home?.rating));
            } else {
              const data = await getUserInfo();
              setUserRating(data?.rejting);
            }
          };
          userData();
        }

        if (match.gameInPlay?.players.w === bot.id) {
          setOponentColor('black');
        } else {
          setOponentColor('white');
        }
      }
      const Socketinitiation = async () => {
        if (userAsPlayer) {
          if (bot) {
            await socketUtil.connect('playingbot');
          } else {
            await socketUtil.connect('playing');
          }
        }
      };

      Socketinitiation();
      // matchInitialization()
    }

    return () => {
      socketUtil.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!activeBot) {
      return;
    }
    if (activeBot?.botType !== 'botelja') {
      return;
    }
    // Yuki ne zapocinje razgovor, odgovara samo kad mu neko pise
    if (activeBot.id == 'zldVhT0HMLRc1000' || activeBot.id == '_TjQM58i13jmm000') {
      return;
    }

    if (
      isPlayer &&
      match.gameInPlay &&
      match.messages.length == 0 &&
      match.gameInPlay.pgn.length > 15 &&
      match.gameInPlay.pgn.length < 19 &&
      !botTalkInitiated
      //  || (match.gameInPlay &&
      // match.messages.length == 0)
    ) {
      setBotTalkInitiated(true);
      botTalkInitiation(
        dispatch,
        activeBot,
        match.messages,
        match.gameInPlay.pgn,
        oponentColor
      );
    }
  }, [match.gameInPlay?.pgn]);

  useEffect(() => {
    if (!activeBot || activeBot?.botType !== 'botelja') {
      return;
    }
    const offer = match?.gameInPlay?.offers.at(-1);
    if (
      offer?.type === 'draw' &&
      match.gameInPlay &&
      offer.status === 'pending'
    ) {
      botRejectDrawOffer(
        dispatch,
        activeBot,
        match.messages,
        match.gameInPlay.pgn,
        1000,
        true
      );
    } else if (offer?.type === 'takeback' && offer.status === 'pending') {
      const now = Date.now();
      if (now - lastTakebackHandledAtRef.current < 1000) {
        return;
      }
      lastTakebackHandledAtRef.current = now;
      onTakeBackOfferBot(dispatch, 1500, true, isSameTakebackPending(offer));
      setStopEngineMove(true);
      setTimeout(() => {
        setStopEngineMove(false);
      }, 2000);
    }
    if (match.status === 'complete' && isPlayer) {
      const sendRematchOffer = () =>
        botSendRematchOffer(
          dispatch,
          activeBot.id,
          1000,
          match?.messages[match.messages.length - 1]?.responseId
        );
      const myRole =
        userId === match.challenger.id ? 'challenger' : 'challengee';
      const iLostMatch = !!match.winner && match.winner !== myRole;
      if (!iLostMatch) {
        // posle prve partije bot ne nudi rematch - ponuda bi sakrila dijalog sa review dugmetom
        getIsFirstGame().then((isFirstGame) => {
          if (!isFirstGame) {
            sendRematchOffer();
          }
        });
      } else {
        // ako posle poraza ide paywall, bot ne nudi rematch - inace iskaču jedan preko drugog
        getLossPaywallKind().then((lossPaywallKind) => {
          if (!lossPaywallKind) {
            sendRematchOffer();
          }
        });
      }
    }
  }, [match.gameInPlay?.offers, match.status]);

  useEffect(() => {
    if (!activeBot || activeBot?.botType !== 'matchFake') {
      return;
    }
    const offer = match?.gameInPlay?.offers.at(-1);
    if (offer?.type === 'takeback' && offer.status === 'pending') {
      console.log('activeBot?.botType trtrr', activeBot?.botType);
      onTakeBackOfferBot(dispatch, 1000, false, isSameTakebackPending(offer));
    }
    if (
      offer?.type === 'draw' &&
      match.gameInPlay &&
      offer.status === 'pending'
    ) {
      botRejectDrawOffer(
        dispatch,
        activeBot,
        match.messages,
        match.gameInPlay.pgn,
        1000,
        false
      );
    }
  }, [match.gameInPlay?.offers]);

  useEffect(() => {
    if (
      !activeBot ||
      (activeBot?.botType !== 'botelja' && activeBot?.botType !== 'matchFake')
    ) {
      return;
    }
    const offer = match?.endedGames[0]?.offers[0];
    if (offer) {
      if (!offer?.timestamp) return;
      const currentSecond = Math.floor(offer.timestamp / 1000);

      const lastSecond = lastProcessedTimestamp.current
        ? Math.floor(lastProcessedTimestamp.current / 1000)
        : null;

      if (lastSecond === currentSecond) {
        return;
      }
      lastProcessedTimestamp.current = offer.timestamp;
      if (
        (offer && activeBot?.id == offer?.byPlayer) ||
        offer?.byPlayer.length == 16
      ) {
        return;
      }

      if (offer.status === 'pending' && offer.type === 'rematch') {
        if (rematchAcceptInFlightRef.current) return;
        rematchAcceptInFlightRef.current = true;
        const offerTimestamp = offer.timestamp;
        console.log('prihvata rematch');
        botAcceptRematchOffer(
          dispatch,
          1000,
          () =>
            latestRematchOfferRef.current?.status === 'pending' &&
            latestRematchOfferRef.current?.timestamp === offerTimestamp,
          (accepted) => {
            // ako nije prihvaceno (ponuda povucena), nova ponuda sme ponovo da se obradi
            if (!accepted) rematchAcceptInFlightRef.current = false;
          }
        );
      }
    }
  }, [match.endedGames[0]?.offers]);

  const isPlayer = canUserPlay && playersBySide?.home.id;
  return (
    <>
      <div
        className={`flex flex-col flex-1 min-h-0 gap-4 w-full ${
          isMobile && 'md:w-1/2'
        }   ${!isTablet && !isMobile && 'hidden'} ${
          isTablet && 'relative px-4 bottom-2'
        }   ${!isTablet && 'mt-4'} relative  z-[40]`}
      >
        <div
          className={`flex flex-row md:flex-col w-full ${
            isMobile && 'md:w-1/2'
          } `}
        >
          <div className={`w-full ${isMobile && 'md:w-1/2'} mr-0 md:mr-0 `}>
            <MatchStateDisplayContainer
              activeBot={activeBot?.name}
              botRating={botRating}
              isPlayer={isPlayer}
              participants={participants}
              isMobile={isMobile ?? undefined}
            />
          </div>
        </div>
      </div>

      <ResizableDesktopLayout
        mainComponent={({ boardSize }) => (
          <div
            className={` w-max[full] md:w-max[3/4] mr-0 ${isTablet && 'px-4'} `}
          >
            <PlayContainer
              // remount tek na startu nove partije, ne na kraju (inace se matni potez vrati pa animira)
              key={match.endedGames.length + (match.gameInPlay ? 1 : 0)}
              botType={activeBot?.botType}
              userRating={userRating}
              botId={activeBot?.id}
              sizePx={boardSize}
              stopEngineMove={stopEngineMove}
              overlayComponent={
                isPlayer && (
                  <MatchStateDialogContainer
                    activeBot={activeBot}
                    isMobile={isMobile ?? undefined}
                    inviteLink={inviteLink}
                  />
                )
              }
              {...boardProps}
            />
          </div>
        )}
        rightSideSize={boardProps.rightSideSizePx}
        rightComponent={
          !isTablet && (
            <div className="flex flex-col flex-1 min-h-0 gap-4 w-full ">
              <div className="flex flex-row md:flex-col w-full">
                <div className="hidden md:block md:w-full mr-0 md:ml-0">
                  <MatchStateDisplayContainer
                    activeBot={activeBot?.name}
                    botRating={botRating}
                    isPlayer={isPlayer}
                    participants={participants}
                    isMobile={isMobile ?? undefined}
                  />
                </div>
              </div>

              {/* Desktop Chat Widget */}

              <div className="w-full hidden md:flex flex-1 min-h-0 w-full relative">
                {(activeWidget === 'chat' && activeBot) ||
                activeBot?.botType == 'botelja' ||
                activeBot?.botType == 'matchFake' ||
                (!activeBot && isPlayer) ? (
                  <div className="w-full hidden md:flex flex-1 min-h-0 w-full relative">
                    {(activeBot?.botType == 'botelja' ||
                      activeBot?.botType == 'matchFake' ||
                      !activeBot) &&
                      !isMobileChatOpen &&
                      !isMobile &&
                      !isTablet &&
                      isPlayer && (
                        <ChatWidget
                          pgn={
                            matchState?.gameInPlay?.pgn ||
                            matchState?.endedGames[0]?.pgn ||
                            ''
                          }
                          messages={matchState?.messages || []}
                          currentUserId={userId}
                          activeBot={activeBot}
                          playerNames={playerNames}
                          oponentColor={oponentColor}
                          onSendMessage={handleSendMessage}
                          otherPlayerChatEnabled={true}
                        />
                      )}

                    {/* slika bota - ostaje i dok je kamera iskljucena */}
                    {!!activeBot &&
                      activeBot?.botType !== 'botelja' &&
                      activeBot?.botType !== 'matchFake' &&
                      isPlayer &&
                      !isMobile && (
                        <div className="hidden md:block absolute z-20 inset-0 w-full h-full z-[51] rounded-lg overflow-hidden">
                          <PeerToPeerCameraWidget activeBot={activeBot} />
                        </div>
                      )}

                    {/* kamera igraca privremeno iskljucena - vidi config.CAMERA_ON
                    <div
                      className={`
                      hidden md:block absolute z-20  cursor-pointer transition-all duration-300 ease-in-out
                      rounded-lg  overflow-hidden
                      ${
                        cameraExpanded ||
                        (activeBot &&
                          activeBot?.botType !== 'botelja' &&
                          activeBot?.botType !== 'matchFake')
                          ? 'inset-0 w-full h-full z-[51]'
                          : 'top-1 right-1  w-2/5'
                      }
                    `}
                    >
                      {activeBot?.botType !== 'botelja' &&
                        activeBot?.botType !== 'matchFake' &&
                        isPlayer &&
                        !isMobile && (
                          <div>
                            <div
                              className={`
                       ${
                         camera
                           ? 'opacity-100 z-10'
                           : 'opacity-0 pointer-events-none -z-10'
                       }
                      }
                    `}
                            >
                              <PeerToPeerCameraWidget
                                cameraOnAgain={cameraOnAgain}
                                activeBot={activeBot}
                                onDisableCamera={() => cameraOff()}
                                camera={camera}
                                onToggleExpand={() =>
                                  setCameraExpanded((p) => !p)
                                }
                                isExpanded={cameraExpanded}
                              />
                            </div>

                            <button
                              onClick={() => {
                                setCamera(true);
                                setCameraOnAgain(true);
                              }}
                              className={` ${
                                camera
                                  ? 'opacity-0 pointer-events-none -z-10'
                                  : 'opacity-100 z-10'
                              }
                                                        absolute  left-[82%] h-8  bg-black/50 text-white rounded-md p-1 hover:opacity-70
                                                        top-1   hover:rounded-xl
                                                      `}
                            >
                              <VideoCameraIcon className="h-5 w-5" />
                            </button>
                          </div>
                        )}
                    </div>
                    */}
                  </div>
                ) : !isPlayer ? (
                  <div>
                    {/* kamera gledaoca privremeno iskljucena - vidi config.CAMERA_ON */}
                    {/* <PeerToPeerCameraWidget /> */}
                  </div>
                ) : (
                  // classic bot players
                  !isMobile &&
                  canUserPlay && (
                    <div className="w-1/2  md:w-full h-full overflow-hidden  rounded-lg shadow-2xl  ">
                      <PeerToPeerCameraWidget activeBot={activeBot} />
                    </div>
                  )
                )}
              </div>

              <div className="w-full pl-2 pr-2 md:pl-0 md:pr-0 pt-2 pb-0 flex flex-col md:gap-2 gap-2 md:flex-1 min-h-0 rounded-lg shadow-2xl  overflow-y-scroll no-scrollbar fixed bottom-1 left-0 right-0 md:relative md:bottom-auto md:left-auto md:right-auto ">
                {((match.gameInPlay?.status !== 'idling' &&
                  match.gameInPlay?.status !== 'pending') ||
                  !isMobile) && (
                  <div
                    style={{
                      backgroundImage:
                        'radial-gradient(61.84% 61.84% at 50% 131.62%, rgba(5, 135, 44, 0.2) 0%, rgb(1, 33, 11) 100%)',
                      height: isMobile ? '52px' : isPlayer ? '290px' : '100%',
                      minHeight: isMobile ? '52px' : '202px',
                      width: '100%',
                    }}
                    className="overflow-x-auto  md:overflow-x-hidden md:flex rounded-lg md:mb-0 mb-1 border border-conversation-100 md:p-4 p-2 overflow-scroll no-scrollbar w-full"
                  >
                    {isMobile !== null && (
                      <FreeBoardNotation
                        isMobile={isMobile}
                        history={displayState.history}
                        playersBySide={playersBySide}
                        playerNames={[
                          playersBySide?.home.displayName ||
                            activeBot?.name ||
                            'Player 1',
                          playersBySide?.away.displayName ||
                            activeBot?.name ||
                            'Player 2',
                        ]}
                        focusedIndex={displayState.focusedIndex}
                        onDelete={noop}
                        onRefocus={actions.onRefocus}
                      />
                    )}
                  </div>
                )}
                {isMobile !== null && (
                  <PlayControlsContainer
                    activeWidget={activeWidget}
                    isMobile={isMobile}
                    setActiveWidget={(widget) => {
                      setActiveWidget(widget);
                      if (widget === 'chat') setIsMobileChatOpen(true);
                    }}
                  />
                )}
              </div>
            </div>
          )
        }
      />

      {isPlayer && isMobileChatOpen && !isTablet && (
        <div className="md:hidden fixed inset-0 z-50 bg-[#01210b] flex flex-col">
          <div className="flex-1 overflow-hidden">
            <ChatWidget
              pgn={
                matchState?.gameInPlay?.pgn ||
                matchState?.endedGames[0]?.pgn ||
                ''
              }
              messages={matchState?.messages || []}
              currentUserId={userId}
              oponentColor={oponentColor}
              activeBot={activeBot}
              playerNames={playerNames}
              onSendMessage={handleSendMessage}
              otherPlayerChatEnabled={true}
              onClose={() => setIsMobileChatOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
};
