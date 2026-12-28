import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { MovexBoundResourceFromConfig } from 'movex-react';
import { Chess, Square } from 'chess.js';
import {
  ChessMove,
  FreeBoardHistory,
  noop,
  ShortChessMove,
} from '@xmatter/util-kit';
import { PanelResizeHandle } from 'react-resizable-panels';
import confetti from 'canvas-confetti';
import { ButtonGreen } from '@app/components/Button/ButtonGreen';
import movexConfig from '@app/movex.config';
import { ResizableDesktopLayout } from '@app/templates/ResizableDesktopLayout';
import { ArrowsMap } from '@app/components/Chessboard/types';
import { useBoardTheme } from '@app/components/Chessboard/hooks/useBoardTheme';
import { getProductLabel, isProSubscription } from '@app/modules/User';
import { Paywall } from '@app/components/Paywall/Paywall';

import { useDailyLessonActivitySettings } from './hooks/useDailyLessonActivitySettings';
import {
  enqueueMovexUpdate,
  getLessonProgress,
  getSubscribeInfo,
  illegalMoveMessage,
  lessonErrorCount,
  savedStepFor,
  postLessonDone,
  postLessonStep,
  pickHintHelpMessage,
  pickVariedMessage,
  pickVariedWrongMoveMessage,
  rollPawnyRating,
  shuffleFrom,
  withPawnyRating,
  kpkWinningKingSquare,
  mateExplainHighlight,
  playWinChime,
  opponentMemoryLines,
  pickPawnPushMove,
  recordGameMemory,
  type GamePly,
  type GameOutcome,
} from './util';
import { DailyLessonDialogContainer } from './DialogContainer/DailyLessonDialogContainer';
import {
  DailyLessonActivityState,
  dailyLesson,
  findLoadedChapter,
  initialDefaultChapter,
} from './movex';
import {
  ANY_LEGAL_CHECK,
  ANY_LEGAL_REPLY,
  findLesson,
  LessonStep,
  MAX_HINTS_PER_STEP,
} from './lessonDatabase';
import { localizeLesson, tr, trf } from './lessonI18n';
import {
  analyzePosition,
  buildCrosshairArrows,
  buildSolutionArrow,
  computeLinePath,
  findSafeCheckMove,
  hasMoreUserMoves,
  isSafeCheckMove,
  illegalMoveReason,
  isValidUnorderedMove,
  kingApproachMoves,
  kingApproachTarget,
  knightElbowSquare,
  movesMatch,
  centerControlHighlight,
  resolveSolutionMove,
  pieceAt,
  pieceLegalTargets,
  resolveNextUnorderedTarget,
  resolveOpponentReply,
  requestBestMoveUci,
  rookRankSquaresByRook,
  uciToMove,
} from './lessonEngine';
import { WidgetPanel } from './components/WidgetPanel';
import { DailyLessonBoard } from './components/DailyLessonBoard';
import { NotationConvergeAnimation } from './components/NotationConvergeAnimation';
import { PawnyEngine } from './components/PawnyEngine';
import { MateDefenseEngine } from './components/MateDefenseEngine';
import { pickBoxMethodHint } from './checkmateTechnique';

// Pat, ili protivnik moze da uzme figuru koju niko ne brani (Day 30).
const wrongMoveBlunder = (
  fen: string,
  move: { from: string; to: string }
): 'stalemate' | 'hangs' | null => {
  try {
    const chess = new Chess(fen);
    chess.move({ from: move.from, to: move.to, promotion: 'q' });
    if (chess.isStalemate()) return 'stalemate';
    for (const reply of chess.moves({ verbose: true })) {
      if (!reply.captured) continue;
      const after = new Chess(chess.fen());
      after.move(reply);
      if (!after.moves({ verbose: true }).some((m) => m.to === reply.to)) {
        return 'hangs';
      }
    }
  } catch {
    // nelegalan potez - nije blunder
  }
  return null;
};

import { SendHintExplanation } from './components/WidgetPanel/SendHintExplanation';
import { LessonProgressBar } from './components/LessonProgressBar';
import { RIGHT_SIDE_SIZE_PX } from '../../constants';
import { useRoomDetails } from '../../hooks/useRoomDetails';
import { createSound } from '@app/lib/sound';
import { trackEvent } from '@app/lib/analytics';

const COACH = 'chatGPT123456';
// Day 14 "Your First Game" - Pawny-jeve poruke idu pod SVOJIM participantId-em
// (ne COACH), da bi Conversation.tsx mogao da mu prikaze sopstveni avatar/
// animaciju umesto zelenog loga. Vidi PAWNY_AVATAR_FRAMES tamo.
const PAWNY = 'pawny-bot';
const OPPONENT_REPLY_DELAY_MS = 450;
// Zavrsna animacija (quizDemoLine focus): ulazak table u prvi plan i zadrzavanje posle proslave.
const BOARD_FOCUS_TRANSITION_MS = 750;
const BOARD_FOCUS_HOLD_MS = 1800;
// step.moveHighlights pre protivnikovog odgovora - dodatno zadrzavanje (uz
// OPPONENT_REPLY_DELAY_MS) da se strelica saha stigne videti dok je kralj
// jos na napadnutom polju.
const MOVE_HIGHLIGHT_HOLD_MS = 900;

// quizClearArrowsOnMove + playMoveOnLoad: dok potez ne stigne, strelica figure krece iz njenog polaznog polja.
function upfrontHighlight(step: LessonStep, fen: string) {
  const highlight = step.quizBoardHighlight!;
  const uci = step.playMoveOnLoad;
  if (!step.quizClearArrowsOnMove || typeof uci !== 'string') return highlight;
  const from = uci.slice(0, 2);
  const to = uci.slice(2, 4);
  if (!pieceAt(fen, from)) return highlight;
  return {
    ...highlight,
    arrows: highlight.arrows?.map((a) => (a.from === to ? { ...a, from } : a)),
  };
}
// kind:'markSquares' - boja tackice za polje koje je KORISNIK trenutno
// obelezio (razlicita od quizHighlightSquares boja koje su sistemski/hint
// otkrivena resenja).
const MARK_SELECT_COLOR = '#11C6D1';
// LessonStep.highlightRookRanks (Day 17 "Two Rooks Checkmate") - ceo red na
// kom top stoji, posle SVAKOG poteza. Default (top koji samo drzi liniju) =
// ISTA zuta kao app-ovo sopstveno "last move" oznacavanje (outpostTheme.board.
// lastMoveToSquare, hooks/useTheme/defaultTheme.tsx). Top koji BAS TOM potezu
// daje sah = nasa brend zelena, da se vidi razlika "ko sece, ko sahira" na
// prvi pogled. Translucentne (fill preko celog polja, ne tanak okvir) da se
// figure ispod i dalje vide - isto vizuelno jezik kao lichess "last move".
const ROOK_RANK_CUTOFF_COLOR = 'rgba(155, 199, 0, .41)';
const ROOK_RANK_CHECK_COLOR = 'rgba(7, 218, 99, .38)';
// Boje znakova uz potez na tabli, iste kao na Lichess-u.
const MOVE_GLYPH_COLORS: Record<string, string> = {
  '!!': '#22ac38',
  '!': '#629924',
  '!?': '#ea45d8',
  '?!': '#56b4e9',
  '?': '#e69f00',
  '??': '#df5353',
  '#': '#2f2f2f',
};

type Props = {
  remoteState: DailyLessonActivityState['activityState'];
  dispatch?: MovexBoundResourceFromConfig<
    (typeof movexConfig)['resources'],
    'room'
  >['dispatch'];
};

