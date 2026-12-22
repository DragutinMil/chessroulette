'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import Cookies from 'js-cookie';
import { Chessboard as ReactChessboard } from 'react-chessboard';
import { toLongChessColor } from '@xmatter/util-kit';
import { Paywall } from '@app/components/Paywall/Paywall';
import { getProductLabel, isProSubscription } from '@app/modules/User';
import { links } from '../Room/links';
import {
  LESSON_DATABASE,
  Lesson,
} from '../Room/activities/DailyLesson/lessonDatabase';
import {
  LESSONS_UNLOCK_ALL,
  LessonAccessStatus,
  LessonProgress,
  getLessonAccess,
  getLessonProgress,
  getSubscribeInfo,
  lessonProgressFor,
  opponentRatingLabel,
} from '../Room/activities/DailyLesson/util';
import { LessonLang, trList } from '../Room/activities/DailyLesson/lessonI18n';

const DAYS_PER_WEEK = 7;

// Ista pozadina kao ekran lekcije (RoomTemplate), da lista i lekcija izgledaju kao jedna celina.
const LESSONS_BG =
  'linear-gradient(112.99deg, #07DA63 -68.31%, #000000 23.1%, #01160A 73.92%, #06B251 154.15%)';

// Fiksiran sloj iza cele stranice (i iza headera iz page.tsx): gradient stoji
// u mestu dok lista skroluje, kao na ekranu lekcije.
const LessonsBackground = () => (
  <div
    aria-hidden
    className="fixed inset-0 -z-10 pointer-events-none"
    style={{ background: LESSONS_BG }}
  />
);

type Props = {
  lessons?: Lesson[];
  levelLabel?: string;
  /**
   * Header stranice. Na telefonu ide u zakucani deo na vrhu: lista se pri
   * ucitavanju sama skroluje do sledece lekcije, pa bi obican header odmah
   * otisao van ekrana. Na desktopu ga stranica crta iznad (vidi app/lessons).
   */
  mobileHeader?: React.ReactNode;
  // jezik natpisa; samo /lesson_2 ga prosledjuje (iz kolacica)
  lang?: LessonLang;
};

type Row = {
  lesson: Lesson;
  index: number;
  status: LessonAccessStatus;
  canOpen: boolean;
};

const lessonHref = (lessonId: string) =>
  links.getOnDemandRoomCreationLink({
    activity: 'dailylesson',
    lessonId,
    theme: 'op',
  });

