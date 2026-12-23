import type { Lesson } from './lessonDatabase';
import type { IllegalMoveReason } from './lessonEngine';

// Jezici lekcija. Kljuc u recnicima je engleski tekst iz lessonDatabase.ts, vrednost prevod.
export type LessonLang = 'en' | 'pt' | 'es' | 'fr' | 'de';

// Recnik jednog jezika (lessonDatabase.pt.ts, .es.ts, .fr.ts, .de.ts) - ucitava se tek kad je taj jezik izabran.
export type LangPack = {
  ui: Record<string, string>;
  lessons: Record<string, Record<string, string>>;
  coachLine: string;
  illegalMove: (
    reason: IllegalMoveReason,
    pieceType: string,
    to: string,
    hasLegalTargets: boolean
  ) => string;
};

const loaders: Record<Exclude<LessonLang, 'en'>, () => Promise<LangPack>> = {
  pt: () => import('./lessonDatabase.pt').then((m) => m.PT),
  es: () => import('./lessonDatabase.es').then((m) => m.ES),
  fr: () => import('./lessonDatabase.fr').then((m) => m.FR),
  de: () => import('./lessonDatabase.de').then((m) => m.DE),
};
const packs: Partial<Record<LessonLang, LangPack>> = {};

export function parseLang(value?: string | null): LessonLang {
  return value === 'pt' || value === 'es' || value === 'fr' || value === 'de' ? value : 'en';
}

// Kolacic `lang` postavlja middleware iz ?lang= (kasnije i dugme u app-u).
export function cookieLang(): LessonLang {
  if (typeof document === 'undefined') return 'en';
  return parseLang(/(?:^|;\s*)lang=(\w+)/.exec(document.cookie)?.[1]);
}

export function isLessonLangLoaded(lang: LessonLang): boolean {
  return lang === 'en' || !!packs[lang];
}

export async function loadLessonLang(lang: LessonLang): Promise<void> {
  if (lang === 'en' || packs[lang]) return;
  packs[lang] = await loaders[lang]();
}

// Stranica sa spiskom lekcija (/lesson_2); odvojeno od UI_PT jer isti engleski tekst (Done) znaci drugo.
const LIST_PT: Record<string, string> = {
  'Level 0–600': 'Nível 0–600',
  'Level 600–1200': 'Nível 600–1200',
  'Level 1200–1600': 'Nível 1200–1600',
  'Unlock PRO': 'Desbloquear PRO',
  'Opens tomorrow': 'Abre amanhã',
  'Play it again': 'Jogar de novo',
  Continue: 'Continuar',
  Start: 'Começar',
  'Lessons are a PRO feature': 'As lições são um recurso PRO',
  'Admin · all lessons open': 'Admin · todas as lições abertas',
  '{n} lessons.': '{n} lições.',
  'All done.': 'Tudo concluído.',
  "You're on {day}.": 'Você está na lição {day}.',
  'One lesson a day. Each one ends on the board.':
    'Uma lição por dia. Cada uma termina no tabuleiro.',
  'ALL DONE': 'TUDO CONCLUÍDO',
  'CONTINUE · WEEK {week}': 'CONTINUAR · SEMANA {week}',
  "Today's lesson is done. The next one opens tomorrow.":
    'A lição de hoje está concluída. A próxima abre amanhã.',
  '{done} of {total} lessons complete': '{done} de {total} lições concluídas',
  'Week {n}': 'Semana {n}',
  '{done} of {total} complete': '{done} de {total} concluídas',
  'OPENS TOMORROW': 'ABRE AMANHÃ',
  'UP NEXT': 'A SEGUIR',
  ' · GRADUATION': ' · PROVA FINAL',
  GRADUATION: 'PROVA FINAL',
  'Game · Day {day}': 'Partida · Dia {day}',
  'Lesson {day}': 'Lição {day}',
  'Graduation test': 'Prova final',
  Game: 'Partida',
  Lesson: 'Lição',
  Done: 'Concluída',
  Locked: 'Bloqueada',
  Tomorrow: 'Amanhã',
  'Up next': 'A seguir',
  'Up next · Game': 'A seguir · Partida',
  'Game vs': 'Partida contra',
};

