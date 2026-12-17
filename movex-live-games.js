// Aktivne partije uzivo iz Movex store-a: GET /live-games (trenutno stanje) i GET /live-games/stream (SSE izmene)
// aktivna = partija dva prava igraca u toku, odigrali su i beli i crni, a igracu na potezu nije isteklo vreme
const { URL } = require('url');
const { Chess } = require('chess.js');

// partija kojoj istekne vreme nema izmenu u store-u (niko ne posalje play:checkTime), pa je izbacuje tajmer
const SWEEP_EVERY = 2000;
// nginx zatvara konekciju bez saobracaja posle 60s
const PING_EVERY = 25 * 1000;
const ROUTES = ['/live-games', '/live-games/stream'];

// redosled iz GameOverReason (util-kit/src/lib/ChessRouler/types.ts)
const GAME_OVER_REASONS = [
  'checkmate',
  'draw',
  'stalemate',
  'insufficientMaterial',
  'threefoldRepetition',
  'resignation',
  'acceptedDraw',
  'aborted',
  'timeout',
  'drawAwardedForInsufficientMaterial',
];

const createLiveGames = ({ getRoom, getAllRooms }) => {
  const players = new Map(); // id -> { name, rating } iz clientInfo pri povezivanju na Movex
  // bot se nikad ne pretplati na sobu (potez mu salje klijent protivnika), pa je partija prava tek kad su oba igraca bila u sobi
  const seen = new Map(); // rid -> id-jevi koji su bili pretplaceni na sobu meca
  const live = new Map(); // rid -> sazetak aktivne partije
  const positions = new Map(); // rid -> FEN i poslednji potez, racuna se samo kad se promeni PGN
  const streams = new Set();

  const message = (event, data) => `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  const send = (res, event, data) => res.write(message(event, data));
  // poruka se pravi jednom za sve gledaoce
  const broadcast = (event, data) => {
    if (!streams.size) return;
    const text = message(event, { serverNow: Date.now(), ...data });
    streams.forEach((res) => res.write(text));
  };

  const RESULT_TOKEN = /^(1-0|0-1|1\/2-1\/2|\*)$/;
  const sanTokens = (pgn) =>
    pgn
      .replace(/\[[^\]]*\]|\{[^}]*\}/g, ' ')
      .replace(/\d+\.+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter((t) => t && !RESULT_TOKEN.test(t));
  const toLastMove = (m) => (m ? { from: m.from, to: m.to, san: m.san } : null);

  // novi potez se dodaje na postojecu poziciju (0.1ms); ceo PGN (7.5ms za dugu partiju) samo prvi put i posle takeback-a
  const position = (rid, pgn) => {
    const cached = positions.get(rid);
    if (cached && cached.pgn === pgn) return cached;
    let next = null;
    if (cached && pgn.startsWith(cached.pgn)) {
      try {
        const added = sanTokens(pgn.slice(cached.pgn.length));
        let last = null;
        added.forEach((san) => (last = cached.chess.move(san)));
        if (last)
          next = { chess: cached.chess, plies: cached.plies + added.length, lastMove: toLastMove(last) };
      } catch (e) {
        next = null;
      }
    }
    if (!next) {
      const chess = new Chess();
      chess.loadPgn(pgn);
      // poslednji potez kroz undo/move umesto history() koji ponovo odigra celu partiju
      const last = chess.undo();
      if (last) chess.move(last.san);
      next = { chess, plies: sanTokens(pgn).length, lastMove: toLastMove(last) };
    }
    const result = { ...next, pgn, fen: next.chess.fen(), turn: next.chess.turn() };
    positions.set(rid, result);
    return result;
  };

  // vreme koje je igracu na potezu ostalo sada - u store-u je timeLeft upisan u trenutku lastUpdatedAt
  const clockLeft = (game, turn, now) =>
    game.timeLeft[turn] - (now - game.timeLeft.lastUpdatedAt);

  const player = (id, subscribers) => {
    const info = players.get(id);
    return {
      id,
      name: (info && info.name) || null,
      rating: (info && info.rating) || null,
      online: !!subscribers[id],
    };
  };

  // pamti ko je bio u sobi meca; zavrsen ili prekinut mec se zaboravlja
  const track = (item, match) => {
    if (match.status === 'complete' || match.status === 'aborted') return seen.delete(item.rid);
    const ids = Object.keys(item.subscribers || {});
    if (!ids.length) return;
    const set = seen.get(item.rid) || new Set();
    ids.forEach((id) => set.add(id));
    seen.set(item.rid, set);
  };

  const summarize = (item, now) => {
    const activity = item.state && item.state[0] && item.state[0].activity;
    if (!activity || activity.activityType !== 'match' || !activity.activityState) return null;
    track(item, activity.activityState);
    const game = activity.activityState.gameInPlay;
    if (!game || game.status !== 'ongoing' || !game.pgn || !game.timeLeft || !game.players)
      return null;
    // partija protiv bota (96% meceva) se ne obradjuje dalje
    const inRoom = seen.get(item.rid);
    if (!inRoom || !inRoom.has(game.players.w) || !inRoom.has(game.players.b)) return null;
    // sat pre sahovske pozicije: napustene partije (vecina "ongoing" u store-u) se ne ucitavaju
    if (clockLeft(game, game.lastMoveBy === 'w' ? 'b' : 'w', now) <= 0) return null;
    let pos;
    try {
      pos = position(item.rid, game.pgn);
    } catch (e) {
      return null;
    }
    if (pos.plies < 2) return null;
    if (clockLeft(game, pos.turn, now) <= 0) return null;
    const subscribers = item.subscribers || {};
    const { w, b } = game.players;
    return {
      rid: item.rid,
      matchId: item.rid.slice('room:'.length),
      white: player(w, subscribers),
      black: player(b, subscribers),
      fen: pos.fen,
      turn: pos.turn,
      plies: pos.plies,
      lastMove: pos.lastMove,
      pgn: game.pgn,
      timeClass: game.timeClass,
      // sat igraca na potezu tece od timeLeft.lastUpdatedAt; serverNow u svakoj poruci sluzi za ispravku razlike u satu klijenta
      timeLeft: game.timeLeft,
      startedAt: game.startedAt,
      lastMoveAt: game.lastMoveAt,
      spectators: Object.keys(subscribers).filter((id) => id !== w && id !== b).length,
    };
  };

  // zasto je partija izasla sa spiska: rezultat zavrsene partije, isteklo vreme ili obrisana soba
  const endInfo = (item, prev, now) => {
    const match = item?.state?.[0]?.activity?.activityState;
    if (!match) return { reason: 'removed', winner: null };
    const ended = match.endedGames || [];
    const last = ended[ended.length - 1];
    if (!match.gameInPlay && last) {
      return {
        reason: GAME_OVER_REASONS[last.gameOverReason] || last.status,
        winner: last.winner || null,
      };
    }
    if (clockLeft(prev, prev.turn, now) <= 0) return { reason: 'timeout', winner: null };
    return { reason: 'inactive', winner: null };
  };

  const update = (item, now = Date.now()) => {
    try {
      const next = summarize(item, now);
      const prev = live.get(item.rid);
      if (next) {
        live.set(item.rid, next);
        if (!prev || JSON.stringify(prev) !== JSON.stringify(next))
          broadcast('upsert', { game: next });
        return;
      }
      positions.delete(item.rid);
      if (prev) {
        live.delete(item.rid);
        broadcast('remove', { rid: item.rid, ...endInfo(item, prev, now) });
      }
    } catch (e) {
      // greska ovde ne sme da pokvari izmenu u store-u
      console.error('[live-games] greska', item && item.rid, e);
    }
  };

  const sweep = () => {
    const now = Date.now();
    live.forEach((_, rid) => {
      const item = getRoom(rid);
      if (item) return update(item, now);
      live.delete(rid);
      positions.delete(rid);
      broadcast('remove', { rid, reason: 'removed', winner: null });
    });
    // sobe koje je cleanup obrisao ne salju izmenu, pa se ovde brisu i iz spiska ko je bio u sobi
    seen.forEach((_, rid) => !getRoom(rid) && seen.delete(rid));
  };

  // ime i rejting iz websocket handshake-a (?clientId=...&clientInfo={"displayName","rating"})
  const onUpgrade = (req) => {
    try {
      const params = new URL(req.url, 'http://movex').searchParams;
      const id = params.get('clientId');
      const info = JSON.parse(params.get('clientInfo') || 'null');
      if (!id || !info) return;
      players.set(id, {
        name: info.displayName || null,
        rating: Number(info.rating) || null,
      });
      // ime moze stici posle partije, npr. kad se igrac vrati posle restarta servera
      live.forEach((game, rid) => {
        if (game.white.id !== id && game.black.id !== id) return;
        const item = getRoom(rid);
        if (item) update(item);
      });
    } catch (_) {}
  };

  const snapshot = () => ({
    serverNow: Date.now(),
    games: [...live.values()].sort((a, b) => b.startedAt - a.startedAt),
  });

  // vraca true ako je zahtev obradjen ovde, inace ga dalje obradjuje Movex
  const handleRequest = (req, res) => {
    if (req.method !== 'GET') return false;
    const { pathname } = new URL(req.url, 'http://movex');
    if (!ROUTES.includes(pathname)) return false;
    const headers = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-cache' };
    if (pathname === '/live-games') {
      res.writeHead(200, { ...headers, 'Content-Type': 'application/json' });
      res.end(JSON.stringify(snapshot()));
      return true;
    }
    res.writeHead(200, {
      ...headers,
      'Content-Type': 'text/event-stream',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    res.write('retry: 3000\n\n');
    send(res, 'snapshot', snapshot());
    streams.add(res);
    req.on('close', () => streams.delete(res));
    return true;
  };

  const start = () => {
    getAllRooms().forEach((item) => update(item));
    setInterval(sweep, SWEEP_EVERY);
    setInterval(() => streams.forEach((res) => res.write(': ping\n\n')), PING_EVERY);
    console.log(`[live-games] pokrenuto, aktivnih partija ${live.size}`);
  };

  return { update, onUpgrade, handleRequest, start };
};

module.exports = { createLiveGames };
