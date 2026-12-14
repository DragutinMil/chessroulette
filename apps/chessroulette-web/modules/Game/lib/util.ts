import {
  ChessColor,
  ChessFEN,
  ChessFENBoard,
  ChessPGN,
  FBHHistory,
  FBHIndex,
  FreeBoardHistory,
  getNewChessGame,
  ShortChessMove,
} from '@xmatter/util-kit';
import type { Move } from 'chess.js';
import { GameDisplayState } from '../types';
import type { CheckmateSquares } from '@app/components/Chessboard/ChessboardContainer/ChessboardDisplay';

type ParsedPgn = {
  pgn: ChessPGN;
  history: FBHHistory;
  fen: ChessFEN;
  chess: ReturnType<typeof getNewChessGame>;
  moves: Move[];
};

// broj poteza ('12.', '12...') i rezultat nisu potezi
const PGN_NON_MOVE_TOKEN = /^(\d+\.+|1-0|0-1|1\/2-1\/2|\*)$/;

// nov pgn = stari + novi potezi na kraju - odigraj samo njih umesto replay-a cele partije
const extendParsedPgn = (
  prev: ParsedPgn,
  pgn: ChessPGN
): ParsedPgn | undefined => {
  if (!pgn.startsWith(prev.pgn)) return undefined;
  const tail = pgn.slice(prev.pgn.length);
  if (prev.pgn && !/^\s/.test(tail)) return undefined;

  try {
    const newMoves = tail
      .trim()
      .split(/\s+/)
      .filter((t) => t && !PGN_NON_MOVE_TOKEN.test(t))
      .map((san) => prev.chess.move(san));
    const moves = [...prev.moves, ...newMoves];
    return {
      pgn,
      chess: prev.chess,
      moves,
      history: FreeBoardHistory.linearToTurnHistory(moves),
      fen: prev.chess.fen(),
    };
  } catch {
    // instanca je mozda delimicno pomerena - parsePgn je odmah zamenjuje punim replay-om
    return undefined;
  }
};

// chess.js replay-uje celu partiju - isti pgn trazi vise komponenti na svaki render, pa parsiramo jednom
let pgnCache: ParsedPgn | undefined;
const parsePgn = (pgn: ChessPGN): ParsedPgn => {
  if (pgnCache?.pgn === pgn) return pgnCache;

  const extended = pgnCache && extendParsedPgn(pgnCache, pgn);
  if (extended) {
    pgnCache = extended;
    return pgnCache;
  }

  const chess = getNewChessGame({ pgn });
  const moves = chess.history({ verbose: true });
  pgnCache = {
    pgn,
    chess,
    moves,
    history: FreeBoardHistory.linearToTurnHistory(moves),
    fen: chess.fen(),
  };
  return pgnCache;
};

export const getFenFromPgn = (pgn: ChessPGN): ChessFEN => parsePgn(pgn).fen;

// polja za '#' (figura koja je matirala) i pad kralja - undefined ako pozicija nije mat
export const getCheckmateSquares = (
  fen: ChessFEN,
  lastMove?: ShortChessMove
): CheckmateSquares | undefined => {
  if (!lastMove) return undefined;
  const chess = getNewChessGame({ fen });
  if (!chess.isCheckmate()) return undefined;
  const matedColor = chess.turn();
  const kingSquare = chess
    .board()
    .flat()
    .find((p) => p?.type === 'k' && p.color === matedColor)?.square;
  if (!kingSquare) return undefined;
  return { attackerSquare: lastMove.to, kingSquare };
};

const getLastMove = (history: FBHHistory, atIndex: FBHIndex) => {
  const lm = FreeBoardHistory.findMoveAtIndex(history, atIndex);

  return lm?.isNonMove ? undefined : lm;
};

export const getGameDisplayState = ({
  pgn,
  focusedIndex,
}: {
  pgn: ChessPGN;
  focusedIndex?: FBHIndex;
}): GameDisplayState => {
  const parsed = parsePgn(pgn);
  const allHistory = parsed.history;

  if (!focusedIndex) {
    const lastFocusedIndex = FreeBoardHistory.getLastIndexInHistory(allHistory);

    const fen = parsed.fen;

    return {
      fen,
      history: allHistory,
      focusedIndex: FreeBoardHistory.getLastIndexInHistory(allHistory),
      lastMove: getLastMove(allHistory, lastFocusedIndex),
      turn: getTurnFromFen(fen),
    } as const;
  }

  const [historyAtIndex, lastFocusedIndex] = FreeBoardHistory.sliceHistory(
    allHistory,
    FreeBoardHistory.incrementIndex(focusedIndex)
  );

  const fen = FreeBoardHistory.historyToFen(historyAtIndex);

  return {
    fen,
    history: allHistory,
    focusedIndex: lastFocusedIndex,
    lastMove: getLastMove(historyAtIndex, lastFocusedIndex),
    turn: getTurnFromFen(fen),
  };
};

export const getTurnFromPgn = (pgn: ChessPGN): ChessColor =>
  getTurnFromFen(parsePgn(pgn).fen);

export const getTurnFromFen = (fen: ChessFEN): ChessColor =>
  new ChessFENBoard(fen).getFenState().turn;
