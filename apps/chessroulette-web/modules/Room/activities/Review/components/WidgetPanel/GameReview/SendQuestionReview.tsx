import { Chess, type Square } from 'chess.js';
import { FreeBoardHistory, type FBHLinearHistory } from '@xmatter/util-kit';
import {
  ai_prompt,
  classifyReviewMove,
  reviewAnalitics,
  MOVE_THRESHOLDS,
  OPENING_PLIES,
} from '../../../util';
import type { ChapterState, EvaluationMove } from '../../../movex/types';

type Color = 'w' | 'b';

// zivi engine za poziciju na tabli; scoreCP i score linija su iz ugla orijentacije table
export type ReviewEngineContext = {
  moveLan?: string;
  scoreCP?: number;
  engineLines?: { san: string; score: number }[];
  isEngineComputing?: boolean;
};

const MATE_EVAL = 900; // review: +-(1000 - n) = mat u n
const CHECKMATE_EVAL = 49999; // +-50000 = mat na tabli (review i zivi engine)
const DECIDED_EVAL = 5; // posle ove ocene partija je resena, potez ne ide u najgori
const PIECE_VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const PIECE_NAME: Record<string, string> = {
  p: 'pawn',
  n: 'knight',
  b: 'bishop',
  r: 'rook',
  q: 'queen',
  k: 'king',
};
const PIECE_ORDER = 'kqrbnp';

const sideName = (c: Color) => (c === 'w' ? 'White' : 'Black');
const other = (c: Color): Color => (c === 'w' ? 'b' : 'w');
const signed = (n: number) => `${n > 0 ? '+' : ''}${n.toFixed(2)}`;
const isMate = (e: number) => Math.abs(e) >= MATE_EVAL;
const mateIn = (e: number) => Math.round(1000 - Math.abs(e));
const clampEval = (e: number) => Math.max(-10, Math.min(10, e));
const numbered = (moveNum: number, white: boolean, san: string) =>
  `${moveNum}${white ? '.' : '...'}${san}`;
const pieceTag = (type: string, square: string) =>
  type === 'p' ? `pawn ${square}` : `${type.toUpperCase()}${square}`;

const advantage = (e: number) => {
  const a = Math.abs(e);
  const side = e > 0 ? 'White' : 'Black';
  if (a < 0.1) return 'equal';
  if (a < 0.5) return `slight edge for ${side}`;
  if (a < 2) return `moderate advantage for ${side}`;
  if (a < 5) return `clear advantage for ${side}`;
  return `decisive advantage for ${side}, almost certain win`;
};

// ocena iz review-a (ugao belog, u pesacima)
const describeEval = (e: number) => {
  if (Math.abs(e) >= CHECKMATE_EVAL)
    return `checkmate, ${e > 0 ? 'White' : 'Black'} won`;
  if (isMate(e)) return `${e > 0 ? 'White' : 'Black'} mates in ${mateIn(e)}`;
  return `${signed(e)}, ${advantage(e)}`;
};

const shortEval = (e: number) =>
  Math.abs(e) >= CHECKMATE_EVAL
    ? '#'
    : isMate(e)
    ? `${e > 0 ? 'M' : '-M'}${mateIn(e)}`
    : signed(e);

// zivi engine (ugao belog, centipesaci)
const describeLiveEval = (cp: number) =>
  Math.abs(cp) >= CHECKMATE_EVAL
    ? `forced mate for ${cp > 0 ? 'White' : 'Black'}`
    : describeEval(cp / 100);

const shortLiveEval = (cp: number) =>
  Math.abs(cp) >= CHECKMATE_EVAL
    ? `mate for ${cp > 0 ? 'White' : 'Black'}`
    : signed(cp / 100);

// sta je potez uradio iz ugla igraca koji ga je odigrao
const moveImpact = (before: number, after: number, white: boolean) => {
  const s = white ? 1 : -1;
  const b = s * before;
  const a = s * after;
  if (a >= CHECKMATE_EVAL) return 'checkmate';
  if (a >= MATE_EVAL)
    return b >= MATE_EVAL
      ? `keeps mate in ${mateIn(a)}`
      : `finds mate in ${mateIn(a)}`;
  if (a <= -MATE_EVAL)
    return b <= -MATE_EVAL
      ? `still gets mated in ${mateIn(a)}`
      : `allows mate in ${mateIn(a)}`;
  if (b >= MATE_EVAL) return `misses mate in ${mateIn(b)}`;
  if (b <= -MATE_EVAL) return 'escapes the mate';
  return signed(a - b);
};

type ReviewRow = {
  m: EvaluationMove;
  color: Color;
  name: string;
  impact: string;
  label: string;
  better: string;
  loss: number;
  decided: boolean;
};