const LIST_ES: Record<string, string> = {
  'Level 0–600': 'Nivel 0–600',
  'Level 600–1200': 'Nivel 600–1200',
  'Level 1200–1600': 'Nivel 1200–1600',
  'Unlock PRO': 'Desbloquear PRO',
  'Opens tomorrow': 'Se abre mañana',
  'Play it again': 'Jugar otra vez',
  Continue: 'Continuar',
  Start: 'Empezar',
  'Lessons are a PRO feature': 'Las lecciones son una función PRO',
  'Admin · all lessons open': 'Admin · todas las lecciones abiertas',
  '{n} lessons.': '{n} lecciones.',
  'All done.': 'Todo hecho.',
  "You're on {day}.": 'Vas por la lección {day}.',
  'One lesson a day. Each one ends on the board.':
    'Una lección al día. Cada una termina en el tablero.',
  'ALL DONE': 'TODO HECHO',
  'CONTINUE · WEEK {week}': 'CONTINUAR · SEMANA {week}',
  "Today's lesson is done. The next one opens tomorrow.":
    'La lección de hoy está hecha. La siguiente se abre mañana.',
  '{done} of {total} lessons complete': '{done} de {total} lecciones completadas',
  'Week {n}': 'Semana {n}',
  '{done} of {total} complete': '{done} de {total} completadas',
  'OPENS TOMORROW': 'SE ABRE MAÑANA',
  'UP NEXT': 'SIGUIENTE',
  ' · GRADUATION': ' · EXAMEN FINAL',
  GRADUATION: 'EXAMEN FINAL',
  'Game · Day {day}': 'Partida · Día {day}',
  'Lesson {day}': 'Lección {day}',
  'Graduation test': 'Examen final',
  Game: 'Partida',
  Lesson: 'Lección',
  Done: 'Completada',
  Locked: 'Bloqueada',
  Tomorrow: 'Mañana',
  'Up next': 'Siguiente',
  'Up next · Game': 'Siguiente · Partida',
  'Game vs': 'Partida contra',
};

const LIST_FR: Record<string, string> = {
  'Level 0–600': 'Niveau 0–600',
  'Level 600–1200': 'Niveau 600–1200',
  'Level 1200–1600': 'Niveau 1200–1600',
  'Unlock PRO': 'Débloquer PRO',
  'Opens tomorrow': 'Disponible demain',
  'Play it again': 'Rejouer',
  Continue: 'Continuer',
  Start: 'Commencer',
  'Lessons are a PRO feature': 'Les leçons sont une fonctionnalité PRO',
  'Admin · all lessons open': 'Admin · toutes les leçons ouvertes',
  '{n} lessons.': '{n} leçons.',
  'All done.': 'Tout est fait.',
  "You're on {day}.": 'Tu en es à la leçon {day}.',
  'One lesson a day. Each one ends on the board.':
    'Une leçon par jour. Chacune se termine sur l’échiquier.',
  'ALL DONE': 'TOUT EST FAIT',
  'CONTINUE · WEEK {week}': 'CONTINUER · SEMAINE {week}',
  "Today's lesson is done. The next one opens tomorrow.":
    'La leçon du jour est terminée. La suivante sera disponible demain.',
  '{done} of {total} lessons complete': '{done} leçons terminées sur {total}',
  'Week {n}': 'Semaine {n}',
  '{done} of {total} complete': '{done} sur {total} terminées',
  'OPENS TOMORROW': 'DISPONIBLE DEMAIN',
  'UP NEXT': 'ENSUITE',
  ' · GRADUATION': ' · EXAMEN FINAL',
  GRADUATION: 'EXAMEN FINAL',
  'Game · Day {day}': 'Partie · Jour {day}',
  'Lesson {day}': 'Leçon {day}',
  'Graduation test': 'Examen final',
  Game: 'Partie',
  Lesson: 'Leçon',
  Done: 'Terminée',
  Locked: 'Verrouillée',
  Tomorrow: 'Demain',
  'Up next': 'Ensuite',
  'Up next · Game': 'Ensuite · Partie',
  'Game vs': 'Partie contre',
};

