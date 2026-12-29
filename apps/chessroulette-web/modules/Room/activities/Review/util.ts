import Cookies from 'js-cookie';
import { Chess } from 'chess.js';
import { FreeBoardHistory, type FBHIndex } from '@xmatter/util-kit';
import { config } from '@app/config';

export function uciLineToSan(line: string, fen: string): string {
  if (!line) return '';
  try {
    const chess = new Chess(fen);
    const moves = line.trim().split(' ').slice(0, 6);
    const sanMoves: string[] = [];
    for (const uciMove of moves) {
      if (uciMove.length < 4) break;
      const from = uciMove.slice(0, 2);
      const to = uciMove.slice(2, 4);
      const promotion = uciMove[4] as any;
      const result = chess.move({ from, to, promotion });
      if (!result) break;
      sanMoves.push(result.san);
    }
    return sanMoves.join(' ');
  } catch {
    return '';
  }
}
export type ContainerDimensions = {
  width: number;
  height: number;
};

export type Dimensions = ContainerDimensions & {
  verticalPadding: number;
};
export type EvaluationMove = {
  moveNum: number;
  move: string;
  moveCalc: number;
  eval: number;
  diff: string;
  bestMoves: string[];
};

export type Ratios = {
  leftSide: number;
  mainArea: number;
  rightSide: number;
};

export const getMaxKey = <O extends { [k: string]: number }>(obj: O) =>
  Object.keys(obj).reduce(
    (prev, next) => (obj[next] > obj[prev] ? next : prev),
    Object.keys(obj)[0] as keyof O
  );

export const normalizeRatios = (r: Ratios): Ratios => {
  const maxKey = getMaxKey(r);
  const maxVal = r[maxKey];

  return {
    leftSide: r.leftSide / maxVal,
    rightSide: r.rightSide / maxVal,
    mainArea: r.mainArea / maxVal,

    // Replace the maxKey with 1
    [maxKey]: 1,
  };
};

// GAME REVIEW

// Pragovi za klasifikaciju poteza, u pešacima (promena ocene između dve pozicije).
// Snizeni na 70% od prvobitnih (6 / 1.3 / 0.25 / 1) jer Stockfish 18 daje drugacije
// ocene od 16 - ista promena na tabli sada nosi manji broj.
// Koristi ih i HistoryMove.tsx za ikonice uz poteze - jedno mesto, da statistika
// i notacija ne mogu da se raziđu.
export const MOVE_THRESHOLDS = {
  blunder: 4.0,
  badMove: 0.9,
  goodMoveMin: 0.18,
  goodMoveMax: 0.7,
  // ispod ovog pada uz potez stoji samo oznaka kvaliteta, bez oznake engine linije
  hideEngineIcon: 0.35,
};

// prvih 6 poluporeza (otvaranje) se ne ocenjuje
export const OPENING_PLIES = 6;

export type ReviewMoveLabel = 'Blunder' | 'Bad' | 'Good' | 'Excellent' | '';

// diffForMover: promena ocene iz ugla igraca koji je odigrao potez
export const classifyReviewMove = (diffForMover: number): ReviewMoveLabel =>
  diffForMover < -MOVE_THRESHOLDS.blunder
    ? 'Blunder'
    : diffForMover <= -MOVE_THRESHOLDS.badMove
    ? 'Bad'
    : diffForMover > MOVE_THRESHOLDS.goodMoveMax
    ? 'Excellent'
    : diffForMover > MOVE_THRESHOLDS.goodMoveMin
    ? 'Good'
    : '';

export const reviewAnalitics = (moves: EvaluationMove[]) => {
  const stats = {
    white: {
      blunders: 0,
      badMoves: 0,
      goodMoves: 0,
      excellentMoves: 0,
      firstLine: 0,
      secondLine: 0,
      thirdLine: 0,
    },
    black: {
      blunders: 0,
      badMoves: 0,
      goodMoves: 0,
      excellentMoves: 0,
      firstLine: 0,
      secondLine: 0,
      thirdLine: 0,
    },
  };

  let prevBestMoves: string[] | null = null;

  moves.forEach((m) => {
    const isOpening = m.moveCalc <= OPENING_PLIES;

    if (!isOpening) {
      const isWhite = m.moveCalc % 2 !== 0;
      const colorStats = isWhite ? stats.white : stats.black;

      // diff je iz ugla belog - za crnog se okrene, pa pragovi ostaju isti za obe boje
      const diff = isWhite ? Number(m.diff) : -Number(m.diff);

      const label = classifyReviewMove(diff);
      if (label === 'Blunder') colorStats.blunders++;
      else if (label === 'Bad') colorStats.badMoves++;
      else if (label === 'Good') colorStats.goodMoves++;
      else if (label === 'Excellent') colorStats.excellentMoves++;

      // Stockfish linije iz prethodnog poteza
      if (prevBestMoves) {
        if (m.move === prevBestMoves[0]) colorStats.firstLine++;
        else if (m.move === prevBestMoves[1]) colorStats.secondLine++;
        else if (m.move === prevBestMoves[2]) colorStats.thirdLine++;
      }
    }

    // Sačuvaj trenutni bestMoves za sledeću iteraciju (uvek, i za opening)
    prevBestMoves = m.bestMoves;
  });

  const result = [
    ...Object.values(stats.white),
    ...Object.values(stats.black),
  ].join('/');

  return result;
};