const toRows = (review: EvaluationMove[]): ReviewRow[] =>
  review.map((m, i) => {
    const white = m.moveCalc % 2 === 1;
    const before = i > 0 ? review[i - 1].eval : 0;
    const best = i > 0 ? review[i - 1].bestMoves?.[0] : undefined;
    const isOpening = m.moveCalc <= OPENING_PLIES;
    // isti racun kao tabela (reviewAnalitics): diff iz ugla igraca na potezu
    const label = isOpening
      ? 'opening, not rated'
      : classifyReviewMove((white ? 1 : -1) * Number(m.diff));
    return {
      m,
      color: white ? 'w' : 'b',
      name: numbered(m.moveNum, white, m.move),
      impact: moveImpact(before, m.eval, white),
      label,
      better: !best
        ? ''
        : best === m.move
        ? 'engine top move'
        : numbered(m.moveNum, white, best),
      loss: (white ? 1 : -1) * (clampEval(before) - clampEval(m.eval)),
      decided: Math.abs(before) >= DECIDED_EVAL,
    };
  });

const gameResult = (state: ChapterState, review: EvaluationMove[], user: Color) => {
  const pgn = state.chessAiMode.originalPGN || state.chessAiMode.fen || '';
  // samo Result header ili kraj notacije, da datum (2021-03) ne bude "1-0"
  const tag =
    pgn.match(/\[Result "(1-0|0-1|1\/2-1\/2)"\]/)?.[1] ??
    pgn.trim().match(/(1-0|0-1|1\/2-1\/2)$/)?.[1];
  let winner: Color | 'draw' | undefined =
    tag === '1-0' ? 'w' : tag === '0-1' ? 'b' : tag ? 'draw' : undefined;
  let byMate = false;
  let byStalemate = false;
  const lastFen = review[review.length - 1]?.fen;
  if (lastFen) {
    try {
      const final = new Chess(lastFen);
      byMate = final.isCheckmate();
      byStalemate = final.isStalemate();
      if (byMate) winner = other(final.turn());
      if (byStalemate) winner = 'draw';
    } catch {
      // nevalidan FEN, ostaje rezultat iz PGN-a
    }
  }
  if (!winner) return 'not recorded';
  if (winner === 'draw') return `draw${byStalemate ? ' by stalemate' : ''}`;
  return `${sideName(winner)} won, ${winner === user ? 'you won' : 'you lost'}, ${
    byMate ? 'by checkmate' : 'by resignation or on time'
  }`;
};