const LIST_DE: Record<string, string> = {
  'Level 0–600': 'Stufe 0–600',
  'Level 600–1200': 'Stufe 600–1200',
  'Level 1200–1600': 'Stufe 1200–1600',
  'Unlock PRO': 'PRO freischalten',
  'Opens tomorrow': 'Ab morgen verfügbar',
  'Play it again': 'Nochmal spielen',
  Continue: 'Weiter',
  Start: 'Starten',
  'Lessons are a PRO feature': 'Lektionen sind eine PRO-Funktion',
  'Admin · all lessons open': 'Admin · alle Lektionen offen',
  '{n} lessons.': '{n} Lektionen.',
  'All done.': 'Alles erledigt.',
  "You're on {day}.": 'Du bist bei Lektion {day}.',
  'One lesson a day. Each one ends on the board.':
    'Eine Lektion pro Tag. Jede endet auf dem Brett.',
  'ALL DONE': 'ALLES ERLEDIGT',
  'CONTINUE · WEEK {week}': 'WEITER · WOCHE {week}',
  "Today's lesson is done. The next one opens tomorrow.":
    'Die heutige Lektion ist erledigt. Die nächste gibt es morgen.',
  '{done} of {total} lessons complete': '{done} von {total} Lektionen abgeschlossen',
  'Week {n}': 'Woche {n}',
  '{done} of {total} complete': '{done} von {total} abgeschlossen',
  'OPENS TOMORROW': 'AB MORGEN',
  'UP NEXT': 'ALS NÄCHSTES',
  ' · GRADUATION': ' · ABSCHLUSSPRÜFUNG',
  GRADUATION: 'ABSCHLUSSPRÜFUNG',
  'Game · Day {day}': 'Partie · Tag {day}',
  'Lesson {day}': 'Lektion {day}',
  'Graduation test': 'Abschlussprüfung',
  Game: 'Partie',
  Lesson: 'Lektion',
  Done: 'Erledigt',
  Locked: 'Gesperrt',
  Tomorrow: 'Morgen',
  'Up next': 'Als Nächstes',
  'Up next · Game': 'Als Nächstes · Partie',
  'Game vs': 'Partie gegen',
};

const LIST: Record<Exclude<LessonLang, 'en'>, Record<string, string>> = {
  pt: LIST_PT,
  es: LIST_ES,
  fr: LIST_FR,
  de: LIST_DE,
};

// Polja koja nisu tekst (potezi, FEN, boje, akcije) se ne prevode.
const SKIP_KEYS = new Set([
  'id',
  'fen',
  'kind',
  'orientation',
  'solution',
  'uci',
  'color',
  'square',
  'from',
  'to',
  'action',
  'movement',
  'glyph',
  'name',
  'hintTechnique',
  'freePlayGoal',
  'requiresPriorPassLessonId',
  'stepIds',
  'diagram',
  'goalCondition',
  'testStepId',
]);

// Jezik otvorene lekcije - postavlja ga localizeLesson, citaju ga tr i trener.
let activeLang: LessonLang = 'en';
let activeDict: Record<string, string> = {};
const cache = new Map<string, { lesson: Lesson; dict: Record<string, string> }>();

function translateDeep<T>(value: T, dict: Record<string, string>, key?: string): T {
  if (typeof value === 'string')
    return (key && SKIP_KEYS.has(key) ? value : dict[value] ?? value) as T;
  if (Array.isArray(value))
    return value.map((v) => translateDeep(v, dict, key)) as T;
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, translateDeep(v, dict, k)])
    ) as T;
  return value;
}