// ispod ove ocene (ugao igraca) partija je vec izgubljena, pa potez nije "najgori"
const LOST_EVAL = -5;
// mat je u review-u +-1000: bez ogranicenja bi jedan potez pred mat pregazio pravu gresku
const clampEval = (e: number) => Math.max(-10, Math.min(10, e));

// najgori potez igraca u partiji, null ako nema loseg poteza
export const getWorstMove = (
  moves: EvaluationMove[],
  opponentColor: string
): EvaluationMove | null => {
  if (opponentColor !== 'white' && opponentColor !== 'black') return null;
  let worst: EvaluationMove | null = null;
  let worstLoss = MOVE_THRESHOLDS.badMove;

  moves.forEach((m, i) => {
    if (m.moveCalc <= OPENING_PLIES || i === 0) return;
    const isWhite = m.moveCalc % 2 !== 0;
    if (isWhite !== (opponentColor === 'black')) return;
    const prev = moves[i - 1];
    // potez koji je i engine predlagao nije greska igraca
    if (prev.bestMoves?.[0] === m.move) return;
    const side = isWhite ? 1 : -1;
    const before = clampEval(side * prev.eval);
    if (before <= LOST_EVAL) return;
    const loss = before - clampEval(side * m.eval);
    if (loss >= worstLoss) {
      worst = m;
      worstLoss = loss;
    }
  });

  return worst;
};

// ?focus=worst: posle analize tabla skace na najgori potez, a coach ga imenuje. Bez AI poziva, ne trosi dnevni limit
export const getWorstMoveHint = (
  moves: EvaluationMove[],
  opponentColor: string
): { focusedIndex: FBHIndex | null; content: string } => {
  const worst = getWorstMove(moves, opponentColor);
  if (!worst) {
    return {
      focusedIndex: null,
      content: 'I checked every move past the opening. No big mistakes.',
    };
  }
  const ply = worst.moveCalc - 1;
  const better = moves[ply - 1]?.bestMoves?.[0];
  return {
    focusedIndex: [Math.floor(ply / 2), ply % 2] as FBHIndex,
    content: `Move ${worst.moveNum}, ${worst.move}. Your worst move this game.${
      better && better !== worst.move ? ` ${better} was better.` : ''
    }`,
  };
};

export const getLayoutSizes = (
  containerDimensions: ContainerDimensions,
  ratios: Ratios
): {
  leftSide: number;
  mainArea: number;
  rightSide: number;
  remaining: number;
} => {
  const normalizedRatios = normalizeRatios(ratios);
  const ratio =
    normalizedRatios.mainArea +
    normalizedRatios.leftSide +
    normalizedRatios.rightSide;
  const maxWidth = containerDimensions.height * ratio;
  const diff = containerDimensions.width - maxWidth;

  if (diff >= 0) {
    return {
      leftSide: Math.floor(normalizedRatios.leftSide * (maxWidth / ratio)),
      mainArea: Math.floor(normalizedRatios.mainArea * (maxWidth / ratio)),
      rightSide: Math.floor(normalizedRatios.rightSide * (maxWidth / ratio)),
      remaining: diff,
    };
  }

  const nextContainerHeight =
    containerDimensions.height - Math.abs(diff / ratio);
  return getLayoutSizes(
    {
      ...containerDimensions,
      height: nextContainerHeight,
    },
    ratios
  );
};

export const isMobile = (dimensions: ContainerDimensions) =>
  dimensions.width < 601;

