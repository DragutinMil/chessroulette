import Cookies from 'js-cookie';
import { decodeJwt } from 'jose';
import { getUserInfo } from './utils';

export async function checkUser(userId: string | undefined) {
  //  console.log('userId', userId);
  if (!userId) {
    return;
  }

  function safeDecode(standardToken: string) {
    // if (!standardToken) return null;
    try {
      return decodeJwt(standardToken);
    } catch (err) {
      console.warn('Invalid JWT:', err);
      return null;
    }
  }
  //from web check
  if (Cookies.get('sessionToken')) {
    const webToken = Cookies.get('sessionToken');
    if (webToken) {
      const data = safeDecode(webToken);
      if (data) {
        // token iz quiz signup-a (mejl nije potvrdjen) nema user_id claim - pitaj backend ko je ulogovan
        if (!data.user_id) {
          const info = await getUserInfo();
          if (!info?.user_id) return false;
          return info.user_id === userId;
        }
        if (data?.user_id !== userId) {
          console.log('outWeb');
          return false;
        } else {
          return true;
        }
      } else {
        return false;
      }
    }
  } else {
    return false;
  }
}

// Novi rejtinzi posle meca (result2 iz _v2 endpointa) - null za remi, bota ili dok nije obradjeno
export type MatchResultRatings = {
  winner_rejting: number | null;
  loser_rejting: number | null;
};

export async function sendResult(
  userId?: string
): Promise<MatchResultRatings | null> {
  const parts = window.location.pathname.split('/');
  const match_id = parts[parts.length - 1];
  const endpoint =
    userId === 'czeKS1Q0JDSXJ' || userId === '8UWCweKl1Gvoi'
      ? 'fetch_roulette_match_result_v2'
      : 'fetch_roulette_match_result';
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_API_WEB + endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        match_id: match_id, //match_id
      }),
    });
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    const data = await response.json();
    return data?.result2?.[0] ?? null;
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

export async function getUserStreak() {
  const token = Cookies.get('sessionToken');
  if (!token) return null;
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_WEB + 'user_streak',
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (!response.ok) throw new Error(`Error: ${response.status}`);
    // bez zavrsenih partija servis nema red: {} = nema partija, null = greska
    return (await response.json().catch(() => null)) ?? {};
  } catch (error) {
    console.error('Fetch error', error);
    return null;
  }
}

export type LossPaywallKind = 'firstLoss' | 'threeInRow' | 'fiveInRow';

// jedan poziv po ucitavanju sobe - dele ga dijalog (prikaz paywall-a, review dugme) i bot (da ne nudi rematch preko njih)
// cita se cim se partija zavrsi, pa rezultat te partije jos nije u nizu
let userStreakPromise: ReturnType<typeof getUserStreak> | null = null;

const getUserStreakOnce = () => {
  if (!userStreakPromise) {
    userStreakPromise = getUserStreak();
  }
  return userStreakPromise;
};

// prva zavrsena partija; jedna pobeda bez poraza je ista partija ako je rezultat vec upisan
const isFirstGameStreak = (streak: any) =>
  !!streak &&
  (!streak.streak_type ||
    (streak.has_losses === false && Number(streak.streak_count) <= 1));

export const getIsFirstGame = () => getUserStreakOnce().then(isFirstGameStreak);

export const getLossPaywallKind = (): Promise<LossPaywallKind | null> =>
  getUserStreakOnce().then((streakResult) => {
    const streakCount = Number(streakResult?.streak_count);
    const isLossStreak = streakResult?.streak_type === 'L';
    if (streakResult?.has_losses === false || isFirstGameStreak(streakResult)) {
      return 'firstLoss';
    }
    if (isLossStreak && streakCount === 4) return 'fiveInRow';
    if (isLossStreak && streakCount === 2) return 'threeInRow';
    return null;
  });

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
    if (!response.ok) throw new Error(`Error: ${response.status}`);
  } catch (error) {
    console.error('Fetch error', error);
  }
}

export async function newRematchRequest(matchId: string) {
  const token: string | undefined = Cookies.get('sessionToken');
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_WEB + 'challenge_rematch',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        match_id: matchId,
      }),
    }
  );
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  const data = await response.json();

  return {
    target_url: data.target_url,
    initiator_url: data.initiator_url,
  };
}

export async function newRematchRequestInitiate(matchId: string) {
  const token = Cookies.get('sessionToken');

  if (!token) {
    throw new Error('No authentication token found');
  }

  const trimmedMatchId = matchId.trim();

  // Dodaj match_id kao query parametar u URL
  const baseUrl = process.env.NEXT_PUBLIC_API_WEB;
  const endpoint = 'challenge_inivite_rematch';
  const fullUrl = `${baseUrl}${endpoint}?match_id=${encodeURIComponent(
    trimmedMatchId
  )}`;

  const response = await fetch(fullUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  console.log('response', response);
  // Proveri response headers
  const responseHeaders: Record<string, string> = {};
  response.headers.forEach((value, key) => {
    responseHeaders[key] = value;
  });

  if (!response.ok) {
    const errorText = await response.text();

    // Pokušaj da parsiraš error response kao JSON
    try {
      const errorJson = JSON.parse(errorText);
      console.error('❌ Parsed error:', errorJson);
      if (errorJson.message) {
        console.error('❌ Error message:', errorJson.message);
      }
      if (errorJson.errorCode) {
        console.error('❌ Error code:', errorJson.errorCode);
      }
    } catch (e) {
      console.error('❌ Could not parse error as JSON');
    }

    console.error('❌ Sent match_id:', trimmedMatchId);
    console.error('❌ Sent URL:', fullUrl);
    console.error('❌ ===== END ERROR =====');

    if (response.status === 403) {
      throw new Error(
        `Forbidden: ${
          errorText || 'Token may be invalid or endpoint does not exist'
        }`
      );
    }

    throw new Error(`Error: ${response.status} - ${errorText}`);
  }

  // Proveri da li response ima body
  const text = await response.text();
}