const describeBoard = (
  chess: Chess,
  user: Color,
  engine: ReviewEngineContext,
  orientation: Color,
  gameRow: ReviewRow | undefined
) => {
  const fen = chess.fen();
  const stm = chess.turn() as Color;
  const forWho = `${sideName(stm)}, ${stm === user ? 'you' : 'opponent'}`;
  const toWhite = (cp: number) => (orientation === 'b' ? -cp : cp);
  const out: string[] = [];

  const status = chess.isCheckmate()
    ? 'checkmate, game over'
    : chess.isStalemate()
    ? 'stalemate, game over'
    : chess.isDraw()
    ? 'draw, game over'
    : `in check: ${chess.inCheck() ? 'yes' : 'no'}`;
  out.push(`to move: ${forWho} · ${status}`);

  if (chess.isGameOver()) {
    out.push(
      `eval now: ${
        chess.isCheckmate() ? `checkmate, ${sideName(other(stm))} won` : 'draw'
      }`
    );
    out.push('best move now: none, the game is over');
  } else {
    const live =
      !engine.isEngineComputing &&
      typeof engine.scoreCP === 'number' &&
      Number.isFinite(engine.scoreCP);

    // best move salje se samo ako je legalan bas u ovoj poziciji
    let liveBest: { san: string; lan: string } | undefined;
    const lan = engine.moveLan;
    if (live && lan && lan.length >= 4) {
      try {
        const mv = new Chess(fen).move({
          from: lan.slice(0, 2) as Square,
          to: lan.slice(2, 4) as Square,
          promotion: lan[4],
        });
        if (mv) liveBest = { san: mv.san, lan: mv.lan };
      } catch {
        // potez je iz prethodne pozicije
      }
    }

    out.push(
      `eval now: ${
        live
          ? describeLiveEval(toWhite(engine.scoreCP as number))
          : gameRow
          ? describeEval(gameRow.m.eval)
          : 'engine is still calculating'
      }`
    );

    const reviewBest =
      gameRow?.m.bestMoves?.[0] && gameRow.m.topMove?.length === 2
        ? { san: gameRow.m.bestMoves[0], lan: gameRow.m.topMove.join('') }
        : undefined;
    const best = liveBest ?? reviewBest;
    out.push(
      `best move now (${forWho}): ${
        best ? `${best.san} · UCI ${best.lan}` : 'engine is still calculating'
      }`
    );

    const legalLines = (live ? engine.engineLines ?? [] : []).filter((l) => {
      try {
        return !!new Chess(fen).move(l.san.split(' ')[0]);
      } catch {
        return false;
      }
    });
    if (legalLines.length) {
      out.push(
        `engine lines now: ${legalLines
          .map((l, i) => `${i + 1}) ${l.san} (${shortLiveEval(toWhite(l.score))})`)
          .join('  ')}`
      );
    } else if (gameRow?.m.bestMoves?.length) {
      out.push(
        `engine top moves now: ${gameRow.m.bestMoves.filter(Boolean).join(', ')}`
      );
    }
  }

  const pieces: Record<Color, { type: string; square: Square }[]> = {
    w: [],
    b: [],
  };
  chess.board().forEach((row) =>
    row.forEach((cell) => {
      if (cell) pieces[cell.color as Color].push(cell);
    })
  );
  const material = (c: Color) =>
    pieces[c].reduce((sum, p) => sum + PIECE_VALUE[p.type], 0);
  const mw = material('w');
  const mb = material('b');
  out.push(
    `material: White ${mw}, Black ${mb} (${
      mw === mb ? 'equal' : `${mw > mb ? 'White' : 'Black'} is up ${Math.abs(mw - mb)}`
    })`
  );
  (['w', 'b'] as Color[]).forEach((c) => {
    const sorted = [...pieces[c]].sort(
      (x, y) =>
        PIECE_ORDER.indexOf(x.type) - PIECE_ORDER.indexOf(y.type) ||
        x.square.localeCompare(y.square)
    );
    const officers = sorted
      .filter((p) => p.type !== 'p')
      .map((p) => `${p.type.toUpperCase()}${p.square}`)
      .join(' ');
    const pawns = sorted
      .filter((p) => p.type === 'p')
      .map((p) => p.square)
      .join(' ');
    out.push(`${sideName(c)}: ${officers}${pawns ? ` · pawns ${pawns}` : ''}`);
  });

  // nebranjena, napadnuta jeftinijom figurom, ili napadnuta vise puta nego branjena
  const tags = (squares: Square[]) =>
    squares.map((sq) => pieceTag(chess.get(sq)?.type ?? '', sq)).join(', ');
  const threats: string[] = [];
  (['w', 'b'] as Color[]).forEach((c) => {
    pieces[c].forEach((p) => {
      if (p.type === 'k') return;
      const attackers = chess.attackers(p.square, other(c));
      if (!attackers.length) return;
      const defenders = chess.attackers(p.square, c);
      const cheaper = attackers.some((sq) => {
        const t = chess.get(sq)?.type;
        return t && t !== 'k' && PIECE_VALUE[t] < PIECE_VALUE[p.type];
      });
      if (defenders.length && !cheaper && attackers.length <= defenders.length)
        return;
      threats.push(
        `${sideName(c)} ${PIECE_NAME[p.type]} ${p.square} (attacked by ${tags(
          attackers
        )}; ${defenders.length ? `defended by ${tags(defenders)}` : 'not defended'})`
      );
    });
  });
  out.push(`pieces in danger: ${threats.join('; ') || 'none'}`);

  return out;
};