const LockIcon = ({ size = 14, stroke = '#B5C4BA' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={stroke}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

const CheckIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#001008"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const PlayIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="#001008"
    aria-hidden="true"
  >
    <path d="M7 4v16l13-8z" />
  </svg>
);

// Graduation test (Lesson.graduationTest) ima poseban izgled na putanji.
const isGraduation = (row: Row) => !!row.lesson.graduationTest;
// Lessons 2 partije protiv Mia/Alex/Leo - portret umesto broja i katanca.
const isOpponent = (row: Row) =>
  !!row.lesson.opponentName && !!row.lesson.pawnyAvatar;
// Rating pilula, ista kao na kartici protivnika u partiji.
const RatingPill: React.FC<{ row: Row; size?: 'sm' | 'md' }> = ({
  row,
  size = 'sm',
}) => {
  const label = opponentRatingLabel(row.lesson);
  if (!label) return null;
  return (
    <span
      className={`shrink-0 inline-flex items-center rounded-full bg-[#11C6D1] font-extrabold text-[#001008] tabular-nums leading-none ${
        size === 'md'
          ? 'px-2 py-[3px] text-[11px]'
          : 'px-1.5 py-[3px] text-[10px]'
      }`}
    >
      {label}
    </span>
  );
};

const OPP_RING =
  'linear-gradient(135deg, #11C6D1 0%, #3FE0E8 45%, #07DA63 100%)';

const OpponentAvatar: React.FC<{
  row: Row;
  size: number;
  rounded?: string;
  isDone?: boolean;
  locked?: boolean;
}> = ({ row, size, rounded = '9999px', isDone, locked }) => (
  <span
    className="relative shrink-0 p-[2px]"
    style={{
      width: size,
      height: size,
      borderRadius: rounded,
      background: OPP_RING,
    }}
  >
    <img
      src={row.lesson.pawnyAvatar}
      alt={row.lesson.opponentName}
      className="w-full h-full object-cover object-[50%_25%] bg-[#0B1A12]"
      style={{
        borderRadius: rounded,
        filter: locked ? 'grayscale(55%) brightness(0.8)' : undefined,
      }}
    />
    {isDone ? (
      <span className="absolute -right-1 -top-1 w-[18px] h-[18px] rounded-full bg-[#64D771] flex items-center justify-center ring-2 ring-[#0B1A12]">
        <CheckIcon size={11} />
      </span>
    ) : locked ? (
      <span className="absolute -right-1 -bottom-1 w-[18px] h-[18px] rounded-full bg-[#0A1A10] border border-white/25 flex items-center justify-center">
        <LockIcon size={10} />
      </span>
    ) : null}
  </span>
);

const GRAD_BORDER =
  'linear-gradient(135deg, #11C6D1 0%, #3FE0E8 40%, #64D771 100%)';
const GRAD_GLOW =
  '0 0 0 1px rgba(17,198,209,0.35), 0 12px 34px rgba(17,198,209,0.32)';

// Up next lekcija: sjaj koji "dise" + obrub koji se siri i nestaje.
const NEXT_BEACON_CSS = `
.op-next-breath{animation:opNextBreath 2.8s ease-in-out infinite}
.op-next-ripple{position:absolute;inset:0;pointer-events:none;border:2px solid rgba(63,224,232,0.85);animation:opNextRipple 2.8s cubic-bezier(0.22,1,0.36,1) infinite}
@keyframes opNextRipple{0%{inset:0;opacity:0.75}75%,100%{inset:-8px;opacity:0}}
@keyframes opNextBreath{0%,100%{box-shadow:0 0 0 1px rgba(17,198,209,0.3),0 12px 34px rgba(17,198,209,0.26)}50%{box-shadow:0 0 0 3px rgba(63,224,232,0.28),0 16px 50px rgba(17,198,209,0.5)}}
@media (prefers-reduced-motion:reduce){.op-next-breath{animation:none}.op-next-ripple{display:none}}
`;

const NextRipple: React.FC<{ radius: number; className?: string }> = ({
  radius,
  className = '',
}) => (
  <span
    aria-hidden="true"
    className={`op-next-ripple ${className}`}
    style={{ borderRadius: radius }}
  />
);

// Marker igraca: profilna slika kao pin iznad Up next kartice.
const PIN_CSS = `
.op-pin-float{animation:opPinFloat 2s ease-in-out infinite}
@keyframes opPinFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.op-pin-glow{animation:opPinGlow 1s ease-out 2}
@keyframes opPinGlow{0%{box-shadow:0 0 0 0 rgba(100,215,113,0.95),0 0 0 0 rgba(17,198,209,0.7)}100%{box-shadow:0 0 0 16px rgba(100,215,113,0),0 0 26px 12px rgba(17,198,209,0)}}
@media (prefers-reduced-motion:reduce){.op-pin-float,.op-pin-glow{animation:none}}
`;
const PIN_TAIL = 7;
const PIN_JUMP_DELAY = 550;
const PIN_JUMP_MS = 600;

type PinUser = { photo?: string } | null;
// Kad prava profilna slika ne moze da se dobije (gost, bez slike, greska).
const PIN_DEFAULT_PHOTO = '/header/user-default.png';

const PathMarker: React.FC<{
  containerRef: React.RefObject<HTMLElement>;
  targetIndex: number;
  fromIndex: number | null;
  user: PinUser;
  size: number;
  // telefon: pin stoji na liniji putanje, ne na sredini kartice
  anchorX?: number;
  // koliko rep ulazi u karticu (desktop: mali razmak izmedju nedelja)
  overlap?: number;
}> = ({
  containerRef,
  targetIndex,
  fromIndex,
  user,
  size,
  anchorX,
  overlap = 3,
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const jumpedRef = useRef(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [glow, setGlow] = useState(false);

  const anchorOf = useCallback(
    (i: number) => {
      const c = containerRef.current;
      const el = c?.querySelector(`[data-path-idx="${i}"]`);
      if (!c || !el) return null;
      const cr = c.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      if (!r.width) return null;
      return {
        x: anchorX ?? r.left - cr.left + r.width / 2,
        y: r.top - cr.top,
      };
    },
    [containerRef, anchorX]
  );

  useEffect(() => {
    const update = () => setPos(anchorOf(targetIndex));
    update();
    const c = containerRef.current;
    if (!c || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(c);
    return () => ro.disconnect();
  }, [anchorOf, containerRef, targetIndex]);

  // Skok sa prethodne kartice: luk nagore pa dole, kao skakac.
  useEffect(() => {
    if (jumpedRef.current || !pos || fromIndex === null) return;
    if (fromIndex === targetIndex) return;
    const from = anchorOf(fromIndex);
    const el = outerRef.current;
    if (!from || !el) return;
    jumpedRef.current = true;
    const weekJump =
      Math.floor(fromIndex / DAYS_PER_WEEK) !==
      Math.floor(targetIndex / DAYS_PER_WEEK);
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduce || typeof el.animate !== 'function') {
      if (weekJump) setGlow(true);
      return;
    }
    const p0 = { x: from.x - pos.x, y: from.y - pos.y };
    const ctrl = { x: p0.x / 2, y: Math.min(p0.y, 0) - 56 };
    const frames = Array.from({ length: 11 }, (_, k) => {
      const s = k / 10;
      const x = (1 - s) * (1 - s) * p0.x + 2 * (1 - s) * s * ctrl.x;
      const y = (1 - s) * (1 - s) * p0.y + 2 * (1 - s) * s * ctrl.y;
      return { transform: `translate(${x}px, ${y}px)` };
    });
    const anim = el.animate(frames, {
      duration: PIN_JUMP_MS,
      delay: PIN_JUMP_DELAY,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'backwards',
    });
    anim.onfinish = () => {
      if (weekJump) setGlow(true);
    };
  }, [pos, fromIndex, targetIndex, anchorOf]);

  if (!pos) return null;
  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className="absolute z-[5] pointer-events-none"
      style={{ left: pos.x - size / 2, top: pos.y - size - PIN_TAIL + overlap }}
    >
      <div className="op-pin-float flex flex-col items-center">
        <span
          className={`block rounded-full p-[2px] bg-white ${
            glow ? 'op-pin-glow' : ''
          }`}
          style={{
            width: size,
            height: size,
            boxShadow: glow ? undefined : '0 6px 14px rgba(0,0,0,0.45)',
          }}
          onAnimationEnd={() => setGlow(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={user?.photo || PIN_DEFAULT_PHOTO}
            alt=""
            className="w-full h-full rounded-full object-cover bg-[#0B1A12]"
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.src.endsWith(PIN_DEFAULT_PHOTO))
                img.src = PIN_DEFAULT_PHOTO;
            }}
          />
        </span>
        <span
          className="block -mt-px"
          style={{
            width: 0,
            height: 0,
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop: `${PIN_TAIL}px solid #FFFFFF`,
          }}
        />
      </div>
    </div>
  );
};

const QueenWatermark: React.FC<{ className: string }> = ({ className }) => (
  <span
    aria-hidden="true"
    className={`absolute leading-none pointer-events-none select-none ${className}`}
    style={{ color: '#8FEFF4' }}
  >
    ♛
  </span>
);

const GradBadge: React.FC<{ lang: LessonLang }> = ({ lang }) => (
  <span
    className="inline-flex items-center whitespace-nowrap text-[9px] font-extrabold tracking-[0.8px] px-2 py-[3px] rounded-full text-[#001008]"
    style={{ background: GRAD_BORDER }}
  >
    {trList(lang, 'GRADUATION')}
  </span>
);

// Zakljucana lekcija nije link; u admin modu (LESSONS_UNLOCK_ALL) jeste.
const LessonLink: React.FC<{
  row: Row;
  className: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ row, className, style, children }) =>
  row.canOpen ? (
    <Link
      href={lessonHref(row.lesson.id)}
      className={`${className} hover:brightness-110 transition`}
      style={style}
    >
      {children}
    </Link>
  ) : (
    <div aria-disabled="true" className={className} style={style}>
      {children}
    </div>
  );

