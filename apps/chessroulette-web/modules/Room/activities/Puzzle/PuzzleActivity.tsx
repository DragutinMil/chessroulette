import { useReducer, useRef, useEffect, useState } from 'react';
import { MovexBoundResourceFromConfig } from 'movex-react';
import {
  ChessFENBoard,
  ShortChessMove,
  getNewChessGame,
  noop,
  swapColor,
} from '@xmatter/util-kit';
import { PanelResizeHandle } from 'react-resizable-panels';
import movexConfig from '@app/movex.config';
import { TabsRef } from '@app/components/Tabs';
import { ResizableDesktopLayout } from '@app/templates/ResizableDesktopLayout';
import { usePuzzleActivitySettings } from './hooks/usePuzzleActivitySettings';
import { getSubscribeInfo } from './util';
import { getProductLabel, isProSubscription } from '@app/modules/User';
import { PuzzleDialogContainer } from './DialogContainer/PuzzleDialogContainer';
import { enqueueMovexUpdate } from './util';
import PuzzleScore from './components/WidgetPanel/PuzzleScore';
import { useIsTablet } from '@app/hooks/useIsTablet';
import {
  PuzzleActivityState,
  findLoadedChapter,
  initialDefaultChapter,
  chessAiMode,
  MovePiece,
} from './movex';

import { WidgetPanel } from './components/WidgetPanel';
import { PuzzleBoard } from './components/PuzzleBoard';
import { RIGHT_SIDE_SIZE_PX } from '../../constants';
import inputReducer, { initialInputState } from './reducers/inputReducer';
import socketUtil from '../../../../socketUtil';

import { InstructorBoard } from './components/InstructorBoard';
import { Square } from 'chess.js';
import { boolean, number } from 'zod';
import { he } from 'date-fns/locale';
import { createSound } from '@app/lib/sound';

type Props = {
  remoteState: PuzzleActivityState['activityState'];
  dispatch?: MovexBoundResourceFromConfig<
    (typeof movexConfig)['resources'],
    'room'
  >['dispatch'];
};

