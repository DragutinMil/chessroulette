// Movex server sa brisanjem starih soba i cuvanjem soba kroz restart - zamena za .movex/runner.js koji pravi `movex build`
// pokretanje: yarn build-movex-chessroulette && node movex-runner.js (port iz env `port`, default 3333)
const fs = require('fs');
const http = require('http');
const path = require('path');
const { movexServer } = require('movex-server');
const { createLiveGames } = require('./movex-live-games');
// movex-store je unutar movex-server-a - ista verzija koju server koristi
const movexStoreDir = path.dirname(
  require.resolve('movex-store/package.json', {
    paths: [path.dirname(require.resolve('movex-server/package.json'))],
  })
);
const { MemoryMovexStore } = require(movexStoreDir);
const { computeCheckedState } = require(
  require.resolve('movex-core-util', { paths: [movexStoreDir] })
);
const definition = require('./.movex/dist');

const HOUR = 60 * 60 * 1000;
const ROOM_TTL = 24 * HOUR; // lekcije, puzzle, AI learn, mecevi...24h
const REVIEW_TTL = 72 * HOUR; // review: korisnik se vraca na analizu meca 72h
const CLEANUP_EVERY = 15 * 60 * 1000;

// sobe se snimaju u fajl pri gasenju (pm2 restart salje SIGINT), pri padu i na 30s, a ucitavaju pri startu
const SNAPSHOT_FILE =
  process.env.MOVEX_SNAPSHOT_FILE || path.join(__dirname, '.movex-store.json');
const SNAPSHOT_EVERY = 30 * 1000;
// sat stoji dok server ne radi, ali najvise 5 min - posle duzeg prekida partije isteknu normalno
const MAX_CLOCK_SHIFT = 5 * 60 * 1000;

// pomera vremena partije u toku za trajanje prekida, da igracu na potezu ne ode vreme dok se server dize
const shiftGameTimes = (state, ms) => {
  const match =
    state.activity.activityType === 'match' && state.activity.activityState;
  const game = match && match.gameInPlay;
  if (!game || ms <= 0) return state;
  if (game.status !== 'ongoing' && game.status !== 'idling') return state;
  const shift = (t) => (typeof t === 'number' ? t + ms : t);
  return {
    ...state,
    activity: {
      ...state.activity,
      activityState: {
        ...match,
        gameInPlay: {
          ...game,
          startedAt: shift(game.startedAt),
          lastMoveAt: shift(game.lastMoveAt),
          ...(game.timeLeft && {
            timeLeft: {
              ...game.timeLeft,
              lastUpdatedAt: shift(game.timeLeft.lastUpdatedAt),
            },
          }),
        },
      },
    },
  };
};

// cita snimak runner-a ({ savedAt, rooms, lastChange }) ili sirov izlaz /store ({ room: { rid: { state: [state, checksum] } } })
const loadSnapshot = () => {
  if (!fs.existsSync(SNAPSHOT_FILE)) return null;
  try {
    const raw = JSON.parse(fs.readFileSync(SNAPSHOT_FILE, 'utf8'));
    const savedAt = raw.savedAt || fs.statSync(SNAPSHOT_FILE).mtimeMs;
    const states =
      raw.rooms ||
      Object.fromEntries(
        Object.entries(raw.room || {}).map(([rid, item]) => [
          rid,
          item && item.state && item.state[0],
        ])
      );
    const clockShift = Math.min(
      Math.max(Date.now() - savedAt, 0),
      MAX_CLOCK_SHIFT
    );
    const rooms = {};
    let skipped = 0;
    Object.entries(states).forEach(([rid, state]) => {
      // ista provera kao safeReducer: soba bez activity rusi ucitavanje sobe
      if (!rid.startsWith('room:') || !state || !state.activity) {
        skipped++;
        return;
      }
      rooms[rid] = shiftGameTimes(state, clockShift);
    });
    console.log(
      `[movex-snapshot] ucitano ${Object.keys(rooms).length} soba, preskoceno ${skipped}, sat pomeren ${Math.round(clockShift / 1000)}s`
    );
    return { rooms, lastChange: raw.lastChange || {}, savedAt };
  } catch (e) {
    const broken = `${SNAPSHOT_FILE}.broken-${Date.now()}`;
    console.error(
      `[movex-snapshot] ne mogu da ucitam snimak, krece prazan store; fajl premesten u ${broken}`,
      e
    );
    try {
      fs.renameSync(SNAPSHOT_FILE, broken);
    } catch (_) {}
    return null;
  }
};