const buildReviewContext = (
  state: ChapterState,
  engine: ReviewEngineContext
) => {
  const review = state.chessAiMode.review ?? [];
  const opponentColor = state.chessAiMode.opponentColor;
  const user: Color =
    opponentColor === 'white'
      ? 'b'
      : opponentColor === 'black'
      ? 'w'
      : state.orientation === 'b'
      ? 'b'
      : 'w';
  const whose = (c: Color) => (c === user ? 'you' : 'opp');
  const rows = toRows(review);

  // putanja do pozicije na tabli (glavna linija + eventualna varijanta)
  let linear: FBHLinearHistory = [];
  try {
    linear = FreeBoardHistory.calculateLinearHistoryToIndex(
      state.notation.history,
      state.notation.focusedIndex
    );
  } catch {
    linear = [];
  }
  let k = 0;
  while (
    k < linear.length &&
    k < review.length &&
    linear[k].san === review[k].move
  )
    k++;
  const sideLine = review.length > 0 && k < linear.length;
  const gameRow = !sideLine ? rows[linear.length - 1] : undefined;
  const plyName = (i: number) =>
    numbered(Math.floor(i / 2) + 1, linear[i].color === 'w', linear[i].san);

  const out: string[] = [];
  out.push('GAME');
  out.push(
    `user: ${sideName(user)} · opponent: ${
      state.chessAiMode.opponentName || 'opponent'
    } (${sideName(other(user))})`
  );
  out.push(`result: ${gameResult(state, review, user)}`);
  if (!review.length) {
    out.push('game review: not run yet, no move labels');
    if (linear.length)
      out.push(`moves so far: ${linear.map((_, i) => plyName(i)).join(' ')}`);
  }

  out.push('', 'POSITION (what the user sees on the board now)');
  if (sideLine) {
    const left = k > 0 ? rows[k - 1].name : 'the starting position';
    const own = linear
      .slice(k)
      .map((_, j) => plyName(k + j))
      .join(' ');
    out.push(
      `side line: yes, the user left the game after ${left} and is trying their own moves: ${own}`
    );
    out.push(`last move: ${plyName(linear.length - 1)} (user's own try, not from the game)`);
  } else {
    out.push('side line: no');
    if (gameRow) {
      out.push(
        `last move: ${gameRow.name} (${
          gameRow.color === user ? 'your move' : "opponent's move"
        }) · ${gameRow.label || 'no label'} · for mover ${
          gameRow.impact
        } · engine best instead: ${gameRow.better || '-'}`
      );
    } else if (linear.length) {
      const i = linear.length - 1;
      out.push(`last move: ${plyName(i)} (${whose(linear[i].color as Color)})`);
    } else {
      out.push('last move: none, starting position');
    }
  }

  let chess: Chess | undefined;
  try {
    chess = new Chess(state.displayFen);
  } catch {
    chess = undefined;
  }
  if (chess) {
    out.push(...describeBoard(chess, user, engine, state.orientation as Color, gameRow));
  }
  out.push(`fen: ${state.displayFen}`);

  if (rows.length) {
    const userRows = rows.filter((r) => r.color === user);
    const withBetter = (r: ReviewRow) =>
      `${r.name} (${r.impact}${
        r.better === 'engine top move'
          ? ', engine top move'
          : r.better
          ? `, better ${r.better}`
          : ''
      })`;
    const listOf = (label: string) =>
      userRows
        .filter((r) => r.label === label)
        .map(withBetter)
        .join(', ') || 'none';
    const worst = userRows
      // potez koji je i engine predlagao nije greska igraca
      .filter(
        (r) =>
          r.m.moveCalc > OPENING_PLIES &&
          !r.decided &&
          r.better !== 'engine top move'
      )
      .reduce<ReviewRow | undefined>(
        (w, r) => (!w || r.loss > w.loss ? r : w),
        undefined
      );
    const stats = reviewAnalitics(review).split('/').map(Number);
    const o = user === 'w' ? 0 : 7;

    out.push('', 'USER SUMMARY (your moves, same labels as the stats table)');
    out.push(`Blunder: ${listOf('Blunder')}`);
    out.push(`Bad: ${listOf('Bad')}`);
    out.push(`Good: ${listOf('Good')}`);
    out.push(`Excellent: ${listOf('Excellent')}`);
    out.push(
      `worst move: ${
        worst
          ? `${withBetter(worst)} · toPosition ${worst.m.moveNum}${
              worst.loss < MOVE_THRESHOLDS.badMove
                ? ' · small, no real mistake in this game'
                : ''
            }`
          : 'none'
      }`
    );
    out.push(
      `stats table: Excellent ${stats[o + 3]} · Good ${stats[o + 2]} · Bad ${
        stats[o + 1]
      } · Blunder ${stats[o]} · First Line ${stats[o + 4]} · Second Line ${
        stats[o + 5]
      } · Third Line ${stats[o + 6]}`
    );

    out.push(
      '',
      'REVIEW (move | by | eval after | for mover | label | engine best instead)'
    );
    rows.forEach((r) =>
      out.push(
        `${r.name} | ${whose(r.color)} | ${shortEval(r.m.eval)} | ${r.impact} | ${
          r.label || '-'
        } | ${r.better || '-'}`
      )
    );
  }

  return out.join('\n');
};

export async function SendQuestionReview(
  prompt: string,
  currentChapterState: ChapterState,
  engine: ReviewEngineContext = {}
) {
  const model = 'gpt-5.1';
  const previusMessageId =
    currentChapterState.messages[currentChapterState.messages.length - 1]
      ?.idResponse ?? '';

  const question =
    'QUESTION:\n' +
    prompt +
    '\n\nCONTEXT:\n' +
    buildReviewContext(currentChapterState, engine);

  console.log('question review', question);

  const data = await ai_prompt(question, previusMessageId, model);

  return data;
}