export const PuzzleActivity = ({
  remoteState,
  dispatch: optionalDispatch,
}: Props) => {
  const moveSoundRef = useRef<HTMLAudioElement | null>(null);
  if (!moveSoundRef.current) {
    moveSoundRef.current = createSound('/chessmove.mp3');
  }
  const wrongMoveSoundRef = useRef<HTMLAudioElement | null>(null);
  if (!wrongMoveSoundRef.current) {
    wrongMoveSoundRef.current = createSound('/buzz.flac');
    wrongMoveSoundRef.current.volume = 0.4;
  }
  const dispatch = optionalDispatch || noop;
  const [playerNames, setPlayerNames] = useState(Array<string>);
  const [canFreePlay, setCanFreePlay] = useState(false);
  const [puzzleCounter, setPuzzleCounter] = useState(0);
  // Next Puzzle: ref je trenutna brava za dvoklik, state za dugme/loader u dijalogu
  const [puzzleLoading, setPuzzleLoading] = useState(false);
  const puzzleLoadingRef = useRef(false);
  const [wrongSquare, setWrongSquare] = useState<string | null>(null);
  const { isMobile, isTablet } = useIsTablet();
  const wrongMoveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  // Nelegalan potez - tackice na poljima gde pomerena figura stvarno sme da ode
  const [illegalMoveHint, setIllegalMoveHint] = useState<{
    from: Square;
    targets: Square[];
  } | null>(null);
  const illegalMoveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const [userData, setUserData] = useState({
    name_first: '',
    name_last: '',
    picture: '',
    is_trial: false,
    product_name: '',
    user_id: '',
    puz_rating: '',
    new_product_id: '',
  });
  // const [onChangePuzzleAnimation, setChangePuzzleAnimation] = useState(false);
  const settings = usePuzzleActivitySettings();
  const [inputState, dispatchInputState] = useReducer(
    inputReducer,
    initialInputState
  );

  const currentChapter =
    findLoadedChapter(remoteState) || initialDefaultChapter;

  const tabsRef = useRef<TabsRef>(null);
  useEffect(() => {
    getUserData();
    // socketUtil.connect('puzzle');
    // localStorage.setItem('socket', 'puzzle');

    return () => {
      socketUtil.disconnect();
    };
  }, []);

  const historyBackToStart = async () => {};
  const getUserData = async () => {
    const data = await getSubscribeInfo();
    setUserData({
      name_first: data?.name_first,
      name_last: data?.name_last,
      picture: data?.profile_image_url,
      is_trial: data?.is_trial,
      product_name: data?.product_name,
      user_id: data?.user_id,
      puz_rating: data?.puz_rating,
      new_product_id: data?.new_product_id,
    });
  };
  const onCanPlayChange = (canPlay: boolean) => {
    setCanFreePlay(canPlay);
  };
  const handlePuzzleRequest = () => {
    if (puzzleLoadingRef.current) return;
    puzzleLoadingRef.current = true;
    setPuzzleLoading(true);
    setPuzzleCounter((c) => c + 1);
  };
  const handlePuzzleLoaded = () => {
    puzzleLoadingRef.current = false;
    setPuzzleLoading(false);
  };

  const clearIllegalMoveHint = () => {
    if (illegalMoveTimeoutRef.current)
      clearTimeout(illegalMoveTimeoutRef.current);
    setIllegalMoveHint(null);
  };

  const onIllegalMove = (move: ShortChessMove) => {
    const chess = getNewChessGame({ fen: currentChapter.displayFen });
    const piece = chess.get(move.from);
    const playerColor = settings.isInstructor
      ? swapColor(currentChapter.orientation)
      : currentChapter.orientation;
    // Samo za igraceve figure i kad je on na potezu - tudje figure ne dobijaju hint
    if (!piece || piece.color !== playerColor || chess.turn() !== playerColor)
      return;

    clearIllegalMoveHint();
    const targets = chess
      .moves({ square: move.from, verbose: true })
      .map((m) => m.to);
    setIllegalMoveHint({ from: move.from, targets });
    illegalMoveTimeoutRef.current = setTimeout(
      () => setIllegalMoveHint(null),
      2500
    );
    if (wrongMoveSoundRef.current) {
      wrongMoveSoundRef.current.currentTime = 0;
      wrongMoveSoundRef.current.play().catch(() => {});
    }
  };

  return (
    <ResizableDesktopLayout
      mobileScrollable={isTablet}
      rightSideSize={RIGHT_SIDE_SIZE_PX}
      mainComponent={({ boardSize }) => (
        <>
          <div>
            <PuzzleDialogContainer
              onMessage={async (payload) =>
                await enqueueMovexUpdate(() =>
                  dispatch({
                    type: 'loadedChapter:writeMessage',
                    payload: payload,
                  })
                )
              }
              onPuzzleMove={async (payload) => {
                moveSoundRef.current?.play();
                await enqueueMovexUpdate(() =>
                  dispatch({ type: 'loadedChapter:addPuzzleMove', payload })
                );
              }}
              addChessAi={async (payload: chessAiMode) =>
                await enqueueMovexUpdate(() =>
                  dispatch({
                    type: 'loadedChapter:setPuzzleMoves',
                    payload: payload as chessAiMode,
                  })
                )
              }
              newPuzzleRequest={handlePuzzleRequest}
              puzzleLoading={puzzleLoading}
              canFreePlay={canFreePlay}
              currentChapter={currentChapter}
              isPro={isProSubscription(getProductLabel(userData))}
            />
            <div className="scroll-overflow">
              {currentChapter.chessAiMode.mode !== 'review' && (
                <div
                  className={`block ${
                    !isMobile && !isTablet && 'md:hidden'
                  } mb-2  ${!isTablet && '-mt-2'}`}
                >
                  <PuzzleScore
                    isTablet={isTablet}
                    chessAiMode={currentChapter.chessAiMode}
                    puzzle_rating={userData.puz_rating}
                  />
                </div>
              )}
              <div
                // key menja se tacno kad tabla prvi put dobije stvarnu velicinu (0 -> merena
                // vrednost), sto forsira svez DOM mount i pusta animate-fadeIn bas u tom trenutku
                // - umesto da se tabla naglo "pojavi"/poskoci kad ResizableDesktopLayout izmeri kontejner
                key={
                  boardSize > 0 ? 'puzzle-board-ready' : 'puzzle-board-loading'
                }
                className={`${
                  isTablet && 'relative  mt-4 mb-4 flex justify-center'
                } ${boardSize > 0 ? 'animate-fadeIn' : ''} `}
              >
                <PuzzleBoard
                  sizePx={isTablet ? boardSize + 25 : boardSize}
                  //  sizePx={boardSize}
                  // onChangePuzzleAnimation={onChangePuzzleAnimation}
                  {...currentChapter}
                  squareRenderer={({ square, children }) => {
                    if (wrongSquare !== square)
                      return null as unknown as React.JSX.Element;
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                        }}
                      >
                        {children}
                        <svg
                          viewBox="0 0 100 100"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            pointerEvents: 'none',
                          }}
                        >
                          <line
                            x1="18"
                            y1="18"
                            x2="82"
                            y2="82"
                            stroke="#f2358d"
                            strokeWidth="14"
                            strokeLinecap="round"
                          />
                          <line
                            x1="82"
                            y1="18"
                            x2="18"
                            y2="82"
                            stroke="#f2358d"
                            strokeWidth="14"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    );
                  }}
                  orientation={
                    // The instructor gets the opposite side as the student (so they can play together)
                    settings.isInstructor
                      ? swapColor(currentChapter.orientation)
                      : currentChapter.orientation
                  }
                  onFlip={() => {
                    dispatch({
                      type: 'loadedChapter:setOrientation',
                      payload: { color: swapColor(currentChapter.orientation) },
                    });
                  }}
                  onIllegalMove={onIllegalMove}
                  hintSquares={illegalMoveHint?.targets}
                  hintFromSquare={illegalMoveHint?.from}
                  onMove={async (payload) => {
                    clearIllegalMoveHint();
                    if (currentChapter.chessAiMode.mode === 'puzzle') {
                      const move = payload.from + payload.to;
                      const expectedMove =
                        currentChapter.chessAiMode.moves[
                          currentChapter.chessAiMode.goodMoves
                        ];
                      if (!expectedMove?.includes(move)) {
                        if (wrongMoveTimeoutRef.current)
                          clearTimeout(wrongMoveTimeoutRef.current);
                        setWrongSquare(payload.to);
                        wrongMoveTimeoutRef.current = setTimeout(
                          () => setWrongSquare(null),
                          700
                        );
                        if (wrongMoveSoundRef.current) {
                          wrongMoveSoundRef.current.currentTime = 0;
                          wrongMoveSoundRef.current.play().catch(() => {});
                        }
                        await enqueueMovexUpdate(() =>
                          dispatch({
                            type: 'loadedChapter:addPuzzleMove',
                            payload,
                          })
                        );
                        return;
                      }
                      moveSoundRef.current?.play();
                      await enqueueMovexUpdate(() =>
                        dispatch({
                          type: 'loadedChapter:addPuzzleMove',
                          payload,
                        })
                      );
                    } else if (currentChapter.chessAiMode.mode === 'review') {
                      await enqueueMovexUpdate(() =>
                        dispatch({ type: 'loadedChapter:addMove', payload })
                      );
                    } else if (
                      (currentChapter.notation.focusedIndex[0] !==
                        currentChapter.notation.history?.length - 1 ||
                        currentChapter.notation.focusedIndex[1] !==
                          currentChapter.notation.history[
                            currentChapter.notation.history.length - 1
                          ]?.length -
                            1) &&
                      currentChapter.notation.history.length !== 0
                    ) {
                      return;
                    } else {
                      await enqueueMovexUpdate(() =>
                        dispatch({ type: 'loadedChapter:addMove', payload })
                      );
                    }

                    // TODO: This can be returned from a more internal component
                    return true;
                  }}
                  onArrowsChange={(payload) => {
                    // console.log('arrow karioka');
                    // dispatch({ type: 'loadedChapter:setArrows', payload });
                  }}
                  onCircleDraw={(tuple) => {
                    dispatch({
                      type: 'loadedChapter:drawCircle',
                      payload: tuple,
                    });
                  }}
                  onClearCircles={() => {
                    dispatch({ type: 'loadedChapter:clearCircles' });
                  }}
                  onClearBoard={() => {
                    dispatch({
                      type: 'loadedChapter:updateFen',
                      payload: ChessFENBoard.ONLY_KINGS_FEN,
                    });
                  }}
                  onResetBoard={() => {
                    dispatch({
                      type: 'loadedChapter:updateFen',
                      payload: ChessFENBoard.STARTING_FEN,
                    });
                  }}
                  onBoardEditor={() => {
                    dispatchInputState({
                      type: 'activate',
                      payload: {
                        isBoardEditorShown: true,
                        chapterState: currentChapter,
                      },
                    });
                    tabsRef.current?.focusByTabId('chapters', 2);
                  }}
                  rightSideClassName="flex-1"
                  rightSideComponent={
                    <>
                      <div className="relative flex flex-1 flex-col items-center justify-center">
                        <PanelResizeHandle
                          className="w-1 h-20 rounded-lg bg-slate-600"
                          title="Resize"
                        />
                      </div>
                      <div className="flex-1" />
                    </>
                  }
                />
              </div>
            </div>
          </div>
        </>
      )}
      rightComponent={
        <div className="flex flex-col flex-1 min-h-0 gap-4 max-h-screen ">
          {/* <div className="overflow-hidden  rounded-lg shadow-2xl mb-4">
            <img
              src="https://outpostchess.fra1.digitaloceanspaces.com/bfce3526-2133-4ac5-8b16-9c377529f0b6.jpg"
              alt=""
            />
          </div> */}
          {inputState.isActive && (
            <div className="flex gap-2">
              <span className="capitalize">Editing</span>
              <span className="font-bold">
                "{inputState.chapterState.name}"
              </span>
            </div>
          )}
          <WidgetPanel
            onTakeBack={async (payload) => {
              await enqueueMovexUpdate(() =>
                dispatch({
                  type: 'loadedChapter:takeBack',
                  payload,
                })
              );
            }}
            onMove={async (payload) => {
              moveSoundRef.current?.play();
              await enqueueMovexUpdate(() =>
                dispatch({ type: 'loadedChapter:addMove', payload })
              );
            }}
            onPuzzleMove={async (payload) => {
              moveSoundRef.current?.play();
              await enqueueMovexUpdate(() =>
                dispatch({ type: 'loadedChapter:addPuzzleMove', payload })
              );
            }}
            addChessAi={async (payload: chessAiMode) =>
              await enqueueMovexUpdate(() =>
                dispatch({
                  type: 'loadedChapter:setPuzzleMoves',
                  payload: payload as chessAiMode,
                })
              )
            }
            onCircleDraw={async (tuple) => {
              await enqueueMovexUpdate(() =>
                dispatch({
                  type: 'loadedChapter:drawCircle',
                  payload: tuple,
                })
              );
            }}
            onArrowsChange={async (payload) => {
              // console.log('payload arr', payload);
              await enqueueMovexUpdate(() =>
                dispatch({ type: 'loadedChapter:setArrows', payload })
              );
            }}
            onMessage={async (payload) =>
              await enqueueMovexUpdate(() =>
                dispatch({ type: 'loadedChapter:writeMessage', payload })
              )
            }
            puzzleCounter={puzzleCounter}
            onPuzzleLoaded={handlePuzzleLoaded}
            onCanPlayChange={(payload) => onCanPlayChange(payload)}
            historyBackToStart={historyBackToStart}
            userData={userData}
            playerNames={playerNames}
            currentChapterState={currentChapter}
            chaptersMap={remoteState?.chaptersMap || {}}
            chaptersMapIndex={remoteState?.chaptersIndex || 0}
            ref={tabsRef}
            isInstructor={settings.isInstructor}
            showEngine={settings.showEngine}
            onHistoryNotationRefocus={async (payload) => {
              await enqueueMovexUpdate(() =>
                dispatch({
                  type: 'loadedChapter:focusHistoryIndex',
                  payload,
                })
              );
            }}
            onHistoryNotationDelete={async (payload) => {
              await enqueueMovexUpdate(() =>
                dispatch({
                  type: 'loadedChapter:deleteHistoryMove',
                  payload,
                })
              );
            }}
            onImport={async (payload) => {
              // TODO: This is retarded - having to check and then send the exact same thing :)
              if (payload.type === 'FEN') {
                await enqueueMovexUpdate(() =>
                  dispatchInputState({ type: 'import', payload })
                );
              } else {
                await enqueueMovexUpdate(() =>
                  dispatchInputState({ type: 'import', payload })
                );
              }
            }}
            onQuickImport={(input) => {
              dispatch({
                type: 'loadedChapter:import',
                payload: { input },
              });
            }}
          />
        </div>
      }
    />
  );
};
