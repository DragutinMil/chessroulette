import { useEffect, useRef, useState } from 'react';
import type { ChapterState, UserData } from '../../movex/types';
import TypewriterText from './TypewriterText';
import greenLogo from '../../../../../../components/Logo/assets/Logo_green_small.svg';
import Image from 'next/image';
import { ButtonGreen } from '@app/components/Button/ButtonGreen';
import { parseMessageMoves } from '../../util';
import React from 'react';
import { FreeBoardNotationProps } from '@app/components/FreeBoardNotation';
import type { OpeningBranchMove } from '../../openingDatabase';
import { Paywall } from '@app/components/Paywall/Paywall';
import { useStickToBottom } from '@app/hooks/useStickToBottom';

function renderMarkdownInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**'))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*'))
      return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

type Props = {
  showColorChoice?: boolean;
  onSelectColor?: (color: 'w' | 'b') => void;
  suggestedOpenings?: Array<{
    name: string;
    pgn: string;
    locked?: boolean;
  }> | null;
  onSelectOpening?: (opening: { name: string; pgn: string }) => void;
  onSelectSomethingElse?: () => void;
  freemiumOpenings?: Array<{ name: string; pgn: string }>;
  currentChapterState: ChapterState;
  pulseDot: boolean;
  userData: UserData;
  smallMobile: boolean;
  isMobile?: boolean;
  showOfferMoves: boolean;
  takeBack: () => void;
  playNext: () => void;
  openViewSubscription: () => void;
  onSelectRating: (category: number) => void;
  onSelectLearnMode?: (mode: 'opening' | 'midgame' | 'endgame') => void;
  onHistoryNotationRefocus?: FreeBoardNotationProps['onRefocus'];
  notationHistoryLength?: number;
  suggestedMoves?: Array<{ uci: string; san: string }> | null;
  branchMoves?: Array<OpeningBranchMove & { san: string }> | null;
  onSuggestedMove?: (uci: string) => void;
  visibleSuggestedRows?: number;
  onOtherSuggested?: () => void;
  onSuggestedMoveHover?: (uci: string | null) => void;
  deviatedFromOpening?: boolean;
  onNextVariation?: () => void;
  chatLimitPaywallVisible?: boolean;
  onCloseChatLimitPaywall?: () => void;
};
//console.log('currentChapterState',currentChapterState)

