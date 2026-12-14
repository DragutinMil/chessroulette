import {
  GameOverReason,
  getNewChessGame,
  invoke,
  isOneOf,
  localChessMoveToChessLibraryMove,
  swapColor,
} from '@xmatter/util-kit';
import { initialPlayState } from './state';
import { PlayActions } from './types';
import { calculateTimeLeftAt } from './util';
import { Game, GameOffer, GameStateWinner } from '@app/modules/Game';
import { ChessRouler } from 'util-kit/src/lib/ChessRouler';
import { logsy } from '@app/lib/Logsy';

type MovedGame = { chessRouler: ChessRouler; nextPgn: string };

// movex isti potez pusti kroz reducer dvaput (lokalno, pa posle potvrde servera) - drugi put bez replay-a partije
const movedGameCache = new Map<string, MovedGame>();
const MOVED_GAME_CACHE_SIZE = 4;

// instanca iz kesa se posle poteza samo cita (pgn, moveNumber, isGameOver) - ne sme da se pomera dalje
const applyMove = (
  pgn: string,
  move: Parameters<typeof localChessMoveToChessLibraryMove>[0]
): MovedGame => {
  const key = `${pgn}|${move.from}${move.to}${move.promoteTo ?? ''}`;
  const cached = movedGameCache.get(key);
  if (cached) return cached;

  const chessRouler = new ChessRouler({ pgn });
  // nelegalan potez baca gresku i ne ulazi u kes
  chessRouler.move(localChessMoveToChessLibraryMove(move));
  const moved = { chessRouler, nextPgn: chessRouler.pgn() };

  movedGameCache.set(key, moved);
  if (movedGameCache.size > MOVED_GAME_CACHE_SIZE) {
    movedGameCache.delete(movedGameCache.keys().next().value as string);
  }
  return moved;
};

