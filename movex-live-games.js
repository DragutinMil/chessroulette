// Aktivne partije uzivo iz Movex store-a: GET /live-games (trenutno stanje) i GET /live-games/stream (SSE izmene)
// aktivna = partija u toku, odigrali su i beli i crni, a igracu na potezu nije isteklo vreme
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

// botovi se ne povezuju na Movex (potez im igra klijent protivnika), pa ime ne stize iz handshake-a - spisak iz modules/Match/utils.ts chatBotList
const BOT_NAMES = {
  _TjQM58i13jmm000: 'Obbina',
  zldVhT0HMLRc1000: 'Yuki',
  '9yzBb59_POb9L000': 'Viola',
  '9aEXYS0xwZS21000': 'Stella',
  fH0667J9nJ1Ez000: 'Margareta',
  '-BihTlRZ-SKTL000': 'Laura',
  Pjdw8gu5kpiRk000: 'Damian',
  '8WCVE7ljCQJTW020': 'Botsworth',
  NaNuXa7Ew8Kac002: 'Botvik',
  O8kiLgwcKJWy9005: 'Botelia',
  KdydnDHbBU1JY008: 'Botaraj',
  vpHH6Jf7rYKwN010: 'Botxiang',
};
// isto pravilo kao BackToGameButton.vue: id bota ima 16 znakova
const isBot = (id) => typeof id === 'string' && id.length === 16;

const createLiveGames = ({ getRoom, getAllRooms }) => {
  const players = new Map(); // id -> { name, rating } iz clientInfo pri povezivanju na Movex
  const live = new Map(); // rid -> sazetak aktivne partije
  const positions = new Map(); // rid -> FEN i poslednji potez, racuna se samo kad se promeni PGN
  const streams = new Set();

  const send = (res, event, data) =>
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  const broadcast = (event, data) =>
    streams.forEach((res) => send(res, event, { serverNow: Date.now(), ...data }));

  const position = (rid, pgn) => {
    const cached = positions.get(rid);
    if (cached && cached.pgn === pgn) return cached;
    const chess = new Chess();
    chess.loadPgn(pgn);
    const history = chess.history({ verbose: true });
    const last = history[history.length - 1];
    const next = {
      pgn,
      fen: chess.fen(),
      turn: chess.turn(),
      plies: history.length,
      lastMove: last ? { from: last.from, to: last.to, san: last.san } : null,
    };
    positions.set(rid, next);
    return next;
  };

  // vreme koje je igracu na potezu ostalo sada - u store-u je timeLeft upisan u trenutku lastUpdatedAt
  const clockLeft = (game, turn, now) =>
    game.timeLeft[turn] - (now - game.timeLeft.lastUpdatedAt);

  const player = (id, subscribers) => {
    const info = players.get(id);
    return {
      id,
      name: BOT_NAMES[id] || (info && info.name) || null,
      rating: (info && info.rating) || null,
      isBot: isBot(id),
      online: isBot(id) ? null : !!subscribers[id],
    };
  };

  const summarize = (item, now) => {
    const activity = item.state && item.state[0] && item.state[0].activity;
    if (!activity || activity.activityType !== 'match') return null;
    const game = activity.activityState && activity.activityState.gameInPlay;
    if (!game || game.status !== 'ongoing' || !game.pgn || !game.timeLeft || !game.players)
      return null;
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