const Conversation = ({
  showColorChoice,
  onSelectColor,
  suggestedOpenings,
  onSelectOpening,
  onSelectSomethingElse,
  freemiumOpenings,
  currentChapterState,
  pulseDot,
  userData,
  showOfferMoves,
  takeBack,
  playNext,
  smallMobile,
  isMobile,
  openViewSubscription,
  onSelectRating,
  onSelectLearnMode,
  onHistoryNotationRefocus,
  notationHistoryLength = 0,
  suggestedMoves,
  branchMoves,
  onSuggestedMove,
  visibleSuggestedRows = 1,
  onOtherSuggested,
  onSuggestedMoveHover,
  deviatedFromOpening,
  onNextVariation,
  chatLimitPaywallVisible,
  onCloseChatLimitPaywall,
}: Props) => {
  const {
    ref: scrollRef,
    onScroll,
    scrollToBottom,
    isStuckToBottom,
  } = useStickToBottom<HTMLDivElement>();
  const branchSectionRef = useRef<HTMLDivElement>(null);
  const [typingDone, setTypingDone] = useState(false);
  const restoreTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setTypingDone(false);
  }, [currentChapterState.messages.length]);

  const handleMoveClick = (uci: string) => {
    setTypingDone(false);
    if (restoreTimerRef.current) clearTimeout(restoreTimerRef.current);
    restoreTimerRef.current = setTimeout(() => setTypingDone(true), 400);
    onSuggestedMove?.(uci);
  };

  const handleTypingStart = () => {
    if (restoreTimerRef.current) {
      clearTimeout(restoreTimerRef.current);
      restoreTimerRef.current = null;
    }
  };

  // dugmad grana se pojave posle kucanja - spusti chat do njih samo ako korisnik nije skrolovao gore
  useEffect(() => {
    if (!typingDone) return;
    requestAnimationFrame(() => {
      if (isStuckToBottom()) scrollToBottom();
    });
  }, [typingDone]);

  const messagesCount = currentChapterState.messages.length;
  const lastMessageContent =
    currentChapterState.messages[messagesCount - 1]?.content;

  // nova poruka uvek spusti na dno; kucanje (TypewriterText) prati dno samo ako korisnik nije skrolovao gore
  useEffect(() => {
    requestAnimationFrame(() => scrollToBottom(true));
  }, [messagesCount, lastMessageContent, pulseDot]);

  const [lockedOpeningClicked, setLockedOpeningClicked] = useState<
    string | null
  >(null);

  return (
    <>
      <div
        ref={scrollRef}
        onScroll={onScroll}
        // Fills whatever space its flex parent gives it (mobile: the rest of
        // the screen below the buttons row; desktop: fixed height) and
        // scrolls internally — the parent no longer scrolls as a page.
        // overscroll-contain: na kraju chata skrol ne prelazi na stranu (iOS je vukao header i tablu)
        className="min-w-0 max-w-full overflow-y-auto overflow-x-hidden overscroll-contain rounded-lg no-scrollbar h-full min-h-0 md:h-[560px] md:flex-1 pt-2"
      >
        {currentChapterState.messages.map((msg, index) => {
          const participant = msg.participantId;
          const isLastMessage =
            index === currentChapterState.messages.length - 1;
          const isLastFromThisParticipant =
            currentChapterState.messages[index + 1]?.participantId !==
            participant;
          const lastMessage =
            currentChapterState.messages[
              currentChapterState.messages.length - 1
            ].content;
          const isSales =
            currentChapterState.messages[
              currentChapterState.messages.length - 1
            ].participantId.includes('sales');

          return (
            <div key={index} className="mb-1 pt-1 text-[15px] md:pt-2 md:mb-2 ">
              {/* CHAT GPT TEXT */}
              {participant.includes('chatGPT123456') ? (
                <div className="flex min-w-0">
                  <div className="hidden md:flex">
                    {isLastFromThisParticipant ? (
                      <Image
                        src={greenLogo}
                        alt="outpost"
                        className="max-w-[28px] md:max-w-[36px]"
                      />
                    ) : (
                      <div className="min-w-[28px] md:min-w-[36px]" />
                    )}
                  </div>

                  <div className="text-white text-sm px-2 md:px-4  flex-1 min-w-0 max-w-md break-words overflow-hidden">
                    {' '}
                    {isLastMessage && typeof lastMessage === 'string' ? (
                      <div>
                        <TypewriterText
                          lastMessage={lastMessage}
                          onSelectRating={onSelectRating}
                          onSelectLearnMode={onSelectLearnMode}
                          scrollToBottom={scrollToBottom}
                          takeBack={takeBack}
                          playNext={playNext}
                          onHistoryNotationRefocus={onHistoryNotationRefocus}
                          notationHistoryLength={notationHistoryLength}
                          onTypingStart={handleTypingStart}
                          onDone={() => setTypingDone(true)}
                        />
                        {isSales && isLastMessage && (
                          <div className="flex  items-center gap-3  md:flex mt-2 flex-wrap">
                            <ButtonGreen
                              onClick={() => {
                                openViewSubscription();
                              }}
                              size="md"
                              className="bg-green-600 w-28 text-black font-semibold "
                              style={{ color: 'black' }}
                            >
                              Subscribe
                            </ButtonGreen>
                            {freemiumOpenings?.map((op) => (
                              <ButtonGreen
                                key={op.name}
                                onClick={() => onSelectOpening?.(op)}
                                size="md"
                                title={op.name}
                                className="min-w-0 max-w-[330px] md:max-w-[380px] font-semibold"
                              >
                                <span className="block truncate">
                                  {op.name}
                                </span>
                              </ButtonGreen>
                            ))}
                          </div>
                        )}

                        {suggestedOpenings?.length &&
                          lastMessage?.includes(
                            'Here are some openings you could try'
                          ) && (
                            <div className="w-full min-w-0 flex flex-wrap animate-fadeIn">
                              {suggestedOpenings.map((op) => (
                                <ButtonGreen
                                  key={op.name}
                                  onClick={() =>
                                    op.locked
                                      ? setLockedOpeningClicked(op.name)
                                      : onSelectOpening?.(op)
                                  }
                                  icon={
                                    op.locked ? 'LockClosedIcon' : undefined
                                  }
                                  size="md"
                                  title={
                                    op.locked
                                      ? `${op.name} — subscribe to unlock`
                                      : op.name
                                  }
                                  className="min-w-0 max-w-[330px] md:max-w-[380px] font-semibold mt-2 px-3 mr-2"
                                >
                                  <span className="block truncate">
                                    {op.name}
                                  </span>
                                </ButtonGreen>
                              ))}
                              <ButtonGreen
                                onClick={onSelectSomethingElse}
                                size="md"
                                className="font-semibold mt-2 px-3 mr-2 whitespace-nowrap border border-dashed"
                              >
                                Something else
                              </ButtonGreen>
                            </div>
                          )}
                        {lastMessage?.includes(
                          "You've completed the opening"
                        ) &&
                          currentChapterState.aiLearn.moves_test.length > 0 &&
                          onNextVariation && (
                            <div className="mt-2 animate-fadeIn">
                              <ButtonGreen
                                onClick={onNextVariation}
                                size="md"
                                className="font-bold px-3 whitespace-nowrap"
                              >
                                Next Variation
                              </ButtonGreen>
                            </div>
                          )}
                        {showColorChoice &&
                          isLastMessage &&
                          currentChapterState.notation.history.length < 1 &&
                          currentChapterState.aiLearn.moves_test.length == 0 &&
                          participant.includes('chatGPT123456') && (
                            <div className="min-w-0 flex flex-wrap gap-2 mt-2 animate-fadeIn">
                              <ButtonGreen
                                onClick={() => onSelectColor?.('w')}
                                size="md"
                                className="font-bold px-3 mr-2 whitespace-nowrap"
                              >
                                White
                              </ButtonGreen>
                              <ButtonGreen
                                onClick={() => onSelectColor?.('b')}
                                size="md"
                                className="font-bold px-3 mr-2 whitespace-nowrap"
                              >
                                Black
                              </ButtonGreen>
                            </div>
                          )}
                      </div>
                    ) : (
                      <div>
                        <p className="text-[14px] text-left break-words leading-relaxed whitespace-pre-line">
                          {typeof msg.content === 'string' &&
                          onHistoryNotationRefocus &&
                          notationHistoryLength > 0
                            ? parseMessageMoves(msg.content).map((seg, i) =>
                                seg.type === 'move' ? (
                                  <button
                                    key={i}
                                    type="button"
                                    className="underline cursor-pointer hover:bg-white/10 rounded px-0.5 -mx-0.5"
                                    onClick={() => {
                                      const pairIndex = Math.min(
                                        seg.moveNumber - 1,
                                        Math.max(0, notationHistoryLength - 1)
                                      );
                                      onHistoryNotationRefocus([
                                        pairIndex,
                                        seg.colorIdx,
                                      ] as Parameters<
                                        FreeBoardNotationProps['onRefocus']
                                      >[0]);
                                    }}
                                  >
                                    {seg.value}
                                  </button>
                                ) : (
                                  <React.Fragment key={i}>
                                    {renderMarkdownInline(seg.value)}
                                  </React.Fragment>
                                )
                              )
                            : renderMarkdownInline(msg.content as string)}
                        </p>
                      </div>
                    )}
                  </div>
                  {/* <div className="w-8 h-8 min-w-8  flex items-center justify-center rounded-full bg-indigo-1600 text-white font-semibold text-sm">
                DM
              </div> */}
                </div>
              ) : (
                <div className="flex justify-end items-center min-w-0 w-full">
                  <div className="mr-4 border-conversation-100 max-w-xs min-w-0 break-words bg-[#111111]/40 text-white  border shadow-green-soft  rounded-[20px]   text-sm ">
                    <p className="flex p-[14px]   justify-start  text-left whitespace-pre-line">
                      {msg.content}
                    </p>
                  </div>
                  {userData.picture ? (
                    <div className="w-9 h-9 min-w-8  flex items-center justify-center rounded-full">
                      <img
                        className="w-9 h-9 min-w-8  flex items-center justify-center rounded-full  object-cover"
                        src={userData.picture}
                        alt="user_picture"
                      />
                    </div>
                  ) : (
                    <div className="w-9 h-9 min-w-8  flex items-center justify-center rounded-full bg-green-500 text-white font-semibold text-sm">
                      {userData.name_first?.slice(0, 1)}
                      {userData.name_last?.slice(0, 1)}
                    </div>
                  )}
                </div>
              )}

              {pulseDot && isLastMessage && !isSales && (
                <div className="flex justify-start items-center mt-4 ">
                  <div className="w-9 h-9 rounded-full items-center flex overflow-hidden ">
                    <Image
                      src={greenLogo}
                      alt="outpost"
                      className="max-w-[28px] md:max-w-[36px]"
                    />
                  </div>

                  <div className="max-w-xs  mr-4 max-w-[80%]  text-white  rounded-xl  py-2 text-sm px-4">
                    <div className="flex items-center pt-2 space-x-1">
                      <span className="w-2 h-2 bg-[#D9D9D9]/20 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="w-2 h-2 bg-[#D9D9D9]/20 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="w-2 h-2 bg-[#D9D9D9]/20 rounded-full animate-bounce"></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        <div className="h-12">
          {typingDone &&
            showOfferMoves &&
            currentChapterState.aiLearn.mode == 'opening' &&
            !deviatedFromOpening &&
            currentChapterState.aiLearn.moves.length > 0 &&
            currentChapterState.aiLearn.moves_test.length == 0 &&
            ((branchMoves && branchMoves.length > 0) ||
              (suggestedMoves && suggestedMoves.length > 0)) && (
              <div
                ref={branchSectionRef}
                className="mb-1 pt-1 text-[15px] md:pt-2  md:mb-2"
              >
                <div className="flex min-w-0">
                  <div className="hidden md:flex">
                    <Image
                      src={greenLogo}
                      alt="outpost"
                      className="max-w-[28px] md:max-w-[36px]"
                    />
                  </div>
                  {/* pb-0.5: overflow-hidden je secao donji border poslednje pilule (zadnje u chatu) */}
                  <div className="text-white text-sm px-2 md:px-4 pb-0.5 flex flex-wrap items-center gap-1 flex-1 min-w-0 max-w-md break-words overflow-hidden">
                    <p className="text-slate-200 mr-2">
                      {branchMoves && branchMoves.length > 1
                        ? 'Choose variation:'
                        : 'Next move:'}
                    </p>

                    {/* Branch mode: colored buttons per variant */}
                    {branchMoves && branchMoves.length > 0 ? (
                      <div className="flex flex-wrap gap-2 animate-fadeIn">
                        {branchMoves.map((bm) => (
                          <button
                            key={bm.uci}
                            type="button"
                            onClick={() => handleMoveClick(bm.uci)}
                            style={{
                              borderColor: bm.colorHex,
                              color: bm.colorHex,
                            }}
                            className=" font-bold px-3 py-1 rounded-2xl border  hover:opacity-80 transition-opacity"
                            title={bm.variantName}
                          >
                            {bm.san}
                            {branchMoves && branchMoves.length > 1 && (
                              <span className="ml-1.5 text-xs font-normal opacity-60">
                                {bm.variantName}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    ) : (
                      /* Regular suggested moves */
                      suggestedMoves &&
                      suggestedMoves.length > 0 && (
                        <div className="flex flex-col gap-2 animate-fadeIn">
                          {(() => {
                            const seenSan = new Set<string>();
                            const uniqueMoves = suggestedMoves.filter((m) => {
                              if (seenSan.has(m.san)) return false;
                              seenSan.add(m.san);
                              return true;
                            });
                            return (
                              <div className="flex">
                                {Array.from(
                                  { length: visibleSuggestedRows },
                                  (_, row) => (
                                    <div
                                      key={row}
                                      className="flex flex-wrap gap-2 mr-2"
                                    >
                                      {uniqueMoves
                                        .slice(row * 3, row * 3 + 3)
                                        .map((m) => (
                                          <ButtonGreen
                                            key={m.uci}
                                            onClick={() =>
                                              handleMoveClick(m.uci)
                                            }
                                            size="md"
                                            className="font-bold  px-3"
                                          >
                                            {m.san}
                                          </ButtonGreen>
                                        ))}
                                    </div>
                                  )
                                )}
                                {visibleSuggestedRows * 3 <
                                  uniqueMoves.length && (
                                  <ButtonGreen
                                    onClick={onOtherSuggested}
                                    size="md"
                                    className="font-bold px-3 ml-2"
                                  >
                                    Other
                                  </ButtonGreen>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}
        </div>
      </div>
      <Paywall
        visible={!!lockedOpeningClicked}
        onClose={() => setLockedOpeningClicked(null)}
        defaultPlan="pro"
        title={
          userData.name_first
            ? `Know your first 10 moves, ${userData.name_first}`
            : `Know your first 10 moves`
        }
        subtitle={
          lockedOpeningClicked
            ? `Master openings and start every game ahead`
            : undefined
        }
      />
      <Paywall
        visible={!!chatLimitPaywallVisible}
        onClose={() => onCloseChatLimitPaywall?.()}
        defaultPlan="starter"
        title="Outposty has more to say"
        subtitle="Unlock unlimited chat with your AI coach"
      />
    </>
  );
};

export default Conversation;