export const reducer = (
  prev: Game = initialPlayState,
  action: PlayActions
): Game => {
  // This moves the game from pending to idling y
  if (action.type === 'play:start') {
    // Only a "pending" game can start
    if (prev.status !== 'pending') {
      return prev;
    }

    return {
      ...prev,
      status: 'idling',
      startedAt: action.payload.at,
      lastMoveAt: null,
      players: action.payload.players,
    };
  }

  if (action.type === 'play:move') {
    if (!(prev.status === 'idling' || prev.status === 'ongoing')) {
      // Cannot move otherwise
      return prev;
    }

    const { lastMoveBy, pgn } = prev;
    const { moveAt } = action.payload;

    let moved: MovedGame;
    try {
      moved = applyMove(pgn, action.payload);
    } catch (error) {
      logsy.error('[Play Reducer] ActionError - "Invalid Move"', {
        action,
        prev,
        error,
      });
      return prev;
    }
    const { chessRouler, nextPgn } = moved;

    const nextLastMoveBy = swapColor(lastMoveBy);

    const commonPrevGameProps = {
      timeClass: prev.timeClass,
      offers: prev.offers,
      players: prev.players,
    } as const;

    const commonNextGameProps = {
      pgn: nextPgn,
      lastMoveBy: nextLastMoveBy,
      lastMoveAt: moveAt,
    } as const;

    if (prev.status === 'idling') {
      // The Game Status advances to "ongoing" only if both players moved
      const canAdvanceToOngoing = chessRouler.moveNumber() >= 2;

      const nextStatus = canAdvanceToOngoing ? 'ongoing' : 'idling';

      if (nextStatus === 'idling') {
        // Next > "Idling"
        return {
          ...prev,
          ...commonNextGameProps,
        };
      }

      // Next > "Ongoing"
      return {
        ...commonPrevGameProps,
        ...commonNextGameProps,
        status: 'ongoing',
        // Copy this over from the "idling" state
        startedAt: prev.startedAt,
        // When moving from Idling to Ongoing (aka. on first black move), the timeLeft doesn't change
        timeLeft: {
          ...prev.timeLeft,
          lastUpdatedAt: moveAt,
        },
        winner: null,
        gameOverReason: null,
      };
    }

    const nextTimeLeft = calculateTimeLeftAt({
      at: moveAt,
      turn: nextLastMoveBy,
      prevTimeLeft: prev.timeLeft,
      timeClass: prev.timeClass, // Add this
      isMove: true, // Add this to indicate this is a move update
    });

    // Prev Game Status is "Ongoing"
    const isGameOverResult = chessRouler.isGameOver(
      prev.timeClass !== 'untimed' && nextTimeLeft[nextLastMoveBy] <= 0
        ? nextLastMoveBy
        : undefined
    );

    if (isGameOverResult.over) {
      const nextWinner: GameStateWinner = invoke(() => {
        // There is no winner if the game is a draw!
        if (isGameOverResult.isDraw) {
          return '1/2';
        }

        return isGameOverResult.reason === GameOverReason['timeout']
          ? prev.lastMoveBy
          : nextLastMoveBy;
      });

      // Next > "Complete"
      return {
        ...commonPrevGameProps,
        ...commonNextGameProps,
        startedAt: prev.startedAt,
        status: 'complete',
        winner: nextWinner,
        timeLeft: nextTimeLeft,
        gameOverReason: isGameOverResult.reason,
      };
    }

    // Next > "Ongoing"
    return {
      ...commonPrevGameProps,
      ...commonNextGameProps,
      status: 'ongoing',
      startedAt: prev.startedAt,
      winner: null,
      timeLeft: nextTimeLeft,
      gameOverReason: null,
    };
  }

  if (action.type === 'play:abortGame') {
    if (prev.status === 'idling') {
      return {
        ...prev,
        status: 'aborted',
      };
    }

    return prev;
  }

  if (action.type === 'play:checkTime') {
    if (prev.status !== 'ongoing') {
      return prev;
    }

    // Clear any pending offer leftover

    const lastOffer =
      prev.offers.length > 0 &&
      (prev.offers[prev.offers.length - 1] as GameOffer).status === 'pending'
        ? ({
            ...prev.offers[prev.offers.length - 1],
            status: 'cancelled',
          } as GameOffer)
        : undefined;

    const turn = swapColor(prev.lastMoveBy);

    const nextTimeLeft = calculateTimeLeftAt({
      at: action.payload.at,
      turn,
      prevTimeLeft: prev.timeLeft,
      timeClass: prev.timeClass,
      isMove: true,
    });

    // The Game timed out

    if (nextTimeLeft[turn] <= 990) {
      console.log(nextTimeLeft[turn]);
      const gameOverResult = new ChessRouler({
        pgn: prev.pgn,
      }).isGameOver(turn);

      const nextWinnerAndGameOverReason = invoke(() => {
        // console.log('reduser gameOverResult.over', gameOverResult.over);

        if (gameOverResult.over && gameOverResult.isDraw) {
          // console.log(
          //   'deep reduser  over isDraw',
          //   gameOverResult.over,
          //   gameOverResult.isDraw
          // );

          return {
            winner: '1/2',
            gameOverReason:
              GameOverReason['drawAwardedForInsufficientMaterial'],
          } as const;
        }
        // console.log('returnovace timeout');
        return {
          winner: prev.lastMoveBy,
          gameOverReason: GameOverReason['timeout'],
        } as const;
      });

      return {
        ...prev,
        status: 'complete',
        ...nextWinnerAndGameOverReason,
        timeLeft: nextTimeLeft,
        ...(lastOffer && {
          gameOffers: [...prev.offers.slice(0, -1), lastOffer],
        }),
      };
    }
  }

  if (action.type === 'play:resignGame') {
    // You can only resign an ongoing game!
    if (prev.status !== 'ongoing') {
      return prev;
    }

    return {
      ...prev,
      status: 'complete',
      winner: swapColor(action.payload.color),
      gameOverReason: GameOverReason['resignation'],
    };
  }

  if (action.type === 'play:sendOffer') {
    const { byPlayer, offerType } = action.payload;
    if (offerType !== 'rematch') {
      const nextOffers: GameOffer[] = [
        ...prev.offers,
        {
          byPlayer,
          type: offerType,
          status: 'pending',
          ...(action.payload.timestamp && {
            timestamp: action.payload.timestamp,
          }),
        },
      ];
      //  console.log('nije rematch',nextOffers)
      return {
        ...prev,
        offers: nextOffers,
      };
    }
    // REMATCH
    // else {
    //    console.log('jeste rematch',prev)

    //   const nextOffers: GameOffer[] = [
    //     ...prev.offers,
    //     {
    //       byPlayer,
    //       type: offerType,
    //       status: 'pending',

    //     },
    //   ];
    //   console.log('nextOffers',nextOffers)

    //   return {
    //     ...prev,
    //     offers: nextOffers,

    //   };

    // }
  }

  if (action.type === 'play:acceptOfferDraw') {
    // You can only offer a draw of an ongoing game
    if (prev.status !== 'ongoing') {
      return prev;
    }

    // zakasnelo prihvatanje (nema ponude ili vise nije pending) ne sme da obori Movex server
    const pendingOffer = prev.offers[prev.offers.length - 1];
    if (
      !pendingOffer ||
      pendingOffer.type !== 'draw' ||
      pendingOffer.status !== 'pending'
    ) {
      return prev;
    }

    const lastOffer: GameOffer = {
      ...pendingOffer,
      status: 'accepted',
    };

    const nextOffers = [...prev.offers.slice(0, -1), lastOffer];

    return {
      ...prev,
      status: 'complete',
      winner: '1/2',
      offers: nextOffers,
      gameOverReason: GameOverReason['acceptedDraw'],
    };
  }

  if (action.type === 'play:acceptTakeBack') {
    // You can only accept take back of an ongoing game
    if (prev.status !== 'ongoing') {
      return prev;
    }

    // zakasnelo prihvatanje (nema ponude ili vise nije pending) ne sme da obori Movex server
    const pendingOffer = prev.offers[prev.offers.length - 1];
    if (
      !pendingOffer ||
      pendingOffer.type !== 'takeback' ||
      pendingOffer.status !== 'pending'
    ) {
      return prev;
    }

    const lastOffer: GameOffer = {
      ...pendingOffer,
      status: 'accepted',
    };

    const chessGame = getNewChessGame({ pgn: prev.pgn });
    chessGame.undo();

    const takebackAt = pendingOffer.timestamp || new Date().getTime();

    const elapsedTime = takebackAt - prev.lastMoveAt;
    const nextTimeLeft = prev.timeLeft[prev.lastMoveBy] - elapsedTime;

    const nextTurn = swapColor(prev.lastMoveBy);
    const nextOffers = [...prev.offers.slice(0, -1), lastOffer];

    return {
      ...prev,
      pgn: chessGame.pgn(),
      lastMoveBy: nextTurn,
      timeLeft: {
        ...prev.timeLeft,
        [prev.lastMoveBy]: nextTimeLeft,
      },
      offers: nextOffers,
    };
  }

  if (isOneOf(action.type, ['play:denyOffer', 'play:cancelOffer'])) {
    if (prev.offers.length === 0) {
      return prev;
    }

    const lastOffer: GameOffer = {
      ...prev.offers[prev.offers.length - 1],
      status: action.type === 'play:denyOffer' ? 'denied' : 'cancelled',
    };

    const nextOffers = [...prev.offers.slice(0, -1), lastOffer];

    return {
      ...prev,
      offers: nextOffers,
    };
  }

  return prev;
};