// Prevod lekcije bez diranja aktivnog jezika - bezbedno i na serveru (stranica sa spiskom).
function translated(lesson: Lesson, lang: LessonLang) {
  const pack = lang === 'en' ? undefined : packs[lang];
  const texts = pack?.lessons[lesson.id];
  if (!pack || !texts) return null;
  const cacheKey = `${lang}:${lesson.id}`;
  let entry = cache.get(cacheKey);
  if (!entry) {
    const dict = { ...pack.ui, ...texts };
    entry = { lesson: translateDeep(lesson, dict), dict };
    cache.set(cacheKey, entry);
  }
  return entry;
}

// Recnik jezika mora biti ucitan (loadLessonLang), inace ostaje engleski.
export function translateLesson(lesson: Lesson, lang: LessonLang): Lesson {
  return translated(lesson, lang)?.lesson ?? lesson;
}

// Lekcija na izabranom jeziku; bez prevoda vraca isti objekat.
export function localizeLesson(lesson: Lesson | null): Lesson | null {
  const lang = cookieLang();
  const entry = lesson && translated(lesson, lang);
  activeLang = entry ? lang : 'en';
  activeDict = entry ? entry.dict : {};
  return entry ? entry.lesson : lesson;
}

export function lessonLang(): LessonLang {
  return activeLang;
}

function activePack(): LangPack | undefined {
  return activeLang === 'en' ? undefined : packs[activeLang];
}

// Fraza iz koda na jeziku otvorene lekcije.
export function tr(text: string): string {
  return activeDict[text] ?? text;
}

function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

// Isto kao tr, za tekst sa promenljivim delovima ({san}, {answer}...).
export function trf(text: string, vars: Record<string, string | number>): string {
  return fill(tr(text), vars);
}

// Natpis na stranici sa spiskom lekcija; jezik dolazi iz kolacica na serveru.
export function trList(
  lang: LessonLang,
  text: string,
  vars: Record<string, string | number> = {}
): string {
  return fill((lang !== 'en' && LIST[lang][text]) || text, vars);
}

// Objasnjenje nelegalnog poteza na jeziku otvorene lekcije; null za engleski.
export function illegalMoveText(
  reason: IllegalMoveReason,
  pieceType: string,
  to: string,
  hasLegalTargets: boolean
): string | null {
  return activePack()?.illegalMove(reason, pieceType, to, hasLegalTargets) ?? null;
}

const LANG_NAMES: Record<LessonLang, string> = {
  en: 'English',
  pt: 'Brazilian Portuguese',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
};

// Jezik koji je korisnik izabrao (web/app ?lang= -> kolacic); null ako nista nije podeseno.
function chosenLang(): LessonLang | null {
  if (typeof document === 'undefined') return null;
  const raw = /(?:^|;\s*)lang=(\w+)/.exec(document.cookie)?.[1];
  return raw && parseLang(raw) === raw ? (raw as LessonLang) : null;
}

// Uputstvo AI treneru na kom jeziku odgovara: jezik pitanja, kao u promptu agenta. Jezik app-a (kolacic) je samo rezerva
// kad se iz pitanja ne vidi jezik; hasQuestion=false je objasnjenje predlozenog poteza, bez pitanja.
export function coachLanguageLine(hasQuestion = true): string {
  const fallback = LANG_NAMES[chosenLang() ?? 'en'];
  const rule = hasQuestion
    ? `LANGUAGE: reply in the language the QUESTION above is written in, even if earlier messages, the lesson text or the app are in another language. Only if the question has no clear language (just a move, a square, a symbol, "ok"), use the language of the user's previous question, and if there is none, ${fallback}.`
    : `LANGUAGE: there is no question in this message. Reply in the language of the user's most recent question in this conversation. If the user hasn't asked anything yet, reply in ${fallback}.`;
  // nazivi dugmadi i saha na jeziku otvorene lekcije (dugmad prevodi tr samo kad lekcija ima prevod)
  const ui = activePack()?.coachLine;
  return ui ? `${rule}\n${ui}` : rule;
}