const ProgressSegments: React.FC<{
  rows: Row[];
  currentIndex: number;
  lang: LessonLang;
}> = ({ rows, currentIndex, lang }) => {
  const done = rows.filter((r) => r.status === 'done').length;
  return (
    <div className="flex flex-col gap-2">
      <div
        role="progressbar"
        aria-label={`${done} of ${rows.length} lessons complete`}
        aria-valuenow={done}
        aria-valuemin={0}
        aria-valuemax={rows.length}
        className="grid gap-[2px] md:gap-[3px]"
        style={{
          gridTemplateColumns: `repeat(${rows.length}, minmax(0, 1fr))`,
        }}
      >
        {rows.map((r) => (
          <span
            key={r.lesson.id}
            className="h-2 rounded-[2px]"
            style={{
              background:
                r.status === 'done'
                  ? '#64D771'
                  : r.index === currentIndex
                  ? '#11C6D1'
                  : 'rgba(255,255,255,0.10)',
            }}
          />
        ))}
      </div>
      <span className="text-[13px] font-bold">
        {trList(lang, '{done} of {total} lessons complete', {
          done,
          total: rows.length,
        })}
      </span>
    </div>
  );
};

export const DailyLessonsSection: React.FC<Props> = ({
  lessons = LESSON_DATABASE,
  levelLabel,
  mobileHeader,
  lang = 'en',
}) => {
  const t = (text: string, vars?: Record<string, string | number>) =>
    trList(lang, text, vars);
  const [progress, setProgress] = useState<LessonProgress>({
    nextDay: 1,
    doneToday: 0,
    fresh: false,
  });
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [isPro, setIsPro] = useState<boolean | undefined>(undefined);
  const [paywallVisible, setPaywallVisible] = useState(false);
  // ?preview=pro | ?preview=free - admin vidi stranicu kao PRO / free korisnik.
  const [preview, setPreview] = useState<'pro' | 'free' | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const currentPathItemRef = useRef<HTMLLIElement>(null);
  const stickyTopRef = useRef<HTMLDivElement>(null);
  const desktopGridRef = useRef<HTMLDivElement>(null);
  const mobilePathRef = useRef<HTMLOListElement>(null);
  const [pinUser, setPinUser] = useState<PinUser | undefined>(undefined);
  const [markerFrom, setMarkerFrom] = useState<number | null>(null);
  const [markerReady, setMarkerReady] = useState(false);

  // kohorta stranice (/lessons = 1, /lesson_2 = 2); napredak iz baze (GET lesson_progress)
  const level = lessons[0]?.level ?? 1;
  useEffect(() => {
    getLessonProgress().then((row) => {
      setProgress(lessonProgressFor(row, level));
      setProgressLoaded(true);
    });
  }, [level]);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get('preview');
    setPreview(p === 'pro' || p === 'free' ? p : null);
    getSubscribeInfo().then((data) =>
      setIsPro(isProSubscription(getProductLabel(data ?? {})))
    );
    // Mini tabla se ne crta na telefonu (sakrivena tabla puca u react-chessboard).
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const unlockAll = LESSONS_UNLOCK_ALL && !preview;
  const effectivePro = preview ? preview === 'pro' : isPro;

  const ordered = useMemo(
    () =>
      [...lessons].sort((a, b) =>
        a.level !== b.level ? a.level - b.level : a.day - b.day
      ),
    [lessons]
  );

  const rows: Row[] = useMemo(() => {
    const access = getLessonAccess(
      ordered.map((l) => l.day),
      progress,
      !!effectivePro,
      unlockAll
    );
    return ordered.map((lesson, index) => ({
      lesson,
      index,
      status: access[index].status,
      canOpen: access[index].canOpen,
    }));
  }, [ordered, progress, effectivePro, unlockAll]);

  const currentIndex = rows.findIndex(
    (r) => r.status === 'next' || r.status === 'tomorrow'
  );
  const allDone = rows.length > 0 && currentIndex === -1;
  const current: Row | undefined =
    rows[allDone ? rows.length - 1 : currentIndex];
  const showProLock = !unlockAll && effectivePro === false;
  const markerIndex = allDone ? rows.length - 1 : currentIndex;

  // Profilna slika kao u headeru (current_user_info); bez nje podrazumevana slika.
  useEffect(() => {
    const token = Cookies.get('sessionToken');
    if (!token) {
      setPinUser(null);
      return;
    }
    fetch(process.env.NEXT_PUBLIC_API_WEB + 'current_user_info', {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((u) => {
        if (!u || typeof u !== 'object' || Array.isArray(u)) {
          setPinUser(null);
          return;
        }
        setPinUser({ photo: u.profile?.file_url });
      });
  }, []);

  // Marker pamti gde je bio; ako je igrac u medjuvremenu zavrsio lekciju, skace dalje.
  useEffect(() => {
    if (!progressLoaded || markerIndex < 0) return;
    const key = `op-path-marker-${level}`;
    let prev: number | null = null;
    try {
      const v = window.localStorage.getItem(key);
      prev = v === null ? null : parseInt(v, 10);
    } catch {
      prev = null;
    }
    setMarkerFrom(
      prev !== null && !isNaN(prev) && prev >= 0 && prev < markerIndex
        ? prev
        : null
    );
    try {
      window.localStorage.setItem(key, String(markerIndex));
    } catch {
      // bez storage-a marker samo stoji na Up next kartici
    }
    setMarkerReady(true);
  }, [progressLoaded, markerIndex, level]);

  // Na telefonu je Up next lekcija centrirana u delu ispod zakucane Continue kartice.
  useEffect(() => {
    if (!progressLoaded) return;
    if (!window.matchMedia('(max-width: 767px)').matches) return;
    const item = currentPathItemRef.current;
    if (!item) return;
    const stickyH = stickyTopRef.current?.offsetHeight ?? 0;
    const itemRect = item.getBoundingClientRect();
    const free = window.innerHeight - stickyH;
    window.scrollTo({
      top: Math.max(
        0,
        itemRect.top + window.scrollY - stickyH - (free - itemRect.height) / 2
      ),
    });
  }, [progressLoaded]);

  if (!current) {
    return (
      <>
        <LessonsBackground />
        {mobileHeader && <div className="md:hidden">{mobileHeader}</div>}
        <main className="flex flex-1 justify-center px-4 py-16 text-white">
          <div className="flex flex-col items-center gap-4 text-center">
            {levelLabel && (
              <span className="rounded-full bg-[#11C6D1] px-3 py-1 text-[13px] font-extrabold text-[#001008]">
                {levelLabel}
              </span>
            )}
            <h1 className="m-0 text-[40px] md:text-[56px] font-extrabold leading-[1.05]">
              New level.
              <br />
              <span className="text-[#64D771]">Lessons coming soon.</span>
            </h1>
            <p className="m-0 text-[15px] text-[#B5C4BA]">
              Finish the current level first. This one is next.
            </p>
          </div>
        </main>
      </>
    );
  }

  const firstStep = current.lesson.steps[0];
  const week = Math.floor(current.index / DAYS_PER_WEEK) + 1;

  const renderCta = (variant: 'card' | 'pill') => {
    if ((effectivePro === undefined || !progressLoaded) && !unlockAll)
      return null;
    // bez PRO-a probna lekcija vodi u lekciju, sve posle nje na paywall
    if (showProLock && !current.canOpen) {
      return (
        <button
          type="button"
          onClick={() => setPaywallVisible(true)}
          className={
            variant === 'card'
              ? 'flex items-center justify-center gap-2 min-h-[52px] rounded-xl bg-[#64D771] text-[#001008] font-extrabold text-base hover:brightness-110 transition'
              : 'shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[#11C6D1] text-[#001008] font-extrabold text-[15px]'
          }
        >
          <LockIcon size={15} stroke="#001008" />
          {t('Unlock PRO')}
        </button>
      );
    }
    if (!current.canOpen) {
      return variant === 'card' ? (
        <div
          aria-disabled="true"
          className="flex items-center justify-center gap-2 min-h-[52px] rounded-xl border border-white/15 text-[#B5C4BA] font-extrabold text-base"
        >
          <LockIcon size={15} />
          {t('Opens tomorrow')}
        </div>
      ) : null;
    }
    return (
      <Link
        href={lessonHref(current.lesson.id)}
        className={
          variant === 'card'
            ? 'flex items-center justify-center gap-2.5 min-h-[52px] rounded-xl bg-[#64D771] text-[#001008] font-extrabold text-base hover:brightness-110 transition'
            : 'shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[#11C6D1] text-[#001008] font-extrabold text-[15px] hover:brightness-110 transition'
        }
      >
        <PlayIcon size={variant === 'card' ? 14 : 11} />
        {variant === 'card'
          ? allDone
            ? t('Play it again')
            : t('Continue')
          : t('Start')}
      </Link>
    );
  };

  const weeks: Row[][] = [];
  for (let i = 0; i < rows.length; i += DAYS_PER_WEEK) {
    weeks.push(rows.slice(i, i + DAYS_PER_WEEK));
  }

  return (
    <main className="flex flex-1 justify-center text-white">
      <style>{NEXT_BEACON_CSS + PIN_CSS}</style>
      <LessonsBackground />
      <div className="flex flex-col gap-8 w-full max-w-[1200px] px-4 md:px-8 pt-2 md:pt-6 pb-10 md:pb-24">
        {/* Naslov + Continue kartica; na telefonu zakucani na vrhu dok putanja skroluje.
            items-start (ne center): visina kartice zavisi od naslova/prompta lekcije,
            pa bi centriranje spustalo blok razlicito na Level 1 i Level 2. */}
        <div
          ref={stickyTopRef}
          className={`sticky top-0 z-10 -mx-4 px-4 ${
            mobileHeader ? 'pt-0' : 'pt-3'
          } pb-4 bg-black/60 backdrop-blur-md shadow-[0_14px_16px_-10px_rgba(0,0,0,0.6)] md:static md:mx-0 md:p-0 md:bg-transparent md:backdrop-blur-none md:shadow-none flex flex-wrap items-start justify-between gap-4 md:gap-8`}
        >
          {/* Telefon: header u zakucanom delu, ceo red, bez dodatnog paddinga (header ima svoj). */}
          {mobileHeader && (
            <div className="md:hidden basis-full -mx-4">{mobileHeader}</div>
          )}
          <div className="flex flex-col gap-3 md:gap-3.5 flex-[1_1_400px]">
            <div className="flex flex-wrap gap-1.5 md:gap-2">
              {levelLabel && (
                <span className="text-[12px] md:text-[13px] font-extrabold text-[#001008] bg-[#11C6D1] px-2.5 md:px-3 py-1 md:py-1.5 rounded-full">
                  {levelLabel}
                </span>
              )}
              {showProLock && (
                <span className="inline-flex items-center gap-1.5 text-[12px] md:text-[13px] font-extrabold text-[#001008] bg-[#DF488B] px-2.5 md:px-3 py-1 md:py-1.5 rounded-full">
                  <LockIcon size={13} stroke="#001008" />
                  {t('Lessons are a PRO feature')}
                </span>
              )}
              {unlockAll && (
                <span className="text-[12px] md:text-[13px] font-bold text-[#C9D6CD] border border-white/20 px-2.5 md:px-3 py-[3px] md:py-[5px] rounded-full">
                  {t('Admin · all lessons open')}
                </span>
              )}
            </div>
            <h1 className="m-0 text-[34px] md:text-[64px] leading-[1.08] md:leading-none font-extrabold tracking-[-1px] md:tracking-[-2px]">
              {t('{n} lessons.', { n: rows.length })}
              <br />
              <span className="text-[#64D771]">
                {allDone
                  ? t('All done.')
                  : t("You're on {day}.", { day: current.lesson.day })}
              </span>
            </h1>
            <p className="hidden md:block m-0 text-[17px] leading-normal text-[#B5C4BA]">
              {t('One lesson a day. Each one ends on the board.')}
            </p>
          </div>

          <section
            aria-label="Continue"
            className="flex-[1_1_600px] md:max-w-[680px] rounded-[20px] bg-[#0C2A17] border border-white/[0.08] p-4 md:p-[22px] flex flex-wrap gap-6 items-start"
          >
            {firstStep && isDesktop && (
              <div className=" w-[232px] shrink-0 rounded-[10px] overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.45)] pointer-events-none">
                <ReactChessboard
                  options={{
                    id: 'lessons-continue-board',
                    position: firstStep.fen,
                    boardOrientation: toLongChessColor(firstStep.orientation),
                    allowDragging: false,
                    showNotation: false,
                    animationDurationInMs: 0,
                    darkSquareStyle: { backgroundColor: '#4E8A58' },
                    lightSquareStyle: { backgroundColor: '#CFE3C8' },
                  }}
                />
              </div>
            )}
            <div className="flex-[1_1_260px] min-w-0 flex flex-col gap-3.5">
              <div className="flex items-center gap-3.5 md:gap-3">
                <div
                  aria-hidden="true"
                  className="shrink-0 w-[60px] h-[60px] md:w-[52px] md:h-[52px] rounded-[14px] bg-[#64D771] md:bg-[#11C6D1] text-[#001008] flex items-center justify-center text-[30px] md:text-[26px] font-extrabold"
                >
                  {current.lesson.day}
                </div>
                <div className="flex flex-col gap-[3px] min-w-0">
                  <span className="text-[11px] md:text-[12px] font-extrabold text-[#11C6D1] tracking-[0.6px] md:tracking-[0.8px]">
                    {allDone
                      ? t('ALL DONE')
                      : t('CONTINUE · WEEK {week}', { week })}
                  </span>
                  <h2 className="md:hidden m-0 text-[20px] leading-[1.2] font-extrabold">
                    {current.lesson.title}
                  </h2>
                </div>
              </div>
              <h2 className="hidden md:block m-0 text-[26px] leading-[1.15] font-extrabold">
                {current.lesson.title}
              </h2>
              {firstStep?.prompt && (
                <p className="hidden md:block m-0 text-[14px] leading-normal text-[#D3E0D6]">
                  {firstStep.prompt}
                </p>
              )}
              <ProgressSegments
                rows={rows}
                currentIndex={currentIndex}
                lang={lang}
              />
              {current.status === 'tomorrow' && !current.canOpen && (
                <p className="m-0 text-[13px] text-[#B5C4BA]">
                  {t("Today's lesson is done. The next one opens tomorrow.")}
                </p>
              )}
              {renderCta('card')}
            </div>
          </section>
        </div>

        {/* Desktop: kalendar, red = nedelja, 7 kolona = 7 dana */}
        <div
          ref={desktopGridRef}
          className="relative hidden md:flex flex-col gap-[22px]"
        >
          {markerReady && isDesktop && pinUser !== undefined && (
            <PathMarker
              containerRef={desktopGridRef}
              targetIndex={markerIndex}
              fromIndex={markerFrom}
              user={pinUser}
              size={36}
              overlap={16}
            />
          )}
          {weeks.map((weekRows, w) => {
            const doneCount = weekRows.filter(
              (r) => r.status === 'done'
            ).length;
            const reached =
              allDone || weekRows[0].index <= Math.max(currentIndex, 0);
            return (
              <section
                key={w}
                aria-label={`Week ${w + 1}`}
                className="flex flex-wrap gap-5 items-stretch"
              >
                <div className="basis-[150px] shrink-0 grow-0 flex flex-col justify-center gap-1 py-2">
                  <h3
                    className="m-0 text-[22px] font-extrabold"
                    style={{ color: reached ? '#FFFFFF' : '#64D771' }}
                  >
                    {t('Week {n}', { n: w + 1 })}
                  </h3>
                  <span className="text-[12px] text-[#B5C4BA]">
                    {t('{done} of {total} complete', {
                      done: doneCount,
                      total: weekRows.length,
                    })}
                  </span>
                </div>
                <ol className="flex-[1_1_600px] min-w-0 list-none m-0 p-0 grid grid-cols-7 gap-2.5">
                  {weekRows.map((r) => (
                    <li
                      key={r.lesson.id}
                      className="flex"
                      data-path-idx={r.index}
                    >
                      <CalendarTile
                        row={r}
                        currentIndex={currentIndex}
                        lang={lang}
                      />
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>

        {/* Mobilni: putanja odozdo nagore, zavrsene ispod, zakljucane iznad */}
        <ol
          ref={mobilePathRef}
          aria-label="Lesson path"
          className="relative md:hidden list-none m-0 -mx-4 pt-6 pb-10 flex flex-col"
        >
          {markerReady && !isDesktop && pinUser !== undefined && (
            <PathMarker
              containerRef={mobilePathRef}
              targetIndex={markerIndex}
              fromIndex={markerFrom}
              user={pinUser}
              size={32}
              anchorX={54}
            />
          )}
          {[...rows].reverse().map((r) => {
            const distance = Math.abs(r.index - Math.max(currentIndex, 0));
            const opacity =
              distance === 0 ? 1 : [0.85, 0.55, 0.3][Math.min(distance, 3) - 1];
            if (r.index === current.index && !allDone) {
              return (
                <li key={r.lesson.id} ref={currentPathItemRef} className="px-3">
                  <div className="relative" data-path-idx={r.index}>
                    <NextRipple radius={18} />
                    <div
                      className={`op-next-breath relative overflow-hidden flex items-center gap-3.5 p-3.5 rounded-[18px] ${
                        isGraduation(r)
                          ? 'bg-[#0B3A3F] border-2 border-[#11C6D1]'
                          : 'bg-[#0E2E30] border-2 border-[#11C6D1] shadow-[0_0_0_4px_rgba(17,198,209,0.12),0_12px_36px_rgba(17,198,209,0.25)]'
                      }`}
                      style={isGraduation(r) ? { boxShadow: GRAD_GLOW } : {}}
                    >
                      {isGraduation(r) && (
                        <QueenWatermark className="right-16 -bottom-4 text-[90px] opacity-[0.16]" />
                      )}
                      {isOpponent(r) ? (
                        <OpponentAvatar row={r} size={56} rounded="16px" />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="shrink-0 w-[52px] h-[52px] rounded-[14px] bg-[#11C6D1] text-[#001008] flex items-center justify-center text-[24px] font-extrabold"
                        >
                          {r.lesson.day}
                        </span>
                      )}
                      <span className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <span className="text-[11px] font-extrabold text-[#11C6D1] tracking-[0.8px]">
                          {r.status === 'tomorrow'
                            ? t('OPENS TOMORROW')
                            : t('UP NEXT')}
                          {isGraduation(r) && t(' · GRADUATION')}
                        </span>
                        <span className="text-[17px] font-extrabold leading-[1.2]">
                          {r.lesson.title}
                          {isOpponent(r) && (
                            <span className="ml-2 inline-block align-[2px]">
                              <RatingPill row={r} size="md" />
                            </span>
                          )}
                        </span>
                        <span className="text-[12px] font-semibold text-[#11C6D1]">
                          {isOpponent(r)
                            ? t('Game · Day {day}', { day: r.lesson.day })
                            : t('Lesson {day}', { day: r.lesson.day })}
                        </span>
                      </span>
                      {renderCta('pill')}
                    </div>
                  </div>
                </li>
              );
            }
            const isDone = r.status === 'done';
            const grad = isGraduation(r);
            return (
              <li
                key={r.lesson.id}
                className="flex flex-col"
                style={{ opacity: grad || isOpponent(r) ? 1 : opacity }}
              >
                {isDone && (
                  <span
                    aria-hidden="true"
                    className="my-1.5 ml-[51px] w-0.5 h-3.5 bg-[#64D771]"
                  />
                )}
                <div data-path-idx={r.index}>
                  <LessonLink
                    row={r}
                    className={
                      grad
                        ? 'relative overflow-hidden flex items-center gap-4 min-h-[60px] mx-3 pl-[18px] pr-4 py-2.5 rounded-[16px] border-[1.5px] border-[#11C6D1] bg-[linear-gradient(160deg,#0C4248,#06252A)] text-white'
                        : 'flex items-center gap-4 min-h-[48px] pl-8 pr-4 text-white'
                    }
                    style={grad ? { boxShadow: GRAD_GLOW } : undefined}
                  >
                    {grad && (
                      <QueenWatermark className="right-3 -bottom-4 text-[72px] opacity-[0.18]" />
                    )}
                    {isGraduation(r) ? (
                      <span
                        className="relative shrink-0 w-10 h-10 rounded-[10px] p-[2px]"
                        style={{
                          background: GRAD_BORDER,
                          boxShadow: GRAD_GLOW,
                        }}
                      >
                        <span className="w-full h-full rounded-[8px] bg-[#0B3A3F] flex items-center justify-center text-[22px] leading-none text-[#BFF6F9]">
                          ♛
                        </span>
                        {isDone && (
                          <span className="absolute -right-1.5 -top-1.5 w-[18px] h-[18px] rounded-full bg-[#64D771] flex items-center justify-center">
                            <CheckIcon size={11} />
                          </span>
                        )}
                      </span>
                    ) : isOpponent(r) ? (
                      <OpponentAvatar
                        row={r}
                        size={42}
                        isDone={isDone}
                        locked={!isDone}
                      />
                    ) : isDone ? (
                      <span className="shrink-0 w-10 h-10 rounded-[10px] bg-[#64D771] flex items-center justify-center">
                        <CheckIcon size={18} />
                      </span>
                    ) : (
                      <span className="shrink-0 w-10 h-10 rounded-[10px] border-[1.5px] border-white/[0.22] bg-[#0A1A10] flex items-center justify-center">
                        <LockIcon size={16} />
                      </span>
                    )}
                    <span className="flex flex-col gap-0.5 min-w-0">
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className="text-[15px] font-bold truncate"
                          style={grad ? { color: '#E8FDFE' } : undefined}
                        >
                          {r.lesson.title}
                        </span>
                        {isOpponent(r) && <RatingPill row={r} />}
                      </span>
                      <span
                        className="text-[12px] font-semibold"
                        style={{
                          color: isDone
                            ? '#64D771'
                            : isGraduation(r)
                            ? '#8FEFF4'
                            : '#B5C4BA',
                        }}
                      >
                        {isGraduation(r)
                          ? t('Graduation test')
                          : isOpponent(r)
                          ? t('Game')
                          : t('Lesson')}{' '}
                        {r.lesson.day} · {isDone ? t('Done') : t('Locked')}
                      </span>
                    </span>
                  </LessonLink>
                </div>
                {!isDone && (
                  <span
                    aria-hidden="true"
                    className="my-1.5 ml-[51px] w-0.5 h-3.5 bg-white/20"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <Paywall
        visible={paywallVisible}
        onClose={() => setPaywallVisible(false)}
        defaultPlan="pro"
      />
    </main>
  );
};

const CalendarTile: React.FC<{
  row: Row;
  currentIndex: number;
  lang: LessonLang;
}> = ({ row, currentIndex, lang }) => {
  const isCurrent = row.index === currentIndex;
  const isDone = row.status === 'done';
  const ahead = row.index - currentIndex;
  const opacity =
    isCurrent || isDone || currentIndex === -1 ? 1 : ahead <= 7 ? 0.85 : 0.55;

  const style: React.CSSProperties = isCurrent
    ? {
        background: '#11C6D1',
        color: '#001008',
        boxShadow: '0 14px 40px rgba(17,198,209,0.35)',
      }
    : isDone
    ? {
        background: '#0F3A1C',
        border: '1px solid rgba(100,215,113,0.25)',
        color: '#9FD9A6',
      }
    : {
        background: 'rgba(255,255,255,0.035)',
        border: '1px solid rgba(255,255,255,0.07)',
        color: '#C9D6CD',
        opacity,
      };

  const statusText = trList(
    lang,
    isCurrent
      ? row.status === 'tomorrow'
        ? 'Tomorrow'
        : 'Up next'
      : isDone
      ? 'Done'
      : 'Locked'
  );
  const statusColor = isCurrent ? '#001008' : isDone ? '#64D771' : '#B5C4BA';

  if (isGraduation(row)) {
    return (
      <LessonLink
        row={row}
        className={`relative flex-1 flex rounded-[16px] p-[2px] ${
          isCurrent ? 'op-next-breath' : ''
        }`}
        style={{
          background: GRAD_BORDER,
          boxShadow: GRAD_GLOW,
          opacity: isCurrent || isDone || currentIndex === -1 ? 1 : 0.9,
        }}
      >
        {isCurrent && <NextRipple radius={16} />}
        <span
          className="relative flex-1 flex flex-col justify-between gap-2 min-h-[120px] box-border p-3 rounded-[14px] overflow-hidden"
          style={{
            background: isCurrent
              ? 'linear-gradient(160deg, #11707A 0%, #0B3A3F 100%)'
              : 'linear-gradient(160deg, #0C4248 0%, #06252A 100%)',
            color: '#E8FDFE',
          }}
        >
          <QueenWatermark className="-right-1 -bottom-3 text-[86px] opacity-[0.2]" />
          <span className="relative flex justify-between items-start">
            <span className="text-[26px] font-extrabold leading-none">
              {row.lesson.day}
            </span>
            {isDone ? (
              <span
                aria-label="Done"
                className="w-7 h-7 rounded-lg bg-[#64D771] flex items-center justify-center"
              >
                <CheckIcon />
              </span>
            ) : (
              !isCurrent && (
                <span
                  aria-label="Locked"
                  className="w-7 h-7 rounded-lg border-[1.5px] border-[#11C6D1]/50 bg-[#06252A] box-border flex items-center justify-center"
                >
                  <LockIcon stroke="#8FEFF4" />
                </span>
              )
            )}
          </span>
          <span className="relative text-[12px] font-bold leading-[1.3]">
            {row.lesson.title}
          </span>
          <span className="relative">
            <GradBadge lang={lang} />
          </span>
          <span
            className="relative text-[11px] font-extrabold"
            style={{ color: isDone ? '#64D771' : '#8FEFF4' }}
          >
            {statusText}
          </span>
        </span>
      </LessonLink>
    );
  }

  if (isOpponent(row)) {
    const locked = !isDone && !isCurrent;
    return (
      <LessonLink
        row={row}
        className={`relative flex-1 flex rounded-[16px] p-[2px] ${
          isCurrent ? 'op-next-breath' : ''
        }`}
        style={{
          background: OPP_RING,
          opacity: locked ? 0.9 : 1,
          boxShadow: '0 10px 30px rgba(17,198,209,0.22)',
        }}
      >
        {isCurrent && <NextRipple radius={16} />}
        <span className="relative flex-1 flex flex-col justify-between min-h-[120px] rounded-[14px] overflow-hidden bg-[#0B1A12]">
          <img
            src={row.lesson.pawnyAvatar}
            alt={row.lesson.opponentName}
            className="absolute inset-0 w-full h-full object-cover object-[50%_22%]"
            style={{
              filter: locked ? 'grayscale(55%) brightness(0.75)' : undefined,
            }}
          />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,26,18,0.15)_20%,rgba(11,26,18,0.92)_88%)]" />
          <span className="relative flex justify-between items-start p-2.5">
            <span className="text-[20px] font-extrabold leading-none text-white drop-shadow">
              {row.lesson.day}
            </span>
            {isDone ? (
              <span
                aria-label="Done"
                className="w-6 h-6 rounded-lg bg-[#64D771] flex items-center justify-center"
              >
                <CheckIcon size={14} />
              </span>
            ) : locked ? (
              <span
                aria-label="Locked"
                className="w-6 h-6 rounded-lg bg-black/55 border border-white/25 flex items-center justify-center"
              >
                <LockIcon size={12} />
              </span>
            ) : null}
          </span>
          <span className="relative p-2.5 pt-0 flex flex-col">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#3FE0E8]">
              {trList(lang, isCurrent ? 'Up next · Game' : 'Game vs')}
            </span>
            <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <span className="text-[17px] font-extrabold leading-tight text-white">
                {row.lesson.opponentName}
              </span>
              <RatingPill row={row} />
            </span>
          </span>
        </span>
      </LessonLink>
    );
  }

  return (
    <LessonLink
      row={row}
      className={`relative flex-1 flex flex-col justify-between gap-2 min-h-[124px] box-border p-3 rounded-[14px] ${
        isCurrent ? 'op-next-breath' : ''
      }`}
      style={style}
    >
      {isCurrent && <NextRipple radius={14} />}
      <span className="flex justify-between items-start">
        <span className="text-[26px] font-extrabold leading-none">
          {row.lesson.day}
        </span>
        {isDone && (
          <span
            aria-label="Done"
            className="w-7 h-7 rounded-lg bg-[#64D771] flex items-center justify-center"
          >
            <CheckIcon />
          </span>
        )}
        {!isDone && !isCurrent && (
          <span
            aria-label="Locked"
            className="w-7 h-7 rounded-lg border-[1.5px] border-white/[0.22] bg-[#0A1A10] box-border flex items-center justify-center"
          >
            <LockIcon />
          </span>
        )}
      </span>
      <span className="text-[12px] font-semibold leading-[1.3]">
        {row.lesson.title}
      </span>
      <span
        className="text-[11px] font-extrabold"
        style={{ color: statusColor }}
      >
        {statusText}
      </span>
    </LessonLink>
  );
};
