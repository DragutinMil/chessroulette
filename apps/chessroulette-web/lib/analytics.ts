// GA4 property outpostchess-572a5, isti kao web app i mobilna; Google tag za ovaj ID ucitava GTM na chess/play hostu
const GA4_ID = 'G-XG2T0TFQWG';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type CoachAgent = 'lesson' | 'openings' | 'review' | 'puzzle';

type EventParams = Record<string, string | number | boolean | undefined>;

/** Merenje nikad ne sme da obori tablu: bez gtag-a (ad blocker, SSR, test) poziv se tiho preskace. */
export function trackEvent(name: string, params: EventParams = {}) {
  try {
    const gtag = (window as any).gtag;
    if (typeof gtag !== 'function') return;
    const userId = new URLSearchParams(window.location.search).get('userId');
    gtag('event', name, {
      // ?userId moze biti i gost (nije UUID) - takav se ne salje kao user_id
      ...(userId && UUID_RE.test(userId) ? { user_id: userId } : {}),
      platform: navigator.userAgent.includes('OutpostChessApp') ? 'app' : 'web',
      ...params,
      send_to: GA4_ID,
    });
  } catch (error) {
    console.error('trackEvent error', error);
  }
}

/** Pitanje koje je korisnik sam poslao coach-u; automatski promptovi (hint, limit poruke) se ne broje. */
export const trackCoachMessage = (agent: CoachAgent) =>
  trackEvent('ai_coach_message', { agent });
