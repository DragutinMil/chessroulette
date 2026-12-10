import Cookies from 'js-cookie';

// stranica kohorte na web app-u; mobilni app presrece tu adresu i otvara svoj ekran
export const lessonsUrl = (cohort: number): string => {
  const { hostname, protocol } = window.location;
  const origin = hostname.startsWith('play.')
    ? 'https://test-app.outpostchess.com'
    : hostname.endsWith('outpostchess.com')
    ? 'https://app.outpostchess.com'
    : `${protocol}//${hostname}:8080`;
  return `${origin}/lessons/${cohort}`;
};

// puzzle otvoren iz lekcija (?lessons=N): izlaz vodi nazad na /lessons/N, inace null
export const lessonsReturnUrl = (): string | null => {
  if (typeof window === 'undefined') return null;
  const n = new URLSearchParams(window.location.search).get('lessons');
  if (!n || !/^\d+$/.test(n)) return null;
  return lessonsUrl(Number(n));
};

// red servisa lesson_unlock_status (today_count, hook_today, puzzles, games, reviews), isti kao na /lessons
export async function getLessonUnlock(): Promise<Record<string, any> | null> {
  const token = Cookies.get('sessionToken');
  if (!token) return null;
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'lesson_unlock_status',
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (!response.ok) return null;
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;
    return (Array.isArray(data) ? data[0] : data) || null;
  } catch (error) {
    return null;
  }
}

// broj puzzli za dnevni uslov lekcija
export async function getLessonPuzzles(): Promise<number | null> {
  const row = await getLessonUnlock();
  return row ? Number(row.puzzles) || 0 : null;
}

// kolacic lessonGate=N: lekcije ga postave na "Play now!" (uslov partija + review), vazi do ponoci
const LESSON_GATE_COOKIE = 'lessonGate';

export const lessonGateCohort = (): number | null => {
  const v = Cookies.get(LESSON_GATE_COOKIE);
  return v && /^\d+$/.test(v) ? Number(v) : null;
};

// brise se pod svakim domenom pod kojim je mogao biti postavljen (web, mobilni, lokalno)
export const clearLessonGate = () => {
  Cookies.remove(LESSON_GATE_COOKIE, { path: '/' });
  Cookies.remove(LESSON_GATE_COOKIE, { path: '/', domain: '.outpostchess.com' });
  Cookies.remove(LESSON_GATE_COOKIE, {
    path: '/',
    domain: window.location.hostname,
  });
};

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
    const colorStats = m.moveCalc % 2 !== 0 ? stats.white : stats.black;
    const diff = Number(m.diff);

    // Diff evaluacija
    if (m.moveCalc % 2 !== 0) {
      if (diff < -3) colorStats.blunders++;
      else if (diff <= -0.6) colorStats.badMoves++;
      else if (diff > 0.2 && diff <= 0.9) colorStats.goodMoves++;
      else if (diff > 1) colorStats.excellentMoves++;
    } else {
      if (diff > 3) colorStats.blunders++;
      else if (diff >= 0.6) colorStats.badMoves++;
      else if (diff < -0.2 && diff >= -1) colorStats.goodMoves++;
      else if (diff < -0.9) colorStats.excellentMoves++;
    }

    // Stockfish linije iz prethodnog poteza
    if (prevBestMoves) {
      if (m.move === prevBestMoves[0]) colorStats.firstLine++;
      else if (m.move === prevBestMoves[1]) colorStats.secondLine++;
      else if (m.move === prevBestMoves[2]) colorStats.thirdLine++;
    }

    // Sačuvaj trenutni bestMoves za sledeću iteraciju
    prevBestMoves = m.bestMoves;
  });

  const result = [
    ...Object.values(stats.white),
    ...Object.values(stats.black),
  ].join('/');

  return result;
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
export async function getUserStreakPuzzle() {
  const token = Cookies.get('sessionToken');
  if (!token) return null;
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'user_streak_puzzle',
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (!response.ok) throw new Error(`Error: ${response.status}`);
    return response.json();
  } catch (error) {
    console.error('Fetch error', error);
    return null;
  }
}

export async function getUserStreakPlay() {
  const token = Cookies.get('sessionToken');
  if (!token) return null;
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'user_streak_play',
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (!response.ok) throw new Error(`Error: ${response.status}`);
    return response.json();
  } catch (error) {
    console.error('Fetch error', error);
    return null;
  }
}

export async function patchUserStreakPlay(data: Record<string, any>) {
  const token = Cookies.get('sessionToken');
  if (!token) return;
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'streak_users_data',
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      }
    );
    console.log('response', response);
    if (!response.ok) throw new Error(`Error: ${response.status}`);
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
