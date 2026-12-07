import {
  ChessFENBoard,
  FreeBoardHistory,
  getNewChessGame,
  localChessMoveToChessLibraryMove,
  isValidPgn,
  FBHHistory,
} from '@xmatter/util-kit';
import { Chapter, ChapterState, ReviewActivityState } from './types';
import {
  FBHIndexMovePosition,
  FBHRecursiveIndexes,
} from 'util-kit/src/lib/FreeBoardHistory/types';
import { initialChapterState, initialDefaultChapter } from './state';
import {
  ActivityActions,
  ActivityState,
  initialActivityState,
} from '../../movex';
import { MovexReducer } from 'movex-core-util';

import { ChessRouler } from 'util-kit/src/lib/ChessRouler';
import { logsy } from '@app/lib/Logsy';

// reducer radi i u browseru i na Movex serveru - Math.random bi dao razlicit checksum i resync; bira se po broju poruka
const pickResponse = <T,>(responses: T[], messages: unknown[]): T =>
  responses[messages.length % responses.length];

export const findLoadedChapter = (
  activityState: ReviewActivityState['activityState']
): Chapter | undefined =>
  activityState.chaptersMap[activityState.loadedChapterId];

export const reducer: MovexReducer<ActivityState, ActivityActions> = (
  prev: ActivityState = initialActivityState,
  action: ActivityActions
): ActivityState => {
  if (prev.activityType !== 'review') {
    return prev;
  }
  // console.log('review', action);
  if (action.type === 'loadedChapter:takeBack') {
    const prevChapter = findLoadedChapter(prev.activityState);
    if (!prevChapter) {
      console.error('The chapter wasnt found');
      return prev;
    }
    let newHistory = prevChapter.notation.history.map((inner) => [...inner]);
    const [row, col] = prevChapter.notation.focusedIndex;

    const safeRow = Math.max(0, Math.min(row, newHistory.length - 1));
    const safeCol = Math.max(0, Math.min(col, newHistory[safeRow]?.length - 1));

    if (safeRow === 0 && safeCol === 0) {
      newHistory.pop();
    } else if (safeCol === 0) {
      newHistory.pop();
      newHistory.at(-1)?.pop();
    } else if (safeCol === 1) {
      newHistory.pop();
    }

    //console.log('newHistory', newHistory);
    // if (prevChapter.notation.focusedIndex[1] == 0) {
    //   prevChapter.notation.history.pop();
    //   prevChapter.notation.history.at(-1)?.pop();
    // } else if (prevChapter.notation.focusedIndex[1] == 1) {
    //   prevChapter.notation.history.pop();
    // }

    const historyAtFocusedIndex =
      FreeBoardHistory.calculateLinearHistoryToIndex(
        prevChapter.notation.history,
        action.payload
      );

    // TODO: Here this can be abstracted
    const fenBoard = new ChessFENBoard(prevChapter.notation.startingFen);
    historyAtFocusedIndex.forEach((m) => {
      if (!m.isNonMove) {
        fenBoard.move(m);
      }
    });
    const responses = [
      'Let’s go back to the previous position.',
      'Let’s return to the earlier situation.',
      'Let’s reset to the previous state.',
    ];
    const prompt = pickResponse(
      responses,
      prev.activityState.chaptersMap[0].messages
    );
    const idResponseTakeBack =
      prev.activityState.chaptersMap[0].messages[
        prev.activityState.chaptersMap[0].messages.length - 1
      ].idResponse;

    const message = {
      content: prompt,
      participantId: 'chatGPT123456',
      idResponse: idResponseTakeBack,
    };
    const lastMessage =
      prevChapter.messages[prevChapter.messages.length - 1]?.content;
    if (typeof lastMessage === 'string' && lastMessage.includes('Let’s ')) {
      const nextChapterState: ChapterState = {
        ...prevChapter,
        displayFen: fenBoard.fen,
        chessAiMode: {
          ...prev.activityState.chaptersMap[0].chessAiMode,
        },
        notation: {
          ...prevChapter.notation,
          focusedIndex: action.payload,
          history: newHistory as FBHHistory,
        },
      };

      return {
        ...prev,
        activityState: {
          ...prev.activityState,
          chaptersMap: {
            ...prev.activityState.chaptersMap,
            [prevChapter.id]: {
              ...prev.activityState.chaptersMap[prevChapter.id],
              ...nextChapterState,
            },
          },
        },
      };
    }
    const nextChapterState: ChapterState = {
      ...prevChapter,
      displayFen: fenBoard.fen,
      chessAiMode: {
        ...prev.activityState.chaptersMap[0].chessAiMode,
      },
      messages: [
        ...(prev.activityState.chaptersMap[0].messages ?? []),
        message,
      ],
      notation: {
        ...prevChapter.notation,
        history: newHistory as FBHHistory,
        focusedIndex: action.payload,
      },
    };

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [prevChapter.id]: {
            ...prev.activityState.chaptersMap[prevChapter.id],
            ...nextChapterState,
          },
        },
      },
    };
  }

  // TODO: Should this be split?

  if (action.type === 'loadedChapter:addMove') {
    // TODO: the logic for this should be in GameHistory class/static  so it can be tested
    try {
      const prevChapter = findLoadedChapter(prev.activityState);

      if (!prevChapter) {
        console.error('The loaded chapter was not found');
        return prev;
      }

      const move = action.payload;

      const fenBoard = new ChessFENBoard(prevChapter.displayFen);
      const fenPiece = fenBoard.piece(move.from);
      if (!fenPiece) {
        console.error('Action Err', action, prev, fenBoard.board);
        throw new Error(`No Piece at ${move.from}`);
      }

      const nextMove = fenBoard.move(move);

      // If the moves are the same introduce a non move
      const [nextHistory, addedAtIndex] = FreeBoardHistory.addMagicMove(
        {
          history: prevChapter.notation.history,
          atIndex: prevChapter.notation.focusedIndex,
        },
        nextMove
      );

      const nextChapter: Chapter = {
        ...prevChapter,
        displayFen: fenBoard.fen,
        circlesMap: {},
        arrowsMap: {},
        notation: {
          ...prevChapter.notation,
          history: nextHistory,
          focusedIndex: addedAtIndex,
        },
      };

      return {
        ...prev,
        activityState: {
          ...prev.activityState,
          chaptersMap: {
            ...prev.activityState.chaptersMap,
            [prevChapter.id]: nextChapter,
          },
        },
      };
    } catch (e) {
      console.error('Action Error', action, prev, e);
      return prev;
    }
  }

  if (action.type === 'loadedChapter:changePosition') {
    console.log('action reducer', action.payload);
    const prevChapter = findLoadedChapter(prev.activityState);
    if (!prevChapter) {
      console.error('The chapter wasnt found');
      return prev;
    }
    if (action.payload.input.type === 'PGN') {
      if (!isValidPgn(action.payload.input.val)) {
        return prev;
      }

      const chessGame = getNewChessGame({
        pgn: action.payload.input.val,
      });
      const nextHistory = FreeBoardHistory.pgnToHistory(
        action.payload.input.val
      );
      if (!action.payload.input.position) {
        return prev;
      }
      const nextChapterState: ChapterState = {
        ...prevChapter,
        arrowsMap: {},
        displayFen: chessGame.fen(),
        chessAiMode: {
          ...prevChapter.chessAiMode,
          fen: action.payload.input.val,
        },

        // When importing PGNs set the notation history as well
        notation: {
          ...prev.activityState.chaptersMap[0].notation,
          focusedIndex: [
            action.payload.input.position[0],
            action.payload.input.position[1] as FBHIndexMovePosition,
          ],
        },
      };

      return {
        ...prev,
        activityState: {
          ...prev.activityState,
          chaptersMap: {
            ...prev.activityState.chaptersMap,
            [0]: {
              ...prev.activityState.chaptersMap[0],
              ...nextChapterState,
            },
          },
        },
      };
    }
  }

  if (action.type === 'loadedChapter:import') {
    const prevChapter = findLoadedChapter(prev.activityState);

    if (!prevChapter) {
      console.error('The chapter wasnt found');
      return prev;
    }

    if (action.payload.input.type === 'FEN') {
      if (!ChessFENBoard.validateFenString(action.payload.input.val).ok) {
        return prev;
      }

      const nextFen = action.payload.input.val;
      const nextChapterState: ChapterState = {
        ...prevChapter,
        arrowsMap: {},
        displayFen: nextFen,
        chessAiMode: {
          ...prevChapter.chessAiMode,
          review: [],
          fen: nextFen,
        },

        // A pasted FEN has no move history, so start a fresh notation rooted at it
        notation: {
          startingFen: nextFen,
          history: [],
          focusedIndex: FreeBoardHistory.getStartingIndex(),
        },
      };

      return {
        ...prev,
        activityState: {
          ...prev.activityState,
          chaptersMap: {
            ...prev.activityState.chaptersMap,
            [0]: {
              ...prev.activityState.chaptersMap[0],
              ...nextChapterState,
            },
          },
        },
      };
    }

    if (action.payload.input.type === 'PGN') {
      if (!isValidPgn(action.payload.input.val)) {
        return prev;
      }

      const chessGame = getNewChessGame({
        pgn: action.payload.input.val,
      });
      const nextHistory = FreeBoardHistory.pgnToHistory(
        action.payload.input.val
      );
      console.log('nextHistory', nextHistory);
      const content =
        action.payload.input.val ==
        prev.activityState.chaptersMap[0].chessAiMode.originalPGN
          ? 'Cool, let’s take a look.'
          : 'Alright, let’s take a look at this one.';
      const nextChapterState: ChapterState = {
        ...prevChapter,
        arrowsMap: {},
        displayFen: chessGame.fen(),
        messages: [
          {
            content: content,
            idResponse: '',
            participantId: 'chatGPT123456',
          },
        ],
        chessAiMode: {
          ...prevChapter.chessAiMode,
          review: [],
          fen: action.payload.input.val,
        },

        // When importing PGNs set the notation history as well
        notation: {
          startingFen: ChessFENBoard.STARTING_FEN,
          history: nextHistory,
          focusedIndex: FreeBoardHistory.getLastIndexInHistory(nextHistory),
        },
      };

      return {
        ...prev,
        activityState: {
          ...prev.activityState,
          chaptersMap: {
            ...prev.activityState.chaptersMap,
            [0]: {
              ...prev.activityState.chaptersMap[0],
              ...nextChapterState,
            },
          },
        },
      };
    }
  }

  if (action.type === 'loadedChapter:focusHistoryIndex') {
    const prevChapter = findLoadedChapter(prev.activityState);
    if (!prevChapter) {
      console.error('The chapter wasnt found');
      return prev;
    }

    const historyAtFocusedIndex =
      FreeBoardHistory.calculateLinearHistoryToIndex(
        prevChapter.notation.history,
        action.payload
      );

    // TODO: Here this can be abstracted
    // console.log(
    //   'prevChapter.notation.startingFen',
    //   prevChapter.notation.startingFen
    // );
    const fenBoard = new ChessFENBoard(prevChapter.notation.startingFen);
    historyAtFocusedIndex.forEach((m) => {
      if (!m.isNonMove) {
        let isPromotionWhite;
        let isPromotionBlack;
        const moveData = m as any; // ovde rešavaš TS problem
        if (moveData.promotion) {
          isPromotionWhite =
            moveData.piece === 'p' &&
            moveData.color === 'w' &&
            moveData.to[1] === '8';
          isPromotionBlack =
            moveData.piece === 'p' &&
            moveData.color === 'b' &&
            moveData.to[1] === '1';
        }

        const move = {
          from: moveData.from,
          to: moveData.to,
          ...(isPromotionWhite && {
            promoteTo: moveData.promotion.toUpperCase() ?? 'Q',
          }),
          ...(isPromotionBlack && { promoteTo: moveData.promotion ?? 'q' }),
        };

        fenBoard.move(move);
      }
    });

    const nextChapterState: ChapterState = {
      ...prevChapter,
      displayFen: fenBoard.fen,
      arrowsMap: {},
      notation: {
        ...prevChapter.notation,
        focusedIndex: action.payload,
      },
    };

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [prevChapter.id]: {
            ...prev.activityState.chaptersMap[prevChapter.id],
            ...nextChapterState,
          },
        },
      },
    };
  }

  if (action.type === 'loadedChapter:deleteHistoryMove') {
    const prevChapter = findLoadedChapter(prev.activityState);

    if (!prevChapter) {
      console.error('No loaded chapter');
      return prev;
    }

    const [slicedHistory, lastIndexInSlicedHistory] =
      FreeBoardHistory.sliceHistory(
        prevChapter.notation.history,
        action.payload
      );
    const nextHistory = FreeBoardHistory.removeTrailingNonMoves(slicedHistory);
    const nextIndex = FreeBoardHistory.findNextValidMoveIndex(
      nextHistory,
      FreeBoardHistory.incrementIndex(lastIndexInSlicedHistory),
      'left'
    );

    // TODO: Here this can be abstracted
    const fenBoard = new ChessFENBoard(prevChapter.notation.startingFen);
    nextHistory.forEach((turn, i) => {
      turn.forEach((m) => {
        if (m.isNonMove) {
          return;
        }
        fenBoard.move(m);
      });
    });
    const nextFen = fenBoard.fen;

    const nextChapter: Chapter = {
      ...prevChapter,
      displayFen: nextFen,
      circlesMap: {},
      arrowsMap: {},
      notation: {
        ...prevChapter.notation,
        history: nextHistory,
        focusedIndex: nextIndex,
      },
    };

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [nextChapter.id]: nextChapter,
        },
      },
    };
  }
  if (action.type === 'loadedChapter:setOrientation') {
    const prevChapter = findLoadedChapter(prev.activityState);

    if (!prevChapter) {
      console.error('No loaded chapter');
      return prev;
    }

    const nextChapter: Chapter = {
      ...prevChapter,
      orientation: action.payload.color,
    };

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [nextChapter.id]: nextChapter,
        },
      },
    };
  }
  if (action.type === 'loadedChapter:setArrows') {
    const prevChapter = findLoadedChapter(prev.activityState);

    if (!prevChapter) {
      console.error('No loaded chapter');
      return prev;
    }
    //remove duplicates
    const values = Object.values(action.payload);
    const unique = new Set(values.map((v) => v.join(',')));
    if (unique.size !== values.length) {
      return prev;
    }
    const nextChapter: Chapter = {
      ...prevChapter,
      arrowsMap: action.payload,
      chessAiMode: {
        ...prev.activityState.chaptersMap[0].chessAiMode,
      },
    };

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [nextChapter.id]: nextChapter,
        },
      },
    };
  }
  if (action.type === 'loadedChapter:drawCircle') {
    const prevChapter = findLoadedChapter(prev.activityState);

    if (!prevChapter) {
      console.error('No loaded chapter');
      return prev;
    }
    //console.log('ide draw circle', action.payload);
    const hintCorrection =
      Object.keys(action.payload).length > 0 &&
      prevChapter.chessAiMode.mode == 'puzzle'
        ? 2
        : 0;

    const [at, hex, piece] = action.payload;
    const circleId = `${at}`;
    const { [circleId]: existent, ...restOfCirlesMap } = prevChapter.circlesMap;
    const idResponse =
      prev.activityState.chaptersMap[0].messages[
        prev.activityState.chaptersMap[0].messages.length - 1
      ].idResponse;

    // const message = prev.activityState.chaptersMap[0].chessAiMode.mode=='puzzle' ?  {
    //   content: `Think about using your ${piece}`,
    //   participantId: 'chatGPT123456',
    //   idResponse: idResponse,
    // } : {}

    const nextChapter: Chapter = {
      ...prevChapter,
      circlesMap: {
        ...restOfCirlesMap,
        ...(!!existent
          ? undefined // Set it to undefined if same
          : { [circleId]: [at, hex] }),
      },
      messages: [
        ...(prev.activityState.chaptersMap[0].messages ?? []),
        ...(prev.activityState.chaptersMap[0].chessAiMode.mode === 'puzzle'
          ? [
              {
                content: `Think about using your ${piece}`,
                participantId: 'chatGPT123456',
                idResponse,
              },
            ]
          : []),
      ],
      chessAiMode: {
        ...prev.activityState.chaptersMap[0].chessAiMode,
      },
    };

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [nextChapter.id]: nextChapter,
        },
      },
    };
  }
  if (action.type === 'loadedChapter:clearCircles') {
    const prevChapter = findLoadedChapter(prev.activityState);

    if (!prevChapter) {
      console.error('No loaded chapter');
      return prev;
    }

    const nextChapter: Chapter = {
      ...prevChapter,
      circlesMap: {},
    };

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [nextChapter.id]: nextChapter,
        },
      },
    };
  }
  if (action.type === 'loadedChapter:updateFen') {
    const prevChapter = findLoadedChapter(prev.activityState);

    if (!prevChapter) {
      console.error('No loaded chapter');
      return prev;
    }

    const nextFen = action.payload;

    const nextChapter: Chapter = {
      ...prevChapter,
      displayFen: nextFen,
      arrowsMap: {},
      circlesMap: {},

      // Ensure the notation resets each time there is an update (the starting fen might change)
      notation: {
        ...initialChapterState.notation,
        // this needs to always start from the given fen, otherwise issues may arise
        startingFen: nextFen,
      },
    };

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [nextChapter.id]: nextChapter,
        },
      },
    };
  }

  // if (action.type === 'createChapter') {
  //   const nextChapterIndex = prev.activityState.chaptersIndex + 1;
  //   const nextChapterId = String(nextChapterIndex);

  //   return {
  //     ...prev,
  //     activityState: {
  //       ...prev.activityState,
  //       chaptersMap: {
  //         ...prev.activityState.chaptersMap,
  //         [nextChapterId]: {
  //           id: nextChapterId,
  //           ...action.payload,
  //         },
  //       },
  //       loadedChapterId: nextChapterId,
  //       chaptersIndex: nextChapterIndex,
  //     },
  //   };
  // }

  // if (action.type === 'updateChapter') {
  //   const { [action.payload.id]: prevChapter } = prev.activityState.chaptersMap;

  //   const nextChapter: Chapter = {
  //     ...prevChapter,
  //     ...action.payload.state,

  //     // Ensure the notation resets each time there is an update (the starting fen might change)
  //     notation: action.payload.state.notation || initialChapterState.notation,
  //   };

  //   return {
  //     ...prev,
  //     activityState: {
  //       ...prev.activityState,
  //       chaptersMap: {
  //         ...prev.activityState.chaptersMap,
  //         [nextChapter.id]: nextChapter,
  //       },
  //       loadedChapterId: nextChapter.id,
  //     },
  //   };
  // }
  if (action.type === 'deleteChapter') {
    // Remove the current one
    const { [action.payload.id]: removed, ...restChapters } =
      prev.activityState.chaptersMap;

    // and if it's the last one, add the initial one again
    // There always needs to be one chapter in
    const nextChapters =
      Object.keys(restChapters).length > 0
        ? restChapters
        : {
            [initialDefaultChapter.id]: initialDefaultChapter,
          };

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: nextChapters,
      },
    };
  }

  if (action.type === 'loadChapter') {
    const { [action.payload.id]: chapter } = prev.activityState.chaptersMap;
    if (!chapter) {
      return prev;
    }

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        loadedChapterId: chapter.id,
      },
    };
  }

  if (action.type === 'loadedChapter:setReview') {
    console.log('action review', action);
    const nextFen = action.payload.fen;
    const chessAiMode = action.payload;
    if (action.payload.mode === 'review') {
      if (!isValidPgn(action.payload.fen)) {
        return prev;
      }
      const chessGame = getNewChessGame({
        pgn: action.payload.fen,
      });
      const nextHistory = FreeBoardHistory.pgnToHistory(action.payload.fen);
      const message =
        prev.activityState.chaptersMap[0].messages.length == 0
          ? [
              ...prev.activityState.chaptersMap[0].messages,
              {
                content: 'Hey! 👋 Up for a quick game review?',
                participantId: 'chatGPT123456',
                idResponse: '',
              },
            ]
          : [...prev.activityState.chaptersMap[0].messages];

      const orient = action.payload.orientationChange;
      //console.log('orient', orient);
      if (!orient) {
        if (prev.activityState.chaptersMap[0].orientation == 'b') {
          const toOrientation = 'w';
          console.log('ako je orijentacija b , promeni na w');
          return {
            ...prev,
            activityState: {
              ...prev.activityState,
              chaptersMap: {
                ...prev.activityState.chaptersMap,
                [0]: {
                  ...prev.activityState.chaptersMap[0],
                  arrowsMap: {},
                  displayFen: chessGame.fen(),
                  chessAiMode: chessAiMode,
                  orientation: toOrientation,
                  messages: message,
                  notation: {
                    startingFen: ChessFENBoard.STARTING_FEN,
                    history: nextHistory,
                    focusedIndex:
                      FreeBoardHistory.getLastIndexInHistory(nextHistory),
                  },
                },
              },
            },
          };
        } else if (prev.activityState.chaptersMap[0].orientation == 'w') {
          const toOrientation = 'b';
          console.log('ako je orijentacija w , promeni na b');
          return {
            ...prev,
            activityState: {
              ...prev.activityState,
              chaptersMap: {
                ...prev.activityState.chaptersMap,
                [0]: {
                  ...prev.activityState.chaptersMap[0],
                  arrowsMap: {},
                  displayFen: chessGame.fen(),
                  chessAiMode: chessAiMode,
                  orientation: toOrientation,
                  messages: message,
                  notation: {
                    startingFen: ChessFENBoard.STARTING_FEN,
                    history: nextHistory,
                    focusedIndex:
                      FreeBoardHistory.getLastIndexInHistory(nextHistory),
                  },
                },
              },
            },
          };
        }
      }

      return {
        ...prev,
        activityState: {
          ...prev.activityState,
          chaptersMap: {
            ...prev.activityState.chaptersMap,
            [0]: {
              ...prev.activityState.chaptersMap[0],
              arrowsMap: {},
              displayFen: chessGame.fen(),
              chessAiMode: chessAiMode,
              messages: message,
              notation: {
                startingFen: ChessFENBoard.STARTING_FEN,
                history: nextHistory,
                focusedIndex:
                  FreeBoardHistory.getLastIndexInHistory(nextHistory),
              },
            },
          },
        },
      };
    }

    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [0]: {
            ...prev.activityState.chaptersMap[0],
            chessAiMode: chessAiMode,
            //evaluation: evaluation,
          },
        },
      },
    };
  }
  if (action.type === 'loadedChapter:eraseMessages') {
    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [0]: {
            ...prev.activityState.chaptersMap[0],
            messages: [],
          },
        },
      },
    };
  }
  if (action.type === 'loadedChapter:addReview') {
    const message = action.payload.message;
    const evaluation = action.payload.evaluation;
    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [0]: {
            ...prev.activityState.chaptersMap[0],
            displayFen:
              'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            chessAiMode: {
              ...prev.activityState.chaptersMap[0].chessAiMode,
              review: evaluation,
            },
            messages: [
              ...(prev.activityState.chaptersMap[0].messages ?? []),
              message,
            ],
            notation: {
              ...prev.activityState.chaptersMap[0].notation,
              focusedIndex: [0, 0],
            },
          },
        },
      },
    };
  }

  if (action.type === 'loadedChapter:writeMessage') {
    return {
      ...prev,
      activityState: {
        ...prev.activityState,
        chaptersMap: {
          ...prev.activityState.chaptersMap,
          [0]: {
            ...prev.activityState.chaptersMap[0],
            messages: [
              ...(prev.activityState.chaptersMap[0].messages ?? []),
              {
                content: action.payload.content,
                participantId: action.payload.participantId,

                idResponse: action.payload.idResponse,
              },
            ],
          },
        },
      },
    };
  }

  return prev;
};