//OPENINGS
export async function getOpenings() {
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'opening_random',
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.error('Fetch error', error);
  }
}
//PUZZLE
export async function getPuzzle(category?: string) {
  const token = Cookies.get('sessionToken');
  const puzzleCategory = category !== undefined ? `?theme=${category}` : '';
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB +
        'puzzle_random_by_theme' +
        puzzleCategory,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const data = await response.json();
    if (!response.ok) {
      const err = new Error(data.message || `HTTP Error ${response.status}`);
      (err as any).status = response.status;
      (err as any).errorCode = data.errorCode;
      throw err;
    }

    return data;
  } catch (error) {
    return {
      message:
        error instanceof Error
          ? error.message // 👈 sada će biti "puzzle_daily_limit_reached"
          : 'Unknown error',
    };
  }
}
export async function getReview24h() {
  const token = Cookies.get('sessionToken');
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'review_24h',
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (!response.ok) return null;
    const text = await response.text();
    if (!text) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function getMatch(matchId: string) {
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB +
        `challenge_by_match_id?match_id=${matchId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    return response.json();
  } catch (error) {
    console.error('Fetch error', error);
  }
}
///SEND USER PUZZLE RATING
export async function sendPuzzleUserRating(
  userPuzzleRating: number,
  prevUserPuzzleRating: number,
  puzzleId: number
) {
  const token = Cookies.get('sessionToken');
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'puzzle_result',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          user_puzzle_rating_new: userPuzzleRating,
          user_puzzle_rating_old: prevUserPuzzleRating,
          puzzle_id: puzzleId,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
  } catch (error) {
    console.error('Fetch error', error);
  }
}
//GET TOKEN
export async function getToken() {
  const token = Cookies.get('sessionToken');

  return token;
}

export async function ai_prompt(
  question: string,
  previusMessageId: string,
  model: string
) {
  const token = Cookies.get('sessionToken');
  try {
    //ai_prompt_v2r
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + `ai_prompt_agent_v2`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          prompt: question,
          previous_response_id: previusMessageId,
          model: model,
          agent_name: 'Review',
        }),
      }
    );
    const data = await response.json();
    if (!response.ok) {
      return data?.message || `Error: ${response.status}`;
    }
    return data;
  } catch (error) {
    console.error('Fetch error', error);
  }
}

export async function getUserInfo() {
  const token = Cookies.get('sessionToken');

  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'current_user_info',
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    return response.json();
  } catch (error) {
    console.error('Fetch error', error);
  }
}
export async function getMovexRoom(roomId: string) {
  // isti movex server na koji je app povezan (play -> mvx, chess -> movex)
  const host = config.MOVEX_ENDPOINT_URL;
  const protocol = /^(localhost|127\.|192\.168\.)/.test(host)
    ? 'http'
    : 'https';
  try {
    const response = await fetch(
      `${protocol}://${host}/api/resources/room:${roomId}`
    );
    if (!response.ok) throw new Error(`Error: ${response.status}`);
    return response.json();
  } catch (error) {
    console.error('Movex fetch error', error);
    return null;
  }
}

// Partija iz DailyLesson sobe: potezi se ponove kroz chess.js (SAN iz lekcije nema razlikovanje, npr. Rd1 umesto Rfd1)
export function lessonGameFromRoom(activityState: any): {
  pgn: string;
  orientation: 'w' | 'b';
} | null {
  const chapter = activityState?.chaptersMap?.[activityState?.loadedChapterId];
  const history = chapter?.notation?.history;
  if (!history?.length) return null;
  const linear = FreeBoardHistory.calculateLinearHistoryToIndex(
    history,
    FreeBoardHistory.getLastIndexInHistory(history)
  );
  try {
    const chess = new Chess(chapter.notation.startingFen);
    for (const m of linear as any[]) {
      if (!m || m.isNonMove) continue;
      chess.move({
        from: m.from,
        to: m.to,
        promotion: m.promoteTo ? String(m.promoteTo).toLowerCase() : undefined,
      });
    }
    // samo potezi, bez zaglavlja koja chess.js dodaje u pgn()
    const sans = chess.history();
    const parts: string[] = [];
    sans.forEach((san, i) => {
      if (i % 2 === 0) parts.push(`${i / 2 + 1}.`);
      parts.push(san);
    });
    const pgn = parts.join(' ');
    return pgn
      ? { pgn, orientation: chapter.orientation === 'b' ? 'b' : 'w' }
      : null;
  } catch (e) {
    console.error('lesson pgn error', e);
    return null;
  }
}

export type CompletedGameItem = {
  id: string;
  initiator_id?: string;
  initiator_name_first?: string;
  target_id?: string;
  target_name_first?: string;
  created_at?: string;
  results: {
    winner: string;
    challengee: { id: string; points: number };
    challenger: { id: string; points: number };
    endedGames: Array<{ pgn: string; players?: { w: string; b: string } }>;
  };
};

export async function getCompletedGames(): Promise<CompletedGameItem[]> {
  const token = Cookies.get('sessionToken');
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'challenge_paginated?ch_state=complete',
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : data.challenges ?? data.data ?? [];
  } catch {
    return [];
  }
}

export async function getSubscribeInfo() {
  const token = Cookies.get('sessionToken');

  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'current_user_subscription',
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    return response.json();
  } catch (error) {
    console.error('Fetch error', error);
  }
}
//
let movexUpdateQueue = Promise.resolve();

export function enqueueMovexUpdate<T>(
  updateFn: () => Promise<T> | void
): Promise<void> {
  movexUpdateQueue = movexUpdateQueue
    .then(async () => {
      await updateFn();
      // dispatch() returns void immediately but Movex does async work internally
      // (server roundtrip + syncState). Without this delay all queued dispatches
      // fire in the same event loop tick → "PromiseDelegate is already settled"
      await new Promise<void>((resolve) => setTimeout(resolve, 150));
    })
    .catch((err) => console.error('Error in Movex update:', err));

  return movexUpdateQueue;
}