const store = new MemoryMovexStore();
// vreme poslednje izmene sobe (potez, poruka, ulazak/izlazak) - store ga ne cuva
const lastChange = new Map();
const startedAt = Date.now();

const snapshot = loadSnapshot();
if (snapshot) {
  // direktno u store.local: konstruktor MemoryMovexStore kopira mapu za svaku sobu (10.000 soba = 17s), ovo je linearno
  const room = {};
  Object.entries(snapshot.rooms).forEach(([rid, state]) => {
    room[rid] = { rid, state: computeCheckedState(state), subscribers: {} };
    lastChange.set(rid, snapshot.lastChange[rid] || snapshot.savedAt);
  });
  store.local = { room };
}

let dirty = false;
const touch = (item) => {
  lastChange.set(item.rid, Date.now());
  dirty = true;
};
store.onCreated(touch);
store.onUpdated(touch);

const liveGames = createLiveGames({
  getRoom: (rid) => store.local.room && store.local.room[rid],
  getAllRooms: () => Object.values((store.local && store.local.room) || {}),
});
store.onCreated(liveGames.update);
store.onUpdated(liveGames.update);

// store.local je interno polje store-a, ali snimanje pri gasenju mora biti sinhrono, a store.all() nije
const saveSnapshot = (reason) => {
  try {
    const rooms = {};
    const changes = {};
    Object.values((store.local && store.local.room) || {}).forEach((item) => {
      rooms[item.rid] = item.state[0];
      const at = lastChange.get(item.rid);
      if (at) changes[item.rid] = at;
    });
    const tmp = `${SNAPSHOT_FILE}.tmp`;
    fs.writeFileSync(
      tmp,
      JSON.stringify({ savedAt: Date.now(), rooms, lastChange: changes })
    );
    fs.renameSync(tmp, SNAPSHOT_FILE);
    dirty = false;
    if (reason !== 'interval')
      console.log(
        `[movex-snapshot] snimljeno ${Object.keys(rooms).length} soba (${reason})`
      );
  } catch (e) {
    console.error('[movex-snapshot] greska pri snimanju', e);
  }
};

// brise sobu tek kad u njoj nema nikog i od poslednje izmene je proslo vise od TTL-a
const cleanup = () =>
  store.all().map((all) => {
    try {
      const now = Date.now();
      const rooms = Object.values(all.room || {});
      let removed = 0;
      rooms.forEach((item) => {
        if (Object.keys(item.subscribers || {}).length > 0) return;
        const type = item.state?.[0]?.activity?.activityType;
        const ttl = type === 'review' ? REVIEW_TTL : ROOM_TTL;
        if (now - (lastChange.get(item.rid) || startedAt) < ttl) return;
        store.remove(item.rid);
        lastChange.delete(item.rid);
        removed++;
      });
      if (removed) {
        dirty = true;
        console.log(
          `[movex-cleanup] obrisano ${removed}, ostalo ${rooms.length - removed} soba`
        );
      }
    } catch (e) {
      console.error('[movex-cleanup] greska', e);
    }
  });

let stopping = false;
const stop = (signal) => {
  if (stopping) return;
  stopping = true;
  saveSnapshot(signal);
  process.exit(0);
};
process.on('SIGINT', () => stop('SIGINT'));
process.on('SIGTERM', () => stop('SIGTERM'));
// pad zbog neuhvacene greske: 'exit' i dalje stigne da snimi pre gasenja
process.on('exit', () => {
  if (!stopping) saveSnapshot('exit');
});

// movexServer kaci express i socket.io na 'request'; /live-games se obradjuje pre njih, inace bi ga express zatvorio sa 404
const httpServer = http.createServer();
const addListener = httpServer.on.bind(httpServer);
httpServer.on = (event, listener) =>
  addListener(
    event,
    event === 'request'
      ? (req, res) =>
          liveGames.handleRequest(req, res) || listener.call(httpServer, req, res)
      : listener
  );
httpServer.on('upgrade', liveGames.onUpgrade);

movexServer({ httpServer, movexStore: store }, definition.default);
liveGames.start();
setInterval(cleanup, CLEANUP_EVERY);
setInterval(() => dirty && saveSnapshot('interval'), SNAPSHOT_EVERY);