export const DailyLessonActivity = ({
  remoteState,
  dispatch: optionalDispatch,
}: Props) => {
  const dispatch = optionalDispatch || noop;
  const settings = useDailyLessonActivitySettings();

  const moveSoundRef = useRef<HTMLAudioElement | null>(null);
  if (!moveSoundRef.current) {
    moveSoundRef.current = createSound('/chessmove.mp3');
  }
  const wrongMoveSoundRef = useRef<HTMLAudioElement | null>(null);
  if (!wrongMoveSoundRef.current) {
    wrongMoveSoundRef.current = createSound('/buzz.flac');
    wrongMoveSoundRef.current.volume = 0.4;
  }
  const stepDoneSoundRef = useRef<HTMLAudioElement | null>(null);
  if (!stepDoneSoundRef.current) {
    stepDoneSoundRef.current = createSound('/good.wav');
    stepDoneSoundRef.current.volume = 0.5;
  }

  const [wrongSquare, setWrongSquare] = useState<string | null>(null);
  const wrongMoveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  // LessonStep.wrongPathPreview (Day 17 Step 3) - isti crveni X kao
  // wrongSquare, ali TRAJAN (ne 700ms) i prikazan UNAPRED pri ucitavanju
  // koraka, ne kao posledica stvarnog pokusaja - vidi beginStep.
  const [xMarkSquares, setXMarkSquares] = useState<Square[] | null>(null);
  // "Jump over" efekat (Knight, LessonStep.jumpGlow) - polje koje skakac
  // preskace kratko zasvetli zlatno, pa se samo ugasi.
  const [glowSquare, setGlowSquare] = useState<Square | null>(null);
  const glowTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // "Reveal path" (History lekcija, LessonStep.revealPath) - polja izmedju
  // from/to se pale kvadrat po kvadrat, isti hintSquares mehanizam kao hint.
  const [revealSquares, setRevealSquares] = useState<Square[] | null>(null);
  const revealTimeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  // Board highlight (LessonStep.quizBoardHighlight) - scenski prikaz
  // strelica/obojenih polja. Koristi se na vise mesta: posle odgovora na
  // kviz pitanje (uvek, bez obzira na tacnost), posle TACNOG poteza na
  // goalCondition koraku, i odmah pri ucitavanju "watch & learn" koraka
  // (kind:'quiz' bez quizOptions - cista demonstracija, nema pitanje).
  // Generican, ne Day9/Day10-specifican. Ostaje dok korisnik ne predje na
  // sledeci korak (clearFeedback u loadStep ga gasi).
  const [quizHighlightSquares, setQuizHighlightSquares] = useState<
    | {
        square: Square;
        color: string;
        fill?: boolean;
        dot?: boolean;
        label?: string;
      }[]
    | null
  >(null);
  const [quizHighlightArrows, setQuizHighlightArrows] =
    useState<ArrowsMap | null>(null);
  // LessonStep.highlightRookRanks (Day 17) - CEO red svakog topa, posle
  // SVAKOG poteza (ne samo zavrsnog) - potpuno odvojen kanal od
  // quizHighlightSquares (FILL preko celog polja, ne okvir - vidi
  // squareRenderer ispod), da se figure ispod i dalje vide. Racuna se u
  // onMove (vidi applyRookRankHighlight), ne ovde.
  const [rookRankSquares, setRookRankSquares] = useState<
    { square: Square; color: string }[] | null
  >(null);
  const applyBoardHighlight = useCallback(
    (highlight: NonNullable<LessonStep['quizBoardHighlight']>) => {
      const { arrows, squares } = highlight;
      if (arrows?.length) {
        const arrowsMap = arrows.reduce((acc, { from, to, color }) => {
          acc[`${from}${to}-${color}`] = [from, to, color];
          return acc;
        }, {} as Record<string, [string, string, string]>);
        setQuizHighlightArrows(arrowsMap as unknown as ArrowsMap);
      } else if (arrows) {
        // Eksplicitno prazan niz brise strelice prethodnog highlight-a (Lessons 2 Day 27).
        setQuizHighlightArrows(null);
      }
      if (squares?.length) {
        setQuizHighlightSquares(
          squares.map((s) => ({
            square: s.square as Square,
            color: s.color,
            fill: s.fill,
            dot: s.dot,
            label: s.label,
          }))
        );
      }
    },
    []
  );
  // kind:'markSquares' - polja koja je KORISNIK obelezio desnim klikom
  // (desktop) ili tapom (mobilni), JEDNO PO JEDNO. Lokalno, ne ide kroz
  // movex - ovo je "u toku" selekcija pre provere, ne treba drugim
  // igracima u sobi.
  const [markedSquares, setMarkedSquares] = useState<Set<Square>>(new Set());
  // Day 27 "Chess Notation" - polje koje je korisnik POGRESNO obelezio
  // (markSquares desni klik) ILI pogresno izabrao (kviz tekstualna opcija
  // ciji naziv je polje, vidi onSelectQuizAnswer), ostaje vidljivo (plavi
  // okvir + crvena tackica, vidi squareRenderer) - korisnica eksplicitno
  // trazila da se NJENA greska jasno vidi, umesto strelica duz reda/kolone.
  // Cisti se na sledeci klik/pokusaj i na ucitavanje sledeceg koraka
  // (clearFeedback).
  const [wrongMarkedSquare, setWrongMarkedSquare] = useState<Square | null>(
    null
  );
  // LessonStep.revealSquareAnimation (Day 27 "Chess Notation") - slovo+broj
  // "spajanje" animacija (vidi NotationConvergeAnimation.tsx), okida se posle
  // SVAKOG odgovora (tacnog ili netacnog). `nonce` forsira remount (restart
  // CSS tranzicija) i kad se ISTO polje otkrije dva puta zaredom. `pieceLetter`
  // (Part C "napisi potez") - slovo figure (npr. 'N'), dodaje se ISPRED u
  // istom redosledu kojim se notacija pise (vidi onSelectQuizAnswer).
  const [revealAnimation, setRevealAnimation] = useState<{
    square: Square;
    pieceLetter?: string;
    nonce: number;
  } | null>(null);
  const revealAnimationNonceRef = useRef(0);
  const triggerRevealAnimation = useCallback(
    (square: string, pieceLetter?: string) => {
      revealAnimationNonceRef.current += 1;
      setRevealAnimation({
        square: square as Square,
        pieceLetter,
        nonce: revealAnimationNonceRef.current,
      });
    },
    []
  );
  const lastMarkNudgeAtRef = useRef(0);
  // Zadatak "tapni polje": pulsiranje oblacica sa zadatkom i brojac pokusaja poteza.
  const [taskPulseKey, setTaskPulseKey] = useState(0);
  const markWanderRef = useRef<{ id?: string; count: number }>({ count: 0 });
  // kind:'freePlay' (Day 14 "Your First Game") - broj odigranih poteza
  // (oba igraca zajedno) u tekucoj partiji, i koji indeksi iz
  // step.freePlayMessages su vec iskorisceni (nema ponavljanja u istoj
  // partiji). Resetuje se na svaki novi pocetak koraka (beginStep) - i
  // prvi put i na "Play again" (Repeat).
  const freePlyCountRef = useRef(0);
  const freePlayUsedMsgsRef = useRef<Set<number>>(new Set());
  // Potezi partije i poruka o prethodnoj partiji (pamcenje protivnika).
  const freePlayPliesRef = useRef<GamePly[]>([]);
  const gameRecordedRef = useRef(false);
  const pendingMemoryFactRef = useRef<string | null>(null);
  // Rezultat poslednje partije protiv bota (zavrsni popup bira ton po njemu).
  const [gameOutcome, setGameOutcome] = useState<GameOutcome | null>(null);
  // Samo KORISNIKOVI potezi (ne Pawny-jevi) - za motivationMessages ucestalost
  // (prvih 5 - svaki put, do 15. - na svaki 3., posle - na svaki 5.).
  const userMoveCountRef = useRef(0);
  // markSquares - potez na tabli kao odgovor (onMove je definisan pre finalizeMarkAttempt).
  const finalizeMarkAttemptRef = useRef<
    ((marked: Set<Square>) => Promise<void>) | null
  >(null);
  const lastKpkCoachRef = useRef<string | null>(null);
  const motivationUsedMsgsRef = useRef<Set<number>>(new Set());
  // LessonStep.techniqueTips (Day 20 "Deliver Mate" Phase 2) - za razliku od
  // freePlayMessages/motivationUsedMsgsRef gore, ovaj pool se RECIKLIRA kad
  // se potrosi (Set se isprazni i kreze ispocetka) umesto da samo cuti -
  // partija moze trajati duze od broja saveta u pool-u.
  const techniqueTipsUsedRef = useRef<Set<number>>(new Set());
  const lastTechniqueTipRef = useRef<number | null>(null);
  // Hint dugme u toku live AI poziva (Stockfish + ai_prompt) - LessonStep.liveHint
  // (Day 20 Phase 2). Odvojeno od standardnog hintsRef/MAX_HINTS_PER_STEP
  // brojaca (taj ovde NAMERNO nije dotaknut - live hint je dostupan
  // neograniceno, vidi onHint), samo sprecava duplo klikanje dok traje poziv.
  const [liveHintLoading, setLiveHintLoading] = useState(false);
  // checkmateTechnique.ts 'queenBoxMethod' - polje na koje je POSLEDNJI Hint
  // predlozio damu (samo kad je taj predlog bio box-fazni potez) - prosledjuje
  // se nazad u pickBoxMethodHint kao "izbegni ovo polje ako mozes", jedina
  // zastita od vezanog ponavljanja istog polja kad nijedan potez ne pravi
  // strogo poboljsanje. Resetuje se na novi korak.
  const lastHintQueenSquareRef = useRef<string | null>(null);
  // Sigurnosna brava protiv dupliranja korisnikovog poteza (freePlay) - ako
  // tabla/dnd biblioteka ikad ispali isti (from,to) dvaput veoma brzo za
  // redom (poznat "ghost click posle drag-a" tip problema), drugi poziv se
  // tiho ignorise umesto da se potez odigra dvaput.
  const lastUserMoveRef = useRef<{ key: string; at: number } | null>(null);
  // quizRetryOnWrong (Day 15 Position 6 "Yes/No") - da li je OVAJ korak vec
  // definitivno odgovoren TACNO. Namerno odvojeno od progressRef: "Got it!"
  // se otkljucuje cim se odgovori (tacno ILI netacno, vidi onSelectQuizAnswer)
  // tako da korisnik nikad ne ostane zarobljen, ali bez OVOG ref-a ponovni
  // pokusaj (Yes posle No) bi se blokirao - lessonState.progress se sinhronizuje
  // nazad u progressRef cim stigne kroz Movex (vidi efekat iznad), pa
  // progressRef sam vise NIJE pouzdan signal "da li sme ponovo da se odgovori"
  // za ovaj tip koraka.
  const quizAnsweredCorrectlyRef = useRef(false);
  // quizMoveOptions - onMove je definisan pre onSelectQuizAnswer, pa ide kroz ref.
  const onSelectQuizAnswerRef = useRef<
    ((index: number, playedUci?: string) => Promise<void>) | null
  >(null);
  // playMoveOnLoad niz u toku - odgovor na kviz ceka da se zavrsi.
  const introMovesRef = useRef<Promise<void>>(Promise.resolve());
  // Opcija odgovorena potezom na tabli - da i dugme u chatu bude oznaceno.
  const [boardQuizAnswer, setBoardQuizAnswer] = useState<{
    stepId: string;
    index: number;
  } | null>(null);
  // LessonStep.anyLegalMoveStreak/exactMoveUci/raceSolution (Day 30
  // "Graduation Checkpoint 1" Part A) - sopstveni, odvojen set refova, NE
  // deli progressRef/errorsRef semantiku standardnog teach/puzzle koraka
  // (resenje je ovde samo placeholder duzine, ne stvarna lista poteza).
  // Sve se resetuje na pocetku svakog ovakvog koraka (vidi beginStep).
  const drillStreakRef = useRef(0); // ukupno LEGALNIH poteza (anyLegalMoveStreak) - greska NE resetuje ovo, samo kosta poene
  const drillStepScoreRef = useRef(1); // frakcioni skor OVOG koraka, 1.0 start, floor 0.25
  const drillMovesPlayedRef = useRef(0); // ukupno odigranih poteza (raceSolution - za "extra moves" penal)
  const drillCurrentSquareRef = useRef<string | null>(null); // gde se figura koja se testira TRENUTNO nalazi
  // freePlay - pozicija posle korisnikovog drop-a, prikazana odmah dok Movex ne potvrdi.
  const [freePlayOptimisticFen, setFreePlayOptimisticFen] = useState<
    string | null
  >(null);
  // Reaktivna kopija freePlyCountRef - SAMO za UI gating (Take Back dugme
  // treba "bar jedna cela runda odigrana"), ref ostaje izvor istine za
  // sinhronu logiku unutar applyFreePlayPly (vidi tamo).
  const [freePlyCountState, setFreePlyCountState] = useState(0);
  // Menja se SAMO na Take Back (ne na svaki potez!) - jedini ispravan
  // trenutak da se PawnyEngine remountuje (vidi tamo zasto remount uopste
  // treba). key={freePlyCountState} je OVDE bio bug: remountuje PawnyEngine
  // na SVAKI potez (i korisnikov i Pawny-jev), a currentChapter.displayFen
  // je prop koji moze zaostati korak iza (Movex dispatch nije sinhron) - nov
  // PawnyEngine instance bi mountovala sa JOS STARIM fen-om, mislila da je
  // i dalje Pawny na potezu (jer se "aktivno" pita po zastareloj poziciji),
  // i odigrala DRUGI potez pre nego sto je korisnik uopste stigao na red.
  const [takeBackVersion, setTakeBackVersion] = useState(0);
  // Indeksi kviz koraka odgovorenih NETACNO - progress traka ih trajno
  // oboji roze (vidi LessonProgressBar.wrongSegments), ne resetuje se po
  // koraku (za razliku od ostalih feedback refova) jer treba da ostane
  // vidljivo i posle prelaska na sledece pitanje. Resetuje se na Repeat.
  const [wrongQuizSteps, setWrongQuizSteps] = useState<Set<number>>(new Set());
  // Kratak "fokus na kviz" flash - tabla se zatamni kad user pokusa potez
  // dok je aktivno kviz pitanje (vidi onMove).
  const [quizBoardNudge, setQuizBoardNudge] = useState(false);
  // potez na vec resenom koraku - Next/Start pulsira, poruka ide jednom po koraku
  const [nudgeNext, setNudgeNext] = useState(false);
  const missCountRef = useRef({ key: '', n: 0 });
  // quizDemoLine focus - tabla napred, ostatak ekrana zamucen dok traje zavrsna animacija.
  const [boardFocus, setBoardFocus] = useState(false);
  // Skip dugme tokom zavrsne animacije - prekida tekucu pauzu u quizDemoLine petlji.
  const demoSkipRef = useRef(false);
  const demoWakeRef = useRef<(() => void) | null>(null);
  const onSkipDemo = useCallback(() => {
    demoSkipRef.current = true;
    demoWakeRef.current?.();
  }, []);
  // Tabla ostaje iznad zatamnjenja dok se ono ne povuce (inace bi se zamutila na izlasku).
  const [boardLifted, setBoardLifted] = useState(false);
  useEffect(() => {
    if (boardFocus) {
      setBoardLifted(true);
      return;
    }
    const t = setTimeout(() => setBoardLifted(false), 700);
    return () => clearTimeout(t);
  }, [boardFocus]);
  const doneMoveNudgedRef = useRef(false);
  const quizNudgeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  ); // Hint dugme - 1. klik oznaci SAMO figuru koja igra, 2. klik doda i strelicu do mete.
  const [hintArrowMap, setHintArrowMap] = useState<ArrowsMap | null>(null);
  const [hintPieceSquare, setHintPieceSquare] = useState<string | null>(null);
  const hintArrowTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  // Pogresan potez - tackice na svim poljima gde STVARNO sme figura koja je
  // na potezu (ne ona koju je korisnik pogresno pomerio), plus highlight na
  // njenom polju da se vidi koju figuru treba pomeriti.
  const [wrongMoveHint, setWrongMoveHint] = useState<{
    from: string;
    targets: string[];
  } | null>(null);
  const wrongMoveHintTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  // Nivo 1 (0-600) - klik na figuru pokazuje iste tackice kao wrongMoveHint
  const [selectedSquare, setSelectedSquare] = useState<Square | undefined>();
  // Blokira tablu dok traje protivnicki odgovor ili prelazak na sledeci korak.
  const [isBusy, setIsBusy] = useState(false);
  // advanceAfterDemo: posle odgovora crnog tabla prima potez za sledeci korak (njegov indeks), obradi se kad se ucita.
  const [earlyMoveStep, setEarlyMoveStep] = useState<number | null>(null);
  const earlyMoveStepRef = useRef<number | null>(null);
  const pendingEarlyMoveRef = useRef<ShortChessMove | null>(null);
  // quizClearArrowsOnMove: strelice iz ovog polja se ne crtaju (figura je otisla), do odgovora crnog.
  const [arrowsHiddenFrom, setArrowsHiddenFrom] = useState<string | null>(null);
  // Za Game Review sobu (r<id ove sobe>) - vidi onGameReview.
  const roomDetails = useRoomDetails();
  // Intro samo za lekciju koja jos nije pocela - poruke zive u Movex-u, pa
  // posle refresh-a vec postoje. Bez ovoga "Let's start" ponovo zove
  // beginStep i duplira poruku zadatka u chatu.
  const [showIntro, setShowIntro] = useState(
    () => !findLoadedChapter(remoteState)?.messages?.length
  );
  // Popup za novu pod-temu usred lekcije (npr. rokada) - null dok korak nema
  // preStepIntro. Generican mehanizam, ne samo za King/rokadu.
  const [preStepIntro, setPreStepIntro] = useState<
    LessonStep['preStepIntro'] | null
  >(null);

  const [userData, setUserData] = useState({
    name_first: '',
    name_last: '',
    picture: '',
    is_trial: false,
    user_id: '',
    new_product_id: '',
    subscriptionProduct: '',
  });
  // pretplata ucitana - tek tada se zna da li ide Next Lesson (paywall)
  const [subscriptionKnown, setSubscriptionKnown] = useState(false);

  useEffect(() => {
    const getUserData = async () => {
      const data = await getSubscribeInfo();
      setUserData({
        name_first: data?.name_first,
        name_last: data?.name_last,
        picture: data?.profile_image_url,
        is_trial: data?.is_trial,
        user_id: data?.user_id,
        new_product_id: data?.new_product_id,
        subscriptionProduct: getProductLabel(data ?? {}),
      });
      setSubscriptionKnown(true);
    };
    getUserData();
  }, []);

  const currentChapter =
    findLoadedChapter(remoteState) || initialDefaultChapter;
  const lessonState = currentChapter.dailyLesson;
  // Tekst lekcije na izabranom jeziku (kolacic lang), bez prevoda ostaje engleski.
  const lesson = localizeLesson(findLesson(lessonState.lessonId));
  const lessonRef = useRef(lesson);
  lessonRef.current = lesson;
  // Promena strane (beli/crni) izmedju primera: tabla se blago pretopi umesto treptaja.
  const boardFadeRef = useRef<HTMLDivElement>(null);
  const prevOrientationRef = useRef(currentChapter.orientation);
  useLayoutEffect(() => {
    if (prevOrientationRef.current === currentChapter.orientation) return;
    prevOrientationRef.current = currentChapter.orientation;
    boardFadeRef.current?.animate?.(
      [
        { opacity: 0, transform: 'scale(0.985)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }, [currentChapter.orientation]);
  // Lesson.pawnyRating - rejting ove partije, nov na svaki Play again.
  const [pawnyRating, setPawnyRating] = useState<number | null>(null);
  useEffect(() => {
    setPawnyRating(rollPawnyRating(lesson));
  }, [lesson?.id]);
  const displayLesson = useMemo(
    () => withPawnyRating(lesson, pawnyRating),
    [lesson, pawnyRating]
  );
  // Sveze stanje table za loadStep (LessonStep.continuesGame).
  const chapterRef = useRef(currentChapter);
  chapterRef.current = currentChapter;

  // Zavrsena lekcija u bazi (lesson_done) otvara sledecu na stranici Lessons:
  // jednom po prolazu, tek kad stigne pretplata (is_pro); Repeat posle poslatog prolaza salje ponovo (zvezdice)
  const lessonDoneSentRef = useRef<string | null>(null);
  // Repeat-ovi pre poslatog prolaza (izgubljena partija pa Play again) - prolaz dobija 1 zvezdicu
  const repeatsRef = useRef(0);
  // completed prezivi reload (Movex), a wrongQuizSteps ne - rezultat se salje samo za zavrsetak u ovoj poseti
  const sawIncompleteRef = useRef(false);
  if (!lessonState.completed) sawIncompleteRef.current = true;
  useEffect(() => {
    if (!lessonState.completed || !lesson || !userData.user_id) return;
    if (lessonDoneSentRef.current === lesson.id) return;
    // Partija protiv bota otvara sledecu lekciju samo pobedom.
    if (lesson.opponentName && gameOutcome?.result !== 'win') return;
    lessonDoneSentRef.current = lesson.id;
    // reload vec zavrsene lekcije nije nov zavrsetak
    if (sawIncompleteRef.current) {
      trackEvent('lesson_complete', {
        lesson_id: lesson.id,
        lesson_level: lesson.level,
        lesson_day: lesson.day,
      });
    }
    postLessonDone(
      lesson,
      isProSubscription(userData.subscriptionProduct),
      sawIncompleteRef.current
        ? {
            hints: lessonState.totalHints,
            errors: lessonErrorCount(
              lesson,
              wrongQuizSteps,
              lessonState.totalErrors
            ),
            repeats: repeatsRef.current,
          }
        : null
    );
  }, [
    lessonState.completed,
    lessonState.totalHints,
    lessonState.totalErrors,
    wrongQuizSteps,
    lesson,
    gameOutcome,
    userData.user_id,
    userData.subscriptionProduct,
  ]);
  // Repeat posle poslatog prolaza je nov pokusaj (moze da popravi zvezdice), inace se broji kao ponavljanje
  const countRepeat = useCallback(() => {
    if (lesson && lessonDoneSentRef.current === lesson.id) {
      lessonDoneSentRef.current = null;
      repeatsRef.current = 0;
    } else {
      repeatsRef.current += 1;
    }
  }, [lesson]);

  // Sacuvan korak (lesson_step_save) za nastavak; Start lesson ga ceka (vidi onStartLesson)
  const resumeStepRef = useRef<Promise<number>>(Promise.resolve(0));
  useEffect(() => {
    const dbLesson = findLesson(lessonState.lessonId);
    if (!dbLesson) return;
    resumeStepRef.current = getLessonProgress().then((row) =>
      savedStepFor(row, dbLesson)
    );
  }, [lessonState.lessonId]);

  /**
   * Lesson.shuffleStepsFrom (Day 22 "Material") - koraci od tog indeksa se
   * nasumicno premestaju JEDNOM po "pokretanju" lekcije (prvi load ILI
   * Repeat - vidi onRepeatLesson ispod, koji ovaj ref eksplicitno cisti pre
   * loadStep(0)), ne na svaki render. `lesson.steps` sam (bez
   * shuffleStepsFrom) se nikad ne kopira/menja - ostali 21+ lekcija
   * nepromenjeni. Kljuc je lessonId - promena lekcije automatski re-roll-uje.
   */
  const shuffledStepsRef = useRef<{
    lessonId: string;
    steps: LessonStep[];
  } | null>(null);
  if (lesson && shuffledStepsRef.current?.lessonId !== lesson.id) {
    shuffledStepsRef.current = {
      lessonId: lesson.id,
      steps: shuffleFrom(
        lesson.steps,
        lesson.shuffleStepsFrom,
        lesson.sampleShuffledSteps
      ),
    };
  }
  const steps = shuffledStepsRef.current?.steps ?? lesson?.steps ?? [];

  // Indeks "koji po redu BROJIVI korak" je dati sirovi stepIndex - isti
  // princip kao `countableBefore` u segments ispod (LessonStep.
  // excludeFromProgress preskace kratke prelazne poruke, npr. Day 27 intro).
  // Koristi se za wrongQuizSteps/LessonProgressBar.wrongSegments - taj Set
  // mora da nosi istu "brojivu" indeksaciju kao segmenti trake, inace greska
  // na PRVOM pitanju oboji DRUGI segment (prijavljen bag - excludeFromProgress
  // korak ispred pomera sirov niz-indeks za 1 u odnosu na trakin indeks).
  const countableIndexOf = useCallback(
    (rawIndex: number) => {
      const before = steps
        .slice(0, rawIndex)
        .filter((s) => !s.excludeFromProgress).length;
      const step = steps[rawIndex];
      return step?.excludeFromProgress && step.progressAttachToPrevious
        ? Math.max(0, before - 1)
        : before;
    },
    [steps]
  );

  // Prava pozicija stigla kroz Movex - optimisticna vise ne treba.
  useEffect(() => {
    setFreePlayOptimisticFen(null);
  }, [currentChapter.displayFen]);

  /**
   * stepIndex mora lokalno iz istog razloga kao progress ispod - loadStep ga
   * sinhrono postavlja PRE bilo kog dispatch-a. Bez ovoga, `step`/progress
   * traka bi za trenutak citali STARI stepIndex (remote jos nije stigao) sa
   * VEC resetovanim progress-om (0, iz ref-a) - izgleda kao da traka na
   * trenutak "skoci nazad" na stari segment pa se onda ponovo napuni na novi.
   */
  const stepIndexRef = useRef(lessonState.stepIndex);
  const baseStep: LessonStep | null = steps[stepIndexRef.current] ?? null;
  // LessonStep.altLines: izabrana alternativna linija tekuceg koraka.
  const [altLine, setAltLine] = useState<{
    stepId: string;
    index: number;
  } | null>(null);
  const pendingAltMoveRef = useRef<ShortChessMove | null>(null);
  const step: LessonStep | null = useMemo(() => {
    const alt =
      baseStep && altLine?.stepId === baseStep.id
        ? baseStep.altLines?.[altLine.index]
        : undefined;
    if (!baseStep || !alt) return baseStep;
    const {
      firstMove: _firstMove,
      afterReply: _afterReply,
      ...overrides
    } = alt;
    return { ...baseStep, ...overrides };
  }, [baseStep, altLine]);

  // Znak uz potez na tabli (??, !!, #...), kao na Lichess-u. Cita se iz
  // labele watch koraka iste partije, pa prati i setanje kroz notaciju.
  const boardTheme = useBoardTheme();
  const focusedMove = FreeBoardHistory.findMoveAtIndex(
    currentChapter.notation.history,
    currentChapter.notation.focusedIndex
  );
  // LessonStep.boardBackdrop/moveBackdrops - stalne oznake ispod privremenih (Day 29).
  const [backdropSquares, setBackdropSquares] = useState<
    LessonStep['boardBackdrop'] | null
  >(null);
  // Posle mata tabla objasni ko matira i sta blokira kralja: podrazumevano svuda,
  // osim kad korak ima svoje objasnjenje (quizBoardHighlight) ili mateHighlight: false.
  useEffect(() => {
    if (!step || step.mateHighlight === false) return;
    // Pokazni korak (bez ponudjenih odgovora): mat oznake idu preko njegovih.
    const isWatch = step.kind === 'quiz' && !step.quizOptions?.length;
    if (!step.mateHighlight && step.quizBoardHighlight && !isWatch) return;
    const mate = mateExplainHighlight(currentChapter.displayFen);
    if (!mate) return;
    const own = isWatch ? step.quizBoardHighlight : undefined;
    const hl = own
      ? {
          arrows: [...(own.arrows ?? []), ...mate.arrows],
          squares: [
            ...(own.squares ?? []).filter(
              (o) => !mate.squares.some((m) => m.square === o.square)
            ),
            ...mate.squares,
          ],
        }
      : mate;
    // Mala pauza da ovo dodje POSLE ostalih oznaka zavrsetka koraka.
    const t = setTimeout(() => applyBoardHighlight(hl), 450);
    return () => clearTimeout(t);
  }, [currentChapter.displayFen, step?.id]);

  // Tap korak: zadatak u chatu jednom pulsira, da se vidi da je sada tap, ne potez.
  useEffect(() => {
    if (step?.kind !== 'markSquares' || !step.markRetryOnWrong) return;
    const t = setTimeout(() => setTaskPulseKey((k) => k + 1), 2600);
    return () => clearTimeout(t);
  }, [step?.id]);

  // Optimisticna pozicija se gasi tek kad Movex stigne do iste pozicije (bez trzaja nazad).
  useEffect(() => {
    if (!freePlayOptimisticFen) return;
    if (
      currentChapter.displayFen.split(' ')[0] ===
      freePlayOptimisticFen.split(' ')[0]
    ) {
      setFreePlayOptimisticFen(null);
      return;
    }
    const t = setTimeout(() => setFreePlayOptimisticFen(null), 3000);
    return () => clearTimeout(t);
  }, [currentChapter.displayFen, freePlayOptimisticFen]);
  // LessonStep.kpkWinGlow - kralj na 6. redu ispred pesaka: oznaka + zvuk pri dolasku.
  const kpkWinSquare =
    step?.kpkWinGlow && !preStepIntro && !showIntro
      ? kpkWinningKingSquare(currentChapter.displayFen)
      : null;
  // Pobednicki zvuk: jednom po primeru, prvi put kad je kralj na 6. redu ispred pesaka.
  const kpkChimedRef = useRef<{ id?: string; done: boolean }>({ done: false });
  const kpkCoachWinRef = useRef<{ id?: string; done: boolean }>({
    done: false,
  });
  useEffect(() => {
    if (!step?.kpkWinGlow) return;
    const isStart =
      currentChapter.displayFen.split(' ')[0] === step.fen.split(' ')[0];
    // Novi primer, ili freePlay krenuo ispocetka (start nije pobednicki).
    if (kpkChimedRef.current.id !== step.id || (isStart && !kpkWinSquare))
      kpkChimedRef.current = { id: step.id, done: false };
    if (kpkWinSquare && !kpkChimedRef.current.done) {
      kpkChimedRef.current.done = true;
      playWinChime();
    }
  }, [currentChapter.displayFen, step?.id, kpkWinSquare]);
  // LessonStep.moveGlyphs / otherTypeMoves[].glyph - znak uz korisnikov potez (Day 28).
  const [moveGlyph, setMoveGlyph] = useState<{
    square: string;
    glyph: string;
  } | null>(null);
  // Krug sa znakom (!, ?, #) u gornjem desnom uglu polja, boje kao na Lichess-u.
  const renderGlyphBadge = (glyph: string, boardSize: number) => (
    <span
      className="pointer-events-none absolute flex items-center justify-center rounded-full font-bold text-white"
      style={{
        top: '4%',
        right: '4%',
        width: '34%',
        height: '34%',
        fontSize: `${Math.max(10, Math.round(boardSize / 8 / 4.2))}px`,
        background: MOVE_GLYPH_COLORS[glyph] ?? '#e69f00',
        boxShadow: '0 2px 4px rgba(0,0,0,0.45)',
        letterSpacing: '-0.04em',
        zIndex: 2,
      }}
    >
      {glyph}
    </span>
  );
  const boardAnnotation = useMemo(() => {
    if (!focusedMove || focusedMove.isNonMove) return moveGlyph;
    const uci = `${focusedMove.from}${focusedMove.to}`;
    let start = stepIndexRef.current;
    while (start > 0 && steps[start]?.continuesGame) start--;
    for (let i = start; i < steps.length; i++) {
      const s = steps[i];
      if (i > start && !s.continuesGame) break;
      if (s.playMoveOnLoad !== uci) continue;
      const glyph = s.prompt.match(/(\?\?|!!|\?!|!\?|\?|!)$/)?.[1];
      if (glyph) return { square: focusedMove.to, glyph };
    }
    // util-kit stavlja '#' i na remi (npr. nedovoljno materijala), pa proveri pravi mat.
    if (focusedMove.san?.endsWith('#')) {
      let mate = false;
      try {
        mate = new Chess(currentChapter.displayFen).isCheckmate();
      } catch {
        mate = false;
      }
      if (mate) return { square: focusedMove.to, glyph: '#' };
    }
    return moveGlyph;
  }, [focusedMove, steps, moveGlyph, currentChapter.displayFen]);

  // Sigurnosna mreza (korisnica prijavila: staro quiz oznacavanje polja - npr.
  // f2 iz Part A - ostaje vidljivo na tabli i NAKON prelaska na sledeci
  // markSquares korak u Part B, cija tabla treba da bude potpuno cista dok
  // ne pokusa). clearFeedback() u loadStep vec gasi quizHighlightSquares na
  // pocetku ucitavanja, ali ovaj efekat je DODATNA garancija koja se okida
  // na SVAKU promenu aktivnog koraka, nezavisno od kog async toka je highlight
  // prvobitno postavljen (npr. 6s "pilulica" na Next dugmetu, itd).
  useEffect(() => {
    // Nastavak iste partije sa oznakom unapred: odmah nove oznake, bez praznog trenutka.
    if (
      step?.continuesGame &&
      step.kind === 'quiz' &&
      step.quizBoardHighlightUpfront &&
      step.quizBoardHighlight
    ) {
      applyBoardHighlight(upfrontHighlight(step, currentChapter.displayFen));
    } else {
      setQuizHighlightSquares(null);
      setQuizHighlightArrows(null);
    }
    setNudgeNext(false);
    doneMoveNudgedRef.current = false;
    setBoardFocus(false);
    setMoveGlyph(null);
    // Prvi korak lekcije ne ide kroz loadStep, pa njegov boardBackdrop postavi ovde.
    if (step?.boardBackdrop && progressRef.current === 0)
      setBackdropSquares(step.boardBackdrop);
  }, [step?.id]);

  const totalSteps = steps.length;
  const isLastStep = !!lesson && stepIndexRef.current === totalSteps - 1;

  /**
   * Movex state stize tek posle round-tripa, pa bi brza dva poteza zaredom
   * (a upravo to su 'teach' koraci) citala stari progress i drugi tacan potez
   * bi bio ocenjen kao greska. Ref vodi napredak lokalno.
   *
   * Dok loadStep vraca korak na pocetak, remote jos nosi stari progress -
   * bez `awaitingReset` bi ga render odmah vratio nazad i Hint bi trazio
   * potez sa mesta na kom smo stali umesto prvog.
   */
  const progressRef = useRef(lessonState.progress);
  const stepKeyRef = useRef(`${lessonState.lessonId}:${lessonState.stepIndex}`);
  const awaitingResetRef = useRef(false);
  const stepKey = `${lessonState.lessonId}:${lessonState.stepIndex}`;

  // Isti problem kao progress - hint/error brojaci moraju da se citaju lokalno,
  // ne iz (mozda zastarelog) lessonState, inace brzi uzastopni klikovi na Hint
  // svi vide isti stari broj i uvecanje se izgubi (uvek +1 od istog starog 0).
  const hintsRef = useRef(lessonState.hints);
  // hintsRef na pocetku trenutnog poteza - limit od 2 hinta vazi po potezu, ne po koraku
  const hintBaseRef = useRef(0);
  const [hintBase, setHintBase] = useState(0);
  const hintsThisMove = () => hintsRef.current - hintBaseRef.current;
  const startNewMoveHints = () => {
    hintBaseRef.current = hintsRef.current;
    setHintBase(hintsRef.current);
  };
  const errorsRef = useRef(lessonState.errors);
  const totalHintsRef = useRef(lessonState.totalHints);
  const totalErrorsRef = useRef(lessonState.totalErrors);
  // Lesson.graduationTest (Day 30) - kumulativan skor, isti princip kao
  // totalErrorsRef/totalHintsRef (ne resetuje se na Next, samo na Repeat).
  const scoreRef = useRef(lessonState.score);

  if (awaitingResetRef.current) {
    // Reset je stigao kroz Movex tek kad se poklope i korak i progress. Dok
    // se ceka, NE diramo hintsRef/errorsRef/totalRef ispod - loadStep ih je
    // vec sinhrono postavio na tacnu vrednost, a zastareo remote (koji jos
    // nosi brojeve sa proslog koraka) ne sme da ih prepise nazad.
    if (stepKey === stepKeyRef.current && lessonState.progress === 0) {
      awaitingResetRef.current = false;
    }
  } else {
    if (stepKeyRef.current !== stepKey) {
      stepKeyRef.current = stepKey;
      progressRef.current = lessonState.progress;
      hintsRef.current = lessonState.hints;
      errorsRef.current = lessonState.errors;
    } else if (lessonState.progress > progressRef.current) {
      progressRef.current = lessonState.progress;
    }
    if (lessonState.hints > hintsRef.current)
      hintsRef.current = lessonState.hints;
    if (lessonState.errors > errorsRef.current)
      errorsRef.current = lessonState.errors;
    if (lessonState.totalHints > totalHintsRef.current)
      totalHintsRef.current = lessonState.totalHints;
    if (lessonState.totalErrors > totalErrorsRef.current)
      totalErrorsRef.current = lessonState.totalErrors;
    if (lessonState.score > scoreRef.current)
      scoreRef.current = lessonState.score;
  }
  const progress = progressRef.current;

  /**
   * Svaki dispatch koji salje "sledece stanje lekcije" mora hintove/greske
   * da uzme odavde (refovi), ne iz `lessonState` (movex prop) - on moze biti
   * koji korak zastareo, pa bi npr. potez koji zavrsi primer (mat) tihо
   * prepisao broj hintova/gresaka nazad na staru vrednost od pre klika na
   * Hint. `patch` ide poslednji, pa i dalje moze eksplicitno da ih promeni
   * (npr. loadStep resetuje hints/errors na 0 za novi korak).
   */
  const withCounters = useCallback(
    (patch: Partial<dailyLesson>): dailyLesson => ({
      ...lessonState,
      hints: hintsRef.current,
      errors: errorsRef.current,
      totalHints: totalHintsRef.current,
      totalErrors: totalErrorsRef.current,
      score: scoreRef.current,
      ...patch,
    }),
    [lessonState]
  );

  // kind:'freePlay' (Day 14) nema solution niz (ostaje []) - "zavrsen" znaci
  // partija je stvarno gotova (mat/pat/remi), ne progress>=0 koje bi bilo
  // odmah tacno od samog pocetka i blokiralo tablu pre prvog poteza.
  const isStepComplete =
    !!step &&
    (step.kind === 'freePlay'
      ? // freePlayGoal 'promote' usred lekcije - bezbedna dama dispatchuje progress 1
        lessonState.completed || (!!step.freePlayGoal && progress >= 1)
      : progress >= step.solution.length);
  // "Watch & learn" kviz korak bez quizOptions (npr. Day 10 primeri bez
  // poteza) i kind:'markSquares' - zavrsen je odmah/cim korisnik zavrsi
  // obelezavanje, ali korisnik treba NEOGRANICENO vreme da pogleda
  // tablu/procita tekst pre nego sto predje dalje. Namerno NE ulazi u
  // nextReady (iskljucuje 6s auto-advance fill, pun-ekran zatamnjenje i
  // pulsiranje dole - sve to je za "upravo resen potez", ne za demonstraciju
  // ili tek zavrseno obelezavanje). Next/Got it dugme ostaje klikabilno
  // (isStepComplete je i dalje true), samo bez te agresivne najave.
  const isWatchStep =
    (step?.kind === 'quiz' && !step.quizOptions) ||
    step?.kind === 'markSquares' ||
    !!step?.noAutoAdvance ||
    // LessonStep.autoAdvanceOnCorrect (Day 31) - korak vec ima SOPSTVENI,
    // brzi (1100ms) auto-advance na tacan odgovor. Bez ovoga, standardna 6s
    // "pilulica" ispod bi istovremeno trcala UPOREDO sa njim - kad bi oba
    // na kraju pozvala onNextStep() (npr. ako pilulicin tajmer kasni i jos
    // uvek "visi" kad sledeci korak vec ucita), drugi poziv bi preskocio
    // SLEDECI korak bez da ga korisnik ikad vidi/odgovori (korisnicin
    // prijavljen bag - Day 31 Q12 "progutano"). Generican mehanizam.
    !!step?.autoAdvanceOnCorrect;
  // Next je spreman za klik - i progress traka i Next dugme slave isti trenutak.
  const nextReady =
    !lessonState.completed &&
    isStepComplete &&
    !isBusy &&
    !isLastStep &&
    !isWatchStep;

  /**
   * Progress traka broji 5 delova, ne 9: svaki 'teach' korak je svoj deo, a
   * svih pet puzzli cine poslednji deo koji se puni kako se resavaju.
   */
  const segments = useMemo(() => {
    // lesson.flatProgressSegments - OTKAZUJE grupisanje ispod: svaki korak
    // (ukljucujuci trailing puzzle korake) dobija SVOJ segment. Koristi se
    // kad su puzzle koraci tematski razliciti, pojedinacno imenovani primeri
    // (npr. Day 10 "Find the checkmate"), ne ponovljena vezba istog tipa -
    // inace bi JEDNA greska na BILO KOJOJ od njih obojila ceo spojeni
    // segment, iako su ostale tacne.
    if (lesson?.flatProgressSegments) {
      // LessonStep.excludeFromProgress (Day 27 "Chess Notation") - kratki
      // prelazni "watch & learn" koraci se ne racunaju u traku - "current"
      // je broj BROJIVIH koraka PRE tekuceg, ne sirov niz-indeks.
      const stepIndex = stepIndexRef.current;
      const countableTotal = steps.filter((s) => !s.excludeFromProgress).length;
      const countableBefore = steps
        .slice(0, stepIndex)
        .filter((s) => !s.excludeFromProgress).length;
      const currentIsCountable = !steps[stepIndex]?.excludeFromProgress;
      // Grupa poteza (Decoy: deo na tabli jednog primera) = jedan segment, puni se potez po potez.
      const attaches = (i: number) =>
        !!steps[i]?.excludeFromProgress && !!steps[i]?.progressAttachToPrevious;
      const inGroup =
        attaches(stepIndex) || (currentIsCountable && attaches(stepIndex + 1));
      if (inGroup) {
        let g = stepIndex;
        while (g > 0 && attaches(g)) g--;
        let end = g + 1;
        while (attaches(end)) end++;
        const size = end - g;
        const done = stepIndex - g + (isStepComplete ? 1 : 0);
        const segIndex = steps
          .slice(0, g)
          .filter((st) => !st.excludeFromProgress).length;
        return {
          total: countableTotal,
          current: segIndex,
          completed: segIndex,
          currentFraction: Math.min(1, done / size),
        };
      }
      return {
        total: countableTotal,
        current: countableBefore,
        // kind:'freePlay' (Day 14) nema solution.length da deli (ostaje []) -
        // bez ove provere bilo bi 0/0 = NaN, pa nevalidan CSS width.
        completed: countableBefore,
        currentFraction:
          currentIsCountable && step && step.solution.length
            ? progress / step.solution.length
            : 0,
      };
    }
    // Samo TRAILING niz puzzle-koraka na KRAJU niza (npr. Rook/Bishop-ovih 5
    // vezbi) se grupise u jedan "vezbaj" segment. Puzzle korak koji NIJE deo
    // te zavrsne grupe (npr. Kingov "uhvati pesaka" usred lekcije) dobija
    // SVOJ segment kao i svaki teach korak - ne sme da se grupise sa
    // stvarima posle njega.
    let trailingPuzzleStart = steps.length;
    while (
      trailingPuzzleStart > 0 &&
      steps[trailingPuzzleStart - 1].kind === 'puzzle'
    ) {
      trailingPuzzleStart -= 1;
    }
    const trailingPuzzleCount = steps.length - trailingPuzzleStart;
    const total = trailingPuzzleStart + (trailingPuzzleCount > 0 ? 1 : 0);
    const stepIndex = stepIndexRef.current;

    if (stepIndex < trailingPuzzleStart) {
      return {
        total,
        current: stepIndex,
        completed: stepIndex,
        currentFraction:
          step && step.solution.length ? progress / step.solution.length : 0,
      };
    }

    const solvedPuzzles =
      stepIndex - trailingPuzzleStart + (isStepComplete ? 1 : 0);
    return {
      total,
      current: trailingPuzzleStart,
      completed:
        trailingPuzzleStart + (solvedPuzzles >= trailingPuzzleCount ? 1 : 0),
      currentFraction: trailingPuzzleCount
        ? solvedPuzzles / trailingPuzzleCount
        : 0,
    };
  }, [lesson, step, progress, isStepComplete]);

  // Chat ritam: sledeca poruka (i automatski potez) ceka da se prethodna ispise do kraja.
  const chatBusyUntilRef = useRef(0);
  const reserveChatSlot = (content: string) => {
    const now = Date.now();
    const start = Math.max(now, chatBusyUntilRef.current);
    // TypewriterText kuca ~8ms po znaku; malo rezerve za render i pauza posle.
    const typing = Math.min(4000, content.length * 11 + 350);
    chatBusyUntilRef.current = start + typing;
    return start - now;
  };
  const waitForChat = useCallback(async () => {
    const wait = chatBusyUntilRef.current - Date.now();
    if (wait > 0) await new Promise<void>((r) => setTimeout(r, wait));
  }, []);
  const sendCoachMessage = useCallback(
    async (text: string, kind?: 'task' | 'wrongQuizAnswer') => {
      // poruke upisane u kod prevode se ovde, tekst lekcije je vec preveden
      const content = tr(text);
      const delay = reserveChatSlot(content);
      const send = () =>
        enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:writeMessage',
            payload: { content, participantId: COACH, idResponse: '', kind },
          })
        );
      // Poruka koja ceka red u chatu ne zakljucava tablu: salje se u pozadini.
      if (delay > 0) {
        setTimeout(() => {
          send();
        }, delay);
        return;
      }
      return send();
    },
    [dispatch]
  );

  /** Day 14 "Your First Game" - Pawny-jeve poruke u toku partije (vidi
   * applyFreePlayPly), odvojene od sendCoachMessage da dobiju sopstveni
   * avatar u Conversation.tsx. Zavrsna poruka ("Interesting game...") i dalje
   * ide kao Coach (tako je i navedeno u tiketu), samo poruke iz pool-a. */
  const sendPawnyMessage = useCallback(
    (content: string) =>
      enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:writeMessage',
          payload: {
            content: tr(content),
            participantId: PAWNY,
            idResponse: '',
          },
        })
      ),
    [dispatch]
  );

  /**
   * Zadatak koraka ide u posebnom oblacicu, odvojenom od obicnog chata. Za
   * kviz pitanje (kind:'quiz') ovo JE pitanje samo - dugmad sa odgovorima se
   * dodaju odmah ispod njega, u istom skrolujucem toku (Conversation.tsx).
   */
  const sendStepIntro = useCallback(
    (target: LessonStep) =>
      sendCoachMessage(`**${target.prompt}**\n\n${target.introText}`, 'task'),
    [sendCoachMessage]
  );

  /**
   * `keepHintArrow` - kad su hintovi za korak potroseni, poslednja strelica
   * ostaje na tabli (korisnik nema vise nista drugo da se osloni) - ne brise
   * se na pogresan potez, samo kad se ucita novi korak ili zatrazi nov hint.
   */
  const clearFeedback = useCallback((opts?: { keepHintArrow?: boolean }) => {
    if (wrongMoveTimeoutRef.current) clearTimeout(wrongMoveTimeoutRef.current);
    if (wrongMoveHintTimeoutRef.current)
      clearTimeout(wrongMoveHintTimeoutRef.current);
    if (glowTimeoutRef.current) clearTimeout(glowTimeoutRef.current);
    revealTimeoutsRef.current.forEach(clearTimeout);
    revealTimeoutsRef.current = [];
    setWrongSquare(null);
    setWrongMoveHint(null);
    setGlowSquare(null);
    setRevealSquares(null);
    setQuizHighlightSquares(null);
    setQuizHighlightArrows(null);
    setMarkedSquares(new Set());
    setWrongMarkedSquare(null);
    setRevealAnimation(null);
    if (!opts?.keepHintArrow) {
      if (hintArrowTimeoutRef.current)
        clearTimeout(hintArrowTimeoutRef.current);
      setHintArrowMap(null);
      setHintPieceSquare(null);
    }
  }, []);

  /** Odigrava protivnicki odgovor u puzzle koracima. */
  const playOpponentReply = useCallback(
    async (
      fenAfterUserMove: string,
      replyUci: string,
      nextLesson: dailyLesson
    ) => {
      const reply = resolveOpponentReply(fenAfterUserMove, replyUci);
      if (!reply) return null;

      await new Promise<void>((resolve) =>
        setTimeout(resolve, OPPONENT_REPLY_DELAY_MS)
      );
      await waitForChat();
      moveSoundRef.current?.play().catch(() => {});
      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:addDailyLessonMove',
          payload: {
            // promoteTo mora da se prenese - ChessFENBoard.move() BEZ njega
            // ne promovise automatski u damu, samo ostavi pesaka na mestu.
            move: {
              from: reply.from,
              to: reply.to,
              ...(reply.promoteTo
                ? { promoteTo: reply.promoteTo as ChessMove['promoteTo'] }
                : {}),
            },
            lesson: nextLesson,
          },
        })
      );
      return `${reply.from}${reply.to}`;
    },
    [dispatch, waitForChat]
  );

  /**
   * Salje uvodnu poruku koraka i, ako prvi potez u solution nizu pripada
   * PROTIVNIKU (boja razlicita od orientation - npr. "crni je vec na potezu"),
   * odigra ga automatski pre nego sto korisnik uopste dobije kontrolu.
   * Generican mehanizam - ne samo za King "hvata pesaka" primer.
   */
  const beginStep = useCallback(
    async (target: LessonStep) => {
      const playLoadMoves = async (uciMoves: string | string[]) => {
        // Niz poteza (Lessons 2 Day 5 demo) se igra jedan po jedan.
        const key = stepKeyRef.current;
        const moves = ([] as string[]).concat(uciMoves);
        introMovesRef.current = (async () => {
          for (const uci of moves) {
            await new Promise<void>((resolve) =>
              setTimeout(resolve, OPPONENT_REPLY_DELAY_MS)
            );
            if (stepKeyRef.current !== key) break;
            await waitForChat();
            const introMove = uciToMove(uci);
            moveSoundRef.current?.play().catch(() => {});
            await enqueueMovexUpdate(() =>
              dispatch({
                type: 'loadedChapter:addDailyLessonMove',
                payload: { move: { from: introMove.from, to: introMove.to } },
              })
            );
          }
        })();
        await introMovesRef.current;
      };

      // Watch korak bez pitanja (Lessons 2 Day 15): prvo potez, pa komentar o njemu.
      const isWatchMove =
        target.kind === 'quiz' &&
        !target.quizOptions &&
        !!target.playMoveOnLoad;
      if (isWatchMove) await playLoadMoves(target.playMoveOnLoad!);

      await sendStepIntro(target);

      // LessonStep.anyLegalMoveStreak/exactMoveUci/raceSolution (Day 30
      // "Graduation Checkpoint 1" Part A) - svez pocetak za svaki ovakav
      // korak: streak na 0, skor koraka na pun 1.0, figura koja se testira
      // POCINJE na drillPieceSquare (menja se kako se igra).
      if (
        target.kind === 'teach' &&
        (target.anyLegalMoveStreak ||
          target.exactMoveUci ||
          target.raceSolution)
      ) {
        drillStreakRef.current = 0;
        drillStepScoreRef.current = 1;
        drillMovesPlayedRef.current = 0;
        drillCurrentSquareRef.current = target.drillPieceSquare ?? null;
      }
      // LessonStep.scoredMarkSquares/quizScoredRetry (Day 31 "Graduation
      // Test 2" Q13/Q14) - isti "skor koraka pocinje na 1.0" princip, deli
      // isti ref (drillStepScoreRef) - ova dva tipa koraka se nikad ne
      // preklapaju sa anyLegalMoveStreak/exactMoveUci/raceSolution (razliciti
      // `kind`), pa je bezbedno deliti.
      if (
        (target.kind === 'markSquares' && target.scoredMarkSquares) ||
        (target.kind === 'quiz' && target.quizScoredRetry) ||
        // Lessons 2 Day 31/32: puzzle u testu, skor koraka od 1.0 nanize.
        (target.kind === 'puzzle' && !!lesson?.graduationTest)
      ) {
        drillStepScoreRef.current = 1;
      }

      // LessonStep.requireLegalCheck (Day 26 "Perpetual Check") - "zagreva"
      // minimax memo-kes ODMAH pri ucitavanju koraka (fire-and-forget, posle
      // intro poruke je vec poslata), ne tek na prvi potez/Hint klik - tako
      // je prvi stvaran potez/Hint vec brz umesto da korisnik ceka 1-2s bas
      // kad pokusa nesto da odigra. setTimeout(0) da ne blokira ovaj isti
      // render ciklus (intro tekst stigne na ekran prvo).
      if (target.kind === 'puzzle' && target.requireLegalCheck) {
        const totalRounds = Math.ceil(target.solution.length / 2);
        setTimeout(() => findSafeCheckMove(target.fen, totalRounds), 0);
      }

      // kind:'freePlay' (Day 14 "Your First Game") - prava partija, ne
      // skriptovana vezba. Samo reset brojaca za novu partiju (i prvi put i
      // na "Play again") - popup/completed su vec false iz pocetnog stanja,
      // nema potrebe da se ovde eksplicitno gase kao kod watch koraka.
      if (target.kind === 'freePlay') {
        freePlyCountRef.current = 0;
        setFreePlyCountState(0);
        setTakeBackVersion(0);
        freePlayUsedMsgsRef.current = new Set();
        userMoveCountRef.current = 0;
        motivationUsedMsgsRef.current = new Set();
        techniqueTipsUsedRef.current = new Set();
        lastHintQueenSquareRef.current = null;
        lastUserMoveRef.current = null;
        freePlayPliesRef.current = [];
        gameRecordedRef.current = false;
        setGameOutcome(null);
        pendingMemoryFactRef.current = null;
        // Protivnik se seca tvoje prethodne partije (protiv drugog bota).
        const memory = lessonRef.current?.opponentName
          ? opponentMemoryLines(lessonRef.current.opponentName)
          : null;
        if (memory) {
          pendingMemoryFactRef.current = memory.fact;
          await sendPawnyMessage(memory.opener);
        }
        setIsBusy(false);
        return;
      }

      // "Watch & learn" kviz korak bez quizOptions (npr. Day 10 "primeri bez
      // poteza") - nema pitanje da se odgovori, samo prikaz pozicije +
      // objasnjenje. Zavrsava se odmah pri ucitavanju (progress na kraj),
      // board highlight se prikazuje odmah, Next dugme dole postaje
      // dostupno bez ikakve akcije korisnika. Generican mehanizam.
      if (target.kind === 'quiz' && !target.quizOptions) {
        progressRef.current = target.solution.length;
        if (target.quizBoardHighlight) {
          applyBoardHighlight(target.quizBoardHighlight);
        }
        // popup/completed MORAJU eksplicitno ovde - withCounters siri ceo
        // STARI lessonState, a ako je koran malopre bio na zavrsnom ekranu
        // (Repeat sa poslednjeg koraka), taj stari lessonState jos uvek nosi
        // popup:true/completed:true dok Movex ne stigne nazad. Bez ovoga bi
        // se zavrsni popup odmah ponovo pojavio na prvom (watch) koraku.
        await enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:setDailyLesson',
            payload: withCounters({
              progress: target.solution.length,
              popup: false,
              completed: false,
            }),
          })
        );
        // Prelaz izmedju vecih tematskih celina (npr. Day 11 "Bravo! Let's
        // move on...") - dodatna poruka POSLE standardnog zavrsetka, Next
        // dugme (umesto Got it) se bira u WidgetPanel preko nextButtonText.
        if (target.transitionText) {
          await sendCoachMessage(target.transitionText);
        }
        setIsBusy(false);
        return;
      }

      // Linija/oznaka vec nacrtana PRE pitanja (npr. Day 11 Section C -
      // "sta je ovo nacrtano?") - za razliku od standardnog kviz highlight-a
      // koji se otkriva tek POSLE odgovora, ovde je sam predmet pitanja.
      if (
        target.kind === 'quiz' &&
        target.quizOptions &&
        target.quizBoardHighlightUpfront &&
        target.quizBoardHighlight
      ) {
        applyBoardHighlight(upfrontHighlight(target, target.fen));
      }
      // Puzzle: highlight prvog poteza vidljiv odmah, kao instruktivan primer (Lessons 2 Day 17).
      const firstGuideHighlight = target.moveGuides?.[0]?.highlight;
      if (
        target.kind === 'puzzle' &&
        target.quizBoardHighlightUpfront &&
        firstGuideHighlight
      ) {
        applyBoardHighlight(firstGuideHighlight);
      }

      // LessonStep.playMoveOnLoad (Day 27 "Chess Notation" Part C) - tabla
      // POCINJE sa figurom na POLAZNOM polju (`target.fen`) i odigra STVARAN
      // potez do odredista CIM se korak ucita, pre bilo kog odgovora -
      // korisnica trazila da vidi pravi potez (npr. konj Ng1-f3), ne samo
      // gotovu poziciju, da pitanje "kako bi ovo zapisao" opisuje ono sto je
      // STVARNO video. Mala pauza pre poteza (isti princip kao protivnikov
      // odgovor u puzzle koracima) da polazna pozicija stigne da se vidi.
      if (target.kind === 'quiz' && target.playMoveOnLoad) {
        const loadKey = stepKeyRef.current;
        await playLoadMoves(target.playMoveOnLoad);
        // Figura stigla - strelica sada krece iz njenog novog polja.
        if (
          target.quizClearArrowsOnMove &&
          target.quizBoardHighlightUpfront &&
          target.quizBoardHighlight &&
          stepKeyRef.current === loadKey
        )
          applyBoardHighlight(target.quizBoardHighlight);
      }

      // Strelica do resenja vidljiva ODMAH, bez cekanja Hint klika (npr.
      // Day 12 "Bring It On!" - vodjeno izvodjenje, ne testiranje znanja).
      if (
        (target.kind === 'teach' || target.kind === 'puzzle') &&
        target.showSolutionArrowUpfront
      ) {
        const uci = target.solution[0];
        if (uci) setHintArrowMap(buildSolutionArrow(uci));
      }

      // "Zasto NE ovaj ocigledan potez" upozorenje, vidljivo ODMAH (npr. Day
      // 17 Step 3 - zasto rook ne moze da sahira odavde) - roze strelica(e) +
      // trajan crveni X, isti vizuelni jezik kao stvaran pogresan potez, samo
      // prikazan unapred kao objasnjenje, ne kao posledica pokusaja.
      if (
        (target.kind === 'teach' || target.kind === 'puzzle') &&
        target.wrongPathPreview
      ) {
        applyBoardHighlight({
          arrows: target.wrongPathPreview.arrows.map(({ from, to }) => ({
            from,
            to,
            color: '#f2358d',
          })),
        });
        setXMarkSquares(target.wrongPathPreview.squares as Square[]);
      }

      // LessonStep.highlightRookRanks (Day 17) - vidljivo ODMAH i PRE
      // prvog poteza, ne tek posle njega (onMove racuna isto posle svakog
      // sledeceg poteza) - korisnik od samog pocetka vidi koji top vec sad
      // drzi kralja, koji je slobodan da se pomeri. Nema "koji je upravo
      // sahirao" boje ovde (nema jos odigranog poteza) - oba reda isti,
      // podrazumevani ton.
      if (
        (target.kind === 'teach' || target.kind === 'puzzle') &&
        target.highlightRookRanks
      ) {
        const rookGroups = rookRankSquaresByRook(
          target.fen,
          target.orientation
        );
        setRookRankSquares(
          rookGroups.flatMap(({ rankSquares }) =>
            rankSquares.map((sq) => ({
              square: sq as Square,
              color: ROOK_RANK_CUTOFF_COLOR,
            }))
          )
        );
      }

      const firstUci = target.solution[0];
      if (
        target.kind === 'puzzle' &&
        firstUci &&
        firstUci !== ANY_LEGAL_REPLY
      ) {
        const { from } = uciToMove(firstUci);
        const mover = pieceAt(target.fen, from);
        if (mover && mover.color !== target.orientation) {
          progressRef.current = 1;
          // popup/completed eksplicitno iz istog razloga kao watch-koraci
          // iznad - ako je ovo prvi korak posle Repeat-a sa zavrsnog ekrana,
          // withCounters bi inace preko starog lessonState vratio popup
          // nazad na true.
          await playOpponentReply(
            target.fen,
            firstUci,
            withCounters({ progress: 1, popup: false, completed: false })
          );
          // Bag (Day 29 "Caro-Kann", orientation:'b') - showSolutionArrowUpfront
          // iznad je vec nacrtala strelicu za solution[0], ALI to je bas
          // potez koji je OVDE upravo auto-odigrao protivnik, ne korisnikov.
          // Korisnik ostaje bez strelice za SVOJ stvarni prvi potez
          // (solution[1]) dok ne pogodi slucajno ili ne zatrazi Hint -
          // "vodjenje" se prekida pre nego sto i pocne. Ponovo nacrtaj
          // strelicu OVDE, sada za solution[1] - isti princip kao re-arm
          // logika u onMove za svaki sledeci potez.
          if (target.showSolutionArrowUpfront) {
            const nextUci = target.solution[1];
            if (nextUci) setHintArrowMap(buildSolutionArrow(nextUci));
          }
        }
      }
      setIsBusy(false);
    },
    [
      sendStepIntro,
      playOpponentReply,
      withCounters,
      applyBoardHighlight,
      dispatch,
      sendCoachMessage,
      sendPawnyMessage,
    ]
  );

  /** Ucitava zadati korak na tablu i resetuje napredak u njemu. */
  const loadStep = useCallback(
    async (stepIndex: number, lessonPatch: Partial<dailyLesson> = {}) => {
      // Cita ref-a DIREKTNO (ne zatvoreni `steps`) - onRepeatLesson gore
      // mutira shuffledStepsRef SINHRONO, TACNO pre ovog poziva; zatvoreni
      // `steps` bi i dalje bio stara (pred-reroll) vrednost iz ovog render-a
      // dok React ne zavrti sledeci render.
      const target = (shuffledStepsRef.current?.steps ?? steps)[stepIndex];
      if (!target) return;
      // Nastavak iste partije: bez novog FEN importa, notacija cuva sve poteze.
      const gameHistory = chapterRef.current.notation.history;
      const continuesGame =
        !!target.continuesGame &&
        stepIndexRef.current === stepIndex - 1 &&
        gameHistory.length > 0;
      // LessonStep.keepBoard: kviz zadrzava tablu i stranu prethodnog koraka.
      const keepBoard =
        !!target.keepBoard && stepIndexRef.current === stepIndex - 1;

      clearFeedback();
      if (!pendingEarlyMoveRef.current) setArrowsHiddenFrom(null);
      // Nastavak partije: nove oznake odmah, bez prazne table izmedju poteza.
      if (
        continuesGame &&
        target.kind === 'quiz' &&
        target.quizBoardHighlightUpfront &&
        target.quizBoardHighlight
      ) {
        applyBoardHighlight(target.quizBoardHighlight);
      }
      // NIJE u clearFeedback - taj se zove i na pogresan potez, gde top nije
      // stvarno pomeren pa stari rook-rank highlight i dalje tacno opisuje
      // tablu. Resetuje se SAMO ovde, na ucitavanje novog koraka.
      setRookRankSquares(null);
      setXMarkSquares(null);
      setIsBusy(true);
      // Napredak vracamo odmah, a `awaitingReset` drzi tu nulu dok stari
      // remote progress ne bude zamenjen - vazi i za Repeat (isti korak) i
      // za Next (novi korak), jer oba do tad citaju zastareo state. Isto
      // vazi za hintove/greske po koraku - svaki novi FEN pocinje od 0,
      // odmah, ne cekajuci da remote stigne (inace stari hintsRef ostane
      // "zaglavljen" na broju sa proslog koraka i Hint dugme lazno javlja
      // da su hintovi vec potroseni na sasvim novom primeru).
      progressRef.current = 0;
      setAltLine(null);
      pendingAltMoveRef.current = null;
      hintsRef.current = 0;
      hintBaseRef.current = 0;
      setHintBase(0);
      errorsRef.current = 0;
      quizAnsweredCorrectlyRef.current = false;
      // Ukupni brojaci se diraju samo kad ih poziv eksplicitno resetuje
      // (Repeat) - Next ih ne prosledjuje, pa ostaju kakvi jesu (akumuliraju
      // se kroz celu lekciju).
      if (lessonPatch.totalHints !== undefined)
        totalHintsRef.current = lessonPatch.totalHints;
      if (lessonPatch.totalErrors !== undefined)
        totalErrorsRef.current = lessonPatch.totalErrors;
      if (lessonPatch.score !== undefined) scoreRef.current = lessonPatch.score;
      stepKeyRef.current = `${lessonState.lessonId}:${stepIndex}`;
      stepIndexRef.current = stepIndex;
      awaitingResetRef.current = true;
      // korak ide u bazu (lesson_step_save); findLesson, ne `lesson`, da loadStep ne menja identitet
      const dbLesson = findLesson(lessonState.lessonId);
      if (dbLesson) postLessonStep(dbLesson, stepIndex);

      // Stalne oznake: nove iz koraka, inace ostaju samo kroz nastavak iste partije.
      if (target.boardBackdrop) setBackdropSquares(target.boardBackdrop);
      else if (!continuesGame) setBackdropSquares(null);

      if (continuesGame) {
        // Ako je korisnik setao kroz notaciju, vrati tablu na poslednji potez.
        await enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:focusHistoryIndex',
            payload: FreeBoardHistory.getLastIndexInHistory(gameHistory),
          })
        );
      } else if (!keepBoard) {
        await enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:import',
            payload: { input: { type: 'FEN', val: target.fen } },
          })
        );
      }
      if (!keepBoard) {
        await enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:setOrientation',
            payload: { color: target.orientation },
          })
        );
      }
      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          payload: withCounters({
            stepIndex,
            progress: 0,
            popup: false,
            ...lessonPatch,
          }),
        })
      );

      // Korak sa preStepIntro ceka klik na taj popup pre nego sto se
      // introText/protivnikov prvi potez uopste odigraju - vidi
      // onDismissPreStepIntro. isBusy ostaje true (tabla blokirana) dotle.
      if (target.preStepIntro) {
        setPreStepIntro(target.preStepIntro);
        return;
      }

      await beginStep(target);
    },
    [
      steps,
      lessonState,
      dispatch,
      clearFeedback,
      withCounters,
      beginStep,
      applyBoardHighlight,
    ]
  );

  const onDismissPreStepIntro = useCallback(() => {
    setPreStepIntro(null);
    if (step) beginStep(step);
  }, [step, beginStep]);

  const onNextStep = useCallback(() => {
    if (isLastStep) return;
    // Hintovi i greske su po koraku (svaki FEN nosi svoja 2 hinta), ne
    // kumulativni za celu lekciju - moraju se resetovati na svaki novi korak.
    return loadStep(stepIndexRef.current + 1, { errors: 0, hints: 0 });
  }, [isLastStep, loadStep]);

  const onWrongMove = useCallback(
    async (move: ShortChessMove, otherTypeMessage?: string) => {
      clearFeedback({ keepHintArrow: hintsThisMove() >= MAX_HINTS_PER_STEP });
      setWrongSquare(move.to);
      wrongMoveTimeoutRef.current = setTimeout(() => setWrongSquare(null), 700);

      // Hint uvek pokazuje FIGURU KOJA TREBA DA IGRA i njena stvarna moguca
      // polja - ne polje koje je korisnik pogresno pomerio. Ako korisnik npr.
      // pomeri kralja umesto lovca, ovo i dalje tacno pokazuje lovca. Za
      // unorderedTargets korak, polazno polje se cita sa trenutne pozicije
      // figure (resenje vise nema fiksan redosled/from po indeksu).
      // goalCondition korak (npr. "nadji mat u jednom") nema fiksno "tacno"
      // polje - ne postoji jedan unapred odredjen potez da bi se njegov
      // pocetni kvadrat ovde oznacio, a i ne bismo smeli da ga nagovestimo.
      if (step && !step.goalCondition && !lesson?.graduationTest) {
        // LessonStep.requireLegalCheck (Day 26) - "from" nije u solution-u
        // (ANY_LEGAL_CHECK marker, ne UCI) - figura koja igra je UVEK dama,
        // trazi se na trenutnoj tabli umesto citanja iz resenja.
        const from = step.unorderedTargets
          ? resolveNextUnorderedTarget(currentChapter.displayFen, step)?.from
          : step.requireLegalCheck
          ? (() => {
              try {
                const board = new Chess(currentChapter.displayFen).board();
                for (const row of board) {
                  for (const sq of row) {
                    if (
                      sq &&
                      sq.type === 'q' &&
                      sq.color === step.orientation
                    ) {
                      return sq.square as Square;
                    }
                  }
                }
              } catch {
                // ignore
              }
              return undefined;
            })()
          : resolveSolutionMove(
              currentChapter.displayFen,
              step.solution[progressRef.current] ?? ''
            )?.from;
        if (from) {
          const targets = pieceLegalTargets(currentChapter.displayFen, from);
          // Ostaje na tabli dok korisnik ne odigra sledeci potez (tacan ili
          // pogresan) - ne gasi se samo posle par sekundi.
          setWrongMoveHint({ from, targets });
        }
      }

      // Strelica do resenja se otkriva ODMAH na prvi promasaj (ne ceka se
      // Hint klik) - za korake gde je vodjenje namerno "otkrij tek posle
      // pokusaja" (npr. Day 12 Move 3), za razliku od showSolutionArrowUpfront
      // (vidno od samog pocetka koraka).
      if (step?.revealArrowOnWrongMove) {
        const uci = step.solution[progressRef.current];
        if (uci) setHintArrowMap(buildSolutionArrow(uci));
      }
      // Promasaji se broje po potezu, ne po celom koraku (Lessons 2 Day 15/16).
      const missKey = `${stepKeyRef.current}:${progressRef.current}`;
      if (missCountRef.current.key !== missKey)
        missCountRef.current = { key: missKey, n: 0 };
      const missCount = ++missCountRef.current.n;
      const moveGuide = step?.moveGuides?.[progressRef.current];
      const missTexts = moveGuide?.missTexts ?? step?.missTexts;
      // missTexts - od drugog promasaja i strelica do resenja.
      if (missTexts && missCount >= 2) {
        const uci = step?.solution[progressRef.current];
        if (uci) setHintArrowMap(buildSolutionArrow(uci));
      }

      // Day 15 Part 2 - Hint namerno ne otkriva resenje (hintNeverRevealsArrow),
      // ali prvi pogresan potez ipak dobija vizuelno objasnjenje (wrongMoveHighlight).
      if (step?.wrongMoveHighlight) {
        applyBoardHighlight(step.wrongMoveHighlight);
      }
      if (moveGuide?.highlight) applyBoardHighlight(moveGuide.highlight);

      wrongMoveSoundRef.current!.currentTime = 0;
      wrongMoveSoundRef.current?.play().catch(() => {});

      // Puzzle u graduation testu: -0.25 po promasaju, najmanje 0.25.
      if (step?.kind === 'puzzle' && lesson?.graduationTest) {
        drillStepScoreRef.current = Math.max(
          0.25,
          drillStepScoreRef.current - (step.scoreDeduction ?? 0.25)
        );
      }

      const nextErrors = errorsRef.current + 1;
      const nextTotalErrors = totalErrorsRef.current + 1;
      errorsRef.current = nextErrors;
      totalErrorsRef.current = nextTotalErrors;
      // Traka gore mora da prati ISTI broj gresaka kao "X errors" na kraju
      // lekcije - ne samo pogresne kviz odgovore (vidi onSelectQuizAnswer),
      // nego i pogresne poteze na tabli (teach/puzzle, ukljucujuci
      // goalCondition korake). Bez ovoga Day 9 Part B ("nadji mat/pat sam")
      // bi uvecavao footer brojac a traku ostavljao zelenu.
      setWrongQuizSteps((prev) =>
        new Set(prev).add(countableIndexOf(stepIndexRef.current))
      );

      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          // progress iz ref-a, da ne vratimo napredak unazad ako Movex kasni
          payload: withCounters({ progress: progressRef.current }),
        })
      );
      if (step) {
        // step.otherTypeMoves (Day 21 "Opposition") - potez je PREPOZNAT
        // kao svoja sopstvena kategorija (npr. opozicija, samo pogresna
        // vrsta), ne generican promasaj - salje se TACNO napisana poruka,
        // bez variranja (isti princip kao hintTextAlways).
        if (otherTypeMessage) {
          await sendCoachMessage(otherTypeMessage);
        } else if (
          step.requireExactPromotion &&
          step.nonQueenPromotionText &&
          move.promoteTo &&
          move.promoteTo.toLowerCase() !== 'q'
        ) {
          // promocija u ne-damu je legalna, ali ovde je samo dama tacna
          await sendCoachMessage(step.nonQueenPromotionText);
        } else if (
          step.wrongMoveBlunderTexts &&
          wrongMoveBlunder(currentChapter.displayFen, move)
        ) {
          await sendCoachMessage(
            step.wrongMoveBlunderTexts[
              wrongMoveBlunder(currentChapter.displayFen, move)!
            ]
          );
        } else if (
          step.wrongCaptureText &&
          pieceAt(currentChapter.displayFen, move.to)
        ) {
          await sendCoachMessage(step.wrongCaptureText);
        } else if (missTexts?.length) {
          await sendCoachMessage(
            missTexts[Math.min(missCount, missTexts.length) - 1]
          );
        } else if (moveGuide?.wrongText) {
          await sendCoachMessage(moveGuide.wrongText);
        } else if (step.hintTextAlways) {
          await sendCoachMessage(step.hintText);
        } else {
          const lastContent =
            currentChapter.messages[currentChapter.messages.length - 1]
              ?.content;
          await sendCoachMessage(
            pickVariedWrongMoveMessage(step.hintText, lastContent)
          );
        }
      }
    },
    [
      applyBoardHighlight,
      clearFeedback,
      countableIndexOf,
      currentChapter.displayFen,
      currentChapter.messages,
      dispatch,
      lesson,
      lessonState,
      sendCoachMessage,
      step,
      withCounters,
    ]
  );

  // Potez koji JESTE tacan po goalCondition (npr. sah-mat), ali je oznacen
  // requireRetry - lekcija uci TACNO odredjen obrazac (npr. Day 12 "Kiss of
  // Death"), ne bilo koji ispravan mat. Za razliku od onWrongMove: bez
  // crvenog X, bez zvuka greske - igrac nije pogresio, samo trazimo da
  // proba drugaciji, tacan potez. Potez se ne primenjuje (nema dispatch-a),
  // tako da se figura vizuelno vraca kao i kod pravog pogresnog poteza.
  const onNearMissMove = useCallback(
    async (alt: NonNullable<LessonStep['altSolutions']>[number]) => {
      clearFeedback({ keepHintArrow: hintsThisMove() >= MAX_HINTS_PER_STEP });
      await sendCoachMessage(
        alt.retryMessage ?? step?.hintText ?? 'Try again!'
      );
    },
    [clearFeedback, sendCoachMessage, step]
  );

  /**
   * kind:'freePlay' (Day 14 "Your First Game") - zajednicka logika za SVAKI
   * odigran potez, i korisnikov i Pawny-jev: primeni ga, prebroj ga (za
   * "svakih 5 poteza" Pawny poruku), i provery kraj partije. Ne postoji
   * "sledeci skriptovan potez" - samo sahovski zavrsni ishod (mat/pat/remi)
   * zavrsava korak, bez obzira ko je odigrao poslednji potez.
   */
  // Rezultat partije protiv bota se pamti jednom (za poruke sledeceg protivnika).
  const rememberGame = useCallback(
    (result: 'win' | 'loss' | 'draw') => {
      if (!lesson?.opponentName || !step || gameRecordedRef.current) return;
      gameRecordedRef.current = true;
      setGameOutcome(
        recordGameMemory(
          lesson.id,
          lesson.opponentName,
          result,
          freePlayPliesRef.current,
          step.orientation
        )
      );
    },
    [lesson, step]
  );

  const applyFreePlayPly = useCallback(
    async (move: ShortChessMove, fenBeforeMove: string) => {
      clearFeedback();
      moveSoundRef.current?.play().catch(() => {});

      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:addDailyLessonMove',
          payload: {
            move: {
              from: move.from,
              to: move.to,
              ...(move.promoteTo ? { promoteTo: move.promoteTo } : {}),
            },
          },
        })
      );

      freePlyCountRef.current += 1;
      setFreePlyCountState(freePlyCountRef.current);

      const chess = new Chess(fenBeforeMove);
      const playedPly = chess.move({
        from: move.from,
        to: move.to,
        // chess.js prihvata SAMO malo slovo za promociju (q/r/b/n) - UI
        // promotion dijalog salje ispravno veliko/malo slovo PO BOJI (npr.
        // 'Q' za belog), pa se ovde mora eksplicitno spustiti na malo slovo,
        // inace chess.js baca "Invalid move" (video se kod f7-g8=Q).
        promotion: (move.promoteTo ?? 'q').toLowerCase() as
          | 'q'
          | 'r'
          | 'b'
          | 'n',
      });
      freePlayPliesRef.current.push({
        san: playedPly.san,
        color: playedPly.color,
        captured: playedPly.captured,
      });

      // LessonStep.freePlayGoal 'promote' - pobeda je bezbedna dama, svaki raniji kraj partije restartuje poziciju.
      if (step?.freePlayGoal === 'promote') {
        const safeQueen =
          playedPly.color === step.orientation &&
          (chess.isCheckmate() ||
            (!!playedPly.promotion &&
              !chess.isStalemate() &&
              !chess
                .moves({ verbose: true })
                .some((m) => m.to === playedPly.to)));
        if (safeQueen) {
          stepDoneSoundRef.current?.play().catch(() => {});
          await sendCoachMessage(step.doneText);
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:setDailyLesson',
              payload: withCounters({
                progress: 1,
                popup: true,
                completed: isLastStep,
              }),
            })
          );
          setIsBusy(false);
          return;
        }
        if (chess.isGameOver() || !!playedPly.promotion) {
          await sendCoachMessage(
            step.freePlayFailText ?? "That's a draw. Let's reset and try again."
          );
          await new Promise<void>((resolve) => setTimeout(resolve, 1200));
          clearFeedback();
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:import',
              payload: { input: { type: 'FEN', val: step.fen } },
            })
          );
          freePlyCountRef.current = 0;
          setFreePlyCountState(0);
          freePlayPliesRef.current = [];
          userMoveCountRef.current = 0;
          setTakeBackVersion((v) => v + 1);
          setIsBusy(false);
          return;
        }
      }

      // LessonStep.freePlayGoal 'survive' - remi odrzan N poteza, ili partija zavrsena bez mata.
      if (step?.freePlayGoal === 'survive') {
        const held =
          (playedPly.color === step.orientation &&
            userMoveCountRef.current >= (step.freePlaySurviveMoves ?? 10)) ||
          (chess.isGameOver() && !chess.isCheckmate());
        if (held) {
          stepDoneSoundRef.current?.play().catch(() => {});
          await sendCoachMessage(step.doneText);
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:setDailyLesson',
              payload: withCounters({
                progress: 1,
                popup: true,
                completed: isLastStep,
              }),
            })
          );
          setIsBusy(false);
          return;
        }
      }

      if (chess.isGameOver()) {
        // LessonStep.requireCheckmate (Day 20 "Deliver Mate" Phase 2) - SAMO
        // stvaran sah-mat zavrsava korak. Bilo koji drugi kraj (pat, cesta
        // pocetnicka greska pri matiranju damom - "box" bez izlaza, ali bez
        // saha) VRACA bas odigran potez (jedan ply, ne cela runda kao rucno
        // Take Back dugme) i trazi ponovni pokusaj, umesto da "zavrsi"
        // lekciju neuspehom.
        if (step?.requireCheckmate && !chess.isCheckmate()) {
          const history = currentChapter.notation.history;
          const lastIndex = FreeBoardHistory.getLastIndexInHistory(history);
          const oneBack = FreeBoardHistory.decrementIndex(lastIndex);
          clearFeedback();
          await enqueueMovexUpdate(() =>
            dispatch({ type: 'loadedChapter:takeBack', payload: oneBack })
          );
          freePlyCountRef.current = Math.max(0, freePlyCountRef.current - 1);
          setFreePlyCountState(freePlyCountRef.current);
          freePlayPliesRef.current.pop();
          userMoveCountRef.current = Math.max(0, userMoveCountRef.current - 1);
          // Forsira remount MateDefenseEngine/PawnyEngine - ista zastita kao
          // rucno Take Back dugme (vidi onTakeBack), da eventualni "thinking"
          // timeout zakazan za sada zastarelu poziciju ne odigra potez na
          // vec vracenu tablu.
          setTakeBackVersion((v) => v + 1);
          await sendCoachMessage(
            step.stalemateText ??
              "That's not checkmate yet - try a different move."
          );
          setIsBusy(false);
          return;
        }
        rememberGame(
          chess.isCheckmate()
            ? playedPly.color === step?.orientation
              ? 'win'
              : 'loss'
            : 'draw'
        );
        stepDoneSoundRef.current?.play().catch(() => {});
        await sendCoachMessage(step?.doneText ?? '');
        await enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:setDailyLesson',
            payload: withCounters({
              progress: 1,
              popup: true,
              completed: true,
            }),
          })
        );
        setIsBusy(false);
        return;
      }

      // Pawny poruka na svakih 5 poteza (oba igraca zajedno), nasumicna, bez
      // ponavljanja u istoj partiji - kad se pool istroši, cuti do kraja.
      const pool = step?.freePlayMessages;
      if (pendingMemoryFactRef.current && freePlyCountRef.current % 5 === 0) {
        const fact = pendingMemoryFactRef.current;
        pendingMemoryFactRef.current = null;
        await sendPawnyMessage(fact);
      } else if (pool?.length && freePlyCountRef.current % 5 === 0) {
        const unusedIndexes = pool
          .map((_, i) => i)
          .filter((i) => !freePlayUsedMsgsRef.current.has(i));
        if (unusedIndexes.length > 0) {
          const pick =
            unusedIndexes[Math.floor(Math.random() * unusedIndexes.length)];
          freePlayUsedMsgsRef.current.add(pick);
          await sendPawnyMessage(pool[pick]);
        }
      }

      // Tabla/kontrole (Draw/Takeback/Resign) ostaju zakljucane dok NIJE
      // korisnikov red - ako je upravo odigran korisnikov potez, Pawny je
      // sledeci na potezu (jos "razmislja" u PawnyEngine-u, pre svog
      // odigranog poteza), pa se ovde NAMERNO ne otkljucava jos. Otkljucava
      // se tek kad Pawny-jev potez stvarno stigne (ova ista funkcija, drugi
      // poziv) i red se vrati na korisnika.
      if (chess.turn() === step?.orientation) {
        setIsBusy(false);
      }
    },
    [
      clearFeedback,
      currentChapter.notation.history,
      dispatch,
      isLastStep,
      sendCoachMessage,
      sendPawnyMessage,
      step,
      withCounters,
      rememberGame,
    ]
  );

  /** kind:'freePlay' - korisnikov potez: mora biti sahovski LEGALAN (nema
   * skriptovano resenje da se poredi), inace tiha odbijena vuca (crveni X,
   * bez chat poruke - ovo je prava partija, ne vezba). */
  const onFreePlayUserMove = useCallback(
    async (move: ShortChessMove) => {
      // Isti (from,to) stigao dvaput u kratkom razmaku - tiho ignorisi drugi
      // poziv (vidi komentar uz lastUserMoveRef).
      const moveKey = `${move.from}${move.to}${move.promoteTo ?? ''}`;
      const now = Date.now();
      if (
        lastUserMoveRef.current &&
        lastUserMoveRef.current.key === moveKey &&
        now - lastUserMoveRef.current.at < 500
      ) {
        return;
      }
      lastUserMoveRef.current = { key: moveKey, at: now };

      const fenBeforeMove = currentChapter.displayFen;
      const chess = new Chess(fenBeforeMove);
      // Partija vec gotova (Movex jos nije javio kraj) - nema poteza ni objasnjenja.
      if (chess.isGameOver()) return;
      let played = false;
      try {
        // chess.js 1.x baca gresku na nelegalan potez (ne vraca null).
        played = !!chess.move({
          from: move.from,
          to: move.to,
          promotion: (move.promoteTo ?? 'q').toLowerCase() as
            | 'q'
            | 'r'
            | 'b'
            | 'n',
        });
      } catch {
        played = false;
      }
      if (!played) {
        // Nelegalan potez - X na polju, tackice gde figura sme, objasnjenje u chatu.
        // Ostaje vidljivo do sledeceg pokusaja.
        clearFeedback();
        const targets = pieceLegalTargets(fenBeforeMove, move.from);
        setWrongSquare(move.to);
        setWrongMoveHint({ from: move.from, targets });
        wrongMoveSoundRef.current!.currentTime = 0;
        wrongMoveSoundRef.current?.play().catch(() => {});
        const why = illegalMoveReason(fenBeforeMove, move.from, move.to);
        if (why) {
          sendCoachMessage(
            illegalMoveMessage(
              why.reason,
              why.piece,
              move.to,
              targets.length > 0
            )
          );
        }
        return;
      }
      // LessonStep.requireExactPromotion u freePlay: samo dama, ostalo se vraca.
      if (
        step?.requireExactPromotion &&
        move.promoteTo &&
        move.promoteTo.toLowerCase() !== 'q'
      ) {
        clearFeedback();
        setWrongSquare(move.to);
        wrongMoveSoundRef.current!.currentTime = 0;
        wrongMoveSoundRef.current?.play().catch(() => {});
        await sendCoachMessage(
          step.nonQueenPromotionText ?? 'Promote to a **Queen**.'
        );
        return;
      }
      // LessonStep.freePlayKeepZone - kralj van zone se vraca, osim ako nijedan potez ne ostaje u zoni.
      const zone = step?.freePlayKeepZone;
      if (zone) {
        const kingSquare = (fen: string) =>
          new Chess(fen)
            .board()
            .flat()
            .find((p) => p?.type === 'k' && p.color === step.orientation)
            ?.square;
        const canStay = new Chess(fenBeforeMove)
          .moves({ verbose: true })
          .some((m) => {
            const after = new Chess(fenBeforeMove);
            after.move(m);
            return zone.squares.includes(kingSquare(after.fen()) ?? '');
          });
        if (canStay && !zone.squares.includes(kingSquare(chess.fen()) ?? '')) {
          clearFeedback();
          setWrongSquare(move.to);
          wrongMoveSoundRef.current!.currentTime = 0;
          wrongMoveSoundRef.current?.play().catch(() => {});
          errorsRef.current += 1;
          totalErrorsRef.current += 1;
          await sendCoachMessage(zone.wrongText);
          return;
        }
      }
      // Figura ostaje na drop polju odmah, ne vraca se na polazno dok potez ceka u Movex redu.
      setFreePlayOptimisticFen(chess.fen());

      // LessonStep.freePlayKeepWinning - potez koji ispusta dobijenu poziciju se vraca.
      const keepWinning = step?.freePlayKeepWinning;
      const keepDraw = step?.freePlayKeepDraw;
      if ((keepWinning || keepDraw) && !chess.isGameOver()) {
        setIsBusy(true);
        const lines = await analyzePosition(chess.fen(), {
          multiPv: 1,
          movetime: 700,
        });
        const top = lines?.[0];
        // Ocena je iz ugla protivnika (on je na potezu): negativno = korisnik dobija.
        // keepDraw: potez je dobar dok protivnik ne dobija (bez mata, ocena ispod praga).
        const stillWinning = keepWinning
          ? !top ||
            (top.mate !== null
              ? top.mate < 0
              : (top.scoreCp ?? 0) <= -(keepWinning.minCp ?? 250))
          : !top ||
            (top.mate !== null
              ? top.mate < 0
              : (top.scoreCp ?? 0) < (keepDraw?.maxCp ?? 150));
        if (!stillWinning) {
          setFreePlayOptimisticFen(null);
          setIsBusy(false);
          clearFeedback();
          setWrongSquare(move.to);
          wrongMoveSoundRef.current!.currentTime = 0;
          wrongMoveSoundRef.current?.play().catch(() => {});
          errorsRef.current += 1;
          totalErrorsRef.current += 1;
          const uci = `${move.from}${move.to}`;
          const isFirstMove = userMoveCountRef.current === 0;
          await sendCoachMessage(
            (isFirstMove && keepWinning?.firstMoveTexts?.[uci]) ||
              keepWinning?.wrongText ||
              keepDraw?.wrongText ||
              ''
          );
          return;
        }
      }
      // Motivaciona recenica (Outposty, treneR) - posle KORISNIKOVOG poteza
      // samo, ucestalost opada kroz partiju. Ne ceka se (await) - ide u isti
      // Movex red kao i sam potez ispod, redosled je i dalje tacan jer oba
      // prolaze kroz isti enqueueMovexUpdate niz.
      // LessonStep.freePlayFirstMove - poruka samo na prvi korisnikov potez.
      const firstMove = step?.freePlayFirstMove;
      if (firstMove && userMoveCountRef.current === 0) {
        const uci = `${move.from}${move.to}`;
        sendCoachMessage(
          uci === firstMove.uci
            ? firstMove.rightText
            : firstMove.otherTexts?.[uci] ?? firstMove.missText
        );
      }
      userMoveCountRef.current += 1;
      const n = userMoveCountRef.current;
      const shouldMotivate =
        n <= 5 || (n <= 15 && n % 3 === 0) || (n > 15 && n % 5 === 0);
      const motivationPool = step?.motivationMessages;
      if (shouldMotivate && motivationPool?.length) {
        const unusedIndexes = motivationPool
          .map((_, i) => i)
          .filter((i) => !motivationUsedMsgsRef.current.has(i));
        if (unusedIndexes.length > 0) {
          const pick =
            unusedIndexes[Math.floor(Math.random() * unusedIndexes.length)];
          motivationUsedMsgsRef.current.add(pick);
          sendCoachMessage(motivationPool[pick]);
        }
      }

      // LessonStep.techniqueTips (Day 20 "Deliver Mate" Phase 2) - POSLE
      // SVAKOG korisnikovog poteza, bez opadanja ucestalosti (za razliku od
      // motivationMessages iznad) - i RECIKLIRA pool kad se potrosi umesto
      // da samo cuti, jer partija moze trajati duze od broja saveta.
      const tipPool = step?.techniqueTips;
      if (tipPool?.length) {
        let unusedTipIndexes = tipPool
          .map((_, i) => i)
          .filter((i) => !techniqueTipsUsedRef.current.has(i));
        if (unusedTipIndexes.length === 0) {
          techniqueTipsUsedRef.current = new Set();
          // Posle recikliranja ne ponavljaj poslednji savet odmah.
          unusedTipIndexes = tipPool
            .map((_, i) => i)
            .filter(
              (i) => tipPool.length < 2 || i !== lastTechniqueTipRef.current
            );
        }
        const tipPick =
          unusedTipIndexes[Math.floor(Math.random() * unusedTipIndexes.length)];
        techniqueTipsUsedRef.current.add(tipPick);
        lastTechniqueTipRef.current = tipPick;
        sendCoachMessage(tipPool[tipPick]);
      }

      // LessonStep.kpkCoachTexts - komentar posle svakog poteza, po situaciji.
      const kpkCoach = step?.kpkCoachTexts;
      if (kpkCoach) {
        const played = chess.history({ verbose: true })[0];
        const fenAfter = chess.fen();
        const winNow = kpkWinningKingSquare(fenAfter);
        const winBefore = kpkWinningKingSquare(fenBeforeMove);
        const kings = chess
          .board()
          .flat()
          .filter((p) => p?.type === 'k')
          .map((p) => p!.square);
        const [ka, kb] = kings;
        const kdf = Math.abs(ka.charCodeAt(0) - kb.charCodeAt(0));
        const kdr = Math.abs(Number(ka[1]) - Number(kb[1]));
        const isOpposition =
          played?.piece === 'k' &&
          ((kdf === 0 && kdr === 2) || (kdf === 2 && kdr === 0));
        if (
          kpkCoachWinRef.current.id !== step?.id ||
          fenBeforeMove.split(' ')[0] === step?.fen.split(' ')[0]
        )
          kpkCoachWinRef.current = { id: step?.id, done: false };
        const firstWin = !kpkCoachWinRef.current.done && !!winNow;
        if (firstWin) kpkCoachWinRef.current.done = true;
        // Kralj vec ispred pesaka (isti ili susedni fajl) - guranje je u redu.
        const wk = chess
          .board()
          .flat()
          .find((p) => p?.type === 'k' && p.color === 'w')?.square;
        const wp = chess
          .board()
          .flat()
          .find((p) => p?.type === 'p' && p.color === 'w')?.square;
        const kingLeadsPawn =
          !!wk &&
          !!wp &&
          Number(wk[1]) > Number(wp[1]) &&
          Math.abs(wk.charCodeAt(0) - wp.charCodeAt(0)) <= 1;
        const pool = firstWin
          ? kpkCoach.winning
          : isOpposition
          ? step?.oppositionCoachTexts ?? kpkCoach.gainGround
          : played?.piece === 'p'
          ? winBefore || kingLeadsPawn
            ? kpkCoach.pawnGo
            : kpkCoach.kingFirst
          : played?.piece === 'k' &&
            Number(played.to[1]) > Number(played.from[1])
          ? kpkCoach.gainGround
          : kpkCoach.findOpposition;
        if (pool.length) {
          let pick = Math.floor(Math.random() * pool.length);
          if (pool.length > 1 && pool[pick] === lastKpkCoachRef.current)
            pick = (pick + 1) % pool.length;
          lastKpkCoachRef.current = pool[pick];
          sendCoachMessage(pool[pick]);
        }
      }

      // LessonStep.oppositionCoachTexts - kraljevi licem u lice, jedno polje izmedju, crni na potezu.
      const oppositionPool = step?.oppositionCoachTexts;
      if (
        !kpkCoach &&
        oppositionPool?.length &&
        chess.history({ verbose: true })[0]?.piece === 'k'
      ) {
        const kings = chess
          .board()
          .flat()
          .filter((p) => p?.type === 'k')
          .map((p) => p!.square);
        const [a, b] = kings;
        const df = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
        const dr = Math.abs(Number(a[1]) - Number(b[1]));
        const isOpposition = (df === 0 && dr === 2) || (df === 2 && dr === 0);
        if (isOpposition) {
          sendCoachMessage(
            oppositionPool[Math.floor(Math.random() * oppositionPool.length)]
          );
        }
        // LessonStep.waitingMoveCoachTexts - kralj stao na liniju pesaka, ispred njega.
        const waitPool = step?.waitingMoveCoachTexts;
        const played = chess.history({ verbose: true })[0];
        const enemyPawn = chess
          .board()
          .flat()
          .find((p) => p?.type === 'p' && p.color !== played?.color);
        if (!isOpposition && waitPool?.length && played && enemyPawn) {
          const sameFile = played.to[0] === enemyPawn.square[0];
          const pr = Number(enemyPawn.square[1]);
          const kr = Number(played.to[1]);
          const inFront = enemyPawn.color === 'b' ? kr < pr : kr > pr;
          if (sameFile && inFront && played.from[0] !== played.to[0]) {
            sendCoachMessage(
              waitPool[Math.floor(Math.random() * waitPool.length)]
            );
          }
        }
      }

      setIsBusy(true);
      await applyFreePlayPly(move, fenBeforeMove);
      // Sigurnosno - ako dispatch nije prosao, ne ostaje zaglavljena lazna pozicija.
      setFreePlayOptimisticFen(null);
    },
    [
      applyFreePlayPly,
      clearFeedback,
      currentChapter.displayFen,
      sendCoachMessage,
      step,
    ]
  );

  /** kind:'freePlay' - Pawny-jev potez, direktno iz Stockfish engine-a (vidi
   * PawnyEngine) - vec garantovano legalan, nema potrebe da se validira. */
  const onFreePlayBotMove = useCallback(
    async (uci: string) => {
      const fenBeforeMove = currentChapter.displayFen;
      const move = uciToMove(uci);
      setIsBusy(true);
      await applyFreePlayPly(
        {
          from: move.from,
          to: move.to,
          ...(move.promoteTo
            ? { promoteTo: move.promoteTo as ChessMove['promoteTo'] }
            : {}),
        },
        fenBeforeMove
      );
    },
    [applyFreePlayPly, currentChapter.displayFen]
  );

  /** kind:'freePlay' - Draw ponuda: Pawny je prijateljski bot za prvu
   * partiju, UVEK prihvata (nema smisla modelovati odbijanje ovde). Isti
   * zavrsni tok kao mat/pat - ishod se ne pominje u tekstu (Day 14 spec). */
  const onDrawOffer = useCallback(async () => {
    if (!step) return;
    rememberGame('draw');
    await sendPawnyMessage("Sure, let's call it a draw.");
    stepDoneSoundRef.current?.play().catch(() => {});
    await sendCoachMessage(step.doneText);
    await enqueueMovexUpdate(() =>
      dispatch({
        type: 'loadedChapter:setDailyLesson',
        payload: withCounters({ progress: 1, popup: true, completed: true }),
      })
    );
  }, [
    dispatch,
    sendCoachMessage,
    sendPawnyMessage,
    step,
    withCounters,
    rememberGame,
  ]);

  /** kind:'freePlay' - Resign: odmah zavrsava partiju, isti zavrsni tekst
   * kao svaki drugi ishod (Day 14 namerno ne pominje ishod u tekstu). */
  const onResign = useCallback(async () => {
    if (!step) return;
    rememberGame('loss');
    stepDoneSoundRef.current?.play().catch(() => {});
    await sendCoachMessage(step.doneText);
    await enqueueMovexUpdate(() =>
      dispatch({
        type: 'loadedChapter:setDailyLesson',
        payload: withCounters({ progress: 1, popup: true, completed: true }),
      })
    );
  }, [dispatch, sendCoachMessage, step, withCounters, rememberGame]);

  /** kind:'freePlay' - Take Back: vraca poslednja 2 poteza (korisnikov +
   * Pawny-jev odgovor), ODMAH - nema "pitaj protivnika" kao u pravom mecu,
   * Pawny je bot, ovo je solo vezba. Dugme je UVEK aktivno, i dok Pawny
   * "razmislja" (vidi FreePlayControls/disabled u WidgetPanel-u) - ako se
   * klikne tad, `takeBackVersion` ispod forsira remount PawnyEngine-a, pa
   * njegov stari "thinking" timeout (zakazan za vec zastarelu poziciju) biva
   * otkazan umesto da odigra potez na pogresnu, vec vracenu tablu. */
  const onTakeBack = useCallback(async () => {
    const history = currentChapter.notation.history;
    if (!history.length) return;
    const lastIndex = FreeBoardHistory.getLastIndexInHistory(history);
    const oneBack = FreeBoardHistory.decrementIndex(lastIndex);
    const twoBack = FreeBoardHistory.decrementIndex(oneBack);
    clearFeedback();
    await enqueueMovexUpdate(() =>
      dispatch({ type: 'loadedChapter:takeBack', payload: oneBack })
    );
    await enqueueMovexUpdate(() =>
      dispatch({ type: 'loadedChapter:takeBack', payload: twoBack })
    );
    freePlyCountRef.current = Math.max(0, freePlyCountRef.current - 2);
    setFreePlyCountState(freePlyCountRef.current);
    freePlayPliesRef.current.splice(-2, 2);
    userMoveCountRef.current = Math.max(0, userMoveCountRef.current - 1);
    setTakeBackVersion((v) => v + 1);
  }, [clearFeedback, currentChapter.notation.history, dispatch]);

  // quizMoveWrongX - crveni X i zvuk na pogresan potez, bez brojanja greske.
  const flashWrongX = useCallback((square: string) => {
    wrongMoveSoundRef.current?.play().catch(() => {});
    if (wrongMoveTimeoutRef.current) clearTimeout(wrongMoveTimeoutRef.current);
    setWrongSquare(square);
    wrongMoveTimeoutRef.current = setTimeout(() => setWrongSquare(null), 700);
  }, []);

  const onMove = useCallback(
    async (move: ShortChessMove) => {
      // Premove sistem (useMoves.ts) pozива ovaj isti onMove DIREKTNO cim
      // isMyTurn postane true - to se desi cim protivnikov potez stigne kroz
      // Movex, sto je obicno BRZE od naseg sopstvenog `setIsBusy(false)`
      // (koji ceka i dodatnih enqueueMovexUpdate 150ms). Zato se ovde NE
      // oslanjamo na `isBusy` (bio bi jos true i odbio bi potez koji je u
      // stvari vec legalan) - samo na progressRef, koji je uvek tacan jer se
      // azurira sinhrono pre bilo kog await-a.
      // Korisnik je samo podigao figuru i vratio je na isto polje - nije
      // odigrao nista, ne racuna se kao pogresan potez (bez zvuka, bez
      // hint promene). Vazi za sve Daily Lesson korake.
      if (move.from === move.to) return;

      // Prelaz na sledeci korak (advanceAfterDemo) - potez se pamti, tacan ostaje na tabli.
      if (earlyMoveStepRef.current !== null) {
        if (pendingEarlyMoveRef.current) return;
        const next = (shuffledStepsRef.current?.steps ?? steps)[
          earlyMoveStepRef.current
        ];
        const correctUcis =
          next?.quizCorrectIndex != null
            ? next.quizMoveOptions?.[next.quizCorrectIndex]
            : undefined;
        if (correctUcis?.includes(`${move.from}${move.to}`)) {
          pendingEarlyMoveRef.current = move;
          if (next?.quizClearArrowsOnMove) setArrowsHiddenFrom(move.from);
          try {
            const after = new Chess(currentChapter.displayFen);
            if (after.move({ from: move.from, to: move.to, promotion: 'q' }))
              setFreePlayOptimisticFen(after.fen());
          } catch {
            // nelegalno - bez optimisticnog prikaza
          }
        } else if (next?.quizMoveWrongX) {
          // Pogresan rani potez - X odmah, ne pamti se (moze ponovo).
          flashWrongX(move.to);
        }
        return;
      }

      // markSquares sa markSquaresMoveAccept: tacan potez na tabli = tacno obelezavanje.
      if (step?.kind === 'markSquares') {
        if (progressRef.current >= step.solution.length) return;
        if (step.markSquaresMoveAccept?.includes(`${move.from}${move.to}`)) {
          await finalizeMarkAttemptRef.current?.(
            new Set(step.solution as Square[])
          );
          return;
        }
        // Pokusaj poteza umesto tapa: prvo poruka, posle pulsira zadatak.
        if (step.markRetryOnWrong) {
          if (markWanderRef.current.id !== step.id)
            markWanderRef.current = { id: step.id, count: 0 };
          markWanderRef.current.count += 1;
          if (markWanderRef.current.count === 1) {
            sendCoachMessage(
              '**This one is a tap, not a move.** Just tap the square.'
            );
          } else {
            setTaskPulseKey((k) => k + 1);
          }
        }
        return;
      }

      // kind:'freePlay' (Day 14) - prava partija, nema solution niza da se
      // poredi (ostaje []), pa ide u SOPSTVENU granu PRE donje provere koja
      // bi inace odmah izasla (solution.length je 0).
      if (step?.kind === 'freePlay') {
        await onFreePlayUserMove(move);
        return;
      }

      // LessonStep.anyLegalMoveStreak/exactMoveUci/raceSolution (Day 30
      // "Graduation Checkpoint 1" Part A) - potpuno odvojena grana, NE
      // poredi se sa solution[] (ovde samo placeholder duzine). Potez sa
      // BILO KOG drugog polja (npr. dummy kralj dodat samo zbog FEN
      // validacije) se tiho ignorise - nije deo zadatka.
      if (
        step?.kind === 'teach' &&
        progressRef.current < step.solution.length &&
        (step.anyLegalMoveStreak || step.exactMoveUci || step.raceSolution)
      ) {
        if (
          move.from !== drillCurrentSquareRef.current &&
          !(step.exactMoveUci && step.exactMoveAnyPiece)
        )
          return;

        const deduction = step.scoreDeduction ?? 0.25;
        const chess = new Chess(currentChapter.displayFen);
        const legalMoves = chess.moves({
          square: move.from as Square,
          verbose: true,
        });
        const matchedLegal = legalMoves.find(
          (m) =>
            m.to === move.to &&
            (!move.promoteTo ||
              (m.promotion ?? '').toLowerCase() ===
                move.promoteTo.toLowerCase())
        );
        // Bag prijavljen: ove pozicije imaju dummy kraljeve dodati SAMO
        // zbog FEN validacije (vidi komentar uz DAY_30 u lessonDatabase.ts).
        // Pravi sah NIKAD ne dozvoljava da se kralj pojede (korisnik bi vec
        // bio u satu/matu pre te pozicije) - ali chess.js, kad se pozicija
        // UCITA direktno (ne stigne kroz pravu partiju), generise "uzmi
        // kralja" kao sasvim obican legalan potez klizece figure! Bez ove
        // provere, pokusaj da se pojede kralj bi se pogresno RACUNAO kao
        // tacan potez (ukljucujuci sam kralj kao "odigranu figuru"). Uvek
        // tretiraj kao gresku, bez obzira sta chess.js kaze.
        const isKingCapture = chess.get(move.to as Square)?.type === 'k';
        const isLegal = !!matchedLegal && !isKingCapture;
        const wrongMessage = isKingCapture
          ? "That's the king. You can't capture it, not even here."
          : step.hintText;

        const applyDrillMove = (forPromotion?: boolean) => {
          startNewMoveHints();
          return enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:addDailyLessonMove',
              payload: {
                move: {
                  from: move.from,
                  to: move.to,
                  ...(move.promoteTo ? { promoteTo: move.promoteTo } : {}),
                },
                // Uvek korisnikov red opet - nema "protivnika" u ovim
                // izolovanim vezbama, svaki potez je njegov.
                forceTurn: step.orientation,
                lesson: withCounters({}),
              },
            })
          );
        };

        const finalizeDrillStep = async (doneMessage?: string) => {
          scoreRef.current += drillStepScoreRef.current;
          progressRef.current = step.solution.length;
          stepDoneSoundRef.current?.play().catch(() => {});
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:setDailyLesson',
              payload: withCounters({ progress: step.solution.length }),
            })
          );
          if (doneMessage ?? step.doneText) {
            await sendCoachMessage(doneMessage ?? step.doneText);
          }
          if (step.celebrate || isLastStep) {
            await enqueueMovexUpdate(() =>
              dispatch({
                type: 'loadedChapter:setDailyLesson',
                payload: withCounters({
                  progress: step.solution.length,
                  popup: true,
                  completed: isLastStep,
                }),
              })
            );
          }
        };

        const flashWrong = async (message: string) => {
          clearFeedback({
            keepHintArrow: hintsThisMove() >= MAX_HINTS_PER_STEP,
          });
          setWrongSquare(move.to);
          wrongMoveTimeoutRef.current = setTimeout(
            () => setWrongSquare(null),
            700
          );
          wrongMoveSoundRef.current!.currentTime = 0;
          wrongMoveSoundRef.current?.play().catch(() => {});
          const nextErrors = errorsRef.current + 1;
          errorsRef.current = nextErrors;
          totalErrorsRef.current += 1;
          // Bag prijavljen: ovaj korak je imao bar jedan pogresan/ilegalan
          // pokusaj, ali se NIKAD nije dodavao u wrongQuizSteps (za razliku
          // od onWrongMove/onSelectQuizAnswer/finalizeMarkAttempt, koji svi
          // ovo rade) - segment na traci je zato ostajao zelen cak i kad je
          // korisnica pogresila usput. Isti countableIndexOf princip kao
          // svuda drugde.
          setWrongQuizSteps((prev) =>
            new Set(prev).add(countableIndexOf(stepIndexRef.current))
          );
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:setDailyLesson',
              payload: withCounters({ progress: progressRef.current }),
            })
          );
          if (message) await sendCoachMessage(message);
        };

        // ---------- Q6/Q7 (Day 30), Q5/Q6 (Day 31) stil: jedan od unapred
        // odredjenih tacnih poteza (jedan string ili VISE prihvatljivih) ----------
        if (step.exactMoveUci) {
          const acceptedUcis = Array.isArray(step.exactMoveUci)
            ? step.exactMoveUci
            : [step.exactMoveUci];
          const isTarget = acceptedUcis.some((uci) =>
            movesMatch(uci, move, true)
          );
          if (isLegal && isTarget) {
            await applyDrillMove();
            await finalizeDrillStep();
          } else {
            drillStepScoreRef.current = Math.max(
              0.25,
              drillStepScoreRef.current - deduction
            );
            await flashWrong(wrongMessage);
          }
          return;
        }

        // ---------- Q8 stil: trka do promocije ----------
        // Korisnica eksplicitno trazila STROZE ponasanje od originalnog
        // "bilo koji legalan potez, penal na kraju za spori put": svako
        // odstupanje od raceSolution (spor prvi potez umesto dvopoljnog
        // skoka, promocija u bilo sta osim dame) se sad ODBIJA - potez se NE
        // primenjuje, pesak ostaje gde je bio, penal + poruka, korisnik
        // mora da proba TACNO taj potez ponovo. Isti princip kao Day 19
        // "Pawn Promotion" (requireExactPromotion), samo pod ovim sistemom
        // bodovanja (movesMatch odavde ne koristi nikakvu drugu potvrdu).
        if (step.raceSolution) {
          const expectedUci = step.raceSolution[drillMovesPlayedRef.current];
          const isExactMatch =
            !!expectedUci && movesMatch(expectedUci, move, true);
          if (isExactMatch) {
            drillMovesPlayedRef.current += 1;
            drillCurrentSquareRef.current = move.to;
            await applyDrillMove(true);
            if (drillMovesPlayedRef.current >= step.raceSolution.length) {
              await finalizeDrillStep();
            } else {
              progressRef.current = Math.min(
                drillMovesPlayedRef.current,
                step.solution.length
              );
              await enqueueMovexUpdate(() =>
                dispatch({
                  type: 'loadedChapter:setDailyLesson',
                  payload: withCounters({ progress: progressRef.current }),
                })
              );
              moveSoundRef.current?.play().catch(() => {});
            }
          } else {
            drillStepScoreRef.current = Math.max(
              0.25,
              drillStepScoreRef.current - deduction
            );
            // Specificnija poruka kad je u pitanju TACNO polje/krajnja tacka
            // (samo pogresna brzina/promocija), generican fallback inace.
            const isSameDestinationWrongPromo =
              isLegal &&
              expectedUci &&
              `${move.from}${move.to}` === expectedUci.slice(0, 4) &&
              !!move.promoteTo &&
              move.promoteTo.toLowerCase() !== (expectedUci[4] ?? 'q');
            const isSlowFirstStep =
              isLegal &&
              drillMovesPlayedRef.current === 0 &&
              move.to[1] !== expectedUci?.[3];
            const message = isSameDestinationWrongPromo
              ? "That works, but you've got a stronger piece waiting. Promote to a queen instead."
              : isSlowFirstStep
              ? "That's not the fastest start. From the starting square, you can push two. Get to a queen as fast as you can."
              : wrongMessage;
            await flashWrong(message);
          }
          return;
        }

        // ---------- Q1-5 stil: N legalnih poteza zaredom ----------
        if (step.anyLegalMoveStreak) {
          if (isLegal) {
            drillCurrentSquareRef.current = move.to;
            drillStreakRef.current += 1;
            await applyDrillMove();
            if (drillStreakRef.current >= step.anyLegalMoveStreak) {
              progressRef.current = step.solution.length;
              await finalizeDrillStep();
            } else {
              progressRef.current = drillStreakRef.current;
              await enqueueMovexUpdate(() =>
                dispatch({
                  type: 'loadedChapter:setDailyLesson',
                  payload: withCounters({ progress: progressRef.current }),
                })
              );
              moveSoundRef.current?.play().catch(() => {});
            }
          } else {
            // Korisnica prijavila: brojac se ranije resetovao na 0 na SVAKI
            // pogresan/ilegalan pokusaj, pa je greska usred vezbe znala da
            // trazi VISE OD 3 ukupna uspesna poteza (3 NOVA zaredom POSLE
            // greske, ne 3 ukupno). Trazeno ponasanje: greska KOSTA POENE
            // (penal ispod), ali NE resetuje koliko je poteza vec uspesno
            // odigrano - "3 ukupno, cak i pored greske". drillStreakRef
            // (i progress) se NAMERNO ne diraju ovde.
            drillStepScoreRef.current = Math.max(
              0.25,
              drillStepScoreRef.current - deduction
            );
            await flashWrong(wrongMessage);
          }
        }
        return;
      }

      // Kviz korak - tabla je samo ambijent, nema sta da se odigra. MORA pre
      // donjeg "currentProgress >= solution.length" izlaza: "watch & learn"
      // koraci (bez quizOptions) vec imaju progress postavljen na kraj cim se
      // ucitaju (beginStep), pa bi taj izlaz inace tiho progutao potez bez
      // ikakve poruke. Tekst se razlikuje: ako ima pitanje, podseti da prvo
      // odgovori; ako je cist "watch & learn" primer, objasni da je to samo
      // primer i da se ide dalje na Got it.
      if (step?.kind === 'quiz') {
        // quizAnswerViaNextButton - pre klika na dugme tabla samo pulsira to dugme.
        if (
          step.quizAnswerViaNextButton &&
          progressRef.current < step.solution.length
        ) {
          setNudgeNext(true);
          if (!doneMoveNudgedRef.current) {
            doneMoveNudgedRef.current = true;
            await sendCoachMessage(
              trf('Just watch this one. Click **{option}** to start.', {
                option: step.quizOptions?.[0] ?? '',
              })
            );
          }
          return;
        }
        // advanceAfterDemo - nema Next dugmeta, sledeci korak stize sam: potez se tiho ignorise.
        if (
          step.advanceAfterDemo &&
          progressRef.current >= step.solution.length
        )
          return;
        // Odgovoreno pitanje - potez na tabli pulsira Next, isto kao kod resenog puzzle-a.
        if (step.quizOptions && progressRef.current >= step.solution.length) {
          setNudgeNext(true);
          if (!doneMoveNudgedRef.current) {
            doneMoveNudgedRef.current = true;
            await sendCoachMessage(
              trf('Nothing to play here. Click **{next}** to keep going.', {
                next: tr(step.nextButtonText ?? 'Next'),
              })
            );
          }
          return;
        }
        // Watch/staticni primer (Lessons 2 Day 15/18) - samo se gleda, dugme svetli i vodi dalje.
        if (!step.quizOptions && !step.quizMoveOptions) {
          setNudgeNext(true);
          if (!doneMoveNudgedRef.current) {
            doneMoveNudgedRef.current = true;
            await sendCoachMessage(
              trf('{lead} Click **{next}** to keep going.', {
                lead: tr(
                  step.playMoveOnLoad
                    ? 'Just watch for now.'
                    : 'Nothing to play here, just look at the board.'
                ),
                next: tr(step.nextButtonText ?? 'Next'),
              })
            );
          }
          return;
        }
        const uci = `${move.from}${move.to}`;
        const optionIndex =
          step.quizMoveOptions?.findIndex((ucis) => ucis.includes(uci)) ?? -1;
        if (optionIndex !== -1) {
          if (progressRef.current >= step.solution.length) return;
          // Tacan potez ostaje na tabli odmah (bez vracanja dok Movex ne potvrdi).
          if (optionIndex === step.quizCorrectIndex) {
            try {
              const after = new Chess(currentChapter.displayFen);
              if (after.move({ from: move.from, to: move.to, promotion: 'q' }))
                setFreePlayOptimisticFen(after.fen());
            } catch {
              // nelegalno - bez optimisticnog prikaza
            }
          }
          setBoardQuizAnswer({ stepId: step.id, index: optionIndex });
          await onSelectQuizAnswerRef.current?.(optionIndex, uci);
          return;
        }
        // quizMoveOtherWrong: bilo koji drugi legalan potez = pogresan odgovor.
        if (step.quizMoveOtherWrong) {
          if (progressRef.current >= step.solution.length) return;
          let legal = false;
          try {
            legal = !!new Chess(currentChapter.displayFen).move({
              from: move.from,
              to: move.to,
              promotion: 'q',
            });
          } catch {
            legal = false;
          }
          if (legal) {
            setWrongSquare(move.to);
            wrongMoveTimeoutRef.current = setTimeout(
              () => setWrongSquare(null),
              700
            );
            await onSelectQuizAnswerRef.current?.(-1);
            return;
          }
        }
        if (step.quizMoveWrongX) flashWrongX(move.to);
        setQuizBoardNudge(true);
        if (quizNudgeTimeoutRef.current)
          clearTimeout(quizNudgeTimeoutRef.current);
        quizNudgeTimeoutRef.current = setTimeout(
          () => setQuizBoardNudge(false),
          1200
        );
        await sendCoachMessage(
          tr(
            step.quizMoveOptions
              ? step.quizMoveOptions.length === 1
                ? 'Play the move above, or tap it in the chat.'
                : 'Play one of the two moves above, or tap it in the chat.'
              : step.quizOptions
              ? 'Solve the quiz above first — the board comes right after! 👆'
              : 'This is a static example — just look at the board and read the text, no need to play. Click Got it and let’s keep learning.'
          )
        );
        return;
      }

      const currentProgress = progressRef.current;
      if (!step) return;
      // Korak je resen, tabla ceka Next/Start - objasni umesto tihog vracanja figure
      if (currentProgress >= step.solution.length) {
        if (step.kind !== 'teach' && step.kind !== 'puzzle') return;
        setNudgeNext(true);
        if (!doneMoveNudgedRef.current) {
          doneMoveNudgedRef.current = true;
          await sendCoachMessage(
            trf('Nothing to play here. Click **{next}** to keep going.', {
              next: tr(step.nextButtonText ?? 'Next'),
            })
          );
        }
        return;
      }

      // KING_APPROACH (Day 20) - svaki korak kralja ka cilju je tacan, osim pata
      const approachTarget = kingApproachTarget(step.solution[currentProgress]);
      const approachMove = approachTarget
        ? kingApproachMoves(currentChapter.displayFen, approachTarget).find(
            (m) => m.move.from === move.from && m.move.to === move.to
          )
        : undefined;

      // goalCondition (Day 9, "nadji mat/pat u jednom") - potez se ne poredi
      // sa fiksnim kvadratom, nego se STVARNO odigra kroz chess.js i proveri
      // da li REZULTUJUCA pozicija zadovoljava trazeni uslov. Prihvata svaki
      // legalan potez koji dovede do mata/pata, ne samo jedan unapred
      // zamisljen (npr. kod stalemate zadatka cesto postoji vise ispravnih
      // poteza).
      // Drugi tacan prvi potez (altLines): prebaci liniju, potez se odigra posle rendera.
      if (
        currentProgress === 0 &&
        step.altLines &&
        altLine?.stepId !== step.id
      ) {
        const altIndex = step.altLines.findIndex(
          (a) => a.firstMove === `${move.from}${move.to}`
        );
        if (altIndex !== -1) {
          try {
            const after = new Chess(currentChapter.displayFen);
            if (after.move({ from: move.from, to: move.to, promotion: 'q' }))
              setFreePlayOptimisticFen(after.fen());
          } catch {
            // nelegalno - bez optimisticnog prikaza
          }
          pendingAltMoveRef.current = move;
          setAltLine({ stepId: step.id, index: altIndex });
          return;
        }
      }

      // LessonStep.matingFinal: poslednji potez je tacan ako daje mat (bilo koji mat).
      const isMatingFinal =
        !!step.matingFinal && currentProgress === step.solution.length - 1;
      const isCorrect = isMatingFinal
        ? (() => {
            try {
              const chess = new Chess(currentChapter.displayFen);
              chess.move({
                from: move.from,
                to: move.to,
                promotion: (move.promoteTo ?? 'q').toLowerCase() as
                  | 'q'
                  | 'r'
                  | 'b'
                  | 'n',
              });
              return chess.isCheckmate();
            } catch {
              return false;
            }
          })()
        : step.goalCondition
        ? (() => {
            try {
              const chess = new Chess(currentChapter.displayFen);
              const played = chess.move({
                from: move.from,
                to: move.to,
                promotion: (move.promoteTo ?? 'q').toLowerCase() as
                  | 'q'
                  | 'r'
                  | 'b'
                  | 'n',
              });
              if (!played) return false;
              if (step.goalCondition === 'checkmate')
                return chess.isCheckmate();
              if (step.goalCondition === 'stalemate')
                return chess.isStalemate();
              // denyCastleKingside/denyCastleQueenside (Day 15) - potez je
              // vec odigran, red je na protivniku (chess.js sam to uradi),
              // pa se ovde proverava da li JOS uvek ima legalan O-O/O-O-O
              // medju njegovim trenutnim legalnim potezima.
              const opponentMoves = chess.moves();
              if (step.goalCondition === 'denyCastleKingside') {
                return !opponentMoves.includes('O-O');
              }
              if (step.goalCondition === 'denyCastleQueenside') {
                return !opponentMoves.includes('O-O-O');
              }
              return false;
            } catch {
              return false;
            }
          })()
        : approachTarget
        ? !!approachMove && !approachMove.stalemate
        : step.unorderedTargets
        ? isValidUnorderedMove(currentChapter.displayFen, step, move)
        : step.requireLegalCheck &&
          step.solution[currentProgress] === ANY_LEGAL_CHECK
        ? // LessonStep.requireLegalCheck (Day 26 "Perpetual Check") -
          // NIJE dovoljno da potez bude BILO KOJI legalan sah - mora
          // biti PROVERENO bezbedan (isSafeCheckMove, pravi minimax),
          // inace korisnik moze da "sahira" na nasumicno polje koje ga
          // vodi u cistu poziciju bez daljeg saha - to tehnicki JESTE
          // sah, ali nije dobar potez za ovu vezbu.
          isSafeCheckMove(
            currentChapter.displayFen,
            `${move.from}${move.to}`,
            Math.max(1, Math.ceil((step.solution.length - currentProgress) / 2))
          )
        : movesMatch(
            step.solution[currentProgress] ?? '',
            move,
            step.requireExactPromotion
          ) ||
          (step.altMoves?.[currentProgress] ?? []).some((uci) =>
            movesMatch(uci, move, step.requireExactPromotion)
          );
      // Potez koji TEHNICKI zadovoljava goalCondition (npr. i jeste sah-mat)
      // ali je oznacen requireRetry (npr. Day 12 "nauci TACNO Kiss of Death",
      // ne bilo koji mat damom+kraljem) - ohrabrujuca poruka, potez se NE
      // primenjuje, korak ostaje otvoren dok ne odigra trazen potez.
      const playedUciEarly = `${move.from}${move.to}`;
      const nearMissAlt =
        isCorrect &&
        step.altSolutions?.find(
          (s) => s.uci === playedUciEarly && s.requireRetry
        );
      if (nearMissAlt) {
        await onNearMissMove(nearMissAlt);
        return;
      }

      // step.illegalMoveText (Day 28/29) - nelegalan potez nije greska: bez X-a, zvuka i roze trake
      if (
        !isCorrect &&
        step.illegalMoveText &&
        !pieceLegalTargets(currentChapter.displayFen, move.from).includes(
          move.to
        )
      ) {
        clearFeedback({ keepHintArrow: true });
        await sendCoachMessage(step.illegalMoveText);
        return;
      }

      if (!isCorrect) {
        // step.otherTypeMoves (Day 21 "Opposition") - potez koji ne prolazi
        // korak, ali JE prepoznat kao sopstvena kategorija (vidi definiciju
        // polja) - sopstvena poruka umesto generickog hintText-a.
        // step.unsafeCheckText (Day 26 "Perpetual Check") - potez JESTE sah
        // (legalan), samo nije PROVEREN kao bezbedan - drugacija poruka od
        // standardnog hintText-a (koji je za poteze koji uopste nisu sah).
        const isUnsafeButRealCheck =
          step.requireLegalCheck &&
          step.solution[currentProgress] === ANY_LEGAL_CHECK &&
          step.unsafeCheckText &&
          (() => {
            try {
              const chess = new Chess(currentChapter.displayFen);
              const played = chess.move({
                from: move.from,
                to: move.to,
                promotion: (move.promoteTo ?? 'q').toLowerCase() as
                  | 'q'
                  | 'r'
                  | 'b'
                  | 'n',
              });
              return !!played && chess.inCheck();
            } catch {
              return false;
            }
          })();
        const otherTypeMessage = isUnsafeButRealCheck
          ? step.unsafeCheckText
          : approachMove?.stalemate
          ? step.stalemateText
          : approachTarget
          ? step.kingApproachWrongText
          : step.otherTypeMoves?.[currentProgress]?.find((m) =>
              movesMatch(m.uci, move)
            )?.message;
        // otherTypeMoves[].noPenalty: dobar potez, samo nije trazeni - poruka bez greske.
        const softOther = step.otherTypeMoves?.[currentProgress]?.find(
          (m) => m.noPenalty && movesMatch(m.uci, move)
        );
        if (softOther) {
          clearFeedback();
          await sendCoachMessage(softOther.message);
          return;
        }
        const wrongGlyph = step.otherTypeMoves?.[currentProgress]?.find((m) =>
          movesMatch(m.uci, move)
        )?.glyph;
        setMoveGlyph(
          wrongGlyph ? { square: move.to, glyph: wrongGlyph } : null
        );
        await onWrongMove(move, otherTypeMessage);
        return;
      }

      clearFeedback();
      const nextBackdrop = step.moveBackdrops?.[currentProgress];
      if (nextBackdrop) setBackdropSquares(nextBackdrop);
      const rightGlyph = step.moveGlyphs?.[currentProgress];
      setMoveGlyph(rightGlyph ? { square: move.to, glyph: rightGlyph } : null);
      // wrongPathPreview X (ako postoji) - gasi se cim je TACAN potez nadjen,
      // ne ranije (ostaje vidljiv kroz pogresne pokusaje - clearFeedback ga
      // namerno ne dira, vidi komentar uz xMarkSquares).
      setXMarkSquares(null);
      setIsBusy(true);
      moveSoundRef.current?.play().catch(() => {});

      // "Jump over" efekat (Knight, Primer 2) - ako neka figura stoji na
      // geometrijskom "poljacu" L-poteza, kratko zasvetli zlatno.
      if (step.jumpGlow) {
        const elbow = knightElbowSquare(move.from, move.to);
        if (elbow && pieceAt(currentChapter.displayFen, elbow)) {
          setGlowSquare(elbow);
          glowTimeoutRef.current = setTimeout(() => setGlowSquare(null), 700);
        }
      }

      // goalCondition korak moze imati VISE ispravnih poteza (npr. 4 razlicita
      // mata) - ako je odigran potez JEDAN od njih ali NIJE step.hintMove
      // (podrazumevani), njegovo sopstveno objasnjenje/highlight iz
      // altSolutions ima prednost, da tekst zaista opisuje odigran potez
      // (npr. ne kazemo "Qg7#!" ako je user odigrao Qa8#).
      const playedUci = `${move.from}${move.to}`;
      const altSolution = step.altSolutions?.find((s) => s.uci === playedUci);

      // Board highlight (goalCondition koraci, npr. Day 10 "nadji mat sam") -
      // posle TACNOG poteza, isti mehanizam kao posle kviz odgovora (Day 9).
      const goalHighlight =
        altSolution?.quizBoardHighlight ?? step.quizBoardHighlight;
      if (step.goalCondition && goalHighlight) {
        applyBoardHighlight(goalHighlight);
      }

      // "Reveal path" (History lekcija, "oznaci red/kolonu/dijagonalu") -
      // posle tacnog poteza, otkrij celu liniju kvadrat po kvadrat, isti
      // hintSquares mehanizam kao svuda drugde u lekciji.
      if (step.revealPath) {
        const path = computeLinePath(move.from, move.to);
        if (path) {
          let revealed: Square[] = [];
          path.forEach((sq, i) => {
            revealTimeoutsRef.current.push(
              setTimeout(() => {
                revealed = [...revealed, sq];
                setRevealSquares([...revealed]);
              }, i * 150)
            );
          });
        }
      }

      const moreUserMoves = hasMoreUserMoves(step, currentProgress);
      // U 'teach' koracima korisnik igra vise poteza zaredom, pa potez
      // vracamo njemu; u puzzle koracima na redu je protivnik.
      const forceTurn =
        step.kind === 'teach' && moreUserMoves ? step.orientation : undefined;

      const progressAfterUserMove = currentProgress + 1;
      // Odmah pomeramo lokalni napredak - sledeci potez ne sme da ceka Movex.
      progressRef.current = progressAfterUserMove;
      startNewMoveHints();
      const lessonAfterUserMove: dailyLesson = withCounters({
        progress: progressAfterUserMove,
      });

      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:addDailyLessonMove',
          payload: {
            move: {
              from: move.from,
              to: move.to,
              ...(move.promoteTo ? { promoteTo: move.promoteTo } : {}),
            },
            forceTurn,
            lesson: lessonAfterUserMove,
          },
        })
      );

      const replyUci = step.solution[progressAfterUserMove];

      // Poziciju posle korisnikovog poteza racunamo lokalno (ne cekamo
      // Movex) - treba i za ANY_LEGAL_REPLY protivnika ispod, i za
      // step.highlightRookRanks (top se ne pomera na crnom potezu, pa je ovo
      // i FINALNA pozicija topova za ovaj potez). promoteTo iz korisnikovog
      // izbora (ne uvek dama - Pawn lekcija nudi izbor figure), 'q' je samo
      // fallback ako potez uopste nije promocija.
      let fenAfterUserMove = currentChapter.displayFen;
      try {
        const chess = new Chess(currentChapter.displayFen);
        chess.move({
          from: move.from,
          to: move.to,
          promotion: (move.promoteTo ?? 'q').toLowerCase() as
            | 'q'
            | 'r'
            | 'b'
            | 'n',
        });
        fenAfterUserMove = chess.fen();
        // LessonStep.highlightRookRanks (Day 17) - CEO red svakog topa, boja
        // zavisi od toga da li BAS OVAJ potez daje sah (top koji je upravo
        // odigrao i daje sah = zelena, drugi top uvek zuta). Racuna se iz
        // `move.to` (gde je top upravo sleteo), ne iz solution indeksa - radi
        // identicno za kind:'teach' (Koraci 1-3) i kind:'puzzle' (glavna vezba).
        if (step.highlightRookRanks) {
          const givesCheck = chess.inCheck();
          const rookGroups = rookRankSquaresByRook(
            fenAfterUserMove,
            step.orientation
          );
          setRookRankSquares(
            rookGroups.flatMap(({ rookSquare, rankSquares }) => {
              const isMovedRook = rookSquare === move.to;
              const color =
                isMovedRook && givesCheck
                  ? ROOK_RANK_CHECK_COLOR
                  : ROOK_RANK_CUTOFF_COLOR;
              return rankSquares.map((sq) => ({
                square: sq as Square,
                color,
              }));
            })
          );
        }
      } catch {
        // ostaje pozicija pre poteza - resolveOpponentReply ce vratiti null
      }

      // step.moveHighlights (npr. Day 17 strelica saha top -> kralj) - crta se
      // ODMAH posle korisnikovog poteza, dok kralj JOS stoji na tom polju, i
      // brise se kad protivnik odgovori. Ranije se crtala tek posle odgovora,
      // pa je pokazivala na polje koje je kralj upravo napustio.
      const plyHighlight = step.moveHighlights?.[currentProgress];
      const plyHighlightBeforeReply =
        step.kind === 'puzzle' && !!replyUci && !!plyHighlight;

      if (step.kind === 'puzzle' && replyUci) {
        if (plyHighlightBeforeReply && plyHighlight) {
          applyBoardHighlight(plyHighlight);
          await new Promise<void>((resolve) =>
            setTimeout(
              resolve,
              step.moveHighlightHoldMs ?? MOVE_HIGHLIGHT_HOLD_MS
            )
          );
        }
        progressRef.current = progressAfterUserMove + 1;
        const playedReply = await playOpponentReply(
          fenAfterUserMove,
          replyUci,
          withCounters({ progress: progressAfterUserMove + 1 })
        );
        // altLines.afterReply: protivnikov odgovor bira granu (sopstveno resenje i tekstovi).
        // Samo nasumican odgovor bira granu (kasniji prinudni potezi ne).
        const branchIndex =
          playedReply && replyUci === ANY_LEGAL_REPLY
            ? baseStep?.altLines?.findIndex(
                (a) => a.afterReply === playedReply
              ) ?? -1
            : -1;
        if (baseStep && branchIndex !== -1) {
          setAltLine({ stepId: baseStep.id, index: branchIndex });
        }
        if (
          plyHighlightBeforeReply &&
          plyHighlight &&
          !step.keepMoveHighlights
        ) {
          if (plyHighlight.arrows?.length) setQuizHighlightArrows(null);
          if (plyHighlight.squares?.length) setQuizHighlightSquares(null);
        }
        const replyHighlight =
          step.moveGuides?.[currentProgress]?.replyHighlight;
        if (replyHighlight) applyBoardHighlight(replyHighlight);
      }

      // Kontinuirana vodjena vezba sa VISE poteza u ISTOM koraku (npr. Day 13
      // London System walkthrough) - showSolutionArrowUpfront je nacrtala
      // strelicu samo za PRVI potez u beginStep; ovde se obnavlja za SVAKI
      // sledeci, cim prethodni (i njegov auto-odgovor, ako ga je bilo)
      // zavrse. Ako je korak time zavrsen, nema sledeceg poteza - ostaje bez
      // strelice (uskoro se cisti kroz clearFeedback na pocetku sledeceg
      // koraka svakako).
      if (
        step.showSolutionArrowUpfront &&
        progressRef.current < step.solution.length
      ) {
        const nextUci = step.solution[progressRef.current];
        if (nextUci) setHintArrowMap(buildSolutionArrow(nextUci));
      }

      // Pozicija je vec na svom mestu (korisnikov potez, i protivnikov ako ga
      // je bilo) - otkljucavamo tablu ODMAH, pre slanja poruka trenera.
      // Ranije se cekalo da sendCoachMessage/finishStep zavrse (svaki
      // enqueueMovexUpdate nosi svojih 150ms), pa je korisnik koji je vec
      // uhvatio sledecu figuru dobijao odbijen drop iako je protivnik vec
      // odigrao - potez je bio ispravan, samo je canPlay kasnio.
      setIsBusy(false);

      const finalProgress = progressRef.current;
      if (finalProgress >= step.solution.length) {
        if (step.kind === 'puzzle' && lesson?.graduationTest) {
          scoreRef.current += drillStepScoreRef.current;
        }
        stepDoneSoundRef.current?.play().catch(() => {});
        // Promocija u nedamu i dalje ispravno zavrsava korak, samo drugi ton
        // poruke (blago upozorenje umesto pune pohvale) - vidi nonQueenPromotionText.
        // promoteTo dolazi iz stvarnog UI dijaloga sa ispravnim velikim/malim
        // slovom po boji (npr. 'Q' za belog) - poredimo case-insensitive.
        const doneMessage =
          move.promoteTo &&
          move.promoteTo.toLowerCase() !== 'q' &&
          step.nonQueenPromotionText
            ? step.nonQueenPromotionText
            : step.doneTextAfterMiss &&
              (errorsRef.current > 0 || hintsRef.current > 0)
            ? step.doneTextAfterMiss
            : altSolution?.doneText ?? step.doneText;
        // Board highlight (npr. Day 12 "box" koji dama drzi oko kralja) -
        // ovde se prikazuje POSLE cele sekvence (ukljucujuci protivnikov
        // auto-odgovor), ne odmah posle korisnikovog poteza - za
        // goalCondition korake vec je primenjeno ranije (jednopotezni,
        // "posle" i "odmah" se poklapaju), ponovni poziv je bezopasan.
        if (step.quizBoardHighlight) {
          applyBoardHighlight(step.quizBoardHighlight);
        }
        // Korak zavrsava protivnikov odgovor (Lessons 2 Day 16) - prvo poruka za korisnikov potez.
        if (
          finalProgress > currentProgress + 1 &&
          step.moveExplanations?.[currentProgress]
        ) {
          await sendCoachMessage(step.moveExplanations[currentProgress]);
        }
        await sendCoachMessage(doneMessage);
        // Druga poruka/highlight POSLE standardnog zavrsetka (npr. Day 17
        // Step 2 "roles-swap illustration" - strelice se precrtaju da
        // pokazu sledecu smenu uloga, uz prateci tekst). Vidi
        // transitionHighlight/transitionText.
        if (step.transitionHighlight) {
          applyBoardHighlight(step.transitionHighlight);
        }
        if (step.transitionText) {
          await sendCoachMessage(step.transitionText);
        }
        if (step.celebrate || isLastStep) {
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:setDailyLesson',
              payload: withCounters({
                progress: step.solution.length,
                popup: true,
                completed: isLastStep,
              }),
            })
          );
        }
      } else if (
        step.moveExplanations?.[currentProgress] ||
        step.moveHighlights?.[currentProgress]
      ) {
        // Per-ply objasnjenje/highlight (npr. Day 17 "Two Rooks" - 5 razlicitih
        // belih poteza u ISTOM multi-move puzzle koraku, svaki sa sopstvenim
        // tekstom umesto ponovljenog successText) - uvek tacno kako je
        // napisano, bez variranja (isti princip kao successTextAlways).
        if (plyHighlight && !plyHighlightBeforeReply) {
          applyBoardHighlight(plyHighlight);
        }
        if (step.moveExplanations?.[currentProgress]) {
          await sendCoachMessage(step.moveExplanations[currentProgress]);
        }
        const replyText = step.moveGuides?.[currentProgress]?.replyText;
        if (replyText) await sendCoachMessage(replyText);
      } else if (step.successText) {
        if (step.successTextAlways) {
          await sendCoachMessage(step.successText);
        } else {
          const lastContent =
            currentChapter.messages[currentChapter.messages.length - 1]
              ?.content;
          await sendCoachMessage(
            pickVariedMessage(step.successText, lastContent)
          );
        }
      }
    },
    [
      // isBusy/progress se namerno NE citaju iz zatvaranja unutar onMove -
      // premove sistem poziva ovaj isti onMove sa mogucim starim
      // zatvaranjem (react-chessboard zamrzava handleDragEnd na trenutak
      // hvatanja figure), pa se sve kriticno cita direktno iz progressRef.
      step,
      lessonState,
      onWrongMove,
      onNearMissMove,
      onFreePlayUserMove,
      clearFeedback,
      dispatch,
      currentChapter.displayFen,
      currentChapter.messages,
      playOpponentReply,
      sendCoachMessage,
      isLastStep,
      withCounters,
      applyBoardHighlight,
      countableIndexOf,
      altLine,
    ]
  );

  // altLines: potez koji je izabrao liniju se odigra kad step dobije njene podatke.
  useEffect(() => {
    const pending = pendingAltMoveRef.current;
    if (!pending || !altLine || step?.id !== altLine.stepId) return;
    pendingAltMoveRef.current = null;
    onMove(pending);
  }, [altLine]);

  /**
   * Klikabilno dugme sa potezom u AI chat-u (step.suggestedMove, npr. Day 17
   * "Two Rooks" Koraci 1-3) - "igra" potez bez prevlacenja, kroz ISTI onMove
   * put kao rucno odigran potez (ista validacija/poruke/highlight), ne
   * posebna grana. uciToMove parsira UCI string u {from,to} par.
   */
  const onPlaySuggestedMove = useCallback(
    (uci: string) => onMove(uciToMove(uci) as ShortChessMove),
    [onMove]
  );

  /**
   * Kviz pitanje (kind:'quiz') - jedan pokusaj, ne trazi ponovni klik kao
   * potezi na tabli. Bira se dugme umesto pomeranja figure, pa ne prolazi
   * kroz onMove/movesMatch uopste - samo upisuje progress i posalje objasnjenje.
   */
  const onSelectQuizAnswer = useCallback(
    async (index: number, playedUci?: string) => {
      if (!step || step.kind !== 'quiz') return;
      await introMovesRef.current;
      if (step.quizAnswerViaNextButton) {
        setNudgeNext(false);
        doneMoveNudgedRef.current = false;
      }
      // quizRetryOnWrong koraci (Day 15 "Yes/No") NE koriste progressRef kao
      // "vec odgovoreno" bravu - "Got it!" se otkljucuje i na netacan
      // odgovor (vidi nize), pa bi progressRef vec bio na kraju posle PRVOG
      // pokusaja, bez obzira na tacnost. Ponovni pokusaj se blokira samo kad
      // je VEC definitivno odgovoreno TACNO (quizAnsweredCorrectlyRef).
      if (step.quizRetryOnWrong || step.quizScoredRetry) {
        if (quizAnsweredCorrectlyRef.current) return;
      } else if (progressRef.current >= step.solution.length) {
        return;
      }

      const isCorrect = index === step.quizCorrectIndex;
      // Next se ne sme otkljucati pre kraja quizDemoLine (vidi nize).
      if (step.quizDemoLine?.length) setIsBusy(true);
      // quizClearArrowsOnMove - strelica figure koja igra nestaje odmah.
      const movedFrom = (
        (isCorrect && playedUci) ||
        step.quizAutoPlayMove
      )?.slice(0, 2);
      if (isCorrect && step.quizClearArrowsOnMove && movedFrom)
        setArrowsHiddenFrom(movedFrom);
      (isCorrect ? stepDoneSoundRef : wrongMoveSoundRef).current
        ?.play()
        .catch(() => {});
      // Lesson.graduationTest - tacan odgovor dodaje poene, jedan pokusaj
      // (Day 30 Part B, flat 1 poen) ILI frakcioni skor koraka (Day 31 Q14
      // "quizScoredRetry" - moze biti umanjen prethodnim pogresnim
      // pokusajima, vidi grana ispod). Generican mehanizam.
      if (lesson?.graduationTest && isCorrect) {
        scoreRef.current += step.quizScoredRetry
          ? drillStepScoreRef.current
          : 1;
      }
      // Day 27 "Chess Notation" - kviz opcije su cesto SAME polje/notacija
      // (npr. 'e4'/'e5', 'Nf3'/'Nc7') - na netacan odgovor, obelezi NA TABLI
      // koje polje korisnik pogresno izabrao (plavi okvir + crvena tackica,
      // isti vizuelni jezik kao markSquares Part B). Preskace se kad netacna
      // opcija cilja ISTO polje kao tacna (npr. 'a4' vs 'Pa4' - razlika je u
      // notaciji, ne u polju, obelezavanje bi tu bilo pogresno/zbunjujuce).
      // Generican mehanizam - ne samo za ovu lekciju, radi za svaki kviz
      // ciji su quizOptions stringovi koji se zavrsavaju nazivom polja.
      if (isCorrect) {
        setWrongMarkedSquare(null);
      } else if (step.quizOptions) {
        const wrongSq = step.quizOptions[index]?.match(/[a-h][1-8]$/)?.[0];
        const correctSq =
          step.quizCorrectIndex != null
            ? step.quizOptions[step.quizCorrectIndex]?.match(/[a-h][1-8]$/)?.[0]
            : undefined;
        if (wrongSq && wrongSq !== correctSq) {
          setWrongMarkedSquare(wrongSq as Square);
        }
      }
      if (!isCorrect) {
        const stepIndex = stepIndexRef.current;
        setWrongQuizSteps((prev) =>
          new Set(prev).add(countableIndexOf(stepIndex))
        );
        // Netacan kviz odgovor racuna se u ukupan broj gresaka na kraju
        // lekcije (End Screen) - isti brojac kao pogresni potezi na tabli,
        // samo bez "pokusaj ponovo" (kviz je jedan pokusaj). Ako lekcija ima
        // scoreSummary (npr. Piece Values Phase 2 - "pravi" primeri posle
        // sredisnjeg popup-a), End Screen brojac gresaka prati TACNO te
        // korake, da se poklapa sa "X/Y correct" rezimeom umesto da meri
        // nepovezan recall kviz (Phase 1) koji nema sopstveni prikaz greske.
        const isScoreSummaryStep = lesson?.scoreSummary?.stepIds.includes(
          step.id
        );
        const countsTowardErrorFooter = lesson?.scoreSummary
          ? isScoreSummaryStep
          : true;
        if (countsTowardErrorFooter) {
          errorsRef.current += 1;
          totalErrorsRef.current += 1;
        }

        // LessonStep.quizScoredRetry (Day 31 "Graduation Test 2" Q14) -
        // netacan odgovor NE zatvara pitanje, ALI svaki pokusaj oduzima
        // poene (floor 0.25) i prikazuje automatske crosshair strelice do
        // tacnog polja (citano sa kraja tacne quizOptions opcije, npr. 'g5')
        // - isti princip kao scoredMarkSquares (finalizeMarkAttempt).
        if (step.quizScoredRetry) {
          const deduction = step.scoreDeduction ?? 0.25;
          drillStepScoreRef.current = Math.max(
            0.25,
            drillStepScoreRef.current - deduction
          );
          const correctSq =
            step.quizCorrectIndex != null
              ? step.quizOptions?.[step.quizCorrectIndex]?.match(
                  /[a-h][1-8]$/
                )?.[0]
              : undefined;
          if (correctSq) {
            const crosshair = buildCrosshairArrows(correctSq);
            applyBoardHighlight({
              arrows: Object.values(crosshair).map(([from, to, color]) => ({
                from,
                to,
                color: color ?? '#11C6D1',
              })),
            });
          }
          if (step.quizExplanationWrong) {
            await sendCoachMessage(
              step.quizExplanationWrong,
              'wrongQuizAnswer'
            );
          }
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:setDailyLesson',
              payload: withCounters({ progress: progressRef.current }),
            })
          );
          return;
        }

        // Day 15 Position 6 "Yes/No" trik - netacan odgovor NE zatvara
        // pitanje (dugmad se vracaju u WidgetPanel-u, korisnik moze da proba
        // ponovo), ALI "Got it!" se ODMAH otkljucava i na netacan odgovor -
        // korisnik ne sme ostati zarobljen u petlji ako uporno bira pogresno,
        // mora moci da ide dalje kad god hoce, ne samo kad konacno pogodi.
        if (step.quizRetryOnWrong) {
          if (step.quizExplanationWrong) {
            await sendCoachMessage(
              step.quizExplanationWrong,
              'wrongQuizAnswer'
            );
          }
          // NAMERNO ne diramo progressRef.current ovde (ostaje 0) - samo
          // reaktivni lessonState.progress ide na kraj, da isStepComplete
          // (i time "Got it!") postane true za UI, a da ponovni pokusaj
          // (gated preko quizAnsweredCorrectlyRef gore, ne preko progressRef)
          // ostane moguc.
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:setDailyLesson',
              payload: withCounters({ progress: step.solution.length }),
            })
          );
          return;
        }
      } else if (step.quizRetryOnWrong || step.quizScoredRetry) {
        quizAnsweredCorrectlyRef.current = true;
      }

      progressRef.current = step.solution.length;
      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          payload: withCounters({ progress: step.solution.length }),
        })
      );

      // Board highlight - UVEK se prikazuje posle odgovora, bez obzira na
      // tacnost, isti princip kao objasnjenje iznad.
      if (step.quizBoardHighlight) {
        applyBoardHighlight(step.quizBoardHighlight);
      }
      // LessonStep.revealSquareAnimation (Day 27) - slovo+broj (+ opciono
      // slovo figure, Part C) "spajanje" na TACNOM polju, i na tacan i na
      // netacan odgovor. Polje se cita sa kraja tacne quizOptions opcije
      // (npr. 'Nf3' -> 'f3', 'e4' -> 'e4'), slovo figure sa pocetka (npr.
      // 'Nf3' -> 'N') - izostaje za pesacke poteze (nemaju slovo) i za Part
      // A (naziv polja, ne potez).
      if (
        step.revealSquareAnimation &&
        step.quizOptions &&
        step.quizCorrectIndex != null
      ) {
        const correctOption = step.quizOptions[step.quizCorrectIndex];
        const targetSq = correctOption?.match(/[a-h][1-8]$/)?.[0];
        const pieceLetter = correctOption?.match(/^[KQRBN]/)?.[0];
        if (targetSq) triggerRevealAnimation(targetSq, pieceLetter);
      }

      // Day 15 Position 6 - posle TACNOG "Yes" odgovora, tabla sama odigra
      // rokadu da pokaze da je stvarno legalna, PRE Coach-ove poruke.
      // quizMoveOptions - tacan potez odigran na tabli ima prednost nad podrazumevanim.
      const autoPlayUci = (isCorrect && playedUci) || step.quizAutoPlayMove;
      if (isCorrect && autoPlayUci) {
        const autoMove = uciToMove(autoPlayUci);
        moveSoundRef.current?.play().catch(() => {});
        await enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:addDailyLessonMove',
            payload: { move: { from: autoMove.from, to: autoMove.to } },
          })
        );
        if (step.quizAutoPlayReply) {
          await new Promise<void>((resolve) =>
            setTimeout(resolve, OPPONENT_REPLY_DELAY_MS)
          );
          const reply = uciToMove(step.quizAutoPlayReply);
          moveSoundRef.current?.play().catch(() => {});
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:addDailyLessonMove',
              payload: { move: { from: reply.from, to: reply.to } },
            })
          );
        }
      }
      // displayFen je ovde jos pozicija pre poteza (closure).
      if (step.quizCenterControl && autoPlayUci) {
        applyBoardHighlight(
          centerControlHighlight(
            currentChapter.displayFen,
            autoPlayUci,
            !isCorrect
          )
        );
      }

      // step.quizCorrectFeedbackPool / quizShowCorrectAnswerOnWrong (Day 23
      // "Bridge" kviz) - generican fond/sablon umesto autorovane poruke po
      // pitanju, vidi definicije polja u lessonDatabase.ts.
      const correctAnswerText =
        step.quizOptions && step.quizCorrectIndex != null
          ? step.quizOptions[step.quizCorrectIndex]
          : undefined;
      const explanation = isCorrect
        ? step.quizCorrectFeedbackPool?.length
          ? pickVariedMessage(
              step.quizExplanation ?? step.quizCorrectFeedbackPool[0],
              currentChapter.messages[currentChapter.messages.length - 1]
                ?.content,
              step.quizCorrectFeedbackPool
            )
          : step.quizExplanation
        : step.quizShowCorrectAnswerOnWrong && correctAnswerText
        ? trf('The right answer: {answer}.', { answer: correctAnswerText })
        : step.quizExplanationWrong ?? step.quizExplanation;
      if (explanation) {
        // Netacan odgovor - fiksna "Not quite right." oznaka ide ispred
        // (vidi WRONG_ANSWER_LABEL u Conversation.tsx/TypewriterText.tsx,
        // Message.kind u movex/types.ts) - zato ovde (i gore) poruka sama
        // vise NE treba sopstveno "Not quite..." na pocetku, dupliralo bi se.
        await sendCoachMessage(
          explanation,
          isCorrect ? undefined : 'wrongQuizAnswer'
        );
      }

      // quizDemoLine - linija se odigra posle odgovora; Next ceka kraj (isBusy).
      if (step.quizDemoLine?.length) {
        const key = stepKeyRef.current;
        let focused = false;
        demoSkipRef.current = false;
        // advanceAfterDemo - prozor za rani potez se otvara pre odgovora crnog, da ga premove ne promasi.
        if (isCorrect && step.advanceAfterDemo) {
          earlyMoveStepRef.current = stepIndexRef.current + 1;
          setEarlyMoveStep(stepIndexRef.current + 1);
        }
        // Pauza koju Skip dugme moze odmah da prekine.
        const pause = (ms: number) =>
          new Promise<void>((resolve) => {
            const t = setTimeout(resolve, ms);
            demoWakeRef.current = () => {
              clearTimeout(t);
              resolve();
            };
          });
        for (const {
          uci,
          text,
          highlight,
          celebrate,
          focus,
        } of step.quizDemoLine) {
          await pause(OPPONENT_REPLY_DELAY_MS * 2);
          if (!demoSkipRef.current) await waitForChat();
          if (stepKeyRef.current !== key || demoSkipRef.current) break;
          // Tabla izlazi u prvi plan pre poteza, pa tek kad se smiri krecu potezi.
          if (focus && !focused) {
            focused = true;
            setBoardFocus(true);
            await pause(BOARD_FOCUS_TRANSITION_MS);
            if (stepKeyRef.current !== key || demoSkipRef.current) break;
          }
          const lineMove = uciToMove(uci);
          // ChessFENBoard cita boju iz slova: belom pesaku (promocija na 8. red) treba veliko slovo.
          const promoteTo =
            lineMove.promoteTo &&
            (lineMove.to[1] === '8'
              ? lineMove.promoteTo.toUpperCase()
              : lineMove.promoteTo.toLowerCase());
          moveSoundRef.current?.play().catch(() => {});
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:addDailyLessonMove',
              payload: {
                move: {
                  from: lineMove.from,
                  to: lineMove.to,
                  ...(promoteTo
                    ? { promoteTo: promoteTo as ChessMove['promoteTo'] }
                    : {}),
                },
              },
            })
          );
          if (highlight) {
            // Nove oznake posle poteza - skrivena strelica vise ne vazi (osim ako je rani potez vec sakrio sledecu).
            if (!pendingEarlyMoveRef.current) setArrowsHiddenFrom(null);
            applyBoardHighlight(highlight);
          }
          if (celebrate) {
            stepDoneSoundRef.current?.play().catch(() => {});
            confetti({
              startVelocity: 40,
              particleCount: 120,
              spread: 120,
              origin: { y: 0.6 },
            });
          }
          if (text) await sendCoachMessage(text);
        }
        // Tabla ostaje u fokusu dok traje proslava, pa se glatko vraca.
        if (focused && !demoSkipRef.current) await pause(BOARD_FOCUS_HOLD_MS);
        demoWakeRef.current = null;
        if (focused) setBoardFocus(false);
        // Skip - preskace ostatak animacije i ide pravo na sledeci primer.
        if (demoSkipRef.current) {
          demoSkipRef.current = false;
          setIsBusy(false);
          if (stepKeyRef.current === key) onNextStep();
          return;
        }
        if (stepKeyRef.current === key && step.quizDemoEndHighlight) {
          applyBoardHighlight(step.quizDemoEndHighlight);
        }
        // LessonStep.advanceAfterDemo - kratka pauza za citanje, pa sledeci korak sam.
        if (isCorrect && step.advanceAfterDemo) {
          await new Promise<void>((resolve) => setTimeout(resolve, 900));
          if (stepKeyRef.current === key) {
            onNextStep();
            return;
          }
        }
        setIsBusy(false);
      }

      if (step.celebrate || isLastStep) {
        await enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:setDailyLesson',
            payload: withCounters({
              progress: step.solution.length,
              popup: true,
              completed: isLastStep,
            }),
          })
        );
      } else if (isCorrect && step.autoAdvanceOnCorrect) {
        // LessonStep.autoAdvanceOnCorrect (opt-in, vraceno za Day 30
        // "Graduation Checkpoint 1" Part B - "immediate advance" na tacan
        // odgovor, rucni Next ostaje na netacan). Day 27 ga NAMERNO ne
        // koristi (korisnica tada trazila iskljucivo rucni Next kroz celu
        // tu lekciju) - polje je generican opt-in, ne globalno ponasanje.
        // Korisnica prijavila (Day 31, mnogo uzastopnih auto-advance pitanja
        // zaredom): korak zna da "proguta" sledece pitanje bez da ga korisnik
        // uopste vidi/odgovori. ZASTITA - zapamti IDENTITET koraka u trenutku
        // zakazivanja (stepKeyRef), proveri DA LI JE JOS UVEK isti kad tajmer
        // stvarno opali. Ako se korak vec promenio u medjuvremenu (npr. stigao
        // je i vec odigran JOS jedan brz odgovor/drugi mehanizam koji je vec
        // pomerio korak), ovaj zakazani poziv se tiho preskace umesto da
        // preskoci korak na koji je korisnik u medjuvremenu stigao.
        const scheduledStepKey = stepKeyRef.current;
        setTimeout(() => {
          if (stepKeyRef.current !== scheduledStepKey) return;
          onNextStep();
        }, 1100);
      }
    },
    [
      step,
      isLastStep,
      onNextStep,
      withCounters,
      dispatch,
      sendCoachMessage,
      lesson,
      applyBoardHighlight,
      currentChapter.messages,
      currentChapter.displayFen,
      countableIndexOf,
      triggerRevealAnimation,
    ]
  );
  onSelectQuizAnswerRef.current = onSelectQuizAnswer;

  // Sledeci korak ucitan (tabla slobodna) - zapamcen rani potez ide kroz normalan onMove.
  useEffect(() => {
    if (isBusy || earlyMoveStep === null) return;
    const pending = pendingEarlyMoveRef.current;
    pendingEarlyMoveRef.current = null;
    earlyMoveStepRef.current = null;
    setEarlyMoveStep(null);
    if (pending && stepIndexRef.current === earlyMoveStep) onMove(pending);
    else if (pending) setArrowsHiddenFrom(null);
  }, [isBusy, earlyMoveStep, onMove]);

  /**
   * LessonStep.quizMultiSelect (Day 31 "Graduation Test 2" Q2/Q3) - korisnik
   * BIRA tacno `quizCorrectIndices.length` opcija (dugmad se toggle-uju u
   * WidgetPanel-u, ovo se zove TEK kad je taj broj dostignut). Tacno samo
   * ako izabrani skup TACNO odgovara `quizCorrectIndices` (sve-ili-nista) -
   * jedan pokusaj, bez retry-ja, isti autoAdvanceOnCorrect/scoring princip
   * kao standardan kviz.
   */
  const onSelectMultiQuizAnswer = useCallback(
    async (selectedIndices: number[]) => {
      if (!step || step.kind !== 'quiz' || !step.quizMultiSelect) return;
      if (progressRef.current >= step.solution.length) return;

      const correctSet = new Set(step.quizCorrectIndices ?? []);
      const selectedSet = new Set(selectedIndices);
      const isCorrect =
        correctSet.size === selectedSet.size &&
        [...correctSet].every((i) => selectedSet.has(i));
      (isCorrect ? stepDoneSoundRef : wrongMoveSoundRef).current
        ?.play()
        .catch(() => {});
      if (lesson?.graduationTest && isCorrect) {
        scoreRef.current += 1;
      }
      if (!isCorrect) {
        const stepIndex = stepIndexRef.current;
        setWrongQuizSteps((prev) =>
          new Set(prev).add(countableIndexOf(stepIndex))
        );
        errorsRef.current += 1;
        totalErrorsRef.current += 1;
      }

      progressRef.current = step.solution.length;
      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          payload: withCounters({ progress: step.solution.length }),
        })
      );
      if (step.quizBoardHighlight) {
        applyBoardHighlight(step.quizBoardHighlight);
      }
      const explanation = isCorrect
        ? step.quizExplanation
        : step.quizExplanationWrong ?? step.quizExplanation;
      if (explanation) {
        await sendCoachMessage(
          explanation,
          isCorrect ? undefined : 'wrongQuizAnswer'
        );
      }
      if (step.celebrate || isLastStep) {
        await enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:setDailyLesson',
            payload: withCounters({
              progress: step.solution.length,
              popup: true,
              completed: isLastStep,
            }),
          })
        );
      } else if (isCorrect && step.autoAdvanceOnCorrect) {
        // Ista zastita kao u onSelectQuizAnswer - vidi komentar tamo.
        const scheduledStepKey = stepKeyRef.current;
        setTimeout(() => {
          if (stepKeyRef.current !== scheduledStepKey) return;
          onNextStep();
        }, 1100);
      }
    },
    [
      step,
      isLastStep,
      onNextStep,
      withCounters,
      dispatch,
      sendCoachMessage,
      lesson,
      applyBoardHighlight,
      countableIndexOf,
    ]
  );

  /**
   * Korisnik je kliknuo levim tasterom (ili drugacije) umesto desnim klikom
   * na kind:'markSquares' koraku - podseti ga u chatu kako se stvarno
   * obelezava polje. Throttle 4s da ne poplavi chat ako vise puta zaredom
   * pogresi gest.
   */
  const sendMarkSquaresNudge = useCallback(async () => {
    const now = Date.now();
    if (now - lastMarkNudgeAtRef.current < 4000) return;
    lastMarkNudgeAtRef.current = now;
    await sendCoachMessage(
      "To mark a square: right-click it with your mouse on desktop — or tap it if you're on mobile. Give that a try!"
    );
  }, [sendCoachMessage]);

  /**
   * kind:'markSquares' - desni klik (desktop) ili tap (mobilni) obelezava/
   * skida oznaku sa JEDNOG polja (squareRenderer ispod). Cim broj obelezenih
   * polja dostigne ocekivani broj, JEDAN pokusaj se odmah ocenjuje - isto
   * kao kviz pitanje (onSelectQuizAnswer): tacno ili netacno, korak je
   * GOTOV, board highlight + objasnjenje se UVEK prikazuju, pa se ide dalje
   * (ne ceka se ponovni pokusaj). Hint (vidi onHint) ostaje dostupan PRE
   * pokusaja, dok god korak nije gotov - pokazuje tacna polja da korisnik
   * ima trag pre nego sto "potrosi" svoj jedini pokusaj.
   */
  const finalizeMarkAttempt = useCallback(
    async (markedSet: Set<Square>) => {
      if (!step || step.kind !== 'markSquares') return;
      const matches = (set: string[]) => {
        const expected = new Set(set);
        return (
          markedSet.size === expected.size &&
          Array.from(markedSet).every((sq) => expected.has(sq))
        );
      };
      const isCorrect =
        matches(step.solution) ||
        !!step.markSquaresAlt?.some((alt) => matches(alt));
      (isCorrect ? stepDoneSoundRef : wrongMoveSoundRef).current
        ?.play()
        .catch(() => {});

      if (!isCorrect) {
        const stepIndex = stepIndexRef.current;
        setWrongQuizSteps((prev) =>
          new Set(prev).add(countableIndexOf(stepIndex))
        );
        const isScoreSummaryStep = lesson?.scoreSummary?.stepIds.includes(
          step.id
        );
        const countsTowardErrorFooter = lesson?.scoreSummary
          ? isScoreSummaryStep
          : true;
        if (countsTowardErrorFooter) {
          errorsRef.current += 1;
          totalErrorsRef.current += 1;
        }

        // Pogresno obelezeno polje ostaje vidljivo (plavi okvir + crvena
        // tackica, vidi squareRenderer/wrongMarkedSquare) - korisnica
        // eksplicitno trazila "ne strelicama". Korak se ODMAH zavrsava (ne
        // ceka drugi pokusaj) - mora moci da klikne Next kad hoce, ne sme
        // ostati zakljucana dok ne pogodi.
        setWrongMarkedSquare(Array.from(markedSet)[0] ?? null);
        setMarkedSquares(new Set());
      }

      // scoredMarkSquares (Day 31) - TACAN pokusaj dodaje preostali skor
      // koraka (1.0 ako nikad nije pogresio) u kumulativni lesson score.
      if (isCorrect && step.scoredMarkSquares && lesson?.graduationTest) {
        scoreRef.current += drillStepScoreRef.current;
      }

      progressRef.current = step.solution.length;
      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          payload: withCounters({ progress: step.solution.length }),
        })
      );

      // Board highlight UVEK - tacno ili netacno, korisnik mora da vidi gde
      // su prava polja pre nego sto predje dalje (isti princip kao kviz).
      // Netacno - ovo je TACNO polje (zeleno), zajedno sa pogresno obelezenim
      // (plavo+crveno, gore) - obe boje vidljive istovremeno, jasno razlicite.
      if (step.quizBoardHighlight) {
        applyBoardHighlight(step.quizBoardHighlight);
      }
      // LessonStep.revealSquareAnimation (Day 27 Part B) - ciljno polje je
      // direktno solution[0] (markSquares nema notaciju da se parsira).
      if (step.revealSquareAnimation && step.solution[0]) {
        triggerRevealAnimation(step.solution[0]);
      }

      const explanation = isCorrect
        ? step.doneText
        : step.firstMissText ?? step.retryPromptText ?? step.doneText;
      if (explanation) {
        await sendCoachMessage(
          explanation,
          isCorrect ? undefined : 'wrongQuizAnswer'
        );
      }
      if (step.transitionText) {
        await sendCoachMessage(step.transitionText);
      }
      if (step.celebrate || isLastStep) {
        await enqueueMovexUpdate(() =>
          dispatch({
            type: 'loadedChapter:setDailyLesson',
            payload: withCounters({
              progress: step.solution.length,
              popup: true,
              completed: isLastStep,
            }),
          })
        );
      }
      // BEZ auto-advance-a (korisnica eksplicitno trazila da se to iskljuci
      // kroz celu lekciju) - Next dugme ceka rucni klik.
    },
    [
      step,
      isLastStep,
      lesson,
      dispatch,
      withCounters,
      sendCoachMessage,
      applyBoardHighlight,
      countableIndexOf,
      triggerRevealAnimation,
    ]
  );

  finalizeMarkAttemptRef.current = finalizeMarkAttempt;

  const onToggleMarkSquare = useCallback(
    async (square: Square) => {
      if (!step || step.kind !== 'markSquares') return;
      if (isBusy || isStepComplete) return;

      const already = markedSquares.has(square);
      // markRetryOnWrong (Lessons 2 Day 18) - svaki klik se ocenjuje odmah, greska ne zavrsava korak.
      if (step.markRetryOnWrong) {
        if (already) return;
        if (!step.solution.includes(square)) {
          wrongMoveSoundRef.current?.play().catch(() => {});
          errorsRef.current += 1;
          totalErrorsRef.current += 1;
          setWrongQuizSteps((prev) =>
            new Set(prev).add(countableIndexOf(stepIndexRef.current))
          );
          setWrongMarkedSquare(square);
          await sendCoachMessage(step.firstMissText ?? step.hintText);
          return;
        }
        const next = new Set(markedSquares).add(square);
        setMarkedSquares(next);
        if (wrongMarkedSquare) setWrongMarkedSquare(null);
        if (next.size === step.solution.length) {
          await finalizeMarkAttempt(next);
        } else if (step.markPartialText) {
          await sendCoachMessage(step.markPartialText);
        }
        return;
      }
      // Ne dozvoljava da predje preko ocekivanog broja polja - kad ih je vec
      // tacno onoliko koliko resenje trazi, svaki DODATNI klik se ignorise
      // (skidanje postojece oznake i dalje uvek radi, da korisnik moze da
      // ispravi pogresan izbor pre nego sto ponovo dostigne taj broj).
      if (!already && markedSquares.size >= step.solution.length) return;

      const next = new Set(markedSquares);
      if (already) next.delete(square);
      else next.add(square);
      setMarkedSquares(next);
      // Nov pokusaj pocinje - prethodno pogresno obelezeno polje (vidi
      // wrongMarkedSquare) vise nije relevantno.
      if (wrongMarkedSquare) setWrongMarkedSquare(null);

      if (next.size === step.solution.length) {
        await finalizeMarkAttempt(next);
      }
    },
    [
      step,
      isBusy,
      isStepComplete,
      markedSquares,
      wrongMarkedSquare,
      finalizeMarkAttempt,
      countableIndexOf,
      sendCoachMessage,
    ]
  );

  const onHint = useCallback(async () => {
    if (!step || isStepComplete) return;

    // kind:'freePlay' - za Day 14/18 "hint" nema smisla (nema skriptovano
    // resenje da se otkrije), dugme je sakriveno u UI-u. LessonStep.liveHint
    // (Day 20 "Deliver Mate" Phase 2) je SUPROTNO - nema fiksnog "sledeceg
    // poteza" da se unapred napise (slobodno matiranje), pa Hint ovde pita
    // Stockfish za predlog ZA TRENUTNU poziciju, pa AI model (uzivo, vidi
    // SendHintExplanation.ts) za kratko objasnjenje tog KONKRETNOG poteza -
    // NIJE ogranicen MAX_HINTS_PER_STEP brojacem (dostupan neograniceno).
    if (step.kind === 'freePlay') {
      if (!step.liveHint || liveHintLoading) return;
      setLiveHintLoading(true);
      try {
        // step.hintTechnique (Day 20 Phase 2 - 'queenBoxMethod') racuna
        // potez PO FIKSNOJ TEHNICI (engine-ov najbolji potez, ali OGRANICEN
        // na damu dok kralj ima vise od jednog bekstva, pa na kralja - vidi
        // checkmateTechnique.ts), ne sirov neogranicen Stockfish predlog. Bez
        // tehnike, padni nazad na cist predlog (requestBestMoveUci) - buduce
        // liveHint lekcije koje jos nemaju sopstvenu tehniku.
        const technique =
          step.hintTechnique === 'queenBoxMethod'
            ? await pickBoxMethodHint(
                currentChapter.displayFen,
                step.orientation,
                lastHintQueenSquareRef.current
              )
            : null;
        // Zapamti damino polje SAMO ako je OVAJ predlog bio box-fazni damin
        // potez (approach/mate ga ne diraju - te faze ionako ne pozivaju
        // safeQueenMoves, nema potrebe da se nulira ili prepravlja ovde).
        if (technique?.phase === 'box') {
          lastHintQueenSquareRef.current = technique.uci.slice(2, 4);
        }
        const bestUci =
          technique?.uci ??
          (await requestBestMoveUci(currentChapter.displayFen));
        if (!bestUci) {
          await sendCoachMessage(
            "Couldn't reach the engine just now. Try Hint again in a moment."
          );
          return;
        }
        const { from, to } = uciToMove(bestUci);
        setHintPieceSquare(from);
        setHintArrowMap(buildSolutionArrow(bestUci));
        // SAN (npr. "Qb6+") za prikaz AI modelu i za fallback poruku ako
        // live poziv ne uspe - citljivije od sirovog UCI-ja.
        let san = technique?.san ?? `${from}${to}`;
        if (!technique) {
          try {
            const sanChess = new Chess(currentChapter.displayFen);
            const promo = bestUci.length >= 5 ? bestUci[4] : undefined;
            const played = sanChess.move({ from, to, promotion: promo });
            if (played) san = played.san;
          } catch {
            // ostaje UCI string kao fallback prikaz
          }
        }
        const phase = technique?.phase ?? 'mate';
        const isKpk = step.hintTechnique === 'kpkOpposition';
        const isEngine = step.hintTechnique === 'engine';
        const data = await SendHintExplanation(
          currentChapter.displayFen,
          san,
          phase,
          currentChapter,
          isKpk ? 'kpkOpposition' : isEngine ? 'engine' : undefined,
          isEngine ? lesson?.title : undefined
        );
        const phaseFallback: Record<typeof phase, string> = {
          box: 'Try {san}. It boxes the king in further before your own king comes up.',
          approach:
            "Try {san}. The king's boxed in now - bring your own king up to help.",
          mate: "Try {san}. That's checkmate.",
        };
        const fallback = trf(
          isKpk
            ? 'Try {san}. Keep your king in front of the pawn and take the opposition.'
            : isEngine
            ? 'Try **{san}**.'
            : phaseFallback[phase],
          { san }
        );
        if (data === 'ai_daily_limit_reached') {
          await sendCoachMessage(
            trf("{fallback} I'm out of live explanations for today.", {
              fallback,
            })
          );
          return;
        }
        const answerText =
          typeof data?.answer === 'string' ? data.answer : data?.answer?.text;
        await sendCoachMessage(answerText || fallback);
      } finally {
        setLiveHintLoading(false);
      }
      return;
    }

    // Kviz koraci (Checkmate/Stalemate/Neither i slicno) nemaju nikakvu
    // figuru ili potez na tabli - hint je tu samo JEDAN tekstualni trag, bez
    // dvostepenog sistema (nema sta drugo da se oznaci).
    if (step.kind === 'quiz') {
      // Predlog jednog poteza: Hint pokazuje strelicu tog poteza.
      if (step.quizMoveOptions?.length === 1 && !step.extraHintText) {
        const uci = step.quizMoveOptions[0][0];
        if (uci) setHintArrowMap(buildSolutionArrow(uci));
        totalHintsRef.current += 1;
        return;
      }
      if (!step.extraHintText) return;
      // step.unlimitedQuizHint (Day 22 "Material") - ovde hint NE otkriva
      // resenje, samo podseca na vrednosti figura, pa nema razloga da se
      // zakljuca posle prvog klika kao Day 9 Checkmate/Stalemate.
      if (!step.unlimitedQuizHint) {
        if (hintsRef.current >= 1) return;
        hintsRef.current = 1;
      }
      totalHintsRef.current += 1;
      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          payload: withCounters({ progress: progressRef.current }),
        })
      );
      await sendCoachMessage(step.extraHintText);
      return;
    }

    // kind:'markSquares' - Hint PRVO podseti na PRAVILO (kako se uopste
    // obelezava polje - za slucaj da je to sam izvor zabune), pa tek onda
    // POKAZUJE tacna polja (quizBoardHighlight) + kratko objasnjenje. NE
    // zavrsava korak i NE dira korisnikove vec postavljene oznake -
    // korisnik i dalje sam klikce da ih stvarno obelezi.
    if (step.kind === 'markSquares') {
      if (hintsRef.current >= 1) return;
      hintsRef.current = 1;
      totalHintsRef.current += 1;
      if (!step.markRetryOnWrong) {
        await sendCoachMessage(
          'To mark a square: right-click it on desktop, or tap it on mobile.'
        );
      }
      // bez quizBoardHighlight - pokazi sama trazena polja
      applyBoardHighlight(
        step.quizBoardHighlight ?? {
          squares: step.solution.map((square) => ({
            square,
            color: '#07DA63',
            fill: true,
            dot: true,
          })),
        }
      );
      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          payload: withCounters({ progress: progressRef.current }),
        })
      );
      if (step.extraHintText) {
        await sendCoachMessage(step.extraHintText);
      }
      return;
    }

    // LessonStep.anyLegalMoveStreak/exactMoveUci/raceSolution (Day 30
    // "Graduation Checkpoint 1" Part A) - bag prijavljen: generican fallback
    // ispod (za standardne teach/puzzle korake) cita `step.solution[progress]`
    // kao UCI string, ali ovde je `solution` samo placeholder ('*') - uciToMove
    // na tome nije davao validno polje, pa se "oznacavanje" tiho gubilo. ISTI
    // standardni dvostepeni sistem kao svuda drugde (1. klik oznaci figuru,
    // 2./poslednji klik doda strelicu, ostaje dok korisnik ne odigra), samo
    // se ciljno polje racuna po modu umesto citanja iz solution[].
    if (
      step.kind === 'teach' &&
      (step.anyLegalMoveStreak || step.exactMoveUci || step.raceSolution)
    ) {
      if (hintsThisMove() >= MAX_HINTS_PER_STEP) {
        await sendCoachMessage(
          "You've used **both hints** for this move. Look at the board, you'll spot it."
        );
        return;
      }
      const from = drillCurrentSquareRef.current as Square | null;
      if (!from) return;
      // Bilo koji TRENUTNO legalan potez te figure - zajednicki fallback za
      // anyLegalMoveStreak (uvek) i raceSolution (kad korisnik vec presao
      // duzinu najbrze linije, spori put). uciToMove NIKAD ne vraca
      // null/undefined (prazan string za nevalidan UCI) - ne sme se osloniti
      // na `??`/optional chaining protiv njega, zato eksplicitna provera.
      const anyCurrentLegalTo = (): string | undefined => {
        try {
          const chess = new Chess(currentChapter.displayFen);
          return chess.moves({ square: from, verbose: true })[0]?.to;
        } catch {
          return undefined;
        }
      };
      let to: string | undefined;
      if (step.exactMoveUci) {
        const firstUci = Array.isArray(step.exactMoveUci)
          ? step.exactMoveUci[0]
          : step.exactMoveUci;
        to = uciToMove(firstUci).to;
      } else if (step.raceSolution) {
        const raceUci = step.raceSolution[drillMovesPlayedRef.current];
        const raceTo = raceUci ? uciToMove(raceUci).to : '';
        to = raceTo || anyCurrentLegalTo();
      } else {
        to = anyCurrentLegalTo();
      }
      if (!to) return;

      const isFinalHint = hintsThisMove() + 1 >= MAX_HINTS_PER_STEP;
      clearFeedback();
      setHintPieceSquare(from);
      if (isFinalHint) {
        setHintArrowMap(buildSolutionArrow(`${from}${to}`));
      }
      hintsRef.current += 1;
      totalHintsRef.current += 1;
      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          payload: withCounters({ progress: progressRef.current }),
        })
      );
      if (step.extraHintText) {
        await sendCoachMessage(step.extraHintText);
      } else {
        const lastContent =
          currentChapter.messages[currentChapter.messages.length - 1]?.content;
        await sendCoachMessage(pickHintHelpMessage(lastContent));
      }
      return;
    }

    // LessonStep.requireLegalCheck (Day 26 "Perpetual Check") - ISTI
    // standardni dvostepeni Hint kao svuda drugde (1. klik oznaci figuru,
    // 2./poslednji klik doda strelicu) - korisnicin eksplicitan zahtev,
    // umesto ranijeg "jedan nivo, strelica odmah". "Figura" je uvek dama,
    // njeno TRENUTNO polje se trazi na tabli (jeftino, ne treba minimax) -
    // skupo UZIVO racunanje (findSafeCheckMove) se zove SAMO na 2. klik, kad
    // se stvarno otkriva potez (solution ovde nosi samo ANY_LEGAL_CHECK
    // marker, ne fiksan UCI - tacno koje polje je "bezbedno" zavisi od toga
    // gde je kralj STVARNO pobegao).
    if (step.kind === 'puzzle' && step.requireLegalCheck) {
      if (hintsThisMove() >= MAX_HINTS_PER_STEP) {
        await sendCoachMessage(
          "You've used **both hints** for this move. Look at the board, you'll spot it."
        );
        return;
      }
      const queenSquare = (() => {
        try {
          const board = new Chess(currentChapter.displayFen).board();
          for (const row of board) {
            for (const sq of row) {
              if (sq && sq.type === 'q' && sq.color === step.orientation) {
                return sq.square as Square;
              }
            }
          }
        } catch {
          // ignore
        }
        return null;
      })();
      if (!queenSquare) return;

      const isFinalHint = hintsThisMove() + 1 >= MAX_HINTS_PER_STEP;
      clearFeedback();
      setHintPieceSquare(queenSquare);

      if (isFinalHint) {
        // Skupo racunanje (moze potrajati par sekundi na prvi poziv u ovom
        // pokusaju) - setLiveHintLoading + setTimeout(0) da "Thinking..."
        // stvarno stigne da se renderuje pre nego sto glavna nit blokira.
        setLiveHintLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 0));
        try {
          const roundsRemaining = Math.max(
            1,
            Math.ceil((step.solution.length - progressRef.current) / 2)
          );
          const safe = findSafeCheckMove(
            currentChapter.displayFen,
            roundsRemaining
          );
          if (safe) {
            setHintArrowMap(buildSolutionArrow(safe.uci));
          }
        } finally {
          setLiveHintLoading(false);
        }
      }

      hintsRef.current += 1;
      totalHintsRef.current += 1;
      await enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          payload: withCounters({ progress: progressRef.current }),
        })
      );
      if (step.extraHintText) {
        await sendCoachMessage(step.extraHintText);
      }
      return;
    }

    if (hintsThisMove() >= MAX_HINTS_PER_STEP) {
      await sendCoachMessage(
        "You've used **both hints** for this move. Look at the board, you'll spot it."
      );
      return;
    }
    // "goal-based" puzzle korak (npr. "nadji mat/pat u jednom", Day 9) nema
    // fiksno resenje u solution (ono je placeholder ['goal']) - Hint cita
    // `hintMove`, posebno zadat JEDAN tacan potez za prikaz. Sama validacija
    // (onMove) i dalje prihvata bilo koji potez koji zadovolji goalCondition,
    // ne samo ovaj - hintMove postoji cisto da Hint dugme ovde radi na ISTI
    // nacin (1. klik figura, 2./poslednji klik strelica) kao svuda drugde,
    // da korisnik uvek zna sta da ocekuje. unorderedTargets korak nema
    // fiksan "sledeci potez" po indeksu - bira se prva preostala meta koja
    // je trenutno stvarno legalna sa pozicije figure.
    const nextMove = step.goalCondition
      ? step.hintMove
        ? uciToMove(step.hintMove)
        : null
      : step.unorderedTargets
      ? resolveNextUnorderedTarget(currentChapter.displayFen, step)
      : (() => {
          // altMoves: ako glavni potez ne krece sa polja gde stoji figura, uzmi alternativu koja krece.
          // Samo potez koji je stvarno legalan (ne protivnikova figura na tom polju).
          const fromHasPiece = (u: string) => {
            try {
              return !!new Chess(currentChapter.displayFen).move({
                from: u.slice(0, 2) as Square,
                to: u.slice(2, 4) as Square,
                promotion: u[4] ?? 'q',
              });
            } catch {
              return false;
            }
          };
          const uci = [
            step.solution[progress],
            ...(step.altMoves?.[progress] ?? []),
          ].find((u) => u && fromHasPiece(u));
          return uci
            ? resolveSolutionMove(currentChapter.displayFen, uci)
            : null;
        })();
    if (!nextMove) return;

    // 1. hint - samo oznaci figuru koja igra. 2. (poslednji) hint - dodaje i
    // strelicu do mete. Nijedan hint se ne gasi sam po sebi (nema tajmera) -
    // ostaje na tabli dok korisnik ne odigra sledeci potez. Vazi za ceo
    // Daily Lesson, ne samo poslednji hint.
    const isFinalHint = hintsThisMove() + 1 >= MAX_HINTS_PER_STEP;
    const { from, to } = nextMove;
    const moveGuide = step.moveGuides?.[progress];

    clearFeedback();
    setHintPieceSquare(
      !isFinalHint && moveGuide?.hintSquare
        ? (moveGuide.hintSquare as Square)
        : from
    );
    // Day 15 Part 2 - Hint namerno NIKAD ne otkriva resenje preko strelice
    // (hintNeverRevealsArrow), ostaje cisto tekstualan trag cak i na
    // poslednjem kliku - vidi wrongMoveHighlight za vizuelni trag posle
    // stvarno pogresnog poteza.
    if (isFinalHint && !step.hintNeverRevealsArrow) {
      setHintArrowMap(buildSolutionArrow(`${from}${to}`));
    }
    if (moveGuide?.highlight) applyBoardHighlight(moveGuide.highlight);

    // Lokalno odmah - da brzi drugi klik ne vidi isti stari broj (vidi
    // komentar uz hintsRef).
    const nextHints = hintsRef.current + 1;
    const nextTotalHints = totalHintsRef.current + 1;
    hintsRef.current = nextHints;
    totalHintsRef.current = nextTotalHints;

    await enqueueMovexUpdate(() =>
      dispatch({
        type: 'loadedChapter:setDailyLesson',
        payload: withCounters({ progress: progressRef.current }),
      })
    );
    // Korak moze imati sopstveni, konkretniji hint tekst (step.extraHintText,
    // npr. Day 16 "Secret hint" po puzzli) umesto generickog variranog - radi
    // za bilo koji puzzle/teach korak, ne samo goalCondition (Day 9/15). Pada
    // nazad na generican ako nije zadat.
    if (moveGuide?.hintText ?? step.extraHintText) {
      await sendCoachMessage((moveGuide?.hintText ?? step.extraHintText)!);
    } else {
      const lastContent =
        currentChapter.messages[currentChapter.messages.length - 1]?.content;
      await sendCoachMessage(pickHintHelpMessage(lastContent));
    }
  }, [
    applyBoardHighlight,
    step,
    isStepComplete,
    progress,
    lessonState,
    clearFeedback,
    dispatch,
    sendCoachMessage,
    currentChapter,
    currentChapter.displayFen,
    currentChapter.messages,
    withCounters,
    applyBoardHighlight,
    liveHintLoading,
    lesson?.title,
  ]);

  /** Repeat uvek vraca celu lekciju na prvi korak, ne samo tekuci. */
  const onRepeatLesson = useCallback(() => {
    countRepeat();
    setWrongQuizSteps(new Set());
    setPawnyRating(rollPawnyRating(lesson));
    // Lesson.shuffleStepsFrom (Day 22) - forsira re-roll na svaki Repeat
    // (ne samo prvi put), citajuci null lessonId nikad ne poklapa pravi
    // lesson.id gore, pa ga taj if-blok odmah ponovo izracuna.
    if (lesson) {
      shuffledStepsRef.current = {
        lessonId: lesson.id,
        steps: shuffleFrom(
          lesson.steps,
          lesson.shuffleStepsFrom,
          lesson.sampleShuffledSteps
        ),
      };
    }
    return loadStep(0, {
      errors: 0,
      hints: 0,
      totalErrors: 0,
      totalHints: 0,
      score: 0,
      completed: false,
    });
  }, [loadStep, lesson, countRepeat]);

  /**
   * Lesson.testStepId (Day 28 "My First Opening with White — London") -
   * skace DIREKTNO na oznaceni korak (npr. "testiraj me opet na istoj
   * liniji, bez vodjenog dela"), isti reset brojaca kao Repeat, ali BEZ
   * vracanja na korak 0. Generican mehanizam, ne Day28-specifican.
   */
  const onTestOpening = useCallback(() => {
    if (!lesson?.testStepId) return;
    const index = steps.findIndex((s) => s.id === lesson.testStepId);
    if (index < 0) return;
    countRepeat();
    setWrongQuizSteps(new Set());
    return loadStep(index, {
      errors: 0,
      hints: 0,
      totalErrors: 0,
      totalHints: 0,
      score: 0,
      completed: false,
    });
  }, [lesson, steps, loadStep, countRepeat]);

  const onDismissCelebration = useCallback(
    () =>
      enqueueMovexUpdate(() =>
        dispatch({
          type: 'loadedChapter:setDailyLesson',
          payload: withCounters({ popup: false }),
        })
      ),
    [dispatch, withCounters]
  );

  // Next Lesson postoji samo bez PRO-a (posle probne) i otvara paywall; sledecu lekciju otvara spisak lekcija
  const [paywallVisible, setPaywallVisible] = useState(false);
  const onNextLesson = useCallback(() => setPaywallVisible(true), []);
  const showNextLesson =
    subscriptionKnown && !isProSubscription(userData.subscriptionProduct);

  // endScreenButtons action:'review' - kao Match: pgn=<id ove sobe>, review cita partiju sa movex-a (lessonGameFromRoom)
  const onGameReview = useCallback(() => {
    if (!currentChapter.notation.history.length || !roomDetails?.roomId) return;

    const params = new URLSearchParams();
    params.set('activity', 'review');
    params.set('pgn', roomDetails.roomId);
    params.set('opponentName', lesson?.opponentName ?? 'Pawny');
    if (userData.user_id) params.set('userId', userData.user_id);
    const theme = new URLSearchParams(window.location.search).get('theme');
    if (theme) params.set('theme', theme);
    // Kao Match -> Review (MatchStateDialogContainer): review soba je
    // odvojena 'review' soba izvedena iz ove (r<lessonRoomId>), pravi je
    // JoinOrCreateRoom preko /room/new. Direktan /room/a/review/<id> je
    // otvarao sobu koju niko nije napravio.
    const reviewRoomId = `r${roomDetails.roomId}`;
    window.location.href = `/room/new/${reviewRoomId}?${params.toString()}`;
  }, [currentChapter.notation.history, userData.user_id, roomDetails?.roomId]);

  const boardArrows = useMemo(() => {
    // quizClearArrowsOnMove - bez strelica iz polja koje je figura upravo napustila.
    const quizArrows =
      quizHighlightArrows && arrowsHiddenFrom
        ? (Object.fromEntries(
            Object.entries(quizHighlightArrows).filter(
              ([, arrow]) => arrow[0] !== arrowsHiddenFrom
            )
          ) as ArrowsMap)
        : quizHighlightArrows;
    return hintArrowMap || quizArrows
      ? ({
          ...currentChapter.arrowsMap,
          ...hintArrowMap,
          ...quizArrows,
        } as ArrowsMap)
      : currentChapter.arrowsMap;
  }, [
    currentChapter.arrowsMap,
    hintArrowMap,
    quizHighlightArrows,
    arrowsHiddenFrom,
  ]);

  // Kviz pitanje (kind:'quiz') nema potez na tabli - tabla je samo ambijent
  // (standardna pocetna pozicija). canPlay NAMERNO ostaje true (umesto da se
  // blokira ovde) da bi potez stigao do onMove, gde se korisniku eksplicitno
  // kaze da prvo resi kviz - tiha odbijena vuca figure bez objasnjenja je
  // konfuznija nego jasna poruka + zatamnjena tabla. OVO VAZI I ZA "watch &
  // learn" kviz korake (bez quizOptions) - njima je progress (pa time i
  // isStepComplete) vec TRUE odmah na ucitavanju koraka (beginStep), pa bi
  // bez ovog izuzetka isStepComplete sam vratio canPlay na false pre nego
  // sto korisnik uopste pokusa potez - komentar iznad je opisivao nameru,
  // ali `!isStepComplete` je bio bezuslovan, pa namera nikad nije radila za
  // bas te korake (otud tiha, bez-poruke odbijena vuca figure).
  // resen teach/puzzle korak (ceka Next/Start) - potez stize do onMove radi poruke
  const stepDoneAwaitingNext =
    isStepComplete &&
    (step?.kind === 'teach' || step?.kind === 'puzzle') &&
    !lessonState.completed &&
    !isLastStep;
  // LessonStep.suggestSolutionMoves - sledeci korisnikov potez iz solution, kao dugme u chatu.
  const nextSolutionMove = useMemo(() => {
    if (!step?.suggestSolutionMoves || isBusy || isStepComplete) return null;
    if (showIntro || preStepIntro) return null;
    const uci = step.solution[progress];
    if (!uci || uci === ANY_LEGAL_REPLY) return null;
    try {
      const chess = new Chess(currentChapter.displayFen);
      if (chess.turn() !== step.orientation) return null;
      const played = chess.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci[4] as 'q' | 'r' | 'b' | 'n' | undefined,
      });
      return { uci, label: played.san };
    } catch {
      return null;
    }
  }, [
    step,
    isBusy,
    isStepComplete,
    showIntro,
    preStepIntro,
    progress,
    currentChapter.displayFen,
  ]);

  // freePlay - kao Match: ko je na potezu odredjuje turn (premove dok Pawny razmislja), ne isBusy.
  // Pre-move: dok je protivnik na potezu, tabla prima potez i kad je app zauzet (odgovor ceka).
  const opponentToMove =
    !!step &&
    (currentChapter.displayFen.split(' ')[1] as 'w' | 'b') !== step.orientation;
  const canPlay =
    !showIntro &&
    !preStepIntro &&
    (step?.kind === 'quiz' || !isStepComplete || stepDoneAwaitingNext) &&
    (step?.kind === 'freePlay' ||
      !isBusy ||
      opponentToMove ||
      earlyMoveStep !== null);

  // Selektovana figura ima prednost nad wrongMoveHint tackicama dok je selektovana
  const selectedTargets =
    lesson?.level === 1 && canPlay && selectedSquare
      ? (pieceLegalTargets(
          freePlayOptimisticFen ?? currentChapter.displayFen,
          selectedSquare
        ) as Square[])
      : undefined;
  const moveDotTargets = selectedTargets ?? wrongMoveHint?.targets;

  // Mat na tabli: matirani kralj pada na bok (ista animacija kao u partijama, animate-kingFall).
  // Pat na tabli: preko table oznaka STALEMATE i 1/2-1/2.
  const isStalemateOnBoard = (() => {
    try {
      return new Chess(currentChapter.displayFen).isStalemate();
    } catch {
      return false;
    }
  })();
  const matedKingSquare = (() => {
    try {
      const c = new Chess(currentChapter.displayFen);
      if (!c.isCheckmate()) return null;
      const t = c.turn();
      return (
        c
          .board()
          .flat()
          .find((pc) => pc && pc.type === 'k' && pc.color === t)?.square ?? null
      );
    } catch {
      return null;
    }
  })();

  // Popup serija (intro/preStepIntro/End Screen) - ISTA za Lesson.boardless
  // i standardne lekcije, pa se izvlaci jednom i deli ispod umesto
  // duplirana dva puta (vidi boardless granu).
  const dialogContainer = (
    <>
      <Paywall
        visible={paywallVisible}
        onClose={() => setPaywallVisible(false)}
        defaultPlan="pro"
      />
      <DailyLessonDialogContainer
        lesson={displayLesson}
        step={step}
        lessonState={lessonState}
        showIntro={showIntro}
        onStartLesson={async () => {
          setShowIntro(false);
          // nastavak od sacuvanog koraka; partija kroz vise koraka krece od svog pocetka
          let resumeStep = await resumeStepRef.current;
          while (resumeStep > 0 && steps[resumeStep]?.continuesGame)
            resumeStep--;
          if (lesson) {
            trackEvent('lesson_start', {
              lesson_id: lesson.id,
              lesson_level: lesson.level,
              lesson_day: lesson.day,
              resumed: resumeStep > 0 && resumeStep < steps.length,
            });
          }
          if (resumeStep > 0 && resumeStep < steps.length) {
            await loadStep(resumeStep, { errors: 0, hints: 0 });
            return;
          }
          // step.preStepIntro na PRVOM koraku (npr. Day 22 "Material" - popup
          // 2, podsetnik vrednosti figura) - loadStep ovo vec provera za
          // SVAKI sledeci korak, ali prvi korak nikad ne prolazi kroz
          // loadStep (vec je ucitan pri mount-u), pa se ovde mora ponoviti
          // ista provera, inace se popup nikad ne prikaze.
          if (step?.preStepIntro) {
            setPreStepIntro(step.preStepIntro);
            return;
          }
          if (step) await beginStep(step);
        }}
        onDismissCelebration={onDismissCelebration}
        onRepeatLesson={onRepeatLesson}
        onNextStep={onNextStep}
        isLastStep={isLastStep}
        onNextLesson={showNextLesson ? onNextLesson : undefined}
        onGameReview={onGameReview}
        onTestOpening={onTestOpening}
        preStepIntro={preStepIntro}
        onDismissPreStepIntro={onDismissPreStepIntro}
        wrongQuizSteps={wrongQuizSteps}
        gameOutcome={gameOutcome}
      />
    </>
  );

  // Ista tabla (bez remount-a) kroz korake koji nastavljaju istu partiju.
  let boardKeyIndex = stepIndexRef.current;
  while (boardKeyIndex > 0 && steps[boardKeyIndex]?.continuesGame)
    boardKeyIndex--;

  // Desna kolona (progress traka + chat/kviz) - ISTA za Lesson.boardless i
  // standardne lekcije, deli se ispod umesto duplirana.
  // Lesson.graduationTest (Day 30) - "running score visible" iz acceptance
  // kriterijuma, generican prikaz za svaki ocenjen test.
  const scoreText = lesson?.graduationTest
    ? `Score: ${Math.round(lessonState.score * 100) / 100} / ${
        lesson.graduationTest.maxScore
      }`
    : null;

  // Partija protiv Pawnyja: kartica protivnika (slika, verzija, rejting).
  const isPawnyGame =
    step?.kind === 'freePlay' &&
    !step.strongOpponent &&
    lesson?.piece.movement === 'mascot';
  const pawnyVersion = lesson?.title.match(/\d+\.\d+/)?.[0];
  const pawnyRatingText =
    lesson?.pawnyRating && pawnyRating != null
      ? `Rating ${pawnyRating.toLocaleString('en-US')}`
      : lesson?.piece.subBannerText ?? null;
  const pawnyCard = isPawnyGame && lesson && (
    <div className="flex items-center gap-3 rounded-2xl border border-[#11C6D1]/40 bg-[linear-gradient(135deg,rgba(17,198,209,0.14),rgba(7,218,99,0.06))] px-3 py-2.5">
      <span className="relative shrink-0">
        <img
          src={lesson.pawnyAvatar ?? '/pawny/pawny.webp'}
          alt=""
          className={`w-11 h-11 object-cover bg-[#0E2E30] ring-2 ring-[#11C6D1]/70 ${
            lesson.opponentName ? 'rounded-full object-[50%_25%]' : 'rounded-xl'
          }`}
        />
        <span className="absolute -right-0.5 -bottom-0.5 w-3 h-3 rounded-full bg-[#07DA63] ring-2 ring-[#0B1A12]" />
      </span>
      <span className="flex flex-col min-w-0">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#11C6D1]">
          {tr('Your opponent')}
        </span>
        <span className="text-[15px] font-extrabold text-white leading-tight truncate">
          {lesson.opponentName ??
            `Pawny${pawnyVersion ? ` ${pawnyVersion}` : ''}`}
          {lesson.opponentTagline && (
            <span className="ml-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#3FE0E8]">
              {lesson.opponentTagline}
            </span>
          )}
        </span>
      </span>
      {pawnyRatingText && (
        <span className="ml-auto shrink-0 rounded-full bg-[#11C6D1] px-2.5 py-1 text-[12px] font-extrabold text-[#001008] tabular-nums">
          {pawnyRatingText}
        </span>
      )}
    </div>
  );

  // Telefon: kolona popunjava prostor ispod table (ne fiksnih 360px), pa naslov, traka i dugmad stoje, a skroluje samo chat
  const widgetPanelColumn = (
    <div className="flex flex-col gap-2 h-full w-full flex-1 min-h-0 pb-4 md:pb-0">
      {lesson && (
        // -mb-1: na telefonu naslov blize traci (gap-2 kolone ostaje izmedju trake i chata)
        <div className="flex items-baseline justify-between gap-2 px-1 -mb-2 md:mb-0">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            {tr('Day')} {lesson.day} · {lesson.title}
          </p>
          {/* Mobilni: Score u redu sa naslovom, desno (desktop ga ima ispod trake). */}
          {scoreText && (
            <p className="md:hidden shrink-0 text-xs font-bold text-[#07DA63] tabular-nums">
              {scoreText}
            </p>
          )}
        </div>
      )}
      <WidgetPanel
        // Progress traku crta WidgetPanel - na mobilnom kviz koraku u istom
        // redu sa Next dugmetom (vidi buttonsBesideProgress).
        progressHeader={
          // kind:'freePlay' (Day 14) - prava partija, "1/1" segment nema
          // smisla, pa traka ovde izostaje u potpunosti.
          step?.kind === 'freePlay' ? (
            pawnyCard
          ) : (
            <LessonProgressBar
              total={segments.total}
              current={segments.current}
              completed={segments.completed}
              currentFraction={segments.currentFraction}
              celebrateStepDone={nextReady}
              wrongSegments={wrongQuizSteps}
            />
          )
        }
        // Desktop Score ispod trake - na mobilnom je u redu sa naslovom.
        progressFooter={
          scoreText && (
            <p className="hidden md:block px-1 text-xs font-bold text-[#07DA63] tabular-nums">
              {scoreText}
            </p>
          )
        }
        userData={userData}
        currentChapterState={currentChapter}
        lesson={displayLesson}
        step={step}
        lessonState={lessonState}
        isStepComplete={isStepComplete}
        isLastStep={isLastStep}
        isBusy={isBusy}
        nextReady={nextReady}
        isInstructor={settings.isInstructor}
        onHint={onHint}
        liveHintLoading={liveHintLoading}
        hintBase={hintBase}
        nudgeNext={nudgeNext}
        onRepeatLesson={onRepeatLesson}
        onNextStep={onNextStep}
        onSelectQuizAnswer={onSelectQuizAnswer}
        boardQuizAnswer={
          boardQuizAnswer?.stepId === step?.id ? boardQuizAnswer.index : null
        }
        onSelectMultiQuizAnswer={onSelectMultiQuizAnswer}
        onPlaySuggestedMove={onPlaySuggestedMove}
        nextSolutionMove={nextSolutionMove}
        onDrawOffer={onDrawOffer}
        onTakeBack={onTakeBack}
        onResign={onResign}
        canTakeBack={freePlyCountState >= 2}
        pulseTaskKey={taskPulseKey}
        onMessage={async (payload) =>
          await enqueueMovexUpdate(() =>
            dispatch({ type: 'loadedChapter:writeMessage', payload })
          )
        }
        onHistoryNotationRefocus={async (payload) => {
          await enqueueMovexUpdate(() =>
            dispatch({
              type: 'loadedChapter:focusHistoryIndex',
              payload,
            })
          );
        }}
      />
    </div>
  );

  // Lesson.boardless (Day 23 "Bridge") - bez table nigde, kviz/chat kartica
  // puna-ekrana preko dekorativne (NE-interaktivne) pozadine, umesto
  // standardnog split layout-a (ResizableDesktopLayout ispod). Popup serija
  // (dialogContainer) ostaje identicna - vec je sopstveni full-screen
  // overlay, nezavisan od layout-a ispod njega.
  if (lesson?.boardless) {
    return (
      <div className="relative w-full h-full min-h-[100dvh] overflow-hidden bg-[#0b0f17]">
        {/* Dekorativna pozadina - NAMERNO nije stvarna tabla (korisnicin
            zahtev - "nema potrebe da je bude"), samo diskretan motiv da
            ekran ne bude prazan. */}
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none select-none"
        >
          <span style={{ fontSize: 'min(65vw, 65vh)', lineHeight: 1 }}>
            {lesson.piece.glyph}
          </span>
        </div>
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/0 via-black/0 to-black/50"
        />
        {dialogContainer}
        <div className="relative z-10 flex flex-col h-full min-h-[100dvh] w-full max-w-[480px] mx-auto px-4 py-4 md:py-8">
          {widgetPanelColumn}
        </div>
      </div>
    );
  }

  return (
    <ResizableDesktopLayout
      rightSideSize={RIGHT_SIDE_SIZE_PX}
      mainComponent={({ boardSize }) => (
        <div>
          {dialogContainer}

          {/* Day 14 "Your First Game" - Pawny (Stockfish, namerno slab)
              odigrava crnog kad je na potezu, samo za kind:'freePlay'. Bez
              UI-a, samo efekat. LessonStep.strongOpponent (Day 20 "Deliver
              Mate" Phase 2) prebacuje na MateDefenseEngine - PUNA snaga, ista
              key/active logika, samo drugi komponent. */}
          {step?.kind === 'freePlay' && !step.strongOpponent && (
            <PawnyEngine
              // Key SAMO na Take Back verziju (NE na svaki potez - vidi
              // komentar uz takeBackVersion gore, bio je realan bug) -
              // garantuje svez unutrasnji "lastRepliedFen" posle Take Back-a
              // (inace bi, ako korisnik vrati pa odigra IDENTICAN potez,
              // stari fen poklopio i Pawny nikad ne bi odgovorio drugi put).
              key={takeBackVersion}
              fen={currentChapter.displayFen}
              active={
                !isStepComplete &&
                !showIntro &&
                !preStepIntro &&
                (currentChapter.displayFen.split(' ')[1] as 'w' | 'b') !==
                  step.orientation
              }
              onMove={onFreePlayBotMove}
              randomMoveChance={step.pawnyRandomMoveChance}
              rating={pawnyRating ?? undefined}
              ratingConfig={lesson?.pawnyRating}
              guardQueen={!!lesson?.pawnyGuardQueen}
            />
          )}
          {step?.kind === 'freePlay' && step.strongOpponent && (
            <MateDefenseEngine
              key={takeBackVersion}
              pickMove={step.opponentPushesPawn ? pickPawnPushMove : undefined}
              fen={currentChapter.displayFen}
              active={
                !isStepComplete &&
                !showIntro &&
                !preStepIntro &&
                (currentChapter.displayFen.split(' ')[1] as 'w' | 'b') !==
                  step.orientation
              }
              onMove={onFreePlayBotMove}
            />
          )}

          {/* Zavrsna animacija - ostatak ekrana se zamuti i potamni, tabla izlazi napred. */}
          <div
            className={`fixed inset-0 z-[90] bg-black/60 backdrop-blur-[4px] pointer-events-none transition-opacity duration-500 ease-out ${
              boardFocus ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {boardFocus && (
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[96] animate-fadeIn">
              <ButtonGreen
                onClick={onSkipDemo}
                icon="ForwardIcon"
                iconKind="outline"
                size="md"
                className="px-5"
              >
                <p className="whitespace-nowrap">{tr('Skip')}</p>
              </ButtonGreen>
            </div>
          )}
          <div
            className={`relative transition-[transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              boardLifted ? 'z-[95]' : ''
            } ${
              boardFocus
                ? 'scale-[0.86] -translate-y-3 drop-shadow-[0_40px_60px_rgba(0,0,0,0.85)]'
                : ''
            }`}
          >
            <div
              ref={boardFadeRef}
              // Skriveno dok Movex ne posalje novu stranu (FEN stize pre orientation).
              style={{
                position: 'relative',
                opacity:
                  step && step.orientation !== currentChapter.orientation
                    ? 0
                    : undefined,
              }}
            >
              {/* LessonStep.dimBoard - kviz nevezan za tablu, tabla zatamnjena. */}
              {step?.dimBoard && (
                <div
                  className="pointer-events-none absolute inset-0 z-[25] rounded-lg animate-fadeIn"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
                />
              )}
              {isStalemateOnBoard && (
                <div className="pointer-events-none absolute inset-0 z-[20] flex items-center justify-center">
                  <div
                    className="animate-fadeIn flex flex-col items-center gap-1 rounded-2xl border-2 border-[#11C6D1] px-6 py-3 shadow-[0_0_40px_rgba(17,198,209,0.45)]"
                    style={{ backgroundColor: 'rgba(6, 20, 26, 0.93)' }}
                  >
                    <span className="text-[13px] font-extrabold uppercase tracking-[0.2em] text-[#11C6D1]">
                      Stalemate
                    </span>
                    <span className="text-3xl font-extrabold text-white tabular-nums">
                      ½-½
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-300">
                      No legal move, no check. Draw.
                    </span>
                  </div>
                </div>
              )}
              <DailyLessonBoard
                // Forsira remount table na SVAKI prelazak koraka, cak i kad dva
                // uzastopna koraka dele IDENTICAN FEN (npr. Day 11 A1/A2 obe
                // pocetna pozicija, ili prazna tabla kod B1/B2) - biblioteka
                // (react-chessboard) sama brise korisnikove strelice/krugove na
                // promenu FEN-a i na levi klik, ALI samo kad FEN string STVARNO
                // drugacije izgleda od proslog; kad se poklopi, njena interna
                // "crtana" strelica ostaje da visi preko nove pozicije. Key vezan
                // za stepIndexRef (lokalan, trenutan - ne ceka Movex) ovo resava
                // generalno, ne samo za slucajeve istog FEN-a.
                key={`${lessonState.lessonId}:${boardKeyIndex}`}
                sizePx={boardSize}
                displayFen={freePlayOptimisticFen ?? currentChapter.displayFen}
                orientation={currentChapter.orientation}
                forceUserTurn={
                  (stepDoneAwaitingNext ||
                    !!step?.markSquaresMoveAccept ||
                    (step?.kind === 'markSquares' && !!step.markRetryOnWrong) ||
                    // Kviz (pitanje, watch primer, odgovor ceka Next) - potez ide u onMove
                    // (poruka + treptanje Next), ne u premove. Osim Decoy predloga bez Next.
                    (step?.kind === 'quiz' && !step.advanceAfterDemo)) &&
                  !isBusy
                }
                circlesMap={currentChapter.circlesMap}
                notation={currentChapter.notation}
                arrowsMap={boardArrows}
                hintFromSquare={
                  (wrongMoveHint?.from ?? hintPieceSquare ?? undefined) as
                    | Square
                    | undefined
                }
                glowSquare={glowSquare ?? undefined}
                onSelectedSquareChange={setSelectedSquare}
                canPlay={canPlay}
                // freePlay (Day 14/18) MORA da ima premove kao i Match (korisnik
                // povuce figuru dok Pawny "razmislja", potez se "opali" sam cim
                // dodje red na njega - standardno sahovsko ponasanje). Ranije je
                // ovde bilo iskljuceno jer je premove osumnjicen za "dupliran"
                // potez - stvarni uzrok je bio drugde (vidi lastUserMoveRef,
                // 500ms debounce na identican (from,to) u onFreePlayUserMove),
                // koji ostaje kao zastita bez obzira na premove.
                allowPremoves={true}
                // Gasi klizecu animaciju prelaza figure na drop za freePlay -
                // bez nje nema "preklapanja" izmedju drag-ove optimisticne
                // pozicije i stvarne FEN pozicije koja stize sa malim zakasnjenjem.
                disableAnimations={step?.kind === 'freePlay'}
                // kind:'quiz' ("Got it!" primeri, sa ili bez pitanja) - tabla je
                // cist ambijent, nema koncept "moje/protivnikove figure". Bez
                // ovoga, vucenje CRNE (ili bilo koje "tudje") figure bi i dalje
                // bilo tiho odbijeno pre nego sto stigne do onMove, i korisnik
                // nikad ne bi video "ovo je statican primer" objasnjenje.
                anyPieceDraggable={
                  step?.kind === 'quiz' ||
                  stepDoneAwaitingNext ||
                  !!step?.markSquaresMoveAccept ||
                  (step?.kind === 'markSquares' && !!step.markRetryOnWrong)
                }
                squareRenderer={({ square, children: rawChildren }) => {
                  const children =
                    square === matedKingSquare ? (
                      <div
                        className="animate-kingFall"
                        style={{ width: '100%', height: '100%' }}
                      >
                        {rawChildren}
                      </div>
                    ) : (
                      rawChildren
                    );
                  // kind:'markSquares' - desni klik (desktop) ili tap (mobilni)
                  // obelezava/skida oznaku sa JEDNOG polja. Potpuno nezavisno od
                  // drag-figuru mehanizma (prazna tabla, nema sta da se vuce).
                  if (step?.kind === 'markSquares') {
                    // Hint (quizHighlightSquares) - isti okvir kao svuda drugde
                    // (boxShadow inset, vidi quizMark ispod), NE tackica - Hint
                    // samo POKAZUJE, ne "obelezava". Korisnikov sopstveni klik
                    // (markedSquares) ostaje tackica - to je NJEGOVA oznaka.
                    const hintMark = quizHighlightSquares?.find(
                      (m) => m.square === square
                    );
                    const isMarked = markedSquares.has(square as Square);
                    // wrongMarkedSquare (Day 27 "Chess Notation" Part B) - polje
                    // koje je korisnik POGRESNO obelezio na prvom promasaju,
                    // ostaje vidljivo: plavi okvir + crvena (ne plava) tackica -
                    // korisnica eksplicitno trazila da njena greska bude jasno
                    // oznacena, umesto strelica duz reda/kolone.
                    const isWrongMarked = wrongMarkedSquare === square;
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                          cursor: 'pointer',
                          ...(isWrongMarked
                            ? {
                                boxShadow: `inset 0 0 0 3px ${MARK_SELECT_COLOR}`,
                              }
                            : hintMark
                            ? hintMark.fill
                              ? { background: hintMark.color }
                              : {
                                  boxShadow: `inset 0 0 0 3px ${hintMark.color}`,
                                }
                            : {}),
                        }}
                        onContextMenu={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onToggleMarkSquare(square as Square);
                        }}
                        onClick={(e) => {
                          // Levi klik nije ispravan gest ovde - podseti umesto
                          // da ga cisto ignorises.
                          e.stopPropagation();
                          if (step.markRetryOnWrong) {
                            onToggleMarkSquare(square as Square);
                          } else {
                            sendMarkSquaresNudge();
                          }
                        }}
                        onTouchEnd={(e) => {
                          // Tap na mobilnom - isti efekat kao desni klik na
                          // desktopu, bez potrebe za drzanjem.
                          e.preventDefault();
                          onToggleMarkSquare(square as Square);
                        }}
                      >
                        {children}
                        {/* hintMark.dot (Day 27) - ista plava tackica kao
                        korisnikova sopstvena oznaka ispod, DODATNO preko
                        fill-a kad hint/otkrivanje to trazi. isWrongMarked -
                        ISTA tackica, ali crvena, na polju koje je korisnik
                        pogresno obelezio. */}
                        {(isMarked || hintMark?.dot || isWrongMarked) && (
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              pointerEvents: 'none',
                            }}
                          >
                            <div
                              style={{
                                width: '26%',
                                height: '26%',
                                borderRadius: '9999px',
                                background: isWrongMarked
                                  ? '#f2358d'
                                  : MARK_SELECT_COLOR,
                                boxShadow: `0 0 6px 2px ${
                                  isWrongMarked ? '#f2358d' : MARK_SELECT_COLOR
                                }88`,
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  }

                  if (wrongSquare === square) {
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                        }}
                      >
                        {children}
                        <svg
                          viewBox="0 0 100 100"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            pointerEvents: 'none',
                          }}
                        >
                          <line
                            x1="18"
                            y1="18"
                            x2="82"
                            y2="82"
                            stroke="#f2358d"
                            strokeWidth="14"
                            strokeLinecap="round"
                          />
                          <line
                            x1="82"
                            y1="18"
                            x2="18"
                            y2="82"
                            stroke="#f2358d"
                            strokeWidth="14"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    );
                  }

                  // LessonStep.wrongPathPreview (Day 17 Step 3) - isti X kao
                  // iznad, samo TRAJAN (ne vezan za wrongSquare, koji se gasi
                  // posle 700ms) - ostaje na tabli kroz ceo korak.
                  if (xMarkSquares?.includes(square as Square)) {
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                        }}
                      >
                        {children}
                        <svg
                          viewBox="0 0 100 100"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            pointerEvents: 'none',
                          }}
                        >
                          <line
                            x1="18"
                            y1="18"
                            x2="82"
                            y2="82"
                            stroke="#f2358d"
                            strokeWidth="14"
                            strokeLinecap="round"
                          />
                          <line
                            x1="82"
                            y1="18"
                            x2="18"
                            y2="82"
                            stroke="#f2358d"
                            strokeWidth="14"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    );
                  }

                  // Kruzic za "ovde top moze da ode" ide PREKO figure (ne kao
                  // pozadina polja) - inace se ne vidi kad je meta polje zauzeto
                  // pesakom koji treba pojesti.
                  if (moveDotTargets?.includes(square as Square)) {
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                        }}
                      >
                        {children}
                        {boardAnnotation?.square === square &&
                          renderGlyphBadge(boardAnnotation.glyph, boardSize)}
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            pointerEvents: 'none',
                          }}
                        >
                          <div
                            style={{
                              width: '26%',
                              height: '26%',
                              borderRadius: '9999px',
                              background: 'rgba(7,218,99,0.85)',
                              boxShadow: '0 0 6px 2px rgba(7,218,99,0.55)',
                            }}
                          />
                        </div>
                      </div>
                    );
                  }

                  // "Reveal path" (History lekcija) - ista tackica kao gore, samo
                  // drugi izvor polja (cela otkrivena linija, ne "gde figura sme").
                  if (revealSquares?.includes(square as Square)) {
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                        }}
                      >
                        {children}
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            pointerEvents: 'none',
                          }}
                        >
                          <div
                            style={{
                              width: '26%',
                              height: '26%',
                              borderRadius: '9999px',
                              background: 'rgba(7,218,99,0.85)',
                              boxShadow: '0 0 6px 2px rgba(7,218,99,0.55)',
                            }}
                          />
                        </div>
                      </div>
                    );
                  }

                  // Kviz board highlight (Day 9+) - boja dolazi po polju iz
                  // step.quizBoardHighlight (napad/blokirano/odbrana imaju
                  // razlicito znacenje istovremeno). Isti vizuelni jezik kao
                  // postojeci hint-na-figuru okvir (useCustomStyles.ts
                  // hintFromStyles) - inset box-shadow preko CELOG polja, ne
                  // skupljena unutrasnja kutija.
                  const transientMark =
                    kpkWinSquare === square
                      ? {
                          square,
                          color: 'rgba(7, 218, 99, 0.6)',
                          fill: true,
                          label: 'WINNING',
                          dot: false,
                        }
                      : quizHighlightSquares?.find((m) => m.square === square);
                  // Stalna oznaka (boardBackdrop) samo kad nema privremene na tom polju.
                  const backdropMark = transientMark
                    ? undefined
                    : backdropSquares?.find((m) => m.square === square);
                  const quizMark = transientMark ?? backdropMark;
                  // wrongMarkedSquare na kviz koraku (Day 27 "Chess Notation" Part
                  // A/C) - polje koje korisnik POGRESNO izabrao kroz tekstualnu
                  // opciju (ne klikom na tablu, vidi onSelectQuizAnswer), isti
                  // vizuelni jezik kao markSquares ispod: plavi okvir + crvena
                  // tackica. Nezavisno od quizMark - to polje obicno NEMA
                  // sopstveni unos u quizHighlightSquares (samo tacno polje ima).
                  const isWrongQuizMarked =
                    step?.kind === 'quiz' && wrongMarkedSquare === square;
                  if (quizMark || isWrongQuizMarked) {
                    // quizMark.fill (Day 27 "Chess Notation") - puna obojena
                    // pozadina umesto tankog okvira, bolje se vidi na praznoj
                    // tabli - vidi LessonStep.quizBoardHighlight.squares[].fill.
                    // quizMark.dot - DODATNA nasa plava tackica na sredini (isti
                    // vizuelni jezik kao markSquares korisnikova sopstvena
                    // oznaka ispod), jos jedan sloj kontrasta preko fill-a.
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                          ...(isWrongQuizMarked
                            ? {
                                boxShadow: `inset 0 0 0 3px ${MARK_SELECT_COLOR}`,
                              }
                            : quizMark!.fill
                            ? { background: quizMark!.color }
                            : {
                                boxShadow: `inset 0 0 0 3px ${quizMark!.color}`,
                              }),
                        }}
                      >
                        {children}
                        {quizMark?.label && (
                          // key = natpis, da se animacija ponovi kad se natpis promeni
                          <div
                            key={quizMark.label}
                            className={backdropMark ? '' : 'animate-fadeIn'}
                            style={{
                              position: 'absolute',
                              top: '4%',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              padding: '1px 6px',
                              borderRadius: '9999px',
                              background: quizMark.color.replace(
                                /[\d.]+\)$/,
                                '0.95)'
                              ),
                              color: '#000',
                              fontSize: 'clamp(7px, 1.1vw, 11px)',
                              fontWeight: 800,
                              letterSpacing: '0.04em',
                              whiteSpace: 'nowrap',
                              pointerEvents: 'none',
                              boxShadow: '0 2px 8px rgba(0,0,0,0.45)',
                              zIndex: 2,
                            }}
                          >
                            {quizMark.label}
                          </div>
                        )}
                        {(transientMark?.dot || isWrongQuizMarked) && (
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              pointerEvents: 'none',
                            }}
                          >
                            <div
                              style={{
                                width: '26%',
                                height: '26%',
                                borderRadius: '9999px',
                                background: isWrongQuizMarked
                                  ? '#f2358d'
                                  : MARK_SELECT_COLOR,
                                boxShadow: `0 0 6px 2px ${
                                  isWrongQuizMarked
                                    ? '#f2358d'
                                    : MARK_SELECT_COLOR
                                }88`,
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  }

                  // LessonStep.highlightRookRanks (Day 17) - CEO red topa, FILL
                  // preko celog polja (ne okvir kao quizMark iznad) - isti
                  // vizuelni jezik kao app-ovo sopstveno "last move" oznacavanje
                  // (translucentno, figure ispod ostaju vidljive).
                  const rookRankMark = rookRankSquares?.find(
                    (m) => m.square === square
                  );
                  if (rookRankMark) {
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                          background: rookRankMark.color,
                        }}
                      >
                        {children}
                      </div>
                    );
                  }

                  // Znak uz odigran potez - zadrzava "last move" boju polja.
                  if (boardAnnotation?.square === square) {
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                          background: boardTheme.lastMoveToSquare,
                        }}
                      >
                        {children}
                        {renderGlyphBadge(boardAnnotation.glyph, boardSize)}
                      </div>
                    );
                  }

                  // Bez ikakvog aktivnog oznacavanja - standardno polje.
                  // NAMERNO null (ne `children` direktno) - react-chessboard
                  // samo (squareRenderer?.(...) || defaultniDiv) i taj default
                  // div nosi `squareStyles[squareId]` (npr. "last move" highlight,
                  // premove boja) - `return children` bi to tiho izgubio za
                  // VECINU polja (probano i vraceno, stvarni bag za nevidljivu
                  // figuru u Part C bio je NEGDE DRUGDE - vidi ChessFENBoard.
                  // validateFenString u util-kit, popravljeno u lessonDatabase.ts
                  // FEN-ovima, ne ovde).
                  if (square === matedKingSquare)
                    return (
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                        }}
                      >
                        {children}
                      </div>
                    );
                  return null as unknown as React.JSX.Element;
                }}
                onMove={onMove}
                onArrowsChange={noop}
                onCircleDraw={async (tuple) => {
                  await enqueueMovexUpdate(() =>
                    dispatch({
                      type: 'loadedChapter:drawCircle',
                      payload: tuple,
                    })
                  );
                }}
                onClearCircles={async () => {
                  await enqueueMovexUpdate(() =>
                    dispatch({ type: 'loadedChapter:clearCircles' })
                  );
                }}
                rightSideClassName="flex-1"
                rightSideComponent={
                  <>
                    <div className="relative flex flex-1 flex-col items-center justify-center">
                      <PanelResizeHandle
                        className="w-1 h-20 rounded-lg bg-slate-600"
                        title="Resize"
                      />
                    </div>
                    <div className="flex-1" />
                  </>
                }
              />
            </div>
            {step?.kind === 'quiz' && step.quizDimBoard && (
              <div
                className={`absolute inset-0 pointer-events-none transition-opacity duration-300 bg-black ${
                  quizBoardNudge ? 'opacity-60' : 'opacity-30'
                }`}
              />
            )}
            {revealAnimation && (
              <NotationConvergeAnimation
                key={revealAnimation.nonce}
                square={revealAnimation.square}
                pieceLetter={revealAnimation.pieceLetter}
                sizePx={boardSize}
                orientation={currentChapter.orientation}
                onDone={() => setRevealAnimation(null)}
              />
            )}
          </div>
        </div>
      )}
      rightComponent={widgetPanelColumn}
    />
  );
};
