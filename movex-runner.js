// Movex server sa brisanjem starih soba - zamena za .movex/runner.js koji pravi `movex build`
// pokretanje: yarn build-movex-chessroulette && node movex-runner.js (port iz env `port`, default 3333)
const path = require('path');
const { movexServer } = require('movex-server');
// movex-store je unutar movex-server-a - ista verzija koju server koristi
const { MemoryMovexStore } = require(
  require.resolve('movex-store', {
    paths: [path.dirname(require.resolve('movex-server/package.json'))],
  })
);
const definition = require('./.movex/dist');

const HOUR = 60 * 60 * 1000;
const ROOM_TTL = 24 * HOUR; // lekcije, puzzle, AI learn, mecevi...24h
const REVIEW_TTL = 72 * HOUR; // review: korisnik se vraca na analizu meca 72h
const CLEANUP_EVERY = 15 * 60 * 1000;

const store = new MemoryMovexStore();
// vreme poslednje izmene sobe (potez, poruka, ulazak/izlazak) - store ga ne cuva
const lastChange = new Map();
const touch = (item) => lastChange.set(item.rid, Date.now());
store.onCreated(touch);
store.onUpdated(touch);
const startedAt = Date.now();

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
      if (removed)
        console.log(
          `[movex-cleanup] obrisano ${removed}, ostalo ${rooms.length - removed} soba`
        );
    } catch (e) {
      console.error('[movex-cleanup] greska', e);
    }
  });

movexServer({ movexStore: store }, definition.default);
setInterval(cleanup, CLEANUP_EVERY);
