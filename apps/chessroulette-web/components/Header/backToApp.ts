// strelica u headeru vraca na stranicu web app-a sa koje se uslo na play, a ne uvek na online-list
const ENTRY_KEY = 'opEntryFromApp';

// inline skripta u layout-u: na svakom ucitavanju dokumenta, ako je referrer outpost web app (drugi origin), pamti kljuc prvog unosa istorije sa play domena
export const RECORD_ENTRY_FROM_APP_SCRIPT = `
  (function () {
    try {
      var nav = window.navigation;
      if (!nav || !document.referrer) return;
      var ref = new URL(document.referrer);
      if (ref.origin === location.origin) return;
      if (!/(^|\\.)outpostchess\\.com$/.test(ref.hostname) && ref.hostname !== location.hostname) return;
      var first = nav.entries()[0];
      if (first) sessionStorage.setItem('${ENTRY_KEY}', first.key);
    } catch (e) {}
  })();
`;

// mobilni app (WebView) presrece online-list i /lessons/N, tamo ostaje staro ponasanje
const isOutpostMobileApp = () =>
  typeof navigator !== 'undefined' &&
  navigator.userAgent.includes('OutpostChessApp');

// Navigation API: entries() su samo uzastopni unosi play domena, pa go(-(index + 1)) preskace i interne router.push promene (tabovi, review soba) i vraca na app
export const goBackToApp = (fallback: () => void) => {
  try {
    const nav = (window as any).navigation;
    const entries = nav?.entries?.() ?? [];
    const cameFromApp =
      !isOutpostMobileApp() &&
      !!nav?.currentEntry &&
      entries.length > 0 &&
      sessionStorage.getItem(ENTRY_KEY) === entries[0].key &&
      window.history.length > entries.length;

    if (cameFromApp) {
      window.history.go(-(nav.currentEntry.index + 1));
      return;
    }
  } catch (e) {
    // pada na fallback
  }
  fallback();
};
