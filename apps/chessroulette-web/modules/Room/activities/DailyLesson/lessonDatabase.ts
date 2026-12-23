import { ChessColor, ChessFEN } from '@xmatter/util-kit';
// Day 28 "My First Opening with White - London" - potezi (UCI) se citaju
// odavde (LearnAi-jeva baza otvaranja, jedini izvor istine za "London
// System" liniju), NE prekucavaju se rucno - vidi DAY_28_FIRST_OPENING ispod.
// Prozni opisi po potezu su ipak NASI, ne kopirani iz te baze - njeni
// komentari idu uz NJEN moves-indeks koji ne mapira 1:1 na nas
// moveExplanations mehanizam (koji okida samo posle KORISNIKOVOG - belog -
// poteza, posle automatskog crnog odgovora), pa su prepisani/verifikovani
// rucno da tacno opisuju poziciju u tom trenutku.
import { OPENING_DATABASE } from '../LearnAi/openingDatabase';

/**
 * 'teach' - korisnik igra vise uzastopnih poteza svojom bojom (bez protivnika).
 * 'puzzle' - klasican puzzle, solution ide naizmenicno korisnik/protivnik.
 * 'quiz' - nije potez na tabli uopste - pitanje sa ponudjenim odgovorima
 * (quizOptions/quizCorrectIndex/quizExplanation), korisnik bira dugme umesto
 * da pomeri figuru. Bez `quizOptions` postaje cista "watch & learn"
 * demonstracija (vidi beginStep) - nema pitanje, samo prikaz + objasnjenje.
 * `fen`/`orientation`/`solution` i dalje postoje (solution je uvek jednoclan
 * placeholder niz, npr. ['quiz']) da bi se ponovo iskoristio isti
 * progress/isStepComplete mehanizam kao za sve druge korake.
 * 'markSquares' - korisnik OBELEZAVA polja na tabli (desni klik na desktopu,
 * tap-and-hold na mobilnom - NE prevlacenje figure), ne pomera nista.
 * `solution` ovde sadrzi OCEKIVANA polja (npr. ['d4','d5','e4','e5']) -
 * tacno kad se obelezeni skup polja poklapa sa njim. Pri prvom netacnom
 * pokusaju korisnik bira "Try Again" (ocisti izbor, pokusaj ponovo) ili
 * "Hint" (otkrije tacna polja + objasnjenje, zavrsava korak).
 */
export type LessonStepKind =
  | 'teach'
  | 'puzzle'
  | 'quiz'
  | 'markSquares'
  | 'freePlay';

/** Protivnicki odgovor koji nije skriptovan - engine bira bilo koji legalan potez. */
export const ANY_LEGAL_REPLY = '*';

/**
 * Korisnikov potez koji nije skriptovan na JEDNO ocekivano polje - bilo koji
 * legalan potez koji daje SAH se prihvata (npr. Day 26 "Perpetual Check" -
 * "koji god sah da se da u redu je"). Koristi se u `solution` na KORISNIKOVIM
 * indeksima (par sa ANY_LEGAL_REPLY na protivnikovim), umesto fiksnog UCI-ja.
 * Vidi LessonStep.requireLegalCheck.
 */
export const ANY_LEGAL_CHECK = '+';

/**
 * Korisnikov potez kralja (npr. 'K>c7'): prihvata se BILO KOJI legalan korak
 * kralja koji ga priblizava polju posle '>', osim poteza koji daje pat.
 * Hint pokazuje jedan takav potez. Day 20 Phase 2.
 */
export const KING_APPROACH = 'K>';

/** Koliko puta korisnik moze da trazi hint po koraku, pre nego sto se dugme ugasi. */
export const MAX_HINTS_PER_STEP = 2;

/** Oznake na mini-tabli popupa: obojena polja (opciono natpis) i strelice. */
export type DiagramMarks = {
  squares?: { square: string; color: string; label?: string }[];
  arrows?: { from: string; to: string; color: string }[];
};

export type LessonStep = {
  id: string;
  kind: LessonStepKind;
  fen: ChessFEN;
  /** Boja kojom korisnik igra (i orijentacija table). */
  orientation: ChessColor;
  /**
   * UCI potezi.
   * teach: svi potezi su korisnikovi.
   * puzzle: naizmenicno korisnik/protivnik (protivnikov moze biti ANY_LEGAL_REPLY).
   * freePlay: NIJE skriptovano - ignorise se (ostaje []). Svaki legalan
   * potez se prihvata, protivnik je Pawny (Stockfish bot), kraj koraka je
   * bilo koji sahovski zavrsni ishod (mat/pat/remi), ne solution.length.
   * Obicno pocinje korisnikov potez (indeks 0), ali ako prvi potez pripada
   * boji koja NIJE `orientation`, engine ga sam odigra cim se korak ucita -
   * npr. "crni je vec odigrao, sad je belo na potezu".
   */
  solution: string[];
  /**
   * Samo kind:'freePlay' - pool poruka koje "protivnik" (Pawny) salje u chat
   * balonce na svakih 5 poteza (oba igraca zajedno), nasumicno, bez
   * ponavljanja iste u istoj partiji. Kad se pool istroši, vise nema poruka
   * do kraja partije (ne resetuje se, ne kruzi ispocetka).
   */
  freePlayMessages?: string[];
  /**
   * Samo kind:'freePlay' - pool kratkih motivacionih recenica koje TRENER
   * (Outposty, ne Pawny) salje posle KORISNIKOVOG poteza (ne Pawny-jevog).
   * Ucestalost opada kroz partiju: prvih 5 korisnikovih poteza - svaki put;
   * sledecih (do 15.) - na svaki 3.; posle 15. - na svaki 5. Nasumicno, bez
   * ponavljanja iste u istoj partiji (isto pravilo kao freePlayMessages).
   */
  motivationMessages?: string[];
  /**
   * Samo kind:'freePlay' - koliko cesto Pawny (PawnyEngine.tsx) igra cisto
   * NASUMICAN legalan potez umesto Stockfish-ovog predloga (0..1, podrazumevano
   * 0.8 - vecinom nasumican, "deca ovo pobede"). Nize = Pawny malo jaci (npr.
   * Day 18 "Game 2" - "malo ostriji" protivnik nego Day 14). NIJE verifikovana
   * tacna rtg kalibracija (nema formule rtg<->ovaj broj) - samo relativno
   * podesavanje "jace/slabije" od Day 14 podrazumevanog.
   */
  pawnyRandomMoveChance?: number;
  /**
   * Samo kind:'freePlay' - protivnik (crni) igra PUNU snagu Stockfish-a
   * (nema Skill Level ogranicenja, nema nasumicnog poteza) umesto Pawny-jevog
   * namerno slabog engine-a (npr. Day 20 "Deliver Mate" - crni kralj se
   * brani najboljom odbranom, ovo JESTE poenta vezbe). Koristi
   * MateDefenseEngine.tsx umesto PawnyEngine.tsx za render.
   */
  strongOpponent?: boolean;
  /**
   * Samo kind:'freePlay' - Hint dugme NIJE iskljuceno (standardno ponasanje
   * za freePlay, nema skriptovano resenje da se otkrije) - umesto toga,
   * svaki klik trazi od Stockfish-a predlog SLEDECEG poteza za trenutnu
   * poziciju, pa od AI modela (uzivo, ne unapred pripremljen tekst) kratko
   * objasnjenje TOG KONKRETNOG poteza, u Outpost tonu. Nije ograniceno
   * MAX_HINTS_PER_STEP brojacem (dostupno u svakom trenutku). Npr. Day 20
   * "Deliver Mate" Phase 2 - slobodno matiranje, hint mora da bude uzivo jer
   * nema fiksnog "sledeceg poteza" da se unapred napise.
   */
  liveHint?: boolean;
  /**
   * Samo uz `liveHint` - umesto sirovog Stockfish "najboljeg" poteza, Hint
   * predlaze potez po FIKSNOJ pedagoskoj tehnici (checkmateTechnique.ts),
   * cak i kad bi engine nasao brzi mat drugim putem. 'queenBoxMethod' (Day 20
   * "Deliver Mate" Phase 2 - jedina trenutno postojeca tehnika): dama SAMA
   * suzava prostor kralja do jednog reda/kolone, TEK onda sopstveni kralj
   * prilazi u pomoc, pa "kiss of death" mat. Bez ovog polja (samo `liveHint`),
   * pada nazad na sirov engine predlog (requestBestMoveUci).
   */
  /** 'engine': Stockfish predlog + opste objasnjenje (bez tehnike). */
  hintTechnique?: 'queenBoxMethod' | 'kpkOpposition' | 'engine';
  /**
   * Samo kind:'freePlay' (Lessons 2 Day 8) - korak je gotov cim korisnik
   * promovise pesaka u damu koju crni ne moze odmah da uzme. Bilo koji kraj
   * partije pre toga (remi, pat, pojeden pesak) vraca pocetnu poziciju uz
   * `freePlayFailText`. Draw/Resign su sakriveni, Take Back ostaje.
   */
  /** Posle resenog primera tabla se ne zatamnjuje (pokazni primeri). */
  keepBoardLit?: boolean;
  /** Kviz bez sopstvene table: ostaje pozicija prethodnog koraka (fen je samo rezerva). */
  keepBoard?: boolean;
  /** Kviz nevezan za tablu: tabla ostaje vidljiva, ali zatamnjena. */
  dimBoard?: boolean;
  freePlayGoal?: 'promote' | 'survive';
  /** freePlayGoal 'survive': koliko korisnikovih poteza treba izdrzati (podrazumevano 10); remi pre toga je takodje uspeh. */
  freePlaySurviveMoves?: number;
  /** freePlay: ocekivani prvi potez; jedna poruka na prvi potez (tacan, poseban ili bilo koji drugi). */
  freePlayFirstMove?: {
    uci: string;
    rightText: string;
    missText: string;
    otherTexts?: Record<string, string>;
  };
  /** freePlay: korisnikov kralj mora da ostane na ovim poljima; potez van zone se vraca (osim ako drugog nema). */
  freePlayKeepZone?: { squares: string[]; wrongText: string };
  freePlayFailText?: string;
  /**
   * Samo kind:'freePlay' (Lessons 2 Day 27) - Stockfish oceni poziciju posle
   * SVAKOG korisnikovog poteza; ako korisnik vise ne dobija (manje od minCp,
   * podrazumevano 250), potez se vraca uz poruku. firstMoveTexts: posebna
   * poruka po UCI za prvi potez. Ako engine ne odgovori, potez se prihvata.
   */
  freePlayKeepWinning?: {
    wrongText: string;
    firstMoveTexts?: Record<string, string>;
    minCp?: number;
  };
  /** freePlay: potez posle kog protivnik dobija (Stockfish) se vraca, uz poruku. */
  freePlayKeepDraw?: { wrongText: string; maxCp?: number };
  /** freePlay vezba: bez dugmadi za remi, predaju i vracanje poteza. */
  hideFreePlayControls?: boolean;
  /** Puzzle: poslednji potez je tacan ako daje mat (grane posle ANY_LEGAL_REPLY sa razlicitim matom). */
  matingFinal?: boolean;
  /** freePlay K+P vs K: protivnik gura pesaka do kraja (pat), umesto Stockfish vrtenja. */
  opponentPushesPawn?: boolean;
  /** freePlay: poruka kad korisnikov kralj odigra waiting move (stane na liniju pesaka, ispred njega). */
  waitingMoveCoachTexts?: string[];
  /** Samo kind:'freePlay' - poruka kad korisnikov potez kraljem uzme direktnu opoziciju. */
  oppositionCoachTexts?: string[];
  /**
   * Samo kind:'freePlay' - korak se NE zavrsava na bilo kakav kraj partije
   * (chess.isGameOver), nego SAMO na stvaran sah-mat. Pat (ili bilo koji
   * drugi zavrsetak bez mata) umesto toga VRACA poslednji (korisnikov) potez
   * (takeback) i salje `stalemateText`, korak ostaje otvoren za ponovni
   * pokusaj. Npr. Day 20 "Deliver Mate" - cilj vezbe je bas mat, ne bilo koji
   * kraj partije (klasicna pocetnicka greska je pat pri matiranju damom).
   */
  requireCheckmate?: boolean;
  /** Poruka na pat - uz `requireCheckmate`, ili za KING_APPROACH potez koji daje pat. */
  stalemateText?: string;
  /** KING_APPROACH korak: poruka kad kralj ne ide ka cilju. */
  kingApproachWrongText?: string;
  /**
   * Samo kind:'freePlay' - pool kratkih saveta o TEHNICI (ne o toku partije
   * kao freePlayMessages/motivationMessages) koji se prikazuje POSLE SVAKOG
   * korisnikovog poteza, bez izuzetka (nema opadajuce ucestalosti kao
   * motivationMessages). Nasumicno, bez ponavljanja iste dva puta zaredom,
   * ali se pool RECIKLIRA kad se potrosi (partija moze trajati duze od broja
   * saveta u pool-u) - za razliku od freePlayMessages/motivationMessages koji
   * samo cute kad se potrose. Npr. Day 20 "Deliver Mate" Phase 2.
   */
  techniqueTips?: string[];
  /** Naslov iznad table. */
  prompt: string;
  /** Poruka trenera kad korak pocne. */
  introText: string;
  /** Poruka trenera posle svakog tacnog poteza koji nije poslednji. */
  successText?: string;
  /**
   * Ako je true, `successText` se salje TACNO kako je napisan, bez mesanja
   * sa generickim frazama ("Keep it up!" i sl.) - koristi kad poruka nosi
   * bitnu uputu za sledeci potez (npr. "sad zagrizi sa druge strane"), ne
   * samo dekorativnu pohvalu. Default (false/nedefinisano) zadrzava postojece
   * ponasanje - nasumicna varijacija radi generickih pohvala.
   */
  successTextAlways?: boolean;
  /**
   * Samo za multi-move puzzle korake (npr. Day 17 "Two Rooks Checkmate" -
   * jedan korak, 5 belih poteza, svaki sa SOPSTVENIM objasnjenjem umesto
   * ponovljenog `successText`). Kljuc je indeks KORISNIKOVOG poteza u
   * `solution` (0, 2, 4... za naizmenicne puzzle korake - protivnikovi
   * potezi su neparni indeksi), vrednost tekst koji se salje UMESTO
   * `successText` na tom mestu, uvek tacno kako je napisan (bez variranja).
   * Ne vazi za POSLEDNJI potez koraka - taj i dalje koristi `doneText`.
   * Generican mehanizam, nije Day17-specifican.
   */
  moveExplanations?: Record<number, string>;
  /**
   * Isto kao `moveExplanations`, ali board highlight (isti arrows/squares
   * oblik kao `quizBoardHighlight`) umesto teksta - primenjuje se ZAJEDNO sa
   * odgovarajucim `moveExplanations[indeks]`, po istom indeksu.
   */
  /** Po indeksu korisnikovog poteza: hint tekst, poruka na pogresan potez i highlight uz oba (Lessons 2 Day 7). */
  moveGuides?: Record<
    number,
    {
      hintText?: string;
      wrongText?: string;
      /** Kao LessonStep.missTexts, samo za ovaj potez. */
      missTexts?: string[];
      /** Prvi hint oznacava ovo polje umesto figure koja igra (Lessons 2 Day 17). */
      hintSquare?: string;
      /** Poruka posle protivnikovog odgovora na ovaj potez, iza moveExplanations. */
      replyText?: string;
      /** Oznake posle protivnikovog odgovora (npr. face-off), do sledeceg poteza (Day 30). */
      replyHighlight?: {
        arrows?: { from: string; to: string; color: string }[];
        squares?: {
          square: string;
          color: string;
          fill?: boolean;
          label?: string;
        }[];
      };
      highlight?: {
        arrows?: { from: string; to: string; color: string }[];
        squares?: {
          square: string;
          color: string;
          fill?: boolean;
          label?: string;
        }[];
      };
    }
  >;
  /** moveHighlights ostaju i posle protivnikovog odgovora, do sledeceg poteza (Day 20). */
  keepMoveHighlights?: boolean;
  /** Koliko dugo moveHighlight stoji pre protivnikovog odgovora (podrazumevano 900ms, Lessons 2 Day 29). */
  moveHighlightHoldMs?: number;
  moveHighlights?: Record<
    number,
    {
      arrows?: { from: string; to: string; color: string }[];
      squares?: {
        square: string;
        color: string;
        fill?: boolean;
        label?: string;
      }[];
    }
  >;
  /** Poruka trenera kad je korak zavrsen. */
  doneText: string;
  /**
   * Alternativna "gotovo" poruka ako je POSLEDNJI potez koraka bila promocija
   * u NEDAMU (top/lovac/skakac) - i dalje ispravno zavrsava korak, samo drugi
   * ton poruke (blago upozorenje umesto pune pohvale). Generican mehanizam za
   * bilo koji korak sa promocijom, ne samo Pawn lekciju.
   */
  nonQueenPromotionText?: string;
  /**
   * Suprotno od `nonQueenPromotionText` - kad je true, promocija u BILO ŠTA
   * osim dame se tretira kao POGREŠAN potez (standardan takeback + hintText),
   * ne kao "tačno, samo drugi ton" (npr. Day 19 "Pawn Promotion" trke - u
   * trci je top/lovac/skakac stvarno pogrešan izbor, ne alternativa). Default
   * (false/nedefinisano) zadržava postojeće ponašanje - bilo koja promocija
   * je tačna. Generičan mehanizam, ne Day19-specifičan.
   */
  requireExactPromotion?: boolean;
  /** Poruka trenera na pogresan potez. */
  hintText: string;
  /**
   * Ako je true, `hintText` se salje TACNO kako je napisan na SVAKI pogresan
   * potez, bez mesanja sa generickim variranim frazama (vidi
   * pickVariedWrongMoveMessage) - koristi kad lekcija namerno trazi IDENTICAN
   * flow na svaki promasaj, bez eskalacije (npr. Day 17 "Two Rooks" - isti
   * fiksan tekst svaki put). Default (false/nedefinisano) zadrzava postojece
   * ponasanje - nasumicna varijacija. Isti princip kao `successTextAlways`.
   */
  hintTextAlways?: boolean;
  /** Poruka po broju promasaja (poslednja se ponavlja); od drugog promasaja i strelica do resenja (Lessons 2 Day 15). */
  missTexts?: string[];
  /** Umesto doneText kad je korak resen posle promasaja ili hinta. */
  doneTextAfterMiss?: string;
  /** Nastavlja partiju prethodnog koraka: bez novog FEN importa, notacija cuva sve poteze. */
  continuesGame?: boolean;
  /** Fiksna poruka kad je pogresan potez uzimanje (npr. pogresan pesak u "skupi pesake"). */
  wrongCaptureText?: string;
  /** Nelegalan potez se ne racuna kao greska - samo ova poruka u chatu (Day 28/29). */
  illegalMoveText?: string;
  /** Pun celebration overlay sa konfetima na kraju koraka. */
  celebrate?: boolean;
  /**
   * 'teach' korak u kom su vise od jedne mete istovremeno na dohvat iste
   * figure sa trenutne pozicije (npr. kralj koji moze da uzme bilo koji od 2
   * susedna pesaka prvo) - korisnik moze da pokupi mete SVOJIM redosledom,
   * dokle god je svaki potez pojedinacno legalan sa trenutne pozicije.
   * Legalnost (ukljucujuci "ovo polje je jos branjeno" slucajeve) proverava
   * chess.js uzivo, ne rucno nabrojan redosled u `solution`.
   */
  unorderedTargets?: boolean;
  /**
   * Opcioni popup PRE ovog koraka (npr. "vreme je da naucimo rokadu") - jedan
   * generican mehanizam za bilo koju lekciju koja treba da uvede novu pod-temu
   * usred lekcije, ne samo King/rokada. Kad postoji, korak ceka klik na dugme
   * pre nego sto se prikaze tabla/posalje introText.
   */
  preStepIntro?: {
    title: string;
    text: string;
    bullets?: string[];
    buttonText?: string;
    /** Opciona mini-animacija iznad teksta - trenutno samo rokada, generisi po smeru. */
    diagram?: 'castle-kingside' | 'castle-queenside';
    /** Staticna mini-tabla iz FEN-a, sa opciono obojenim redom (Lessons 2 Day 8). */
    diagramFen?: string;
    diagramHighlightRank?: number;
    diagramMarks?: DiagramMarks;
  };
  /**
   * Skakac koji preskace figuru - poljace "izmedju" from/to (racunato
   * geometrijski, ne stvarno postoji na tabli za druge figure) kratko
   * zasvetli zlatno ako je zauzeto, posle tacnog poteza. Generican mehanizam
   * (LessonStep.jumpGlow), ne hardkodovan za Knight lekciju.
   */
  jumpGlow?: boolean;
  /**
   * Alternativni tacni potezi za odredjeni indeks u `solution` (npr. "sa
   * pocetne pozicije prihvatamo i jedno i dva polja - e2e3 ILI e2e4"). Kljuc
   * je indeks u `solution` nizu, vrednost niz dodatnih UCI poteza koji se
   * TAKODJE prihvataju na tom mestu, pored `solution[index]` samog. Generican
   * mehanizam, nije Pawn-specific - bilo koji korak moze da ga koristi kad
   * vise razlicitih poteza validno zavrsava taj deo zadatka.
   */
  altMoves?: Record<number, string[]>;
  /** Drugi tacan prvi potez sa sopstvenom linijom i tekstovima (zamenjuju osnovne kad se odigra). */
  /** firstMove: korisnikov drugi tacan prvi potez; afterReply: protivnikov odgovor (UCI) koji bira ovu granu. */
  altLines?: ({ firstMove?: string; afterReply?: string } & Partial<
    Pick<
      LessonStep,
      | 'solution'
      | 'altMoves'
      | 'moveExplanations'
      | 'moveGuides'
      | 'moveBackdrops'
      | 'doneText'
    >
  >)[];
  /**
   * Samo kind:'puzzle' (npr. Day 26 "Perpetual Check") - korisnikovi indeksi
   * u `solution` su ANY_LEGAL_CHECK (ne fiksan UCI): potez je tacan SAMO ako
   * (1) daje sah I (2) je "bezbedan" - PROVERENO (isSafeCheckMove u
   * lessonEngine.ts, pravi minimax, ne samo "da li je sah") da i dalje vodi
   * ka remiju bez obzira koje legalno bekstvo kralj kasnije odabere. Legalan
   * sah koji NIJE bezbedan (npr. gura damu na polje odakle kralj moze da
   * pobegne u poziciju bez daljeg saha, ili gde dama postaje hvatljiva) NIJE
   * tacan ovde - korisnicin eksplicitan zahtev, "ne sahiramo na najgluplja
   * moguca polja". Vidi `unsafeCheckText` za poruku u tom slucaju.
   * Protivnikovi indeksi ostaju ANY_LEGAL_REPLY (engine bira bilo koji
   * legalan potez - obicno jedini legalan je da kralj pobegne, pozicija je
   * tako postavljena). Hint ovde ide kroz ISTI standardni dvostepeni sistem
   * kao svuda drugde (1. klik oznaci damu, 2./poslednji klik doda strelicu)
   * - "figura" (dama) se trazi na trenutnoj tabli na 1. klik (jeftino), ali
   * STVARAN potez na 2. klik mora biti UZIVO izracunat (findSafeCheckMove,
   * lokalan minimax, ne Stockfish) jer se tacna "bezbedna" sledeca sah-polja
   * menjaju zavisno od toga gde je kralj STVARNO pobegao. Generican
   * mehanizam, ne Day26-specifican.
   */
  requireLegalCheck?: boolean;
  /**
   * Samo uz `requireLegalCheck` - poruka kad je korisnikov potez TEHNICKI
   * sah (legalan, daje sah), ali NIJE deo bezbedne strategije (vidi gore) -
   * razlicita od standardnog `hintText` (koji je za poteze koji uopste NISU
   * sah). Crveni X se prikazuje u oba slucaja (isti standardni pogresan-potez
   * vizuelni jezik), samo je poruka druga.
   */
  unsafeCheckText?: string;
  /**
   * Potez koji NIJE step.solution[indeks] (ne prolazi korak dalje), ali je
   * PREPOZNAT kao svoja sopstvena kategorija vredna POSEBNE poruke, razlicite
   * od generickog `hintText` - npr. Day 21 "Opposition": kad se trazi
   * paralelna opozicija a korisnik odigra dijagonalnu (JESTE opozicija, samo
   * pogresna vrsta), ili potez koji ne spada u ono sto lekcija uci ali je
   * (provereno) objektivno i dalje dobijajuci (ne zelimo da mu kazemo da je
   * partija izgubljena kad nije). Kljuc je indeks u `solution` nizu (isto kao
   * `altMoves`), vrednost niz prepoznatih poteza + njihova poruka. Potez se
   * NE primenjuje (isto ponasanje kao standardan pogresan potez - crveni X,
   * zvuk, hint tacke za pravu figuru - samo je poruka druga, salje se TACNO
   * kako je napisana, bez variranja). Generican mehanizam, nije Day21-specifican.
   */
  otherTypeMoves?: Record<
    number,
    {
      uci: string;
      message: string;
      /** Znak na tabli uz ovaj potez, npr. '?' (Lessons 2 Day 28). */
      glyph?: string;
      /** Dobar potez, samo nije trazeni: poruka bez X, zvuka i brojanja greske. */
      noPenalty?: boolean;
    }[]
  >;
  /** Po indeksu korisnikovog poteza: znak na tabli posle tacnog poteza, npr. '!' (Lessons 2 Day 28). */
  moveGlyphs?: Record<number, string>;
  /** Kviz odgovori (samo kind:'quiz') - obicno 4 teksta (Yes/No kviz moze imati 2), prikazuju se kao dugmad. */
  quizOptions?: string[];
  /** Indeks tacnog odgovora u quizOptions (0-3), samo kind:'quiz'. Ignorise se kad je zadato `quizMultiSelect`. */
  quizCorrectIndex?: number;
  /**
   * Samo kind:'quiz' (Day 31 "Graduation Test 2" Q2/Q3) - umesto jednog
   * tacnog odgovora, korisnik BIRA TACNO `quizCorrectIndices.length` opcija
   * (dugmad se TOGGLE-uju, ne zakljucavaju na prvi klik) - cim je taj broj
   * izabran, automatski se ocenjuje: TACNO samo ako izabrani skup TACNO
   * odgovara `quizCorrectIndices` (sve-ili-nista, nema delimicnih poena).
   * Jedan pokusaj, bez retry-ja (isto kao standardan kviz). Generican
   * mehanizam.
   */
  quizMultiSelect?: boolean;
  /** Samo uz `quizMultiSelect` - indeksi SVIH tacnih opcija (npr. [0,1] za "biraju se 2"). */
  quizCorrectIndices?: number[];
  /**
   * Samo kind:'quiz' (Day 31 Q14) - netacan odgovor NE zavrsava korak (kao
   * `quizRetryOnWrong`), ALI umesto binarnog ishoda, svaki netacan pokusaj
   * oduzima poene (isti princip kao `anyLegalMoveStreak`/`exactMoveUci` -
   * vidi scoreDeduction, floor 0.25) i automatski prikazuje "crosshair"
   * strelice (fajl + red do tacnog polja, citano iz zavrsetka tacne
   * quizOptions opcije, npr. 'g5') da korisnik vidi KAKO se koordinata cita.
   * Samo za lekcije sa `Lesson.graduationTest`. Generican mehanizam.
   */
  quizScoredRetry?: boolean;
  /**
   * Kratko objasnjenje/prica koje se salje kao trenerova poruka ODMAH posle
   * izbora odgovora - kviz je "jedan pokusaj", ne trazi ponovni pokusaj kao
   * potezi na tabli. Koristi se za TACAN odgovor (i za oba ishoda ako
   * `quizExplanationWrong` nije zadato). Samo kind:'quiz'.
   */
  quizExplanation?: string;
  /**
   * Alternativno objasnjenje za NETACAN odgovor, ako treba drugaciji ton od
   * tacnog (npr. "Close! Actually..." umesto "Correct!..."). Ako nije
   * zadato, pada nazad na `quizExplanation` za oba ishoda.
   */
  quizExplanationWrong?: string;
  /**
   * Umesto FIKSNOG `quizExplanation` na TACAN odgovor, bira NASUMICAN tekst
   * iz ovog fonda (isti princip kao pickVariedMessage - ne ponavlja
   * poslednji poslati) - npr. Day 23 "Bridge" kviz: "That's it."/"Right."/
   * "That's the one.", generican fond za svih 10 pitanja, ne fiksna poruka
   * po pitanju. Ako je zadato, ima prednost nad `quizExplanation`.
   */
  quizCorrectFeedbackPool?: string[];
  /**
   * Umesto autorovanog `quizExplanationWrong`, automatski generise "Not
   * quite. The right answer: {tacan odgovor}." gde je {tacan odgovor} TEKST
   * iz `quizOptions[quizCorrectIndex]` - npr. Day 23 "Bridge" kviz, gde je
   * ovo ISTA generička poruka za svih 10 pitanja, bez potrebe da se tacan
   * odgovor rucno prepisuje u svaku. Ignorise `quizExplanationWrong` kad je
   * zadato oba (ovo ima prednost).
   */
  quizShowCorrectAnswerOnWrong?: boolean;
  /**
   * Netacan odgovor NE zavrsava korak (Day 15 Position 6 "Yes/No" trik) -
   * posalje se `quizExplanationWrong` kao kratak nagovestaj, pa se dugmad
   * ponovo otkljucaju da korisnik proba opet. Korak se zavrsava tek na TACAN
   * odgovor. Bez ovoga (default), netacan odgovor zavrsava korak kao obicno.
   */
  quizRetryOnWrong?: boolean;
  /**
   * UCI potez koji se automatski odigra na tabli posle TACNOG odgovora (pre
   * `quizExplanation` poruke) - npr. Day 15 Position 6: "Yes" je tacno, pa
   * tabla sama odigra rokadu da pokaze da je stvarno legalna. Dispatchuje se
   * kao obican potez (ChessFENBoard sam prepoznaje kralj-dva-polja kao
   * rokadu i pomeri i top).
   */
  quizAutoPlayMove?: string;
  /** Linija poteza (obe boje) koja se odigra posle odgovora, uz opcioni komentar po potezu (Lessons 2 Day 8). */
  quizDemoLine?: {
    uci: string;
    text?: string;
    /** Highlight posle ovog poteza, ostaje do kraja linije. */
    highlight?: {
      arrows?: { from: string; to: string; color: string }[];
      squares?: {
        square: string;
        color: string;
        fill?: boolean;
        label?: string;
      }[];
    };
    /** Konfete i zvuk posle ovog poteza (npr. nova dama). */
    celebrate?: boolean;
    /** Od ovog poteza tabla izlazi napred, ostatak ekrana se zamuti (Lessons 2 Day 13). */
    focus?: boolean;
  }[];
  /** Highlight na kraju quizDemoLine (npr. strelica pesak -> polje promocije). */
  quizDemoEndHighlight?: {
    arrows?: { from: string; to: string; color: string }[];
    squares?: { square: string; color: string; fill?: boolean }[];
  };
  /** Protivnikov odgovor koji se odigra posle quizAutoPlayMove (Lessons 2 Day 5 demo). */
  quizAutoPlayReply?: string;
  /** Kviz se moze odgovoriti i potezom na tabli: indeks = quizOptions indeks, vrednost = UCI potezi te opcije. */
  quizMoveOptions?: string[][];
  /** Uz quizMoveOptions: svaki drugi legalan potez na tabli je pogresan odgovor (Lessons 2 Day 32). */
  quizMoveOtherWrong?: boolean;
  /** Uz quizMoveOptions: pogresan potez na tabli dobija crveni X i zvuk, ne broji se kao greska (Lessons 2 Day 15). */
  quizMoveWrongX?: boolean;
  /** Strelica figure koja je odigrala nestaje odmah, ne tek sa odgovorom crnog (Lessons 2 Day 15). */
  quizClearArrowsOnMove?: boolean;
  /** Posle odgovora oboji centralna polja koja tacan potez zauzima/napada (Lessons 2 Day 4). */
  quizCenterControl?: boolean;
  /**
   * Posle tacnog poteza, animirano (kvadrat po kvadrat) otkrij celu liniju
   * (red/kolona/dijagonala) izmedju `move.from` i `move.to`, koristeci isti
   * vizuelni "hint" mehanizam (tackice na poljima) kao svuda drugde u lekciji
   * - ne izmisljena nova komponenta. Generican, ne History-specific.
   */
  revealPath?: boolean;
  /**
   * Zatamni tablu dok je ovaj kviz korak aktivan (samo kind:'quiz'). Default
   * false - tabla ostaje vidljiva. Postavi na true kad je sadrzaj table
   * nebitan za pitanje (npr. History kviz) i zelimo fokus na chat; ostavi
   * false/izostavljeno kad odgovor zavisi od necega sto se vidi na tabli
   * (npr. Piece Values - korisnik cita figuru/poziciju sa table).
   */
  quizDimBoard?: boolean;
  /**
   * Umesto poredjenja odigranog poteza sa fiksnim "tacnim kvadratom"
   * (solution[progress]), potez se proglasava tacnim ako REZULTUJUCA
   * pozicija posle odigranog poteza zadovoljava ovaj uslov (chess.js
   * isCheckmate()/isStalemate() na poziciji POSLE poteza). Prihvata svaki
   * legalan potez koji dovede do trazenog ishoda, ne samo jedan unapred
   * zamisljen - generican mehanizam za "nadji mat/pat u jednom", ne
   * Day9-specifican. Samo kind:'puzzle', solution i dalje ostaje jednoclan
   * placeholder (npr. ['goal']) da progress/isStepComplete rade nepromenjeno.
   */
  /**
   * 'denyCastleKingside'/'denyCastleQueenside' (Day 15 "Stop the Castle!") -
   * potez se stvarno odigra kroz chess.js i proverava se da li PROTIVNIKOVA
   * rokada na tu stranu postaje nelegalna u rezultujucoj poziciji (bilo koji
   * potez koji to postigne je tacan, ne samo jedan unapred zamisljen).
   */
  goalCondition?:
    | 'checkmate'
    | 'stalemate'
    | 'denyCastleKingside'
    | 'denyCastleQueenside';
  /**
   * Samo kind:'quiz' SA quizOptions i extraHintText - Hint dugme normalno
   * salje extraHintText SAMO JEDNOM po koraku (dalji klikovi ne radi nista,
   * npr. Day 9 Checkmate/Stalemate - hint tu otkriva resenje, nema smisla
   * dvaput). Kad je ovo true, isti generican extraHintText se salje na SVAKI
   * klik, bez ogranicenja (npr. Day 22 "Material" - hint je samo podsetnik na
   * vrednosti figura, ne otkriva odgovor, logicno da radi uvek). Generican
   * mehanizam, ne Day22-specifican.
   */
  unlimitedQuizHint?: boolean;
  /**
   * Hint poruka - za kind:'quiz' korake (nema figure/poteza na tabli uopste)
   * ovo je CELOKUPAN hint, jedan klik, cisto tekstualan. Za kind:'puzzle'
   * korake ovo je tekst koji prati standardni dvostepeni hint (1. hint oznaci
   * figuru, 2. hint doda strelicu) umesto generickog variranog teksta - radi
   * i sa `goalCondition`/`hintMove` i sa obicnim fiksnim `solution` nizom
   * (Day 16 "Secret hint" po puzzli). Generican, ne Day9-specifican.
   */
  extraHintText?: string;
  /**
   * Samo za kind:'puzzle' korake sa `goalCondition`: UCI potez koji Hint
   * dugme crta (1. klik oznaci pocetno polje, 2./poslednji klik doda i
   * strelicu do mete) - isti dvostepeni sistem kao kod ostalih koraka, da
   * korisnik uvek zna sta Hint radi. NIJE jedino prihvatljivo resenje - sama
   * validacija poteza (onMove) i dalje proverava `goalCondition` na
   * rezultujucoj poziciji i prihvata bilo koji potez koji ga zadovoljava;
   * ovo je samo JEDAN tacan potez, za prikaz.
   */
  hintMove?: string;
  /**
   * Samo uz `hintMove` - Hint dugme NIKAD (ni na poslednjem kliku) ne crta
   * strelicu do `hintMove`, ostaje cisto tekstualan trag (Day 15 Part 2 -
   * "Hint ne otkriva direktno resenje"). Umesto toga, strelica/polja se
   * automatski pokazu na PRVI POGRESAN POTEZ - vidi `wrongMoveHighlight`.
   */
  hintNeverRevealsArrow?: boolean;
  /**
   * Scenski board highlight koji se automatski prikazuje na PRVI pogresan
   * potez (kind:'puzzle' sa `goalCondition`) - za korake gde Hint namerno NE
   * otkriva resenje (vidi `hintNeverRevealsArrow`), ali gresan pokusaj ipak
   * zasluzuje vizuelno objasnjenje. Isti arrows/squares oblik kao
   * `quizBoardHighlight`, potpuno nezavisan mehanizam.
   */
  wrongMoveHighlight?: {
    arrows?: { from: string; to: string; color: string }[];
    squares?: { square: string; color: string }[];
  };
  /**
   * Scenski board highlight. Za kind:'quiz' SA quizOptions: prikazuje se
   * POSLE odgovora, uvek, bez obzira na tacnost (korisnik ne sme da prodje
   * kroz pitanje a da ne vidi obrazlozenje nacrtano na tabli). Za kind:'quiz'
   * BEZ quizOptions ("watch & learn" demonstracija): prikazuje se ODMAH pri
   * ucitavanju koraka. Za kind:'puzzle' sa `goalCondition`: prikazuje se
   * posle TACNOG poteza. Generican mehanizam za "oznaci sah liniju / pokrivena
   * polja / blokirana polja odjednom, razlicitim bojama" - ne izmisljena nova
   * komponenta, samo parametrizovan isti squareRenderer/arrowsMap sistem.
   */
  quizBoardHighlight?: {
    arrows?: { from: string; to: string; color: string }[];
    /**
     * `fill` (opciono, podrazumevano false/outline) - puna obojena pozadina
     * polja umesto tankog 3px okvira (npr. Day 27 "Chess Notation" Part A -
     * outline se slabo video na praznoj tabli, korisnica trazila "puno
     * obojeno"). Isti vizuelni jezik kao LessonStep.highlightRookRanks (Day
     * 17), samo po polju umesto po celom redu. `dot` (opciono) dodaje i
     * nasu plavu tackicu na sredini (isti vizuelni jezik kao markSquares
     * korisnikova sopstvena oznaka) - jos jedan sloj kontrasta preko `fill`,
     * korisnica trazila kad ni sama puna boja nije bila dovoljno jasna.
     * Generican, ne Day27-specifican.
     */
    squares?: {
      square: string;
      color: string;
      fill?: boolean;
      dot?: boolean;
      /** Kratak natpis na polju, npr. 'DECOY' (Lessons 2 Day 27). */
      label?: string;
    }[];
  };
  /**
   * Samo za kind:'puzzle' sa `goalCondition` koji ima VISE ispravnih poteza
   * (npr. 4 razlicita mata u istoj poziciji). `hintMove`/`doneText`/
   * `quizBoardHighlight` ostaju PODRAZUMEVANI (ono sto Hint dugme pokazuje),
   * ali ako korisnik odigra neki DRUGI potez koji TAKODJE zadovoljava
   * goalCondition, a nalazi se ovde (po UCI), njegov doneText/
   * quizBoardHighlight imaju prednost - objasnjenje mora da opisuje stvarno
   * odigran potez, ne uvek isti hardkodovan. Generican, ne Day10-specifican.
   */
  altSolutions?: {
    uci: string;
    doneText: string;
    quizBoardHighlight?: {
      arrows?: { from: string; to: string; color: string }[];
      squares?: { square: string; color: string }[];
    };
    /**
     * Ovaj potez TEHNICKI zadovoljava goalCondition (npr. i jeste sah-mat),
     * ali lekcija uci TACNO ODREDJEN obrazac (npr. Day 12 "Kiss of Death" -
     * dama ispred kralja) - ne zelimo da ovaj alternativni mat zavrsi korak.
     * Kad je true, potez se NE primenjuje na tabli (kao pogresan potez),
     * salje se `retryMessage` umesto standardne "pogresno" poruke, i korak
     * ostaje otvoren dok korisnik ne odigra bas trazen potez.
     */
    requireRetry?: boolean;
    /** Poruka za requireRetry potez - ohrabrujuca, ne "pogresno" (igrac JESTE nasao mat, samo ne taj koji ucimo). */
    retryMessage?: string;
  }[];
  /**
   * Samo kind:'quiz' SA quizOptions: prikazuje quizBoardHighlight ODMAH pri
   * ucitavanju koraka (pre odgovora), ne tek posle - za slucaj kad je linija/
   * oznaka na tabli SAM PREDMET pitanja (npr. "sta je ovo nacrtano?"), ne
   * objasnjenje-posle-odgovora. Default false (postojece ponasanje, Day9/10
   * nepromenjeno - highlight bi tu odao odgovor unapred).
   */
  quizBoardHighlightUpfront?: boolean;
  /**
   * Tekst dugmeta kojim se korak zavrsava (dole, pored Hint-a). Default
   * 'Next' (nepromenjeno ponasanje za sve postojece lekcije). Postavi na
   * 'Got it!' za demonstracione korake unutar iste tematske celine.
   */
  nextButtonText?: string;
  /** Kviz sa jednom opcijom: opcija je natpis Next dugmeta (npr. 'Show me'), ne dugme u chatu (Lessons 2 Day 27). */
  quizAnswerViaNextButton?: boolean;
  /**
   * Skracena verzija nextButtonText-a za mobilni, gde dugme stoji u istom
   * redu sa progress trakom (npr. 'London S.' umesto 'London System').
   * Bez nje mobilni prikazuje pun nextButtonText.
   */
  nextButtonTextMobile?: string;
  /**
   * Dodatna trenerova poruka koja se salje POSLE standardnog zavrsetka
   * koraka (watch-step auto-complete, ili markSquares tacan/hint ishod) -
   * za oznacavanje prelaza izmedju vecih tematskih celina lekcije (npr.
   * "Bravo! Let's move on to the next one."). Kad je zadato, podrazumevani
   * `nextButtonText` postaje 'Next' ako nije eksplicitno drugacije zadat.
   */
  transitionText?: string;
  /**
   * Board highlight koji ide UZ `transitionText`, za kind:'teach'/'puzzle'
   * (ne markSquares/quiz - ti imaju sopstvene mehanizme) - npr. Day 17 "Two
   * Rooks" Step 2 "roles-swap illustration": strelice se PRECRTAJU da
   * pokazu koja bi tura sledeca cuvala liniju a koja sahirala, uz prateci
   * tekst. Primenjuje se posle `quizBoardHighlight`/`doneText`, pre
   * `transitionText` poruke. Generican, ne Day17-specifican.
   */
  transitionHighlight?: {
    arrows?: { from: string; to: string; color: string }[];
    squares?: { square: string; color: string }[];
  };
  /**
   * Samo kind:'teach' - umesto (pored) rucnog prevlacenja figure, AI chat
   * prikazuje KLIKABILNO dugme sa potezom (SAN tekst za prikaz) odmah ispod
   * task oblacica, isti princip kao quizOptions dugmad. Klik izvrsava TACNO
   * taj potez kroz isti put kao rucno odigran tacan potez (poziva onMove),
   * nije posebna validaciona grana - rucno prevlacenje i dalje radi normalno
   * pored njega. `uci` mora da se poklapa sa `solution[progress]` u tom
   * trenutku. Koristi za polu-interaktivne demo korake (npr. Day 17 "Two
   * Rooks" Koraci 1-3) gde korisnik klikom "igra" potez umesto prevlacenja.
   */
  suggestedMove?: { uci: string; label: string };
  /** Na svakom korisnikovom potezu chat nudi klikabilan sledeci potez iz `solution` (Lessons 2 Day 29). */
  suggestSolutionMoves?: boolean;
  /** Bez Hint dugmeta (vodjeni korak gde su potezi vec ponudjeni, npr. Dragon Part 1). */
  hideHint?: boolean;
  /**
   * Stalne oznake polja (npr. red koji top drzi) - ne brisu se izmedju poteza
   * ni kroz continuesGame korake, ispod privremenih highlight-a (Lessons 2 Day 29).
   */
  /** markSquares: dodatni tacni skupovi polja (npr. kralj ILI polje mata). */
  markSquaresAlt?: string[][];
  /** markSquares: potezi (UCI) koji, odigrani na tabli, vaze kao tacan odgovor. */
  markSquaresMoveAccept?: string[];
  /** Kviz sa quizDemoLine: posle tacnog odgovora i demo linije sam prelazi dalje, bez Next. */
  advanceAfterDemo?: boolean;
  /** Posle mata: oznake ko matira i sta blokira kralja (podrazumevano ukljuceno; false iskljucuje). */
  mateHighlight?: boolean;
  /** KPK: beli kralj na 6. redu ispred pesaka dobija oznaku WINNING i vesel zvuk. */
  kpkWinGlow?: boolean;
  /** freePlay KPK: trener komentarise svaki korisnikov potez po situaciji. */
  kpkCoachTexts?: {
    winning: string[];
    kingFirst: string[];
    pawnGo: string[];
    gainGround: string[];
    findOpposition: string[];
  };
  boardBackdrop?: {
    square: string;
    color: string;
    fill?: boolean;
    label?: string;
  }[];
  /**
   * Pogresan potez koji daje pat ili ostavlja figuru da visi dobija svoju
   * poruku umesto missTexts/hintText (Day 30, gde hintText kaze "still winning").
   */
  wrongMoveBlunderTexts?: { hangs: string; stalemate: string };
  /** Po indeksu korisnikovog poteza: posle tog poteza zameni boardBackdrop. */
  moveBackdrops?: Record<
    number,
    { square: string; color: string; fill?: boolean; label?: string }[]
  >;
  /**
   * Samo kind:'markSquares': zavrsno objasnjenje kad je JEDINI pokusaj
   * netacan (isto "jedan pokusaj" pravilo kao kviz pitanje - cim korisnik
   * obelezi ocekivani broj polja, korak je gotov, tacno ili ne). Pada nazad
   * na `doneText` ako nije zadato. `quizBoardHighlight` se u oba slucaja
   * prikazuje, `extraHintText` ostaje rezervisan za standardno Hint dugme
   * PRE pokusaja (vidi onHint/onToggleMarkSquare u DailyLessonActivity.tsx).
   */
  retryPromptText?: string;
  /**
   * Samo kind:'markSquares' - objasnjenje na PRVI (jos uvek otvoren) promasaj,
   * razlicito od `retryPromptText` (npr. Day 27 "Chess Notation" Part B -
   * "nadji i obelezi polje X"). I prvi i svaki sledeci netacan pokusaj
   * ODMAH zavrsava korak (korisnik mora moci da klikne Next, ne sme ostati
   * zakljucan dok ne pogodi) - ovo je samo tekst, ne gate na zavrsetak.
   * Bez ovoga pada nazad na `retryPromptText`.
   */
  firstMissText?: string;
  /** Rezervisano za buduce koriscenje (board highlight uz `firstMissText`) - trenutno se ne koristi, obelezavanje pogresnog polja ide kroz `wrongMarkedSquare` u DailyLessonActivity.tsx. */
  firstMissHighlight?: {
    arrows?: { from: string; to: string; color: string }[];
    squares?: { square: string; color: string }[];
  };
  /** markSquares: obican klik bira polje, svaki klik se ocenjuje odmah, greska ne zavrsava korak (Lessons 2 Day 18). */
  markRetryOnWrong?: boolean;
  /** Uz markRetryOnWrong: poruka kad je nadjeno tacno polje, a fali jos neko. */
  markPartialText?: string;
  /** markSquares u ocenjenom testu (Day 31 Q13) - tacan pokusaj donosi poen; jedan pokusaj kao svuda. */
  scoredMarkSquares?: boolean;
  /**
   * Iskljucuje ovaj korak iz brojanja na progress traci (Lesson.
   * flatProgressSegments) - za kratke "watch & learn" prelazne poruke
   * izmedju tematskih celina (npr. Day 27 "Chess Notation" - 4 uvodna/
   * prelazna chat-balona sa sopstvenim dugmetom, ne racunaju se u "16/16").
   * Generican mehanizam, ne Day27-specifican.
   */
  excludeFromProgress?: boolean;
  /** Greska na excludeFromProgress koraku boji PRETHODNI segment, ne sledeci (Lessons 2 Day 24 kviz posle mata). */
  progressAttachToPrevious?: boolean;
  /**
   * Samo kind:'teach'/'puzzle': strelica do resenja (step.solution[progress])
   * se crta ODMAH pri ucitavanju koraka, pre bilo kog pokusaja - za korake
   * gde je vodjenje namerno "ovde tacno igras" (npr. Day 12 "Bring It On!"
   * Move 1/2), ne cekajuci Hint klik. Generican, ne Day12-specifican.
   */
  showSolutionArrowUpfront?: boolean;
  /**
   * Samo kind:'teach'/'puzzle': na PRVI netacan pokusaj, pored standardnog
   * X-a i zelenih tacaka (legalna polja za figuru), ODMAH se nacrta i
   * strelica do tacnog resenja - bez cekanja da korisnik klikne Hint. Za
   * korake gde se vodjenje namerno otkriva tek POSLE prvog promasaja (npr.
   * Day 12 Move 3), umesto od samog pocetka (vidi showSolutionArrowUpfront).
   */
  revealArrowOnWrongMove?: boolean;
  /**
   * Iskljucuje ovaj ZAVRSEN korak iz standardnog "Next spreman" ponasanja
   * (6s auto-advance fill, pun-ekran zatamnjenje, pulsiranje dole) - isto
   * poprilicno kao "watch & learn"/markSquares koraci, ali opt-in PO KORAKU,
   * ne po `kind`. Koristi kad je upravo zavrsena pozicija pedagoski bitna i
   * korisnik treba neograniceno vreme da je prouci pre nego sto klikne dalje
   * (npr. Day 12 Move 1 - "kralju ostaje TACNO jedno polje, ne nula").
   */
  noAutoAdvance?: boolean;
  /**
   * Samo kind:'quiz' - na TACAN odgovor, sledeci korak se ucitava sam posle
   * kratke pauze, BEZ rucnog Next klika (npr. Day 30 "Graduation Checkpoint
   * 1" Part B - "immediate advance" na tacan odgovor). Na NETACAN odgovor
   * ovo se ne primenjuje - uvek ceka rucni Next (user treba vremena da
   * procita objasnjenje). Opt-in PO KORAKU - npr. Day 27 ga namerno ne
   * koristi nigde (korisnica tada trazila iskljucivo rucni Next kroz celu
   * tu lekciju). Generican mehanizam.
   */
  autoAdvanceOnCorrect?: boolean;
  /**
   * Samo kind:'quiz' (quizOptions) i kind:'markSquares' (Day 27 "Chess
   * Notation") - posle odgovora (tacnog ILI netacnog), slovo (file) i broj
   * (rank) tacnog polja ulete iz svoje linije/reda i sretnu se na tom polju,
   * da korisnik vizuelno nauci KAKO se koordinata cita. Ciljno polje se cita
   * iz `solution[0]` (markSquares) ili iz zavrsnog dela tacne quizOptions
   * stringa (kviz, regex `[a-h][1-8]$`) - vidi triggerRevealAnimation u
   * DailyLessonActivity.tsx. Generican mehanizam, ne Day27-specifican.
   */
  revealSquareAnimation?: boolean;
  /**
   * Samo kind:'quiz' (Day 27 "Chess Notation" Part C "napisi potez") - UCI
   * potez (npr. 'g1f3') koji se ODIGRA NA TABLI cim se korak ucita, pre bilo
   * kog odgovora - `fen` je POLAZNA pozicija (figura na polaznom polju), ne
   * gotova pozicija na odredistu. Korisnica trazila da vidi STVARAN potez
   * (npr. konj Ng1-f3), ne samo vec-odigranu poziciju. Generican mehanizam,
   * ne Day27-specifican - vidi beginStep u DailyLessonActivity.tsx.
   */
  playMoveOnLoad?: string | string[];
  /**
   * Samo kind:'teach'/'puzzle' (npr. Day 17 "Two Rooks Checkmate") - posle
   * SVAKOG tacnog poteza (ne samo poslednjeg), CEO red (rank) na kom stoji
   * svaki top korisnikove boje se oboji automatski (racuna se iz stvarne
   * pozicije, ne rucno autorovano po koraku). Top koji je BAS TIM potezom
   * dao sah dobija drugu boju od onog koji samo drzi liniju, da korisnik
   * vidi "ko sece, ko sahira" na prvi pogled. Nezavisan kanal od
   * `quizBoardHighlight`/`moveHighlights` (te dve ostaju za strelice/ostale
   * oznake) - ne gasi ih, ne gasi se njima. Generican, ne Day17-specifican.
   */
  highlightRookRanks?: boolean;
  /**
   * Samo kind:'teach'/'puzzle', prikazuje se ODMAH pri ucitavanju koraka, pre
   * bilo kog pokusaja (npr. Day 17 Step 3 - "zasto ne mozes da sahiras
   * odavde"). Vizuelno objasnjava ZASTO neki ocigledan potez NE radi: roze
   * strelica(e) (ista boja kao pogresan potez) + crveni X na odredisnom
   * polju - isti vizuelni jezik kao kad korisnik STVARNO odigra pogresno,
   * samo prikazan unapred kao upozorenje, ne kao posledica pokusaja. Ostaje
   * na tabli kroz ceo korak (ne gasi se na pogresan potez). Generican, ne
   * Day17-specifican.
   */
  wrongPathPreview?: {
    arrows: { from: string; to: string }[];
    squares: string[];
  };
  /**
   * Samo kind:'teach' (Day 30 "Graduation Checkpoint 1" Part A, Q1-5) -
   * "pokazi mi N legalnih poteza" umesto tacno odredjenog niza u `solution`.
   * Prihvata SVAKI sahovski legalan potez figure na `drillPieceSquare`
   * (chess.js provera na trenutnoj poziciji, ne poredjenje sa unapred
   * zapisanim potezom) - potez se stvarno odigra, figura nastavlja odatle
   * za sledeci pokusaj. Korak je gotov cim korisnik odigra OVOLIKO LEGALNIH
   * poteza UKUPNO - pogresan/ilegalan pokusaj NE resetuje ovaj brojac
   * (korisnica eksplicitno trazila "3 u totalu, cak i pored greske"), samo
   * kosta poene (vidi scoreDeduction). Nezavisno od `solution`, koji ovde
   * ostaje prazan placeholder (progress/isStepComplete mehanizam i dalje
   * racuna preko njegove duzine, vidi engine). Generican mehanizam.
   */
  anyLegalMoveStreak?: number;
  /**
   * Samo uz `anyLegalMoveStreak`/`exactMoveUci`/`raceSolution` - polazno
   * polje figure koja se testira. Potezi sa BILO KOG DRUGOG polja (npr.
   * dummy kralj dodat samo zbog FEN validacije) se TIHO ignorisu, ne broje
   * se niti kao tacni niti kao pogresni - nisu deo ovog zadatka.
   */
  drillPieceSquare?: string;
  /**
   * Samo kind:'teach' (Day 30 Q6/Q7, Day 31 Q5/Q6) - TACNO ODREDJEN potez
   * (UCI) zavrsava korak odmah; jedan string ili VISE prihvatljivih (npr.
   * Day 31 Q5 - Qa8# ILI Qg7#, oba su mat). Promocija se poredi TACNO
   * (movesMatch sa requireExactPromotion) kad UCI nosi peto slovo - Day 31
   * Q6 trazi bas damu, underpromocija se odbija. SVAKI drugi potez sa
   * `drillPieceSquare` (legalan ili ne) se tretira kao pogresan pokusaj -
   * isti penal kao kod `anyLegalMoveStreak`, ali korak se NE zavrsava dok se
   * ne odigra jedan od ovih poteza (streak koncept ne postoji ovde).
   */
  exactMoveUci?: string | string[];
  /** Uz exactMoveUci (Lessons 2 Day 31): potez BILO KOJOM figurom je pokusaj, ne tiho ignorisan. */
  exactMoveAnyPiece?: boolean;
  /**
   * Samo kind:'teach' (Day 30 Q8 "promotion race") - TACNA, unapred zadata
   * sekvenca poteza (UCI niz, npr. dvopoljni skok pa niz jednopoljnih
   * guranja do promocije). Svaki potez se poredi sa
   * `raceSolution[drillMovesPlayedRef.current]` (movesMatch, zahteva TACNU
   * promociju - obicno dama) - SVAKO odstupanje (spor prvi potez umesto
   * dvopoljnog skoka, pogresna figura pri promociji, bilo koji drugi potez)
   * se ODBIJA: ne primenjuje se, penal (vidi scoreDeduction), korisnik mora
   * da odigra TACNO taj potez da bi napredovao. Korisnicin eksplicitan
   * zahtev - prvobitna verzija ("bilo koji legalan potez, penal na kraju za
   * spori put") je bila previse popustljiva.
   */
  raceSolution?: string[];
  /**
   * Samo uz `anyLegalMoveStreak`/`exactMoveUci`/`raceSolution` - frakcioni
   * penal po pogresnom/ilegalnom pokusaju (Day 30 formula: 1.0 start, -0.25
   * po pokusaju, floor 0.25). Default 0.25 ako nije zadato.
   */
  scoreDeduction?: number;
};

export type Lesson = {
  id: string;
  level: 1 | 2 | 3;
  day: number;
  title: string;
  intro: { title: string; text: string };
  /** Figura koju lekcija uci - pokrece uvodnu animaciju i generisane poruke. */
  piece: {
    name: string; // 'rook', 'bishop', ... - koristi se u tekstu ("mastered the {name}")
    glyph: string; // unicode figura za mini-animaciju uvoda
    movement:
      | 'straight'
      | 'diagonal'
      | 'king'
      | 'knight'
      | 'queen'
      | 'pawn'
      | 'static'
      | 'numbers'
      | 'mascot';
    /** Samo za movement:'static' - tekst na uvodnoj kartici (npr. "Chess History Time!"). */
    /** movement:'mascot' (Day 14) - prava Pawny slika umesto glifa, isti bannerText slot. */
    bannerText?: string;
    /** Samo za movement:'mascot' - manji podnaslov ispod bannerText (npr. "Rated 100-300"). */
    subBannerText?: string;
  };
  steps: LessonStep[];
  /**
   * Opcioni ocenjeni rezime na kraju lekcije (npr. "6/6 correct!") - racuna
   * se SAMO od koraka navedenih u `stepIds` (npr. samo Faza 1 kviz pitanja u
   * Piece Values, ne i Faza 2), ne svih koraka lekcije. `tiers` poredjati
   * OPADAJUCE po `min` - prvi ciji je `min <= brojTacnih` pobedjuje. Generican
   * mehanizam, koristi ga bilo koja lekcija sa kviz delom koji zasluzuje
   * sopstvenu ocenu na kraju.
   */
  scoreSummary?: {
    stepIds: string[];
    tiers: { min: number; title: string; text: string }[];
  };
  /**
   * Visestepeni uvodni popup (npr. Next -> Got it -> Start) umesto
   * standardnog jednog ekrana. `intro.title` ostaje fallback TITLE kad neki
   * ekran nema sopstveni `title` (vidi nize) - `intro.text` je isto fallback
   * TEXT (jednak prvom koraku) za bilo koji kod koji eventualno cita
   * `intro.text` direktno. Klik na dugme POSLEDNJEG koraka otvara tablu
   * (isto kao standardni "Let's start"). Generican, ne lekcija-specifican.
   */
  introSteps?: {
    text: string;
    buttonText: string;
    /** Veci tekst, za kratke ekrane jedan za drugim. */
    big?: boolean;
    /**
     * Sopstveni naslov za OVAJ ekran (npr. Day 23 "Bridge" - 8 kartica, SVAKA
     * sa drugim naslovom: "Rule number 1", "Where chess began"...). Bez
     * ovoga pada nazad na `intro.title` (postojece ponasanje, nepromenjeno -
     * npr. Day 20/22, gde SVI ekrani deli isti naslov).
     */
    title?: string;
    /**
     * Isti bullet-lista mehanizam kao `preStepIntro.bullets` (npr. Day 23
     * kartica 3 "Quick refresher" - vrednosti figura, isti sadrzaj kao Day
     * 22). Bez ovoga, ekran prikazuje samo `text` (postojece ponasanje).
     */
    bullets?: string[];
    /** Staticna mini-tabla na ovom ekranu (Lessons 2 Day 8), sa opciono obojenim redom. */
    diagramFen?: string;
    diagramHighlightRank?: number;
    diagramMarks?: DiagramMarks;
    /** UCI potez koji se animira u petlji; oznake se pale posle poteza. */
    diagramMove?: string;
  }[];
  /**
   * Default: trailing niz kind:'puzzle' koraka na KRAJU lekcije (npr. 5
   * "vezbaj" puzli posle Rook primera) grupise se u JEDAN segment na progress
   * traci koji se puni razlomljeno - ima smisla kad su to ponovljene vezbe
   * istog tipa. Postavi na true da OTKAZES to grupisanje: svaki korak
   * (ukljucujuci puzzle) dobija SVOJ segment, obojen zeleno/roze nezavisno od
   * ostalih. Koristi kad su puzzle koraci tematski razliciti, pojedinacno
   * imenovani primeri (npr. Day 10 "Find the checkmate" - Queen/Rook/Knight/
   * Bishop/Pawn/Bonus) - jedna greska ne sme da oboji SVE njih.
   */
  flatProgressSegments?: boolean;
  /**
   * Zamenjuje standardni "Next Lesson / Repeat / Done" End Screen (npr. Day
   * 13 "Opening Test" / "Play from this position" / "Done!"). action:
   * 'placeholder' je dugme sa tekstom/mestom vec dogovorenim ali ponasanje
   * JOS NIJE odredjeno - prikazuje se disabled sa tooltip-om, pravo ponasanje
   * dolazi kroz poseban task. Kad ovo polje nije zadato, ponasanje je
   * nepromenjeno (postojece 3 dugmeta za sve ostale lekcije).
   */
  endScreenButtons?: {
    label: string;
    /**
     * 'review' (Day 14) - otvara postojecu Game Review aktivnost sa PGN-om
     * ove partije, u novoj sobi. 'play' (Day 16) - vodi na Play (matchmaking)
     * stranicu glavne web-app (app.outpostchess.com/intsearch), isti princip
     * kao postojece "Home"/"Free Play" dugme u Puzzle aktivnosti. 'testOpening'
     * (Day 28 "My First Opening with White — London") - skace direktno na
     * Lesson.testStepId korak, resetujuci brojace (isti princip kao Repeat,
     * ali BEZ ponovnog vodjenog dela) - vidi onTestOpening u DailyLessonActivity.tsx.
     * 'nextLesson' (Day 30 "Graduation Checkpoint 1", "Start Test 2") - isti
     * prelazak kao podrazumevano "Next Lesson" dugme (sledeca lekcija po
     * `day` redosledu), samo sa svojim labelom ovde - onemogucen/sivo dok
     * sledeca lekcija ne postoji u bazi, isti princip kao podrazumevani tok.
     */
    action:
      | 'repeat'
      | 'done'
      | 'review'
      | 'play'
      | 'testOpening'
      | 'nextLesson'
      | 'placeholder';
    /** Samo za action:'placeholder' - objasnjava zasto je dugme neaktivno. */
    tooltip?: string;
  }[];
  /**
   * Samo uz endScreenButtons action:'testOpening' (Day 28) - ID koraka na
   * koji se skace (loadStep po indeksu nadjenom preko ovog ID-a), BEZ
   * ponovnog ucenja/vodjenja - "testiraj me opet" na istoj liniji.
   */
  testStepId?: string;
  /**
   * Zamenjuje standardni naslov "Lesson complete! 🎉" na zavrsnom popup-u
   * (npr. Day 14 "Your first game is complete!" - to JESTE partija, ne
   * lekcija). Kad nije zadato, ostaje podrazumevani naslov.
   */
  endScreenTitle?: string;
  /** Tekst zavrsnog ekrana umesto doneText-a poslednjeg koraka. */
  endScreenText?: string;
  /**
   * Zamenjuje podrazumevani Pawny avatar (`/pawny/pawny.webp`) u AI chat-u
   * (Conversation.tsx) kroz CELU lekciju - npr. Day 18 "Game 2" dobija novi,
   * "sigurniji" vizuel ("Pawny 2.0") umesto Day 14-ovog originala. Path pod
   * `public/`, isti format kao postojeci. Kad nije zadato, ostaje original.
   */
  /** Ime protivnika umesto "Pawny" (Lessons 2: Mia, Alex, Leo), za karticu i putanju. */
  opponentName?: string;
  /** Kratak opis protivnika na kartici i putanji, npr. 'Tactician'. */
  opponentTagline?: string;
  pawnyAvatar?: string;
  /** Slika vec ima svoju pozadinu i plocu (Pawny 4.0-6.0) - uvodna kartica tada ne crta svoju. */
  pawnyAvatarFramed?: boolean;
  /** Protivnik ne ostavlja damu da visi: sklanja je kad je napadnuta i ne igra poteze koji je ostavljaju (npr. Zakinho). */
  pawnyGuardQueen?: boolean;
  /**
   * Pawny rejting po partiji (Lessons 2 Pawny 4.0): T se bira nasumicno u [min, max] na pocetku
   * i na svaki Play again, `{rating}` u tekstovima lekcije se menja sa T. Svaki potez: T +- jitter,
   * u [clampMin, clampMax]. Stockfish UCI_Elo ne ide ispod 1320, pa se snaga pravi udelom
   * nasumicnih poteza: randomAtMin na clampMin, randomAtMax na clampMax, linearno izmedju.
   * Kalibracija NIJE izmerena, podesava se ovde bez izmene koda.
   */
  pawnyRating?: {
    /** Fiksni prikazani rejting (isti u svakoj partiji); bez njega se bira nasumicno min-max. */
    fixed?: number;
    min: number;
    max: number;
    jitter: number;
    clampMin: number;
    clampMax: number;
    randomAtMin: number;
    randomAtMax: number;
  };
  /**
   * Indeks od kog se SVI sledeci koraci u `steps` nasumicno premestaju
   * (redosled), JEDNOM po pokretanju lekcije (i na svaki Repeat) - npr. Day
   * 22 "Material": 4 fiksna warm-up primera, pa 5 glavnih primera u random
   * redosledu, svaki tacno jednom. Koraci PRE ovog indeksa ostaju u
   * autorovanom redosledu. Generican mehanizam, ne Day22-specifican.
   */
  shuffleStepsFrom?: number;
  /** Uz shuffleStepsFrom: posle mesanja zadrzava samo prvih N koraka (npr. 4 kviz pitanja od 11). */
  sampleShuffledSteps?: number;
  /**
   * "Bridge" lekcija bez sahovske table uopste (npr. Day 23 - istorija,
   * geometrija table, faze partije... + kviz, nista od toga ne treba
   * konkretnu poziciju). Standardni split-layout (tabla levo, chat/kviz
   * desno) postaje PUN-EKRAN kviz/chat kartica preko dekorativne, NE-
   * interaktivne pozadine (vidi DailyLessonActivity.tsx) - LessonStep.fen
   * i dalje mora postojati (tip to zahteva), ali se nikad stvarno ne
   * prikazuje kao tabla. Generican mehanizam, ne Day23-specifican.
   */
  boardless?: boolean;
  /**
   * Day 30 "Graduation Checkpoint 1" (i buduci "Test 2") - oznacava lekciju
   * kao OCENJEN test: svaki kind:'quiz' korak (tacan=1/netacno=0) i svaki
   * `anyLegalMoveStreak`/`exactMoveUci`/`raceSolution` korak (frakcioni
   * poeni) sabira se u lessonState.score. Zavrsni ekran, kad je ovo polje
   * zadato, IGNORISE standardni endScreenTitle/step.doneText/endScreenButtons
   * i umesto toga bira pass/fail varijantu po pragu - vidi
   * DailyLessonDialogContainer.tsx. Generican mehanizam, ne Day30-specifican.
   */
  graduationTest?: {
    /** Maksimalan mogu broj poena (zbir svih bodovanih koraka, npr. 16). */
    maxScore: number;
    /** Razlomak potreban za prolaz (0.6 = 60%). */
    passThreshold: number;
    passTitle: string;
    passBody: string;
    /** Akcioni red dugmadi SAMO za prolaz - npr. Done + "Start Test 2". */
    passButtons: { label: string; action: 'done' | 'nextLesson' | 'play' }[];
    failTitle: string;
    failBody: string;
    /** Akcioni red dugmadi SAMO za pad - npr. samo Repeat, bez Done. */
    failButtons: { label: string; action: 'repeat' }[];
    /**
     * Day 31 "Graduation Test 2" - ako je zadato, zamenjuje passTitle/
     * passBody/passButtons kad korisnik prodje OVAJ test I se na njega
     * stiglo preko "Next Lesson"/"Start Test X" dugmeta SA prethodno
     * polozenog `requiresPriorPassLessonId` (vidi onNextLesson - dodaje
     * `?fromLessonId=` u URL). NAPOMENA: ovo je lagana, URL-bazirana
     * provera (nema backend/cross-session cuvanje napretka u ovom repou,
     * vidi ranije ustanovljeno ogranicenje) - pouzdana za normalan tok
     * (klik kroz testove redom), ne i protiv namernog direktnog otvaranja
     * URL-a. Bez ove potvrde, prolaz i dalje prikazuje standardni passTitle/
     * passBody/passButtons (npr. "Test 2 passed"), ne finalni ekran.
     */
    finalScreen?: {
      requiresPriorPassLessonId: string;
      title: string;
      body: string;
      buttons: {
        label: string;
        action: 'done' | 'nextLesson' | 'play' | 'repeat';
      }[];
    };
  };
};

const DAY_1_ROOK: Lesson = {
  id: 'l1-d1-rook',
  level: 1,
  day: 1,
  title: 'Rook: How the Rook Moves',
  piece: { name: 'rook', glyph: '♜', movement: 'straight' },
  intro: {
    title: 'Rook: How the Rook Moves',
    text: 'The rook moves in **straight lines**: left, right, up and down. As far as it likes. It can **never jump** over another piece.',
  },
  steps: [
    {
      id: 'teach-horizontal',
      kind: 'teach',
      fen: '7k/8/8/8/Rp1p2p1/8/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['a4b4', 'b4d4', 'd4g4'],
      prompt: 'Capture all three pawns',
      introText:
        'Your rook is on a4. Slide it **sideways** and capture every pawn on the row.',
      successText: 'Good. **Keep going.**',
      doneText: 'All pawns gone. The rook owns the **whole row**.',
      hintText: 'The rook moves **straight only**: left, right, up or down.',
    },
    {
      id: 'teach-vertical',
      kind: 'teach',
      fen: '7k/3p4/3p4/8/8/8/8/3R3K w - - 0 1',
      orientation: 'w',
      solution: ['d1d6', 'd6d7'],
      prompt: 'Now capture going up the board',
      introText:
        'Same rook, new direction. Climb the **d-file** and take both pawns.',
      successText: "That's it. **One more.**",
      doneText: 'The rook goes **up and down** too.',
      hintText: "The rook can't jump. Take the **closest pawn** first.",
    },
    {
      id: 'teach-mixed',
      kind: 'teach',
      fen: '7k/8/1p2p3/8/8/4p1p1/8/1R5K w - - 0 1',
      orientation: 'w',
      solution: ['b1b6', 'b6e6', 'e6e3', 'e3g3'],
      prompt: 'Mix it up: sideways, up and down',
      introText:
        'Four pawns this time. Use **both directions** to collect them all.',
      successText: 'Good. **Next pawn.**',
      doneText: 'Four for four. You move the rook in **every direction** now.',
      hintText:
        "Straight lines only. Find a pawn on the rook's **row or column**.",
    },
    {
      id: 'teach-mate',
      kind: 'teach',
      fen: '6k1/5ppp/8/8/8/8/5PPP/2R3K1 w - - 0 1',
      orientation: 'w',
      solution: ['c1c8'],
      prompt: "One move. It's checkmate. Find it.",
      introText:
        'The black king is trapped behind **its own pawns**. One rook move ends the game.',
      doneText:
        "Checkmate. 🎉 You know how the rook moves. That's a **real start**.",
      hintText:
        "The king can't breathe behind its own pawns. Take the **back rank**.",
      celebrate: true,
    },
    {
      id: 'puzzle-1',
      kind: 'puzzle',
      fen: 'r1b3k1/5ppb/pn5p/1p6/5N2/P5P1/1PP3BP/2KR4 w - - 0 1',
      orientation: 'w',
      solution: ['d1d8'],
      prompt: 'White to play: mate in 1',
      introText: 'Same idea as before. The **back rank** is wide open.',
      doneText: 'Checkmate. **One down.**',
      hintText: 'Look at the open **d-file** and the black back rank.',
    },
    {
      id: 'puzzle-2',
      kind: 'puzzle',
      fen: 'r5k1/pp3p1p/2r3pB/5n2/8/P2R3P/1P3PP1/3R2K1 w - - 0 1',
      orientation: 'w',
      solution: ['d3d8', 'a8d8', 'd1d8'],
      prompt: 'White to play: mate in 2',
      introText:
        'You have two rooks on the d-file. **Give the first one away** to open the door.',
      successText: 'Now **finish it**.',
      doneText: 'A **rook sacrifice** into mate. Clean.',
      hintText: 'Sacrifice on **d8** first. The second rook delivers mate.',
    },
    {
      id: 'puzzle-3',
      kind: 'puzzle',
      fen: '4r1k1/pb3pp1/1pn1r2p/8/8/2B3P1/PP2NP1P/R3R1K1 b - - 0 1',
      orientation: 'b',
      solution: ['e6e2', 'e1e2', 'e8e2'],
      prompt: 'Black to play: win a piece',
      introText:
        'You are Black now. Both your rooks look down the e-file. **Count the attackers.**',
      successText: 'Good. Now **take it back**.',
      doneText: 'A **whole knight** up.',
      hintText: 'Stack your rooks on the e-file and take on **e2** twice.',
    },
    {
      id: 'puzzle-4',
      kind: 'puzzle',
      fen: 'r7/5pk1/8/1bR5/1P4p1/1BP3Pp/5P1P/6K1 b - - 0 1',
      orientation: 'b',
      solution: ['a8a1', 'b3d1', 'a1d1'],
      prompt: 'Black to play: mate in 2',
      introText:
        'The white king is stuck on the **back rank** and your pawn on h3 covers g2.',
      successText: 'He blocked. Now **take it**.',
      doneText: 'Checkmate. The **back rank** strikes again.',
      hintText: 'Bring your rook to the **first rank** with check.',
    },
    {
      id: 'puzzle-5',
      kind: 'puzzle',
      fen: '8/6k1/R7/8/5K2/8/8/1R6 w - - 0 1',
      orientation: 'w',
      solution: ['b1b7', ANY_LEGAL_REPLY, 'a6a8'],
      prompt: 'White to play: mate in 2',
      introText:
        'Two rooks, no king needed. Push the black king up **one rank at a time**.',
      successText: 'Now the **other rook** finishes it.',
      doneText:
        'That is a **ladder mate**. Five puzzles, five solved. The rook is yours.',
      hintText:
        'Check with one rook to push the king up, then **mate with the other**.',
      celebrate: true,
    },
  ],
};

const DAY_2_BISHOP: Lesson = {
  id: 'l1-d2-bishop',
  level: 1,
  day: 2,
  title: 'Bishop: How the Bishop Moves',
  piece: { name: 'bishop', glyph: '♝', movement: 'diagonal' },
  intro: {
    title: 'Bishop: How the Bishop Moves',
    text: 'The bishop moves **diagonally**, in all four corner directions. As far as it likes. It can **never jump** over another piece.',
  },
  steps: [
    {
      id: 'teach-diagonal-up-right',
      kind: 'teach',
      fen: '6k1/8/5p2/8/3p4/8/1p6/B6K w - - 0 1',
      orientation: 'w',
      solution: ['a1b2', 'b2d4', 'd4f6'],
      prompt: 'Capture all three pawns',
      introText:
        'Your bishop is on a1. Slide it along the **diagonal** and capture every pawn in its path.',
      successText: 'Good. **Keep going.**',
      doneText: 'All pawns gone. One **diagonal**, three captures.',
      hintText: 'The bishop moves **diagonally only**, like a slanted line.',
    },
    {
      id: 'teach-diagonal-up-left',
      kind: 'teach',
      fen: 'k7/8/2p5/8/8/5p2/8/K6B w - - 0 1',
      orientation: 'w',
      solution: ['h1f3', 'f3c6'],
      prompt: 'Now capture along the other diagonal',
      introText:
        'Same bishop, opposite corner. Climb the diagonal from **h1** and take both pawns.',
      successText: "That's it. **One more.**",
      doneText: 'The bishop goes diagonally in **every direction**.',
      hintText: "The bishop can't jump. Take the **closest pawn** first.",
    },
    {
      id: 'teach-mixed',
      kind: 'teach',
      fen: 'k7/8/4p3/8/8/1p5p/8/3B3K w - - 0 1',
      orientation: 'w',
      solution: ['d1b3', 'b3e6', 'e6h3'],
      prompt: 'Mix it up: zigzag across the diagonals',
      introText:
        'Three pawns, different directions. **Zigzag** across the board to collect them all.',
      successText: 'Good. **Next pawn.**',
      doneText:
        'Three for three. You move the bishop in **every direction** now.',
      hintText: 'Diagonals only. Find a pawn on one of the **four diagonals**.',
    },
    {
      id: 'teach-mate',
      kind: 'teach',
      fen: 'k7/ppK5/8/3B4/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['d5b7'],
      prompt: "One move. It's checkmate. Find it.",
      introText:
        'The black king is trapped in the corner by **its own pawns**. Your king cuts off the escape. One bishop move ends it.',
      doneText:
        "Checkmate. 🎉 You know how the bishop moves. That's a **real start**.",
      hintText: "The king can't breathe in the corner. **Take the pawn.**",
      celebrate: true,
    },
    {
      id: 'puzzle-1',
      kind: 'puzzle',
      fen: '6bk/p6p/1p6/8/3nB3/8/P6P/6BK w - - 0 1',
      orientation: 'w',
      solution: ['g1d4'],
      prompt: 'White to play: mate in 1',
      introText: 'Same idea as before. Find the **diagonal** into the knight.',
      doneText: 'Checkmate. **One down.**',
      hintText: 'Look at both bishops. One of them reaches **d4** with mate.',
    },
    {
      id: 'puzzle-2',
      kind: 'puzzle',
      fen: '6k1/6B1/6K1/8/8/7B/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['h3e6'],
      prompt: 'White to play: mate in 1',
      introText: 'Two bishops, one king with **nowhere to go**.',
      doneText: 'Checkmate. **Two down.**',
      hintText: 'The king on g8 is boxed in. Find the **check that ends it**.',
    },
    {
      id: 'puzzle-3',
      kind: 'puzzle',
      fen: 'r1bk2r1/2pp4/8/8/1PK5/P6P/1B4P1/4R3 w - - 0 1',
      orientation: 'w',
      solution: ['b2f6'],
      prompt: 'White to play: mate in 1',
      introText:
        'The bishop has a **long, clear diagonal** into the black camp.',
      doneText:
        'Checkmate. Three puzzles, three solved. The **bishop** is yours.',
      hintText: 'Follow the long diagonal all the way to **f6**.',
      celebrate: true,
    },
  ],
};

const DAY_3_KING: Lesson = {
  id: 'l1-d3-king',
  level: 1,
  day: 3,
  title: 'King: How the King Moves',
  piece: { name: 'king', glyph: '♚', movement: 'king' },
  intro: {
    title: 'King: How the King Moves',
    text: 'The King moves **one square** at a time, in any direction. Up, down, left, right or diagonal. It can **never move into danger**.',
  },
  steps: [
    {
      id: 'teach-horizontal',
      kind: 'teach',
      fen: '7k/8/8/8/3Kppp1/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['d4e4', 'e4f4', 'f4g4'],
      prompt: 'Collect the pawns',
      introText:
        'Your King is on d4. Step **one square at a time** to capture the pawns to the right.',
      successText: 'Good. **Keep going.**',
      doneText: 'All pawns gone, **one step at a time**.',
      hintText:
        'The King moves only **one square** at a time. Follow the arrows.',
    },
    {
      id: 'teach-vertical-horizontal',
      kind: 'teach',
      fen: '7k/8/8/2pp4/3K4/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['d4d5', 'd5c5'],
      unorderedTargets: true,
      prompt: 'Up and sideways',
      introText:
        'Same King, new directions. Step **forward**, then **sideways**. Either pawn first.',
      doneText:
        'The King walks forward and sideways. **One square, any direction.**',
      hintText:
        'The King moves only **one square** at a time. Follow the arrows.',
    },
    {
      id: 'teach-mixed',
      kind: 'teach',
      fen: '7k/8/8/3pp3/4Kp2/8/8/8 w - - 0 1',
      orientation: 'w',
      // NIJE unorderedTargets: iako su d5 i e5 oba legalna prva poteza sa e4,
      // e5-first vodi u cor-de-sac (posle e5 kralj ne moze legalno do f4 ni
      // do d5->f4 - nije susedno) - samo d5,e5,f4 redosled zaista zavrsava
      // primer. Provereno preko chess.js simulacije svih varijanti.
      solution: ['e4d5', 'd5e5', 'e5f4'],
      prompt: 'Mix: all 8 directions',
      introText:
        'Now mix it up: diagonal, sideways and straight. Find the **fastest route** to all three pawns.',
      successText: 'Good. **Next pawn.**',
      doneText:
        'Three directions, three captures. The King goes **anywhere**, one step at a time.',
      hintText:
        'The King moves only **one square** at a time. Follow the arrows.',
    },
    {
      id: 'king-hunts-pawn',
      kind: 'puzzle',
      fen: '7k/8/8/3K4/7p/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['d5e4', 'h4h3', 'e4f3'],
      prompt: 'Stop the pawn',
      introText:
        'That pawn is about to promote. **Stop it with your King.** Two moves.',
      doneText: 'Your King **catches the pawn**.',
      hintText: 'Chase the pawn. Move your King **one square closer**.',
    },
    {
      id: 'castle-kingside',
      kind: 'teach',
      fen: '4k3/8/8/8/8/8/8/4K2R w K - 0 1',
      orientation: 'w',
      solution: ['e1g1'],
      prompt: 'Castle king-side',
      introText:
        'Small castling is a special king move 👑. The king moves **2 squares toward the rook**, then the rook jumps next to the king.',
      doneText:
        'That is **king-side castling**, or small castling. It keeps the king safe and brings the rook into the game faster.',
      hintText:
        "Move your King **two squares** toward the rook. That's castling.",
      preStepIntro: {
        title: "Let's learn castling",
        text: "Time to learn **castling**, the king's favorite move.",
        bullets: [
          'Castling helps keep your **king safe**',
          'It **connects your rooks** and improves your position',
          'It is one of the **most important moves** in chess opening strategy',
        ],
        buttonText: "Let's go!",
        diagram: 'castle-kingside',
      },
    },
    {
      id: 'castle-queenside',
      kind: 'teach',
      fen: '4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',
      orientation: 'w',
      solution: ['e1c1'],
      prompt: 'Castle queen-side',
      introText:
        'Big castling works the same way, on the other side of the board. Grab the king and move it **two squares toward the rook**. King e1 to **c1**, rook a1 to **d1**. This is queen-side castling, or big castling.',
      doneText:
        'Both castles done. **King lesson complete.** See you tomorrow.',
      hintText: 'Move your King **two squares** toward the a1 rook.',
      celebrate: true,
      preStepIntro: {
        title: "Let's learn queen-side castling",
        text: 'This is **big castling**. Same idea, other side of the board.',
        bullets: [
          'The king still moves just **two squares**',
          'This time it moves toward the **a1 rook**',
          'The rook lands right next to the king, on **d1**',
        ],
        buttonText: "Let's go!",
        diagram: 'castle-queenside',
      },
    },
  ],
};

const DAY_4_KNIGHT: Lesson = {
  id: 'l1-d4-knight',
  level: 1,
  day: 4,
  title: 'Knight: How the Knight Moves',
  piece: { name: 'knight', glyph: '♞', movement: 'knight' },
  intro: {
    title: 'Knight: How the Knight Moves',
    text: "The Knight moves in an **L-shape**: 2 squares in one direction, then 1 to the side. It's the **only piece that can jump** over other pieces.",
  },
  steps: [
    {
      id: 'teach-l-shape-all-directions',
      kind: 'teach',
      fen: '7k/4p3/2p5/5p2/1p1N4/8/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['d4f5', 'f5e7', 'e7c6', 'c6b4'],
      prompt: 'Collect the pawns',
      introText:
        'Your Knight is on d4. Jump to each pawn. The L-shape can face **any of 8 directions**.',
      successText: "That's it. **Two squares, then one** to the side.",
      doneText:
        "Same **L-shape** every time. Two squares, then one. That's the Knight's signature.",
      hintText:
        'The Knight moves in an **L-shape**: two squares, then one to the side. Follow the arrows.',
    },
    {
      id: 'teach-jump-over',
      kind: 'teach',
      fen: '6k1/8/8/p2p4/1p2p3/3p4/1pp5/N5K1 w - - 0 1',
      orientation: 'w',
      solution: ['a1b3'],
      prompt: 'Find the safe square',
      introText:
        'Every square around the Knight looks blocked. Find the **safe square** anyway.',
      doneText:
        'The Knight ignores traffic. It **jumps over everything**. No other piece can.',
      hintText:
        'The Knight moves in an **L-shape**: two squares, then one to the side. Follow the arrows.',
      jumpGlow: true,
    },
    {
      id: 'teach-zigzag',
      kind: 'teach',
      fen: 'k5N1/4p3/8/5p2/3p4/1p6/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['g8e7', 'e7f5', 'f5d4', 'd4b3'],
      prompt: 'Zigzag across the board',
      introText:
        'Now the Knight zigzags. Every capture faces a **different direction**.',
      successText: "That's it. A **new direction** every jump.",
      doneText:
        'The Knight zigzags like no other piece. The L-shape works in **8 directions**.',
      hintText:
        'The Knight moves in an **L-shape**: two squares, then one to the side. Follow the arrows.',
    },
    {
      id: 'teach-knights-march',
      kind: 'teach',
      fen: '7k/3p4/5p2/2p5/8/1p6/8/N6K w - - 0 1',
      orientation: 'w',
      solution: ['a1b3', 'b3c5', 'c5d7', 'd7f6'],
      prompt: "The Knight's march",
      introText:
        'The Knight starts in the corner. Guide it **across the board**. Four captures.',
      successText: 'The Knight **keeps marching**.',
      doneText: "Corner to corner. 🐴 You've got the **L-shape** down.",
      hintText:
        'Follow the L: two squares then one, or **one then two**. Follow the arrows.',
    },
    {
      id: 'puzzle-warmup',
      kind: 'puzzle',
      fen: '7k/8/8/6p1/8/5N2/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['f3g5'],
      prompt: 'Single capture: warm up',
      introText: 'Test time. **Take the pawn** with the Knight.',
      doneText: 'Got it. **Warm-up done.**',
      hintText:
        "That's not an **L-shape**. Follow the arrows to where the Knight can land.",
    },
    {
      // Dva uzastopna korisnikova poteza bez protivnika - strukturno je
      // 'teach' (forsira potez nazad na belog), iako je u tiketu opisan kao
      // "puzzle" - kind ovde opisuje MEHANIKU poteza, ne UI kategoriju.
      id: 'puzzle-two-captures',
      kind: 'teach',
      fen: '7k/8/8/8/4p3/2p5/8/KN6 w - - 0 1',
      orientation: 'w',
      solution: ['b1c3', 'c3e4'],
      prompt: 'Two captures in sequence',
      introText: 'Two pawns this time. **Plan your route.**',
      successText: 'Good. **One more.**',
      doneText: 'Both pawns. **Route planned right.**',
      hintText:
        "That's not an **L-shape**. Follow the arrows to where the Knight can land.",
    },
    {
      id: 'puzzle-fork',
      kind: 'puzzle',
      fen: '8/8/3K1R2/8/8/2n5/8/7k b - - 0 1',
      orientation: 'b',
      solution: ['c3e4'],
      prompt: 'Find the fork',
      introText: 'One move. Find the **Knight fork**: one jump, two targets.',
      doneText:
        "King and Rook, both attacked. That's a **fork**. 🐴 Knight lesson done, see you tomorrow.",
      hintText:
        "That's not an **L-shape**. Follow the arrows to where the Knight can land.",
      celebrate: true,
    },
  ],
};

const DAY_5_QUEEN: Lesson = {
  id: 'l1-d5-queen',
  level: 1,
  day: 5,
  title: 'Queen: How the Queen Moves',
  piece: { name: 'queen', glyph: '♛', movement: 'queen' },
  intro: {
    title: 'Queen: How the Queen Moves',
    text: "The Queen is the **most powerful piece** on the board. She moves straight and diagonally, in all 8 directions, as far as she likes. She's the **Rook and Bishop combined**.",
  },
  steps: [
    {
      id: 'teach-straight',
      kind: 'teach',
      wrongCaptureText:
        'Wrong pawn. Capture them in an order that lets you take **every pawn in a row**, all the way to the end. Think again ;)',
      fen: 'k7/3p2p1/8/8/3Q4/1p4p1/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['d4d7', 'd7g7', 'g7g3', 'g3b3'],
      prompt: 'Collect the pawns',
      introText: 'Every move must **capture a pawn**. Plan the route ahead.',
      successText: 'Straight line. **Good.**',
      doneText:
        "The Queen moves straight: left, right, up, down. **Like a Rook**, and that's only half of her.",
      hintText:
        'The Queen moves **straight or diagonally**. Every move must capture a pawn, so plan ahead.',
    },
    {
      id: 'teach-diagonal',
      kind: 'teach',
      wrongCaptureText:
        'Wrong pawn. Capture them in an order that lets you take **every pawn in a row**, all the way to the end. Think again ;)',
      fen: 'k7/5p2/6p1/3p4/4Q3/1p6/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['e4d5', 'd5b3', 'b3f7', 'f7g6'],
      prompt: 'Collect the pawns diagonally',
      introText: 'Every move must **capture a pawn**. Plan the route ahead.',
      successText: 'Good. **Diagonal** power.',
      doneText:
        'The Queen also moves diagonally, **like a Bishop**. Queen = Rook + Bishop.',
      hintText:
        'The Queen moves **straight or diagonally**. Check the highlighted squares.',
    },
    {
      id: 'teach-mix',
      kind: 'teach',
      wrongCaptureText:
        'Wrong pawn. Capture them in an order that lets you take **every pawn in a row**, all the way to the end. Think again ;)',
      fen: 'k7/3p4/8/5p2/3Q4/1p3p2/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['d4d7', 'd7f5', 'f5f3', 'f3b3'],
      prompt: 'Mix: every direction',
      introText: 'Every move must **capture a pawn**. Plan the route ahead.',
      successText: "Any direction. **That's the Queen.**",
      doneText:
        'Straight and diagonal, **every direction**. No piece does more.',
      hintText:
        'The Queen moves **straight or diagonally**. Check the highlighted squares.',
    },
    {
      id: 'teach-queens-reign',
      kind: 'teach',
      wrongCaptureText:
        'Wrong pawn. Capture them in an order that lets you take **every pawn in a row**, all the way to the end. Think again ;)',
      fen: 'k7/8/2p2p2/7p/8/5p2/2Q5/7K w - - 0 1',
      orientation: 'w',
      solution: ['c2c6', 'c6f6', 'f6f3', 'f3h5'],
      prompt: "The Queen's reign",
      introText:
        'The Queen starts in the corner. Guide her **across the board**. Every move must capture a pawn.',
      successText: 'Onward, **Your Majesty**.',
      doneText:
        "Up, down, sideways, diagonal. 👑 You've got the **most powerful piece** down.",
      hintText:
        'The Queen moves **straight or diagonally**. Follow the arrows.',
    },
    {
      id: 'puzzle-warmup',
      kind: 'puzzle',
      fen: '6k1/5ppp/7q/8/6Q1/6P1/5P1P/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['g4c8'],
      prompt: 'Checkmate in one',
      introText:
        'Test time, real game. White to play and **checkmate in one**.',
      doneText: 'Checkmate. **Well spotted.**',
      hintText:
        "That's not a **Queen move**. Follow the arrows to where she can go.",
    },
    {
      id: 'puzzle-find-the-mate',
      kind: 'puzzle',
      // beli pesak na e3 zatvara Qf4-c1, pa su i Qe1# i Qa1# mat (chess.js)
      fen: '6k1/5pp1/8/q7/5Q1p/4P3/5PPP/6K1 b - - 0 1',
      orientation: 'b',
      solution: ['a5e1'],
      altMoves: { 0: ['a5a1'] },
      prompt: 'Find the checkmate',
      introText: 'Black to move. Find **mate in one** with the Queen.',
      doneText: 'Checkmate. The **Queen delivers**.',
      hintText:
        "That's not a **Queen move**. Follow the arrows to where she can go.",
    },
    {
      id: 'puzzle-queens-triumph',
      kind: 'puzzle',
      fen: '5rk1/1bp2pp1/1p2q2p/p2p4/P2Q4/1P6/2P2PPP/B4RK1 w - - 0 1',
      orientation: 'w',
      solution: ['d4g7'],
      prompt: "The Queen's triumph",
      introText:
        'This is a real game. White to play, **checkmate in one**. Yes, really.',
      doneText: 'Checkmate. 👑 **Queen lesson done.** See you tomorrow.',
      hintText:
        "That's not a **Queen move**. Follow the arrows to where she can go.",
      celebrate: true,
    },
  ],
};

const DAY_6_PAWN: Lesson = {
  id: 'l1-d6-pawn',
  level: 1,
  day: 6,
  title: 'Pawn: Small but Mighty',
  piece: { name: 'pawn', glyph: '♟', movement: 'pawn' },
  intro: {
    title: 'Pawn: Small but Mighty',
    text: 'The Pawn is the **only piece that can never move backward**. It also has a few **secret rules**. Here they are.',
  },
  steps: [
    {
      id: 'move-one-square',
      kind: 'teach',
      fen: '7k/8/8/8/3P4/8/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['d4d5'],
      prompt: 'Move the pawn forward',
      introText: "This pawn isn't on its starting square. Move it **forward**.",
      doneText: "Right. **One square forward** is the pawn's everyday move.",
      hintText:
        'Only **one square**. This pawn left its starting square, so the two-square bonus is gone.',
      preStepIntro: {
        title: 'Pawn Movement',
        text: "The Pawn moves **straight ahead**. There's a twist, depending on where it stands.",
        bullets: [
          'Normally, it moves just **one square** forward',
          'From its **starting square**, it gets a bonus: **one or two squares**, just this once',
          "After that first move, it's **always one square** forever",
        ],
        buttonText: "Got it, let's go!",
      },
    },
    {
      id: 'move-two-squares',
      kind: 'teach',
      fen: '7k/8/8/8/8/8/3P4/7K w - - 0 1',
      orientation: 'w',
      solution: ['d2d4'],
      prompt: 'Use the bonus: jump two',
      introText: "This pawn hasn't moved yet. Jump it forward **two squares**.",
      doneText: 'Two squares at once. That bonus works **only once**.',
      hintText:
        'Jump **two squares**. This pawn is still on its starting square.',
    },
    {
      id: 'find-free-pawn',
      kind: 'teach',
      fen: '7k/8/8/8/p1p3p1/P1P3P1/4P3/7K w - - 0 1',
      orientation: 'w',
      solution: ['e2e3'],
      altMoves: { 0: ['e2e4'] },
      prompt: 'Find the pawn that can move',
      introText:
        "Three pawns are stuck and can't move. Find the **free pawn** and move it.",
      doneText: 'One square or two, both work. You found the **free pawn**.',
      hintText:
        'This pawn is **blocked**: an enemy piece stands right in front of it. Try another pawn.',
    },
    {
      id: 'diagonal-capture',
      kind: 'teach',
      fen: '7k/8/2p5/3p4/2P5/8/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['c4d5', 'd5c6'],
      prompt: 'Capture both pawns',
      introText: 'Capture **diagonally** right, then diagonally left.',
      successText: 'Good. Now capture diagonally to the **other side**.',
      successTextAlways: true,
      doneText:
        "Left and right, diagonally. That's the pawn's **only way to attack**.",
      hintText:
        "The Pawn can't capture straight ahead. It captures **diagonally**. Check the highlighted squares.",
      preStepIntro: {
        title: 'How the Pawn Captures',
        text: 'The Pawn moves straight, but **captures diagonally**.',
        bullets: [
          'It can capture **one square diagonally forward**, left or right',
          'It can **never** capture straight ahead',
          'No target, no diagonal move. It steps diagonally **only onto an enemy piece**',
        ],
        buttonText: 'Show me!',
      },
    },
    {
      id: 'en-passant',
      kind: 'puzzle',
      fen: '7k/7p/p1p1p1p1/P1P1P1P1/8/8/5K2/8 b - - 0 1',
      orientation: 'w',
      solution: ['h7h5', 'g5h6'],
      prompt: 'Find the en passant capture',
      introText:
        'A black pawn just jumped from h7 to h5. **Now or never**: only one of your pawns can capture it en passant. Which one?',
      doneText:
        "g5×h6. The pawn on h5 is gone and yours lands on h6. That's **en passant**, the strangest move in chess.",
      hintText:
        'This pawn is blocked. En passant only works for the pawn **right beside** the black pawn that just jumped.',
      preStepIntro: {
        title: 'En Passant: the Secret Capture',
        text: "The pawn's strangest rule: a **capture nobody expects**.",
        bullets: [
          'If an enemy pawn jumps **two squares** and lands right beside yours, you can capture it **as if it only moved one**',
          'You can only do this **immediately**, on your very next move',
          'Wait even one move and the chance is **gone forever**',
        ],
        buttonText: 'Got it!',
      },
    },
    {
      id: 'promotion',
      kind: 'teach',
      fen: '7k/4P3/8/8/8/8/8/5K2 w - - 0 1',
      orientation: 'w',
      solution: ['e7e8q'],
      prompt: 'Promote to a Queen',
      introText:
        'The pawn is one step from transforming. Move it to the **last rank** and choose a Queen.',
      doneText:
        'Pawn to Queen. ♟️→♛ From the **weakest piece to the strongest** in one move.',
      nonQueenPromotionText:
        "Good, that's a legal move. Still, the **Queen** is always the strongest choice. Promote to a Queen.",
      requireExactPromotion: true,
      hintText: 'The Pawn only moves forward. Get it to the **last rank**.',
      preStepIntro: {
        title: "Promotion: The Pawn's Transformation",
        text: 'When a pawn reaches the last rank, it **transforms** into a new piece.',
        bullets: [
          'You can choose: **Queen**, Rook, Bishop, or Knight',
          "⭐ Almost always choose the **Queen**. She's the most powerful",
          'This is how the weakest piece becomes the strongest, in a single move',
        ],
        buttonText: "Let's try it!",
      },
    },
    {
      id: 'puzzle-movement',
      kind: 'puzzle',
      fen: '7k/8/8/8/4P3/8/8/5K2 w - - 0 1',
      orientation: 'w',
      solution: ['e4e5'],
      prompt: 'How far can it go?',
      introText:
        "Test time. Each puzzle checks one rule. This pawn isn't on e2. **How far** can it go?",
      doneText: 'Right. **One square.**',
      hintText:
        'This pawn is not on its starting square. The bonus only works from **e2 or e7**. From here, one square.',
    },
    {
      id: 'puzzle-capture',
      kind: 'puzzle',
      fen: '7k/8/8/8/3pp3/4P3/8/5K2 w - - 0 1',
      orientation: 'w',
      solution: ['e3d4'],
      prompt: 'Find the capture',
      introText:
        'This pawn is blocked straight ahead. It can still **capture diagonally**.',
      doneText: 'Diagonal capture. The **only way** a pawn attacks.',
      hintText:
        "The Pawn can't capture straight ahead. Capturing is **always diagonal**.",
    },
    {
      id: 'puzzle-en-passant',
      kind: 'puzzle',
      fen: '7k/4p3/3p4/3P4/8/8/5K2/8 b - - 0 1',
      orientation: 'w',
      solution: ['e7e5', 'd5e6'],
      prompt: 'En passant: now or never',
      introText:
        'The black pawn just jumped from e7 to e5. Your pawn on d5 is blocked. **En passant** is the only option.',
      doneText:
        'd5×e6. The black pawn disappears and yours lands behind it. **En passant**, caught in the act.',
      hintText:
        'd6 is blocked. Look at the black pawn on **e5**. It just jumped two squares.',
    },
    {
      id: 'puzzle-promotion',
      kind: 'puzzle',
      fen: '7k/3P4/8/8/8/8/8/5K2 w - - 0 1',
      orientation: 'w',
      solution: ['d7d8q'],
      prompt: 'One step from transformation',
      introText: 'The pawn is on d7, **one step** from becoming a Queen.',
      doneText: 'Promoted. ♟️ **Pawn lesson done.** See you tomorrow.',
      nonQueenPromotionText:
        "Good, that's a legal move. Still, the **Queen** is always the strongest choice. Promote to a Queen.",
      requireExactPromotion: true,
      hintText:
        'The Pawn only moves forward. Get it to the **last rank** and choose your piece.',
      celebrate: true,
    },
  ],
};

const STARTING_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w - - 0 1';

// Prazna tabla sa jednom damom na a1 - "univerzalni markr" za red/kolonu/
// dijagonalu zadatak (dama moze da klizi u sva tri pravca, geometrijski
// tacno, iako legalnost ovde uopste nije relevantna - ChessFENBoard ne
// proverava sahovska pravila, poredimo samo string potez sa `solution`).
const LINE_TASK_FEN = '8/8/3k4/8/8/4K3/8/Q7 w - - 0 1';

const DAY_8_PIECE_VALUES: Lesson = {
  id: 'l1-d8-piece-values',
  level: 1,
  day: 8,
  title: 'Piece Values',
  piece: {
    name: 'piece values',
    glyph: '🧮',
    movement: 'numbers',
  },
  intro: {
    title: 'Piece Values',
    text: "Chess has a little math in it. Simple math. Every piece has a **point value**, like a score, and you add them up. That tells you if a **trade is a good deal**. You guess each value, I tell you if you're right. 🎯",
  },
  scoreSummary: {
    // Rezime se racuna na osnovu Phase 2 (9 "mixed position" potpitanja,
    // brojanje materijala, koja dolaze posle sredisnjeg popup-a) - to su
    // "pravi" primeri, ne Phase 1 recall kviz o pojedinacnim figurama.
    stepIds: [
      'mixed1-white',
      'mixed1-black',
      'mixed1-verdict',
      'mixed2-black',
      'mixed2-white',
      'mixed2-verdict',
      'mixed3-white',
      'mixed3-black',
      'mixed3-verdict',
    ],
    tiers: [
      {
        min: 9,
        title: 'Chess mathematician',
        text: 'Nothing gets **past you**.',
      },
      {
        min: 7,
        title: 'Almost there',
        text: "A bit more practice and it's **perfect**.",
      },
      {
        min: 4,
        title: 'Good start',
        text: 'Check the **table** one more time and try again.',
      },
      {
        min: 0,
        title: 'Not yet',
        text: 'Piece values are easy to learn. Give it **another shot**.',
      },
    ],
  },
  steps: [
    {
      id: 'value-pawn',
      kind: 'quiz',
      fen: '7k/8/8/8/8/8/4P3/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'How much is a Pawn worth?',
      introText:
        'Start with the humblest piece: the **pawn**. ♟️ How much is one pawn worth?',
      quizOptions: ['1 point', '2 points', '3 points', '5 points'],
      quizCorrectIndex: 0,
      quizExplanation:
        'Correct. A pawn is worth **1 point**. Small, and you have 8 of them. Reach the other end and it **becomes a queen**. 👑',
      quizExplanationWrong:
        "The pawn is the weakest piece: **1 point**. Don't underestimate it. You have 8, and they can become queens. 👑",
      doneText: 'A pawn is worth **1 point**. Small, and there are 8 of them.',
      hintText: '',
    },
    {
      id: 'value-knight',
      kind: 'quiz',
      fen: '7k/8/8/8/8/8/4N3/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'How much is a Knight worth?',
      introText:
        'The **knight**. 🐴 It jumps in an L-shape and leaps over pieces. How much is it worth?',
      quizOptions: ['1 point', '2 points', '3 points', '5 points'],
      quizCorrectIndex: 2,
      quizExplanation:
        "Correct. The knight is worth **3 points**. It's the only piece that **jumps over others**.",
      quizExplanationWrong:
        'The knight is worth **3 points**. More than a pawn, less than a rook or queen. Its secret weapon: it **jumps over others**. 🐴',
      doneText:
        "The knight is worth **3 points**, and it's the only piece that jumps.",
      hintText: '',
    },
    {
      id: 'value-bishop',
      kind: 'quiz',
      fen: '7k/8/8/8/8/8/4B3/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'How much is a Bishop worth?',
      introText:
        'The **bishop**. ⚡ It slides along diagonals, fast and far. How much is it worth?',
      quizOptions: ['1 point', '3 points', '5 points', '7 points'],
      quizCorrectIndex: 1,
      quizExplanation:
        'Correct. The bishop is worth **3 points**, same as the knight. Same value, different style: the knight jumps, the bishop glides.',
      quizExplanationWrong:
        'The bishop is worth **3 points**, same as the knight. They are "value twins": same score, different moves.',
      doneText:
        'The bishop is worth **3 points**, same as the knight. The "value twins".',
      hintText: '',
    },
    {
      id: 'value-rook',
      kind: 'quiz',
      fen: '7k/8/8/8/8/8/4R3/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'How much is a Rook worth?',
      introText:
        'The **rook**. 🏰 It controls entire rows and columns. How many points is it worth?',
      quizOptions: ['3 points', '4 points', '5 points', '7 points'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Correct. The rook is worth **5 points**, more than a knight or bishop. Trade a knight for a rook and you **win the exchange**. ♜',
      quizExplanationWrong:
        'The rook is worth **5 points**, more than a knight or bishop. Getting a rook for one of them is called **winning the exchange**. ♜',
      doneText: 'The rook is worth **5 points**, more than a knight or bishop.',
      hintText: '',
    },
    {
      id: 'value-king',
      kind: 'quiz',
      fen: '7k/8/8/8/8/8/8/4K3 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'How much is the King worth?',
      introText: 'The **king**. 👑 How much is it worth?',
      quizOptions: [
        '5 points',
        '9 points',
        '10 points',
        "No price. It's worth everything",
      ],
      quizCorrectIndex: 3,
      quizExplanation:
        'Exactly. The king is **priceless**. ∞ Lose the king and you **lose the game**. It can never be traded. 👑',
      quizExplanationWrong:
        "The king has no point value. It's worth **∞**, because when the king falls, the **game is over**. It can fight, never be traded. 👑",
      doneText: 'The king is **priceless**. Lose it and you lose the game.',
      hintText: '',
    },
    {
      id: 'value-queen',
      kind: 'quiz',
      fen: '7k/8/8/8/8/8/4Q3/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'How much is the Queen worth?',
      introText:
        'Last one: the **queen**. ⭐ Any direction, any number of squares. How many points is she worth?',
      quizOptions: ['5 points', '7 points', '9 points', '12 points'],
      quizCorrectIndex: 2,
      quizExplanation:
        "Correct. 🎉 The queen is worth **9 points**. That's nine pawns, almost two rooks, or three knights. That's why everyone **guards the queen**.",
      quizExplanationWrong:
        'The queen is worth **9 points**, the most of any piece. Lose her and you **lose 9 points** at once. 🛡️',
      doneText: 'The queen is worth **9 points**, the most of any piece.',
      hintText: '',
    },
    {
      id: 'mixed1-white',
      kind: 'quiz',
      fen: '7k/8/8/3n1n2/8/4B3/4R3/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: "Mixed Position 1: White's material",
      introText:
        'White has a rook and a bishop. Black has two knights. How many points does **white** have?',
      quizOptions: ['6 points', '7 points', '8 points', '9 points'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Correct. Rook (5) + Bishop (3) = **8 points** for white. ✅ Now black.',
      quizExplanationWrong:
        "Rook = 5, Bishop = 3. Together that's **8 points**. Now black.",
      doneText: 'White has **8 points**: Rook (5) + Bishop (3).',
      hintText: '',
      preStepIntro: {
        title: 'Piece Values: Quick Recap',
        text: 'All values in one place. Next, the real challenge: **add it all up** on the board. 🧮',
        bullets: [
          '♟️ **Pawn**: 1 point',
          '🐴 **Knight**: 3 points',
          '⚡ **Bishop**: 3 points',
          '🏰 **Rook**: 5 points',
          '⭐ **Queen**: 9 points',
          '👑 **King**: ∞ (never traded)',
        ],
        buttonText: 'Ready',
      },
    },
    {
      id: 'mixed1-black',
      kind: 'quiz',
      fen: '7k/8/8/3n1n2/8/4B3/4R3/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: "Mixed Position 1: Black's material",
      introText: "Black has **two knights**. What's the total?",
      quizOptions: ['3 points', '5 points', '6 points', '8 points'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Correct. Knight (3) + Knight (3) = **6 points** for black. ✅ White 8, black 6.',
      quizExplanationWrong:
        'Knight + knight = 3 + 3 = **6 points** for black. White 8, black 6.',
      doneText: 'Black has **6 points**: Knight (3) + Knight (3).',
      hintText: '',
    },
    {
      id: 'mixed1-verdict',
      kind: 'quiz',
      fen: '7k/8/8/3n1n2/8/4B3/4R3/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Mixed Position 1: Who is ahead?',
      introText: 'White has 8, black has 6. **Who is ahead?**',
      quizOptions: ['White is winning', 'Black is winning', "It's equal"],
      quizCorrectIndex: 0,
      quizExplanation:
        'Correct. 🎉 White is **2 points ahead**. That is called a **material advantage**. ♟️',
      quizExplanationWrong:
        'White 8, black 6. White is ahead by **2 points**: a material advantage. 🧮',
      doneText: 'White is ahead by 2 points: a **material advantage**.',
      hintText: '',
    },
    {
      id: 'mixed2-black',
      kind: 'quiz',
      fen: '7k/8/3r4/8/5b2/8/2Q5/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: "Mixed Position 2: Black's material",
      introText:
        'Next position. 👀 White has a queen. Black has a rook and a bishop. How many points does **black** have?',
      quizOptions: ['6 points', '7 points', '8 points', '10 points'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Correct. Rook (5) + Bishop (3) = **8 points** for black. ✅ Now white.',
      quizExplanationWrong:
        'Rook (5) + Bishop (3) = **8 points** for black. Now white.',
      doneText: 'Black has **8 points**: Rook (5) + Bishop (3).',
      hintText: '',
    },
    {
      id: 'mixed2-white',
      kind: 'quiz',
      fen: '7k/8/3r4/8/5b2/8/2Q5/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: "Mixed Position 2: White's material",
      introText: 'White only has a **queen**. How much is that worth?',
      quizOptions: ['5 points', '7 points', '9 points', '12 points'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Right. Queen = **9 points**. ✅ White 9, black 8. Close.',
      quizExplanationWrong: 'Queen = **9 points**. White 9, black 8. Close.',
      doneText: 'White has **9 points**, all in the queen.',
      hintText: '',
    },
    {
      id: 'mixed2-verdict',
      kind: 'quiz',
      fen: '7k/8/3r4/8/5b2/8/2Q5/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Mixed Position 2: Who is ahead?',
      introText: 'White has 9, black has 8. **Who is ahead?**',
      quizOptions: [
        'White is winning',
        'Black is winning',
        "It's almost equal",
      ],
      quizCorrectIndex: 0,
      quizExplanation:
        'Correct. White is ahead by **1 point**. Small, and real. A queen outweighs a **rook + bishop**. 👑',
      quizExplanationWrong:
        'White 9, black 8. White is ahead, barely. Queen (9) > Rook + Bishop (8). **1 point** is still an advantage.',
      doneText:
        'White is ahead by **1 point**. A queen edges out a rook + bishop.',
      hintText: '',
    },
    {
      id: 'mixed3-white',
      kind: 'quiz',
      fen: '7k/1p6/8/8/4R3/8/2PP4/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: "Mixed Position 3: White's material",
      introText:
        "Last position, now with pawns. Each pawn is **1 point**. 🎯 White has a rook and two pawns. What's the total?",
      quizOptions: ['5 points', '6 points', '7 points', '8 points'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Correct. Rook (5) + Pawn (1) + Pawn (1) = **7 points**. ✅ Now black.',
      quizExplanationWrong:
        'Rook (5) + Pawn (1) + Pawn (1) = **7 points** for white. Now black.',
      doneText: 'White has **7 points**: Rook (5) + Pawn (1) + Pawn (1).',
      hintText: '',
    },
    {
      id: 'mixed3-black',
      kind: 'quiz',
      fen: '7k/1p6/8/8/4R3/8/2PP4/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: "Mixed Position 3: Black's material",
      introText: 'Black only has **one pawn**. How much is that worth?',
      quizOptions: ['0 points', '1 point', '2 points', '3 points'],
      quizCorrectIndex: 1,
      quizExplanation: 'Correct. One pawn = **1 point**. ✅ White 7, black 1.',
      quizExplanationWrong: 'One pawn = **1 point**. White 7, black 1.',
      doneText: 'Black has just **1 point**, a single pawn.',
      hintText: '',
    },
    {
      id: 'mixed3-verdict',
      kind: 'quiz',
      fen: '7k/1p6/8/8/4R3/8/2PP4/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Mixed Position 3: Who is ahead?',
      introText: 'White has 7, black has 1. **Who is ahead?**',
      quizOptions: [
        'White is winning by a lot',
        'Black is winning',
        "It's equal",
      ],
      quizCorrectIndex: 0,
      quizExplanation:
        'Correct. 🏆 White is **6 points** ahead. That is huge. In a real game, white almost always wins from here. The points tell you **who is ahead**, no guessing. 🧮',
      quizExplanationWrong:
        'White 7, black 1. White is winning **by a lot**: 6 points ahead. 🧮',
      doneText:
        "⭐ Piece values, done. Pawn = 1, Knight/Bishop = 3, Rook = 5, Queen = 9, King = ∞. Count both sides: more points means a **material advantage**. Chess isn't only math. **Position matters** too.",
      hintText: '',
      celebrate: true,
    },
  ],
};

const DAY_7_HISTORY: Lesson = {
  id: 'l1-d7-history',
  level: 1,
  day: 7,
  title: 'The History of Chess',
  piece: {
    name: 'history',
    glyph: '📜',
    movement: 'static',
    bannerText: 'Chess History Time',
  },
  intro: {
    title: 'The History of Chess',
    text: 'Meet the game itself. A few **facts from history**, then a quick **board challenge**.',
  },
  steps: [
    {
      id: 'quiz-origin',
      kind: 'quiz',
      quizDimBoard: true,
      fen: STARTING_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Question 1: Origin of Chess',
      introText: 'Where did chess **originate**?',
      quizOptions: ['China', 'Persia', 'India', 'Egypt'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Chess traces back to **India**, where a game called **Chaturanga** appeared around the 6th century, during the Gupta Empire. From India it spread to Persia, then to the Arab world and Europe.',
      doneText:
        'Chess traces back to **India**, around the 6th century, as a game called Chaturanga.',
      hintText: '',
    },
    {
      id: 'quiz-original-name',
      kind: 'quiz',
      quizDimBoard: true,
      fen: STARTING_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Question 2: Original Name',
      introText: 'What was chess **originally called**?',
      quizOptions: ['Chaturanga', 'Vizier', 'Sultania', 'Shahinshah'],
      quizCorrectIndex: 0,
      quizExplanation:
        'In Sanskrit, "chaturanga" means **"four divisions of the army"**: infantry, cavalry, elephants and chariots. Those were the first four types of pieces. Through Persia it reached the Arabs as **"shatranj"**, because Arabic has no "ch" or "ng" sounds.',
      doneText:
        '"Chaturanga" means **"four divisions of the army"** in Sanskrit.',
      hintText: '',
    },
    {
      id: 'quiz-checkmate',
      kind: 'quiz',
      quizDimBoard: true,
      fen: STARTING_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Question 3: What Checkmate Really Means',
      introText: 'What does **"checkmate"** actually mean?',
      quizOptions: [
        '"The king has escaped"',
        '"The king is trapped / has no way out"',
        '"The king is captured"',
        '"The king changes places"',
      ],
      quizCorrectIndex: 1,
      quizExplanation:
        'It comes from the Persian **"Shah Mat"**: "shah" means king, "mat" means helpless, **trapped, with no escape**. People later read it as "the king is dead". The accurate meaning is a king with no way out. That\'s why the king is never actually captured: the game ends the moment there\'s no escape.',
      doneText:
        '"Shah Mat" means the king is **trapped, with no escape**. That\'s checkmate.',
      hintText: '',
    },
    {
      id: 'quiz-squares',
      kind: 'quiz',
      quizDimBoard: true,
      fen: STARTING_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Question 4: Number of Squares',
      introText: 'How many **squares** does a chessboard have?',
      quizOptions: ['32', '100', '64', '81'],
      quizCorrectIndex: 2,
      quizExplanation:
        'The board has 8 rows and 8 columns: 8×8 = **64 squares**, alternating light and dark.',
      doneText:
        'The board has 8×8 = **64 squares**, alternating light and dark.',
      hintText: '',
    },
    {
      id: 'quiz-pieces',
      kind: 'quiz',
      quizDimBoard: true,
      fen: STARTING_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Question 5: Number of Pieces',
      introText: 'How many **pieces** does each player start with?',
      quizOptions: ['8', '12', '16', '20'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Each player starts with 8 pawns and 8 other pieces (2 rooks, 2 knights, 2 bishops, a queen and a king): **16 in total**.',
      doneText: 'Each player starts with **16 pieces**: 8 pawns and 8 others.',
      hintText: '',
    },
    {
      id: 'quiz-four-players',
      kind: 'quiz',
      quizDimBoard: true,
      fen: STARTING_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Question 6: Players in the Earliest Version',
      introText:
        'How many **players** took part when chess was first invented?',
      quizOptions: ['2', '3', '4', '6'],
      quizCorrectIndex: 2,
      quizExplanation:
        'The earliest known version in India, **Chaturaji** ("four kings"), was played by **four people**, each with an army, moves decided by dice. The two-player game came later.',
      doneText:
        'The earliest version, Chaturaji ("four kings"), was played by **four people** at once.',
      hintText: '',
    },
    {
      id: 'quiz-setup',
      kind: 'quiz',
      quizDimBoard: true,
      fen: STARTING_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Question 7: Correctly Set Up Board',
      introText: 'The board is **set up correctly** when:',
      quizOptions: [
        "There's a light square in the bottom-left corner",
        "There's a dark square in the bottom-left corner",
        "It doesn't matter, any square works",
        'The queen is always on a dark square regardless of the corner',
      ],
      quizCorrectIndex: 1,
      quizExplanation:
        'The rule: **dark corner on the left**. Your bottom-left square must be dark. It stops the most common beginner mistake: a board set up backwards.',
      doneText: 'The rule to remember: **dark corner on the left**.',
      hintText: '',
    },
    {
      id: 'mark-a-row',
      kind: 'teach',
      fen: LINE_TASK_FEN,
      orientation: 'w',
      solution: ['a1h1'],
      revealPath: true,
      prompt: 'Mark one row',
      introText:
        'Drag the Queen straight across the board, **same number** the whole way. From a1 to h1.',
      doneText: "That's a **row**: 8 squares running left to right.",
      hintText:
        'A row runs left to right, all on the **same number**. Follow the arrow.',
      preStepIntro: {
        title: 'Row, File, Diagonal',
        text: 'The board has **three basic lines**. Here they are.',
        bullets: [
          '**Row (rank)**: 8 squares running left to right, numbered 1-8',
          '**File**: 8 squares running bottom to top, labeled a-h',
          '**Diagonal**: same-colored squares running corner to corner',
        ],
        buttonText: "Let's try it",
      },
    },
    {
      id: 'mark-a-file',
      kind: 'teach',
      fen: LINE_TASK_FEN,
      orientation: 'w',
      solution: ['a1a8'],
      revealPath: true,
      prompt: 'Mark one file',
      introText:
        'Now drag the Queen straight up the board, **same letter** the whole way. From a1 to a8.',
      doneText:
        "That's a **file**: 8 squares running bottom to top, same letter.",
      hintText:
        'A file runs up and down, all on the **same letter**. Follow the arrow.',
    },
    {
      id: 'mark-a-diagonal',
      kind: 'teach',
      fen: LINE_TASK_FEN,
      orientation: 'w',
      solution: ['a1h8'],
      revealPath: true,
      prompt: 'Mark one diagonal',
      introText:
        'Last one. Drag the Queen along a diagonal: **corner to corner**, same-colored squares.',
      doneText:
        "That's a **diagonal**: same-colored squares, corner to corner.",
      hintText:
        'A diagonal cuts across the board, **corner to corner**. Follow the arrow.',
      celebrate: true,
    },
  ],
};

// Boje za Day 9 "Checkmate vs Stalemate" board highlight (quizBoardHighlight) -
// isti znacaj svuda u lekciji: roze = napad/pokriveno polje bez bekstva,
// cilibar/amber = blokirano sopstvenom figurom, plava = odbrana (figura brani figuru).
const CVS_ATTACK = '#f2358d';
const CVS_BLOCKED = '#f59e0b';
const CVS_PROTECT = '#11C6D1';

const DAY_9_CHECKMATE_VS_STALEMATE: Lesson = {
  id: 'l1-d9-checkmate-vs-stalemate',
  level: 1,
  day: 9,
  title: 'Checkmate vs Stalemate',
  piece: {
    name: 'checkmate vs stalemate',
    glyph: '♚',
    movement: 'static',
    bannerText: 'Checkmate or Stalemate?',
  },
  intro: {
    title: 'Checkmate vs Stalemate',
    text: 'Two endings confuse beginners most: **Checkmate** and **Stalemate**. They look similar. One is a **win**, the other a **draw**. Real positions below.',
  },
  steps: [
    // ---------- Part A - Learn & Recognize (4 positions) ----------
    {
      id: 'a1-backrank-mate',
      kind: 'quiz',
      fen: '3R2k1/5ppp/8/8/8/8/8/6K1 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Is this Checkmate, Stalemate, or Neither?',
      introText:
        "Look at Black's king on g8. Check **every square** it could move to before you decide.",
      quizOptions: ['Checkmate', 'Stalemate', 'Neither'],
      quizCorrectIndex: 0,
      quizExplanation:
        "This is **Checkmate**. The rook on d8 checks the king on g8. f8 and h8 are covered by the same rook, and f7, g7, h7 are blocked by **Black's own pawns**. No escape, no block, no capture: game over.",
      extraHintText:
        "Look at the king's **escape squares**. Are they all blocked or covered?",
      quizBoardHighlight: {
        arrows: [{ from: 'd8', to: 'g8', color: CVS_ATTACK }],
        squares: [
          { square: 'f8', color: CVS_ATTACK },
          { square: 'h8', color: CVS_ATTACK },
          { square: 'f7', color: CVS_BLOCKED },
          { square: 'g7', color: CVS_BLOCKED },
          { square: 'h7', color: CVS_BLOCKED },
        ],
      },
      doneText: 'This is **Checkmate**. The king had nowhere to go.',
      hintText: '',
    },
    {
      id: 'a2-kiss-of-death',
      kind: 'quiz',
      fen: '6k1/6Q1/6K1/8/8/8/8/8 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Is this Checkmate, Stalemate, or Neither?',
      introText:
        'The white queen just moved right next to the black king. Can the king **capture it, block it, or run**?',
      quizOptions: ['Checkmate', 'Stalemate', 'Neither'],
      quizCorrectIndex: 0,
      quizExplanation:
        "This is **Checkmate**. The queen on g7, protected by her king, gives check, and every square around the black king is covered. It's called the **Kiss of Death**: the queen sits right next to the king she mates.",
      extraHintText:
        'Check every square around the black king. Is **even one** safe?',
      quizBoardHighlight: {
        arrows: [
          { from: 'g7', to: 'g8', color: CVS_ATTACK },
          { from: 'g6', to: 'g7', color: CVS_PROTECT },
        ],
        squares: [
          { square: 'f8', color: CVS_ATTACK },
          { square: 'h8', color: CVS_ATTACK },
          { square: 'f7', color: CVS_ATTACK },
          { square: 'h7', color: CVS_ATTACK },
        ],
      },
      doneText: 'This is **Checkmate**: the Kiss of Death pattern.',
      hintText: '',
    },
    {
      id: 'a3-queen-stalemate',
      kind: 'quiz',
      fen: '7k/5K2/6Q1/8/8/8/8/8 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Is this Checkmate, Stalemate, or Neither?',
      introText:
        "Look carefully. Is Black's king **in check** right now? Always check that first.",
      quizOptions: ['Checkmate', 'Stalemate', 'Neither'],
      quizCorrectIndex: 1,
      quizExplanation:
        "This is **Stalemate**: a draw, not a win. Black's king is not in check and has no legal move. g8, g7 and h7 are all covered. No legal move and no check means an instant draw. It's the most common way winning players **throw away a win**.",
      extraHintText:
        'First: is the king **in check**? Then: does it have **any legal square**?',
      quizBoardHighlight: {
        arrows: [
          { from: 'g6', to: 'g8', color: CVS_ATTACK },
          { from: 'g6', to: 'h7', color: CVS_ATTACK },
          { from: 'f7', to: 'g7', color: CVS_ATTACK },
        ],
        squares: [
          { square: 'g8', color: CVS_ATTACK },
          { square: 'g7', color: CVS_ATTACK },
          { square: 'h7', color: CVS_ATTACK },
        ],
      },
      doneText: 'This is **Stalemate**: no check, no moves, a draw.',
      hintText: '',
    },
    {
      id: 'a4-pawn-stalemate',
      kind: 'quiz',
      fen: 'k7/p1K5/P7/8/8/8/8/8 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Is this Checkmate, Stalemate, or Neither?',
      introText:
        "Check **both** of Black's pieces, not just the king. Does either one have a legal move?",
      quizOptions: ['Checkmate', 'Stalemate', 'Neither'],
      quizCorrectIndex: 1,
      quizExplanation:
        "Also **Stalemate**. b7 and b8 are covered by White's king. a7 holds Black's own pawn, blocked by the pawn on a6. No check, no legal moves. In real games, **your own pawns** can trap your own king like this.",
      extraHintText:
        'Look at every Black piece. Does the **pawn** have a move? Does the king?',
      quizBoardHighlight: {
        arrows: [
          { from: 'c7', to: 'b7', color: CVS_ATTACK },
          { from: 'c7', to: 'b8', color: CVS_ATTACK },
        ],
        squares: [
          { square: 'b7', color: CVS_ATTACK },
          { square: 'b8', color: CVS_ATTACK },
          { square: 'a7', color: CVS_BLOCKED },
          { square: 'a6', color: CVS_BLOCKED },
        ],
      },
      doneText: 'This is **Stalemate**. The black pawn trapped its own king.',
      hintText: '',
    },
    // ---------- Part B - Play It (2 tasks) ----------
    {
      id: 'b1-find-checkmate',
      kind: 'puzzle',
      fen: 'r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1',
      orientation: 'b',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'a8a1',
      preStepIntro: {
        title: 'Part B: Play It',
        text: 'Your turn. You get a position and **find the move yourself**.',
      },
      prompt: 'Find the checkmate',
      introText: 'Black to move. Find **checkmate in one**.',
      doneText:
        'Checkmate. The white king is boxed in by its own pawns, and your rook mates on the **back rank**.',
      extraHintText:
        "The pawns on f2, g2 and h2 aren't protection here. **They're a trap.** Which file is open for your rook?",
      hintText: "That's not **checkmate** yet. Try again.",
    },
    {
      id: 'b2-find-stalemate',
      kind: 'puzzle',
      fen: '7k/5K2/Q7/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'stalemate',
      hintMove: 'a6g6',
      prompt: 'Find the stalemate',
      introText:
        'Heads up: stalemate turns a **winning position into a draw**. You learn it here so you can **avoid it**. White to move, way ahead in material. Find the queen move that would stalemate Black.',
      doneText:
        "That's Stalemate. No check, zero legal moves, instant draw. White was winning and this move **throws the win away**. Now you know the move to avoid.",
      extraHintText:
        'Stalemate = no legal moves and **no check**. Find the square where the queen covers **g7, g8 and h7** at once without giving check.',
      hintText: 'Not a **stalemate** yet. Try again.',
    },
    // ---------- Part C - Chat Quiz with the AI Coach (3 positions) ----------
    {
      id: 'c1-neither',
      kind: 'quiz',
      fen: '4k3/8/4K3/8/8/8/8/8 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Checkmate, Stalemate, or Neither?',
      introText: 'Black to move. Checkmate, Stalemate, or **Neither**?',
      quizOptions: ['Checkmate', 'Stalemate', 'Neither'],
      quizCorrectIndex: 2,
      quizExplanation:
        "Exactly. Black's king can go to **d8**. Not stuck, not in check. A normal position.",
      quizExplanationWrong:
        'Look again. Is the black king **in check**? Does it have anywhere to go?',
      extraHintText: 'Check the **d8** square.',
      doneText: "That's **Neither**. A normal, ongoing position.",
      hintText: '',
    },
    {
      id: 'c2-ladder-mate',
      kind: 'quiz',
      fen: '1R5k/R7/8/8/8/8/8/6K1 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Checkmate, Stalemate, or Neither?',
      introText: "Next one. **What's happening** here?",
      quizOptions: ['Checkmate', 'Stalemate', 'Neither'],
      quizCorrectIndex: 0,
      quizExplanation:
        'Correct. This is a **ladder mate**: two rooks climbing the board, cutting off the king rank by rank.',
      quizExplanationWrong:
        'Look at both rooks. One covers the **7th rank**, the other checks on the 8th. Any square left?',
      extraHintText:
        'Count the squares next to the black king. **Who covers each one?**',
      doneText: "That's **Checkmate**: a ladder mate.",
      hintText: '',
    },
    {
      id: 'c3-rook-stalemate',
      kind: 'quiz',
      fen: '5K1k/R7/8/8/8/8/8/8 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Checkmate, Stalemate, or Neither?',
      introText: 'Last one. The **trickiest** of the three.',
      quizOptions: ['Checkmate', 'Stalemate', 'Neither'],
      quizCorrectIndex: 1,
      quizExplanation:
        "Exactly. Black's king isn't in check, and every square is covered. A **draw**, even though White is clearly stronger.",
      quizExplanationWrong:
        'Check first: is the king **in check**? If not, and it has no moves, what does that mean?',
      extraHintText: 'Is the black king **in check** right now? Look closely.',
      doneText:
        'Checkmate is a **win**. Stalemate is a **draw**, no matter the material. Knowing the difference saves you points. See you next lesson.',
      hintText: '',
      celebrate: true,
    },
  ],
};

// Boje za Day 10 "Checkmate Patterns" board highlight (quizBoardHighlight) -
// isti semantika kao Day 9: roze = napad/pokriveno polje bez bekstva,
// cilibar/amber = blokirano sopstvenom figurom, plava = odbrana.
const CM_ATTACK = '#f2358d';
const CM_BLOCKED = '#f59e0b';
const CM_PROTECT = '#11C6D1';

const DAY_10_CHECKMATE_PATTERNS: Lesson = {
  id: 'l1-d10-checkmate-patterns',
  level: 1,
  day: 10,
  title: 'Checkmate Patterns',
  piece: {
    name: 'checkmate patterns',
    glyph: '♛',
    movement: 'static',
    bannerText: 'Checkmate Patterns',
  },
  intro: {
    title: 'Checkmate Patterns',
    text: "Checkmate **ends the game**: the king is in check and can't escape, block, or capture. Today, **5 different pieces** deliver it, even the smallest one.",
  },
  introSteps: [
    {
      text: "Checkmate **ends the game**: the king is in check and can't escape, block, or capture. Today, **5 different pieces** deliver it, even the smallest one.",
      buttonText: 'Start',
    },
  ],
  // Svih 8 pozicija (Position 1-5 + Bonus 1-3) su tematski razlicite,
  // pojedinacno imenovane vezbe - svaka dobija SVOJ segment na progress
  // traci, da pogresan pokusaj na jednoj ne oboji ostale.
  flatProgressSegments: true,
  steps: [
    // ---------- Part 1 - Watch & Learn (2 static positions) ----------
    {
      id: 't1-queen-rook-mate',
      kind: 'quiz',
      fen: '4Q1k1/5ppp/8/8/8/8/8/4R1K1 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Example 1: Queen & Rook',
      introText:
        "This is what checkmate looks like. The queen on e8 checks along the **back rank**, and the rook behind her means she **can't be captured**. f8 and h8 are covered, and Black's own pawns block the rest. No escape.",
      quizBoardHighlight: {
        arrows: [
          { from: 'e8', to: 'g8', color: CM_ATTACK },
          { from: 'e1', to: 'e8', color: CM_PROTECT },
        ],
        squares: [
          { square: 'f8', color: CM_ATTACK },
          { square: 'h8', color: CM_ATTACK },
          { square: 'f7', color: CM_BLOCKED },
          { square: 'g7', color: CM_BLOCKED },
          { square: 'h7', color: CM_BLOCKED },
        ],
      },
      doneText:
        "That's checkmate: **no escape, no block, no capture**. The king is never actually captured. The game ends right here.",
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 't2-ladder-mate',
      kind: 'quiz',
      fen: '6k1/8/8/8/8/8/r7/1r5K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Example 2: Ladder Mate',
      introText:
        "Now White's king is in trouble. The rook on b1 checks on the back rank, and the rook on a2 **seals off the escape**. Two rooks as a team. Checkmate.",
      quizBoardHighlight: {
        arrows: [
          { from: 'b1', to: 'h1', color: CM_ATTACK },
          { from: 'a2', to: 'h2', color: CM_ATTACK },
        ],
        squares: [
          { square: 'g1', color: CM_ATTACK },
          { square: 'g2', color: CM_ATTACK },
          { square: 'h2', color: CM_ATTACK },
        ],
      },
      doneText: 'Two rooks, **ladder mate**. Textbook.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    // ---------- Part 2 - Find the Checkmate (5 interactive positions) ----------
    {
      id: 'position-1-queen-mate',
      kind: 'puzzle',
      fen: '6k1/1Q6/6K1/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'b7g7',
      prompt: 'Find the checkmate: Queen',
      introText:
        'Your queen and king **team up** to trap the enemy king. Find mate in one.',
      extraHintText:
        'Put your queen right next to the black king, on a square **your king protects**.',
      doneText:
        "Qg7#. Your king on g6 protects the queen, so Black can't take her. Every square is covered. This is the **Kiss of Death**. You'll see it a lot.",
      hintText:
        "That's not checkmate. Give check so the king has **no escape at all**. There's more than one mate here.",
      quizBoardHighlight: {
        arrows: [
          { from: 'b7', to: 'g7', color: CM_ATTACK },
          { from: 'g6', to: 'g7', color: CM_PROTECT },
        ],
        squares: [
          { square: 'f8', color: CM_ATTACK },
          { square: 'g8', color: CM_ATTACK },
          { square: 'h8', color: CM_ATTACK },
          { square: 'h7', color: CM_ATTACK },
        ],
      },
      // Qg7# (hintMove) nije jedini mat ovde - dama moze i pravo na zadnji
      // red (a8/b8/c8), dok kralj na g6 pokriva sva polja oko crnog kralja.
      altSolutions: [
        {
          uci: 'b7a8',
          doneText:
            'Qa8#. Your queen checks along the back rank and your king on g6 covers the rest. A clean **back-rank mate**.',
          quizBoardHighlight: {
            arrows: [{ from: 'a8', to: 'g8', color: CM_ATTACK }],
            squares: [
              { square: 'f8', color: CM_ATTACK },
              { square: 'h8', color: CM_ATTACK },
              { square: 'f7', color: CM_ATTACK },
              { square: 'g7', color: CM_ATTACK },
              { square: 'h7', color: CM_ATTACK },
            ],
          },
        },
        {
          uci: 'b7b8',
          doneText:
            'Qb8#. Same idea, different square. The queen owns the back rank, your king seals the rest. **Back-rank mate**.',
          quizBoardHighlight: {
            arrows: [{ from: 'b8', to: 'g8', color: CM_ATTACK }],
            squares: [
              { square: 'f8', color: CM_ATTACK },
              { square: 'h8', color: CM_ATTACK },
              { square: 'f7', color: CM_ATTACK },
              { square: 'g7', color: CM_ATTACK },
              { square: 'h7', color: CM_ATTACK },
            ],
          },
        },
        {
          uci: 'b7c8',
          doneText:
            'Qc8#. Your queen checks on the back rank, your king on g6 covers every escape. **Back-rank mate**.',
          quizBoardHighlight: {
            arrows: [{ from: 'c8', to: 'g8', color: CM_ATTACK }],
            squares: [
              { square: 'f8', color: CM_ATTACK },
              { square: 'h8', color: CM_ATTACK },
              { square: 'f7', color: CM_ATTACK },
              { square: 'g7', color: CM_ATTACK },
              { square: 'h7', color: CM_ATTACK },
            ],
          },
        },
      ],
    },
    {
      id: 'position-2-rook-mate',
      kind: 'puzzle',
      fen: '1r4k1/8/8/8/8/8/6PP/7K b - - 0 1',
      orientation: 'b',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'b8b1',
      prompt: 'Find the checkmate: Rook',
      introText:
        'A rook alone can mate too, if the king has **nowhere to hide**. Find mate in one.',
      extraHintText:
        "White's pawns on g2 and h2 trap their own king. Which file is **open** for your rook?",
      doneText:
        'Rb1#. The pawns on g2 and h2 look safe and **block their own king**. Your rook owns the back rank. This is a **back-rank mate**, one of the most common in chess.',
      hintText: 'Not **checkmate** yet. Try again.',
      quizBoardHighlight: {
        arrows: [
          { from: 'b8', to: 'b1', color: CM_ATTACK },
          { from: 'b1', to: 'h1', color: CM_ATTACK },
        ],
        squares: [
          { square: 'g2', color: CM_BLOCKED },
          { square: 'h2', color: CM_BLOCKED },
        ],
      },
    },
    {
      id: 'position-3-knight-mate',
      kind: 'puzzle',
      fen: '6RK/6PP/3n4/8/8/8/8/k7 b - - 0 1',
      orientation: 'b',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'd6f7',
      prompt: 'Find the checkmate: Knight',
      introText:
        'Knights move like no other piece. Perfect for a **sneaky checkmate**. Find mate in one.',
      extraHintText:
        "White's own rook and pawns surround the king. Does it have **any square**? Now find a knight check.",
      doneText:
        "Nf7#. This is a **smothered mate**. White's own pieces box the king in, and your knight alone finishes it. Nobody can capture the knight.",
      hintText: "That's not **checkmate**. Try again.",
      quizBoardHighlight: {
        arrows: [{ from: 'd6', to: 'f7', color: CM_ATTACK }],
        squares: [
          { square: 'g8', color: CM_BLOCKED },
          { square: 'g7', color: CM_BLOCKED },
          { square: 'h7', color: CM_BLOCKED },
        ],
      },
    },
    {
      id: 'position-4-bishop-mate',
      kind: 'puzzle',
      fen: '7k/5Kpp/8/8/8/8/1B6/8 w - - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'b2g7',
      prompt: 'Find the checkmate: Bishop',
      introText:
        'Even a bishop, **diagonals only**, can deliver checkmate. Find mate in one.',
      extraHintText:
        'Your bishop can **capture a pawn and check** at the same time. Which pawn sits on its diagonal?',
      doneText:
        "Bxg7#. The bishop captures and checks. Your king on f7 **protects it**, and h7 is blocked by Black's own pawn.",
      hintText: 'Not **checkmate** yet. Try again.',
      quizBoardHighlight: {
        arrows: [
          { from: 'b2', to: 'g7', color: CM_ATTACK },
          { from: 'f7', to: 'g7', color: CM_PROTECT },
        ],
        squares: [
          { square: 'g8', color: CM_ATTACK },
          { square: 'h7', color: CM_BLOCKED },
        ],
      },
    },
    {
      id: 'position-5-pawn-mate',
      kind: 'puzzle',
      fen: 'k1K5/pp6/2P5/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'c6b7',
      prompt: 'Find the checkmate: Pawn',
      introText:
        'This one surprises everyone. Even a **pawn** can deliver checkmate. Find it.',
      extraHintText:
        'Your pawn can **capture next to the black king**. What happens to the king after that?',
      doneText:
        'cxb7#. The pawn captures and checks. Your king on c8 protects it and covers b8, and a7 is blocked. The **smallest piece** just delivered mate.',
      hintText: 'Not **checkmate** yet. Try again.',
      quizBoardHighlight: {
        arrows: [
          { from: 'c6', to: 'b7', color: CM_ATTACK },
          { from: 'c8', to: 'b7', color: CM_PROTECT },
          { from: 'c8', to: 'b8', color: CM_ATTACK },
        ],
        squares: [
          { square: 'a7', color: CM_BLOCKED },
          { square: 'b8', color: CM_ATTACK },
        ],
      },
    },
    // ---------- Bonus Round - Check-mate Puzzles (3 extra, optional) ----------
    {
      id: 'bonus-1-queen-knight-mate',
      kind: 'puzzle',
      fen: '7k/Q6p/4N3/8/8/8/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'a7g7',
      prompt: 'Bonus 1: Queen & Knight',
      introText:
        'Your queen and knight **combine** for a clean checkmate. Find it.',
      extraHintText:
        'Put your queen next to the black king, on a square **your knight defends**.',
      doneText:
        "Qg7#. Your knight on e6 defends the queen, so the king can't take her. A classic **queen-and-knight** mate.",
      hintText:
        "That's not checkmate. Give check so the king has **no escape at all**. There's more than one mate here.",
      quizBoardHighlight: {
        arrows: [
          { from: 'a7', to: 'g7', color: CM_ATTACK },
          { from: 'e6', to: 'g7', color: CM_PROTECT },
        ],
        squares: [
          { square: 'g8', color: CM_ATTACK },
          { square: 'h7', color: CM_BLOCKED },
        ],
      },
      // Qg7# (hintMove) nije jedini mat ovde - dama moze i pravo na zadnji
      // red (a8/b8), knight na e6 i dalje pokriva g7, a crni pesak na h7
      // blokira poslednje polje.
      altSolutions: [
        {
          uci: 'a7a8',
          doneText:
            'Qa8#. Queen on the back rank, knight covers g7, h7 is blocked. **Back-rank mate**.',
          quizBoardHighlight: {
            arrows: [
              { from: 'a8', to: 'h8', color: CM_ATTACK },
              { from: 'e6', to: 'g7', color: CM_PROTECT },
            ],
            squares: [
              { square: 'g8', color: CM_ATTACK },
              { square: 'g7', color: CM_ATTACK },
              { square: 'h7', color: CM_BLOCKED },
            ],
          },
        },
        {
          uci: 'a7b8',
          doneText:
            'Qb8#. Same idea, different square. Queen on the back rank, knight covers g7. **Back-rank mate**.',
          quizBoardHighlight: {
            arrows: [
              { from: 'b8', to: 'h8', color: CM_ATTACK },
              { from: 'e6', to: 'g7', color: CM_PROTECT },
            ],
            squares: [
              { square: 'g8', color: CM_ATTACK },
              { square: 'g7', color: CM_ATTACK },
              { square: 'h7', color: CM_BLOCKED },
            ],
          },
        },
      ],
    },
    {
      id: 'bonus-2-rook-bishop-mate',
      kind: 'puzzle',
      fen: '7k/7p/7B/8/8/8/8/RK6 w - - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'a1a8',
      prompt: 'Bonus 2: Rook & Bishop',
      introText:
        'This time your rook needs **help from the bishop**. Find the checkmate.',
      extraHintText:
        'Move your rook all the way up its file to the **back rank**.',
      doneText:
        'Ra8#. The rook checks on the back rank and the bishop on h6 **covers g7**. Teamwork.',
      hintText: 'Not **checkmate** yet. Try again.',
      quizBoardHighlight: {
        arrows: [
          { from: 'a1', to: 'a8', color: CM_ATTACK },
          { from: 'a8', to: 'h8', color: CM_ATTACK },
          { from: 'h6', to: 'g7', color: CM_ATTACK },
        ],
        squares: [
          { square: 'g7', color: CM_ATTACK },
          { square: 'h7', color: CM_BLOCKED },
        ],
      },
    },
    {
      id: 'bonus-3-epaulette-mate',
      kind: 'puzzle',
      fen: '3rkr2/8/8/8/8/8/Q7/7K w - - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'a2e6',
      prompt: 'Bonus 3: Epaulette Mate',
      introText:
        "Black's own rooks are about to become **the problem**. Find the checkmate.",
      extraHintText:
        'One queen square checks along the file and covers **both diagonals** next to the king at once.',
      doneText:
        "Qe6#. This is an **epaulette mate**. Black's own rooks block the sides, like epaulettes on a uniform, and your queen covers the rest.",
      hintText: 'Not **checkmate** yet. Try again.',
      celebrate: true,
      quizBoardHighlight: {
        arrows: [{ from: 'a2', to: 'e6', color: CM_ATTACK }],
        squares: [
          { square: 'd8', color: CM_BLOCKED },
          { square: 'f8', color: CM_BLOCKED },
          { square: 'd7', color: CM_ATTACK },
          { square: 'e7', color: CM_ATTACK },
          { square: 'f7', color: CM_ATTACK },
        ],
      },
    },
  ],
};

// Boje za Day 11 "Meet the Chess Board" - cisto informativne (nema
// napad/opasnost semantiku kao Day 9/10): plava = podrazumevana zona/linija/
// Hint-okvir, roze = Queenside (samo da se vizuelno razlikuje od Kingside-a
// kad su oba plava).
const D11_INFO = '#11C6D1';
const D11_QUEENSIDE = '#f2358d';

/** Sva polja na navedenim linijama (npr. ['e','f','g','h'] -> e1..h8, 32 polja). */
function filesZone(
  files: string[],
  color: string = D11_INFO
): { square: string; color: string }[] {
  const squares: { square: string; color: string }[] = [];
  for (const f of files) {
    for (let r = 1; r <= 8; r++) squares.push({ square: `${f}${r}`, color });
  }
  return squares;
}

const DAY_11_MEET_THE_BOARD: Lesson = {
  id: 'l1-d11-meet-the-board',
  level: 1,
  day: 11,
  title: 'Meet the Chess Board',
  piece: {
    name: 'the chess board',
    glyph: '♟',
    movement: 'static',
    bannerText: 'Meet the Board',
  },
  intro: {
    title: 'Meet the Chess Board',
    text: 'Get to know the board itself: the **Kingside**, the **Queenside**, the **center**, and the lines every piece moves along.',
  },
  flatProgressSegments: true,
  steps: [
    // ---------- Section A - Kingside & Queenside (pure demo) ----------
    {
      id: 'a1-kingside',
      kind: 'quiz',
      fen: STARTING_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'The Kingside',
      introText:
        'This half, the e, f, g and h files, is the **Kingside**. Your king usually ends up here after castling.',
      quizBoardHighlight: { squares: filesZone(['e', 'f', 'g', 'h']) },
      doneText: "That's the **Kingside**: e, f, g, h.",
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'a2-queenside',
      kind: 'quiz',
      fen: STARTING_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'The Queenside',
      introText:
        "This half, a, b, c, d, is the **Queenside**. Castling here is a **long castle**: the king travels further. On the Kingside it's a **short castle**.",
      quizBoardHighlight: {
        squares: filesZone(['a', 'b', 'c', 'd'], D11_QUEENSIDE),
      },
      doneText: "That's the **Queenside**: a, b, c, d.",
      hintText: '',
      transitionText: 'Good. **Next one.**',
    },
    // ---------- Section B - Center Basics (interactive, mark squares) ----------
    {
      id: 'b1-the-center',
      kind: 'markSquares',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['d4', 'd5', 'e4', 'e5'],
      prompt: 'Mark the Center',
      introText:
        'Find the heart of the board: the **4 most important squares** in the center. To mark a square, **right-click** it on desktop or tap it on mobile.',
      retryPromptText:
        'The center is **d4, d5, e4 and e5**. Control them and you control the board. Every strong opening fights for them.',
      extraHintText:
        'These four, **d4, d5, e4, e5**, are the center. Control them, control the board.',
      doneText:
        'Exactly: **d4, d5, e4, e5**. Control them and you control the board. Every strong opening fights for them.',
      hintText: '',
      quizBoardHighlight: {
        squares: ['d4', 'd5', 'e4', 'e5'].map((square) => ({
          square,
          color: D11_INFO,
        })),
      },
      nextButtonText: 'Got it',
    },
    {
      id: 'b2-wide-center',
      kind: 'markSquares',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: [
        'c3',
        'c4',
        'c5',
        'c6',
        'd3',
        'd6',
        'e3',
        'e6',
        'f3',
        'f4',
        'f5',
        'f6',
      ],
      prompt: 'Mark the Wide Center',
      introText:
        'The ring around the center matters too: the **wide center**. Same as before: right-click on desktop, tap on mobile. Mark it.',
      retryPromptText:
        'The wide center is this 16-square zone, **c3 to f6**. Pieces here have more room and more targets.',
      extraHintText:
        'This whole zone, **c3 to f6**, is the wide center. More space, more targets.',
      doneText:
        'With the center, that makes a 16-square zone, **c3 to f6**. Pieces here have more room and more targets.',
      hintText: '',
      quizBoardHighlight: {
        squares: [
          'c3',
          'c4',
          'c5',
          'c6',
          'd3',
          'd6',
          'e3',
          'e6',
          'f3',
          'f4',
          'f5',
          'f6',
        ].map((square) => ({ square, color: D11_INFO })),
      },
      transitionText: 'Good. **Next one.**',
    },
    // ---------- Section C - Rows, Diagonals & Files (recognition) ----------
    {
      id: 'c1-row',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'What kind of line is this?',
      introText: "Take a look. **What's drawn** here?",
      quizOptions: ['A Row', 'A File', 'A Diagonal'],
      quizCorrectIndex: 0,
      quizBoardHighlightUpfront: true,
      quizBoardHighlight: {
        arrows: [{ from: 'a4', to: 'h4', color: D11_INFO }],
      },
      quizExplanation:
        'This is a **Row**, also called a rank: 8 squares side to side. The **back row** matters most: castling happens there, and so do the checkmates from Day 10.',
      doneText: "That's a **Row** (rank): 8 squares side to side.",
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'c2-diagonal',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'What kind of line is this?',
      introText: 'And **this one**?',
      quizOptions: ['A Row', 'A File', 'A Diagonal'],
      quizCorrectIndex: 2,
      quizBoardHighlightUpfront: true,
      quizBoardHighlight: {
        arrows: [{ from: 'a1', to: 'h8', color: D11_INFO }],
      },
      quizExplanation:
        "This is a **Diagonal**. Bishops live here, it's the only line they move on. The queen uses diagonals too.",
      doneText: "That's a **Diagonal**.",
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'c3-file',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'What kind of line is this?',
      introText: "Last one. **What's this?**",
      quizOptions: ['A Row', 'A File', 'A Diagonal'],
      quizCorrectIndex: 1,
      quizBoardHighlightUpfront: true,
      quizBoardHighlight: {
        arrows: [{ from: 'd1', to: 'd8', color: D11_INFO }],
      },
      quizExplanation:
        'This is a **File**. Rooks love files, especially **open files** with no pawns in the way. An open file for your rook is a big advantage.',
      doneText:
        "You've met the **whole board**: Kingside, Queenside, the center, and every line on it.",
      hintText: '',
      celebrate: true,
    },
  ],
};

// Boje za Day 12 "Checkmate with Queen" - ista semantika kao Day 9/10:
// roze = napad/pokriveno polje bez bekstva, zelena = jedino slobodno
// (legalno) polje - namerno kontrast sa roze, da se vidi da kralj JOS UVEK
// ima gde da ide (nije pat).
const CWQ_ATTACK = '#f2358d';
const CWQ_SAFE = '#07DA63';

const DAY_12_CHECKMATE_WITH_QUEEN: Lesson = {
  id: 'l1-d12-checkmate-with-queen',
  level: 1,
  day: 12,
  title: 'Checkmate with Queen',
  piece: {
    name: 'checkmate with queen',
    glyph: '♛',
    movement: 'static',
    bannerText: 'King + Queen Checkmate',
  },
  intro: {
    title: 'Checkmate with Queen',
    text: "Your queen is the strongest piece on the board. She still **can't mate alone**: she needs **her own king's help**. Today you learn how they work together.",
  },
  introSteps: [
    {
      text: "Your queen is the strongest piece on the board. She still **can't mate alone**: she needs **her own king's help**. Today you learn how they work together.",
      buttonText: 'Got it',
    },
  ],
  steps: [
    // ---------- Part 1 - How It's Done (no interaction) ----------
    {
      id: 't2-stalemate-reminder',
      kind: 'quiz',
      fen: '7k/5K2/6Q1/8/8/8/8/8 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Watch Out for Stalemate',
      introText:
        "Remember this one? **Stalemate**, not checkmate. It's the most common way players ruin this ending. Rule: the king must **always have a legal move**, until the very last one.",
      // Isti highlight kao Day 9 A3 (ista pozicija) - pokazuje zasto je kralj
      // u patu: g8/g7/h7 su sva pokrivena damom/kraljem, bez obzira sto
      // kralj nije u sahu.
      quizBoardHighlight: {
        arrows: [
          { from: 'g6', to: 'g8', color: CVS_ATTACK },
          { from: 'g6', to: 'h7', color: CVS_ATTACK },
          { from: 'f7', to: 'g7', color: CVS_ATTACK },
        ],
        squares: [
          { square: 'g8', color: CVS_ATTACK },
          { square: 'g7', color: CVS_ATTACK },
          { square: 'h7', color: CVS_ATTACK },
        ],
      },
      doneText: 'That is **stalemate**: no legal move, no check.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 't3-the-plan',
      kind: 'quiz',
      fen: '6k1/8/4K3/8/8/8/8/Q7 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'The Plan',
      introText:
        "The plan: **box the king in** with your queen, a knight's move away so she's safe. Then **walk your king in** and finish together.",
      doneText: 'The plan: **box the king in**, then bring your king up.',
      hintText: '',
      nextButtonText: 'Ready',
    },
    // ---------- Part 2 - Bring It On! (guided practice, real checkmate) ----------
    {
      id: 'move1-qf6',
      kind: 'puzzle',
      fen: '6k1/8/4K3/8/8/8/8/Q7 w - - 0 1',
      orientation: 'w',
      solution: ['a1f6', 'g8h7'],
      showSolutionArrowUpfront: true,
      preStepIntro: {
        title: 'Bring It On',
        text: "Practice time. I'll **guide every move**. Follow along.",
        buttonText: 'Start',
      },
      prompt: 'Move 1: Box the King In',
      introText:
        "The queen doesn't need to give check. She's **fencing in squares** around the king, not attacking him.",
      doneText:
        'The king has **one square** left. Always leave at least one legal square. **Zero means stalemate**, not checkmate.',
      hintText: "That's not the move. **Follow the arrow.**",
      // Ova pozicija je pedagoski bitna (vidi noAutoAdvance ispod) - roze
      // polja su pokrivena (kralj NE SME tu), zeleno (h7) je jedino
      // preostalo slobodno polje - kontrast pokazuje da kralj JOS UVEK ima
      // kuda, nije pat.
      quizBoardHighlight: {
        arrows: [
          { from: 'f6', to: 'h8', color: CWQ_ATTACK },
          { from: 'f6', to: 'h6', color: CWQ_ATTACK },
        ],
        squares: [
          { square: 'g6', color: CWQ_ATTACK },
          { square: 'g7', color: CWQ_ATTACK },
          { square: 'h6', color: CWQ_ATTACK },
          { square: 'h8', color: CWQ_ATTACK },
          { square: 'h7', color: CWQ_SAFE },
        ],
      },
      // Ova pozicija je pedagoski presudna (kralj ostaje sa TACNO jednim
      // poljem, ne nula) - ostaje potpuno vidljiva/svetla, bez countdown-a
      // ili zatamnjenja, dok korisnik sam ne klikne Got it.
      noAutoAdvance: true,
      nextButtonText: 'Got it',
    },
    {
      id: 'move2-qg5',
      kind: 'puzzle',
      fen: '8/7k/4KQ2/8/8/8/8/8 w - - 2 2',
      orientation: 'w',
      solution: ['f6g5', 'h7h8'],
      showSolutionArrowUpfront: true,
      prompt: 'Move 2: Pack Him Into the Corner',
      introText:
        'Qg5. Pack the king into the corner so he has **only one square**.',
      doneText:
        'Remember this position. **This is your goal.** From here, bring up your king and help the queen deliver the **Kiss of Death**.',
      hintText: "That's not the move. **Follow the arrow.**",
      // Dama na g5 drzi g7 i g8 (g-file) - kralj na h8 nema kud tamo. h7 je
      // jedino polje koje mu ostaje slobodno, dok mu ga beli kralj ne zatvori u Move 3.
      quizBoardHighlight: {
        squares: [
          { square: 'g7', color: CWQ_ATTACK },
          { square: 'g8', color: CWQ_ATTACK },
          { square: 'h7', color: CWQ_SAFE },
        ],
      },
      // Ovo JESTE ciljna slika korisnik treba da zapamti ("Remember this
      // position well") - ostaje potpuno vidljiva/svetla, bez countdown-a
      // ili zatamnjenja, dok korisnik sam ne klikne Got it.
      noAutoAdvance: true,
      nextButtonText: 'Got it',
    },
    {
      id: 'move3-kf7',
      kind: 'puzzle',
      fen: '7k/8/4K3/6Q1/8/8/8/8 w - - 4 3',
      orientation: 'w',
      solution: ['e6f7', 'h8h7'],
      revealArrowOnWrongMove: true,
      prompt: 'Move 3: Bring the King In',
      introText:
        'Your turn. The only piece that can help the queen now is **your king**.',
      doneText: 'Exactly. **King in place.**',
      hintText: 'Look where **your king** needs to go.',
    },
    {
      id: 'move4-checkmate',
      kind: 'puzzle',
      fen: '8/5K1k/8/6Q1/8/8/8/8 w - - 6 4',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'checkmate',
      hintMove: 'g5g7',
      prompt: 'Find the Checkmate',
      introText: 'Deliver the **Kiss of Death**.',
      extraHintText:
        'The **Kiss of Death**: the queen goes right in front of the king, protected by your king.',
      doneText:
        "The **Kiss of Death**. The queen sits in front of the king, protected by yours. Checkmate. King and queen mate is a skill you'll use **in almost every game**.",
      hintText: 'Not **checkmate** yet. Try again.',
      celebrate: true,
      // Qh5#/Qh4# JESU sah-mat (goalCondition je tehnicki zadovoljen), ali ova
      // lekcija uci bas Kiss of Death (dama ispred kralja) - requireRetry ih
      // vraca na ponovni pokusaj umesto da zavrse korak.
      altSolutions: [
        {
          uci: 'g5h5',
          requireRetry: true,
          retryMessage:
            "That's checkmate. It's not the **Kiss of Death**, and that's the mate we're learning. Try again.",
          doneText:
            "Qh5#. Different square, same idea: the queen checks, your king protects. King and queen mate, a skill you'll use **in almost every game**.",
        },
        {
          uci: 'g5h4',
          requireRetry: true,
          retryMessage:
            "That's checkmate. It's not the **Kiss of Death**, and that's the mate we're learning. Try again.",
          doneText:
            "Qh4#. The queen checks on the h-file, your king backs her up. King and queen mate, a skill you'll use **in almost every game**.",
        },
      ],
    },
  ],
};

// Openings - cisto informativni highlight (nema "napad/opasnost" dihotomiju
// kao kod mat lekcija), jedna boja za sve - sve 5 principa su isti registar.
const D13_INFO = '#11C6D1';

const DAY_13_OPENINGS: Lesson = {
  id: 'l1-d13-openings',
  level: 1,
  day: 13,
  title: 'Openings: The Basics',
  piece: {
    name: 'opening',
    glyph: '♟',
    movement: 'static',
    bannerText: 'Opening Basics',
  },
  intro: {
    title: 'Openings: The Basics',
    text: 'The opening is the **first few moves** of a game, where both players set up their pieces. A good opening gets your pieces **ready to attack and defend** before the real fight.',
  },
  // JEDINI punoekranski pop-up u celoj lekciji - svih 5 principa posle ovoga
  // ide kroz AI chat (watch-style 'quiz' koraci), ne kroz dodatne pop-up prozore.
  introSteps: [
    {
      text: 'The opening is the **first few moves** of a game, where both players set up their pieces. A good opening gets your pieces **ready to attack and defend** before the real fight.',
      buttonText: 'Next',
    },
  ],
  steps: [
    {
      id: 'p1-control-center',
      kind: 'quiz',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Principle 1 of 5: Control the Center',
      introText:
        'The middle of the board, **d4, d5, e4, e5**, is the most valuable real estate. Both sides are already **fighting for it** after move 1.',
      quizBoardHighlight: {
        arrows: [
          { from: 'e2', to: 'e4', color: D13_INFO },
          { from: 'e7', to: 'e5', color: D13_INFO },
        ],
        squares: [
          { square: 'd4', color: D13_INFO },
          { square: 'd5', color: D13_INFO },
          { square: 'e4', color: D13_INFO },
          { square: 'e5', color: D13_INFO },
        ],
      },
      doneText: 'Control the center: the fight for **d4, d5, e4, e5**.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p2-develop-pieces',
      kind: 'quiz',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Principle 2 of 5: Develop Your Pieces',
      introText:
        'Bring your **knights and bishops out** before anything else. Both knights are already in the game here.',
      // Konji su vec razvijeni; lovac na f1 je obelezen kao sledeci na redu.
      quizBoardHighlight: {
        squares: [
          { square: 'f3', color: D13_INFO },
          { square: 'c6', color: D13_INFO },
          { square: 'f1', color: D13_INFO },
        ],
      },
      doneText: 'Knights out first, **bishops next**.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p3-dont-repeat',
      kind: 'quiz',
      fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
      orientation: 'w',
      solution: ['quiz'],
      prompt: "Principle 3 of 5: Don't Move the Same Piece Twice",
      introText:
        "Every knight and bishop here moved **exactly once**. That's why development is this far ahead.",
      quizBoardHighlight: {
        squares: [
          { square: 'f3', color: D13_INFO },
          { square: 'c6', color: D13_INFO },
          { square: 'c4', color: D13_INFO },
          { square: 'c5', color: D13_INFO },
        ],
      },
      doneText: 'Four pieces developed, each moved **only once**.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p4-castle-early',
      kind: 'quiz',
      fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Principle 4 of 5: Castle Early',
      introText:
        'Get your **king to safety** as soon as you can. White just did: the king is tucked in the corner.',
      quizBoardHighlight: {
        arrows: [{ from: 'e1', to: 'g1', color: D13_INFO }],
        squares: [
          { square: 'g1', color: D13_INFO },
          { square: 'f1', color: D13_INFO },
        ],
      },
      doneText: 'Castled. King **safe in the corner**.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p5-queen-home',
      kind: 'quiz',
      // Ista pozicija kao Principle 4 - lepo ilustruje oba pravila odjednom (Dev Notes).
      fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Principle 5 of 5: Keep Your Queen Home for Now',
      introText:
        "Bring the queen out too early and your opponent **attacks her and gains time**. White's queen hasn't moved yet. That's fine this early.",
      quizBoardHighlight: {
        squares: [
          { square: 'd1', color: D13_INFO },
          { square: 'd8', color: D13_INFO },
        ],
      },
      doneText: 'Both queens still home. **No rush.**',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'ready-london',
      kind: 'quiz',
      fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Ready for Your First Opening?',
      introText:
        'Next: the **London System**, one of the simplest and most popular openings for White.',
      doneText: 'Time to see it **in action**.',
      hintText: '',
      nextButtonText: 'London System',
      nextButtonTextMobile: 'London S.',
    },
    {
      id: 'guided-london',
      kind: 'puzzle',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      // 1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 Bd6 5.Bg3 - verifikovano chess.js,
      // svaki potez legalan, redosled tacan po PGN-u iz tiketa.
      solution: [
        'd2d4',
        'd7d5',
        'c1f4',
        'g8f6',
        'e2e3',
        'e7e6',
        'g1f3',
        'f8d6',
        'f4g3',
      ],
      showSolutionArrowUpfront: true,
      revealArrowOnWrongMove: true,
      prompt: 'Your First Opening: The London System',
      introText:
        'Play it together. **Follow the arrow** for each move. I play Black.',
      hintText: "Follow the **London System's plan**.",
      doneText: 'You just played the **first 5 moves** of the London System.',
    },
  ],
};

const DAY_14_FIRST_GAME: Lesson = {
  id: 'l1-d14-first-game',
  level: 1,
  day: 14,
  title: 'Game vs Zanah',
  endScreenTitle: 'Your first game is complete! 🎉',
  piece: {
    name: 'zanah',
    glyph: '♟',
    movement: 'mascot',
    bannerText: 'Zanah',
    subBannerText: 'Rated 100–300',
  },
  intro: {
    title: 'Meet Zanah',
    text: 'All the lessons led here. Meet **Zanah**, your first opponent. Rated 100 to 300, still figuring out how bishops move. **Loses pieces for fun.** Perfect for a real first game.',
  },
  // JEDINI pop-up ove lekcije - "Meet Zanah", pre nego sto partija pocne.
  introSteps: [
    {
      text: 'All the lessons led here. Meet **Zanah**, your first opponent. Rated 100 to 300, still figuring out how bishops move. **Loses pieces for fun.** Perfect for a real first game.',
      buttonText: 'Start Play',
    },
  ],
  pawnyAvatar: '/opponents/zanah.webp',
  opponentName: 'Zanah',
  opponentTagline: 'Rookie',
  pawnyAvatarFramed: true,
  steps: [
    {
      id: 'vs-pawny',
      kind: 'freePlay',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      // freePlay ne koristi solution - svaki legalan potez je dozvoljen,
      // Pawny (Stockfish, najslabije podesavanje) odgovara kao crni.
      solution: [],
      prompt: 'Your First Game',
      introText: "Make your first move **whenever you're ready**.",
      hintText: '',
      doneText:
        "Interesting game. Your **first real match**, no puzzles, no hints. That's chess now.",
      freePlayMessages: [
        "I only just learned how bishops move. Don't tell anyone.",
        'This is the first game where nobody yells at me for hanging my queen.',
        "My last training partner resigned on move 3. You're already ahead of him.",
        "I'm still counting squares in my head. Don't rush me.",
        "Neither of us fully knows what we're doing. That's the fun part.",
        "I'd castle now if I remembered which side.",
        "This is the longest I've survived all week.",
        "Every move you make, I'm taking notes.",
        'Grandmasters probably started exactly like this. Probably.',
        'Still here. Still confused. Still fun.',
        "You've got more of a plan than I do.",
        "This board's seen worse games. Mine, mostly.",
        'I respect a player who thinks before moving. Unlike me.',
        'Real chess feels different than the puzzles.',
        'Whatever happens next, this counts as your first real game.',
      ],
      // Trener (Outposty), ne Pawny - kratke, tople recenice posle
      // korisnikovog poteza. Bez uzvicnika (Outpost tone of voice).
      motivationMessages: [
        'Nice and steady.',
        "You're reading the position well.",
        'That was a thoughtful choice.',
        'Keep that rhythm going.',
        'Smart move.',
        "You're finding your footing fast.",
        "That's real progress.",
        'Patient play like that pays off.',
        "You're playing with real focus.",
        'Nice instincts there.',
        'Every move like that adds up.',
        "You're getting the hang of this.",
        'Good sense on that one.',
        "You're settling in nicely.",
        'That kind of focus wins games.',
      ],
    },
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Play again', action: 'repeat' },
    { label: 'Game Review', action: 'review' },
    { label: 'Done', action: 'done' },
  ],
};

// Day 15 - cisto informativni registar (isti kao Day13 Openings): plava =
// "pogledaj ovo", roze = "izgubljeno pravo/problem", zelena = "jos uvek
// vazi/sigurno", cilibar = "napadnuto ali NEBITNO" (Pozicija 6 trik).
const D15_SPOTLIGHT = '#11C6D1';
const D15_MOVED = '#f2358d';
const D15_AVAILABLE = '#07DA63';
const D15_IRRELEVANT = '#f59e0b';

const DAY_15_CASTLING_RULES: Lesson = {
  id: 'l1-d15-castling-rules',
  level: 1,
  day: 15,
  title: 'Castling Rules: When You Can’t Castle',
  piece: {
    name: 'castling',
    glyph: '♚',
    movement: 'static',
    bannerText: 'Castling Rules',
  },
  intro: {
    title: 'Castling Rules: When You Can’t Castle',
    text: "Castling isn't always allowed. First you'll learn **when you can't castle**. Then you'll use those rules to **stop your opponent from castling**.",
  },
  // Position 2/3/5/6 grupa (kratke "pronadji rokadu" vezbe) ima svoju temu
  // po poziciji - svaka zasluzuje SOPSTVEN segment, ne grupisanje. Isto za
  // Part 2 puzzle-e (bishop/queen/knight su tri razlicite teme).
  flatProgressSegments: true,
  steps: [
    // ---------- Part 1 ----------
    {
      id: 'p1-king-moved',
      kind: 'quiz',
      fen: 'r2qk2r/ppp2ppp/5n2/2b5/2B5/5N2/PPP1KPPP/R2Q3R w kq - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Position 1: The King Has Already Moved',
      introText:
        "White's king is on e2, not e1. Rule #1: once your king moves, even one square, **you lose the right to castle** for the rest of the game, even if it comes back to e1. No castling for White, either side.\n\nFor now, we're **just learning**. You'll try it yourself soon.",
      quizBoardHighlight: {
        squares: [{ square: 'e2', color: D15_SPOTLIGHT }],
      },
      doneText: 'The king moved. Castling rights are **gone for good**.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p2a-queenside-rook-moved',
      kind: 'quiz',
      fen: '3rk2r/pp1qbppp/2p1bn2/3p2B1/3P4/2NQ1N2/PPP2PPP/1R2K2R w Kk - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Position 2: One Rook Has Moved',
      introText:
        "White's queenside rook already stepped from a1 to b1. A rook move only costs castling **on that rook's side**. Queenside (O-O-O) is gone for both sides. Kingside (O-O) is still legal: the h1 rook and the king never moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.",
      quizBoardHighlight: {
        squares: [
          { square: 'b1', color: D15_MOVED },
          { square: 'd8', color: D15_MOVED },
        ],
      },
      doneText: 'Queenside rook moved. O-O-O is gone, **O-O is still fine**.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p2b-castle-kingside',
      kind: 'puzzle',
      fen: '3rk2r/pp1qbppp/2p1bn2/3p2B1/3P4/2NQ1N2/PPP2PPP/1R2K2R w Kk - 0 1',
      orientation: 'w',
      solution: ['e1g1'],
      prompt: 'Castle on the Side You Still Can',
      introText: 'Castle on the side where castling is **still legal**.',
      doneText: 'O-O. Castled **kingside**, the side you still had.',
      hintText:
        "We want **the castle** here. Other moves aren't the point right now.",
    },
    {
      id: 'p3a-kingside-rook-moved',
      kind: 'quiz',
      fen: 'r3k2r/pppp1ppp/8/4p3/4P1PP/8/PPPP1P2/R3K1R1 w Qkq - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Position 3: The Other Rook Has Moved',
      introText:
        "Now the other rook: White moved it from h1 to g1 to support the pawn storm. Same rule, mirrored. O-O is gone because **that rook moved**. O-O-O is still fine: the a1 rook and the king haven't moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.",
      quizBoardHighlight: {
        arrows: [{ from: 'e1', to: 'c1', color: D15_AVAILABLE }],
        squares: [
          { square: 'g1', color: D15_MOVED },
          { square: 'a1', color: D15_AVAILABLE },
          { square: 'e1', color: D15_AVAILABLE },
        ],
      },
      doneText: 'Kingside rook moved. O-O is gone, **O-O-O is still fine**.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p3b-castle-queenside',
      kind: 'puzzle',
      fen: 'r3k2r/pppp1ppp/8/4p3/4P1PP/8/PPPP1P2/R3K1R1 w Qkq - 0 1',
      orientation: 'w',
      solution: ['e1c1'],
      prompt: "So, What's the Move?",
      introText: 'Castle on the side where castling is **still legal**.',
      doneText: 'O-O-O. Castled **queenside**, the only side left.',
      hintText:
        "We want **a castle** here. Other moves aren't the point right now.",
    },
    {
      id: 'p4-bishop-attacks-crossing-square',
      kind: 'quiz',
      fen: '4k3/8/b7/8/8/8/8/R3K2R w KQ - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Position 4: A Bishop Attacks the Crossing Square',
      introText:
        "Having the right to castle isn't enough. The move must also be legal **right now**. The king can never cross a square that's **under attack**. Black's bishop covers f1, the square the king crosses to reach g1, so O-O is illegal this turn.\n\nFor now, we're **just learning**. You'll try it yourself soon.",
      quizBoardHighlight: {
        arrows: [{ from: 'a6', to: 'f1', color: D15_MOVED }],
        squares: [{ square: 'f1', color: D15_MOVED }],
      },
      doneText: "f1 is attacked. The king **can't cross it**, so O-O is out.",
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p5a-queen-attacks-landing-square',
      kind: 'quiz',
      fen: '4k3/8/6q1/8/8/8/8/R3K2R w KQ - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Position 5: A Queen Attacks the Landing Square',
      introText:
        "Same idea, different square. Now g1 itself, where the king would land, is covered by the black queen on the g-file. **Landing square attacked** means no castling to that side, even with no check and no king move.\n\nFor now, we're **just learning**. You'll try it yourself soon.",
      quizBoardHighlight: {
        arrows: [{ from: 'g6', to: 'g1', color: D15_MOVED }],
        squares: [
          { square: 'g1', color: D15_MOVED },
          { square: 'd1', color: D15_AVAILABLE },
          { square: 'c1', color: D15_AVAILABLE },
        ],
      },
      doneText: 'g1 is attacked. O-O is out, **O-O-O is still open**.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p5b-castle-queenside',
      kind: 'puzzle',
      fen: '4k3/8/6q1/8/8/8/8/R3K2R w KQ - 0 1',
      orientation: 'w',
      solution: ['e1c1'],
      prompt: 'One Castle Is Still Possible Here',
      introText: 'Find the castle that is **still legal**.',
      doneText: 'O-O-O. The **queenside castle** was still legal.',
      hintText:
        "We want **a castle** here. Other moves aren't the point right now.",
    },
    {
      id: 'p6a-irrelevant-square',
      kind: 'quiz',
      fen: 'r3k3/8/8/8/8/8/8/1Q2K3 b q - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: "Position 6: The Trick, an Attacked Square That Doesn't Matter",
      introText:
        "The part almost nobody knows. Castling is only blocked by **squares the king itself touches**: where it starts, every square it crosses, and where it lands. For Black's queenside castle that's e8, d8 and c8 only. b8 doesn't count: the rook passes it, the king never does.\n\nFor now, we're **just learning**. You'll try it yourself soon.",
      quizBoardHighlight: {
        arrows: [{ from: 'b1', to: 'b8', color: D15_IRRELEVANT }],
        squares: [
          { square: 'b8', color: D15_IRRELEVANT },
          { square: 'e8', color: D15_AVAILABLE },
          { square: 'd8', color: D15_AVAILABLE },
          { square: 'c8', color: D15_AVAILABLE },
        ],
      },
      doneText: 'Only squares **the king itself touches** matter.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    {
      id: 'p6b-yes-or-no',
      kind: 'quiz',
      fen: 'r3k3/8/8/8/8/8/8/1Q2K3 b q - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt:
        'So: Is Black’s Queenside Castle Still Legal Here, Even With White’s Queen Attacking b8?',
      introText:
        'Is Black’s queenside castle **still legal** here, with White’s queen on b1 attacking b8?',
      quizOptions: ['Yes', 'No'],
      quizCorrectIndex: 0,
      quizRetryOnWrong: true,
      quizExplanationWrong:
        'Check which squares **the king** actually touches.',
      quizExplanation:
        "Yes, it's legal. It doesn't look it. The queen attacks b8, a square the king **never crosses or lands on**, so it changes nothing. Only e8, d8 and c8 matter.",
      quizAutoPlayMove: 'e8c8',
      quizBoardHighlight: {
        arrows: [{ from: 'b1', to: 'b8', color: D15_IRRELEVANT }],
        squares: [
          { square: 'b8', color: D15_IRRELEVANT },
          { square: 'e8', color: D15_AVAILABLE },
          { square: 'd8', color: D15_AVAILABLE },
          { square: 'c8', color: D15_AVAILABLE },
        ],
      },
      quizBoardHighlightUpfront: true,
      doneText:
        "Yes, it's legal. It doesn't look it. The queen attacks b8, a square the king **never crosses or lands on**, so it changes nothing. Only e8, d8 and c8 matter.",
      hintText: '',
      // Bez ovoga, "Got it!" dobija pun auto-advance tretman (pulsira i sam
      // se napuni/klikne) cim se otkljuci - cak i posle NETACNOG odgovora
      // (quizRetryOnWrong ga otkljucava namerno, vidi DailyLessonActivity).
      // To bi odgurnulo korisnika dalje pre nego sto stigne da odluci da li
      // zeli da proba ponovo - retry inace nema poentu.
      noAutoAdvance: true,
      nextButtonText: 'Got it',
    },
    {
      id: 'ps-reminder',
      kind: 'quiz',
      fen: '2kr4/8/8/8/8/8/8/1Q2K3 w - - 1 2',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'One More Thing to Remember',
      introText:
        "One more thing: castling is **a king move**. Over the board or online, you move the king two squares toward the rook. Never touch the rook first. That's the habit to build.\n\nFor now, we're **just learning**. You'll try it yourself soon.",
      doneText:
        'Castling is always **a king move**, two squares toward the rook.',
      hintText: '',
      nextButtonText: 'Got it',
    },
    // ---------- Part 2 ----------
    {
      id: 'part2-intro',
      kind: 'quiz',
      fen: 'r3k3/8/8/8/8/3B4/8/6K1 w q - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Stop the Castle!',
      introText:
        "Now flip it around: you're the one trying to **stop your opponent** from castling. Find the move.",
      doneText: 'Time to **take that option away** from your opponent.',
      hintText: '',
      // "Got it!" ne odgovara ovde - korisnik jos nije nista "shvatio", tek
      // kreće u akciju. "Let's Go" je prirodniji poziv na pocetak vezbe.
      nextButtonText: "Let's Go",
    },
    {
      id: 'puzzle1-bishop',
      kind: 'puzzle',
      fen: 'r3k3/8/8/8/8/3B4/8/6K1 w q - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'denyCastleQueenside',
      hintMove: 'd3f5',
      prompt: 'Puzzle 1: Cut It Off With a Bishop',
      introText:
        'White to move. Black is ready to castle queenside. **Find the move** that stops it.',
      extraHintText:
        "Which diagonal from your bishop reaches **Black's back rank**?",
      wrongMoveHighlight: {
        arrows: [{ from: 'f5', to: 'c8', color: D15_MOVED }],
        squares: [{ square: 'c8', color: D15_MOVED }],
      },
      doneText:
        "Exactly. Bf5 **covers c8**, the king's landing square. No legal O-O-O for Black now.",
      hintText: "That doesn't **stop the castle**. Try again.",
      // Ba6 TAKODJE pokriva c8 (druga dijagonala) - radi, ali je lovac
      // zakopan u uglu bez razloga, pa trazimo bolje polje (requireRetry).
      // Bb5/Bg6 ne pokrivaju c8 uopste - deny-uju rokadu DAVANJEM SAHA
      // (chess.js: kralj mora da se pomeri, nema cime da blokira/uzme), sto
      // je potpuno drugaciji (i ispravan) mehanizam - sopstven doneText, ne
      // generican "Bf5 covers c8" tekst koji bi bio netacan za njih.
      altSolutions: [
        {
          uci: 'd3a6',
          requireRetry: true,
          retryMessage:
            'That stops the castle. It also leaves your bishop **stuck in the corner** for nothing. Find a square that does the same job.',
          doneText:
            'Ba6 also covers c8, same as Bf5, from a **much less useful square**.',
        },
        {
          uci: 'd3b5',
          doneText:
            "Check. Black can't block or capture, so the king must move, and then queenside castling is **gone for good** (remember Position 1).",
        },
        {
          uci: 'd3g6',
          doneText:
            "Check. Black can't block or capture, so the king must move, and then queenside castling is **gone for good** (remember Position 1).",
        },
      ],
    },
    {
      id: 'puzzle2-queen',
      kind: 'puzzle',
      fen: 'r3k3/1p6/2p5/8/8/8/8/6KQ w q - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'denyCastleQueenside',
      hintMove: 'h1h4',
      // Qh3 TAKODJE radi, ali napada DRUGO polje (c8 - polje sletanja, ne
      // d8 - polje prelaska) - sopstven doneText da objasnjenje odgovara
      // stvarno odigranom potezu, ne uvek istom hardkodovanom Qh4 tekstu.
      altSolutions: [
        {
          uci: 'h1h3',
          doneText:
            "Got it, Qh3 **covers c8**, the king's landing square. Same result, different square.",
        },
        // sah gde crni MORA kraljem (chess.js) - rokada nestaje zauvek
        {
          uci: 'h1h5',
          doneText:
            "That works too. It's **check**, so the king has to move. And once the king moves, castling is **gone for good**.",
        },
        {
          uci: 'h1e4',
          doneText:
            "That works too. It's **check**, so the king has to move. And once the king moves, castling is **gone for good**.",
        },
        {
          uci: 'h1h8',
          doneText:
            "That works too. It's **check**, so the king has to move. And once the king moves, castling is **gone for good**.",
        },
        // sah, ali crni moze da uzme damu (bxc6) i zadrzi rokadu
        {
          uci: 'h1c6',
          doneText:
            "It's **check**, so no castling this turn. Your queen is **hanging**, though: Black takes it with bxc6.",
        },
      ],
      prompt: 'Puzzle 2: Cut It Off With a Queen',
      introText:
        'Same idea, bigger piece. **Find the queen move** that stops Black’s castle.',
      extraHintText:
        'Look at the diagonal from h4 or h3. Which back-rank square does it reach, and does **the king pass through it**?',
      wrongMoveHighlight: {
        arrows: [
          { from: 'h4', to: 'd8', color: D15_MOVED },
          { from: 'h3', to: 'c8', color: D15_MOVED },
        ],
        squares: [
          { square: 'h3', color: D15_SPOTLIGHT },
          { square: 'h4', color: D15_SPOTLIGHT },
        ],
      },
      doneText:
        "Got it, Qh4 **hits d8**, the square the king has to pass through. Doesn't matter that c8 itself is totally safe.",
      hintText: "That doesn't **stop the castle**. Try again.",
    },
    {
      id: 'puzzle3-knight',
      kind: 'puzzle',
      fen: '4k2r/8/8/8/3N4/8/8/6K1 w k - 0 1',
      orientation: 'w',
      solution: ['goal'],
      goalCondition: 'denyCastleKingside',
      hintMove: 'd4e6',
      prompt: 'Puzzle 3: Cut It Off With a Knight',
      introText:
        'One more, with a knight. **Find the move** that stops Black’s kingside castle.',
      extraHintText:
        "Which knight move attacks a **dark square** right next to Black's king?",
      wrongMoveHighlight: {
        arrows: [
          { from: 'd4', to: 'e6', color: D15_SPOTLIGHT },
          { from: 'e6', to: 'f8', color: D15_MOVED },
        ],
        squares: [{ square: 'd4', color: D15_SPOTLIGHT }],
      },
      doneText:
        "Ne6! It **attacks f8**, right in the king's path. No legal O-O for Black now.",
      hintText: "That doesn't **stop the castle**. Try again.",
    },
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Repeat Lesson', action: 'repeat' },
    { label: 'Done', action: 'done' },
  ],
};

const DAY_16_PUZZLE_TIME: Lesson = {
  id: 'l1-d16-puzzle-time',
  level: 1,
  day: 16,
  title: 'Puzzle time!',
  endScreenTitle: '5 for 5.',
  // 5 tematski odvojenih puzli (razlicita figura/ideja svaki put), ne
  // ponovljena vezba istog tipa - jedna greska na puzzli 2 ne sme da oboji
  // i puzzle 1/3/4/5. Svaki dobija SVOJ segment na traci (vidi
  // Lesson.flatProgressSegments), obojen zeleno/roze nezavisno.
  flatProgressSegments: true,
  piece: {
    name: 'puzzle solving',
    glyph: '🧩',
    movement: 'static',
    bannerText: 'Puzzle Time!',
  },
  intro: {
    title: 'Puzzle time!',
    text: 'A puzzle is a chess position where you find the **best move** to win an advantage. This one is simple: one position, one move. Find the piece you can **take for free**. Tap it, then tap where it lands.',
  },
  introSteps: [
    {
      text: 'A puzzle is a chess position where you find the **best move** to win an advantage. This one is simple: one position, one move. Find the piece you can **take for free**. Tap it, then tap where it lands.',
      buttonText: 'Start Puzzling!',
    },
  ],
  steps: [
    {
      id: 'p1-queen-takes-queen',
      kind: 'puzzle',
      fen: '4k3/ppp2ppp/8/3q4/8/8/PPPQ1PPP/4K3 w - - 0 1',
      orientation: 'w',
      solution: ['d2d5'],
      prompt: 'White to play: take the free piece',
      introText: 'First one. Scan the board for anything **undefended**.',
      doneText: 'Queen captured. **Nothing traded back.**',
      hintText: 'Not that one. Something here is **hanging**. Look again.',
      extraHintText: 'Someone left their **queen** out in the open.',
    },
    {
      id: 'p2-rook-takes-bishop',
      kind: 'puzzle',
      fen: '8/1pp2k1p/6p1/p4p2/2Pb4/1P6/P2R1PPP/4K3 w - - 0 1',
      orientation: 'w',
      solution: ['d2d4'],
      prompt: 'White to play: take the free piece',
      introText: "Same idea. Check what your **rook's file** actually covers.",
      doneText: 'Rook takes **bishop**. On to the next.',
      hintText: 'Not quite. Look at the **file** your rook sits on.',
      extraHintText: "A **bishop** wandered onto your rook's line.",
    },
    {
      id: 'p3-bishop-takes-knight',
      kind: 'puzzle',
      fen: 'k6n/pppppp1p/8/8/8/8/PBPPPPPP/4K3 w - - 0 1',
      orientation: 'w',
      solution: ['b2h8'],
      prompt: 'White to play: take the free piece',
      introText: 'Longer reach this time. Follow the **diagonal** all the way.',
      doneText: 'All the way **across the board**.',
      hintText: 'Try again. Your bishop sees **further** than it looks.',
      extraHintText: 'Check the **far corner** of that diagonal.',
    },
    {
      id: 'p4-knight-takes-queen',
      kind: 'puzzle',
      fen: '1k6/p1pp1ppp/1pb5/4q3/1PP5/PQ1P1N2/4PPPP/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['f3e5'],
      prompt: 'White to play: take the free piece',
      introText: "Different piece, same question: **what's hanging?**",
      doneText: "Knight takes the **queen**. That's the whole move.",
      hintText:
        "Not that move. Knights jump in an **L**. Check what's in range.",
      extraHintText:
        "Knights jump in an L. **Queens** don't always see it coming.",
    },
    {
      id: 'p5-pawn-takes-bishop',
      kind: 'puzzle',
      fen: '1k1r3r/1pp2ppp/pn6/4b3/3P4/4P2N/PPP2PPP/2KR3R w - - 0 1',
      orientation: 'w',
      solution: ['d4e5'],
      prompt: 'White to play: take the free piece',
      introText: 'Last one. Find the **free piece** and close it out.',
      doneText:
        'Pawn does the work this time. Five puzzles, five pieces. Every one was **there for the taking**.',
      hintText: 'Not this time. Pawns only capture **to the side**.',
      extraHintText:
        "Pawns capture **sideways**, not straight. This one's ready.",
    },
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
  ],
};

// Day 17 - CEO red svakog topa se boji automatski (vidi
// LessonStep.highlightRookRanks), ova boja ostaje samo za strelicu koja
// pokazuje liniju saha (top koji upravo sahira -> kraljevo polje).
const D17_CHECK = '#07DA63';

const DAY_17_TWO_ROOKS_CHECKMATE: Lesson = {
  id: 'l1-d17-two-rooks-checkmate',
  level: 1,
  day: 17,
  title: 'Two Rooks Checkmate',
  piece: {
    name: 'two rooks',
    glyph: '♜',
    movement: 'static',
  },
  intro: {
    title: 'Two Rooks Checkmate',
    text: 'Two rooks and a lone king. **No king support needed.** Two rooks, working together, force the king to the **edge of the board**.',
  },
  steps: [
    {
      id: 'step1-spread-out',
      kind: 'teach',
      fen: '8/8/8/4k3/8/R7/1R6/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['b2b4'],
      suggestedMove: { uci: 'b2b4', label: 'Rb4' },
      prompt: 'Spread your rooks out',
      introText:
        "The goal: **cut off** the opponent's king. Move the rook to shrink the king's space by **one more line**.",
      doneText:
        'Line your rooks up **side by side**, not on the same file. Stacked, they block each other. Spread out, they cover the whole board.',
      hintText:
        'Not that one. **Spread the rooks out**, not on top of each other.',
      // Ceo red svakog topa se oboji automatski posle poteza - vidi
      // LessonStep.highlightRookRanks (DailyLessonActivity.tsx onMove).
      highlightRookRanks: true,
      // Korisnik mora da STIGNE da pogleda obojene redove pre nego sto
      // predje dalje - bez ovoga tabla se zatamni i Got it! sam puca posle
      // par sekundi (standardno "Next spreman" ponasanje), tacno dok je
      // highlight najbitniji.
      noAutoAdvance: true,
      nextButtonText: 'Got it!',
    },
    {
      id: 'step2-cutoff-and-check',
      kind: 'teach',
      // Beli kralj na g1 dodat da FEN bude validan (svaka pozicija mora da
      // ima oba kralja) - isti neutralni ugao kao u sva ostala 3 FEN-a ove
      // lekcije, bezbedno van svih linija koje tura kontrolise.
      fen: '8/8/4k3/R7/1R6/8/8/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['b4b6'],
      suggestedMove: { uci: 'b4b6', label: 'Rb6+' },
      prompt: 'Cut off, then check',
      introText:
        'Now the king is cut off. One rook holds it there, **the other delivers check**. Make the move.',
      doneText:
        "One rook **cuts off a rank** so the king can't cross it. The other checks and **pushes the king back**.",
      hintText: 'Not that one. **The other rook** delivers the check.',
      quizBoardHighlight: {
        arrows: [{ from: 'b6', to: 'e6', color: D17_CHECK }],
      },
      highlightRookRanks: true,
      noAutoAdvance: true,
      transitionText:
        'After every check, **the jobs swap**. The rook that just checked becomes the new cutoff. The other lines up the next check.',
      nextButtonText: 'Got it!',
    },
    {
      id: 'step3-keep-your-distance',
      kind: 'teach',
      fen: '8/8/8/2k5/R7/1R6/8/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['b3h3'],
      suggestedMove: { uci: 'b3h3', label: 'Rh3' },
      prompt: 'Keep your distance',
      introText:
        'The king is closing in on your rook. Slide that rook **as far from the king as possible**, along the same rank.',
      doneText:
        "Check too close and the king **captures your rook**. Keep the cutoff rook on the same rank, slid all the way across, **out of the king's reach**. Then you push it down another rank.",
      hintText:
        'Not that one. Slide it all the way across the rank, **away from the king**.',
      // Zasto NE Rb5+ - top bi dao sah, ali kralj na c5 stoji odmah pored i
      // prosto bi ga pojeo. Vidljivo ODMAH, pre bilo kog pokusaja.
      wrongPathPreview: {
        arrows: [{ from: 'b3', to: 'b5' }],
        squares: ['b5'],
      },
      highlightRookRanks: true,
      noAutoAdvance: true,
      transitionText:
        'Now finish it yourself. Same idea, **five moves to mate**.',
      nextButtonText: 'Got it!',
    },
    {
      id: 'main-exercise',
      kind: 'puzzle',
      fen: '8/8/7k/8/R7/R7/8/6K1 w - - 0 1',
      orientation: 'w',
      // Belo (korisnik) / crno (fiksno, UVEK isti potez - nema engine/random
      // logike za protivnika, vidi resolveOpponentReply u lessonEngine.ts).
      solution: [
        'a4a5', // 1. Ra5
        'h6g6', // 1... Kg6 (fiksno)
        'a3b3', // 2. Rb3
        'g6f6', // 2... Kf6 (fiksno)
        'b3b6', // 3. Rb6+
        'f6e7', // 3... Ke7 (fiksno)
        'a5a7', // 4. Ra7+
        'e7d8', // 4... Kd8 (fiksno)
        'b6b8', // 5. Rb8#
      ],
      prompt: 'Mate in 5: finish it yourself',
      introText:
        'First, **cut off the king** when you can. Then split your rooks and **take turns checking**, all the way to mate.',
      hintText:
        'That could work too. Learn the method that **always gets you there** first.',
      // Isti fiksan tekst na SVAKI promasaj, bez variranja/eskalacije - tacno
      // kako tiket trazi ("Same flow every time").
      hintTextAlways: true,
      // Strelica do TACNO JEDNOG resenja se otkriva odmah na prvi promasaj,
      // ne tek posle Hint klika - "hint koji nikad ne nudi vise opcija".
      revealArrowOnWrongMove: true,
      highlightRookRanks: true,
      moveExplanations: {
        0: "Ra5 cuts off rank 5. The king can't cross it. Fewer squares, no way back.",
        2: "Rooks need room to move. Keep them off the same file, or they get in each other's way.",
        4: 'One rook holds the rank. The other checks. Same two jobs, every time.',
        6: "Same idea, roles swapped. This rook checks now, that one holds the line. The king's running out of board.",
      },
      moveHighlights: {
        4: { arrows: [{ from: 'b6', to: 'f6', color: D17_CHECK }] },
        6: { arrows: [{ from: 'a7', to: 'e7', color: D17_CHECK }] },
      },
      doneText: 'You can checkmate with **two rooks** now. Every time.',
      celebrate: true,
    },
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Repeat lesson', action: 'repeat' },
    { label: 'Done', action: 'done' },
  ],
};

const DAY_18_SECOND_GAME: Lesson = {
  id: 'l1-d18-second-game',
  level: 1,
  day: 18,
  title: 'Game vs Jason',
  endScreenTitle: 'Second game complete.',
  // Pawny slika i dalje vidljiva (movement:'mascot', Pawny 2.0 - vidi
  // pawnyAvatar ispod) ali bez "Meet Pawny" re-intro teksta - samo ime i
  // snaga kao labela ispod slike, bot je vec predstavljen u Day 14.
  piece: {
    name: 'jason',
    glyph: '♟',
    movement: 'mascot',
    bannerText: 'Jason',
    subBannerText: 'Rated 150–350',
  },
  intro: {
    title: 'Meet Jason',
    text: "You've covered a lot since your first game. Time to test it. Meet **Jason**, a little sharper than Zanah. Rated **150 to 350**, and paying attention. Let's see what stuck.",
  },
  introSteps: [
    {
      text: "You've covered a lot since your first game. Time to test it. Meet **Jason**, a little sharper than Zanah. Rated **150 to 350**, and paying attention. Let's see what stuck.",
      buttonText: 'Ready',
    },
  ],
  // Day 18 "Pawny 2.0" - novi avatar kroz ceo chat (Pawny-jeve poruke I END
  // screen ostaju COACH poruke, ne diraju ovo - samo Pawny-jev lik u balonu).
  pawnyAvatar: '/opponents/jason.webp',
  opponentName: 'Jason',
  opponentTagline: 'Curious',
  pawnyAvatarFramed: true,
  steps: [
    {
      id: 'vs-pawny-2',
      kind: 'freePlay',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: [],
      prompt: 'Your Second Game',
      introText: "Make your first move **whenever you're ready**.",
      hintText: '',
      doneText:
        "Second **real game** down. Still no puzzles, still no hints. That's the part that counts.",
      // Nema motivationMessages (Outposty) za ovu partiju - tiket trazi SAMO
      // Pawny-jeve poruke na svakih 5 poteza, isto kao Day 14, ali nov pool;
      // ne izmisljam dodatan trenerov sloj koji tiket ne trazi.
      freePlayMessages: [
        "I've been practicing all week. Don't get used to easy wins.",
        "Still can't tell you why the knight moves like that. Works though.",
        "This one's tighter than I expected. I think.",
        'I remember losing a piece right about here last time. Not today.',
        'Somebody taught me what a fork is. Watch out.',
        'I used to hang my queen every game. Down to every other game now.',
        "You play like you've done this before. Rude, honestly.",
        'This is the part where I usually panic. Not yet.',
        "I looked up 'good chess moves' before this game. Didn't help much.",
        "Two games in and I still don't trust my own rooks.",
        "If I win this one, I'm retiring undefeated.",
        "You're playing like you've actually done the lessons.",
        'I upgraded from clueless to slightly less clueless.',
        "This board's seen one loss of mine already. Might see two.",
        'Whatever happens, this one counts more than the first.',
      ],
      // Malo manje nasumicnosti nego Day 14 default (0.8) - "malo ostriji"
      // Pawny. Relativno podesavanje, NE verifikovana 150-350 rtg kalibracija
      // (nema formule koja to povezuje).
      pawnyRandomMoveChance: 0.65,
    },
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Play again', action: 'repeat' },
    { label: 'Done', action: 'done' },
    { label: 'Game Review', action: 'review' },
  ],
};

const DAY_19_PAWN_PROMOTION: Lesson = {
  id: 'l1-d19-pawn-promotion',
  level: 1,
  day: 19,
  title: 'Pawn Promotion',
  // 4 tematski odvojena primera (dve trke, dve odbrane) - jedna greska na
  // bilo kom od njih ne sme da oboji i ostala tri (vidi
  // Lesson.flatProgressSegments).
  flatProgressSegments: true,
  piece: {
    name: 'pawn promotion',
    glyph: '♟',
    movement: 'static',
    bannerText: 'Pawn Promotion',
  },
  // Tiket nema poseban onboarding popup za ovu lekciju (za razliku od Day16/18) -
  // ovaj uvodni tekst sam napisala, standardan jedan ekran, "Let's start".
  intro: {
    title: 'Pawn Promotion',
    text: 'A pawn that reaches the last rank **becomes a queen**. Racing to promote, or **stopping the other side** from doing it, decides plenty of endgames. Two racing drills, two defending.',
  },
  steps: [
    {
      id: 'example1-white-races',
      kind: 'puzzle',
      fen: '8/6kp/8/8/P7/8/K7/8 b - - 0 1',
      orientation: 'w',
      // 1...h5 (crno, auto) pa naizmenicno belo(user)/crno(auto) - crni UVEK
      // gura h-pesaka, nema engine/random logike za protivnika.
      solution: [
        'h7h5', // 1...h5 (auto)
        'a4a5', // 2.a5
        'h5h4', // 2...h4 (auto)
        'a5a6', // 3.a6
        'h4h3', // 3...h3 (auto)
        'a6a7', // 4.a7
        'h3h2', // 4...h2 (auto)
        'a7a8q', // 5.a8=Q
        'h2h1q', // 5...h1=Q (auto)
        'a8h1', // 6.Qxh1
      ],
      prompt: 'White to move: win the race',
      introText:
        'This looks like a real race. Who gets a queen first? **Move fast**.',
      doneText: 'You got there first. **Queen takes queen**, race won.',
      hintText:
        "You have to be **fast** with your pawn. That's the only real way through.",
      // Samo dama je tacna ovde - top/lovac/skakac bi usporili/promenili
      // ishod trke, ne samo "drugi ukus" kao kod Pawn lekcije.
      requireExactPromotion: true,
    },
    {
      id: 'example2-black-races',
      kind: 'puzzle',
      fen: '8/k7/p7/8/8/7P/7K/8 b - - 0 1',
      orientation: 'b',
      // Crno (user) na potezu prvo - belo UVEK gura h-pesaka, auto.
      solution: [
        'a6a5', // 1...a5
        'h3h4', // 2.h4
        'a5a4', // 2...a4
        'h4h5', // 3.h5
        'a4a3', // 3...a3
        'h5h6', // 4.h6
        'a3a2', // 4...a2
        'h6h7', // 5.h7
        'a2a1q', // 5...a1=Q
        'h7h8q', // 6.h8=Q
        'a1h8', // 6...Qxh8+
      ],
      prompt: 'Black to move: win the race',
      introText: 'Your turn to race. **Push and promote** before White does.',
      doneText: 'Queen takes queen. You **won the race**.',
      hintText: 'This is a pawn race. **Whoever queens first wins**.',
      requireExactPromotion: true,
    },
    {
      id: 'example3-catch-the-pawn-black',
      kind: 'puzzle',
      fen: '8/8/p7/3k4/7P/8/8/3K4 b - - 0 1',
      orientation: 'b',
      // Crno (user) na potezu prvo, NE autoplay belog poteza - FEN se
      // koristi tacno kakav je. Belo UVEK gura h-pesaka (auto), dok ga
      // crni kralj ne uhvati.
      //
      // Tiket je dao VISE "ispravnih" polja po koraku (npr. Ke4/Ke5/Ke6 na
      // 1. potezu) - chess.js provera je pokazala da te tabele nisu
      // medjusobno konzistentne (npr. f7 sa table za 2. korak NIJE legalan
      // potez sa e5, polja iz 1. koraka na kom ta tabela za 2. korak
      // ocigledno racuna). Glavna linija ide preko Ke5-Kf6-Kg6-Kxh7; sve
      // dodatne grane su chess.js-verifikovane i takodje hvataju pesaka:
      // Ke6 (1. potez, umesto Ke5), i sa oba (Ke5 ILI Ke6) kao 2. potez -
      // Kf6 (glavni), Kf7 ili Kg8 (samo posle Ke6) ili Kf5 (samo posle Ke5,
      // ali OBAVEZNO nastavlja f5-g6 direktno, NE f5-f6 - ta putanja kasni
      // tacno jedan tempo i NE hvata pesaka, provereno). Kf6/Kf5/Kf7 grane se
      // spajaju na g6 i hvataju na h7 (g6h7); Kg8 grana ide direktno na h7
      // SVOJIM putem (posle 4.h7+ sah, Kxh7 sa g8 - vidi altMoves[6]), ne
      // prolazi kroz g6. Ke4 namerno NIJE dodat (tiket to eksplicitno
      // ostavlja "your call", nisam nezavisno proverila tu granu) - javi ako
      // i njega treba.
      solution: [
        'd5e5', // 1...Ke5 (ili Ke6, vidi altMoves[0])
        'h4h5', // 2.h5
        'e5f6', // 2...Kf6 (ili e6f6/e5f5/e6f7, vidi altMoves[2])
        'h5h6', // 3.h6
        'f6g6', // 3...Kg6 (ili f5g6/f7g6/f7g8, vidi altMoves[4])
        'h6h7', // 4.h7
        'g6h7', // 4...Kxh7 (ili g8h7 ako je 3...Kg8, vidi altMoves[6])
      ],
      altMoves: {
        0: ['d5e6'],
        2: ['e6f6', 'e5f5', 'e6f7'],
        4: ['f5g6', 'f7g6', 'f7g8'],
        6: ['g8h7'],
      },
      prompt: 'Black to move: catch the pawn',
      introText:
        "Stop. Don't just push blindly. Check if your king can **catch the pawn** first. Time to practice stopping a promotion.",
      doneText:
        "You caught it. **That's a draw**. Your own pawn can't queen either, for the same reason.",
      hintText:
        "That doesn't keep you in the race. Try a square **closer to the pawn's path**.",
    },
    {
      id: 'example4-catch-the-pawn-white',
      kind: 'puzzle',
      fen: '8/k7/8/p7/8/4K3/8/8 w - - 0 1',
      orientation: 'w',
      // Belo (user) na potezu prvo. Crno UVEK gura a-pesaka (auto, nikad
      // nista drugo). Za razliku od Example 3 (gde su grane dodavane rucno,
      // jedna po jedna), ovde je ceo niz POTPUNO resen unapred - pomocni
      // node skript (ne engine eval, nego tacna retrogradna pretraga svih
      // belih kraljevih poteza na svakom dosegljivom cvoru, do kraja - king+
      // pawn vs king je dovoljno mala pozicija da se potpuno resi, pouzdanije
      // od oslanjanja na engine-ovu "0.00" procenu) ispisao SVAKI beli potez
      // na SVAKOM dosegljivom cvoru koji i dalje garantuje hvatanje pesaka.
      // Glavna linija ide preko Kd3-c3-b3xa2; sve grane dole su deo tog istog
      // potpunog resenja, ne naknadno dodavane.
      solution: [
        'e3d3', // 1.Kd3 (ili Kd4/Kd2, vidi altMoves[0])
        'a5a4', // 1...a4
        'd3c3', // 2.Kc3 (ili Kc4/Kc2/Kc1 u zavisnosti od 1. poteza, altMoves[2])
        'a4a3', // 2...a3
        'c3b3', // 3.Kb3 (ili Kb1 u zavisnosti od 2. poteza, altMoves[4])
        'a3a2', // 3...a2
        'b3a2', // 4.Kxa2 (ili Kb1xa2, altMoves[6])
      ],
      altMoves: {
        0: ['e3d4', 'e3d2'],
        2: [
          // iz Kd4 grane
          'd4c3',
          'd4c4',
          // iz Kd2 grane
          'd2c3',
          'd2c1',
          'd2c2',
          // iz Kd3 (glavne) grane, dodatne opcije pored vec glavnog d3c3
          'd3c4',
          'd3c2',
        ],
        4: [
          'c4b3', // iz Kc4 (bilo koja grana koja tu stigne)
          'c1b1', // iz Kc1 (samo preko Kd2)
          'c2b3', // iz Kc2
          'c2b1', // iz Kc2, druga opcija
        ],
        6: ['b1a2'], // hvatanje sa b1 umesto b3
      },
      prompt: 'White to move: catch the pawn',
      introText:
        'Same idea, your turn to defend. **Catch the pawn** before it queens.',
      doneText: 'Pawn caught. You **stopped the promotion**.',
      hintText: "That doesn't get you **closer to the pawn**. Think again.",
      celebrate: true,
    },
  ],
  endScreenTitle: 'You are Pawn Promotion Master!',
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Repeat lesson', action: 'repeat' },
    { label: 'Done', action: 'done' },
  ],
};

// Day 20 Phase 2 - linije dame koje drze "kutiju" oko kralja
const D20_BOX = 'rgba(17, 198, 209, 0.45)';
const D20_FREE = 'rgba(7, 218, 99, 0.55)';
const d20Box = (squares: string[], free: string[] = []) => ({
  squares: [
    ...squares.map((square) => ({ square, color: D20_BOX, fill: true })),
    ...free.map((square) => ({
      square,
      color: D20_FREE,
      fill: true,
      dot: true,
    })),
  ],
});
const D20_FINAL_BOX = d20Box(
  ['b5', 'b6', 'b7', 'b8', 'a6', 'a5'],
  ['a7', 'a8']
);

const DAY_20_DELIVER_MATE: Lesson = {
  id: 'l1-d20-deliver-mate',
  level: 1,
  day: 20,
  title: 'Promote & Checkmate',
  piece: {
    name: 'checkmate',
    glyph: '♛',
    movement: 'static',
    bannerText: 'Deliver Mate',
  },
  intro: {
    title: 'Time to deliver mate',
    text: "You know how to promote a pawn. Now finish the game. Race to a **queen** first, then **checkmate** the lone king with it. Stuck? Hint's got you.",
  },
  introSteps: [
    {
      text: "You know how to promote a pawn. Now finish the game. Race to a **queen** first, then **checkmate** the lone king with it. Stuck? Hint's got you.",
      buttonText: "Let's Start",
    },
  ],
  steps: [
    {
      id: 'phase1-pawn-race',
      kind: 'puzzle',
      fen: '8/p7/1k6/6K1/8/8/7P/8 w - - 0 1',
      orientation: 'w',
      // Isti princip kao Day 19 trke - samo guranje pesaka je tacno, crni
      // UVEK gura a-pesaka (auto). Samo dama je tacna promocija (isti razlog
      // kao Day 19 - u trci je bilo koja druga figura stvarno pogresan izbor).
      solution: [
        'h2h4', // 1.h4
        'a7a5', // 1...a5 (auto)
        'h4h5', // 2.h5
        'a5a4', // 2...a4 (auto)
        'h5h6', // 3.h6
        'a4a3', // 3...a3 (auto)
        'h6h7', // 4.h7
        'a3a2', // 4...a2 (auto)
        'h7h8q', // 5.h8=Q
        'a2a1q', // 5...a1=Q (auto)
        'h8a1', // 6.Qxa1
        'b6c5', // 6...Kc5 (auto) - Phase 2 krece tacno odavde
      ],
      requireExactPromotion: true,
      moveExplanations: {
        8: "Take it. **Queen for queen**, and you're up a whole board.",
      },
      prompt: 'White to move: win the race',
      introText: 'Same idea as before. First queen wins the tempo. **Push**.',
      doneText:
        "Now finish it. **Corner the king**. Hint's there if you want it.",
      hintText: 'The only way to win this race: **push the pawn**.',
      // Korisnik treba vremena da pročita prelaznu poruku pre nego sto
      // klikne dalje u Phase 2 - vazna prekretnica, ne rutinski kraj koraka.
      noAutoAdvance: true,
      // Dugme koje prelazi u Phase 2 doslovno kaze "Start" (tiket: "U chatu
      // se pojavljuje dugme Start") - ovde je to isto dugme koje ucitava
      // sledeci korak (Phase 2 FEN se NASTAVLJA tacno odavde), ne posebna
      // in-chat komponenta - identican efekat (klik POKRECE Phase 2 i
      // TRENUTNO aktivira engine, jer je crni odmah na potezu).
      nextButtonText: 'Start',
    },
    {
      id: 'phase2-box-mate',
      kind: 'puzzle',
      // Nastavak posle 6...Kc5 (Phase 1). Ceo niz verifikovan u chess.js:
      // nijedan beli potez nije sah do mata, nigde pat.
      fen: '8/8/8/2k3K1/8/8/8/Q7 w - - 1 7',
      orientation: 'w',
      solution: [
        'a1a4', // 7.Qa4
        'c5d6', // 7...Kd6
        'a4e4', // 8.Qe4
        'd6c5', // 8...Kc5
        'e4d3', // 9.Qd3
        'c5b4', // 9...Kb4
        'd3c2', // 10.Qc2
        'b4b5', // 10...Kb5
        'c2c3', // 11.Qc3
        'b5a6', // 11...Ka6
        'c3b4', // 12.Qb4
        'a6a7', // 12...Ka7
        'b4b5', // 13.Qb5
        'a7a8', // 13...Ka8
        // Kralj ka c7 bilo kojim putem (uvek 4 koraka); crni ima samo a8/a7
        `${KING_APPROACH}c7`, // 14.Kf6 (npr.)
        ANY_LEGAL_REPLY, // 14...Ka7
        `${KING_APPROACH}c7`, // 15.Ke7
        ANY_LEGAL_REPLY, // 15...Ka8
        `${KING_APPROACH}c7`, // 16.Kd7
        ANY_LEGAL_REPLY, // 16...Ka7
        `${KING_APPROACH}c7`, // 17.Kc7
        ANY_LEGAL_REPLY, // 17...Ka8
        'b5b7', // 18.Qb7#
      ],
      kingApproachWrongText:
        'Bring your **king closer** to the enemy king. Any route works, as long as each step gets nearer.',
      stalemateText:
        "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square.",
      // Qb8# je takodje kiss of death (dama do kralja, cuva je Kc7)
      altMoves: { 22: ['b5b8'] },
      otherTypeMoves: {
        22: [
          ...['b5a4', 'b5a5', 'b5a6'].map((uci) => ({
            uci,
            message:
              "Super, that's checkmate too. Today we're learning the **kiss of death**, though: queen right next to the king, guarded by yours.",
          })),
          ...['b5b6', 'b5c5'].map((uci) => ({
            uci,
            message:
              "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square until the mate.",
          })),
        ],
      },
      keepMoveHighlights: true,
      moveExplanations: {
        0: "No check, just a wall. Rank 4 is closed. The king **can't come down**.",
        2: "The queen sits a **knight's jump** from the king. He's boxed in, a5 to d8.",
        4: 'Same trick, smaller box. Only **files a to c** left.',
        6: 'Two files left. Keep **shadowing** him.',
        8: "He steps, you follow at a **knight's jump**.",
        10: "One file left. He's **on the edge**.",
        12: "**REMEMBER THIS, IT MATTERS!** This is the picture you want for every queen mate. The king has just **2 squares**, a7 and a8. Always leave him at least one, or it's **stalemate**. Now it's your king's turn. **King up!**",
        14: 'The queen holds the box alone. Keep walking toward **c7**.',
        16: 'Closer.',
        18: 'One more step.',
        20: 'Now the queen goes **right next to the king**, guarded by yours.',
      },
      moveHighlights: {
        0: d20Box([
          'a4',
          'b4',
          'c4',
          'd4',
          'e4',
          'f4',
          'g4',
          'h4',
          'a5',
          'a6',
          'a7',
          'a8',
        ]),
        2: d20Box(['e4', 'a4', 'b4', 'c4', 'd4', 'e5', 'e6', 'e7', 'e8']),
        4: d20Box(['d3', 'a3', 'b3', 'c3', 'd4', 'd5', 'd6', 'd7', 'd8']),
        6: d20Box(['c2', 'a2', 'b2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']),
        8: d20Box(['c3', 'a3', 'b3', 'c4', 'c5', 'c6', 'c7', 'c8']),
        10: d20Box(['b4', 'a4', 'b5', 'b6', 'b7', 'b8']),
        12: D20_FINAL_BOX,
        14: D20_FINAL_BOX,
        16: D20_FINAL_BOX,
        18: D20_FINAL_BOX,
        20: D20_FINAL_BOX,
      },
      prompt: 'Checkmate with Queen + King',
      introText:
        'No checks. The queen **boxes the king in**, step by step. Then your king comes up.',
      hintText:
        "Not that one. Follow the plan: **box first, no checks**, then bring your king. Hint's there.",
      hintTextAlways: true,
      doneText:
        'Checkmate. The **kiss of death**: queen next to the king, guarded by yours.',
    },
  ],
  endScreenTitle: 'Congrats! You just delivered a checkmate!',
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Repeat lesson', action: 'repeat' },
    { label: 'Done', action: 'done' },
  ],
};

/**
 * Day 21 "Opposition" - svi FEN-ovi/potezi nizu E/F verifikovani i preko
 * chess.js i preko Lichess tablebase API-ja (ne samo chess.js legalnost -
 * STVARAN ishod dobija/remi), ne samo prepisani iz tiketa. Otkriveno pri
 * verifikaciji: u E (i njenom zrcalu F), POSTOJI drugi pobednicki potez osim
 * ciste opozicije (Kd6/Ke3 - kralj ide direktno ispred sopstvenog pesaka) -
 * tiket bi ga generickom "to pusta kralja nazad" porukom pogresno opisao kao
 * gubitak partije, pa ima sopstvenu, iskrenu poruku (otherTypeMoves ispod).
 */
const DAY_21_OPPOSITION: Lesson = {
  id: 'l1-d21-opposition',
  level: 1,
  day: 21,
  title: 'King Opposition',
  piece: {
    name: 'opposition',
    glyph: '♚',
    movement: 'static',
    bannerText: 'Opposition',
  },
  intro: {
    title: 'Opposition',
    text: "Two kings, **one empty square** between them. Whoever has to move first **gives ground**. That's what decides who promotes a pawn, or who's shut out for good.",
  },
  flatProgressSegments: true,
  steps: [
    {
      id: 'a-parallel-concept',
      kind: 'quiz',
      fen: '8/8/4k3/8/4K3/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Opposition',
      introText:
        'This is **opposition**. Kings facing off, one empty square between them, **same file or rank**. Whoever has to move gives ground. That lost ground is what lets a pawn slip through, or keeps one shut out for good.',
      doneText: 'Opposition: **one square** between, same file or rank.',
      hintText: '',
      nextButtonText: 'Got it!',
    },
    {
      id: 'b-parallel-practice',
      kind: 'teach',
      fen: '8/8/4k3/8/8/4K3/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['e3e4'],
      prompt: 'Take the Opposition',
      introText: 'Play the move that takes the **opposition**.',
      doneText:
        "That's it. Same file, **one square gap**, black has to move next.",
      hintText:
        'Not lined up yet. Same file or rank, **one square** between the kings.',
      nextButtonText: 'Got it!',
    },
    {
      id: 'c-diagonal-concept',
      kind: 'quiz',
      fen: '8/8/5k2/8/3K4/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Diagonal Opposition',
      introText:
        "Opposition doesn't need to be in a straight line. **Same diagonal**, one square between them, works exactly the same way.",
      doneText: 'Opposition works on the **diagonal** too.',
      hintText: '',
      nextButtonText: 'Got it!',
    },
    {
      id: 'd-diagonal-practice',
      kind: 'teach',
      fen: '8/8/5k2/8/8/3K4/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['d3d4'],
      prompt: 'Find the Diagonal',
      introText: 'Now find the **diagonal opposition**.',
      doneText:
        "Same idea, different angle. The gap's **on the diagonal** now. Black still has to give way.",
      hintText:
        'Not on the diagonal yet. Same distance from the corner square, **one gap** between the kings.',
      nextButtonText: 'Got it!',
    },
    {
      id: 'e-pawn-white',
      kind: 'puzzle',
      fen: '2k5/8/8/2PK4/8/8/8/8 w - - 0 7',
      orientation: 'w',
      // d5c6 (user, paralelna opozicija - dobija, provereno tablebase),
      // c8b8 (crni, skriptovano - tiket bira bas ovu granu, ne adaptivno),
      // c6d7 (user - dostize key square, provereno tablebase kao najbrzi mat).
      solution: ['d5c6', 'c8b8', 'c6d7'],
      otherTypeMoves: {
        0: [
          {
            uci: 'd5e6',
            message:
              "Good, that's the other kind of opposition. We need **the parallel one** here to keep the king out.",
          },
          {
            uci: 'd5d6',
            message:
              "That still keeps the win, just not the opposition trick we're drilling. Try the move that **takes the opposition**.",
          },
        ],
      },
      prompt: 'Opposition Earns the Win',
      introText:
        "Here's why opposition actually matters! You've got the technique. Now use it: an extra pawn, and **opposition gets it home**.",
      moveExplanations: {
        0: "The king can't get back in front of the pawn now. **Attack c8** next. That's the square your pawn needs to promote. **Play Kd7**.",
      },
      quizBoardHighlight: {
        arrows: [{ from: 'c5', to: 'c8', color: CM_PROTECT }],
      },
      doneText:
        "Now there's a **clear path to promotion**. That's why opposition matters.",
      hintText:
        'That lets the king back in front of the pawn. Look for the move that **takes the opposition** instead.',
      nextButtonText: 'Got it!',
    },
    {
      id: 'f-pawn-black',
      kind: 'puzzle',
      fen: '8/8/8/8/3pk3/8/8/3K4 b - - 0 7',
      orientation: 'b',
      // e4d3 (user, paralelna opozicija - dobija, provereno tablebase),
      // d1e1 (belo, skriptovano), d3c2 (user - key square, provereno tablebase).
      solution: ['e4d3', 'd1e1', 'd3c2'],
      otherTypeMoves: {
        0: [
          {
            uci: 'e4f3',
            message:
              "Good, that's the other kind of opposition. We need **the parallel one** here.",
          },
          {
            uci: 'e4e3',
            message:
              "That still keeps the win, just not the opposition trick we're drilling. Try the move that **takes the opposition**.",
          },
        ],
      },
      prompt: 'Opposition Works Both Ways',
      introText:
        'Same idea, other side. Find the move that boots the white king **off d1**.',
      moveExplanations: {
        0: "Opposition doesn't care about color. Whoever takes it wins the tempo. **Attack d1** next. That's the square your pawn needs to promote. **Play Kc2**.",
      },
      quizBoardHighlight: {
        arrows: [{ from: 'd4', to: 'd1', color: CM_PROTECT }],
      },
      doneText:
        "Now there's a **clear path to promotion**. That's why opposition matters.",
      hintText:
        'That lets the white king slip back. Look for the move that **takes the opposition** instead.',
      nextButtonText: 'Got it!',
      celebrate: true,
    },
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Repeat lesson', action: 'repeat' },
    { label: 'Done', action: 'done' },
  ],
};

/**
 * Day 22 "Material" - 9 FEN-ova verifikovani preko chess.js (sabran zbir
 * vrednosti figura, p1/n3/b3/r5/q9, poredjen sa tiketovim "tacan odgovor" za
 * svaki primer) - svi se poklapaju, bez korekcija.
 *
 * Dva uvodna popup-a (razlicit title) - umesto novog mehanizma, kombinacija
 * DVA VEC POSTOJECA: `intro`+`introSteps` (JEDNOclan niz, samo da dugme bude
 * "Next" umesto default "Let's start") za popup 1, pa `steps[0].preStepIntro`
 * (sopstveni title + `bullets` za vrednosti figura) za popup 2 - lanac je
 * automatski (loadStep nakon showIntro odmah provери preStepIntro na prvom
 * koraku). "Dizajn asset" za King=infinity nije dat (nema Figma linka) -
 * ovde je to prost Unicode "∞" karakter uz tekst, ne custom icon.
 *
 * Faza 1 (4 primera) je fiksnim redosledom; Faza 2 (5 primera, tacno jednom,
 * random redosled) koristi novo `Lesson.shuffleStepsFrom: 4`. Zato SVAKI od
 * tih 5 nosi IDENTICAN `doneText` (= tekst sa End Screen-a) - koji god od
 * njih slucajno ispadne poslednji (shuffle), to je tekst koji ce se prikazati
 * (DialogContainer cita `step.doneText` sa POSLEDNJEG koraka za End Screen
 * telo, ne poseban Lesson-level tekst).
 */
const MATERIAL_PROMPT = 'Who has the material advantage?';
const MATERIAL_HINT =
  "Pawn: 1. Knight: 3. Bishop: 3. Rook: 5. Queen: 9. King: can't be traded. Now do the math. Simple math for you.";
const MATERIAL_END_TEXT =
  "That's the first read in every position, before a single move gets played. More material, you press it. Less material, you find another plan. This is where strategy starts.";

function materialStep(
  id: string,
  fen: string,
  introText: string,
  correct: 'White' | 'Black'
): LessonStep {
  const correctIndex = correct === 'White' ? 0 : 1;
  const wrongColor = correct === 'White' ? 'Black' : 'White';
  return {
    id,
    kind: 'quiz',
    fen,
    orientation: 'w',
    solution: ['quiz'],
    prompt: MATERIAL_PROMPT,
    introText,
    quizOptions: ['White', 'Black'],
    quizCorrectIndex: correctIndex,
    // quizRetryOnWrong (isto kao Day 15 "Yes/No") - netacan odgovor NE
    // zavrsava primer, dugmad se otkljucaju, korisnik proba ponovo, bez
    // ogranicenja broja pokusaja (tiketov zahtev).
    quizRetryOnWrong: true,
    quizExplanationWrong: `Count again. I'm not convinced ${wrongColor}'s ahead there. **Pawn 1, knight 3, bishop 3, rook 5, queen 9.**`,
    extraHintText: MATERIAL_HINT,
    unlimitedQuizHint: true,
    // Vidi komentar iznad DAY_22 - End Screen telo cita doneText sa
    // POSLEDNJEG koraka, a koji je poslednji zavisi od shuffle-a.
    doneText: MATERIAL_END_TEXT,
    hintText: '',
  };
}

const DAY_22_MATERIAL: Lesson = {
  id: 'l1-d22-material',
  level: 1,
  day: 22,
  title: 'Material',
  piece: {
    name: 'material',
    glyph: '⚖',
    movement: 'static',
    bannerText: 'Material',
  },
  intro: {
    title: "What's a position evaluation?",
    text: "Every position has a score. Part of that score is **material**: who's holding more piece value. Today you learn to count it. Get it right and **you'll know what to play for** before you make a move.",
  },
  introSteps: [
    {
      text: "Every position has a score. Part of that score is **material**: who's holding more piece value. Today you learn to count it. Get it right and **you'll know what to play for** before you make a move.",
      buttonText: 'Next',
    },
  ],
  shuffleStepsFrom: 4,
  steps: [
    {
      ...materialStep(
        'warmup-1-pawns',
        '6k1/pp6/8/8/8/8/PPPP4/6K1 w - - 0 1',
        'Just pawns here. Count them.',
        'White'
      ),
      // Popup 2 ("Quick refresher") - prikazuje se PRE ovog, prvog koraka,
      // posle popup 1. Bullets = sam reminder vrednosti figura, bez custom
      // asset-a (vidi komentar iznad DAY_22).
      preStepIntro: {
        title: 'Quick refresher',
        text: "Here's what each piece is **worth**:",
        bullets: [
          '♙ Pawn: 1',
          '♘ Knight: 3',
          '♗ Bishop: 3',
          '♖ Rook: 5',
          '♕ Queen: 9',
          "♔ King: ∞ (can't be traded)",
        ],
        buttonText: "Let's Start",
      },
    },
    materialStep(
      'warmup-2-knight',
      '6k1/4p3/2n5/8/8/8/4P3/6K1 w - - 0 1',
      'One knight makes the difference. Spot it?',
      'Black'
    ),
    materialStep(
      'warmup-3-rook',
      '8/4pk2/3p1p2/2p5/5P2/1P3KP1/P7/3R4 w - - 0 1',
      'One rook says it all.',
      'White'
    ),
    materialStep(
      'warmup-4-bishop',
      '8/4p3/3pk3/2p5/1bP2P2/3P1K2/4P3/8 w - - 0 1',
      'One bishop tips the scale.',
      'Black'
    ),
    materialStep(
      'main-1-rooks',
      '1nb2rk1/pp3ppp/8/8/8/8/PP3PPP/1NBR1RK1 w - - 0 1',
      "Count the **rooks** first, this one's not close.",
      'White'
    ),
    materialStep(
      'main-2-hidden-bishop',
      'r1bq1rk1/ppp1bppp/2np1n2/4p3/4P3/2NP1N1P/PPP1BPP1/R2Q1RK1 w - - 0 1',
      "Don't just scan the center, check **every square**.",
      'Black'
    ),
    materialStep(
      'main-3-queen-vs-rooks',
      '3q2k1/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1',
      'A queen against two rooks. **Numbers over feelings**.',
      'White'
    ),
    materialStep(
      'main-4-pawn',
      'r2q1rk1/pppb1ppp/2np1n2/8/1b1PP3/2N2NP1/PPP2PBP/R1BQR1K1 w - - 0 1',
      'Just **one extra pawn** can be the whole story.',
      'White'
    ),
    materialStep(
      'main-5-bishops-vs-rook',
      '3r2k1/pp4pp/8/8/8/8/PP4PP/2B2BK1 w - - 0 1',
      'Two bishops against one rook. **Add it up**.',
      'White'
    ),
  ],
  endScreenTitle: 'You count material now.',
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Repeat lesson', action: 'repeat' },
    { label: 'Done', action: 'done' },
  ],
};

/**
 * Day 23 "Bridge" - cista informativna lekcija, BEZ sahovske table
 * (Lesson.boardless - vidi DailyLessonActivity.tsx za novi layout). Samo 3
 * Learn kartice: trading = `introSteps`, vrednosti figura i rokada =
 * `preStepIntro` ispred pitanja 3 i 8, 10 kviz pitanja = `steps` (kind:'quiz', bez quizRetryOnWrong - svaki klik, tacan
 * ili ne, ide dalje, standardan Next klik izmedju). `fen`/`orientation` na
 * svakom koraku su placeholderi (tip ih zahteva), nikad se ne prikazuju.
 *
 * Nekoliko tiketovih rečenica je imalo "but" usred kontrastne misli (Corner
 * rule - bez jastucnih reci) - zamenjeno sa "yet", bez promene smisla:
 * kartica 7 (en passant) i 2 od 10 score-tier poruka (4/10, 3/10, 5/10) -
 * ostalo preneto verbatim iz tiketa.
 */
const BRIDGE_PIECE_VALUES_BULLETS = [
  '♙ Pawn: 1',
  '♘ Knight: 3',
  '♗ Bishop: 3',
  '♖ Rook: 5',
  '♕ Queen: 9',
  "♔ King: ∞ (can't be traded)",
];
const BRIDGE_CORRECT_POOL = ["That's it.", 'Right.', "That's the one."];

function bridgeQuizStep(
  id: string,
  prompt: string,
  question: string,
  options: [string, string, string],
  correctIndex: 0 | 1 | 2,
  preStepIntro?: LessonStep['preStepIntro']
): LessonStep {
  return {
    id,
    kind: 'quiz',
    preStepIntro,
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    orientation: 'w',
    solution: ['quiz'],
    prompt,
    introText: question,
    quizOptions: options,
    quizCorrectIndex: correctIndex,
    quizCorrectFeedbackPool: BRIDGE_CORRECT_POOL,
    quizShowCorrectAnswerOnWrong: true,
    doneText: "Here's **how you did**.",
    hintText: '',
  };
}

const BRIDGE_CARD_VALUES: LessonStep['preStepIntro'] = {
  title: 'Quick refresher',
  text: "Here's what each piece is **worth**:",
  bullets: BRIDGE_PIECE_VALUES_BULLETS,
  buttonText: 'Got it',
};
const BRIDGE_CARD_CASTLING: LessonStep['preStepIntro'] = {
  title: 'Castling: yes or no',
  text: "You can castle if **neither the king nor that rook has moved**, nothing sits between them, and the king isn't in check, doesn't pass through check, and doesn't land in check. Break any of those, it's off the table.",
  buttonText: 'Got it',
};

const DAY_23_BRIDGE: Lesson = {
  id: 'l1-d23-bridge',
  level: 1,
  day: 23,
  title: 'Learn & Quiz Time',
  boardless: true,
  piece: {
    name: 'chess essentials',
    glyph: '♟',
    movement: 'static',
    bannerText: 'Chess Essentials',
  },
  intro: {
    title: 'Rule number 1: "Up material? Start trading."',
    text: "Fewer pieces on the board favors the side that's already ahead. Trade knights, bishops, rooks, queens. **Keep your pawns**, they're your endgame plan.",
  },
  introSteps: [
    {
      title: 'Rule number 1: "Up material? Start trading."',
      text: "Fewer pieces on the board favors the side that's already ahead. Trade knights, bishops, rooks, queens. **Keep your pawns**, they're your endgame plan.",
      buttonText: 'Start quiz',
    },
  ],
  steps: [
    bridgeQuizStep(
      'quiz-1-material',
      'Question 1 of 10',
      "You're **ahead in material**. What's usually the smart plan?",
      [
        'Trade pieces, keep your pawns',
        'Trade pawns, keep your pieces',
        'Avoid every trade',
      ],
      0
    ),
    bridgeQuizStep(
      'quiz-2-king-endgame',
      'Question 2 of 10',
      'When does the king become a **fighting piece**?',
      ['The opening', 'The middlegame', 'The endgame'],
      2
    ),
    bridgeQuizStep(
      'quiz-3-piece-value',
      'Question 3 of 10',
      'Which piece is **worth the most**?',
      ['Rook', 'Queen', 'Bishop'],
      1,
      BRIDGE_CARD_VALUES
    ),
    bridgeQuizStep(
      'quiz-4-origin',
      'Question 4 of 10',
      'Where did chess **originally come from**?',
      ['India', 'Italy', 'China'],
      0
    ),
    bridgeQuizStep(
      'quiz-5-ranks',
      'Question 5 of 10',
      'What do we call the rows that go **from 1 to 8** on the board?',
      ['Files', 'Ranks', 'Diagonals'],
      1
    ),
    bridgeQuizStep(
      'quiz-6-middlegame',
      'Question 6 of 10',
      'Which phase comes **right after the opening**?',
      ['Endgame', 'Middlegame', 'Checkmate'],
      1
    ),
    bridgeQuizStep(
      'quiz-7-promotion',
      'Question 7 of 10',
      "What's it called when your pawn **reaches the last rank** and becomes a queen?",
      ['En passant', 'Castling', 'Promotion'],
      2
    ),
    bridgeQuizStep(
      'quiz-8-castling',
      'Question 8 of 10',
      "You **can't castle** if...",
      [
        'Your king has already moved',
        'Your bishop already moved.',
        'You have more pawns than your opponent',
      ],
      0,
      BRIDGE_CARD_CASTLING
    ),
    bridgeQuizStep(
      'quiz-9-squares',
      'Question 9 of 10',
      'How many **squares** are on a chessboard?',
      ['32', '64', '100'],
      1
    ),
    bridgeQuizStep(
      'quiz-10-pawns',
      'Question 10 of 10',
      'How many **pawns** does each player start with?',
      ['6', '10', '8'],
      2
    ),
  ],
  scoreSummary: {
    stepIds: [
      'quiz-1-material',
      'quiz-2-king-endgame',
      'quiz-3-piece-value',
      'quiz-4-origin',
      'quiz-5-ranks',
      'quiz-6-middlegame',
      'quiz-7-promotion',
      'quiz-8-castling',
      'quiz-9-squares',
      'quiz-10-pawns',
    ],
    tiers: [
      {
        min: 10,
        title: 'Absolute genius',
        text: 'Absolute genius! Total chess mastery, **not a single wrong answer**!',
      },
      {
        min: 9,
        title: 'So close',
        text: 'So close! Just **one wrong answer** kept you from ultimate chess glory.',
      },
      {
        min: 8,
        title: 'Sharp mind',
        text: "Sharp mind! That's a **serious display** of chess knowledge.",
      },
      {
        min: 7,
        title: 'Solid score',
        text: 'Solid score! You clearly **know your chess stuff**, almost impressed!',
      },
      {
        min: 6,
        title: 'Not bad',
        text: 'Not bad! Your chess brain is definitely **starting to kick in**.',
      },
      {
        min: 5,
        title: 'Halfway there',
        text: 'Halfway there! Average score, yet we both know you can **push higher**.',
      },
      {
        min: 4,
        title: 'Ouch',
        text: 'Not a total disaster, yet your chess IQ is taking a hit. **Try again!**',
      },
      {
        min: 3,
        title: 'Keep practicing',
        text: 'Chess trivia is tough, yet you can definitely **do better** than this!',
      },
      {
        min: 2,
        title: 'Needs work',
        text: "Well, at least it's not a 1/10... barely! **Hit retry** and test your brain again.",
      },
      {
        min: 0,
        title: 'Back to the books',
        text: 'Ouch! Did you guess every answer with your eyes closed? Time to **open the books**!',
      },
    ],
  },
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Repeat Quiz', action: 'repeat' },
    { label: 'Done', action: 'done' },
  ],
};

/**
 * Day 24 "Game 3" - treca prava Pawny partija, isti obrazac kao Day 14/18
 * (kind:'freePlay'). Pawny 3.0 avatar (slika koju je korisnica poslala,
 * sacuvana kao public/pawny/pawny3.webp).
 *
 * NAMERNO izostavljen "dinamicki opener" (prva poruka na osnovu STVARNOG
 * ishoda Game 2 za tog korisnika) - tiket sam predvidja ovaj fallback ako
 * podatak nije lako dostupan: "Ako to nije lako dostupno na backend-u...
 * fallback je da se prva poruka i dalje bira nasumicno iz pool-a". Provereno
 * citanjem koda (ne pogadjam): apps/chessroulette-web/prisma/schema.prisma
 * nema NIJEDAN model za ishod partije/lekcije po korisniku (samo
 * Account/Session/User/Chapter/Lesson/LessonTag - Lesson/LessonTag su za
 * drugaciju "Learn" opening funkciju, ne DailyLesson), a cela DailyLesson
 * progres/stanje je vec ustanovljeno kao session-only (Movex room state, ne
 * perzistira kroz lekcije - svaka lekcija je zaseban room/URL). Nema
 * backend endpoint-a niti bilo kakve postojece perzistencije da se ovo
 * precita pre starta Game 3 - ne izmisljam lazan/fake ishod. Pool od 15
 * poruka (dole) radi nepromenjeno, standardno nasumicno biranje bez
 * ponavljanja iste dva puta zaredom - ISTI generican mehanizam kao Day
 * 14/18, ne treba nista novo.
 *
 * Tiket pominje (ne kao Acceptance Criteria) da "treba razmisliti" o
 * 10-minutnom satu - korisnica je eksplicitno odlucila da ga NE zeli (ni
 * probni dodatak nije zadrzan) - partija ostaje netajmovana, isto kao Day
 * 14/18.
 */
const DAY_24_THIRD_GAME: Lesson = {
  id: 'l1-d24-third-game',
  level: 1,
  day: 24,
  title: 'Game vs Mile',
  endScreenTitle: 'Third game complete.',
  piece: {
    name: 'mile',
    glyph: '♟',
    movement: 'mascot',
    bannerText: 'Mile',
    subBannerText: 'Rated 200–400',
  },
  intro: {
    title: 'Meet Mile',
    text: "Two games down. Meet **Mile**, **the sharpest yet**. Rated **200 to 400**. Let's see how close this one really is.",
  },
  introSteps: [
    {
      text: "Two games down. Meet **Mile**, **the sharpest yet**. Rated **200 to 400**. Let's see how close this one really is.",
      buttonText: 'Ready',
    },
  ],
  // Day 24 "Pawny 3.0" - novi avatar kroz ceo chat (isti princip kao Day 18
  // pawny2.webp).
  pawnyAvatar: '/opponents/mile.webp',
  opponentName: 'Mile',
  opponentTagline: 'Stubborn',
  pawnyAvatarFramed: true,
  steps: [
    {
      id: 'vs-pawny-3',
      kind: 'freePlay',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: [],
      prompt: 'Game 3',
      introText: "Make your first move **whenever you're ready**.",
      hintText: '',
      doneText:
        "Third real game down. Still no puzzles, still no hints. **Three in a row** now, that's the part that counts.",
      // Nov, poseban pool - ne mesa se sa Day 14/18 pool-om (tiketov zahtev).
      freePlayMessages: [
        "Third game. I'm basically a veteran now.",
        'I actually knew that opening had a name this time.',
        "Two games taught me a few things. Let's see if I actually learned them.",
        "I still count on my fingers sometimes. Don't judge.",
        'This one I actually prepared for. Barely.',
        "Whatever happened in your last two games, today's the one that matters.",
        'Someone told me castling early is good. I did it. Feels weird.',
        "I've stopped hanging my queen in move ten. Progress.",
        "I've watched two of my own games back. Learned more than I expected.",
        "This board doesn't scare me anymore. The position still does.",
        "I know what a fork is now. Doesn't mean I can dodge one.",
        'Third game, same nerves, slightly better math.',
        "If this one goes sideways, I'm blaming the opening.",
        "I've read about the endgame. Reading and playing are different things.",
        "Two games made me stubborn, not smart. Let's go.",
      ],
      // Dalji korak u istom pravcu kao Day 14 (0.8) -> Day 18 (0.65) - "jos
      // ostriji" Pawny za Game 3 (tiket: +50 rtg na obe granice). Relativno
      // podesavanje, ISTA napomena kao Day 18 - nije verifikovana tacna rtg
      // kalibracija (nema formule koja ovaj broj povezuje sa rtg brojem).
      pawnyRandomMoveChance: 0.5,
    },
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Play again', action: 'repeat' },
    { label: 'Done', action: 'done' },
    { label: 'Game Review', action: 'review' },
  ],
};

/**
 * Day 25 "Mate in One" - 5 jednopoteznih mat-zadataka, isti obrazac kao Day
 * 16 "Puzzle time!" (kind:'puzzle', jednoclan `solution`, `extraHintText` =
 * tiketov "Secret hint", standardni dvostepeni Hint - tier1 oznaci figuru
 * sa solution[0].from, tier2 doda strelicu - ne treba nista novo, isti
 * generican mehanizam kao svuda). Sve 5 pozicija nezavisno provereno preko
 * chess.js: legalne, nijedna nije vec u sahu, odigran potez je mat, I
 * (bitno, tiket to tvrdi) svaki je JEDINI legalan potez koji daje mat u toj
 * poziciji - potvrdjeno, bez korekcija.
 *
 * Tiket daje DVA razlicita teksta za trenutak zavrsetka 5. zagonetke - svoj
 * "On correct" red PO zagonetki ("Pawn holds the queen...") I poseban
 * "Completion screen" body ("Five mates, five patterns..."). Mehanizam ima
 * mesta za SAMO JEDAN (End Screen telo cita doneText POSLEDNJEG koraka, isti
 * princip kao Day 16/22/23) - zadrzala sam Completion screen tekst (on se
 * stvarno vidi u End Screen popup-u), ne obe verzije.
 */
const DAY_25_MATE_IN_ONE: Lesson = {
  id: 'l1-d25-mate-in-one',
  level: 1,
  day: 25,
  title: 'Checkmate in One with the Queen',
  endScreenTitle: '5 for 5.',
  flatProgressSegments: true,
  piece: {
    name: 'mate in one',
    glyph: '♕',
    movement: 'static',
    bannerText: 'Mate in One',
  },
  intro: {
    title: 'Mate in one',
    text: "Five positions, **one move each**. Your job: **find checkmate**. Tap the piece, then tap the square it mates from. Stuck? The hint's always there.",
  },
  introSteps: [
    {
      text: "Five positions, **one move each**. Your job: **find checkmate**. Tap the piece, then tap the square it mates from. Stuck? The hint's always there.",
      buttonText: 'Deliver Mate!',
    },
  ],
  steps: [
    {
      id: 'p1-back-rank',
      kind: 'puzzle',
      fen: '6k1/5ppp/8/8/8/8/4Q3/K7 w - - 0 1',
      orientation: 'w',
      solution: ['e2e8'],
      prompt: 'Queen mates on the back rank',
      introText:
        'Find the move that ends it. **His own pawns** are in the way.',
      doneText: "King's **out of moves**. Mate.",
      hintText: "Not yet. Look at what's **blocking his own escape**.",
      extraHintText:
        "His pawns never left home. Now they're the trap. Check the **back rank**.",
    },
    {
      id: 'p2-knight-support',
      kind: 'puzzle',
      fen: 'k7/8/8/N7/8/1Q6/8/4K3 w - - 0 1',
      orientation: 'w',
      solution: ['b3b7'],
      prompt: 'Queen mates with knight support',
      introText: "One move. Your knight's **already helping**.",
      doneText: "Not one square left. **That's mate.**",
      hintText: 'Not that square. The **knight** already covers one side.',
      extraHintText:
        'The knight already covers his escape. Find the **queen move** that finishes it.',
    },
    {
      id: 'p3-bishop-mate',
      kind: 'puzzle',
      fen: '7k/Q7/8/8/8/8/8/KB6 w - - 0 1',
      orientation: 'w',
      solution: ['a7h7'],
      prompt: 'Queen and bishop mate',
      introText: "One move finishes this. Your bishop's **lined up**.",
      doneText: 'Queen and bishop **close the door**. Mate.',
      hintText: 'Not quite. Your **bishop** already does half the work.',
      extraHintText:
        "Your bishop's already lined up. Bring the **queen in behind it**.",
    },
    {
      id: 'p4-rook-mate',
      kind: 'puzzle',
      fen: '7k/8/8/8/Q7/8/8/K5R1 w - - 0 1',
      orientation: 'w',
      solution: ['a4h4'],
      prompt: 'Queen and rook mate',
      introText: 'One move. Your rook already **cuts off an escape**.',
      doneText: 'Rook cuts, **queen finishes**. Mate.',
      hintText: 'Not that one. The **rook** already holds one side.',
      extraHintText:
        'The rook already cut off one side. **Queen takes the other.**',
    },
    {
      id: 'p5-pawn-mate',
      kind: 'puzzle',
      fen: 'k7/8/P7/8/8/8/8/1Q2K3 w - - 0 1',
      orientation: 'w',
      solution: ['b1b7'],
      prompt: 'Queen and pawn mate',
      introText: "One move. That pawn's doing **more than you think**.",
      doneText:
        'Five mates, five patterns, **one queen**. You found the move each time.',
      hintText: 'Not yet. One **pawn** already does half the job.',
      extraHintText: 'One pawn, one queen, **nowhere for the king** to go.',
    },
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
  ],
};

/**
 * Day 26 "Perpetual Check" - tiket je oznacen kao "Day 25" (isti broj kao
 * prethodna lekcija) - ocigledna greska u numeraciji, nastavljam redosled
 * kao Day 26.
 *
 * Svo troje FEN-ova + skriptovane linije nezavisno provereno preko chess.js
 * (legalnost, sah na svakom potezu korisnika, nijedan korak slucajno mat/pat,
 * stvarna threefold repeticija na Primeru 2 - chess.js.isThreefoldRepetition()
 * === true). Primeri 1 i 3 (7 sahova) nisu provereni kroz DOSLOVNU
 * ponovljenu liniju (tiket daje samo delimican obrazac), nego kroz pravi
 * minimax: POSTOJI damin niz poteza koji garantuje 7 ciklusa saha BEZ MATA,
 * bez obzira KOJE legalno bekstvo kralj odabere u svakom koraku - jaca
 * garancija od "ova tacna linija radi", jer korisnik sme da odigra BILO KOJI
 * legalan sah (tiketov zahtev), ne samo kanonski.
 *
 * `requireLegalCheck` + ANY_LEGAL_CHECK/ANY_LEGAL_REPLY (vidi definicije) -
 * genericki mehanizam izgradjen za ovu lekciju: BILO KOJI legalan sah je
 * tacan potez (ne fiksno polje), protivnik (kralj) odgovara BILO KOJIM
 * legalnim potezom (uvek jedini legalan je bekstvo kraljem - provereno,
 * nijedna druga crna figura nikad nema legalan potez dok je kralj u sahu u
 * ovim pozicijama), a Hint strelica se racuna UZIVO (findSafeCheckMove,
 * lokalan minimax) jer fiksna "kanonska" linija prestaje da vazi cim kralj
 * (ili user) jednom odstupi od nje.
 *
 * "Highlight 6th rank" iz tiketovog opisa Primera 3 (vizuelno isticanje
 * celog 6. reda) NIJE dodato - nema postojeceg "highlight odmah pri
 * ucitavanju" mehanizma za puzzle korake van wrongPathPreview (semanticki
 * pogresna boja/svrha za ovo) - tekst vec kaze "along the 6th rank", nije u
 * Acceptance Criteria, pa nisam gradila nov mehanizam za to.
 */
function perpetualCheckSolution(checks: number): string[] {
  const arr: string[] = [];
  for (let i = 0; i < checks; i++) {
    arr.push(ANY_LEGAL_CHECK);
    if (i < checks - 1) arr.push(ANY_LEGAL_REPLY);
  }
  return arr;
}

const DAY_26_PERPETUAL_CHECK: Lesson = {
  id: 'l1-d26-perpetual-check',
  level: 1,
  day: 26,
  title: 'Perpetual Check',
  endScreenTitle: "That's perpetual check.",
  piece: {
    name: 'perpetual check',
    glyph: '♛',
    movement: 'static',
    bannerText: 'Perpetual Check',
  },
  intro: {
    title: 'Perpetual check',
    text: 'Check the king again and again. If it can never get away, **neither side can make progress**. That forces a draw. This is a **perpetual check**.',
  },
  introSteps: [
    {
      text: 'Check the king again and again. If it can never get away, **neither side can make progress**. That forces a draw. This is a **perpetual check**.',
      buttonText: "Let's go",
    },
  ],
  steps: [
    {
      id: 'example1-lone-king',
      kind: 'puzzle',
      fen: '6k1/8/8/8/4Q3/8/8/K7 w - - 0 1',
      orientation: 'w',
      solution: perpetualCheckSolution(7),
      requireLegalCheck: true,
      prompt: 'The queen alone chases a king with nowhere to hide',
      introText:
        "The queen alone chases this king, and **any check works**. Give check, over and over - that's the whole idea.",
      doneText:
        "Why perpetual check? When you're **down on material**, a draw is a good result. Now see it in real positions.",
      hintText:
        "The point: **check the king again and again**. Press Hint if you're stuck.",
      hintTextAlways: true,
      unsafeCheckText:
        "That's a check, just not the safe one. Find the check that keeps the king running forever.",
      extraHintText: 'Any legal check works here. **Keep the king running.**',
      nextButtonText: "Let's go!",
    },
    {
      id: 'example2-down-material',
      kind: 'puzzle',
      fen: '6k1/1pp3p1/p1n5/4b2Q/8/8/1r1r4/6K1 w - - 0 1',
      orientation: 'w',
      solution: perpetualCheckSolution(4),
      requireLegalCheck: true,
      prompt: 'Down material, saving half a point with a perpetual',
      introText:
        "Black is up in material. You're not winning this one. **The draw is sitting right here**. Don't let the king breathe.",
      doneText:
        "Same two squares, over and over. Black can't stop it. **Draw by repetition.**",
      hintText:
        "That's not check. Down this much material, **check is all you've got**. Try again, or use Hint.",
      hintTextAlways: true,
      unsafeCheckText:
        "That's a check, just not the one that holds the draw. Stick to the safe square.",
      extraHintText:
        'One of **two squares** keeps this going. Hint shows you which.',
    },
    {
      id: 'example3-sixth-rank',
      kind: 'puzzle',
      fen: '1k4rr/8/7b/7p/3Q1p2/7P/6P1/7K w - - 0 1',
      orientation: 'w',
      solution: perpetualCheckSolution(7),
      requireLegalCheck: true,
      prompt: 'A perpetual check along the 6th rank',
      introText:
        'Find the perpetual check along **the 6th rank**. Black is stronger on material here, and a draw would suit you. Just dance along the 6th rank.',
      doneText:
        'Check, check, check. The king **never gets a say**. Three examples, one pattern.',
      hintText:
        'Not check. Black is ahead on material. Stay on the **6th rank** and keep checking.',
      hintTextAlways: true,
      unsafeCheckText:
        "That's a check, just not the one that keeps the dance going. Find the safe square on the 6th rank.",
      extraHintText:
        'Stay on the **6th rank**. Hint shows you the exact square.',
    },
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
  ],
};

/**
 * Day 27 "Chess Notation" - tiket je oznacen kao "Day 26" (isti broj kao
 * prethodna lekcija) - ocigledna greska u numeraciji, nastavljam kao Day 27.
 *
 * Sva 3 dela (A/B/C, 16 primera ukupno) NEMAJU auto-advance (`noAutoAdvance`
 * na svakom koraku) - korisnica eksplicitno trazila rucni Next klik svuda,
 * da stigne da pročita objasnjenje (prvobitno je bio auto-advance na tacan
 * odgovor, ukinut na njen zahtev). 4 kratke prelazne poruke (pocetna +
 * izmedju B/C + dve unutar C-ovog uvoda) NISU racunate u "16/16" traci
 * (vidi LessonStep.excludeFromProgress - nov, generican mehanizam).
 *
 * Deo B (markSquares) i netacan odgovor u Delu A/C - obelezavaju POGRESNO
 * izabrano polje na tabli (plavi okvir + crvena tackica - vidi
 * wrongMarkedSquare u DailyLessonActivity.tsx), uz TACNO polje istovremeno
 * (zeleno/zuto fill + plava tackica, `quizBoardHighlight`). Jedan pokusaj -
 * korak se odmah zavrsava i na netacan odgovor, korisnik bira kad ide dalje.
 */
// Puna (fill, ne outline) zuta pozadina za "koje je ovo polje" oznake -
// korisnica trazila, tanak 3px okvir se slabo video na praznoj tabli.
const NOTATION_SQUARE_FILL_COLOR = 'rgba(255, 199, 0, 0.55)';

function notationSquareQuiz(
  id: string,
  highlightSquare: string,
  options: [string, string],
  correctIndex: 0 | 1
): LessonStep {
  return {
    id,
    kind: 'quiz',
    fen: '8/8/8/8/8/8/8/8 w - - 0 1',
    orientation: 'w',
    solution: ['quiz'],
    prompt: 'Name the square',
    introText: "What's this square **called**?",
    quizOptions: options,
    quizCorrectIndex: correctIndex,
    // BEZ quizRetryOnWrong - jedan pokusaj, kao Deo B (korisnica eksplicitno
    // trazila da pogresan odgovor ne dozvoljava dalje pogadjanje, samo
    // oznacavanje pogresnog/tacnog polja na tabli pa rucni Next).
    quizExplanation: `Right. That's ${options[correctIndex]}.`,
    quizExplanationWrong:
      "Read it in **two steps**: find the letter below the square, then the number beside it. That's your square.",
    // Puna zuta pozadina (fill, ne outline) - korisnica trazila, tanak okvir
    // se slabo video na praznoj tabli. Zuta i ne plava/zelena - ovo je sam
    // PREDMET pitanja (prikazano UNAPRED, pre bilo kog odgovora), ne potvrda
    // tacnog odgovora.
    quizBoardHighlight: {
      squares: [
        {
          square: highlightSquare,
          color: NOTATION_SQUARE_FILL_COLOR,
          fill: true,
          dot: true,
        },
      ],
    },
    quizBoardHighlightUpfront: true,
    // Bez auto-advance-a - korisnica eksplicitno trazila rucni Next klik
    // kroz celu lekciju, da stigne da pročita objasnjenje.
    noAutoAdvance: true,
    // Slovo+broj animacija (vidi LessonStep.revealSquareAnimation) - i na
    // tacan i na netacan odgovor, korisnicin eksplicitan zahtev.
    revealSquareAnimation: true,
    doneText: 'Square named.',
    hintText: '',
  };
}

function notationFindSquare(
  id: string,
  targetSquare: string,
  introText: string,
  overrides: Partial<LessonStep> = {}
): LessonStep {
  return {
    id,
    kind: 'markSquares',
    fen: '8/8/8/8/8/8/8/8 w - - 0 1',
    orientation: 'w',
    solution: [targetSquare],
    prompt: 'Find the square',
    introText,
    // Bez strelica (korisnicin eksplicitan zahtev) - pogresno obelezeno
    // polje se vec vidi samo po sebi (plavi okvir + crvena tackica, vidi
    // wrongMarkedSquare u DailyLessonActivity.tsx), ovaj tekst samo
    // objasnjava METODU citanja koordinata. Korak se ODMAH zavrsava i na
    // netacan pokusaj (korisnik mora moci da klikne Next, ne ceka se drugi
    // pokusaj) - vidi finalizeMarkAttempt u DailyLessonActivity.tsx.
    firstMissText:
      "Let's read this one together. Follow the rank across, and the file up. Where they cross, that's your square.",
    retryPromptText: "Here's **the square**. Take a look, then we move on.",
    // Fill, ne outline - isti razlog kao gore (Part A) - bolje se vidi.
    quizBoardHighlight: {
      squares: [
        { square: targetSquare, color: '#07DA63', fill: true, dot: true },
      ],
    },
    // Slovo+broj animacija (vidi LessonStep.revealSquareAnimation) - i na
    // tacan i na netacan odgovor, korisnicin eksplicitan zahtev.
    revealSquareAnimation: true,
    doneText: "That's it. **Next square.**",
    hintText: '',
    ...overrides,
  };
}

function notationWriteMove(
  id: string,
  fen: string,
  moveUci: string,
  introText: string,
  options: [string, string],
  overrides: Partial<LessonStep> = {}
): LessonStep {
  return {
    id,
    kind: 'quiz',
    // `fen` je POLAZNA pozicija (figura na polazno polje, NE na odrediste) -
    // tabla stvarno odigra `moveUci` cim se korak ucita, korisnica trazila
    // da vidi PRAVI potez (npr. konj Ng1-f3), ne gotovu poziciju.
    fen,
    orientation: 'w',
    solution: ['quiz'],
    prompt: 'Write the move',
    introText,
    // LessonStep.playMoveOnLoad - odigraj potez CIM se korak ucita, pre bilo
    // kog odgovora (vidi beginStep u DailyLessonActivity.tsx).
    playMoveOnLoad: moveUci,
    quizOptions: options,
    quizCorrectIndex: 0,
    // BEZ quizRetryOnWrong - jedan pokusaj (vidi notationSquareQuiz iznad).
    quizExplanation: 'Right.',
    quizExplanationWrong:
      'Read it again: **letter below, number beside**. Where they cross is your square. Only one option matches.',
    // Bez auto-advance-a - korisnica eksplicitno trazila rucni Next klik
    // kroz celu lekciju, da stigne da pročita objasnjenje.
    noAutoAdvance: true,
    // Slovo+broj animacija na POLJU iz tacne notacije (npr. "Nf3" -> f3) -
    // vidi LessonStep.revealSquareAnimation.
    revealSquareAnimation: true,
    doneText: 'Move written.',
    hintText: '',
    ...overrides,
  };
}

const DAY_27_CHESS_NOTATION: Lesson = {
  id: 'l1-d27-chess-notation',
  level: 1,
  day: 27,
  title: 'Chess Notation',
  endScreenTitle: 'You can read the board now.',
  flatProgressSegments: true,
  piece: {
    name: 'chess notation',
    glyph: '♟',
    movement: 'static',
    bannerText: 'Chess Notation',
  },
  intro: {
    title: 'Chess notation',
    text: 'The board is built from files, A to H, and ranks, 1 to 8. Put them together and every square gets its own name: **a first name** (the letter) and **a last name** (the number).',
  },
  introSteps: [
    {
      text: 'The board is built from files, A to H, and ranks, 1 to 8. Put them together and every square gets its own name: **a first name** (the letter) and **a last name** (the number).',
      buttonText: "Let's learn!",
    },
  ],
  steps: [
    // ---------- Opening chat message (not counted in 16/16) ----------
    {
      id: 'intro-why-notation',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Chess notation',
      introText:
        "Notation isn't just for writing moves down. It's how you **see the whole board in your head**, and count moves ahead before you touch a piece.",
      doneText: "Let's get started.",
      hintText: '',
      nextButtonText: "Let's go!",
      excludeFromProgress: true,
    },
    // ---------- Part A - name the highlighted square (5) ----------
    notationSquareQuiz('a1-name-e4', 'e4', ['e5', 'e4'], 1),
    notationSquareQuiz('a2-name-a1', 'a1', ['a1', 'a8'], 0),
    notationSquareQuiz('a3-name-h8', 'h8', ['a8', 'h8'], 1),
    notationSquareQuiz('a4-name-c6', 'c6', ['c6', 'c5'], 0),
    notationSquareQuiz('a5-name-f2', 'f2', ['f7', 'f2'], 1),
    // ---------- Part B - find and mark the named square (5) ----------
    notationFindSquare(
      'b1-find-d5',
      'd5',
      "Now I'll give you the square. Find it on the board and mark it for me, right-click it on desktop, or tap it if you're on mobile. Find **d5**."
    ),
    notationFindSquare('b2-find-b3', 'b3', 'Find **b3**.'),
    notationFindSquare('b3-find-g7', 'g7', 'Find **g7**.'),
    notationFindSquare('b4-find-a4', 'a4', 'Find **a4**.'),
    notationFindSquare('b5-find-h1', 'h1', 'Find **h1**.', {
      transitionText: 'Now you learn how to **write moves**.',
      nextButtonText: 'Yeah!',
    }),
    // ---------- Part C intro (not counted in 16/16) ----------
    {
      id: 'c-intro-letters',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Writing moves',
      introText:
        'In notation: King is **K**, Queen **Q**, Rook **R**, Bishop **B**, Knight **N**. Pawns get **no letter**, just the square they land on. Clear?',
      doneText: 'Clear.',
      hintText: '',
      nextButtonText: 'Got it!',
      excludeFromProgress: true,
    },
    {
      id: 'c-intro-order',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Writing moves',
      introText:
        "Now that's clear, let's learn the order: first write the piece letter, then the file letter, then the rank number. An example is **Qd2**. Ready?",
      doneText: 'Ready.',
      hintText: '',
      nextButtonText: 'Yeap!',
      excludeFromProgress: true,
    },
    // ---------- Part C - write the move (6, one per piece) ----------
    // FEN je polazna pozicija (figura na polaznom polju) - svaka od ovih
    // odigra pravi potez (g1-f3, e6-h3, f1-g2, a2-a4, b1-d1, f1-g1) cim se
    // korak ucita. BAG otkriven uzivo (korisnica prijavila da NIJEDNA figura
    // nije vidljiva ni u jednom primeru) - koren je u deljenoj biblioteci
    // (ChessFENBoard.validateFenString, util-kit): SVAKA pozicija koja ima
    // bar jednu figuru (nije cisto prazna tabla) prolazi kroz chess.js
    // .load(), koji BACA gresku "missing king" bez oba kralja, pa
    // 'loadedChapter:import' tiho odbija FEN i tabla ostaje na STAROJ
    // (praznoj) poziciji. Popravka OVDE, u lekciji, ne u deljenoj biblioteci
    // (ta izmena bi trazila Dragutinovo odobrenje) - svaki primer sad ima
    // oba kralja, zbijena u uglove van puta demonstrirane figure, sto
    // zadovoljava chess.js validaciju bez diranja zajednickog koda. Svih 6
    // poteza ponovo verifikovano kao legalni (chess.js) SA kraljevima.
    notationWriteMove(
      'c1-knight-f3',
      'k7/8/8/8/8/8/8/K5N1 w - - 0 1',
      'g1f3',
      'The knight just landed on f3. How would you write this move?',
      ['Nc7', 'Nf3'],
      { quizCorrectIndex: 1 }
    ),
    notationWriteMove(
      'c2-queen-h3',
      'k7/8/4Q3/8/8/8/8/K7 w - - 0 1',
      'e6h3',
      'The queen just landed on h3. How would you write this move?',
      ['Qh3', 'Qe6']
    ),
    notationWriteMove(
      'c3-bishop-g2',
      'k7/8/8/8/8/8/8/K4B2 w - - 0 1',
      'f1g2',
      'The bishop just landed on g2. How would you write this move?',
      ['Bb7', 'Bg2'],
      { quizCorrectIndex: 1 }
    ),
    notationWriteMove(
      'c4-pawn-a4',
      '7k/8/8/8/8/8/P7/7K w - - 0 1',
      'a2a4',
      'With pawns, remember: you never write a letter first, just the square it lands on. How would you write this move?',
      ['a4', 'Pa4'],
      {
        quizExplanationWrong:
          'Pawns **never get a letter** in notation, just their square.',
      }
    ),
    notationWriteMove(
      'c5-rook-d1',
      // top na b1, ne a1 - sa a1 bi vec davao sah kralju na a8
      'k7/8/8/8/8/8/8/1R5K w - - 0 1',
      'b1d1',
      'The rook just landed on d1. How would you write this move?',
      ['Rd8', 'Rd1'],
      { quizCorrectIndex: 1 }
    ),
    notationWriteMove(
      'c6-king-g1',
      'k7/8/8/8/8/8/8/5K2 w - - 0 1',
      'f1g1',
      'The king just landed on g1. How would you write this move?',
      ['Kg1', 'Kg8'],
      {
        celebrate: true,
        doneText:
          "Every square has a name. Every move has a notation. That's **the whole language**.",
      }
    ),
  ],
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Done', action: 'done' },
  ],
};

/**
 * Day 28 "My First Opening with White - London" - tiket eksplicitno trazi
 * ponasanje istovetno postojecem London System ucenju u LearnAi aktivnosti
 * (openingDatabase.ts), samo uklopljeno u DailyLesson format (popup na
 * pocetku, zavrsni ekran sa Test Opening/Done/Play umesto standardnog).
 * Potezi se CITAJU odavde (ne prekucavaju), jedini izvor istine za liniju -
 * ponovo verifikovano chess.js da je svih 17 poteza legalno. Prozni opisi su
 * ipak nasi (vidi napomenu uz import iznad).
 */
const LONDON_MAIN_LINE: string[] =
  OPENING_DATABASE.find((f) => f.name === 'London System')?.variants.find(
    (v) => v.variantName === 'Main Line'
  )?.moves ?? [];

const DAY_28_FIRST_OPENING: Lesson = {
  id: 'l1-d28-first-opening-london',
  level: 1,
  day: 28,
  title: 'My First Opening with White - London',
  endScreenTitle: 'You played your first opening! 🎉',
  piece: {
    name: 'the London System',
    glyph: '♗',
    movement: 'static',
    bannerText: 'Your First Opening',
  },
  intro: {
    title: 'Your First Opening',
    text: "Now you're a real Player. It's time to learn the first moves of **an opening**. Let's start with a simple one and learn step by step!",
  },
  introSteps: [
    {
      text: "Now you're a real Player. It's time to learn the first moves of **an opening**. Let's start with a simple one and learn step by step!",
      buttonText: 'Start',
    },
  ],
  steps: [
    {
      id: 'guided-london',
      kind: 'puzzle',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: LONDON_MAIN_LINE,
      showSolutionArrowUpfront: true,
      revealArrowOnWrongMove: true,
      prompt: 'Your First Opening: The London System',
      introText:
        "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of Black.",
      hintText: "Not quite. Follow **the London System's** plan.",
      illegalMoveText:
        "That's an **illegal move**. Follow the London System line. Stuck? Tap **Hint**.",
      // Pise se posle KORISNIKOVOG (belog) poteza, kad je crni auto-odgovor
      // vec odigran - indeks prati solution[] (parni = beli potezi).
      moveExplanations: {
        0: '**The London System** starts in the center. Both sides grab a central pawn right away.',
        2: 'Knights **develop** first, nothing fancy yet.',
        4: "The bishop leaves home for **f4** before the e-pawn can box it in. That's the whole point of the London. Black opens a path for the other bishop.",
        6: 'White **supports the center**. Black develops, eyeing the bishop on f4.',
        8: 'Rather than trade it off, the bishop steps back to **g3**. Black castles into safety.',
        10: 'The last knight joins in. Black strikes back at the center with **c5**.',
        12: 'White **reinforces d4**. Black finishes developing.',
        14: 'The other bishop joins the game. Black **trades off** the one on g3.',
      },
      doneText:
        "You just played a complete London System, from the first pawn move to a safe, developed position. **Castled king, solid center, every piece in play.** That's a real opening.",
      transitionText:
        "Now let's see if it stuck. Same opening, this time **from memory**.",
    },
    {
      id: 'test-london',
      kind: 'puzzle',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: LONDON_MAIN_LINE,
      // BEZ strelice unapred - ovo je test, ne vodjenje. Hint dugme (standardni
      // dvostepeni sistem) ostaje dostupno ako zatreba.
      prompt: 'Test Yourself: The London System',
      introText:
        "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of Black.",
      hintText: 'Think back to the **pattern** you just played.',
      illegalMoveText:
        "That's an **illegal move**. Follow the London System line. Stuck? Tap **Hint**.",
      doneText: 'You know **the London System** now. That line is yours.',
    },
  ],
  testStepId: 'test-london',
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Test Opening', action: 'testOpening' },
    { label: 'Done', action: 'done' },
  ],
};

/**
 * Day 29 "My First Opening with Black - Caro-Kann" - isti princip kao Day
 * 28 (vidi napomene tamo), samo orijentacija 'b' (korisnik igra crnog,
 * belo prvi potez automatski odigra engine - isti generican mehanizam kao
 * puzzle koraci gde prvi potez pripada protivniku, vidi beginStep). Nema
 * "Main Line" varijante u bazi za Caro-Kann, pa je izabrana 'Classical
 * Variation' (B18) - najpoznatija/udzbenicka linija koja pokazuje PRAVU
 * ideju otvaranja (lovac izlazi na f5 PRE e6, izbegavajuci francusku manu).
 * 19 poteza, ponovo verifikovano chess.js.
 */
const CARO_KANN_CLASSICAL_LINE: string[] =
  OPENING_DATABASE.find((f) => f.name === 'Caro-Kann Defense')?.variants.find(
    (v) => v.variantName === 'Classical Variation'
  )?.moves ?? [];

const DAY_29_FIRST_OPENING_BLACK: Lesson = {
  id: 'l1-d29-first-opening-caro-kann',
  level: 1,
  day: 29,
  title: 'My First Opening with Black - Caro-Kann',
  endScreenTitle: 'You played your first opening as Black! 🎉',
  piece: {
    name: 'the Caro-Kann Defense',
    glyph: '♝',
    movement: 'static',
    bannerText: 'Your First Opening (Black)',
  },
  intro: {
    title: 'Your First Opening with Black',
    text: "You've learned your first moves with White, but now let's do **Black**. Easy and simple, as always!",
  },
  introSteps: [
    {
      text: "You've learned your first moves with White, but now let's do **Black**. Easy and simple, as always!",
      buttonText: 'Start',
    },
  ],
  steps: [
    {
      id: 'guided-caro-kann',
      kind: 'puzzle',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'b',
      solution: CARO_KANN_CLASSICAL_LINE,
      showSolutionArrowUpfront: true,
      revealArrowOnWrongMove: true,
      prompt: 'Your First Opening: The Caro-Kann Defense',
      introText:
        "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of White.",
      hintText: "Not quite. Follow **the Caro-Kann's** plan.",
      illegalMoveText:
        "That's an **illegal move**. Follow the Caro-Kann line. Stuck? Tap **Hint**.",
      // Pise se posle KORISNIKOVOG (crnog) poteza, kad je beli auto-odgovor
      // vec odigran - indeks prati solution[] (neparni = crni potezi, prvi
      // potez 0 je belog i vec je auto-odigran pre nego sto korisnik i
      // pocne).
      moveExplanations: {
        1: '**The Caro-Kann** starts with c6, preparing ...d5 without blocking the light-squared bishop, the usual problem in the French. White claims more center with d4.',
        3: 'Black strikes the center with **d5**. White develops a knight, adding pressure on that pawn.',
        5: 'Black trades on e4. White recaptures with the knight, **centralizing** it.',
        7: "The whole point of the Caro-Kann: the bishop gets out to **f5** before e6 locks it in. White's knight hops to g3, eyeing the bishop.",
        9: 'The bishop tucks back to g6, out of reach. White starts **pushing the h-pawn**, gaining space and eyeing the bishop.',
        11: "Black plays h6, a useful little move that keeps White's pieces out of g5. White develops the other knight.",
        13: 'Black brings out a knight. White pushes the h-pawn again, **attacking the bishop**.',
        15: 'The bishop retreats once more, to h7. White develops the last bishop, eyeing it right back.',
      },
      doneText:
        "You just played a complete Caro-Kann Defense as Black, trading when it helped and keeping your position solid the whole way. **That's a real opening, from the other side of the board.**",
      transitionText:
        "Now let's see if it stuck. Same opening, this time **from memory**.",
    },
    {
      id: 'test-caro-kann',
      kind: 'puzzle',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'b',
      solution: CARO_KANN_CLASSICAL_LINE,
      // BEZ strelice unapred - ovo je test, ne vodjenje. Hint dugme (standardni
      // dvostepeni sistem) ostaje dostupno ako zatreba.
      prompt: 'Test Yourself: The Caro-Kann Defense',
      introText:
        "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of White.",
      hintText: 'Think back to the **pattern** you just played.',
      illegalMoveText:
        "That's an **illegal move**. Follow the Caro-Kann line. Stuck? Tap **Hint**.",
      doneText: 'You know **the Caro-Kann** now. That line is yours.',
    },
  ],
  testStepId: 'test-caro-kann',
  endScreenButtons: [
    { label: 'Next Lesson', action: 'nextLesson' },
    { label: 'Test Opening', action: 'testOpening' },
    { label: 'Done', action: 'done' },
  ],
};

/**
 * Day 30 "Graduation Checkpoint 1" - prvi od dva ocenjena testa (16 pitanja,
 * Part A 1-8 zivo na tabli, Part B 9-16 klasican kviz), prag za prolaz 60%
 * (9.6/16). Vidi Lesson.graduationTest i LessonStep.anyLegalMoveStreak/
 * exactMoveUci/raceSolution (lessonDatabase.ts, DailyLessonActivity.tsx) -
 * novi, generican mehanizam izgradjen bas za ovu lekciju.
 *
 * Part A FEN-ovi (Q1,2,4,5,6,7,8) NEMAJU kralja u originalnom tiketu
 * ("izolovane vezbe, ne partije") - DODAO SAM oba kralja (daleko u uglu,
 * h1/a8 ili h1/h8/a8 zavisno od pozicije figure koja se testira) jer
 * deljena biblioteka (ChessFENBoard.validateFenString, util-kit) odbija
 * SVAKU poziciju koja nije cisto prazna tabla bez provere kralja preko
 * chess.js - isti bag kao Day 27 Part C, popravljeno OVDE (lekcija), ne u
 * deljenom kodu. Q3 (kralj) vec ima belog kralja kao samu testiranu
 * figuru, dodat je samo crni. Svih 8 pozicija + potezi (Q6 a2a4, Q7 b4xc5,
 * Q8 5-potezna linija) ponovo verifikovani chess.js NAKON dodavanja
 * kraljeva - obilje legalnih poteza za svaku figuru, kraljevi ne smetaju.
 * Q15/Q16 (checkmate/stalemate) vec imaju oba kralja (prave pozicije),
 * takodje nezavisno verifikovano (chess.js .isCheckmate()/.isStalemate()).
 */
function drillStreakStep(
  id: string,
  pieceSquare: string,
  fen: string,
  introText: string,
  wrongText: string,
  doneText: string
): LessonStep {
  return {
    id,
    kind: 'teach',
    fen,
    orientation: 'w',
    // Placeholder duzine 3 (anyLegalMoveStreak) - sadrzaj se nikad ne cita,
    // samo .length za progress traku/isStepComplete.
    solution: ['*', '*', '*'],
    prompt: 'Piece Moves',
    introText,
    anyLegalMoveStreak: 3,
    drillPieceSquare: pieceSquare,
    hintText: wrongText,
    doneText,
  };
}

const DAY_30_GRADUATION_TEST_1: Lesson = {
  id: 'l1-d30-graduation-test-1',
  level: 1,
  day: 30,
  title: 'Graduation Checkpoint 1',
  flatProgressSegments: true,
  piece: {
    name: 'everything so far',
    glyph: '🎓',
    movement: 'static',
    bannerText: 'Graduation Test 1',
  },
  intro: {
    title: 'Graduation Test 1 of 2',
    text: "**Sixteen questions**, everything you've learned so far. First eight are on **a real board**. Play the actual move. Last eight are **quick-fire**. Get **60%** and you move on.",
  },
  introSteps: [
    {
      text: "**Sixteen questions**, everything you've learned so far. First eight are on **a real board**. Play the actual move. Last eight are **quick-fire**. Get **60%** and you move on.",
      buttonText: 'Start test',
    },
  ],
  steps: [
    // ---------- Part A (Q1-8) - interactive board ----------
    drillStreakStep(
      'q1-rook',
      'e1',
      'k7/8/8/8/8/8/8/4R2K w - - 0 1',
      'Show me how the rook moves. Play **any 3 legal rook moves** in a row.',
      "Hold on. The rook only moves straight, along a rank or a file. It doesn't jump like the knight, and it doesn't move diagonally like the bishop.",
      "That's the rook. **Straight lines, any distance.**"
    ),
    drillStreakStep(
      'q2-bishop',
      'e1',
      'k7/8/8/8/8/8/8/4B2K w - - 0 1',
      'Now the bishop. Play **any 3 legal bishop moves** in a row.',
      'Hold on. The bishop only moves diagonally. Never straight up a file, never across a rank.',
      "That's the bishop. **Diagonals only, any distance.**"
    ),
    drillStreakStep(
      'q3-king',
      'e1',
      'k7/8/8/8/8/8/8/4K3 w - - 0 1',
      'Now the king. Play **any 3 legal king moves** in a row.',
      'Hold on. The king moves one square at a time, in any direction. Never two, never a jump.',
      "That's the king. **One square, any direction.**"
    ),
    drillStreakStep(
      'q4-knight',
      'e1',
      'k7/8/8/8/8/8/8/4N2K w - - 0 1',
      'Now the knight. Play **any 3 legal knight moves** in a row.',
      "Hold on. The knight moves in an L: two squares one way, one square the other. It's the only piece that jumps over anything in its path.",
      "That's the knight. **The only piece that jumps.**"
    ),
    drillStreakStep(
      'q5-queen',
      'e1',
      'k7/8/8/8/8/8/8/4Q2K w - - 0 1',
      'Now the queen. Play **any 3 legal queen moves** in a row.',
      'Hold on. The queen moves any direction, any distance. Ranks, files, or diagonals. But always in a straight line.',
      "That's the queen. **Every direction, every distance.**"
    ),
    {
      id: 'q6-pawn-double-step',
      kind: 'teach',
      fen: '7k/8/8/8/8/8/P7/7K w - - 0 1',
      orientation: 'w',
      solution: ['*'],
      prompt: 'Pawn Double Step',
      introText:
        'Pawns get one special move: **two squares forward**, but only from their starting square. Play it.',
      exactMoveUci: 'a2a4',
      drillPieceSquare: 'a2',
      hintText:
        'A pawn moves two squares only from its **starting square**. Push it: a2 to a4.',
      doneText:
        "That's the pawn's double step. **One-time offer, starting square only.**",
    },
    {
      id: 'q7-pawn-capture',
      kind: 'teach',
      fen: '7k/8/8/2p5/1P6/8/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['*'],
      prompt: 'Pawn Capture',
      introText:
        "Pawns don't capture the way they move. Find **the diagonal capture**.",
      exactMoveUci: 'b4c5',
      drillPieceSquare: 'b4',
      hintText:
        'A pawn moves straight but **captures diagonally**. Look one square diagonally ahead.',
      doneText:
        "That's how a pawn eats. **Straight to move, diagonal to capture.**",
    },
    {
      id: 'q8-pawn-promotion-race',
      kind: 'teach',
      fen: '7k/8/8/8/8/8/4P3/7K w - - 0 1',
      orientation: 'w',
      // Placeholder duzine 5 (raceSolution) - samo za progress traku, stvaran
      // broj odigranih poteza moze biti veci (sporiji put, penal se racuna
      // odvojeno, vidi raceSolution u DailyLessonActivity.tsx).
      solution: ['*', '*', '*', '*', '*'],
      prompt: 'Pawn Promotion Race',
      introText:
        'Play as many moves as you need, but get this pawn to **a queen** as fast as possible.',
      raceSolution: ['e2e4', 'e4e5', 'e5e6', 'e6e7', 'e7e8q'],
      drillPieceSquare: 'e2',
      hintText:
        "That's not how a pawn moves. Straight ahead, one square, or **two only on its first move**.",
      doneText:
        "That's a queen. The fastest path used the **double-step**. Did you catch it?",
    },
    // ---------- Part B (Q9-16) - knowledge quiz ----------
    {
      id: 'q9-chess-origin',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Quick one',
      introText: 'Where did **chess** come from?',
      quizOptions: ['China', 'Persia', 'India', 'Egypt'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Right. **India**, around the 6th century. It spread from there.',
      quizExplanationWrong:
        'It started in **India**, around the 6th century, then spread through Persia and beyond.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    {
      id: 'q10-board-makeup',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'The Board',
      introText: 'What does the **chessboard** consist of?',
      quizOptions: ['Ranks and files', 'Ranks, files, and diagonals'],
      quizCorrectIndex: 1,
      quizExplanation:
        'Right. Every line on the board is **one of those three**.',
      quizExplanationWrong:
        'Ranks, files and diagonals. **Diagonals** are the one people forget.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    {
      id: 'q11-queen-value',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Piece Values',
      introText: 'How many points is the **queen** worth?',
      quizOptions: ['7', '9', '12'],
      quizCorrectIndex: 1,
      quizExplanation: 'Right. The **most powerful piece** on the board.',
      quizExplanationWrong: 'The queen is worth **9 points**.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    {
      id: 'q12-knight-value',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Piece Values',
      introText: 'How many points is the **knight** worth?',
      quizOptions: ['2', '5', '3'],
      quizCorrectIndex: 2,
      quizExplanation: 'Right. Same as the **bishop**.',
      quizExplanationWrong: 'The knight is worth **3 points**.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    {
      id: 'q13-rook-value',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Piece Values',
      introText: 'How many points is the **rook** worth?',
      quizOptions: ['5', '3', '7'],
      quizCorrectIndex: 0,
      quizExplanation:
        'Right. Worth more than a **minor piece**, less than the queen.',
      quizExplanationWrong: 'The rook is worth **5 points**.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    {
      id: 'q14-pawn-value',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Piece Values',
      introText: 'How many points is a **pawn** worth?',
      quizOptions: ['0.5', '2', '1'],
      quizCorrectIndex: 2,
      quizExplanation: 'Right. The smallest value, **never worthless**.',
      quizExplanationWrong: 'A pawn is worth **1 point**.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    {
      id: 'q15-checkmate-check',
      kind: 'quiz',
      fen: '7k/6Q1/6K1/8/8/8/8/8 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Checkmate or Stalemate?',
      introText:
        'Look at this position. **Black to move.** Checkmate, or stalemate?',
      quizOptions: ['Checkmate', 'Stalemate'],
      quizCorrectIndex: 0,
      quizExplanation:
        "Right. The king's in check, and there's **no way out**.",
      quizExplanationWrong:
        'This is **checkmate**. The king is in check, with nowhere to go and nothing to block or capture with.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    {
      id: 'q16-stalemate-check',
      kind: 'quiz',
      fen: 'k7/8/1Q6/8/8/8/8/K7 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Checkmate or Stalemate?',
      introText:
        'Same question, different position. **Black to move.** Checkmate, or stalemate?',
      quizOptions: ['Checkmate', 'Stalemate'],
      quizCorrectIndex: 1,
      quizExplanation:
        "Right. No legal moves, but no check either. **That's a draw.**",
      quizExplanationWrong:
        "This is **stalemate**. The king has no legal moves and isn't in check. That makes it a **draw**, not a loss.",
      autoAdvanceOnCorrect: true,
      celebrate: true,
      doneText: '',
      hintText: '',
    },
  ],
  graduationTest: {
    maxScore: 16,
    passThreshold: 0.6,
    passTitle: 'Test 1 passed',
    passBody:
      'Every piece, every rule, right on the board. **One more test between you and graduation.**',
    passButtons: [
      { label: 'Done', action: 'done' },
      { label: 'Start Test 2', action: 'nextLesson' },
    ],
    failTitle: 'Not quite there',
    failBody:
      'You need **60%** to move on. Go back through whatever tripped you up and try again.',
    failButtons: [{ label: 'Repeat', action: 'repeat' }],
  },
};

/**
 * Day 31 "Graduation Test 2" (Final) - poslednji lesson celog 100-600
 * starter kursa. Za razliku od Day 30, pitanja su POMESANA (nema Part A/B
 * split) - redosled ispod je tacno onaj iz tiketa. Novi mehanizmi izgradjeni
 * BAS za ovu lekciju (svi generican, ne Day31-specificni):
 * - `quizMultiSelect`/`quizCorrectIndices` (Q2/Q3) - "biraju se 2", sve-ili-
 *   nista, dugmad se toggle-uju umesto zakljucavanja na prvi klik.
 * - `exactMoveUci` sad prihvata VISE prihvatljivih poteza (Q5 - Qa8# ILI
 *   Qg7#, oba verifikovana chess.js kao jedini mogući matovi iz te pozicije)
 *   i uvek poredi promociju TACNO (Q6 - samo dama, underpromocija odbijena).
 * - `scoredMarkSquares` (Q13) i `quizScoredRetry` (Q14) - retry dozvoljen,
 *   -0.25 po pogresnom pokusaju (floor 0.25), automatske "crosshair"
 *   strelice (fajl+red do tacnog polja) na SVAKI pogresan pokusaj.
 * - `Lesson.graduationTest.finalScreen` - "Level 1 Graduate" ekran SAMO ako
 *   se na ovu lekciju stiglo preko "Start Test 2" dugmeta sa vec polozenog
 *   Day 30 (URL `?fromLessonId=`, vidi napomena uz finalScreen - LAGANA
 *   provera, nema backend cross-session cuvanje napretka u ovom repou).
 *
 * Q4 - tiket ima protivrecnost: naslov kaze "multi-select, pick 1" i AI
 * chat tekst kaze "Pick the two that are true", ALI je samo JEDNA opcija
 * oznacena "(correct)". Sa samo jednim tacnim odgovorom, "biraj dva" bi bilo
 * nemoguce resiti tacno - ovo je ocigledna tipfeler/copy-paste iz Q2/Q3,
 * popravljeno ovde na standardan single-select kviz (kao Q1/Q7/itd), sa
 * ispravljenim tekstom "Pick the one that's true."
 *
 * Q5 (mat u 1), Q6 (promocija), Q8-Q11 (materijalna prednost) nezavisno
 * verifikovani chess.js (checkmate/legalnost/tacno prebrojavanje poena).
 */
const DAY_31_GRADUATION_TEST_2: Lesson = {
  id: 'l1-d31-graduation-test-2',
  level: 1,
  day: 31,
  title: 'Graduation Test 2 (Final)',
  flatProgressSegments: true,
  piece: {
    name: 'everything so far',
    glyph: '🎓',
    movement: 'static',
    bannerText: 'Graduation Test 2',
  },
  intro: {
    title: 'Graduation Test 2',
    text: '**Last one.** Sixteen more questions, mixed board play and quick-fire quiz. Get **60%** and you graduate.',
  },
  introSteps: [
    {
      text: '**Last one.** Sixteen more questions, mixed board play and quick-fire quiz. Get **60%** and you graduate.',
      buttonText: 'Start test',
    },
  ],
  steps: [
    // ---------- Q1 ----------
    {
      id: 'q1-queen-king-mate',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Queen + King vs King',
      introText:
        'In a king and queen versus king endgame, which piece do you need on the board with your **queen** to deliver checkmate?',
      quizOptions: ['Queen alone', 'Your king'],
      quizCorrectIndex: 1,
      quizExplanation:
        'Right. The queen can trap the enemy king. She always needs **her own king close by** to finish the mate.',
      quizExplanationWrong:
        'The queen alone can never force checkmate. She needs **support from her own king**.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q2 - multi-select, pick 2 ----------
    {
      id: 'q2-opening-principles',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Opening Principles',
      introText:
        'The opening is the start of the game. Which **two** of these actually matter? Pick both.',
      quizOptions: [
        'Put your pieces in the corner',
        'Control the center',
        'Bring your queen out early',
        'Develop your pieces',
      ],
      quizMultiSelect: true,
      quizCorrectIndices: [1, 3],
      quizExplanation:
        'Right. **Center and development.** Everything else in the opening serves those two.',
      quizExplanationWrong:
        'The two that matter: **control the center** and **develop your pieces**.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q3 - multi-select, pick 2, with diagram ----------
    {
      id: 'q3-castling-rights',
      kind: 'quiz',
      fen: '4k3/8/8/8/8/8/8/1R3K1R w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Castling Rights',
      introText:
        "Look at this position. White's king has already moved once. Which **two** of these make you lose castling rights? Pick both.",
      quizOptions: [
        'Your bishop has moved',
        'Your king has moved',
        'You traded your knights',
        "That side's rook has moved",
      ],
      quizMultiSelect: true,
      quizCorrectIndices: [1, 3],
      quizExplanation:
        'Right. Move your king and castling is **gone for good**. Move a rook and you lose it **only on that side**.',
      quizExplanationWrong:
        'You lose castling when **your king moves**, or when that specific rook moves.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q4 - tiket protivrecnost ispravljena na single-select (vidi napomena iznad) ----------
    {
      id: 'q4-what-is-a-puzzle',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'What Is a Puzzle?',
      introText: "What is a **puzzle** in chess? Pick the one that's true.",
      quizOptions: [
        'A type of chess opening',
        'A position where you have to find the best move or sequence of moves',
        'A position where any legal move works fine',
      ],
      quizCorrectIndex: 1,
      quizExplanation:
        "Right. A puzzle gives you a position and asks for the **best move**. It's practice, not a live game.",
      quizExplanationWrong:
        "A puzzle is a position where you find the **best move**. It's practice, not a real game.",
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q5 - interactive board, mate in 1 ----------
    {
      id: 'q5-mate-in-one',
      kind: 'teach',
      fen: '6k1/8/6K1/8/8/8/8/Q7 w - - 0 1',
      orientation: 'w',
      solution: ['*'],
      prompt: 'One Move to Mate',
      introText: 'One move to **checkmate**. Find it.',
      exactMoveUci: ['a1a8', 'a1g7'],
      drillPieceSquare: 'a1',
      hintText:
        'Not mate yet. Look at the **back rank**. Your king already covers the squares next to it.',
      doneText:
        "That's mate. The queen controls the **whole back rank**, and your king cuts off every escape.",
    },
    // ---------- Q6 - interactive board, promotion piece ----------
    {
      id: 'q6-promotion-piece',
      kind: 'teach',
      fen: '7k/P7/8/8/8/8/8/1K6 w - - 0 1',
      orientation: 'w',
      solution: ['*'],
      prompt: 'Promote the Pawn',
      introText: 'Promote this pawn. Which piece should it **become**?',
      exactMoveUci: 'a7a8q',
      drillPieceSquare: 'a7',
      hintText: 'Remember the piece values. Which one is **strongest**?',
      doneText:
        'Right. The queen is the strongest piece, almost always your **best promotion**.',
    },
    // ---------- Q7 ----------
    {
      id: 'q7-opposition',
      kind: 'quiz',
      fen: '8/8/8/3k4/8/3K4/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'King Standoff',
      introText: 'What does this **standoff between the two kings** show?',
      quizOptions: ['Castling', 'Opposition', 'Zugzwang'],
      quizCorrectIndex: 1,
      quizExplanation:
        'Right. This is **opposition**. Whoever is forced to move first has to give ground.',
      quizExplanationWrong:
        'This is **opposition**. The kings face off, and whoever has to move first is at a disadvantage.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q8 - material, position 1 ----------
    {
      id: 'q8-material-1-who',
      kind: 'quiz',
      fen: '8/4k3/3p1n2/4p3/4P3/3P1B2/2P2K2/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Material Count',
      introText: 'Who has the **material advantage** here?',
      quizOptions: ['White', 'Black', 'Equal'],
      quizCorrectIndex: 0,
      quizExplanation: 'Right. **White** is ahead.',
      quizExplanationWrong:
        'White is ahead here. Count again: **bishop and three pawns** against knight and two pawns.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q9 - material, position 1, by how much ----------
    {
      id: 'q9-material-1-amount',
      kind: 'quiz',
      fen: '8/4k3/3p1n2/4p3/4P3/3P1B2/2P2K2/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Material Count',
      introText: 'By **how many points** is White ahead?',
      quizOptions: ['2', '3', '1'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Right. **One point.** The bishop and extra pawn edge out the knight.',
      quizExplanationWrong:
        'White is ahead by exactly **1 point**. Bishop plus three pawns is 6, knight plus two pawns is 5.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q10 - material, position 2 ----------
    {
      id: 'q10-material-2-who',
      kind: 'quiz',
      fen: '8/3qkpp1/3p3p/2p1p3/4P3/3P3P/2P2PP1/5RK1 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Material Count',
      introText:
        'New position. Who has the **material advantage** here, White or Black?',
      quizOptions: ['White', 'Black', 'Equal'],
      quizCorrectIndex: 1,
      quizExplanation:
        "Right. Black is ahead. The **queen** is worth more than White's rook.",
      quizExplanationWrong:
        'Black is ahead here. Compare **the queen to the rook**.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q11 - material, position 2, by how much ----------
    {
      id: 'q11-material-2-amount',
      kind: 'quiz',
      fen: '8/3qkpp1/3p3p/2p1p3/4P3/3P3P/2P2PP1/5RK1 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Material Count',
      introText: 'By **how many points**?',
      quizOptions: ['2', '6', '4'],
      quizCorrectIndex: 2,
      quizExplanation:
        'Right. **4 points.** A queen is worth 9, a rook 5, and the pawns are even.',
      quizExplanationWrong:
        'Black is ahead by **4 points**. Queen plus six pawns is 15, rook plus six pawns is 11.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q12 ----------
    {
      id: 'q12-perpetual-check',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Perpetual Check',
      introText: 'What is **perpetual check**?',
      quizOptions: [
        'When a king is checkmated multiple times in the same game',
        'When one side keeps checking the king over and over, and the game ends in a draw by repetition',
      ],
      quizCorrectIndex: 1,
      quizExplanation:
        'Right. Neither side can escape it, so the game ends in a **draw**.',
      quizExplanationWrong:
        'Perpetual check is one side **giving check over and over**. It never stops, so the game ends in a draw by repetition.',
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q13 - interactive board click ----------
    {
      id: 'q13-find-e4',
      kind: 'markSquares',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['e4'],
      prompt: 'Find the Square',
      introText: 'Find and click on **e4**.',
      scoredMarkSquares: true,
      quizBoardHighlight: {
        squares: [{ square: 'e4', color: '#07DA63', fill: true, dot: true }],
      },
      firstMissText:
        'Not e4. Count the files from the left (a-h) and the ranks from the bottom (1-8). See where they cross.',
      doneText: "That's **e4**.",
      hintText: '',
    },
    // ---------- Q14 - name the highlighted square ----------
    {
      id: 'q14-name-highlighted-square',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Name the Square',
      introText: 'Which square is **highlighted**?',
      quizOptions: ['f5', 'g4', 'g5'],
      quizCorrectIndex: 2,
      quizBoardHighlightUpfront: true,
      quizBoardHighlight: {
        squares: [
          {
            square: 'g5',
            color: 'rgba(255, 199, 0, 0.55)',
            fill: true,
            dot: true,
          },
        ],
      },
      quizExplanation: 'Right. **g5.**',
      quizExplanationWrong:
        "It's **g5**. Letter below, number beside. Where they cross is your square.",
      doneText: '',
      hintText: '',
    },
    // ---------- Q15 ----------
    {
      id: 'q15-opening-white',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Your Opening (White)',
      introText:
        'Which opening have you started learning to play with **White**, just the first few moves so far?',
      quizOptions: ['Italian Game', 'London System', "Queen's Gambit"],
      quizCorrectIndex: 1,
      quizExplanation:
        "Right. The **London System**. Just the opening moves so far. That's the start.",
      quizExplanationWrong:
        "You've been learning the **London System** with White, just the first few moves so far.",
      autoAdvanceOnCorrect: true,
      doneText: '',
      hintText: '',
    },
    // ---------- Q16 ----------
    {
      id: 'q16-opening-black',
      kind: 'quiz',
      fen: '8/8/8/8/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Your Opening (Black)',
      introText:
        'And which opening have you started learning to play with **Black**, again, just the first few moves?',
      quizOptions: ['Sicilian Defense', 'French Defense', 'Caro-Kann'],
      quizCorrectIndex: 2,
      quizExplanation: 'Right. The **Caro-Kann**. A solid start for Black.',
      quizExplanationWrong:
        "You've been learning the **Caro-Kann** with Black, just the first few moves so far.",
      celebrate: true,
      doneText: '',
      hintText: '',
    },
  ],
  graduationTest: {
    maxScore: 16,
    passThreshold: 0.6,
    passTitle: 'Test 2 passed',
    passBody:
      'Score locked in. **Make sure Test 1 is done too.** Both are needed to graduate.',
    passButtons: [{ label: 'Done', action: 'done' }],
    failTitle: 'Not quite there',
    failBody:
      'You need **60%** to move on. Go back through whatever tripped you up and try again.',
    failButtons: [{ label: 'Repeat', action: 'repeat' }],
    finalScreen: {
      requiresPriorPassLessonId: 'l1-d30-graduation-test-1',
      title: 'Level 1 Graduate',
      body: "Every piece, every rule, both tests. **You're not a beginner anymore.**",
      buttons: [
        { label: 'Repeat', action: 'repeat' },
        { label: 'Play', action: 'play' },
        { label: 'Done', action: 'done' },
      ],
    },
  },
};

export const LESSON_DATABASE: Lesson[] = [
  DAY_1_ROOK,
  DAY_2_BISHOP,
  DAY_3_KING,
  DAY_4_KNIGHT,
  DAY_5_QUEEN,
  DAY_6_PAWN,
  DAY_7_HISTORY,
  DAY_8_PIECE_VALUES,
  DAY_9_CHECKMATE_VS_STALEMATE,
  DAY_10_CHECKMATE_PATTERNS,
  DAY_11_MEET_THE_BOARD,
  DAY_12_CHECKMATE_WITH_QUEEN,
  DAY_13_OPENINGS,
  DAY_14_FIRST_GAME,
  DAY_15_CASTLING_RULES,
  DAY_16_PUZZLE_TIME,
  DAY_17_TWO_ROOKS_CHECKMATE,
  DAY_18_SECOND_GAME,
  DAY_19_PAWN_PROMOTION,
  DAY_20_DELIVER_MATE,
  DAY_21_OPPOSITION,
  DAY_22_MATERIAL,
  DAY_23_BRIDGE,
  DAY_24_THIRD_GAME,
  DAY_25_MATE_IN_ONE,
  DAY_26_PERPETUAL_CHECK,
  DAY_27_CHESS_NOTATION,
  DAY_28_FIRST_OPENING,
  DAY_29_FIRST_OPENING_BLACK,
  DAY_30_GRADUATION_TEST_1,
  DAY_31_GRADUATION_TEST_2,
];

// Lessons 2 tura (600-1200) - sve pozicije provereno u chess.js: legalno, bez saha, jedini potez koji vezuje.
const L2_LINE = 'rgba(17, 198, 209, 0.45)';
const l2Line = (squares: string[]) =>
  squares.map((square) => ({ square, color: L2_LINE, fill: true }));

const L2_DAY_1_PIN: Lesson = {
  id: 'l2-d1-pin',
  level: 2,
  day: 1,
  title: 'Pin',
  endScreenTitle: "That's the pin.",
  endScreenText:
    "A piece that can't move, or shouldn't, is a piece you can **build an attack around**. You'll be finding these every game from now on.",
  flatProgressSegments: true,
  piece: {
    name: 'pin',
    glyph: '♗',
    movement: 'static',
    bannerText: 'Pin',
  },
  intro: {
    title: 'Pin',
    text: "A pinned piece **can't move without exposing something bigger** behind it. Sometimes that something is the king. Then it's **illegal to move at all**.",
  },
  introSteps: [
    {
      text: "Your piece attacks along a line. An enemy piece stands in front of a **more valuable one**. If that's the **king**, the pinned piece **can't legally move**. Anything else, it can. It **shouldn't**.",
      buttonText: 'Find the pin!',
      // Re1 vezuje skakaca e4 za kralja e8 (chess.js).
      diagramFen: '4k3/8/8/8/4n3/8/7K/R7 w - - 0 1',
      diagramMove: 'a1e1',
      diagramMarks: {
        squares: [
          { square: 'e4', color: 'rgba(242, 53, 141, 0.55)', label: 'PINNED' },
        ],
        arrows: [{ from: 'e1', to: 'e8', color: 'rgba(17, 198, 209, 0.8)' }],
      },
    },
  ],
  steps: [
    {
      id: 'p1-bishop-knight-king',
      kind: 'puzzle',
      fen: '4k3/3n4/8/8/8/8/2B5/4K3 w - - 0 1',
      orientation: 'w',
      solution: ['c2a4'],
      prompt: 'Bishop pins knight to king',
      introText: 'Play the move that **pins the knight to the king**.',
      doneText:
        "That knight isn't going anywhere. It's **pinned to the king**. Moving it would be illegal.",
      hintText:
        'Hold on. Line your bishop up with the **knight and the king**, all on the same diagonal.',
      hintTextAlways: true,
      wrongMoveHighlight: { squares: l2Line(['a4', 'b5', 'c6', 'd7', 'e8']) },
    },
    {
      id: 'p2-rook-knight-king',
      kind: 'puzzle',
      fen: '4k3/8/8/4n3/8/8/3K4/R7 w - - 0 1',
      orientation: 'w',
      solution: ['a1e1'],
      prompt: 'Rook pins knight to king',
      introText: 'Now with the rook. **Find the pin.**',
      doneText:
        'Same idea, different piece. The rook pins in **straight lines**: files and ranks.',
      hintText:
        'Hold on. Find the file with the **knight and the king** on it. Put your rook there.',
      hintTextAlways: true,
      wrongMoveHighlight: {
        squares: l2Line(['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8']),
      },
    },
    {
      id: 'p3-bishop-knight-queen',
      kind: 'puzzle',
      fen: '3qk3/2n5/8/8/8/8/8/2K1B3 w - - 0 1',
      orientation: 'w',
      solution: ['e1a5'],
      prompt: 'Bishop pins knight to queen',
      introText:
        "This one's different. The knight isn't pinned to the king this time. **Find the pin anyway.**",
      doneText:
        "This knight **could** legally move. If it does, the **queen behind it falls**. That's a relative pin. Still very good for you.",
      hintText:
        "Hold on. The king isn't on this diagonal. **Something else valuable** is. Find it.",
      hintTextAlways: true,
    },
    {
      id: 'p4-queen-knight-king',
      kind: 'puzzle',
      fen: '4k3/8/6n1/8/8/8/8/3QKR2 w - - 0 1',
      orientation: 'w',
      solution: ['d1h5'],
      prompt: 'Queen pins knight to king',
      introText:
        'The queen pins too. She can do **everything the rook and bishop can**.',
      doneText:
        "Pinned. The knight can't leave this diagonal without **walking the king into check**.",
      hintText:
        'Hold on. Find the diagonal with the **knight and the king** both on it.',
      hintTextAlways: true,
    },
    {
      id: 'p5-queen-rook-king',
      kind: 'puzzle',
      fen: '6k1/8/8/3r4/8/8/5K2/Q7 w - - 0 1',
      orientation: 'w',
      solution: ['a1a2'],
      prompt: 'Queen pins rook to king',
      introText: "Last one. This time it's a **rook** in the way.",
      doneText:
        'Pinned along the diagonal. Five pins, three pieces. Now you **see them before your opponent does**.',
      hintText:
        'Hold on. Find the diagonal with both the **rook and the king** on it.',
      hintTextAlways: true,
    },
    // Real game 1: g2 vezan lovcem e4, Qxh3# jedini mat u 1 (SF).
    {
      id: 'p6-real-game-qxh3',
      kind: 'puzzle',
      fen: '8/2Q5/4pp1k/8/3pbP1p/6qP/P5P1/2R3RK b - - 2 2',
      orientation: 'b',
      solution: ['g3h3'],
      prompt: 'Real game: use the pin',
      preStepIntro: {
        title: 'Pins from real games',
        text: 'Clean drills are done. Now **two real games**. Messier boards. Same weapon.',
        buttonText: "Let's go!",
      },
      introText: "You're Black. **Use the power of the pin.**",
      doneText:
        "Checkmate. The g2 pawn **can't take**. It's pinned to the king by your bishop.",
      hintText:
        'Hold on. Look at the **g2 pawn**. Can it really move? Then hit what it guards.',
      hintTextAlways: true,
      wrongMoveHighlight: { squares: l2Line(['e4', 'f3', 'g2', 'h1']) },
    },
    // Real game 2: g7 vezan damom g2, Nh6+ Kh8 (jedini) Nxf7+, +6.9 (SF).
    {
      id: 'p7-real-game-nh6',
      kind: 'puzzle',
      fen: '5rk1/p1p2qpp/1pp5/5N2/4Pr1P/3P4/PPP3Q1/1K1R3R w - - 0 1',
      orientation: 'w',
      solution: ['f5h6', 'g8h8', 'h6f7'],
      prompt: 'Real game: use the pin',
      introText: '**Use the power of the pin.** Win something big.',
      doneText:
        "Queen won. g7 couldn't take the knight. It's **pinned to the king** by your queen.",
      hintText:
        'Hold on. Your queen pins the **g7 pawn**. Which square can it no longer guard?',
      hintTextAlways: true,
      moveGuides: {
        2: {
          hintText: 'The king ran. **Now take what the knight attacks.**',
        },
      },
      wrongMoveHighlight: {
        squares: l2Line(['g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8']),
      },
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Svaki potez je jedini mat u poziciji; P6 posle Rxd1+ beli ima samo Rxd1 (chess.js).
const L2_DAY_2_BACK_RANK_MATE: Lesson = {
  id: 'l2-d2-back-rank-mate',
  level: 2,
  day: 2,
  title: 'Back Rank Mate',
  endScreenTitle: "That's the back rank mate.",
  endScreenText:
    'One of the most common ways games end, for you or against you. Give your own king **a little room to breathe**, and this never happens to you.',
  flatProgressSegments: true,
  piece: {
    name: 'back rank mate',
    glyph: '♖',
    movement: 'static',
    bannerText: 'Back Rank Mate',
  },
  intro: {
    title: 'Back rank mate',
    text: "A king **trapped behind its own pawns**, with nowhere to run on its own back rank. One rook or queen sliding all the way in, and **it's over**.",
  },
  introSteps: [
    {
      text: 'A king **trapped behind its own pawns**. Nothing guards its row. One rook or queen slides all the way in. **Checkmate.**',
      buttonText: 'Find the mate!',
      // Ra8# jedini mat (chess.js).
      diagramFen: '7k/6pp/8/8/8/8/6PP/R5K1 w - - 0 1',
      diagramMove: 'a1a8',
      diagramMarks: {
        squares: [
          { square: 'g7', color: 'rgba(17, 198, 209, 0.45)' },
          { square: 'h7', color: 'rgba(17, 198, 209, 0.45)' },
          { square: 'h8', color: 'rgba(242, 53, 141, 0.55)', label: 'MATE' },
        ],
        arrows: [{ from: 'a8', to: 'g8', color: 'rgba(17, 198, 209, 0.8)' }],
      },
    },
  ],
  steps: [
    {
      id: 'p1-rook-center',
      kind: 'puzzle',
      fen: '6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1',
      orientation: 'w',
      solution: ['a1a8'],
      prompt: 'Rook mates on the back rank',
      introText: '**Find the mate.**',
      doneText: "Nowhere to go. **That's the back rank mate.**",
      hintText:
        'Hold on. **His own pawns** are his problem. Put your rook all the way down his row.',
      hintTextAlways: true,
    },
    // Qb1+ Qd1 (fiksno; Qc1/Qe1 isto gube) Qxd1# (chess.js + SF mat u 2).
    {
      id: 'p2-black-queen-check-mate',
      kind: 'puzzle',
      fen: '6k1/ppp4p/3p1pp1/3P4/2PNq3/1P6/P2Q1PPP/6K1 b - - 0 23',
      orientation: 'b',
      solution: ['e4b1', 'd2d1', 'b1d1'],
      prompt: "You're Black: check first, then mate",
      introText:
        "You're Black. White's king is stuck behind **its own pawns**. **Find the mate.**",
      doneText:
        'Check, block, take. The blocker was **the only guard** of that row.',
      hintText: "Hold on. Get your queen to **White's back rank** with check.",
      hintTextAlways: true,
      moveGuides: {
        2: { hintText: 'He blocked with the queen. **Take it. Mate.**' },
      },
    },
    // Rxd1+ Re1 (jedini) Rxe1# (chess.js + SF mat u 2).
    {
      id: 'p3-black-rook-takes-queen',
      kind: 'puzzle',
      fen: '2kr1b1r/ppp3p1/2N1b2p/4R3/8/2P5/PP3PPP/RNBQ2K1 b - - 0 14',
      orientation: 'b',
      solution: ['d8d1', 'e5e1', 'd1e1'],
      prompt: "You're Black: take with check",
      introText:
        'Black again. Your rook stares down **the d-file**. **Find the mate.**',
      doneText:
        "His queen fell with check. The rook block didn't help. **Same row, same trap.**",
      hintText: 'Hold on. What sits at the **end of your d-file**? Take it.',
      hintTextAlways: true,
      moveGuides: {
        2: { hintText: 'He blocked with the rook. **Take it. Mate.**' },
      },
    },
    // Qg1+ Qd1 (fiksno; Qc1/Qe1 gube brze) Qxd1+ Rxd1 (jedini) Rxd1# (chess.js + SF mat u 3).
    {
      id: 'p4-black-queen-trade-mate',
      kind: 'puzzle',
      fen: '3r4/1k6/1q5p/1p1R2pP/6P1/2P2P2/PP1Q4/K7 b - - 0 40',
      orientation: 'b',
      solution: ['b6g1', 'd2d1', 'g1d1', 'd5d1', 'd8d1'],
      prompt: "You're Black: check, trade, mate",
      introText:
        "White's king sits in **the corner**. Pawns on a2 and b2 lock it in. **Find the mate.**",
      doneText: 'Queens off, rook in. **The corner king had no air.**',
      hintText: "Hold on. Get your queen to **White's back rank** with check.",
      hintTextAlways: true,
      moveGuides: {
        2: { hintText: 'He blocked with the queen. **Take it, with check.**' },
        4: { hintText: 'His rook took back. **Now yours finishes it.**' },
      },
    },
    {
      id: 'p5-black-queen-mate',
      kind: 'puzzle',
      fen: '3q2k1/8/8/8/8/8/5PPP/6K1 b - - 0 1',
      orientation: 'b',
      solution: ['d8d1'],
      prompt: "You're Black: queen mates on the back rank",
      introText:
        "Quick one. White's king has **the exact same problem**. Finish it.",
      doneText:
        "Same pattern, either color. That's the point. **It'll happen to you too** if you're not careful.",
      hintText:
        "Hold on. Look at **White's back rank**. Slide your queen all the way down.",
      hintTextAlways: true,
    },
    {
      id: 'p6-black-capture-defended-rook',
      kind: 'puzzle',
      fen: '3r2k1/3r4/8/8/8/8/5PPP/2RR2K1 b - - 0 1',
      orientation: 'b',
      solution: ['d7d1', 'c1d1', 'd8d1'],
      prompt: "You're Black: take the defended rook",
      introText:
        "Looks complex. It isn't. White's king has **the same problem**. Capture and finish it!",
      successText: 'He has to take back. **Now finish it.**',
      successTextAlways: true,
      doneText:
        "Two rooks on one file beat one defender. **It'll happen to you too** if you're not careful.",
      hintText:
        'Hold on. Your rooks are **stacked on the d-file**. Start by taking on d1.',
      hintTextAlways: true,
    },
    // Real game 1: Qxf2+ Kh1 (jedini) Qf1+ Rxf1 (jedini) Rxf1# (chess.js + SF).
    {
      id: 'p7-real-game-qxf2',
      kind: 'puzzle',
      fen: 'b4r1k/4R2p/p1P1Qqp1/1p6/1P6/P7/5PPP/2R3K1 b - - 2 33',
      orientation: 'b',
      solution: ['f6f2', 'g1h1', 'f2f1', 'c1f1', 'f8f1'],
      prompt: 'Real game: back rank mate',
      preStepIntro: {
        title: 'Back rank mates from real games',
        text: 'Easy ones done. Now **two real games**. Longer lines. **Play them to mate.**',
        buttonText: "Let's go!",
      },
      introText: "You're Black. **Find the mate.** It takes three moves.",
      doneText:
        'Queen sacrifice, then the rook walks in. **His back rank had one guard.** You removed it.',
      hintText: 'Hold on. Start with **check**. Look at f2.',
      hintTextAlways: true,
      moveGuides: {
        2: {
          hintText:
            'King in the corner. Now **give up the queen** on his back rank.',
        },
        4: { hintText: 'His rook took. **Finish it.**' },
      },
    },
    // Real game 2: Qc2+ Ka1 (jedini) Qc1+ Rxc1 (jedini) Rxc1# (chess.js + SF).
    {
      id: 'p8-real-game-qc2',
      kind: 'puzzle',
      fen: 'r5k1/5pp1/2r3p1/pp1Q4/3PR1P1/7P/PP3q2/1K2R3 b - - 0 27',
      orientation: 'b',
      solution: ['f2c2', 'b1a1', 'c2c1', 'e1c1', 'c6c1'],
      prompt: 'Real game: back rank mate',
      introText:
        "Last one. You're Black. **Find the mate.** Three moves again.",
      doneText:
        'Same trick, other side of the board. **Sacrifice, recapture, mate.**',
      hintText:
        'Hold on. Your rook is on the **c-file**. Bring the queen there with check.',
      hintTextAlways: true,
      moveGuides: {
        2: {
          hintText:
            'King in the corner. **Give up the queen** on his back rank.',
        },
        4: { hintText: 'His rook took. **Finish it.**' },
      },
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Kvadrat belog pesaka ka strani kralja; nepomeren pesak se broji od 3. reda.
const L2_SQUARE_CORNER = 'rgba(7, 218, 99, 0.55)';
const L2_SQUARE_KING = 'rgba(242, 53, 141, 0.45)';
const L2_SQUARE_ARROW = 'rgba(7, 218, 99, 0.85)';
function l2PawnSquare(pawn: string, towardFile: string) {
  const f = pawn.charCodeAt(0) - 97;
  const r = Math.max(+pawn[1], 3);
  const side = 8 - r;
  const dir = towardFile.charCodeAt(0) - 97 < f ? -1 : 1;
  const edge = Math.min(7, Math.max(0, f + dir * side));
  const [lo, hi] = [Math.min(f, edge), Math.max(f, edge)];
  const corners = [`${pawn[0]}${r}`, `${pawn[0]}8`];
  const squares: {
    square: string;
    color: string;
    fill: boolean;
    dot?: boolean;
  }[] = [];
  for (let x = lo; x <= hi; x++)
    for (let y = r; y <= 8; y++) {
      const square = `${String.fromCharCode(97 + x)}${y}`;
      const corner = corners.includes(square);
      squares.push({
        square,
        color: corner ? L2_SQUARE_CORNER : L2_LINE,
        fill: true,
        ...(corner && { dot: true }),
      });
    }
  return { squares };
}

// Odgovori provereni potpunom pretragom trke kralj-pesak u chess.js (ne samo pravilom kvadrata).
const L2_DAY_3_RULE_OF_SQUARE: Lesson = {
  id: 'l2-d3-rule-of-the-square',
  level: 2,
  day: 3,
  title: 'Rule of the Square',
  endScreenTitle: "That's the rule of the square.",
  endScreenText:
    'No calculating required. Just **the box, and whose move it is**. Especially that last part.',
  flatProgressSegments: true,
  piece: {
    name: 'rule of the square',
    glyph: '♙',
    movement: 'static',
    bannerText: 'Rule of the Square',
  },
  intro: {
    title: 'Rule of the Square',
    text: "**Don't calculate every move.** Draw a diagonal from the pawn to the edge, drop a line to the pawn's rank, and form a square. If the king's inside it (or can step in), **it catches the pawn**. If not, **the pawn queens**.",
  },
  introSteps: [
    {
      text: "**Don't calculate every move.** Draw the pawn's square to the edge. King inside it, or stepping in: **he catches the pawn**. Outside: **the pawn queens**.",
      buttonText: 'Quiz me',
      diagramFen: '8/8/8/7k/3P4/8/8/K7 b - - 0 1',
      diagramMarks: l2PawnSquare('d4', 'h'),
    },
  ],
  steps: [
    {
      id: 'q1-pawn-queens',
      kind: 'quiz',
      fen: 'k7/8/8/7P/8/8/8/K7 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Black to move',
      // prvi primer: kvadrat nacrtan i oznacen odmah, pa pitanje
      introText:
        "**This is the pawn's square.** Diagonal from h5 to e8, down to e5. Black to move. **Is the king inside it?** Does he catch the pawn, or does it queen?",
      quizOptions: ['King catches it', 'Pawn queens'],
      quizCorrectIndex: 1,
      quizExplanation:
        "Right. The king on a8 is **outside the square** and can't step in. The pawn walks home.",
      quizExplanationWrong:
        'Look at the box: **e5 to h8**. The king on a8 is nowhere near it, even moving first. **The pawn queens.**',
      quizBoardHighlightUpfront: true,
      quizBoardHighlight: {
        squares: [
          ...l2PawnSquare('h5', 'a').squares.map((s) =>
            s.square === 'f7' ? { ...s, label: 'SQUARE' } : s
          ),
          { square: 'a8', color: L2_SQUARE_KING, fill: true, label: 'KING' },
        ],
        arrows: [{ from: 'h5', to: 'e8', color: L2_SQUARE_ARROW }],
      },
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q2-king-catches',
      kind: 'quiz',
      fen: '5k2/8/8/8/2P5/8/8/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'White to move',
      introText:
        "**White to move** this time. Does Black's king catch the pawn?",
      quizOptions: ['King catches it', 'Pawn queens'],
      quizCorrectIndex: 0,
      quizExplanation:
        "Right. Even with White pushing first, that king's **close enough** to walk into the square and catch it.",
      quizExplanationWrong:
        'The king on f8 is **well inside the square** from c4 to c8. It catches the pawn even though White moves first.',
      quizBoardHighlight: l2PawnSquare('c4', 'h'),
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q3-unmoved-pawn',
      kind: 'quiz',
      fen: 'k7/8/8/8/8/8/4P3/7K b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Unmoved pawn',
      introText:
        "This pawn hasn't moved yet. It can **push two squares** on its first move. That changes where you draw the square from. Does the king catch it?",
      quizOptions: ['King catches it', 'Pawn queens'],
      quizCorrectIndex: 0,
      quizExplanation: 'Right. The king is **close enough**.',
      quizExplanationWrong:
        'An unmoved pawn can push two squares at once, so its square starts **one rank ahead**. Count from **e3, not e2**. This king is close enough to reach it.',
      quizBoardHighlight: l2PawnSquare('e2', 'a'),
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q4-black-moves-first',
      kind: 'quiz',
      fen: '8/8/5k2/P7/8/8/8/7K b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Black to move',
      introText:
        'Black to move. Same rule as last time. **Is the king in the square?**',
      quizOptions: ['King catches it', 'Pawn queens'],
      quizCorrectIndex: 1,
      quizExplanation:
        "Right. This king **can't make it in time**. He's not inside the square.",
      quizExplanationWrong:
        "Remember: if the king **isn't in the square** and can't step in, there's no way to catch it.",
      quizBoardHighlight: l2PawnSquare('a5', 'h'),
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q5-white-moves',
      kind: 'quiz',
      fen: '8/8/5k2/8/8/8/P7/7K w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'White to move',
      introText: 'Look closely. **How about now?**',
      quizOptions: ['King catches it', 'Pawn queens'],
      quizCorrectIndex: 0,
      quizExplanation:
        "It does. One **two-square jump** isn't enough. The king gets into the square.",
      quizExplanationWrong:
        "The pawn isn't fast enough. Count from **a3**: the king is **already inside** the square.",
      quizBoardHighlight: l2PawnSquare('a2', 'h'),
      doneText:
        'No calculating required. Just **the box, and whose move it is**.',
      hintText: '',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Odgovor dugmetom ili potezom na tabli (quizMoveOptions); kontrola centra se racuna u chess.js (quizCenterControl).
const L2_CENTER = ['d4', 'd5', 'e4', 'e5'].map((square) => ({
  square,
  color: 'rgba(7, 218, 99, 0.55)',
  fill: true,
}));
const L2_START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

const L2_DAY_4_CENTER_CONTROL: Lesson = {
  id: 'l2-d4-center-control',
  level: 2,
  day: 4,
  title: 'Center Control',
  endScreenTitle: "That's center control.",
  endScreenText:
    'Occupy it, or attack it from the side. Either counts. From now on, ask **what a move does for the center** before you play it.',
  flatProgressSegments: true,
  piece: {
    name: 'center',
    glyph: '♘',
    movement: 'static',
    bannerText: 'Center Control',
  },
  intro: {
    title: 'Center control',
    text: 'Four squares matter more than the rest of the board combined: **d4, d5, e4, e5**. Every good opening move is fighting for **at least one of them**.',
  },
  introSteps: [
    {
      text: 'Four squares matter most: **d4, d5, e4, e5**. Every good opening move **fights for at least one of them**.',
      buttonText: 'Quiz me',
      diagramFen: L2_START_FEN,
      diagramMarks: { squares: L2_CENTER },
    },
  ],
  steps: [
    {
      id: 'q1-e4-d4-vs-a3',
      kind: 'quiz',
      fen: L2_START_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Fight for the center',
      introText:
        'Which of these **fights for the center**? Tap it, or play it on the board.',
      quizOptions: ['1. e4 / 1. d4', '1. a3'],
      quizCorrectIndex: 0,
      quizMoveOptions: [['e2e4', 'd2d4'], ['a2a3']],
      quizAutoPlayMove: 'e2e4',
      quizCenterControl: true,
      quizExplanation:
        'Right. e4 or d4 **plants a pawn on a central square** and opens lines for your bishop and queen. a3 does nothing for the center at all.',
      quizExplanationWrong:
        "e4 or d4 puts a pawn **directly on a central square**. a3 doesn't touch the center in any way.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q2-d4-vs-h4',
      kind: 'quiz',
      fen: 'rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Fight for the center',
      introText: 'Same idea, **next pawn**.',
      quizOptions: ['2. h4', '2. d4'],
      quizCorrectIndex: 1,
      quizMoveOptions: [['h2h4'], ['d2d4']],
      quizAutoPlayMove: 'd2d4',
      quizCenterControl: true,
      quizExplanation:
        "Right. d4 **takes a central square**. h4 grabs space on the edge of the board. Doesn't fight for the center.",
      quizExplanationWrong:
        "d4 **occupies a central square** directly. h4 is all the way on the edge. It isn't part of this fight.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q3-nf3-vs-nh3',
      kind: 'quiz',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Knights fight from the side',
      introText:
        "Knights don't have to land **on** a center square to fight for it. They just need to **attack one**. Which knight move does that?",
      quizOptions: ['2. Nf3', '2. Nh3'],
      quizCorrectIndex: 0,
      quizMoveOptions: [['g1f3'], ['g1h3']],
      quizAutoPlayMove: 'g1f3',
      quizCenterControl: true,
      quizExplanation:
        'Right. Nf3 **eyes d4 and e5** from the side. Nh3 stares at the edge of the board.',
      quizExplanationWrong:
        "Nf3 **attacks d4 and e5** without even moving there. Nh3 doesn't touch the center, and it's usually just a bad square for the knight.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q4-nc3-vs-na3',
      kind: 'quiz',
      fen: 'rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Knights fight from the side',
      introText: 'One more **knight pair**.',
      quizOptions: ['3. Na3', '3. Nc3'],
      quizCorrectIndex: 1,
      quizMoveOptions: [['b1a3'], ['b1c3']],
      quizAutoPlayMove: 'b1c3',
      quizCenterControl: true,
      quizExplanation:
        'Right. Nc3 **covers d5 and e4**. Real central pressure. Na3 does nothing useful and sits stuck on the edge.',
      quizExplanationWrong:
        'Nc3 **covers d5 and e4** from a good square. Na3 is a textbook example of a knight going nowhere.',
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q5-bc4-vs-be2',
      kind: 'quiz',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Bishops fight from afar',
      introText: 'This pair **looks similar** at first glance.',
      quizOptions: ['3. Bc4', '3. Be2'],
      quizCorrectIndex: 0,
      quizMoveOptions: [['f1c4'], ['f1e2']],
      quizAutoPlayMove: 'f1c4',
      quizCenterControl: true,
      quizExplanation:
        "Right. Bc4 **hits d5** from afar. That's why it's a real opening: **the Italian**. Be2 doesn't touch a single central square.",
      quizExplanationWrong:
        'Bc4 **hits the center** through d5. This bishop is the active one.',
      doneText: 'Occupy it, or attack it from the side. Either counts.',
      hintText: '',
    },
    // SF: d4 najbolji (+0.62).
    {
      id: 'g1-grab-center-vs-g6',
      kind: 'puzzle',
      fen: 'rnbqkbnr/pppppp1p/6p1/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
      orientation: 'w',
      solution: ['d2d4'],
      prompt: 'In a game: grab the center',
      introText:
        'Now in a real game. Black played **g6** and left the center alone. **Grab it.**',
      doneText:
        '**d4.** Two pawns side by side. Whenever the opponent lets you, **take the center with both pawns**.',
      hintText:
        'Hold on. You already have e4. **Put the second pawn next to it.**',
      hintTextAlways: true,
      wrongMoveHighlight: { squares: L2_CENTER },
    },
    // SF: d4 najbolji (+0.37), c3 ga priprema.
    {
      id: 'g2-grab-center-c3',
      kind: 'puzzle',
      fen: 'rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq - 0 2',
      orientation: 'w',
      solution: ['d2d4'],
      prompt: 'In a game: grab the center',
      introText: 'You played **c3** for a reason. **Grab the center.**',
      doneText:
        '**d4.** c3 was there to support it. Now if Black takes, **c3 takes back** and you keep two pawns in the middle.',
      hintText:
        'Hold on. Your c3 pawn guards **one central square**. Put a pawn there.',
      hintTextAlways: true,
      wrongMoveHighlight: { squares: L2_CENTER },
    },
    // Nastavak posle 3.d4, tabla okrenuta: SF d5 najbolji (-0.32).
    {
      id: 'g3-black-strikes-back-d5',
      kind: 'puzzle',
      fen: 'rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/2P5/PP3PPP/RNBQKBNR b KQkq - 0 2',
      orientation: 'b',
      solution: ['d7d5'],
      prompt: "You're Black: fight back",
      introText:
        "Switch sides. You're Black now. White owns **two central pawns**. **How do you fight for the center?**",
      doneText:
        "**d5.** Hit the center with a pawn of your own. **Don't hand it over for free.**",
      hintText:
        'Hold on. Your e6 pawn already supports **one central square**. Strike at e4 from there.',
      hintTextAlways: true,
      wrongMoveHighlight: { squares: L2_CENTER },
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Provereno u chess.js: Nf6/Bf5/Nf6 napadaju damu, b6/c6/Be6 ne; posle 4.Qf3 beli preti Qxf7#.
const L2_DAY_5_OPENING_MISTAKES: Lesson = {
  id: 'l2-d5-opening-mistakes',
  level: 2,
  day: 5,
  title: 'Common Opening Mistakes',
  endScreenTitle: "That's how you punish a slow opening.",
  endScreenText:
    "A move that doesn't develop, defend, or attack something real is a move **you get to use against your opponent**. Now you know what to look for, from both sides of the board.",
  flatProgressSegments: true,
  piece: {
    name: 'opening mistakes',
    glyph: '♕',
    movement: 'static',
    bannerText: 'Opening Mistakes',
  },
  intro: {
    title: 'Common opening mistakes',
    text: "Two habits quietly lose more opening games than any trap does: **bringing the queen out too soon**, and **spending moves on a piece you've already developed** instead of a new one. Learn to spot them. Then punish them.",
  },
  introSteps: [
    {
      text: "Two habits quietly lose more opening games than any trap does: **bringing the queen out too soon**, and **spending moves on a piece you've already developed** instead of a new one. Learn to spot them. Then punish them.",
      buttonText: 'Show me',
    },
  ],
  steps: [
    {
      id: 'demo-early-queen',
      kind: 'quiz',
      fen: L2_START_FEN,
      orientation: 'b',
      solution: ['quiz'],
      prompt: 'The early queen',
      playMoveOnLoad: ['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4'],
      introText:
        "1.e4 e5 2.Qh5. White's queen looks aggressive, **attacking e5** along the rank. 2...Nc6 defends it. 3.Bc4, going for **a quick attack on f7**. Black has one move that does two jobs. Play it.",
      quizOptions: ['3...g6'],
      quizCorrectIndex: 0,
      quizMoveOptions: [['g7g6']],
      quizAutoPlayMove: 'g7g6',
      quizAutoPlayReply: 'h5f3',
      quizExplanation:
        "3...g6! **Attacks the queen** AND blocks the diagonal she was using to eye f7. 4.Qf3, and she's on f7 again: Qxf7 would be mate. So Black plays Nf6, **developing and blocking** in one move. White's queen keeps moving. Black keeps developing. **That's the tempo** you're about to learn to take.",
      doneText: 'Your turn.',
      hintText: '',
      nextButtonText: 'Quiz me',
      noAutoAdvance: true,
      excludeFromProgress: true,
    },
    {
      id: 'q1-punish-qg4',
      kind: 'quiz',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P1Q1/2N5/PPPP1PPP/R1B1KBNR b KQkq - 3 3',
      orientation: 'b',
      solution: ['quiz'],
      prompt: 'Punish the early queen',
      introText:
        "White's queen came out early and **isn't doing much**. What's Black's best response? Tap it, or play it on the board.",
      quizOptions: ['3...Nf6', '3...b6'],
      quizCorrectIndex: 0,
      quizMoveOptions: [['g8f6'], ['b7b6']],
      quizAutoPlayMove: 'g8f6',
      quizExplanation:
        "Right. Nf6 **attacks the queen** directly. She has to move again next turn, and you didn't spend a single extra move to make that happen.",
      quizExplanationWrong:
        "b6 is a fine move in general. It ignores **a free shot at the queen**. Nf6 attacks her and forces her to move again. That's a tempo (extra move) you get for nothing.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q2-punish-qd3',
      kind: 'quiz',
      fen: 'rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2NQ3P/PPP1PPP1/R1B1KBNR b KQkq - 3 3',
      orientation: 'b',
      solution: ['quiz'],
      prompt: 'Punish the early queen',
      introText:
        "Same idea, different setup. Which move **punishes White's queen**?",
      quizOptions: ['3...c6', '3...Bf5'],
      quizCorrectIndex: 1,
      quizMoveOptions: [['c7c6'], ['c8f5']],
      quizAutoPlayMove: 'c8f5',
      quizExplanation:
        'Right. Bf5 **develops a piece AND attacks the queen** on d3 at the same time. The g6 pawn guards the bishop, so Qxf5 just loses her. She has to move again.',
      quizExplanationWrong:
        "c6 doesn't do anything about the queen on d3. Bf5 **develops and attacks** in one move. Always look for that combination first.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q3-why-early-queen',
      kind: 'quiz',
      fen: 'rnbqkb1r/ppp1pp1p/5np1/3p4/3P4/2NQ3P/PPP1PPP1/R1B1KBNR b KQkq - 3 3',
      orientation: 'b',
      solution: ['quiz'],
      prompt: 'Theory check',
      introText:
        'Quick theory check. Why is bringing the queen out early **usually a mistake**, even when nothing gets captured?',
      quizOptions: [
        'Moving the queen before move 10 is illegal',
        'The opponent develops a piece while attacking it, gaining a free move',
        'The queen is too weak to move safely in the opening',
      ],
      quizCorrectIndex: 1,
      quizDimBoard: true,
      quizExplanation:
        "Exactly. It's not about danger to the queen itself. It's about **handing your opponent a free developing move**, like you just did twice.",
      quizExplanationWrong:
        'The real problem is **tempo** (a free move): your opponent develops a piece AND attacks your queen in the same move, so you fall behind in development for nothing.',
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q4-knight-back-to-g1',
      kind: 'quiz',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      orientation: 'b',
      solution: ['quiz'],
      prompt: "White's last move",
      playMoveOnLoad: 'f3g1',
      introText:
        "Look at White's last move: the knight went **from f3 back to g1**. Good move or bad move?",
      quizOptions: ['Bad move', 'Good move'],
      quizCorrectIndex: 0,
      quizBoardHighlightUpfront: true,
      quizBoardHighlight: {
        arrows: [{ from: 'f3', to: 'g1', color: '#f2358d' }],
        squares: [
          { square: 'f3', color: 'rgba(242, 53, 141, 0.35)', fill: true },
          { square: 'g1', color: 'rgba(242, 53, 141, 0.35)', fill: true },
        ],
      },
      quizExplanation:
        'Bad, for three reasons at once: it **wastes a whole move**, it breaks the "don\'t move the same piece twice early" rule, and it **undoes the one piece of progress** White had made. The knight is back exactly where it started.',
      quizExplanationWrong:
        'This is as bad as opening moves get. The knight already reached a good square on f3, and this move **throws that away**. No capture, no threat, no development. Just backwards.',
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q5-punish-qh5',
      kind: 'quiz',
      fen: 'r1bqkbnr/ppp1pppp/2n5/3p3Q/3P4/4P3/PPP2PPP/RNB1KBNR b KQkq - 4 4',
      orientation: 'b',
      solution: ['quiz'],
      prompt: 'Develop and attack',
      introText:
        'Qh5, **attacking the central pawn** on d5. Which move for Black completely neutralizes this queen move?',
      quizOptions: ['3...Be6', '3...Nf6'],
      quizCorrectIndex: 1,
      quizMoveOptions: [['c8e6'], ['g8f6']],
      quizAutoPlayMove: 'g8f6',
      quizExplanation:
        'Right. You **attacked the queen while defending the pawn**. Her move now makes no sense.',
      quizExplanationWrong:
        'Be6 defends d5. It also blocks your e-pawn and **ignores the queen**. Nf6 defends the pawn AND attacks her.',
      doneText: 'Develop, defend, attack. One move, three jobs.',
      hintText: '',
    },
    // Crni igra Nc6-a5 (h5 nije legalno sa c6): ivica + ista figura dvaput.
    {
      id: 'q6-knight-to-a5',
      kind: 'quiz',
      fen: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: "Black's last move",
      playMoveOnLoad: 'c6a5',
      introText:
        "Last one. Look at Black's last move: the knight went **from c6 to a5**. Good move or bad move?",
      quizOptions: ['Good move', 'Bad move'],
      quizCorrectIndex: 1,
      quizBoardHighlightUpfront: true,
      quizBoardHighlight: {
        arrows: [{ from: 'c6', to: 'a5', color: '#f2358d' }],
        squares: [
          { square: 'c6', color: 'rgba(242, 53, 141, 0.35)', fill: true },
          { square: 'a5', color: 'rgba(242, 53, 141, 0.35)', fill: true },
        ],
      },
      quizExplanation:
        'Right. Bad. The knight runs **to the edge**. And it moves **twice** in the opening. **Two principles broken** in one move.',
      quizExplanationWrong:
        "It's bad. The knight runs **to the edge**, where it does little. And it moves **twice** while other pieces sit at home. **Two principles broken.**",
      doneText: 'Edge knight, same piece twice. **Spot it, then punish it.**',
      hintText: '',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Provereno u chess.js: svako resenje napada tacno 2 figure; nastavak do uzimanja plena (SF: crni spasava jednu figuru).
const L2_DAY_6_FORK: Lesson = {
  id: 'l2-d6-fork',
  level: 2,
  day: 6,
  title: 'Fork',
  endScreenTitle: "That's the fork.",
  endScreenText:
    "Two targets, one move, **opponent picks which one to lose**. You'll be looking for this every single game now.",
  flatProgressSegments: true,
  piece: {
    name: 'fork',
    glyph: '♘',
    movement: 'static',
    bannerText: 'Fork',
  },
  intro: {
    title: 'Fork',
    text: "**One piece, two targets, one move.** If a single piece attacks two things at once and the opponent can only save one, that's a fork.",
  },
  introSteps: [
    {
      text: '**One piece, two targets, one move.** Your opponent saves one. **You take the other.**',
      buttonText: "Let's fork!",
      // Nc7+ napada kralja e8 i damu a8 (chess.js).
      diagramFen: 'q3k3/8/8/1N6/8/8/8/4K3 w - - 0 1',
      diagramMove: 'b5c7',
      diagramMarks: {
        squares: [
          { square: 'c7', color: 'rgba(17, 198, 209, 0.55)', label: 'FORK' },
          { square: 'e8', color: 'rgba(242, 53, 141, 0.45)' },
          { square: 'a8', color: 'rgba(242, 53, 141, 0.45)' },
        ],
        arrows: [
          { from: 'c7', to: 'e8', color: 'rgba(242, 53, 141, 0.85)' },
          { from: 'c7', to: 'a8', color: 'rgba(242, 53, 141, 0.85)' },
        ],
      },
    },
  ],
  steps: [
    {
      id: 'p1-knight-two-rooks',
      kind: 'puzzle',
      fen: '4k3/8/1r3r2/8/8/N3N2B/7P/7K w - - 0 1',
      orientation: 'w',
      solution: ['e3d5', 'f6f7', 'd5b6'],
      prompt: 'Knight forks two rooks',
      introText: 'Find the move that **hits both rooks** at once.',
      doneText:
        "**Both rooks, one knight.** Black saved one. You ate the other. That's the fork.",
      hintText:
        'Hold on. A fork is **one piece attacking two targets** at the same time. This move hits one thing, or nothing. Find the knight jump that lands on a square attacking both rooks.',
      hintTextAlways: true,
      moveGuides: {
        2: { hintText: 'Black saved the f-rook. **Take the other one.**' },
      },
    },
    {
      id: 'p2-pawn-fork',
      kind: 'puzzle',
      fen: '4k3/8/1n1b4/8/2PP4/8/4K3/8 w - - 0 1',
      orientation: 'w',
      solution: ['c4c5', 'b6d5', 'c5d6'],
      prompt: 'Pawn forks two pieces',
      introText:
        'Even a pawn can fork. Find the push that **attacks both pieces**.',
      doneText:
        'A pawn forked **a knight and a bishop**, then took the bishop. Small piece, same idea: two targets, one move.',
      hintText:
        'Hold on. A fork is **one piece hitting two targets** at once. A pawn attacks diagonally. Find the square where both of its diagonal attacks land on an enemy piece.',
      hintTextAlways: true,
      moveGuides: { 2: { hintText: 'The knight ran. **Take the bishop.**' } },
    },
    {
      id: 'p3-royal-fork',
      kind: 'puzzle',
      fen: 'r3k3/8/N7/8/8/8/8/4K3 w - - 0 1',
      orientation: 'w',
      solution: ['a6c7', 'e8d7', 'c7a8'],
      prompt: 'Knight forks king and rook',
      introText: 'This one **gives check** too. Find the fork.',
      doneText:
        'Check first, rook next. When a fork includes **the king**, the other piece is already lost. The king **has to move first**.',
      hintText:
        "Hold on. A fork hits **two targets at once**. Find a knight move that gives check AND attacks something else valuable. That's what makes it a fork, not just a check.",
      hintTextAlways: true,
      moveGuides: { 2: { hintText: 'The king moved. **Now take the rook.**' } },
    },
    {
      id: 'p4-bishop-fork',
      kind: 'puzzle',
      fen: '8/1n6/8/6p1/7k/8/BP4r1/1KR5 w - - 0 1',
      orientation: 'w',
      solution: ['a2d5', 'g2d2', 'd5b7'],
      prompt: 'Bishop forks rook and knight',
      introText:
        'Bishops fork too. Along diagonals instead of knight jumps. **Find it.**',
      doneText:
        'One bishop, two diagonals: **the knight on b7 and the rook on g2**. The rook ran. The knight paid. Same fork, different shape.',
      hintText:
        'Hold on. A fork is **one piece, two targets**. Find the square where your bishop sits on one diagonal to an enemy piece AND on a different diagonal to another.',
      hintTextAlways: true,
      moveGuides: { 2: { hintText: 'The rook ran. **Take the knight.**' } },
    },
    {
      id: 'p5-knight-queen-rook',
      kind: 'puzzle',
      fen: '2rqk2r/1p3ppp/pb3n2/4p1N1/8/PB5Q/1P3PPP/R4RK1 w - - 0 1',
      orientation: 'w',
      solution: ['g5f7', 'd8c7', 'f7h8'],
      prompt: 'Knight forks queen and rook',
      introText: 'This fork **wins the most material** of the set.',
      doneText:
        "**The queen on d8 and the rook on h8**, both hit by one knight. The king couldn't take it: your bishop on b3 guards f7. Black saved the queen. **The rook is yours.**",
      hintText:
        "Hold on. A fork is **one piece attacking two targets** the opponent can't both save. Find the knight move that hits two pieces, and one of them is worth going out of your way for.",
      hintTextAlways: true,
      moveGuides: { 2: { hintText: 'The queen escaped. **Take the rook.**' } },
    },
    // Real problem 1: Ne3+ Kd3 (fiksno, svi potezi kralja gube lovca) Nxg2 (SF +10.7).
    {
      id: 'p6-real-game-ne3',
      kind: 'puzzle',
      fen: '8/6pp/8/4K3/2kP2N1/6P1/6b1/8 w - - 0 1',
      orientation: 'w',
      solution: ['g4e3', 'c4d3', 'e3g2'],
      prompt: 'Real problem: find the fork',
      preStepIntro: {
        title: 'Time to shine',
        text: '**Three real problems.** No labels, no hand-holding. Solve all three and you can call yourself a **fork master**.',
        buttonText: "Let's go!",
      },
      introText: '**Find the fork.** Then collect.',
      doneText:
        'Check plus a hanging bishop. **The king moves, the bishop falls.**',
      hintText:
        'Hold on. Look for a knight jump that **checks the king** and hits something else.',
      hintTextAlways: true,
      moveGuides: { 2: { hintText: 'The king moved. **Take the bishop.**' } },
    },
    // Real problem 2: Nd6+ Kf8 (Bxd6 gubi damu na Bxd8) Nxb7 (SF +3.7).
    {
      id: 'p7-real-game-nd6',
      kind: 'puzzle',
      fen: 'r2qk2r/1b1nbppp/p3p3/1p1nP1B1/3pN3/3B1N2/PP3PPP/R2Q1RK1 w kq - 0 1',
      orientation: 'w',
      solution: ['e4d6', 'e8f8', 'd6b7'],
      prompt: 'Real problem: find the fork',
      introText: 'Busy board. **Find the fork** anyway.',
      doneText:
        "Check and the b7 bishop in one jump. Bxd6 wasn't an option: **your g5 bishop takes the queen**.",
      hintText:
        'Hold on. Which knight jump **checks the king**? Look what else it hits.',
      hintTextAlways: true,
      moveGuides: {
        2: { hintText: 'The king stepped aside. **Take the bishop.**' },
      },
    },
    // Real problem 3: Nxg6+ (h7 vezan damom h3) Kg7 Nxf8 (SF +8.3).
    {
      id: 'p8-real-game-nxg6',
      kind: 'puzzle',
      fen: '5q1k/pp2N2p/3p2p1/2n1b3/8/4B2Q/PPP4P/7K w - - 0 1',
      orientation: 'w',
      solution: ['e7g6', 'h8g7', 'g6f8'],
      prompt: 'Real problem: find the fork',
      introText: 'Last one. The biggest prize of the day. **Find the fork.**',
      doneText:
        "Check, queen, bishop. **Three targets.** h7 couldn't take: it's **pinned by your queen**. That's a fork master.",
      hintText:
        'Hold on. Your knight can take a pawn **with check**. Can the h7 pawn really take back?',
      hintTextAlways: true,
      moveGuides: { 2: { hintText: 'The king ran. **Take the queen.**' } },
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Ladder mate: red koji cuva top koji NE sahira (hint + pogresan potez).
const l2GuardRank = (rank: number) => ({
  highlight: {
    squares: 'abcdefgh'
      .split('')
      .map((f) => ({ square: `${f}${rank}`, color: L2_LINE, fill: true })),
  },
});
// Ladder: red koji top sece (WALL, tirkizno) i red saha (CHECK, roze), sa natpisom na topu.
const l2LadderBackdrop = (
  wall: [string, number],
  check?: [string, number, string]
) => {
  const row = (rank: number, color: string, rook: string, label: string) =>
    'abcdefgh'.split('').map((f) => ({
      square: `${f}${rank}`,
      color,
      fill: true,
      ...(`${f}${rank}` === rook && { label }),
    }));
  return [
    ...row(wall[1], 'rgba(17, 198, 209, 0.35)', wall[0], 'WALL'),
    ...(check
      ? check[1] === wall[1]
        ? []
        : row(check[1], 'rgba(242, 53, 141, 0.3)', check[0], check[2])
      : []),
  ];
};
const l2LadderNext = (square: string) => ({
  square,
  color: 'rgba(242, 53, 141, 0.3)',
  fill: true,
  label: 'CHECK',
});
const L2_LADDER_WRONG =
  "Hold on. Check with the rook that's **already lined up** with the king's row. The other rook's job right now is just to **guard the row behind him**.";

// Sve 4 linije provereno u chess.js: legalni potezi, svaki beli potez sah (osim Rb5), kraj je mat.
const L2_DAY_8_LADDER_MATE: Lesson = {
  id: 'l2-d7-ladder-mate',
  level: 2,
  day: 8,
  title: 'Ladder Mate',
  endScreenTitle: "That's the ladder mate.",
  endScreenText:
    'Two rooks, no other pieces needed, no calculation required. **Just the pattern**, repeated until the king runs out of board.',
  flatProgressSegments: true,
  piece: {
    name: 'ladder mate',
    glyph: '♖',
    movement: 'static',
    bannerText: 'Ladder Mate',
  },
  intro: {
    title: 'Ladder mate',
    text: "Two rooks, taking turns. One **checks along the king's row** while the other **guards the row behind**, so the king only has one direction to go. Walk him to the edge, and the last check is mate.",
  },
  introSteps: [
    {
      text: "Two rooks take turns. One **checks along the king's row**. The other **guards the row behind**. Walk him to the edge. **The last check is mate.**",
      buttonText: "Let's go",
      // Rb7 cuva 7. red, Ra8# (chess.js).
      diagramFen: '4k3/1R6/8/8/8/8/R7/6K1 w - - 0 1',
      diagramMove: 'a2a8',
      diagramMarks: {
        squares: [
          ...['a7', 'c7', 'd7', 'e7', 'f7', 'g7', 'h7'].map((square) => ({
            square,
            color: 'rgba(17, 198, 209, 0.45)',
          })),
          { square: 'e8', color: 'rgba(242, 53, 141, 0.55)', label: 'MATE' },
        ],
        arrows: [{ from: 'a8', to: 'd8', color: 'rgba(17, 198, 209, 0.8)' }],
      },
    },
  ],
  steps: [
    {
      id: 'e1-ladder-short',
      kind: 'puzzle',
      fen: '8/8/4k3/R7/7R/8/8/3K4 w - - 0 1',
      orientation: 'w',
      solution: ['h4h6', 'e6e7', 'a5a7', 'e7e8', 'h6h8'],
      prompt: 'Ladder mate: 2 checks, then mate',
      introText:
        "White to move. Check with the rook that's **aligned with the king's row**.",
      moveExplanations: {
        0: 'One row closer to the edge. Same idea again: **the other rook takes its turn**.',
        2: "He's **out of rows**. One more check and there's nowhere left.",
      },
      moveGuides: { 0: l2GuardRank(5), 2: l2GuardRank(6), 4: l2GuardRank(7) },
      // Ceo primer u boji: WALL = top koji sece red, CHECK = top koji daje (sledeci) sah.
      boardBackdrop: [...l2LadderBackdrop(['a5', 5]), l2LadderNext('h4')],
      moveHighlights: {
        0: { squares: l2LadderBackdrop(['a5', 5], ['h6', 6, 'CHECK']) },
        2: { squares: l2LadderBackdrop(['h6', 6], ['a7', 7, 'CHECK']) },
      },
      moveBackdrops: {
        0: [...l2LadderBackdrop(['h6', 6]), l2LadderNext('a5')],
        2: [...l2LadderBackdrop(['a7', 7]), l2LadderNext('h6')],
        4: l2LadderBackdrop(['a7', 7], ['h8', 8, 'MATE']),
      },
      doneText:
        "**That's the ladder.** Two rooks, taking turns, and the king runs out of board.",
      hintText: L2_LADDER_WRONG,
      hintTextAlways: true,
    },
    {
      id: 'e2-ladder-medium',
      kind: 'puzzle',
      fen: '8/8/8/4k3/R7/7R/8/3K4 w - - 0 1',
      orientation: 'w',
      solution: ['h3h5', 'e5e6', 'a4a6', 'e6e7', 'h5h7', 'e7e8', 'a6a8'],
      prompt: 'Ladder mate: 3 checks, then mate',
      introText:
        'One row further this time. Same pattern. **Find the checking rook.**',
      successText: "Up one row. **Other rook's turn.**",
      successTextAlways: true,
      moveGuides: {
        0: l2GuardRank(4),
        2: l2GuardRank(5),
        4: l2GuardRank(6),
        6: l2GuardRank(7),
      },
      doneText:
        "Same ladder, **one extra rung**. You'll barely need the hints by the next one.",
      hintText:
        "Hold on. Same rule as before: **the rook that's already on the king's row** is the one that checks. The other one just watches the row behind.",
      hintTextAlways: true,
    },
    // Korisnicin FEN + beli kralj d1 (bez njega FEN nije validan). Ra4+ Kg5 Rb5+ Kf6 Ra6+ Ke7 Rb7+ Kd8 Ra8# (chess.js).
    {
      id: 'e3-ladder-full',
      kind: 'puzzle',
      fen: '8/8/8/8/7k/1R6/R7/3K4 w - - 0 1',
      orientation: 'w',
      solution: [
        'a2a4',
        'h4g5',
        'b3b5',
        'g5f6',
        'a4a6',
        'f6e7',
        'b5b7',
        'e7d8',
        'a6a8',
      ],
      prompt: 'Ladder mate: 4 checks, then mate',
      introText:
        'Longest version. Your rooks start **below the king**. Check, he steps up, **other rook checks**. All the way to mate.',
      successText: "Up one row. **Other rook's turn.**",
      successTextAlways: true,
      moveGuides: {
        0: l2GuardRank(3),
        2: l2GuardRank(4),
        4: l2GuardRank(5),
        6: l2GuardRank(6),
        8: l2GuardRank(7),
      },
      doneText:
        "Four checks, one pattern, repeated. **That's the whole technique.** You can do this with any two rooks, anywhere on the board.",
      hintText:
        "Hold on. The rook on the row **right below the king** is your guard. It stays put. **The other rook checks** on the king's row.",
      hintTextAlways: true,
    },
    {
      id: 'e4-ladder-tricky',
      kind: 'puzzle',
      fen: '8/8/8/4k3/R7/7R/8/3K4 w - - 0 1',
      orientation: 'w',
      solution: [
        'h3h5',
        'e5f6',
        'a4a6',
        'f6g7',
        'h5b5',
        'g7f7',
        'b5b7',
        'f7e8',
        'a6a8',
      ],
      prompt: 'What if Black plays tricky?',
      introText:
        'Same position as before. This time **Black defends better**. Start the ladder.',
      moveExplanations: {
        0: 'The king steps **toward your rook**. Keep going.',
        2: 'Aha! The king **guards h7** now. Check there and he takes your rook. What now?',
        4: "Now the rook is **far enough**. The king is slow, it can't catch it. Back to the ladder.",
        6: 'One more.',
      },
      moveGuides: {
        0: l2GuardRank(4),
        // Posle Kg7: kralj cuva h7, sah tamo gubi topa.
        2: {
          ...l2GuardRank(5),
          replyHighlight: {
            arrows: [
              { from: 'g7', to: 'h7', color: 'rgba(242, 53, 141, 0.85)' },
            ],
            squares: [
              {
                square: 'h7',
                color: 'rgba(242, 53, 141, 0.55)',
                fill: true,
                label: 'GUARDED',
              },
              {
                square: 'h5',
                color: 'rgba(17, 198, 209, 0.45)',
                fill: true,
                label: 'MOVE ME',
              },
            ],
          },
        },
        4: {
          hintText:
            "Move the rook **along the same rank, as far as possible**, without sharing a file with the other rook. That's the solution!",
          wrongText:
            'Hold on. A check on h7 just hangs the rook. Move it **along its rank, as far away as possible**, without sharing a file with the other rook.',
          // Posle Rb5 Kf7: top daleko, pored a-topa, kralj ne stize.
          replyHighlight: {
            arrows: [
              { from: 'h5', to: 'b5', color: 'rgba(17, 198, 209, 0.85)' },
            ],
            squares: [
              {
                square: 'b5',
                color: 'rgba(17, 198, 209, 0.55)',
                fill: true,
                label: 'FAR AWAY',
              },
              {
                square: 'b7',
                color: 'rgba(7, 218, 99, 0.45)',
                fill: true,
                label: 'CHECK HERE',
              },
            ],
          },
        },
        6: l2GuardRank(6),
        8: l2GuardRank(7),
      },
      doneText:
        "Well done! You made it even though **Black played the best defense possible**. When the king blocks your check, move the rook **as far away as possible**. Just don't bump into your other rook!",
      hintText: L2_LADDER_WRONG,
      hintTextAlways: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Kralj na 7. redu stiti polje promocije - strelica + zeleno polje.
const l2GuardPromo = (king: string, promo: string) => ({
  arrows: [{ from: king, to: promo, color: 'rgba(7, 218, 99, 0.8)' }],
  squares: [{ square: promo, color: 'rgba(7, 218, 99, 0.55)', fill: true }],
});
const L2_WINS_DRAW = ['White wins', 'Draw'];
const L2_DRAW_WINS = ['Draw', 'White wins'];

const L2_QUEEN_ONLY =
  "That's legal. The **Queen** is always the strongest choice. **Promote to a Queen.**";
const L2_KPK_PLAN_WRONG =
  'Hold on. Follow the plan: **opposition first**, then **guard the promotion square**, then push.';

// Odgovori i linije provereni tacnim KPK resavacem + chess.js; linije idu do bezbedne dame, crni bira najduzu odbranu.
const L2_DAY_9_OPPOSITION_2: Lesson = {
  id: 'l2-d8-opposition-2',
  level: 2,
  day: 9,
  title: 'Opposition 2.0: Winning',
  endScreenTitle: "That's applied opposition.",
  endScreenText:
    'King in front of the pawn, **take the opposition**, and the defender has to step aside. Get your king to the 6th rank and **the win is yours**.',
  flatProgressSegments: true,
  piece: {
    name: 'opposition',
    glyph: '♔',
    movement: 'static',
    bannerText: 'Opposition 2.0: Winning',
  },
  intro: {
    title: 'Opposition 2.0: Winning',
    text: "You already know what opposition is. Now let's **use it to win** a king and pawn endgame: push the defending king aside and walk your pawn home.",
  },
  introSteps: [
    {
      text: 'Kings face off with **one square between them**. The side to move has to step aside. **Take the opposition**, and your king walks your pawn home.',
      buttonText: 'Quiz me',
      // Ke6 uzima opoziciju (chess.js).
      diagramFen: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
      diagramMove: 'e5e6',
      diagramMarks: {
        squares: [
          {
            square: 'e7',
            color: 'rgba(17, 198, 209, 0.45)',
            label: 'OPPOSITION',
          },
        ],
      },
    },
  ],
  steps: [
    {
      id: 'q1-easy-win',
      kind: 'quiz',
      fen: '6k1/8/4K3/4P3/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'White to move',
      introText:
        "White to move. White's king **controls the pawn's path** to the promotion square. Black's king isn't anywhere near the action. Winning or drawing?",
      quizOptions: L2_WINS_DRAW,
      quizCorrectIndex: 0,
      quizExplanation:
        "Right. When the defending king is this far away, **it doesn't matter who has the move**. White walks the pawn home.",
      quizExplanationWrong:
        "Black's king is **completely out of the picture**. This one wins itself. The real skill comes in the next few questions.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q1-play',
      kind: 'puzzle',
      fen: '6k1/8/4K3/4P3/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['e6d7', 'g8f8', 'e5e6', 'f8g8', 'e6e7', 'g8h8', 'e7e8q'],
      prompt: 'Now you play it',
      introText: 'Now you play it. **King first**: grab the promotion square.',
      kpkWinGlow: true,
      moveExplanations: {
        0: '**Kd7.** Your king **guards e8**. He can never get in front of the pawn now.',
        2: 'The pawn walks. **The road is clear.**',
      },
      moveGuides: {},
      moveBackdrops: {
        0: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
        ],
        2: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
          {
            square: 'e7',
            color: 'rgba(17, 198, 209, 0.5)',
            fill: true,
            label: 'PATH',
          },
        ],
        4: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
        ],
      },
      moveHighlights: {
        0: {
          arrows: [{ from: 'd7', to: 'e8', color: 'rgba(7, 218, 99, 0.85)' }],
        },
      },
      doneText: '**Queen.** King first, pawn second. Every time.',
      requireExactPromotion: true,
      nonQueenPromotionText: L2_QUEEN_ONLY,
      hintText: L2_KPK_PLAN_WRONG,
      hintTextAlways: true,
    },
    {
      id: 'q2-c-pawn-win',
      kind: 'quiz',
      fen: '2k5/8/1K6/2P5/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'White to move',
      preStepIntro: {
        title: 'The 6th rank',
        text: "**Look at the diagram.** Whenever your king reaches **the 6th rank in front of your pawn** (the 3rd if you're Black), **you win**. Doesn't matter who's to move. Works for every pawn except the a- and h-pawns.",
        diagramFen: '2k5/8/2K5/8/8/8/2P5/8 w - - 0 1',
        diagramHighlightRank: 6,
        buttonText: 'Got it',
      },
      introText:
        "Black's king **sits on the promotion square**. Use the opposition to kick it off, then take that square with your own king. Winning or drawing?",
      quizOptions: L2_DRAW_WINS,
      quizCorrectIndex: 1,
      quizExplanation:
        'Right. Kc6 takes the opposition, the king **has to step off c8**, and Kb7 takes the square for good. Game over.',
      quizExplanationWrong:
        'Use the opposition to **force the king off the promotion square**. Kc6, the king steps aside, Kb7. The pawn walks in.',
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q2-play',
      kind: 'puzzle',
      fen: '2k5/8/1K6/2P5/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: [
        'b6c6',
        'c8d8',
        'c6b7',
        'd8e8',
        'c5c6',
        'e8f8',
        'c6c7',
        'f8g8',
        'c7c8q',
      ],
      prompt: 'Now you play it',
      introText: 'Now you play it. **Take the opposition** first.',
      kpkWinGlow: true,
      moveExplanations: {
        0: '**Opposition.** He has to step off c8.',
        2: '**Kb7.** The promotion square **belongs to you**. Now the pawn runs.',
      },
      moveGuides: {},
      moveBackdrops: {
        0: [
          {
            square: 'c7',
            color: 'rgba(17, 198, 209, 0.5)',
            fill: true,
            label: 'OPPOSITION',
          },
        ],
        2: [
          {
            square: 'c8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
        ],
        4: [
          {
            square: 'c8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
          {
            square: 'c7',
            color: 'rgba(17, 198, 209, 0.5)',
            fill: true,
            label: 'PATH',
          },
        ],
        6: [
          {
            square: 'c8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
        ],
      },
      moveHighlights: {
        2: {
          arrows: [{ from: 'b7', to: 'c8', color: 'rgba(7, 218, 99, 0.85)' }],
        },
      },
      doneText: '**Queen.** Opposition first, then the square, then the pawn.',
      requireExactPromotion: true,
      nonQueenPromotionText: L2_QUEEN_ONLY,
      hintText: L2_KPK_PLAN_WRONG,
      hintTextAlways: true,
    },
    {
      id: 'q3-opposition-white-to-move',
      kind: 'quiz',
      fen: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'White to move',
      introText:
        'Same position as the demo. **White to move.** Can your king get to the 6th rank? Winning or drawing?',
      quizOptions: L2_WINS_DRAW,
      quizCorrectIndex: 0,
      quizExplanation:
        'Right. **Ke6 takes the opposition**, the black king steps aside, and White fights for the promotion square. Just as we learned.',
      quizExplanationWrong:
        'White moving first is **good news** here. Ke6 takes the opposition. A king on the 6th rank in front of its pawn wins.',
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q3-play',
      kind: 'puzzle',
      fen: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: [
        'e5e6',
        'e8f8',
        'e6d7',
        'f8g7',
        'e4e5',
        'g7f8',
        'e5e6',
        'f8g8',
        'e6e7',
        'g8h8',
        'e7e8q',
      ],
      prompt: 'Now you play it',
      introText: 'Now you play it. **King first.** Take the opposition.',
      kpkWinGlow: true,
      moveExplanations: {
        0: '**Ke6. Opposition**, and your king is on **the 6th rank**. Winning position.',
        2: '**Kd7.** Your king **guards e8** and the whole road.',
        4: 'Now the pawn moves. **The king leads, the pawn follows.**',
      },
      moveGuides: {},
      moveBackdrops: {
        0: [
          {
            square: 'e7',
            color: 'rgba(17, 198, 209, 0.5)',
            fill: true,
            label: 'OPPOSITION',
          },
        ],
        2: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
        ],
        4: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
        ],
        6: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
          {
            square: 'e7',
            color: 'rgba(17, 198, 209, 0.5)',
            fill: true,
            label: 'PATH',
          },
        ],
        8: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
        ],
      },
      moveHighlights: {
        2: {
          arrows: [{ from: 'd7', to: 'e8', color: 'rgba(7, 218, 99, 0.85)' }],
        },
      },
      doneText: '**Queen.** One opposition move decided all of it.',
      requireExactPromotion: true,
      nonQueenPromotionText: L2_QUEEN_ONLY,
      hintText: L2_KPK_PLAN_WRONG,
      hintTextAlways: true,
    },
    {
      id: 'q5-from-the-side',
      kind: 'quiz',
      fen: '4k3/8/3K4/4P3/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'White to move',
      introText:
        "Last one. The king isn't coming straight down the file this time. **It's coming from the side.** Winning or drawing?",
      quizOptions: L2_DRAW_WINS,
      quizCorrectIndex: 1,
      quizExplanation:
        "That's right! Just as we learned: **use the opposition to push the king away** and support your pawn to promotion.",
      quizExplanationWrong:
        "Take the opposition whenever you can. That's how you **force the king away** from the pawn's promotion square.",
      doneText: 'King in front, **opposition taken**, pawn walks home.',
      hintText: '',
    },
    {
      id: 'q5-play',
      kind: 'puzzle',
      fen: '4k3/8/3K4/4P3/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: [
        'd6e6',
        'e8d8',
        'e6f7',
        'd8c7',
        'e5e6',
        'c7b8',
        'e6e7',
        'b8c8',
        'e7e8q',
      ],
      prompt: 'Now you play it',
      introText: 'Now you play it. **Opposition from the side.**',
      kpkWinGlow: true,
      moveExplanations: {
        0: '**Ke6. Opposition**, from the side this time.',
        2: '**Kf7.** Your king **guards e8**. The pawn just keeps marching.',
      },
      moveGuides: {},
      moveBackdrops: {
        0: [
          {
            square: 'e7',
            color: 'rgba(17, 198, 209, 0.5)',
            fill: true,
            label: 'OPPOSITION',
          },
        ],
        2: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
        ],
        4: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
          {
            square: 'e7',
            color: 'rgba(17, 198, 209, 0.5)',
            fill: true,
            label: 'PATH',
          },
        ],
        6: [
          {
            square: 'e8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'GUARDED',
          },
        ],
      },
      moveHighlights: {
        2: {
          arrows: [{ from: 'f7', to: 'e8', color: 'rgba(7, 218, 99, 0.85)' }],
        },
      },
      doneText: '**Queen.** Same idea, different direction.',
      requireExactPromotion: true,
      nonQueenPromotionText: L2_QUEEN_ONLY,
      hintText: L2_KPK_PLAN_WRONG,
      hintTextAlways: true,
    },
    // Kd2/Kf2 dobija, e4 remi (SF: e4 = 0.00, Kd2 = +81).
    {
      id: 'king-before-pawn',
      kind: 'quiz',
      fen: '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'King or pawn first?',
      preStepIntro: {
        title: 'King first, pawn second',
        text: 'Push the pawn first and it runs ahead **alone**. His king steps in front of it. **Draw.** Your king goes first and clears the road. **The pawn follows.**',
        diagramFen: '8/8/8/4k3/4P3/8/8/4K3 w - - 0 1',
        diagramMarks: {
          squares: [
            { square: 'e4', color: 'rgba(242, 53, 141, 0.55)', label: 'ALONE' },
            {
              square: 'e5',
              color: 'rgba(242, 53, 141, 0.35)',
              label: 'BLOCKED',
            },
            {
              square: 'e1',
              color: 'rgba(242, 53, 141, 0.35)',
              label: 'TOO FAR',
            },
          ],
        },
        buttonText: 'Got it',
      },
      introText: 'Which move **wins**? Tap it, or play it on the board.',
      quizOptions: ['e4 (pawn first)', 'Kd2 (king first)'],
      quizCorrectIndex: 1,
      quizMoveOptions: [['e2e4'], ['e1d2', 'e1f2']],
      quizMoveOtherWrong: true,
      quizExplanation:
        'Right. **King first.** Kd2, Ke3, Ke4: your king walks in front of the pawn. Push e4 first and his king blocks it. **Draw.**',
      quizExplanationWrong:
        'Not that one. **King first.** Push the pawn early and his king plants itself in front of it. **Draw.** Kd2 wins.',
      doneText: 'Next one.',
      hintText: '',
    },
    // Part 2 - slobodna igra protiv punog Stockfish-a; KPK resavac: dobijeno, pobedjuju samo Ke4/Kd4/Kf4.
    {
      id: 'part2-win-it',
      kind: 'freePlay',
      fen: '8/8/4k3/8/8/4K3/4P3/8 w - - 0 1',
      orientation: 'w',
      solution: [],
      prompt: 'Win it',
      preStepIntro: {
        title: 'Part 2: Win it',
        text: "Now you play. **Win this endgame** against a defender that doesn't make mistakes. Queen the pawn and he can't take it: that's the win.",
        bullets: [
          '**King first** into action.',
          '**Take the opposition** whenever you can.',
          '**Take squares.** Reach the 6th rank in front of the pawn.',
          'Stuck? **Hint** shows the move and why.',
        ],
        buttonText: 'Play',
      },
      introText:
        'White to move. The defender plays **the best defense there is**. Lead with the king, not the pawn.',
      strongOpponent: true,
      liveHint: true,
      hintTechnique: 'kpkOpposition',
      freePlayGoal: 'promote',
      kpkWinGlow: true,
      kpkCoachTexts: {
        winning: [
          '**Winning position!** King on the 6th, in front of the pawn. Now walk it home.',
        ],
        kingFirst: [
          '**King first.** The pawn waits. Your king leads the way.',
          '**King into action.** Push the pawn early and his king blocks it.',
        ],
        pawnGo: [
          'Pawn forward. **Your king already cleared the road.**',
          '**Good.** The king leads, the pawn follows.',
        ],
        gainGround: [
          "**Take squares.** Every step forward is ground he can't have.",
          '**Gain ground.** Aim for the 6th rank in front of the pawn.',
          '**Keep walking.** Your king in front, his king pushed back.',
        ],
        findOpposition: [
          '**Look for the opposition.** Kings face to face, one square apart, his move.',
          '**Opposition first.** Make his king give way.',
        ],
      },
      oppositionCoachTexts: [
        '**Opposition.** His king has to step aside now.',
        "**You've got the opposition.** Now he's the one who has to give way.",
        "**Kings face to face, his move.** That's exactly where you want them.",
      ],
      freePlayFailText:
        "That's a draw. **The opposition slipped away.** Back to the start. Lead with the king this time.",
      doneText:
        "**Queen.** You won it against the best defense. That's applied opposition.",
      requireExactPromotion: true,
      nonQueenPromotionText: L2_QUEEN_ONLY,
      hintText: '',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Provereno u chess.js: sve pozicije legalne; I6 e-linija jedina bez pesaka, Re1 jedini potez topa na nju.
const L2_DEV_ARROW = 'rgba(7, 218, 99, 0.8)';

const L2_DAY_10_DEVELOPMENT: Lesson = {
  id: 'l2-d9-development',
  level: 2,
  day: 10,
  title: 'Piece Development',
  endScreenTitle: "That's the development order.",
  endScreenText:
    "Knights toward the center, bishops where they're aimed, **king safe**, then rooks and queen join **a game that's already set up in your favor**.",
  flatProgressSegments: true,
  piece: {
    name: 'development',
    glyph: '♘',
    movement: 'static',
    bannerText: 'Piece Development',
  },
  intro: {
    title: 'Piece development',
    text: "Five habits that decide **who's ready to fight first**: knights toward the center, light pieces (bishops/knights) before heavy (rooks/queen) ones, the queen staying home a little longer, and rooks that end up **exactly where they're most useful**.",
  },
  introSteps: [
    {
      text: '**Knights out first**, toward the center. **Bishops next. Castle.** Then rooks to open files. The queen joins **only with a real reason**.',
      buttonText: "Let's go",
    },
  ],
  steps: [
    {
      id: 'i1-knight-to-center',
      kind: 'puzzle',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
      orientation: 'w',
      solution: ['g1f3'],
      prompt: 'Develop the knight',
      introText: 'Develop the knight: **toward the center, not the edge**.',
      // Nc3 je takodje centralno polje - ne kaznjavamo ga kao Nh3, samo vodimo ka f3.
      otherTypeMoves: {
        0: [
          {
            uci: 'b1c3',
            message:
              "**c3 is a central square too.** Start with the other knight this time. You'll see why in a second.",
          },
        ],
      },
      doneText:
        "Right. **f3 hits e5 and d4**, and it's one step closer to castling. A knight on the rim is dim: h3 or a3 barely do anything.",
      hintText:
        'Hold on. **Knights want central squares**: f3 and c3 for White, f6 and c6 for Black. The edge of the board is the last place a knight wants to be.',
      hintTextAlways: true,
    },
    {
      id: 'i2-why-kingside-knight',
      kind: 'quiz',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Quick check',
      introText:
        'Quick check. Why do most players develop their **KINGSIDE knight** (f3 for White, f6 for Black) before almost anything else?',
      quizOptions: [
        "Because it's usually the strongest piece on the board",
        'Because it clears the way to castle quickly',
        'Because the rules require it to move first',
      ],
      quizCorrectIndex: 1,
      quizExplanation:
        "Exactly. Once that knight's off g1 (or g8), **only the bishop stands between your king and castling**. Getting your king safe early is one of the biggest priorities in the opening.",
      quizExplanationWrong:
        "The real reason is **castling**. With the knight off its home square, you're one bishop move away from getting your king safe.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'i3-bishops-intro',
      kind: 'quiz',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Bishops',
      introText:
        "Bishops are different from knights. There's **no single \"best square\"**, because it depends on your pawn structure and what opening you're playing. What's usually true: **the KING'S bishop tends to come out first**, because, like the knight, it's also standing between your king and castling.",
      quizBoardHighlight: {
        squares: [{ square: 'f1', color: L2_LINE, fill: true }],
      },
      doneText: 'See an example.',
      hintText: '',
      nextButtonText: 'See example',
      noAutoAdvance: true,
      excludeFromProgress: true,
    },
    {
      id: 'i3-bishops-italian',
      kind: 'quiz',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'The Italian Game',
      introText:
        '**The Italian Game**, 1.e4 e5 2.Nf3 Nc6 3.Bc4: the bishop **aims straight at f7**, and castling is one move away.',
      quizBoardHighlight: {
        arrows: [{ from: 'c4', to: 'f7', color: L2_DEV_ARROW }],
      },
      doneText: 'Next example.',
      hintText: '',
      nextButtonText: 'Next example',
      noAutoAdvance: true,
      excludeFromProgress: true,
    },
    {
      id: 'i3-bishops-ruy-lopez',
      kind: 'quiz',
      fen: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'The Ruy Lopez',
      introText:
        "**The Ruy Lopez.** White plays 3.Bb5 instead, **pinning the knight on c6**. Different diagonal, same idea: the king's bishop leads, and it goes **where it does the most damage in THAT specific position**, not a fixed square you memorize. Both are fine.",
      quizBoardHighlight: {
        arrows: [{ from: 'b5', to: 'e8', color: L2_DEV_ARROW }],
      },
      doneText: 'Next one.',
      hintText: '',
      nextButtonText: 'Got it',
      noAutoAdvance: true,
    },
    {
      id: 'i4-castle-first',
      kind: 'quiz',
      fen: 'r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 0 6',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'White to move',
      introText:
        "Almost everything is developed. Castling or the bishop first? Let's stick with **what we know is solid for sure**, and we can choose the best square for the bishop later!",
      quizOptions: ['6.O-O', '6.Rb1'],
      quizCorrectIndex: 0,
      quizMoveOptions: [['e1g1'], ['a1b1']],
      quizAutoPlayMove: 'e1g1',
      quizExplanation:
        'Right. Castling is a move **we know is bound to happen**. A safe king is what matters most! We can pick a square for the bishop later.',
      quizExplanationWrong:
        "Rb1 doesn't accomplish anything here. **Think about the safety of your king.**",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'i5-queen-stays-home',
      kind: 'quiz',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq - 3 3',
      orientation: 'b',
      solution: ['quiz'],
      prompt: 'Black to move',
      introText: 'Black to move. Which is **the better move** here?',
      quizOptions: ['3...Qe7', '3...Nf6'],
      quizCorrectIndex: 1,
      quizMoveOptions: [['d8e7'], ['g8f6']],
      quizAutoPlayMove: 'g8f6',
      quizExplanation:
        "Right. Nf6 **develops a piece toward the center**. Qe7 gets the queen out for no reason, and it **blocks Black's own bishop on f8** from getting out through e7.",
      quizExplanationWrong:
        "Qe7 doesn't threaten anything and **blocks your own bishop's diagonal**. Nf6 is a normal developing move that does real work.",
      doneText: 'Last one.',
      hintText: '',
    },
    {
      id: 'i6-develop-bishop-g5',
      kind: 'puzzle',
      // Beli lovac d3 dodat (bez njega je beli bio lovac manje). SF: Bg5 +0.33.
      fen: 'r1bq1rk1/ppp2ppp/2n2n2/3p4/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 8',
      orientation: 'w',
      solution: ['c1g5'],
      prompt: 'Finish your development',
      introText:
        'Both sides are castled. **One light piece is still at home.** Develop it with purpose.',
      otherTypeMoves: {
        0: [
          {
            uci: 'f1e1',
            noPenalty: true,
            message:
              '**Good move.** Rook to the open file. One **light piece is still at home**. Find it and develop it first.',
          },
        ],
      },
      doneText:
        '**Bg5.** Your last light piece is out, and it **pins the f6 knight** to the queen. Now every minor piece is working.',
      hintText:
        'Hold on. Look at your back rank. **One bishop never moved.** Give it a good square.',
      hintTextAlways: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Svaki FEN proveren u chess.js protiv navedenog redosleda poteza.
const L2_OPENINGS = {
  italian: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
  ruy: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
  scotch: 'r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3',
  fourKnights:
    'r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 4 4',
  kingsGambit: 'rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2',
};
const L2_OPENING_NAMES = [
  'Italian Game',
  'Ruy Lopez',
  'Scotch Game',
  'Four Knights Game',
  "King's Gambit",
];
const l2Mark = (squares: string[]) => ({ squares: l2Line(squares) });

// Skotska, Classical Variation iz baze otvaranja (isti izvor kao London u Day 28), prvih 6 poteza obe strane.
const L2_SCOTCH_LINE: string[] = (
  OPENING_DATABASE.find((f) => f.name === 'Scotch Game')?.variants.find(
    (v) => v.variantName === 'Classical Variation'
  )?.moves ?? []
).slice(0, 12);

const L2_DAY_11_OPENING_NAMES: Lesson = {
  id: 'l2-d10-opening-names',
  level: 2,
  day: 11,
  title: 'Basic Openings & Names',
  endScreenTitle: 'Five openings, five names.',
  endScreenText:
    "You'll see these constantly once you start looking: **the bishop's square, the extra pawn move, the knight count**. Small details, instant recognition.",
  flatProgressSegments: true,
  piece: {
    name: 'openings',
    glyph: '♗',
    movement: 'static',
    bannerText: 'Basic Openings & Names',
  },
  intro: {
    title: 'Basic openings & names',
    text: 'Five setups **every serious player recognizes on sight**. Learn to name them first. Then we test you.',
  },
  introSteps: [
    {
      text: 'Same first moves, **very different games**. Five setups every serious player **recognizes on sight**. Learn the names. Then we test you.',
      buttonText: 'Show me',
    },
  ],
  steps: [
    // ---------- Deo 1 - ucenje, ne broji se u napredak ----------
    {
      id: 'learn-italian',
      kind: 'quiz',
      fen: L2_OPENINGS.italian,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Italian Game',
      introText:
        "This is **the Italian Game**. The bishop goes to **c4**, aiming straight at f7, the weakest square in Black's camp. Every serious player knows this setup on sight.",
      quizBoardHighlight: l2Mark(['c4']),
      doneText: '',
      hintText: '',
      nextButtonText: 'Got it',
      noAutoAdvance: true,
      excludeFromProgress: true,
    },
    {
      id: 'learn-ruy-lopez',
      kind: 'quiz',
      fen: L2_OPENINGS.ruy,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Ruy Lopez',
      introText:
        "This is **the Ruy Lopez**, or the Spanish. Same first moves. This time the bishop goes to **b5**, attacking the knight that's defending e5. Quieter-looking than the Italian, and **the most respected e4 opening there is**.",
      quizBoardHighlight: l2Mark(['b5']),
      doneText: '',
      hintText: '',
      nextButtonText: 'Got it',
      noAutoAdvance: true,
      excludeFromProgress: true,
    },
    {
      id: 'learn-scotch',
      kind: 'quiz',
      fen: L2_OPENINGS.scotch,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Scotch Game',
      introText:
        'This is **the Scotch Game**. Instead of developing a bishop, White **strikes the center immediately with d4**, usually trading pawns right away and opening the position fast.',
      quizBoardHighlight: l2Mark(['d4']),
      doneText: '',
      hintText: '',
      nextButtonText: 'Got it',
      noAutoAdvance: true,
      excludeFromProgress: true,
    },
    {
      id: 'learn-four-knights',
      kind: 'quiz',
      fen: L2_OPENINGS.fourKnights,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Four Knights Game',
      introText:
        "This is **the Four Knights Game**, named for exactly what you'd guess. Both sides develop **both knights** before either bishop comes out. Simple, solid, symmetrical.",
      quizBoardHighlight: l2Mark(['c3', 'f3', 'c6', 'f6']),
      doneText: '',
      hintText: '',
      nextButtonText: 'Got it',
      noAutoAdvance: true,
      excludeFromProgress: true,
    },
    {
      id: 'learn-kings-gambit',
      kind: 'quiz',
      fen: L2_OPENINGS.kingsGambit,
      orientation: 'w',
      solution: ['quiz'],
      prompt: "King's Gambit",
      introText:
        "This is **the King's Gambit**. White **offers a pawn on move two** for faster development and an early attack. The boldest of the five. Rare at the top level now. Every player should still recognize it.",
      quizBoardHighlight: l2Mark(['f4']),
      doneText: '',
      hintText: '',
      nextButtonText: 'Got it',
      noAutoAdvance: true,
      excludeFromProgress: true,
    },
    {
      id: 'quiz-transition',
      kind: 'quiz',
      fen: L2_START_FEN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Quiz',
      introText:
        "Five openings, five names, five setups. **Now let's see if they stuck.**",
      doneText: '',
      hintText: '',
      nextButtonText: 'Quiz me',
      noAutoAdvance: true,
      excludeFromProgress: true,
    },
    // ---------- Deo 2 - kviz, jedan pokusaj ----------
    {
      id: 'q1-ruy-lopez',
      kind: 'quiz',
      fen: L2_OPENINGS.ruy,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Name the opening',
      introText: "What's this opening called?",
      quizOptions: L2_OPENING_NAMES,
      quizCorrectIndex: 1,
      quizBoardHighlight: l2Mark(['b5']),
      quizExplanation:
        'Right, **the Ruy Lopez**. Bishop to b5, attacking the defender of e5.',
      quizExplanationWrong:
        "This is **the Ruy Lopez**. The giveaway is **the bishop on b5**, not c4. It's attacking Black's knight, not aiming at f7.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q2-italian',
      kind: 'quiz',
      fen: L2_OPENINGS.italian,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Name the opening',
      introText: 'And this one?',
      quizOptions: L2_OPENING_NAMES,
      quizCorrectIndex: 0,
      quizBoardHighlight: l2Mark(['c4']),
      quizExplanation: 'Right, **the Italian Game**. Bishop on c4, eyeing f7.',
      quizExplanationWrong:
        "This is **the Italian Game**. **The bishop on c4** aiming at f7 is the signature. Compare it to the Ruy Lopez's bishop on b5.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q3-kings-gambit',
      kind: 'quiz',
      fen: L2_OPENINGS.kingsGambit,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Name the opening',
      introText: 'This one looks different from the rest. What is it?',
      quizOptions: L2_OPENING_NAMES,
      quizCorrectIndex: 4,
      quizBoardHighlight: l2Mark(['f4']),
      quizExplanation:
        "Right, **the King's Gambit**. A pawn offered on move two for speed and attack.",
      quizExplanationWrong:
        "This is **the King's Gambit**. No knight has even moved yet. White's second move is **f4, offering a pawn**.",
      doneText: 'Next one.',
      hintText: '',
    },
    {
      id: 'q4-four-knights',
      kind: 'quiz',
      fen: L2_OPENINGS.fourKnights,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Name the opening',
      introText: "What's this setup called?",
      quizOptions: L2_OPENING_NAMES,
      quizCorrectIndex: 3,
      quizBoardHighlight: l2Mark(['c3', 'f3', 'c6', 'f6']),
      quizExplanation:
        'Right, **the Four Knights Game**. Count them: all four are already out.',
      quizExplanationWrong:
        'This is **the Four Knights Game**. The name is literal: **count the knights** on the board.',
      doneText: 'Last one.',
      hintText: '',
    },
    {
      id: 'q5-scotch',
      kind: 'quiz',
      fen: L2_OPENINGS.scotch,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Name the opening',
      introText: 'Last one. What is this?',
      quizOptions: L2_OPENING_NAMES,
      quizCorrectIndex: 2,
      quizBoardHighlight: l2Mark(['d4']),
      quizExplanation:
        'Right, **the Scotch Game**. White strikes the center with d4 instead of developing a bishop first.',
      quizExplanationWrong:
        'This is **the Scotch Game**. No bishop has moved. White goes **straight for the center with d4**.',
      doneText: 'Five for five on the names.',
      hintText: '',
    },
    {
      id: 'guided-scotch',
      kind: 'puzzle',
      fen: L2_START_FEN,
      orientation: 'w',
      solution: L2_SCOTCH_LINE,
      showSolutionArrowUpfront: true,
      revealArrowOnWrongMove: true,
      prompt: 'Learn it: the Scotch Game',
      preStepIntro: {
        title: 'Play the Scotch',
        text: 'You know the names. Now learn **one opening for real**: the first **six moves of the Scotch Game**, and why each one is played. Then you play it **from memory**.',
        buttonText: "Let's play",
      },
      introText: "**One move at a time.** Follow the arrow. I'll play Black.",
      hintText:
        'Not quite. Follow **the Scotch** plan. The arrow shows the move.',
      illegalMoveText:
        "That's an **illegal move**. Follow the Scotch line. Stuck? Tap **Hint**.",
      // Posle belog poteza i crnog odgovora; indeks prati solution[].
      moveExplanations: {
        0: '**e4** takes a central square and opens lines for the queen and bishop. Black answers **e5**.',
        2: '**Nf3** develops and attacks e5. Black defends it with **Nc6**.',
        4: "**d4.** That's the Scotch: White hits the center **right away**. Black takes: **exd4**.",
        6: '**Nxd4** takes back with a piece, now **in the center**. Black brings the bishop to **c5**, aiming at your knight.',
        8: '**Nb3** steps away from the attack and **hits the bishop**. Black keeps it safe on **b6**.',
        10: '**Nc3** develops and guards e4. Black develops too: **Nf6** hits e4.',
      },
      doneText:
        'Six moves of a real opening. **Center first, pieces out, nothing wasted.**',
      transitionText: "Now let's see if it stuck. Same line, **from memory**.",
    },
    {
      id: 'test-scotch',
      kind: 'puzzle',
      fen: L2_START_FEN,
      orientation: 'w',
      solution: L2_SCOTCH_LINE,
      prompt: 'Test yourself: the Scotch Game',
      introText: "Same six moves, **from memory**. No arrows. I'll play Black.",
      hintText: 'Think back to **the line you just played**.',
      illegalMoveText:
        "That's an **illegal move**. Follow the Scotch line. Stuck? Tap **Hint**.",
      doneText: '**The Scotch is yours.** Six moves, every one with a reason.',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Provereno u chess.js + minimax sa uzimanjima: svako resenje je jedini potez koji dobija materijal.
const L2_DAY_12_SKEWER: Lesson = {
  id: 'l2-d11-skewer',
  level: 2,
  day: 12,
  title: 'Skewer',
  endScreenTitle: "That's the skewer.",
  endScreenText:
    "**Force the big piece to move, take what's behind it.** Same family as the pin, just pointed the other way.",
  flatProgressSegments: true,
  piece: {
    name: 'skewer',
    glyph: '♗',
    movement: 'static',
    bannerText: 'Skewer',
  },
  intro: {
    title: 'Skewer',
    text: "**The opposite of a pin.** A pin traps the weaker piece in front. A skewer forces **the stronger piece in front to move**. Whatever's standing behind it is next.",
  },
  introSteps: [
    {
      text: '**The opposite of a pin.** You attack **the stronger piece in front**. It has to move. **Whatever stands behind it falls.**',
      buttonText: "Let's skewer!",
      // Re1+ kralj mora da se skloni, dama e8 pada (chess.js).
      diagramFen: '4q3/8/4k3/8/8/8/8/R5K1 w - - 0 1',
      diagramMove: 'a1e1',
      diagramMarks: {
        squares: [
          { square: 'e6', color: 'rgba(242, 53, 141, 0.55)', label: 'CHECK' },
          { square: 'e8', color: 'rgba(242, 53, 141, 0.55)', label: 'NEXT' },
        ],
        arrows: [{ from: 'e1', to: 'e8', color: 'rgba(17, 198, 209, 0.8)' }],
      },
    },
  ],
  steps: [
    {
      id: 'p1-rook-king-rook',
      kind: 'puzzle',
      fen: 'r7/8/8/k7/8/8/8/1R2K3 w - - 0 1',
      orientation: 'w',
      // Ra1+ Kb4 (fiksno, svi potezi kralja napustaju a-liniju) Rxa8 (chess.js).
      solution: ['b1a1', 'a5b4', 'a1a8'],
      prompt: 'Rook skewers king and rook',
      introText:
        "His **king** and his **rook** stand on the same file. Check the king. Then see **what's standing behind it**.",
      // Pre poteza: kralj i top na istoj liniji.
      boardBackdrop: [
        {
          square: 'a5',
          color: 'rgba(242, 53, 141, 0.45)',
          fill: true,
          label: 'KING',
        },
        { square: 'a6', color: 'rgba(17, 198, 209, 0.35)', fill: true },
        { square: 'a7', color: 'rgba(17, 198, 209, 0.35)', fill: true },
        {
          square: 'a8',
          color: 'rgba(242, 53, 141, 0.45)',
          fill: true,
          label: 'ROOK',
        },
      ],
      moveHighlights: {
        0: {
          arrows: [{ from: 'a1', to: 'a8', color: 'rgba(17, 198, 209, 0.85)' }],
          squares: [
            {
              square: 'a5',
              color: 'rgba(242, 53, 141, 0.45)',
              fill: true,
              label: 'CHECK',
            },
            {
              square: 'a8',
              color: 'rgba(242, 53, 141, 0.45)',
              fill: true,
              label: 'BEHIND',
            },
          ],
        },
      },
      moveBackdrops: {
        0: [
          {
            square: 'a1',
            color: 'rgba(17, 198, 209, 0.35)',
            fill: true,
            label: 'SKEWER',
          },
          ...['a2', 'a3', 'a4', 'a5', 'a6', 'a7'].map((square) => ({
            square,
            color: 'rgba(17, 198, 209, 0.35)',
            fill: true,
          })),
          {
            square: 'a8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'TAKE IT',
          },
        ],
        2: [
          {
            square: 'a8',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'WON',
          },
        ],
      },
      moveExplanations: {
        0: '**Check.** The king has to leave the a-file. Now look: **his rook was hiding behind him**, and nothing defends it.',
      },
      moveGuides: {
        2: {
          hintText: 'The king stepped aside. **Take the rook behind him.**',
        },
      },
      doneText:
        "Check first, rook second. **That's a skewer**: the big piece in front has to move, the piece behind it falls.",
      hintText:
        "Hold on. Line your rook up with **his king on the a-file**. Check him, and see what's behind.",
      hintTextAlways: true,
    },
    {
      id: 'p2-rook-king-queen',
      kind: 'puzzle',
      fen: 'q3k3/8/8/8/8/8/8/4K2R w - - 0 1',
      orientation: 'w',
      solution: ['h1h8', 'e8d7', 'h8a8'],
      prompt: 'Rook skewers king and queen',
      introText: "Check again. Look **what's behind the king** this time.",
      doneText:
        "Check. His king moved off the rank, and **his queen, his QUEEN**, was sitting right behind it. Now she's yours. **That's about as good as a skewer gets.**",
      hintText:
        "Hold on. Same idea as Puzzle 1. Look carefully at **what's lined up behind his king** this time before you decide where to check from.",
      hintTextAlways: true,
      moveGuides: {
        2: { hintText: 'The king moved. **Take the queen behind him.**' },
      },
    },
    {
      id: 'p3-bishop-queen-rook',
      kind: 'puzzle',
      fen: 'r6k/5pp1/6bp/8/4q3/6P1/1Q3P1P/2R2BK1 w - - 0 1',
      orientation: 'w',
      solution: ['f1g2', 'e4e8', 'g2a8'],
      prompt: 'Bishop skewers queen and rook',
      introText:
        "Skewers don't only happen in straight lines. Find this one **on the diagonal**.",
      doneText:
        'Same principle, **different geometry**. His queen was attacked on the diagonal and had to move. **His rook on a8** was right behind her. Rook for bishop: **you win the exchange**.',
      hintText:
        "Hold on. This one's **on a diagonal**, not a file or rank. A bishop skewer works exactly the same way, just along the bishop's own lines. Find the square that **lines up his queen and his rook**.",
      hintTextAlways: true,
      moveGuides: {
        2: { hintText: 'The queen ran to defend. **Take the rook anyway.**' },
      },
    },
    {
      id: 'p4-bishop-queen-rook-2',
      kind: 'puzzle',
      fen: 'rnbr2k1/ppp2pbp/5qp1/3p4/2PPp3/1P4PN/P3PPBP/R1BQ1RK1 w - - 0 1',
      orientation: 'w',
      solution: ['c1g5', 'f6d6', 'g5d8'],
      prompt: 'Bishop skewer, once again',
      introText:
        'It looks complicated. **The bishop can land an awesome skewer** on the queen and rook. Try to find it!',
      doneText:
        'Bravo! The bishop **attacked the queen** with **the rook right behind her**. The queen ran. **The rook is yours.**',
      hintText:
        "Wait. Look at the whole board and **the c1 bishop's diagonal**. Can it attack something valuable?",
      hintTextAlways: true,
      moveGuides: {
        2: {
          hintText: 'The queen stepped away. **Take the rook behind her.**',
        },
      },
    },
    {
      id: 'p5-queen-king-rook',
      kind: 'puzzle',
      fen: '3k2r1/5p1p/6p1/1r6/8/P7/1P6/1K5Q w - - 0 1',
      orientation: 'w',
      solution: ['h1a8', 'd8e7', 'a8g8'],
      prompt: 'Queen skewer',
      introText: 'The queen can also be **powerful in a skewer**!',
      doneText:
        "That's it! The queen made **a long journey**: check on the back rank, the king steps aside, **the g8 rook falls**.",
      hintText:
        "Not quite. I know it's a long way. Try to spot **the queen's longest diagonal**.",
      hintTextAlways: true,
      moveGuides: {
        2: { hintText: 'The king moved. **Take the rook behind him.**' },
      },
    },
    // Be7 napada damu f6, iza nje lovac h4. Qe6 (fiksno) Bxh4 (SF +7.0; Qxe7 je duza odbrana).
    {
      id: 'p6-harder-be7',
      kind: 'puzzle',
      fen: '1r4k1/2p2p2/2p2qn1/2B1pN2/PP2P1Qb/2P5/5PK1/3R4 w - - 0 1',
      orientation: 'w',
      solution: ['c5e7', 'f6e6', 'e7h4'],
      prompt: 'Harder one: find the skewer',
      preStepIntro: {
        title: 'Let me see you',
        text: '**Two harder ones.** Busy boards, same idea: hit the big piece, **take what stands behind it**.',
        buttonText: "Let's go!",
      },
      introText: '**Find the skewer.** Then collect.',
      doneText:
        'The queen ran. **The bishop behind her fell.** Same line, two targets.',
      hintText:
        'Hold on. Look at the **diagonal through f6**. What sits behind the queen?',
      hintTextAlways: true,
      moveGuides: {
        2: {
          hintText: 'The queen stepped away. **Take what was behind her.**',
        },
      },
    },
    // Rf4+ (kralj na e4, skakac b4 iza njega). Kxd5 (fiksno) Rxb4 (SF +4.9).
    {
      id: 'p7-harder-rf4',
      kind: 'puzzle',
      fen: '8/5R1p/3p2p1/r2P4/1n2k3/6P1/5P1P/5BK1 w - - 0 1',
      orientation: 'w',
      solution: ['f7f4', 'e4d5', 'f4b4'],
      prompt: 'Harder one: find the skewer',
      introText: 'Last one. **Check first.** Then see what was hiding.',
      doneText:
        "Check on the 4th rank, the king steps aside, **the knight is yours**. That's a skewer with check.",
      hintText:
        'Hold on. Which rook check puts the king **in front of another piece**?',
      hintTextAlways: true,
      moveGuides: {
        2: { hintText: 'The king moved. **Take the knight behind it.**' },
      },
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Provereno u chess.js: svako resenje je jedini mat (u 1, odnosno u 2), crni odgovor u P3/P4 jedini legalan.
const L2_DAY_13_SMOTHERED_MATE: Lesson = {
  id: 'l2-d12-smothered-mate',
  level: 2,
  day: 13,
  title: 'Smothered Mate',
  endScreenTitle: 'You smothered him.',
  endScreenText:
    "Two mates you just had to spot, **five you had to build yourself**. Same knight, same idea: **box the king in with its own pieces**, then strike from the one square it can't touch.",
  flatProgressSegments: true,
  piece: {
    name: 'smothered mate',
    glyph: '♘',
    movement: 'static',
    bannerText: 'Smothered Mate',
  },
  intro: {
    title: 'Smothered mate',
    text: "The king is **trapped by its own pieces**: no square to run to. A knight delivers the final blow from a square the king can't touch. Watch **how the pattern gets set up**, not just how it ends.",
  },
  introSteps: [
    {
      text: "The king is **trapped by its own pieces**: no square to run to. A knight delivers the final blow from a square the king can't touch. Watch **how the pattern gets set up**, not just how it ends.",
      buttonText: 'Find the Mate!',
    },
  ],
  steps: [
    {
      id: 'p1-smothered-h8',
      kind: 'puzzle',
      fen: '6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['h6f7'],
      prompt: 'Smothered mate in one',
      introText:
        'His king is **boxed in by his own pieces**. Find the knight move that mates.',
      doneText: 'Rook and pawns box him in. **Knight closes it.** Mate.',
      hintText:
        "Not that one. **Only a knight check** works here: he can't block it and has nowhere to run.",
      hintTextAlways: true,
      extraHintText:
        'Rook, both pawns, **no escape square left**. Your knight just needs the right square.',
    },
    {
      id: 'p2-smothered-a8',
      kind: 'puzzle',
      fen: 'kn6/pp6/N7/8/8/8/8/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['a6c7'],
      prompt: 'Smothered mate in one',
      introText: 'Other corner. **Same trap.** Find the mate.',
      doneText: '**No square in the corner.** Mate.',
      hintText:
        "Not that one. Look for **the knight check** from a square he can't take.",
      hintTextAlways: true,
      extraHintText:
        'Same trap, other corner. **His knight and pawns** already did the work.',
    },
    {
      id: 'p3-philidors-legacy',
      kind: 'puzzle',
      fen: '5r1k/6pp/7N/8/8/1Q6/8/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['b3g8', 'f8g8', 'h6f7'],
      prompt: "Philidor's Legacy",
      introText:
        "**Philidor's Legacy.** His king isn't smothered yet. **Make it happen**, then mate.",
      moveExplanations: {
        0: '**His own rook just sealed the exit.**',
      },
      moveGuides: {
        0: {
          hintText:
            "The queen walks into the rook's capture **on purpose**. Look for a check the king can't take because **your knight's watching that square**.",
          wrongText:
            "Not yet. A quiet move gives him time. **Start with a check** he can't answer by taking with the king.",
        },
        2: {
          hintText:
            'The rook you forced there is **now in the way**. Same knight move as before.',
          wrongText:
            'Not that one. **His rook now blocks g8.** Finish it with the knight.',
        },
      },
      doneText: "The queen sac wasn't a blunder. **It was the setup.** Mate.",
      hintText: '',
      hintTextAlways: true,
    },
    {
      id: 'p4-philidors-legacy-mirrored',
      kind: 'puzzle',
      fen: 'k1r5/pp6/N7/8/8/6Q1/8/1K6 w - - 0 1',
      orientation: 'w',
      solution: ['g3b8', 'c8b8', 'a6c7'],
      prompt: "Philidor's Legacy, mirrored",
      introText:
        'Same combination, **other side of the board**. Build the smother, then mate.',
      moveExplanations: {
        0: 'Same trick, same result: **his rook boxed him in.**',
      },
      moveGuides: {
        0: {
          hintText:
            'Same idea as last time, other side of the board. **Which check can the king not take?**',
          wrongText:
            "Not yet. **Start with a check** he can't answer by taking with the king.",
        },
        2: {
          hintText:
            'The knight that **guarded the queen** now delivers the mate.',
          wrongText:
            'Not that one. **His rook now blocks b8.** Finish it with the knight.',
        },
      },
      doneText:
        "Twice in a row. **That's the pattern, not a coincidence.** Mate.",
      hintText: '',
      hintTextAlways: true,
    },
    // Part 2 - provereno u chess.js: jedini mat u 2, odgovor protivnika jedini legalan potez.
    {
      id: 'p5-queen-sac-h7',
      kind: 'puzzle',
      fen: '6rk/1pp3pp/p5q1/6N1/7Q/P6P/1PP2PP1/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['h4h7', 'g6h7', 'g5f7'],
      prompt: 'Smothered mate in two',
      preStepIntro: {
        title: 'Part 2: Real games',
        text: 'Now for **positions from real games**. Find the mate. **Play like a real chess player.**',
        buttonText: "Let's go",
      },
      introText:
        "White to move. His king's **almost smothered already**. Find the sacrifice that finishes the job.",
      moveExplanations: {
        0: '**His queen took the bait** and now blocks h7. His own pieces fill every square around him.',
      },
      moveGuides: {
        0: {
          hintText:
            "Your knight on g5 **guards h7**. A check there can't be answered by the king.",
          wrongText:
            "Not yet. **Start with a check.** Look at h7: who's guarding it?",
        },
        2: {
          hintText: 'Same target square as **the very first example**.',
          wrongText:
            'Not that one. **Every square around his king is full.** One knight check finishes it.',
        },
      },
      doneText: 'Queen sac, queen recapture, **smothered**. Mate.',
      hintText: '',
      hintTextAlways: true,
    },
    {
      id: 'p6-black-queen-sac-g1',
      kind: 'puzzle',
      fen: '3r1rk1/ppp2pp1/1q6/7p/Q7/2N2P1n/PPP3PP/R3R2K b - - 0 1',
      orientation: 'b',
      solution: ['b6g1', 'e1g1', 'h3f2'],
      prompt: 'Smothered mate in two, as Black',
      introText:
        "This time **you're Black**. White's king is tucked in the corner behind his own pawns. Find the mate.",
      moveExplanations: {
        0: '**His rook had to take.** Now it blocks g1.',
      },
      moveGuides: {
        0: {
          hintText:
            'Your knight on h3 covers a key square next to his king. **Check him there with the queen.**',
          wrongText:
            "Not yet. **Start with a check** his king can't answer by taking.",
        },
        2: {
          hintText: 'Rook, pawns, no exits left. **One knight check.**',
          wrongText:
            'Not that one. **Every square around his king is full.** Check with the knight.',
        },
      },
      doneText: "Philidor's Legacy, **from Black's side**. Mate.",
      hintText: '',
      hintTextAlways: true,
    },
    {
      id: 'p7-rook-sac-h2',
      kind: 'puzzle',
      fen: '1b5k/1p5p/2p4r/3p4/3Pn3/2P1B3/1P4PP/5NRK b - - 0 1',
      orientation: 'b',
      solution: ['h6h2', 'f1h2', 'e4g3'],
      prompt: 'Smothered mate with a rook sac',
      introText:
        'Black to move. No queen this time. **A rook does the sacrificing.**',
      moveExplanations: {
        0: "**His knight had to take.** Now it's plugging h2, his king's last exit.",
      },
      moveGuides: {
        0: {
          hintText:
            "Your bishop on b8 **covers h2** from across the board. Check there, and the king can't take.",
          wrongText:
            'Not yet. Look at h2. **Your bishop on b8 is watching it.**',
        },
        2: {
          hintText:
            'Rook on g1, pawn on g2, knight on h2. **Find the knight check.**',
          wrongText:
            "Not that one. **Find the knight check** he can't capture.",
        },
      },
      // Nf2+ je sah, ali ga Be3 uzima.
      otherTypeMoves: {
        2: [
          {
            uci: 'e4f2',
            message:
              "That's check, and his bishop on e3 takes it. **Find the knight check he can't capture.**",
          },
        ],
      },
      doneText:
        '**A rook sac and a long bishop** set it up. Knight finishes. Mate.',
      hintText: '',
      hintTextAlways: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Decoy oznake: zelena strelica = tvoj plan, roza = crni kralj juri mamca; mamac plavo, plen roza.
const L2_PLAN = 'rgba(7, 218, 99, 0.9)';
const L2_CHASE = '#f2358d';
const L2_PRIZE = 'rgba(242, 53, 141, 0.45)';
function l2DecoyPlan(
  decoy: string[],
  prize: string[],
  plan: [string, string][],
  chase: [string, string][] = []
) {
  return {
    arrows: [
      ...plan.map(([from, to]) => ({ from, to, color: L2_PLAN })),
      ...chase.map(([from, to]) => ({ from, to, color: L2_CHASE })),
    ],
    squares: [
      ...decoy.map((square) => ({
        square,
        color: L2_LINE,
        fill: true,
        label: 'DECOY',
      })),
      ...prize.map((square) => ({
        square,
        color: L2_PRIZE,
        fill: true,
        label: 'PRIZE',
      })),
    ],
  };
}
type L2DecoyHighlight = ReturnType<typeof l2DecoyPlan>;

// Zavrsna animacija primera: linija do dame (Stockfish), na kraju konfete.
function l2DecoyFinish(
  moves: string,
  pawnFrom: string,
  promo: string,
  endText: string
): NonNullable<LessonStep['quizDemoLine']> {
  const path = {
    arrows: [{ from: pawnFrom, to: promo, color: L2_PLAN }],
    squares: [{ square: promo, color: 'rgba(7, 218, 99, 0.55)', fill: true }],
  };
  const ucis = moves.split(' ');
  return ucis.map((uci, i) =>
    i === 0
      ? {
          uci,
          text: "Let's play it out **all the way to the queen**.",
          highlight: path,
          focus: true,
        }
      : i === ucis.length - 1
      ? { uci, text: endText, highlight: path, celebrate: true }
      : { uci }
  );
}

// Jedan skriptovan potez kao kviz sa jednim dugmetom: korisnik klikne ili odigra potez, komentar, pa odgovor i novi plan.
function l2DecoyMove(
  id: string,
  fen: string,
  label: string,
  uci: string,
  reply: string,
  introText: string,
  text: string,
  plan: L2DecoyHighlight,
  after: L2DecoyHighlight,
  finish: NonNullable<LessonStep['quizDemoLine']> = []
): LessonStep {
  return {
    id,
    kind: 'quiz',
    fen,
    orientation: 'w',
    solution: ['quiz'],
    prompt: 'Your move',
    introText,
    quizOptions: [label],
    quizCorrectIndex: 0,
    quizMoveOptions: [[uci]],
    quizMoveWrongX: true,
    quizClearArrowsOnMove: true,
    quizAutoPlayMove: uci,
    quizBoardHighlight: plan,
    quizBoardHighlightUpfront: true,
    // Redosled: komentar o potezu, pa odgovor crnog, pa sledeci predlog.
    quizExplanation: text,
    quizDemoLine: [{ uci: reply, highlight: after }, ...finish],
    doneText: '',
    hintText: '',
    noAutoAdvance: true,
    excludeFromProgress: true,
    // Isti primer, ista partija: bez ponovnog ucitavanja table izmedju poteza.
    continuesGame: true,
    // Bez Next unutar primera: potez, komentar, pa odmah sledeci predlog.
    advanceAfterDemo: finish.length === 0,
  };
}

// Procene i svaki beli potez u linijama provereni Stockfish-om (d24, Primer 5 d32: +13); FEN-ovi iz chess.js.
// Deo na tabli svakog primera = jedan segment trake (prvi potez broji, ostali se kace na njega).
function l2GroupDecoyMoves(steps: LessonStep[]): LessonStep[] {
  return steps.map((st, i) => {
    if (!st.advanceAfterDemo && !(st.continuesGame && st.quizMoveOptions))
      return st;
    const prev = steps[i - 1];
    const isMove = (x?: LessonStep) =>
      !!x && !!x.continuesGame && !!x.quizMoveOptions;
    return isMove(prev)
      ? { ...st, excludeFromProgress: true, progressAttachToPrevious: true }
      : { ...st, excludeFromProgress: false };
  });
}

const L2_DAY_15_DECOY: Lesson = {
  id: 'l2-d13-decoy',
  level: 2,
  day: 15,
  title: 'Decoy: The Outside Passed Pawn',
  endScreenTitle: "You don't need a bigger army.",
  endScreenText:
    'Five positions, same idea every time: **a pawn far from home is a job for the enemy king**, not yours. Send it, and **go get what it leaves behind**.',
  flatProgressSegments: true,
  piece: {
    name: 'decoy',
    glyph: '♙',
    movement: 'static',
    bannerText: 'Decoy!',
  },
  intro: {
    title: 'Decoy!',
    text: "A pawn far from the action, with nothing left to stop it, is **worth more than it looks**. It doesn't win by promoting. **It wins by pulling the enemy king away** from everything else. Watch what happens while he's gone.",
  },
  introSteps: [
    {
      text: "A pawn far from the action, with nothing left to stop it, is **worth more than it looks**. It doesn't win by promoting. **It wins by pulling the enemy king away** from everything else. Watch what happens while he's gone.",
      buttonText: 'Start',
    },
  ],
  steps: l2GroupDecoyMoves([
    // ---------- Primer 1 - Win ----------
    {
      id: 'e1-classify',
      kind: 'quiz',
      fen: '8/8/4k3/P5p1/6P1/4K3/8/8 b - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Win or draw?',
      introText: 'Black to move. What do you think? **Win or draw?**',
      quizOptions: ['Win', 'Draw'],
      quizCorrectIndex: 0,
      extraHintText:
        'Look at **the a-pawn**. Nobody can stop it except the black king.',
      quizBoardHighlight: l2DecoyPlan(
        ['a5'],
        ['g5'],
        [['e3', 'g5']],
        [['e6', 'a6']]
      ),
      quizExplanation:
        "True. The black king can catch it. Here we're learning what **a decoy** really means: even after he catches it, **we still have a prize on the other side** that secures the win!",
      quizExplanationWrong:
        "Even if he catches the pawn, it's not a draw. **That's the magic of a decoy!** It acts as bait, sacrificed for a much bigger win!",
      doneText: '',
      hintText: '',
      noAutoAdvance: true,
    },
    {
      ...l2DecoyMove(
        'e1-a6',
        '8/8/4k3/P5p1/6P1/4K3/8/8 b - - 0 1',
        '2.a6',
        'a5a6',
        'd6c6',
        '1...Kd6. **The king has to chase the pawn**, or it will promote to a queen. Your move.',
        '**Decoy!** It lures the king in and acts like a magnet, giving your king **a clear and easy path**.',
        l2DecoyPlan(['a5'], ['g5'], [['e3', 'g5']], [['d6', 'a6']]),
        l2DecoyPlan(['a6'], ['g5'], [['e3', 'g5']], [['c6', 'a6']])
      ),
      playMoveOnLoad: 'e6d6',
    },
    l2DecoyMove(
      'e1-ke4',
      '8/8/P1k5/6p1/6P1/4K3/8/8 w - - 1 3',
      '3.Ke4',
      'e3e4',
      'c6b6',
      'His king is busy on the queenside. **Yours heads the other way.**',
      'Every step he takes toward the a-pawn is **a step away from g5**.',
      l2DecoyPlan(['a6'], ['g5'], [['e3', 'g5']], [['c6', 'a6']]),
      l2DecoyPlan(['a6'], ['g5'], [['e4', 'f5']], [['b6', 'a6']])
    ),
    l2DecoyMove(
      'e1-kf5',
      '8/8/Pk6/6p1/4K1P1/8/8/8 w - - 3 4',
      '4.Kf5',
      'e4f5',
      'b6a6',
      'Go get the prize.',
      "The decoy pawn **sacrificed itself** for the greater good! Now the pawn on the kingside falls, and with the king's support, **it's smooth sailing toward promotion**.",
      l2DecoyPlan(['a6'], ['g5'], [['e4', 'f5']], [['b6', 'a6']]),
      l2DecoyPlan(
        [],
        ['g5'],
        [
          ['f5', 'g5'],
          ['g4', 'g8'],
        ]
      ),
      l2DecoyFinish(
        'f5g5 a6b5 g5f6 b5c5 g4g5 c5d6 g5g6 d6c5 g6g7 c5d4 g7g8q',
        'g4',
        'g8',
        '**Queen.** The decoy pawn did its job.'
      )
    ),
    // ---------- Primer 2 - Draw ----------
    {
      id: 'e2-classify',
      kind: 'quiz',
      fen: '8/8/4k3/6p1/6P1/4K3/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Win or draw?',
      introText:
        'Do you see **a decoy pawn** anywhere now? It looks like everything on the kingside is completely locked up. What do you think about this position?',
      quizOptions: ['Win', 'Draw'],
      quizCorrectIndex: 1,
      extraHintText:
        'Look for a pawn **far from everything else**. Is there one?',
      // Primer 2 (remi): nema plena, samo blokirani pesaci bez natpisa.
      quizBoardHighlight: {
        squares: ['g4', 'g5'].map((square) => ({
          square,
          color: L2_PRIZE,
          fill: true,
        })),
      },
      quizExplanation:
        "That's right! You can try various tricks. Even if you lose the pawn, **you'll hold the draw using the opposition**.",
      quizExplanationWrong:
        "No, nobody can break through here, and **we don't have a decoy pawn** to drag the king to the other side so we can capture this pawn.",
      doneText: '',
      hintText: '',
      noAutoAdvance: true,
    },
    // ---------- Primer 3 - Win ----------
    {
      id: 'e3-classify',
      kind: 'quiz',
      fen: '8/8/4k3/2p5/2P4P/5K2/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Who wins?',
      introText: 'Who do you think wins? **White, or is it a draw?**',
      quizOptions: ['Draw', 'White wins'],
      quizCorrectIndex: 1,
      extraHintText: 'Which pawn is **far from everything else**?',
      quizBoardHighlight: l2DecoyPlan(
        ['h4'],
        ['c5'],
        [['f3', 'c5']],
        [['e6', 'h5']]
      ),
      quizExplanation:
        "Yes, **there's a decoy**, and White will win the game! Just like we saw earlier.",
      quizExplanationWrong:
        "Nope, this is a winning position! It's won by **luring the Black king toward the decoy pawn**, allowing us to pick up the prize on the other side.",
      doneText: '',
      hintText: '',
      noAutoAdvance: true,
    },
    l2DecoyMove(
      'e3-ke4',
      '8/8/4k3/2p5/2P4P/5K2/8/8 w - - 0 1',
      '1.Ke4',
      'f3e4',
      'e6f6',
      "Let's prove it.",
      "**Opposition** and control of key central squares! Black's king must keep an eye on the h-pawn, otherwise it will promote to a queen.",
      l2DecoyPlan(['h4'], ['c5'], [['f3', 'c5']], [['e6', 'h5']]),
      l2DecoyPlan(['h4'], ['c5'], [['e4', 'd5']], [['f6', 'h5']])
    ),
    l2DecoyMove(
      'e3-kd5',
      '8/8/5k2/2p5/2P1K2P/8/8/8 w - - 2 2',
      '2.Kd5',
      'e4d5',
      'f6g6',
      'Head for the prize.',
      'White gets closer to the prize while **Black stays stretched thin**.',
      l2DecoyPlan(['h4'], ['c5'], [['e4', 'd5']], [['f6', 'h5']]),
      l2DecoyPlan(['h4'], ['c5'], [['d5', 'c5']], [['g6', 'h5']])
    ),
    l2DecoyMove(
      'e3-kxc5',
      '8/8/6k1/2pK4/2P4P/8/8/8 w - - 4 3',
      '3.Kxc5',
      'd5c5',
      'g6h5',
      'Take it.',
      "...and from here, **it's a smooth path to promoting a queen**!",
      l2DecoyPlan(['h4'], ['c5'], [['d5', 'c5']], [['g6', 'h5']]),
      l2DecoyPlan(['h4'], [], [['c4', 'c8']], [['h5', 'h4']]),
      l2DecoyFinish(
        'c5d6 h5h4 c4c5 h4g5 c5c6 g5f6 c6c7 f6f7 c7c8q',
        'c4',
        'c8',
        '**Queen.** He ate the bait. You got the queen.'
      )
    ),
    // ---------- Primer 4 - Win ----------
    {
      id: 'e4-classify',
      kind: 'quiz',
      fen: '8/8/4k3/3p2p1/3P2P1/P3K3/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Win or draw?',
      introText: 'What kind of position is this?',
      quizOptions: ['White wins', 'Draw'],
      quizCorrectIndex: 0,
      extraHintText: '**The a-pawn** has no black pawn anywhere near it.',
      quizBoardHighlight: l2DecoyPlan(['a3'], ['d5', 'g5'], [['a3', 'a8']]),
      quizExplanation:
        "That's right! You've already mastered the decoy: **you spot the bait and know you're winning**. Bravo!",
      quizExplanationWrong:
        "You have a decoy. **Use it to win the game**, just like in the previous examples. It's the exact same principle!",
      doneText: '',
      hintText: '',
      noAutoAdvance: true,
    },
    l2DecoyMove(
      'e4-kd3',
      '8/8/4k3/3p2p1/3P2P1/P3K3/8/8 w - - 0 1',
      '1.Kd3!',
      'e3d3',
      'e6d6',
      "Let's prove it. King first.",
      "Don't forget: it's crucial to **put your king on the best possible square first**! You can always push the decoy pawn later.",
      l2DecoyPlan(['a3'], ['d5'], [['e3', 'b4']]),
      l2DecoyPlan(['a3'], ['d5'], [['d3', 'b4']])
    ),
    l2DecoyMove(
      'e4-kc3',
      '8/8/3k4/3p2p1/3P2P1/P2K4/8/8 w - - 2 2',
      '2.Kc3',
      'd3c3',
      'd6c6',
      'Keep walking.',
      'Your king **stays one step ahead** of his.',
      l2DecoyPlan(['a3'], ['d5'], [['d3', 'b4']]),
      l2DecoyPlan(['a3'], ['d5'], [['c3', 'b4']])
    ),
    l2DecoyMove(
      'e4-kb4',
      '8/8/2k5/3p2p1/3P2P1/P1K5/8/8 w - - 4 3',
      '3.Kb4!',
      'c3b4',
      'c6b6',
      'One more king move.',
      "Now that the king is on the ideal square, **it's time to think about the decoy!**",
      l2DecoyPlan(['a3'], ['d5'], [['c3', 'b4']]),
      l2DecoyPlan(['a3'], ['d5'], [['a3', 'a5']])
    ),
    l2DecoyMove(
      'e4-a4',
      '8/8/1k6/3p2p1/1K1P2P1/P7/8/8 w - - 6 4',
      '4.a4',
      'a3a4',
      'b6c6',
      'Now the pawn.',
      'The decoy **starts its march**.',
      l2DecoyPlan(['a3'], ['d5'], [['a3', 'a5']]),
      l2DecoyPlan(['a4'], ['d5'], [['a4', 'a5']])
    ),
    l2DecoyMove(
      'e4-a5',
      '8/8/2k5/3p2p1/PK1P2P1/8/8/8 w - - 1 5',
      '5.a5',
      'a4a5',
      'c6b7',
      'Keep pushing.',
      '**And here it is: the decoy in action!**',
      l2DecoyPlan(['a4'], ['d5'], [['a4', 'a5']]),
      l2DecoyPlan(['a5'], ['d5'], [['b4', 'c5']], [['b7', 'a6']])
    ),
    l2DecoyMove(
      'e4-kc5',
      '8/1k6/8/P2p2p1/1K1P2P1/8/8/8 w - - 1 6',
      '6.Kc5!!',
      'b4c5',
      'b7a6',
      'His king went after the pawn. **Your king goes after everything else.**',
      'Thanks to the decoy pawn, **we gained crucial space**. Now we capture the key pawns, promote to a queen, and secure the victory!',
      l2DecoyPlan(['a5'], ['d5'], [['b4', 'c5']], [['b7', 'a6']]),
      l2DecoyPlan(['a5'], ['d5', 'g5'], [['c5', 'd5']], [['a6', 'a5']]),
      l2DecoyFinish(
        'c5d5 a6a5 d5c6 a5b4 d4d5 b4c3 d5d6 c3d4 d6d7 d4e3 d7d8q',
        'd4',
        'd8',
        '**Queen.** One pawn sacrificed, one queen made.'
      )
    ),
    // ---------- Primer 5 - Win, samo procena ----------
    {
      id: 'e5-classify',
      kind: 'quiz',
      fen: '8/5ppp/4k3/8/P3K3/5PPP/8/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'White to play',
      introText:
        "One final example. You've got the hang of this. White to play: **draw, or White wins?**",
      quizOptions: ['Draw', 'White wins'],
      quizCorrectIndex: 1,
      extraHintText:
        'Four pawns against three. **Which pawn has no opponent on its side of the board?**',
      quizBoardHighlight: l2DecoyPlan(
        ['a4'],
        ['f7', 'g7', 'h7'],
        [
          ['a4', 'a8'],
          ['e4', 'f5'],
        ],
        [['e6', 'b6']]
      ),
      quizExplanation:
        "That's right! White wins, and **it's all thanks to the decoy pawn**. The Black king is forced to chase it, leaving **all the kingside pawns wide open** for taking!",
      quizExplanationWrong:
        'Remember, the decoy is the one that gets sacrificed to decide the game, leaving **your king completely free** to sweep up all the pawns on the kingside!',
      doneText: '',
      hintText: '',
      noAutoAdvance: true,
    },
  ]),
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Hangs/Safe strelice: bela = figura koja je otisla, roza = napadac.
const L2_MOVED_AWAY = 'rgba(255, 255, 255, 0.6)';
const L2_ATTACKER = 'rgba(242, 53, 141, 0.85)';

// Hangs/Safe pitanje: potez kandidat se odigra na tabli, pa korisnik bira.
function l2Candidate(
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  uci: string,
  san: string,
  options: string[],
  correctIndex: number,
  extraHintText: string,
  quizExplanation: string,
  quizExplanationWrong: string
): LessonStep {
  return {
    id,
    kind: 'quiz',
    fen,
    orientation,
    solution: ['quiz'],
    prompt: `Candidate move: ${san}`,
    introText: `**${san}.** Before you play it: **does it hang anything?**`,
    playMoveOnLoad: uci,
    quizOptions: options,
    quizCorrectIndex: correctIndex,
    extraHintText,
    quizExplanation,
    quizExplanationWrong,
    doneText: '',
    hintText: '',
  };
}

// "Oznaci figuru koja visi" - standardni markSquares, tabla posle poteza kandidata.
function l2Locate(
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  square: string,
  extraHintText: string,
  doneText: string,
  retryPromptText: string,
  arrows: { from: string; to: string; color: string }[]
): LessonStep {
  return {
    id,
    kind: 'markSquares',
    fen,
    orientation,
    solution: [square],
    prompt: 'Find what hangs',
    introText:
      "**Mark the piece** that's left hanging. **Right-click** it on desktop or tap it on mobile.",
    extraHintText,
    doneText,
    retryPromptText,
    hintText: '',
    quizBoardHighlight: {
      arrows,
      squares: [{ square, color: L2_PRIZE, fill: true }],
    },
    excludeFromProgress: true,
  };
}

// Provereno u chess.js: kandidat ostavlja metu bez branioca (E1/E2/E5), Rd1# (E4), E3 jedan napadac/jedan branilac.
const L2_DAY_16_HANGS: Lesson = {
  id: 'l2-d14-hangs',
  level: 2,
  day: 16,
  title: 'Hangs or Safe?',
  endScreenTitle: 'The habit is the win.',
  endScreenText:
    'Five moves, one question every time: **what does this actually leave behind?** Ask it before you play, not after.',
  flatProgressSegments: true,
  piece: {
    name: 'hang check',
    glyph: '♞',
    movement: 'static',
    bannerText: 'Hangs / Safe',
  },
  intro: {
    title: "Does this move hang anything? Let's play Hangs / Safe!",
    text: "Before you play a move, ask one question: **what am I attacking, and what am I leaving behind?** Five positions, five candidate moves. Some are fine, some aren't. **Find out which is which** before your opponent does.",
  },
  introSteps: [
    {
      text: "Before you play a move, ask one question: **what am I attacking, and what am I leaving behind?** Five positions, five candidate moves. Some are fine, some aren't. **Find out which is which** before your opponent does.",
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 1 - Hangs, pesak ----------
    l2Candidate(
      'e1-classify',
      'r5k1/p5pp/1p3n2/8/4P3/2N4P/PP4P1/5RK1 w - - 0 1',
      'w',
      'c3d5',
      'Nd5',
      ['Hangs', 'Safe'],
      0,
      'What was the knight on c3 **doing before it moved**?',
      'Right. **Hangs.** The knight on c3 was **the only thing defending e4**. Now Black just takes it: Nxe4.',
      "It's not safe. That knight was **the only defender of the pawn on e4**. Try to spot it on the board and **mark the undefended piece**. Everything gets much clearer once you see it."
    ),
    l2Locate(
      'e1-locate',
      'r5k1/p5pp/1p3n2/3N4/4P3/7P/PP4P1/5RK1 b - - 1 1',
      'w',
      'e4',
      'Which of your pieces did the knight **stop protecting**?',
      "That's it. **One pawn, gone for nothing.**",
      "When we move the knight, **the pawn is left undefended**. That's the whole philosophy!",
      [
        { from: 'c3', to: 'd5', color: L2_MOVED_AWAY },
        { from: 'f6', to: 'e4', color: L2_ATTACKER },
      ]
    ),
    // ---------- Primer 2 - Hangs, lovac ----------
    l2Candidate(
      'e2-classify',
      '1n2k1b1/pp6/8/8/2B5/8/PP1N4/4K3 w - - 0 1',
      'w',
      'd2e4',
      'Ne4',
      ['Safe', 'Hangs'],
      1,
      'The knight on d2 was covering **one square that matters a lot** right now. Which one?',
      "Right. **Hangs.** That knight was **the only defender of your bishop on c4**. Bxc4 next and it's just gone.",
      'Nope! Try to locate the hanging piece and mark it. P.S. **The knight is the only defender of your bishop!**'
    ),
    l2Locate(
      'e2-locate',
      '1n2k1b1/pp6/8/8/2B1N3/8/PP6/4K3 b - - 1 1',
      'w',
      'c4',
      'Which piece **lost its only defender**?',
      "**A whole bishop**, for a knight hop that didn't even threaten anything.",
      "Moving the knight leaves **the bishop totally undefended**. That's the whole story!",
      [
        { from: 'd2', to: 'e4', color: L2_MOVED_AWAY },
        { from: 'g8', to: 'c4', color: L2_ATTACKER },
      ]
    ),
    // ---------- Primer 3 - Safe ----------
    {
      ...l2Candidate(
        'e3-classify',
        '4k3/8/1n6/8/8/1P6/8/4KB2 w - - 0 1',
        'w',
        'f1c4',
        'Bc4',
        ['Safe', 'Hangs'],
        0,
        '**Count.** How many black pieces attack c4? How many white pieces defend it?',
        "Right. **Safe.** One attacker (the knight), one defender (your b3 pawn). If he takes, you recapture and **it's an even trade**. That's not a blunder, that's just chess.",
        "No, the piece isn't hanging. **Look at what's defending it!** It's right next to it, so it's practically a trade."
      ),
      quizBoardHighlight: {
        squares: [{ square: 'b3', color: L2_LINE, fill: true }],
      },
    },
    {
      id: 'e3-recapture',
      kind: 'puzzle',
      fen: '4k3/8/1n6/8/2B5/1P6/8/4K3 b - - 1 1',
      orientation: 'w',
      solution: ['b6c4', 'b3c4'],
      prompt: 'Your move!',
      introText: 'He takes on c4. **Take back.**',
      doneText: '**Bravo!** Even trade, nothing hangs.',
      hintText: 'Not that one. **Recapture on c4.** That keeps the trade even.',
      hintTextAlways: true,
      excludeFromProgress: true,
    },
    // ---------- Primer 4 - Hangs, mat ----------
    l2Candidate(
      'e4-classify',
      '3r2k1/5ppp/1b6/8/8/3Q4/5PPP/6K1 w - - 0 1',
      'w',
      'd3h3',
      'Qh3',
      ['Safe', 'Hangs'],
      1,
      "Your queen was **the only thing covering the back rank**. What's sitting on the d-file, aimed right at your king?",
      "Right. **Hangs**, and it's the worst kind: **Rd1 is mate.** Your own pawns on f2, g2 and h2 box your king in, and nothing's left to block or capture on the back rank.",
      "Oh, not safe at all. In fact, **you're done in one move!** That's a back-rank mate."
    ),
    {
      ...l2Locate(
        'e4-locate',
        '3r2k1/5ppp/1b6/8/8/7Q/5PPP/6K1 b - - 1 1',
        'w',
        'g1',
        "It's not a pawn or a piece this time. **What's the most valuable thing on the board?**",
        "That's the one habit that matters more than any other: **check the back rank before every quiet move.**",
        "Nope. **Your king** is the one in danger. Rd1 and it's mate.",
        [{ from: 'd8', to: 'd1', color: L2_ATTACKER }]
      ),
      // Tacno i polje mata (d1) ili potez Rd1 odigran na tabli.
      markSquaresAlt: [['d1']],
      markSquaresMoveAccept: ['d8d1'],
      introText:
        "**Mark what's in danger**: your king, or the mate square. **Right-click** on desktop, tap on mobile. Or just **play Black's move**.",
    },
    // ---------- Primer 5 - Hangs, pesak (crni) ----------
    l2Candidate(
      'e5-classify',
      '1r3rk1/1p3pp1/1P4qp/2p5/3p4/3P1Q1P/2P2PP1/4RRK1 b - - 0 1',
      'b',
      'b8e8',
      'Rbe8',
      ['Hangs', 'Safe'],
      0,
      "**Never leave your pieces undefended**, just like that key pawn that's about to be left alone.",
      'Right. If Black moves the rook, **that important b7 pawn is lost**. Always stay alert to threats!',
      "Not safe. The rook on b8 was **the only defender of b7**, and White's queen is already looking at it."
    ),
    l2Locate(
      'e5-locate',
      '4rrk1/1p3pp1/1P4qp/2p5/3p4/3P1Q1P/2P2PP1/4RRK1 w - - 1 2',
      'b',
      'b7',
      "Follow **White's queen** along the diagonal.",
      '**Free pawns** are the ones worth checking twice. You got this!',
      "Take a look at what **White's queen** is attacking diagonally, and it'll be much easier to see. Try again.",
      [{ from: 'f3', to: 'b7', color: L2_ATTACKER }]
    ),
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Partija pre mata: svaki potez je watch korak (prvo potez, pa komentar).
type L2GameMove = [fen: string, uci: string, label: string, text: string];
const l2WatchGame = (game: string, moves: L2GameMove[]): LessonStep[] =>
  moves.map(([fen, uci, label, text], i) => ({
    id: `${game}-m${i + 1}`,
    kind: 'quiz',
    fen,
    orientation: 'w',
    solution: ['quiz'],
    prompt: label,
    introText: text,
    playMoveOnLoad: uci,
    doneText: '',
    hintText: '',
    nextButtonText: i === moves.length - 1 ? 'Your move' : 'Next move',
    noAutoAdvance: true,
    excludeFromProgress: true,
    continuesGame: i > 0,
  }));
const l2FindMate = (
  id: string,
  fen: string,
  uci: string,
  title: string,
  doneText: string,
  missTexts: [string, string],
  doneTextAfterMiss: string
): LessonStep => ({
  id,
  kind: 'puzzle',
  fen,
  orientation: 'w',
  solution: [uci],
  prompt: title,
  introText: '**Can you find the mate?**',
  doneText,
  doneTextAfterMiss,
  missTexts,
  hintText: missTexts[0],
  hintTextAlways: true,
  continuesGame: true,
});

// Provereno u chess.js: sve tri partije legalne od pocetne pozicije, zavrsni potez je jedini mat.
const L2_DAY_17_OPENING_TRAPS: Lesson = {
  id: 'l2-d15-opening-traps',
  level: 2,
  day: 17,
  title: 'Opening Trap Checkmates',
  endScreenTitle: 'Now you know the trap.',
  endScreenText:
    "Three games, three quick mates, and every one came from **a move that looked completely normal**. That's the lesson: **normal isn't always safe.**",
  flatProgressSegments: true,
  piece: {
    name: 'opening traps',
    glyph: '♘',
    movement: 'static',
    bannerText: 'Opening Trap Checkmates',
  },
  intro: {
    title: 'Opening Trap Checkmates',
    text: "Three famous games, three quick checkmates. Each one grew out of **a trap in the opening**. Watch how it happens, move by move. Then, right before the finish, **it's your move**.",
  },
  introSteps: [
    {
      text: "Three famous games, three quick checkmates. Each one grew out of **a trap in the opening**. Watch how it happens, move by move. Then, right before the finish, **it's your move**.",
      buttonText: 'Watch & Solve',
    },
  ],
  steps: [
    // ---------- Primer 1 - Caro-Kann smothered mate ----------
    ...l2WatchGame('g1-caro', [
      [
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        'e2e4',
        '1. e4',
        '**Game 1 of 3: the Caro-Kann trap.** Center pawn. It opens lines for the bishop and queen. A standard, strong start.',
      ],
      [
        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
        'c7c6',
        '1... c6',
        '**The Caro-Kann.** Solid. It prepares ...d5 without boxing in the light-squared bishop.',
      ],
      [
        'rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        'd2d4',
        '2. d4',
        'White claims **the full center**.',
      ],
      [
        'rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2',
        'd7d5',
        '2... d5',
        'Black challenges it right away. **Main line.**',
      ],
      [
        'rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3',
        'b1c3',
        '3. Nc3',
        'Defends e4 and develops a piece. Natural.',
      ],
      [
        'rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3',
        'd5e4',
        '3... dxe4',
        'A trade in the center. **Completely normal** Caro-Kann.',
      ],
      [
        'rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq - 0 4',
        'c3e4',
        '4. Nxe4',
        'Recaptures. The knight lands **in the middle of the board**.',
      ],
      [
        'rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4',
        'b8d7',
        '4... Nd7',
        'Looks like ordinary development. It quietly takes **d7, a square the king will need later**.',
      ],
      [
        'r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5',
        'd1e2',
        '5. Qe2',
        "Quiet-looking. This is the real threat: once the knight leaves e4, **the queen stares straight down the e-file** at Black's king. Black won't see it coming.",
      ],
      [
        'r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP1QPPP/R1B1KBNR b KQkq - 2 5',
        'g8f6',
        '5... Ngf6??',
        '**The blunder.** Developing the other knight looks completely natural. It does nothing about the threat: **d7 is still blocked**, so the king has no square to run to.',
      ],
    ]),
    l2FindMate(
      'g1-caro-mate',
      'r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6',
      'e4d6',
      'Caro-Kann Smothered Mate Trap',
      "**Smothered.** The king can't move, the e7 pawn can't take because **your queen pins it**, nothing can block. That's the whole trap: two normal-looking knight moves and Black boxed in his own king.",
      [
        "Not mate yet. Look for **the move that doesn't let his king move at all**.",
        'Still looking? **Same knight, different square.**',
      ],
      'There it is. **Nd6#.** Smothered mate.'
    ),
    // ---------- Primer 2 - Legal's Mate ----------
    ...l2WatchGame('g2-legal', [
      [
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        'e2e4',
        '1. e4',
        "**Game 2 of 3: Légal's Mate.** Center pawn.",
      ],
      [
        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
        'e7e5',
        '1... e5',
        'Mirrors it. **An open game.**',
      ],
      [
        'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        'g1f3',
        '2. Nf3',
        'Attacks e5 and develops.',
      ],
      [
        'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
        'd7d6',
        '2... d6',
        'Defends e5 passively. Playable, and already **a small concession**.',
      ],
      [
        'rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',
        'f1c4',
        '3. Bc4',
        "Eyes **f7, the weakest square** in Black's camp from the very first moves.",
      ],
      [
        'rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 3',
        'c8g4',
        '3... Bg4',
        "Pins the knight to the queen. Looks strong. **It's about to backfire.**",
      ],
      [
        'rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4',
        'b1c3',
        '4. Nc3',
        "Develops and ignores the pin. **The king isn't behind that knight**, only the queen. So the knight is still free to move.",
      ],
      [
        'rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 3 4',
        'g7g6',
        '4... g6??',
        "A slow move that does nothing about what's coming. **This is the losing move.**",
      ],
      [
        'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
        'f3e5',
        '5. Nxe5!!',
        'The point. **White gives up the queen** for a pawn, because that "pinned" knight was never really pinned.',
      ],
      [
        'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5',
        'g4d1',
        '5... Bxd1',
        'Black grabs the queen and **walks straight into it**.',
      ],
      [
        'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6',
        'c4f7',
        '6. Bxf7+',
        'Check. It **drags the king into the open**.',
      ],
      [
        'rn1qkbnr/ppp2B1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R b KQkq - 0 6',
        'e8e7',
        '6... Ke7',
        'Forced. **The only legal move.**',
      ],
    ]),
    l2FindMate(
      'g2-legal-mate',
      'rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 1 7',
      'c3d5',
      "Légal's Mate",
      "Two knights and a bishop finish it with the king stuck in the middle of the board. **The queen sac wasn't a blunder. It was the whole plan.**",
      [
        'You need **the move that leaves him with nowhere to go at all**.',
        'That knight has **exactly one square** that ends this.',
      ],
      '**Nd5#.** Checkmate. Everything since move 5 led here.'
    ),
    // ---------- Primer 3 - Scholar's Mate ----------
    ...l2WatchGame('g3-scholar', [
      [
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        'e2e4',
        '1. e4',
        "**Game 3 of 3: Scholar's Mate.** Center pawn.",
      ],
      [
        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
        'e7e5',
        '1... e5',
        'Symmetric reply.',
      ],
      [
        'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        'd1h5',
        '2. Qh5',
        "An early queen move. Not textbook development. It's **a direct threat on f7 and e5**, and Black has to notice.",
      ],
      [
        'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2',
        'b8c6',
        '2... Nc6',
        'A natural developing move. It defends e5 and **ignores what the queen is actually doing**.',
      ],
      [
        'r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq - 2 3',
        'f1c4',
        '3. Bc4',
        '**Second attacker on f7.** Two pieces now aim at a square only the king defends.',
      ],
      [
        'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1KBNR b KQkq - 3 3',
        'g8f6',
        '3... Nf6??',
        "Develops and even attacks the queen. Looks active. **It doesn't defend f7, and it's already too late.**",
      ],
    ]),
    l2FindMate(
      'g3-scholar-mate',
      'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
      'h5f7',
      "Scholar's Mate",
      'f7 was only ever defended once, by the king. **Two attackers beat one defender**, and the king has nowhere to run. The most famous quick mate in chess, and now you know exactly why it works.',
      [
        'Nope. **Find the piece that actually ends it.**',
        "She's been sitting there the whole game, **waiting for this**.",
      ],
      '**Qxf7#.** Checkmate.'
    ),
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    {
      label: 'Next',
      action: 'placeholder',
      tooltip: 'Come back tomorrow for the next one. One lesson at a time.',
    },
  ],
};

// Zajednicke Pawny poruke za partije u drugoj turi (svaka verzija dodaje svoje dve).
// Lessons 2 protivnici (Mia, Alex, Leo): poruke tokom partije, po liku.
const L2_MIA_LINES = [
  'Your move took a while. Thinking hard or hoping?',
  "I'd take that pawn. Then again, I take everything.",
  "Fast is fine. Accurate is better. I'm working on it.",
  "Nice. I didn't see that one coming.",
  'One loose piece is all I need.',
  'I learned what a pin is. I plan to use it on you.',
  "You're making me think. I don't love it.",
  'Good game so far. I mean that.',
];
const L2_ALEX_LINES = [
  'Every pawn counts in my games.',
  "I'd rather be slow than sorry.",
  'You attacked. I defended. Your turn again.',
  'Endgames are where I win. Just saying.',
  "That move made sense. I'm almost annoyed.",
  'I counted the material twice. Still close.',
  'Patience wins more games than brilliance.',
  'Good game. Keep it clean.',
];
const L2_LEO_LINES = [
  'Every piece of mine has a job. Does yours?',
  'Nice idea. Wrong move order.',
  'Pressure is a privilege. Enjoy it.',
  'Show me what you learned. All of it.',
  "I respect that move. I'll punish the next one.",
  'One slow move and the endgame is mine.',
  "You've gotten sharper. So have I.",
  "Good game so far. Don't relax.",
];
const L2_PAWNY_END_BUTTONS: Lesson['endScreenButtons'] = [
  { label: 'Play again', action: 'repeat' },
  { label: 'Game Review', action: 'review' },
  { label: 'Done', action: 'done' },
];

// Prva od 3 nove Pawny partije u drugoj turi. Rejting se bira po partiji, vidi Lesson.pawnyRating.
const L2_DAY_7_PAWNY_4: Lesson = {
  id: 'l2-pawny-4-game',
  level: 2,
  day: 7,
  title: 'Game vs Mia',
  endScreenTitle: 'Game over vs. Mia ({rating})',
  piece: {
    name: 'mia',
    glyph: '♟',
    movement: 'mascot',
    bannerText: 'Mia ({rating})',
    subBannerText: 'Rated 700–950',
  },
  intro: {
    title: 'Meet Mia',
    text: "**Mia plays fast and loves tactics.** Leave one piece loose and she'll find it. Today's rating: **{rating}**. Full game, no hints.",
  },
  introSteps: [
    {
      text: "**Mia plays fast and loves tactics.** Leave one piece loose and she'll find it. Today's rating: **{rating}**. Full game, no hints.",
      buttonText: 'Ready',
    },
  ],
  pawnyAvatar: '/opponents/mia.webp',
  opponentName: 'Mia',
  opponentTagline: 'Tactician',
  pawnyAvatarFramed: true,
  pawnyRating: {
    fixed: 940,
    min: 700,
    max: 950,
    jitter: 40,
    clampMin: 650,
    clampMax: 1000,
    randomAtMin: 0.35,
    randomAtMax: 0.15,
  },
  steps: [
    {
      id: 'vs-pawny-4',
      kind: 'freePlay',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: [],
      prompt: 'Game vs Mia',
      introText: "Make your first move **whenever you're ready**.",
      hintText: '',
      doneText:
        "Another real game down. **No puzzles, no hints, just you.** That's the part that counts.",
      // Na svakih 5 poteza, nasumicno, bez ponavljanja (vidi freePlayMessages).
      freePlayMessages: [
        'I like sharp positions. Hope you do too.',
        'Careful. I see forks before I see anything else.',
        ...L2_MIA_LINES,
      ],
    },
  ],
  endScreenButtons: L2_PAWNY_END_BUTTONS,
};

// Druga od 3 nove Pawny partije u drugoj turi, isti mehanizam kao Pawny 4.0.
const L2_DAY_14_PAWNY_5: Lesson = {
  id: 'l2-pawny-5-game',
  level: 2,
  day: 14,
  title: 'Game vs Alex',
  endScreenTitle: 'Game over vs. Alex ({rating})',
  piece: {
    name: 'alex',
    glyph: '♟',
    movement: 'mascot',
    bannerText: 'Alex ({rating})',
    subBannerText: 'Rated 950–1150',
  },
  intro: {
    title: 'Meet Alex',
    text: "**Alex plays solid and waits for your mistakes.** No cheap tricks. Today's rating: **{rating}**. Full game, no hints. Use everything you've learned since.",
  },
  introSteps: [
    {
      text: "**Alex plays solid and waits for your mistakes.** No cheap tricks. Today's rating: **{rating}**. Full game, no hints. Use everything you've learned since.",
      buttonText: 'Ready',
    },
  ],
  pawnyAvatar: '/opponents/alex.webp',
  opponentName: 'Alex',
  opponentTagline: 'Positional',
  pawnyAvatarFramed: true,
  // Nastavak iste (neizmerene) skale kao Pawny 4.0: manje nasumicnih poteza.
  pawnyRating: {
    fixed: 1050,
    min: 950,
    max: 1150,
    jitter: 40,
    clampMin: 900,
    clampMax: 1200,
    randomAtMin: 0.2,
    randomAtMax: 0.05,
  },
  steps: [
    {
      id: 'vs-pawny-5',
      kind: 'freePlay',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: [],
      prompt: 'Game vs Alex',
      introText: "Make your first move **whenever you're ready**.",
      hintText: '',
      doneText:
        "Another real game down. **No puzzles, no hints, just you.** That's the part that counts.",
      freePlayMessages: [
        "No rush. I'll wait for your mistake.",
        "Solid position. Let's see who blinks first.",
        ...L2_ALEX_LINES,
      ],
    },
  ],
  endScreenButtons: L2_PAWNY_END_BUTTONS,
};

// Provereno u chess.js + minimax: prvi potez u svakom primeru jedini dobija materijal, linije legalne.
const L2_DAY_18_DISCOVERED_ATTACK: Lesson = {
  id: 'l2-d16-discovered-attack',
  level: 2,
  day: 18,
  title: 'Discovered Attack',
  endScreenTitle: 'The real threat was never the piece that moved.',
  endScreenText:
    'Every time, the trick was the same: **something was hiding behind a piece of your own**. Move it, and the ambush was already loaded.',
  flatProgressSegments: true,
  piece: {
    name: 'discovered attack',
    glyph: '♗',
    movement: 'static',
    bannerText: 'Discovered Attack',
  },
  intro: {
    title: 'Discovered attack',
    text: "Move one piece, and **a completely different piece suddenly opens fire**. That's the trick: the danger was never the piece that moved. **It's the one hiding behind it.**",
  },
  introSteps: [
    {
      text: "Move one piece, and **a completely different piece suddenly opens fire**. That's the trick: the danger was never the piece that moved. **It's the one hiding behind it.**",
      buttonText: 'Start Discovering',
    },
  ],
  steps: [
    // ---------- Primer 0 - objasnjenje: Bxh7+ Kxh7 (fiksno) Rxd7 (SF +5.6) ----------
    {
      id: 'p0-explained-bxh7',
      kind: 'puzzle',
      fen: '5rk1/3q1ppp/8/8/8/3B1N1P/5PP1/3R2K1 w - - 0 1',
      orientation: 'w',
      solution: ['d3h7', 'g8h7', 'd1d7'],
      prompt: 'How it works',
      introText:
        'Your **bishop blocks your own rook** on the d-file. Behind it: **his queen**. Move the bishop **with a threat of its own**.',
      // Pre poteza: top, lovac koji blokira, dama na istoj liniji.
      boardBackdrop: [
        {
          square: 'd1',
          color: 'rgba(17, 198, 209, 0.35)',
          fill: true,
          label: 'ROOK',
        },
        { square: 'd2', color: 'rgba(17, 198, 209, 0.35)', fill: true },
        {
          square: 'd3',
          color: 'rgba(255, 196, 0, 0.5)',
          fill: true,
          label: 'BLOCKER',
        },
        ...['d4', 'd5', 'd6'].map((square) => ({
          square,
          color: 'rgba(17, 198, 209, 0.35)',
          fill: true,
        })),
        {
          square: 'd7',
          color: 'rgba(242, 53, 141, 0.45)',
          fill: true,
          label: 'QUEEN',
        },
      ],
      moveHighlights: {
        0: {
          arrows: [
            { from: 'd1', to: 'd7', color: 'rgba(242, 53, 141, 0.85)' },
            { from: 'h7', to: 'g8', color: 'rgba(17, 198, 209, 0.85)' },
          ],
          squares: [
            {
              square: 'g8',
              color: 'rgba(17, 198, 209, 0.35)',
              fill: true,
              label: 'CHECK',
            },
            {
              square: 'd7',
              color: 'rgba(242, 53, 141, 0.45)',
              fill: true,
              label: 'ATTACKED',
            },
          ],
        },
      },
      moveBackdrops: {
        0: [
          ...['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map((square) => ({
            square,
            color: 'rgba(17, 198, 209, 0.35)',
            fill: true,
          })),
          {
            square: 'd7',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'TAKE IT',
          },
        ],
        2: [
          {
            square: 'd7',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'WON',
          },
        ],
      },
      moveExplanations: {
        0: '**Two attacks in one move.** The bishop gives check, and the rook behind it **now sees the queen**. Black has to answer the check first.',
      },
      moveGuides: {
        2: {
          hintText: 'He took the bishop. **Now the rook takes the queen.**',
        },
      },
      doneText:
        "Bishop for a queen. That's a **discovered attack**: the piece that moves makes one threat, **the piece behind it makes the other**.",
      hintText:
        'Hold on. Move the **bishop off the d-file**, and do it **with check**. Then look at your rook.',
      hintTextAlways: true,
    },
    // ---------- Primer 1 - mehanizam ----------
    {
      id: 'p1-knight-unblocks-bishop',
      kind: 'puzzle',
      fen: '6k1/r4ppp/2p5/4r3/3N4/1P5P/PB3PP1/R5K1 w - - 0 1',
      orientation: 'w',
      solution: ['d4c6', 'e5e8', 'c6a7'],
      prompt: 'The mechanism',
      introText:
        'Something of yours is **hiding behind your own piece**. Find the move that lets it out.',
      extraHintText:
        "Your knight is standing **right in your own bishop's way**. What happens the moment it steps aside?",
      missTexts: [
        'Not that one. **What is your knight blocking?**',
        "**Knight takes on c6.** That clears the bishop's line.",
      ],
      moveGuides: {
        0: {
          replyText:
            "He had to run. **Now look at your knight on c6.** What's it hitting that nothing defends?",
        },
        2: {
          hintText:
            'Your knight on c6 is **hitting something nothing defends**.',
          missTexts: [
            'Not that. **What is your knight on c6 attacking?**',
            '**Knight takes on a7.**',
          ],
        },
      },
      moveExplanations: {
        0: "Right. The knight didn't attack anything itself. **It just got out of the bishop's way**, and the bishop was already aimed at something undefended. Free pawn, and now look what your bishop's staring at.",
      },
      doneText:
        "**A whole rook, for free.** The knight opened the bishop's line, then cashed in on its own.",
      hintText: 'Not that one. **What is your knight blocking?**',
    },
    // ---------- Primer 2 - sah pa dama ----------
    {
      id: 'p2-check-then-queen',
      kind: 'puzzle',
      fen: '1n6/1P4p1/4Q3/p6k/4N3/P7/K6p/4q3 w - - 2 2',
      orientation: 'w',
      solution: ['e4f6', 'h5h6', 'e6e1'],
      prompt: 'Check first, then the queen',
      introText: '**Win the queen.** One move does two jobs here.',
      moveGuides: {
        0: {
          hintText:
            'Your own knight is standing **between your queen and his**. What happens if you move it, with check?',
          missTexts: [
            "That's not check, so he doesn't have to deal with anything first. **Find the check that also opens the e-file.**",
            "**Knight check.** The one that gets out of your queen's way.",
          ],
        },
        2: {
          hintText: 'Your queen is **staring straight down the e-file**.',
          missTexts: [
            'Not that. **Look down the e-file.**',
            '**Take his queen.**',
          ],
        },
      },
      moveExplanations: {
        0: 'Right. **Nf6+ is check**, and it clears your own knight out of the way at the same time. Whatever he plays now has to deal with the king first.',
      },
      doneText:
        "Didn't matter which one he picked. **Your queen was already staring straight down the e-file** the second your knight got out of the way.",
      hintText:
        "That's not check. **Find the check that also opens the e-file.**",
    },
    // ---------- Primer 3 - skakac skace, dama puca ----------
    {
      id: 'p3-knight-jumps-queen-fires',
      kind: 'puzzle',
      fen: '3q2k1/5pp1/p1R2n2/3p1PQp/8/P4R1P/6PK/4r3 b - - 2 2',
      orientation: 'b',
      solution: ['f6g4', 'h3g4', 'd8g5'],
      prompt: 'The knight jumps, the queen opens fire',
      introText: "You're Black. **Win the queen.**",
      moveGuides: {
        0: {
          hintText:
            'Again, your own knight is sitting **right on the diagonal between your queen and his**. What happens if you move it, with check?',
          missTexts: [
            "That's not check, so he gets a free move to save his queen. You're giving up the one thing that would've forced him. **Look at what your knight is blocking.**",
            '**Knight check** from the square that clears the d8 to g5 diagonal.',
          ],
        },
        2: {
          hintText: 'Your queen and his are **on the same diagonal now**.',
          missTexts: [
            'Not that. **His queen is right there.**',
            '**Queen takes queen.**',
          ],
        },
      },
      moveExplanations: {
        0: 'Right. **Ng4+ is check**, and it clears your own knight off the d8 to g5 diagonal at the same moment. Whatever he plays now, your queen is already staring straight at his.',
      },
      doneText:
        'However he took the knight, your queen was already lined up on his. **A full queen for a knight.**',
      hintText: "That's not check. **Look at what your knight is blocking.**",
    },
    // ---------- Primer 4 - pravi skakac ----------
    {
      id: 'p4-the-other-knight',
      kind: 'puzzle',
      fen: '5bk1/5pp1/p1p1n1qp/1p5N/3P3Q/1P5P/PPn2PP1/1RB3K1 b - - 2 2',
      orientation: 'b',
      solution: ['c2d4', 'b1a1'],
      prompt: 'The knight that was in the way',
      introText:
        "You're Black. **Two knights can take on d4.** Pick the right one.",
      extraHintText:
        "Two of your knights can take on d4. **Only one of them is standing on your queen's diagonal.**",
      otherTypeMoves: {
        0: [
          {
            uci: 'e6d4',
            message:
              "Wrong one. **That piece wasn't blocking anything.** The rook's still safe.",
          },
        ],
      },
      missTexts: [
        'Not that one. **Which of your pieces is blocking your queen?**',
        "**The c2 knight takes on d4.** That opens your queen's diagonal.",
      ],
      moveExplanations: {
        0: "Right. **That knight was sitting on your queen's diagonal** the whole time. Rook's hanging now.",
      },
      doneText:
        'Rook had to run. **Free pawn**, and your knight on d4 is untouchable: e6 backs it up.',
      hintText:
        'Not that one. **Which of your pieces is blocking your queen?**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Provereno u chess.js: svaka linija legalna, prvi potez jedini forsira mat u 2.
const L2_DAY_19_ANASTASIA_MATE: Lesson = {
  id: 'l2-d17-anastasia-mate',
  level: 2,
  day: 19,
  title: "Anastasia's Mate",
  endScreenTitle: 'Shut the doors. Then knock.',
  endScreenText:
    'Every mate today started the same way: **his escape squares were already gone**. After that, one check was enough.',
  flatProgressSegments: true,
  piece: {
    name: "Anastasia's mate",
    glyph: '♞',
    movement: 'static',
    bannerText: "Anastasia's Mate",
  },
  intro: {
    title: "Anastasia's Mate",
    text: "A knight and a rook, working as a pair. The knight parks right beside a cornered king and **shuts down both of his escape squares**. Then the rook checks him along the file or rank he can never leave. Once the knight's in place, the king is already dead. **He just doesn't know it yet.**",
  },
  introSteps: [
    {
      text: "A knight and a rook, working as a pair. The knight parks right beside a cornered king and **shuts down both of his escape squares**. Then the rook checks him along the file or rank he can never leave. Once the knight's in place, the king is already dead. **He just doesn't know it yet.**",
      buttonText: 'Deliver mate',
    },
  ],
  steps: [
    // ---------- Primer 1 - obrazac ----------
    {
      id: 'p1-spot-the-pattern',
      mateHighlight: true,
      kind: 'puzzle',
      fen: '1r6/pbp1kpp1/6p1/8/P1Bp4/3P4/P3nPPK/R1B2R2 b - - 0 4',
      orientation: 'b',
      solution: ['b8h8', 'c1h6', 'h8h6'],
      prompt: 'Spot the pattern',
      introText:
        "You're Black. **Your knight on e2 is already doing its job.** It covers **g1 and g3**, the only squares his king could run to. He's stuck on the **h-file**. Finish it.",
      // Instruktivan primer: skakac, polja koja bije i cela h-linija vidljivi od starta.
      quizBoardHighlightUpfront: true,
      moveGuides: {
        0: {
          hintText:
            "Your knight already took **g1 and g3**. His king can't leave the **h-file**. Which of your pieces can check him there?",
          highlight: {
            squares: [
              ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'h8'].map(
                (square) => ({
                  square,
                  color: 'rgba(255, 199, 0, 0.35)',
                  fill: true,
                })
              ),
              { square: 'e2', color: '#07DA63' },
              { square: 'g1', color: 'rgba(242, 53, 141, 0.45)', fill: true },
              { square: 'g3', color: 'rgba(242, 53, 141, 0.45)', fill: true },
            ],
          },
          missTexts: [
            "That doesn't force anything. His king's stuck on an open file with nowhere to go. **Is there a check that uses that?**",
          ],
          replyText: 'Only one piece could even get in the way.',
        },
        2: {
          missTexts: [
            'Not that. **His bishop just stepped onto your file.**',
            '**Take the bishop.**',
          ],
        },
      },
      moveExplanations: {
        0: "Right. **Rh8+.** Open file, and your knight already owns g1 and g3. He's got exactly one way to survive this check.",
      },
      doneText:
        'He had to block with the bishop, and taking it is mate. **Your knight never let him near g1 or g3.**',
      hintText: "That doesn't force anything. **Look at the h-file.**",
    },
    // ---------- Primer 2 - mat u jednom ----------
    {
      id: 'p2-straight-to-mate',
      mateHighlight: true,
      kind: 'puzzle',
      fen: '5rk1/ppp2pbp/3p2p1/7P/4r3/1NP1B3/PP2nPP1/R2QR2K b - - 0 2',
      orientation: 'b',
      solution: ['e4h4'],
      prompt: 'Same pattern, straight to mate',
      introText: "You're Black. **Mate in one.**",
      moveGuides: {
        0: {
          hintText:
            "Your knight's already locking down g1 again. **What check lands on his king right now?**",
          hintSquare: 'e2',
          missTexts: [
            "Not that. It doesn't need to be complicated. **Look at the h-file.**",
          ],
        },
      },
      doneText:
        'Right. **Rh4#.** No second move needed this time. Your knight owns g1, his own pawn blocks g2, and the rook takes care of the rest.',
      hintText: 'Not that. **Look at the h-file.**',
    },
    // ---------- Primer 3 - zrtva topa, pa dama ----------
    {
      id: 'p3-force-the-recapture',
      mateHighlight: true,
      kind: 'puzzle',
      fen: '2b2r1k/4Nppn/4p3/1n1p4/2pP4/2P1P1P1/5PP1/qN1QK2R w K - 2 3',
      orientation: 'w',
      solution: ['h1h7', 'h8h7', 'd1h5'],
      prompt: 'Mate in two: force the recapture first',
      introText: '**Mate in two.** Make him take first.',
      moveGuides: {
        0: {
          hintText:
            "There's a capture that gives check and leaves him **only one legal reply**. Find it, and the mate is already set up.",
          missTexts: [
            "That doesn't force his hand. He's got options. **You need a move that gives check AND takes away his choices.**",
          ],
          replyText:
            "He had to take. **Now his king's standing right where you want it.**",
        },
        2: {
          hintText:
            'Your knight on e7 already covers g8 and g6. **Bring the queen.**',
          missTexts: [
            'Not that. **Your queen has a straight road to his king.**',
            '**Queen to h5.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Right. Rxh7+.** He has to recapture with the king. Nothing else is legal.',
      },
      doneText:
        "That's why the rook sac worked. **His king had nowhere else to be.**",
      hintText:
        "That doesn't force his hand. **Find the check that takes away his choices.**",
    },
    // ---------- Primer 4 - pesak namesta mat ----------
    {
      id: 'p4-pawn-sets-it-up',
      mateHighlight: true,
      kind: 'puzzle',
      fen: 'r4r2/5p2/4NRp1/3b3k/qPn5/2pR2P1/P4N2/K7 w - - 0 2',
      orientation: 'w',
      // Crni bira Kh4 ili Kh6 nasumicno, Rh3# mat je u oba slucaja.
      solution: ['g3g4', ANY_LEGAL_REPLY, 'd3h3'],
      prompt: 'The pawn sets it up this time',
      introText: '**Mate in two.** Forget the pieces for a second.',
      moveGuides: {
        0: {
          hintText:
            'Forget the pieces for a second. **What can your g-pawn do to his king right now?**',
          missTexts: [
            "Not yet. There's a much more direct way to shove his king toward the rim first. **Move the pawn and open the rank for your rook.**",
          ],
          replyText:
            "He picked one. **Doesn't matter which.** Watch what your rook does now.",
        },
        2: {
          missTexts: [
            'Not that. **The third rank is open now.**',
            '**Rook to h3.**',
          ],
        },
      },
      moveExplanations: {
        0: "Right. **g4+.** Doesn't matter which way he goes, you've got him either way. **The rank is open for the rook.**",
      },
      doneText:
        "Same mate either way. **The pawn just decided which square he'd die on.**",
      hintText: 'Not yet. **Move the pawn and open the rank for your rook.**',
    },
    // ---------- Primer 5 - dama mami kralja ----------
    {
      id: 'p5-queen-decoy',
      mateHighlight: true,
      kind: 'puzzle',
      fen: '6k1/5p2/1p5p/p4Np1/5q2/Q6P/PPr5/3R3K w - - 2 4',
      orientation: 'w',
      solution: ['a3f8', 'g8f8', 'd1d8'],
      prompt: 'Hardest: the queen decoys the king',
      introText: "**Mate in two.** It's going to cost you something.",
      moveGuides: {
        0: {
          hintText:
            'Your queen has a check that **sacrifices itself**. However he answers, you mate next move. Find it.',
          missTexts: [
            "That doesn't force anything yet. You need a check he can't just ignore. **One that costs you material but decides the game.**",
            "**Find a square where your queen can sacrifice itself** and drag the king into an Anastasia's mate.",
          ],
        },
        2: {
          missTexts: [
            'Not that. **Your knight already covers e7 and g7.**',
            '**Rook to d8.**',
          ],
        },
      },
      moveExplanations: {
        0: "Right. **Qf8+.** He's got two ways to answer, and both of them lose.",
      },
      doneText: "That's the move. **Queen for a checkmate.**",
      hintText:
        "That doesn't force anything yet. **Find a check he can't ignore.**",
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

const L2_PASSED = 'rgba(7, 218, 99, 0.55)';
// "Klikni slobodnog pesaka" - markSquares sa ponovnim pokusajem, hint oznaci pesaka i put do promocije.
const l2SpotPassed = (
  id: string,
  fen: string,
  pawns: [string, string][],
  introText: string,
  wrongText: string,
  doneText: string,
  transitionText: string
): LessonStep => ({
  id,
  kind: 'markSquares',
  fen,
  orientation: 'w',
  solution: pawns.map(([square]) => square),
  prompt: 'Spot the passed pawn',
  introText,
  markRetryOnWrong: true,
  firstMissText: wrongText,
  doneText,
  hintText: wrongText,
  quizBoardHighlight: {
    squares: pawns.map(([square]) => ({
      square,
      color: L2_PASSED,
      fill: true,
    })),
    arrows: pawns.map(([from, to]) => ({ from, to, color: '#07DA63' })),
  },
  transitionText,
});

// Provereno u chess.js: u svakoj poziciji slobodni su TACNO navedeni pesaci; linije 7 i 8 legalne, Rb1+ i Bb2 jedini dobijaju materijal.
const L2_DAY_20_PASSED_PAWN: Lesson = {
  id: 'l2-d18-passed-pawn',
  level: 2,
  day: 20,
  title: 'Passed Pawn',
  endScreenTitle: 'Nothing in front. Nothing stopping it.',
  endScreenText:
    'You now know **what makes a pawn passed**, how to spot one at a glance, and two ways to push one home: **a check for tempo**, or **a decoy to clear its path**.',
  flatProgressSegments: true,
  piece: {
    name: 'passed pawn',
    glyph: '♙',
    movement: 'static',
    bannerText: 'Passed Pawn',
  },
  intro: {
    title: 'Passed pawn',
    text: "A passed pawn has **no enemy pawn in front of it**, on its own file or on either neighboring file. No enemy pawn can block it or capture it on the way. That makes it one of the most dangerous pieces on the board: **if it can't be stopped, it becomes a queen.**",
  },
  introSteps: [
    {
      text: "A passed pawn has **no enemy pawn in front of it**, on its own file or on either neighboring file. No enemy pawn can block it or capture it on the way. That makes it one of the most dangerous pieces on the board: **if it can't be stopped, it becomes a queen.**",
      buttonText: 'Start now',
    },
  ],
  steps: [
    // ---------- Primer 1 - primer sa objasnjenjem ----------
    {
      id: 'p1-what-passed-looks-like',
      kind: 'quiz',
      fen: 'k7/8/p7/pp1pPp2/3P1P2/1P2K3/P7/8 w - - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'What a passed pawn looks like',
      introText:
        "Look at the **e5-pawn**. Check the d, e and f files: **no black pawn ahead of it** that could block or capture it. That's what makes it passed. Every other pawn on this board still has an enemy pawn in its way. **This one doesn't.**",
      quizBoardHighlight: {
        squares: [{ square: 'e5', color: L2_PASSED, fill: true }],
        arrows: [{ from: 'e5', to: 'e8', color: '#07DA63' }],
      },
      doneText: '',
      hintText: '',
      nextButtonText: 'Got it',
    },
    // ---------- Primeri 2-6 - prepoznavanje ----------
    l2SpotPassed(
      'p2-spot-d6',
      '6k1/8/3P4/2p1p3/2P1P3/2K5/8/8 w - - 0 1',
      [['d6', 'd7']],
      '**Click the passed pawn.**',
      "Not that one. **Check its file and the files next to it** for enemy pawns. If one's still ahead of it, it isn't passed.",
      'Exactly. **d6.** Nothing on the c, d or e files stands in its way anymore. One step from the 7th rank.',
      'Good start. **Four more to go.**'
    ),
    l2SpotPassed(
      'p3-spot-h7',
      '5b2/6kP/2p1p3/p3PpB1/3P1P2/4K3/P7/8 w - - 0 1',
      [['h7', 'h8']],
      '**Click the passed pawn.**',
      "Not quite. **Check that file and the two next to it** for enemy pawns. If any of them can still block or capture it, it isn't passed yet.",
      'Exactly. **h7.** No black pawns on the g or h files to stop it.',
      'Nice. **Over halfway.**'
    ),
    l2SpotPassed(
      'p4-spot-a2',
      '8/1r3kp1/3p1p1p/3P4/4P2P/R4P2/p5P1/5K2 b - - 0 1',
      [['a2', 'a1']],
      '**Click the passed pawn.**',
      "Look again. Most of these pawns have an enemy pawn **on their file or a neighboring file**, ready to block or trade. One doesn't.",
      "That's it. **a2.** Nothing on the a or b files can stop it. This one's dangerous, and **you'll get to push it home in a minute.**",
      "Two left, and **the next one's got a trick to it.**"
    ),
    l2SpotPassed(
      'p5-spot-c2',
      '5k2/p4pp1/5b2/8/5PP1/3NP3/P1p5/5K2 b - - 0 1',
      [['c2', 'c1']],
      '**Click the passed pawn.**',
      "Not that one. **Trace its file and both neighbors** for enemy pawns. If you find one ahead of it, it's not passed.",
      "Correct. **c2.** The White knight can annoy it. **No pawn can block or take it.** This one comes back later, and you'll push it all the way.",
      "One left. **It's the tricky one.**"
    ),
    {
      ...l2SpotPassed(
        'p6-spot-both',
        '2r5/2P1k2p/1p4p1/pP2Bp2/7P/4P1P1/r4PK1/3R4 w - - 0 1',
        [
          ['c7', 'c8'],
          ['a5', 'a1'],
        ],
        'This one has **two passed pawns, one for each side.** Click both.',
        'Not that one. **Passed pawns can belong to either player.** Check both sides of the board.',
        "Both. White's c7-pawn is one square from queening, and Black's a5-pawn is just as free: **no enemy pawn ahead of either one.** When both sides have a passed pawn, **the race is on.**",
        "Recognition done. **Now let's actually push one of these home.**"
      ),
      markPartialText:
        "You've found one. **There's a second.** Check the other side of the board too.",
    },
    // ---------- Primer 7 - guranje uz sah ----------
    {
      id: 'p7-push-with-tempo',
      kind: 'puzzle',
      fen: '8/1r3kp1/3p1p1p/3P4/4P2P/R4P2/p5P1/5K2 b - - 0 1',
      orientation: 'b',
      // Beli kralj bira Ke2 ili Kf2 nasumicno, nastavak je isti.
      solution: ['b7b1', ANY_LEGAL_REPLY, 'a2a1q', 'a3a1', 'b1a1'],
      prompt: 'Push with tempo',
      introText:
        'You already spotted this pawn: **a2**. Now push it home. Tip: **look for a move that gives check first.** That way your rook backs up the promotion.',
      moveGuides: {
        0: {
          hintText:
            '**Check first.** A move that forces the king to react buys the pawn the time it needs to queen safely.',
          missTexts: [
            "That doesn't give check. White's king or rook gets time to deal with the a-pawn. **Check first**, so the king has to react.",
            '**Rook to b1, with check.**',
          ],
        },
        2: {
          hintText: 'Your rook covers a1 now. **Push the pawn.**',
          missTexts: [
            'Not that. **Your rook already covers a1.** Push the pawn.',
            '**Pawn to a1, make a queen.**',
          ],
        },
        4: {
          missTexts: [
            'Not that. **His rook just took your queen.**',
            '**Rook takes on a1.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Check.** The king has to move.',
        2: 'He had to take the queen. **Now take back.**',
      },
      doneText: "And the rook takes back. **You're up a full rook.**",
      hintText: "That doesn't give check. **Check first.**",
      transitionText: '**One more push to go.**',
    },
    // ---------- Primer 8 - mamac ----------
    {
      id: 'p8-push-with-decoy',
      kind: 'puzzle',
      fen: '5k2/p4pp1/5b2/8/5PP1/3NP3/P1p5/5K2 b - - 0 1',
      orientation: 'b',
      solution: ['f6b2', 'd3b2', 'c2c1q'],
      prompt: 'Push with a decoy',
      introText:
        "This one's trickier. **The White knight is guarding the queening square.** Find a bishop move that covers c1 too.",
      moveGuides: {
        0: {
          hintText:
            '**Put your bishop where it covers c1** and the knight can take it. Force the knight to make a decision.',
          missTexts: [
            "The knight's still covering c1. **This lets White keep control of the queening square.**",
            '**Bishop to b2.** It covers c1 and dares the knight to take it.',
          ],
          replyText: 'It took the bait. **Now queen, with check.**',
        },
        2: {
          missTexts: [
            'Not that. **Nothing guards c1 anymore.**',
            '**Pawn to c1, make a queen.**',
          ],
        },
      },
      moveExplanations: {
        0: 'Great idea. **The knight had to choose**: take the bishop, or watch the c-pawn become a queen.',
      },
      doneText:
        'You won material by **forcing the piece that guarded your pawn to give it up.**',
      hintText:
        "The knight's still covering c1. **Give it something to take.**",
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Svako ostrvo svojom bojom: cela linija svetlo, pesaci jace.
const L2_ISLAND_COLORS = [
  [7, 218, 99],
  [17, 198, 209],
  [255, 199, 0],
  [242, 53, 141],
];
const l2IslandHighlight = (islands: string[][]) => {
  const pawns = islands.flatMap((group, i) =>
    group.map((square) => ({
      square,
      color: `rgba(${L2_ISLAND_COLORS[i].join(',')}, 0.6)`,
      fill: true,
    }))
  );
  const files = islands.flatMap((group, i) =>
    Array.from(new Set(group.map((sq) => sq[0]))).flatMap((file) =>
      [1, 2, 3, 4, 5, 6, 7, 8].map((rank) => ({
        square: `${file}${rank}`,
        color: `rgba(${L2_ISLAND_COLORS[i].join(',')}, 0.2)`,
        fill: true,
      }))
    )
  );
  return { squares: [...pawns, ...files] };
};
const l2IslandExample = (
  id: string,
  fen: string,
  prompt: string,
  islands: string[][],
  text: string,
  last = false
): LessonStep => ({
  id,
  kind: 'quiz',
  fen,
  orientation: 'w',
  solution: ['quiz'],
  prompt,
  introText: text,
  quizBoardHighlight: l2IslandHighlight(islands),
  doneText: '',
  hintText: '',
  nextButtonText: last ? 'Got it' : 'Next',
});
const l2IslandQuestion = (
  id: string,
  fen: string,
  side: 'White' | 'Black',
  options: number[],
  correct: number,
  wrongText: string,
  rightText: string,
  prompt: string
): LessonStep => ({
  id,
  kind: 'quiz',
  fen,
  orientation: 'w',
  solution: ['quiz'],
  prompt,
  introText: `How many pawn islands does **${side}** have?`,
  quizOptions: options.map(String),
  quizCorrectIndex: options.indexOf(correct),
  quizRetryOnWrong: true,
  quizExplanationWrong: wrongText,
  quizExplanation: rightText,
  doneText: rightText,
  hintText: '',
  ...(side === 'White'
    ? { autoAdvanceOnCorrect: true, excludeFromProgress: true }
    : {}),
});

// Provereno u chess.js: broj ostrva (grupisanje po linijama) se poklapa sa tiketom u svih 10 pozicija.
const L2_DAY_21_PAWN_ISLANDS: Lesson = {
  id: 'l2-d19-pawn-islands',
  level: 2,
  day: 21,
  title: 'Pawn Islands',
  endScreenTitle: 'Count files. Not pawns.',
  endScreenText:
    'Pawn islands are counted by **files**, not by touching pawns. **The fewer islands you have, the stronger and easier to defend your structure is.** Keep it in mind every time you push a pawn or make a trade.',
  flatProgressSegments: true,
  piece: {
    name: 'pawn islands',
    glyph: '♙',
    movement: 'static',
    bannerText: 'Pawn Islands',
  },
  intro: {
    title: 'Pawn islands',
    text: "A pawn island is a group of your pawns on **consecutive files**, not consecutive squares. No completely empty file between two pawns, same island, no matter what rank they're on. **Fewer islands, stronger structure**: your pawns defend each other and your pieces have fewer weak points to babysit. **More islands, weaker structure**: every island is a separate target, and one-pawn islands are the easiest things to pick off in the endgame.",
  },
  introSteps: [
    {
      text: "A pawn island is a group of your pawns on **consecutive files**, not consecutive squares. No completely empty file between two pawns, same island, no matter what rank they're on. **Fewer islands, stronger structure**: your pawns defend each other and your pieces have fewer weak points to babysit. **More islands, weaker structure**: every island is a separate target, and one-pawn islands are the easiest things to pick off in the endgame.",
      buttonText: 'Start counting',
    },
  ],
  steps: [
    // ---------- Part 1 - primeri ----------
    l2IslandExample(
      'p1-one-island',
      'k7/8/8/8/8/8/1PPPP3/6K1 w - - 0 1',
      'One island',
      [['b2', 'c2', 'd2', 'e2']],
      "Look at White's pawns: b2, c2, d2, e2. **Four files in a row, no gap.** That's one pawn island. Doesn't matter that there are four of them. As long as the files are unbroken, **they count as a single group.**"
    ),
    l2IslandExample(
      'p2-two-islands',
      'k7/8/8/8/8/8/PP3PPP/6K1 w - - 0 1',
      'Two islands',
      [
        ['a2', 'b2'],
        ['f2', 'g2', 'h2'],
      ],
      'Pawns on a2, b2, f2, g2, h2. The a and b pawns are neighbors: one island. Then a gap, **no pawns on c, d or e.** Then f, g, h pick back up as a second group. **Two islands.** Count the gaps in the files, not the pawns.'
    ),
    l2IslandExample(
      'p3-files-not-squares',
      'k7/8/2P5/8/8/8/1P6/6K1 w - - 0 1',
      'Files, not squares',
      [['b2', 'c6']],
      "**This is the part people get wrong.** White has two pawns, b2 and c6, nowhere near each other on the board. Look at the files: **b and c are neighbors.** One pawn way up, one way down, doesn't matter. Islands are about unbroken files, not pawns touching. **Still one island.**"
    ),
    l2IslandExample(
      'p4-three-islands',
      'k7/8/8/8/8/8/P1PP1P2/6K1 w - - 0 1',
      'Three islands',
      [['a2'], ['c2', 'd2'], ['f2']],
      'Pawns on a2, c2, d2, f2. **a2 is alone**, no pawn on b, so it is its own island. **c2 and d2 are neighbors**, one island together. **f2 is alone again**, with a gap on e. Three groups, **three islands.**'
    ),
    l2IslandExample(
      'p5-four-islands',
      'k7/8/8/8/8/8/P1P1P1P1/6K1 w - - 0 1',
      'Four islands',
      [['a2'], ['c2'], ['e2'], ['g2']],
      'Every other file has a pawn, and every pawn is cut off by an empty file. a2, c2, e2, g2: **four pawns, four islands.** About as weak as a pawn structure gets. **Four separate targets, none of them able to protect each other.**',
      true
    ),
    // ---------- Part 2 - prebroj sam ----------
    l2IslandQuestion(
      'p6-white',
      '6k1/p1p1pp1p/8/8/8/8/PP2PPP1/6K1 w - - 0 1',
      'White',
      [1, 2, 3, 4],
      2,
      'Recount the files with at least one White pawn, and look for the gaps. **There are two separate groups here.**',
      'Right. **Two.** a2 and b2 are connected, then a gap on c and d, then e2, f2, g2. **Two islands.**',
      'Count the islands'
    ),
    l2IslandQuestion(
      'p6-black',
      '6k1/p1p1pp1p/8/8/8/8/PP2PPP1/6K1 w - - 0 1',
      'Black',
      [2, 3, 4, 5],
      4,
      "Look for **every gap** in Black's files. There are more breaks here than it looks like at first glance.",
      "Exactly. **Four.** a7 alone, c7 alone, e7 and f7 together, h7 alone. **Black's structure is a lot more scattered than White's.**",
      'Count the islands'
    ),
    l2IslandQuestion(
      'p7-white',
      '6k1/1ppp1pp1/8/8/8/8/P1P1P3/6K1 w - - 0 1',
      'White',
      [2, 3, 4, 5],
      3,
      'Every White pawn here is separated from the others by an empty file. **Check each one on its own.**',
      'Correct. **Three.** a2, c2 and e2 are all cut off from each other. **Three separate islands.**',
      'Count the islands'
    ),
    l2IslandQuestion(
      'p7-black',
      '6k1/1ppp1pp1/8/8/8/8/P1P1P3/6K1 w - - 0 1',
      'Black',
      [1, 2, 3, 4],
      2,
      "Black's pawns bunch up more than White's. **Find the one gap.**",
      'Right. **Two.** b7, c7, d7 are one block, f7 and g7 a second, **split by the gap on e.**',
      'Count the islands'
    ),
    l2IslandQuestion(
      'p8-white',
      '6k1/1p4pp/1p6/8/2P5/1P1P4/8/6K1 w - - 0 1',
      'White',
      [1, 2, 3],
      1,
      "Don't be fooled by the pawn on c4 sitting one rank ahead. **Check the files, not the ranks.**",
      "Exactly. **One.** b3, c4 and d3 cover three unbroken files. **c4 being a rank further up doesn't split the island.**",
      'Files, not ranks'
    ),
    l2IslandQuestion(
      'p8-black',
      '6k1/1p4pp/1p6/8/2P5/1P1P4/8/6K1 w - - 0 1',
      'Black',
      [1, 2, 3],
      2,
      "Two of Black's pawns share a file. **That doesn't make an extra island**, it just means the file is doubled. Count files, not pawns.",
      'Right. **Two.** The b-file, with two pawns on it, is one island. g7 and h7 are the second, **with a gap in between.**',
      'Files, not ranks'
    ),
    l2IslandQuestion(
      'p9-white',
      '6k1/pp1pp2p/8/8/8/8/PPP2PPP/6K1 w - - 0 1',
      'White',
      [1, 2, 3],
      2,
      'White has two solid blocks with **one big gap in the middle.** How many blocks do you count?',
      'Correct. **Two.** a2, b2, c2 is one island, f2, g2, h2 the other, **split by the empty d and e files.**',
      'Count the islands'
    ),
    l2IslandQuestion(
      'p9-black',
      '6k1/pp1pp2p/8/8/8/8/PPP2PPP/6K1 w - - 0 1',
      'Black',
      [2, 3, 4],
      3,
      "Find **every empty file** between Black's pawns. There's more than one gap.",
      'Right. **Three.** a7 and b7 together, d7 and e7 together, h7 on its own. **Three islands.**',
      'Count the islands'
    ),
    l2IslandQuestion(
      'p10-white',
      '6k1/1p1p1p1p/8/8/8/8/P1P1P1P1/6K1 w - - 0 1',
      'White',
      [2, 3, 4, 5],
      4,
      'Check every single White pawn. **Is there a neighbor on the very next file** for any of them?',
      'Right. **Four.** Every White pawn is cut off from every other one. **Worst-case structure: four one-pawn islands.**',
      'Worst case, both sides'
    ),
    l2IslandQuestion(
      'p10-black',
      '6k1/1p1p1p1p/8/8/8/8/P1P1P1P1/6K1 w - - 0 1',
      'Black',
      [2, 3, 4, 5],
      4,
      "Same idea for Black. **Check each pawn's neighboring files.**",
      "Exactly. **Four.** Black's pawns are just as scattered. **Whoever has to defend all four of these in an endgame is in serious trouble.**",
      'Worst case, both sides'
    ),
    // Najteze: pesaci se ne dodiruju, ali linije su neprekinute (a-b-c, e-f-g / f-g-h).
    l2IslandQuestion(
      'p11-white',
      '8/1kp2p1p/p5p1/1p4P1/2P2P2/1P6/P3PK2/8 w - - 0 1',
      'White',
      [1, 2, 3, 4],
      2,
      "Look at e2 and f4. **They're not directly connected, the fact that they can connect makes them one island.** Count the files, not the gaps between pawns.",
      "Right. **Two.** a2, b3, c4 on a, b, c, and e2, f4, g5 on e, f, g. e2 doesn't touch f4. **Unbroken files mean they can connect, and that makes them one island.** The empty d-file splits the two.",
      'The hardest one'
    ),
    l2IslandQuestion(
      'p11-black',
      '8/1kp2p1p/p5p1/1p4P1/2P2P2/1P6/P3PK2/8 w - - 0 1',
      'Black',
      [1, 2, 3, 4],
      2,
      "Same trick for Black. Look at c7, far from b5. **They're not directly connected, the fact that they can connect makes them one island.** Check the files.",
      'Exactly. **Two.** a6, b5, c7 on a, b, c, and f7, g6, h7 on f, g, h. c7 is nowhere near b5. **Scattered across the ranks, still two islands.** The empty d and e files split them.',
      'The hardest one'
    ),
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Treca i poslednja nova Pawny partija u drugoj turi, poslednja pre Graduation testova.
const L2_DAY_22_PAWNY_6: Lesson = {
  id: 'l2-pawny-6-game',
  level: 2,
  day: 22,
  title: 'Game vs Leo',
  endScreenTitle: 'Game over vs. Leo ({rating})',
  piece: {
    name: 'leo',
    glyph: '♟',
    movement: 'mascot',
    bannerText: 'Leo ({rating})',
    subBannerText: 'Rated 1100–1300',
  },
  intro: {
    title: 'Meet Leo',
    text: "**One more game before your two graduation tests.** Leo is the strongest yet: today's rating **{rating}**. Full game, no hints.",
  },
  introSteps: [
    {
      text: "**One more game before your two graduation tests.** Leo is the strongest yet: today's rating **{rating}**. Full game, no hints.",
      buttonText: 'Ready',
    },
  ],
  pawnyAvatar: '/opponents/leo.webp',
  opponentName: 'Leo',
  opponentTagline: 'Endgame grinder',
  pawnyAvatarFramed: true,
  // Nastavak iste (neizmerene) skale kao Pawny 4.0/5.0.
  pawnyRating: {
    fixed: 1200,
    min: 1100,
    max: 1300,
    jitter: 40,
    clampMin: 1050,
    clampMax: 1350,
    randomAtMin: 0.1,
    randomAtMax: 0,
  },
  steps: [
    {
      id: 'vs-pawny-6',
      kind: 'freePlay',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: [],
      prompt: 'Game vs Leo',
      introText: "Make your first move **whenever you're ready**.",
      hintText: '',
      doneText:
        'Last game before Graduation, done. **No puzzles, no hints, just you.** Next up: the tests.',
      freePlayMessages: [
        "Last stop before graduation. I don't hand out passes.",
        "I've seen this opening a thousand times.",
        ...L2_LEO_LINES,
      ],
    },
  ],
  endScreenButtons: L2_PAWNY_END_BUTTONS,
};

const L2_CHECKER = 'rgba(242, 53, 141, 0.45)';

// Provereno u chess.js: tip saha (broj i identitet sahova) i svi legalni odgovori.
const L2_DAY_23_DISCOVERED_CHECK: Lesson = {
  id: 'l2-d23-discovered-check',
  level: 2,
  day: 23,
  title: 'Discovered Check + Double Check',
  endScreenTitle: 'No blocks. No captures. The king moves.',
  endScreenText:
    'A discovered check lets **one piece move freely while another gives the check**. A double check does both on the same move, and **the only way out is a king move**. Every time.',
  flatProgressSegments: true,
  piece: {
    name: 'discovered check',
    glyph: '♖',
    movement: 'static',
    bannerText: 'Discovered Check',
  },
  intro: {
    title: 'Discovered check',
    text: "One piece moves, and **the piece behind it gives check**. That's a discovered check. If the moving piece checks too, it's a **double check**. **Then the king has to move.**",
  },
  introSteps: [
    {
      text: "One piece moves, and **the piece behind it gives check**: a discovered check. If the moving piece checks too, it's a **double check**. No block, no capture: **the king has to move.**",
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 1 - otkriveni sah ----------
    {
      id: 'p1-knight-opens-file',
      kind: 'puzzle',
      fen: 'r3k3/1p6/2b5/4N3/8/8/6P1/4R1K1 w - - 0 1',
      orientation: 'w',
      solution: ['e5c6'],
      prompt: 'Discovered check',
      introText:
        'Your **knight blocks your own rook** on the e-file. Behind it: **his king**. Move the knight, and **grab something on the way**.',
      // Pre poteza: top, skakac koji blokira, kralj na e-liniji, lovac kao plen.
      boardBackdrop: [
        {
          square: 'e1',
          color: 'rgba(17, 198, 209, 0.35)',
          fill: true,
          label: 'ROOK',
        },
        ...['e2', 'e3', 'e4', 'e6', 'e7'].map((square) => ({
          square,
          color: 'rgba(17, 198, 209, 0.35)',
          fill: true,
        })),
        {
          square: 'e5',
          color: 'rgba(255, 196, 0, 0.5)',
          fill: true,
          label: 'BLOCKER',
        },
        {
          square: 'e8',
          color: 'rgba(242, 53, 141, 0.45)',
          fill: true,
          label: 'KING',
        },
        {
          square: 'c6',
          color: 'rgba(242, 53, 141, 0.45)',
          fill: true,
          label: 'PRIZE',
        },
      ],
      // Posle Nxc6+: sah topom niz otvorenu e-liniju, lovac uzet.
      moveBackdrops: { 0: [] },
      quizBoardHighlight: {
        arrows: [{ from: 'e1', to: 'e8', color: 'rgba(242, 53, 141, 0.85)' }],
        squares: [
          {
            square: 'e1',
            color: 'rgba(17, 198, 209, 0.35)',
            fill: true,
            label: 'CHECK',
          },
          ...['e2', 'e3', 'e4', 'e5', 'e6', 'e7'].map((square) => ({
            square,
            color: 'rgba(17, 198, 209, 0.35)',
            fill: true,
          })),
          {
            square: 'e8',
            color: 'rgba(242, 53, 141, 0.45)',
            fill: true,
            label: 'KING',
          },
          {
            square: 'c6',
            color: 'rgba(7, 218, 99, 0.5)',
            fill: true,
            label: 'WON',
          },
        ],
      },
      moveGuides: {
        0: {
          hintText:
            'Your knight on e5 is **standing between your rook and his king**. What happens to the e-file if it moves?',
          highlight: {
            squares: [
              { square: 'e5', color: '#07DA63' },
              { square: 'e1', color: '#07DA63' },
            ],
            arrows: [{ from: 'e1', to: 'e8', color: L2_LINE }],
          },
          missTexts: [
            "Not that. **Look at your knight on e5.** It's standing between your rook and his king.",
            '**Knight takes on c6.** That opens the e-file.',
          ],
        },
      },
      doneText:
        "**Nxc6+.** The knight grabs the bishop, and leaving e5 opens the e-file. **Your rook was aimed at his king the whole time.** That's a discovered check, and you're a whole piece up.",
      hintText:
        "Not that. **Look at your knight on e5.** It's standing between your rook and his king.",
    },
    // ---------- Primer 2 - otkriveni sah koji moze da se blokira ----------
    {
      id: 'p2-bishop-on-the-diagonal',
      kind: 'puzzle',
      fen: '6k1/pb6/1n6/3N4/8/P7/B7/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['d5b6'],
      prompt: 'Discovered check, winning a piece',
      introText: "**Find White's best move.** Find a discovered check.",
      moveGuides: {
        0: {
          hintText:
            'Your bishop on a2 has been **aimed at his king the whole time**. What is in its way?',
          highlight: {
            squares: [
              { square: 'a2', color: '#07DA63' },
              { square: 'd5', color: '#07DA63' },
            ],
            arrows: [{ from: 'a2', to: 'g8', color: L2_LINE }],
          },
          missTexts: [
            'Not that. **Look at the a2 to g8 diagonal.** Your own knight is blocking it.',
            '**Knight takes on b6.**',
          ],
        },
      },
      doneText:
        "**Nxb6+.** The knight wins his knight, and your bishop checks down the a2 to g8 diagonal. One move, two jobs. Notice one thing: **this check can be blocked.** Bd5 gets in the way, and then Bxd5+ takes that bishop too. **The next three can't be blocked at all.**",
      hintText:
        'Not that. **Look at the a2 to g8 diagonal.** Your own knight is blocking it.',
    },
    // ---------- Primer 3 - dvostruki sah ----------
    {
      id: 'p3-first-double-check',
      kind: 'puzzle',
      fen: '4k2r/6p1/5b2/7r/4N3/8/7P/4R1K1 w - - 0 1',
      orientation: 'w',
      solution: ['e4f6'],
      prompt: 'Double check',
      introText: "**Find White's best move.**",
      moveGuides: {
        0: {
          hintText:
            'Your knight on e4 is **blocking your own rook**. It can also jump to a square that checks the king by itself. **Find the square that does both.**',
          highlight: {
            squares: [
              { square: 'e4', color: '#07DA63' },
              { square: 'e1', color: '#07DA63' },
              { square: 'f6', color: L2_CHECKER, fill: true },
            ],
            arrows: [{ from: 'e1', to: 'e8', color: L2_LINE }],
          },
          missTexts: [
            'Not that. **Your knight on e4 is blocking your rook.** Where can it go and check him too?',
            '**Knight takes on f6.**',
          ],
        },
      },
      doneText:
        '**Nxf6+.** The knight takes the bishop and checks from f6. Leaving e4 also opens your rook on the e-file. **Two checkers at once: double check.** No block, no capture. His king just has to run.',
      hintText:
        'Not that. **Your knight on e4 is blocking your rook.** Where can it go and check him too?',
    },
    // ---------- Primer 4 - dvostruki sah, pa dama ----------
    {
      id: 'p4-double-check-then-queen',
      kind: 'puzzle',
      fen: '6k1/3q1p1p/8/8/6N1/1p6/1P4R1/K7 w - - 0 1',
      orientation: 'w',
      // Crni igra Kf8. Posle Kh8 sledi Rg8#, to se pominje u replyText.
      solution: ['g4f6', 'g8f8', 'f6d7'],
      prompt: 'Double check, then the queen',
      introText: "**Find White's best move.**",
      moveGuides: {
        0: {
          hintText:
            'Same idea. Your knight on g4 **blocks your rook on the g-file**. Find the square where it checks the king too.',
          highlight: {
            squares: [
              { square: 'g4', color: '#07DA63' },
              { square: 'g2', color: '#07DA63' },
              { square: 'f6', color: L2_CHECKER, fill: true },
            ],
            arrows: [{ from: 'g2', to: 'g8', color: L2_LINE }],
          },
          missTexts: [
            'Not that. **Your knight is blocking the g-file.** Which jump checks him too?',
            '**Knight to f6.**',
          ],
          replyText:
            'Kf8. **Kh8 was worse: Rg8 is mate there.** Now look at where your knight landed.',
        },
        2: {
          hintText:
            'Your knight on f6 is **hitting something nothing defends**.',
          missTexts: [
            'Not that. **What is your knight on f6 attacking?**',
            '**Knight takes the queen.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Nf6+.** Double check again: the knight hits g8, the rook hits down the g-file. **Only two squares left for his king.**',
      },
      doneText:
        '**A whole queen.** The double check forced the king to move, and the same knight was already sitting on his queen.',
      hintText:
        'Not that. **Your knight is blocking the g-file.** Which jump checks him too?',
    },
    // ---------- Primer 5 - crni, samo jedan legalan odgovor ----------
    {
      id: 'p5-one-legal-reply',
      kind: 'puzzle',
      fen: '5k2/5p1p/q3pQ2/b7/6N1/7P/2P2P2/K5R1 b - - 0 1',
      orientation: 'b',
      // Posle Bc3+ beli ima samo Kb1, a Qa1 je mat.
      solution: ['a5c3', 'a1b1', 'a6a1'],
      prompt: 'Hardest: one legal reply',
      introText: "You're Black. **Find your best move.**",
      moveGuides: {
        0: {
          hintText:
            'Your bishop on a5 is **standing between your queen and his king** on the a-file. Where can it jump and check him too?',
          highlight: {
            squares: [
              { square: 'a5', color: '#07DA63' },
              { square: 'a6', color: '#07DA63' },
              { square: 'c3', color: L2_CHECKER, fill: true },
            ],
            arrows: [{ from: 'a6', to: 'a1', color: L2_LINE }],
          },
          missTexts: [
            'Not that. **Your bishop is blocking your queen on the a-file.** Find the diagonal check.',
            '**Bishop to c3.**',
          ],
          replyText: 'Kb1, forced. **Now finish it.**',
        },
        2: {
          hintText: 'Your bishop on c3 **already covers a1**.',
          missTexts: [
            'Not that. **Your queen still owns the a-file.**',
            '**Queen to a1.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Bc3+.** The bishop checks on the long diagonal, and leaving a5 opens the a-file for your queen. Double check. **He has exactly one legal move.**',
      },
      doneText:
        '**Qa1#.** The double check left him one square, and your bishop was already guarding the mating square.',
      hintText:
        'Not that. **Your bishop is blocking your queen on the a-file.** Find the diagonal check.',
    },
    // ---------- Deo 2 - mat: Nh5+ (ili Ne8+) dvostruki sah, Qg7# (chess.js + SF mat u 2) ----------
    {
      id: 'p6-mate-knight-queen',
      kind: 'puzzle',
      fen: '5r2/5pk1/5Npp/4Q3/8/8/8/5K2 w - - 0 1',
      orientation: 'w',
      solution: ['f6h5', ANY_LEGAL_REPLY, 'e5g7'],
      altMoves: { 0: ['f6e8'] },
      prompt: 'Now deliver mate',
      preStepIntro: {
        title: 'Now deliver mate',
        text: 'Same weapon, bigger prize. **Use a discovered or double check to mate the king.** Two moves each.',
        buttonText: "Let's go!",
      },
      introText:
        "**Mate in two.** Your knight is **blocking your queen's diagonal** to his king.",
      mateHighlight: true,
      moveExplanations: {
        0: '**Double check.** The knight and the queen both hit the king. **He has to move.**',
      },
      moveGuides: {
        2: {
          hintText:
            'Put your queen **right next to his king**. Your knight protects that square.',
        },
      },
      doneText:
        '**Qg7#.** The double check forced the king to move, and the queen walked in. **The knight guards her.**',
      hintText:
        'Hold on. Move the knight **with check**, and open the **e5 to g7 diagonal** at the same time.',
      hintTextAlways: true,
    },
    // ---------- Deo 2 - mat: Bf5+ dvostruki sah, Kg8 (jedini), Be6# (chess.js + SF mat u 2) ----------
    {
      id: 'p7-mate-bishop-rook',
      kind: 'puzzle',
      fen: '5b2/6pk/5p2/6p1/5r2/7B/2K5/7R w - - 0 1',
      orientation: 'w',
      solution: ['h3f5', 'h7g8', 'f5e6'],
      prompt: 'Mate with the rook behind',
      introText:
        '**Mate in two.** Your bishop is **blocking your rook** on the h-file.',
      mateHighlight: true,
      moveExplanations: {
        0: '**Double check.** Bishop on the diagonal, rook on the h-file. **Only g8 is left.**',
      },
      moveGuides: {
        2: {
          hintText:
            'Move the bishop again **with check**. Your rook still keeps the h-file shut.',
        },
      },
      doneText:
        '**Be6#.** The bishop checks, the rook keeps the h-file closed. **Nowhere to go.**',
      hintText:
        'Hold on. Move the bishop **with check**. The rook behind it checks too.',
      hintTextAlways: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

const L2_ESCAPE = 'rgba(242, 53, 141, 0.45)';

// Kviz posle mata: isti polozaj, dva imena paterna, ne ulazi u progress.
const l2NameTheMate = (
  id: string,
  fen: string,
  options: string[],
  correct: number,
  wrongText: string,
  rightText: string
): LessonStep => ({
  id,
  kind: 'quiz',
  fen,
  orientation: 'w',
  solution: ['quiz'],
  prompt: 'Name the pattern',
  introText: "You've seen this one before. **What's it called?**",
  quizOptions: options,
  quizCorrectIndex: correct,
  quizRetryOnWrong: true,
  quizExplanationWrong: wrongText,
  quizExplanation: rightText,
  doneText: rightText,
  hintText: '',
  excludeFromProgress: true,
  progressAttachToPrevious: true,
});

// Provereno u chess.js: jedini prvi potez koji forsira mat u 2, svi odgovori vode u mat.
const L2_DAY_24_MATE_IN_TWO: Lesson = {
  id: 'l2-d24-mate-in-two',
  level: 2,
  day: 24,
  title: 'Mate in Two',
  endScreenTitle: 'Same patterns. One move further.',
  endScreenText:
    'Back rank, a piece cutting off a square, a protected queen next to the king. **The patterns never changed.** You just had to **check every reply** before you played.',
  flatProgressSegments: true,
  piece: {
    name: 'mate in two',
    glyph: '♛',
    movement: 'static',
    bannerText: 'Mate in Two',
  },
  intro: {
    title: 'Mate in two',
    text: 'Mate in one is spotting a pattern. Mate in two is **calculation**: your move, every reply he has, then your mate. **Check every reply, not just the one you expect.**',
  },
  introSteps: [
    {
      text: 'Mate in one is spotting a pattern. Mate in two is **calculation**: your move, every reply he has, then your mate. **Check every reply, not just the one you expect.**',
      buttonText: 'Start calculating',
    },
  ],
  steps: [
    // ---------- Primer 1 - zadnji red, dva poteza dublje ----------
    {
      id: 'p1-back-rank-deeper',
      kind: 'puzzle',
      fen: '1r1qr1k1/p1p1bppp/2ppb3/4p1NQ/4P3/2NPB3/PPP2PPP/R4RK1 w - - 0 1',
      orientation: 'w',
      solution: ['h5h7', 'g8f8', 'h7h8'],
      prompt: 'Mate in two',
      introText: '**Find mate in two.**',
      moveGuides: {
        0: {
          hintText:
            'Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?',
          highlight: {
            squares: [
              { square: 'h5', color: '#07DA63' },
              { square: 'g5', color: '#07DA63' },
              { square: 'h7', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?',
            '**Queen takes on h7.**',
          ],
        },
        2: {
          hintText:
            'His own rook and pawns **box the king in on f8**. Where does your queen mate?',
          missTexts: [
            'Not that. The king ran to f8, and **his own pieces box him in**. Where does your queen mate?',
            '**Queen to h8.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Qxh7+.** The knight protects her. **Only one square for the king.**',
      },
      doneText:
        "**Qh8#.** That's your **Back Rank Mate**, just two moves deeper this time.",
      hintText:
        'Not that. Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?',
    },
    l2NameTheMate(
      'p1-name-the-mate',
      '1r1qrk1Q/p1p1bpp1/2ppb3/4p1N1/4P3/2NPB3/PPP2PPP/R4RK1 b - - 2 2',
      ['Back Rank Mate', 'Smothered Mate'],
      0,
      'No. Smothered Mate is a **knight** mating a king buried in his own pieces. Here the **queen** checks along the back rank.',
      '**Back Rank Mate.** King stuck on the last rank, his own pieces block the way out, and **the queen checks along that rank**.'
    ),
    // ---------- Primer 2 - dama i lovac ----------
    {
      id: 'p2-queen-bishop-battery',
      kind: 'puzzle',
      fen: '6k1/5ppp/8/7Q/2B5/7P/1r1q2P1/7K w - - 0 1',
      orientation: 'w',
      solution: ['h5f7', 'g8h8', 'f7g8'],
      // Posle Kh8 mat su i Qe8# i Qf8#.
      altMoves: { 2: ['f7e8', 'f7f8'] },
      altSolutions: [
        {
          uci: 'f7e8',
          doneText:
            '**Qe8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**',
        },
        {
          uci: 'f7f8',
          doneText:
            '**Qf8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**',
        },
      ],
      prompt: 'Queen and bishop',
      introText: '**Find mate in two.**',
      moveGuides: {
        0: {
          hintText:
            'Your bishop on c4 is **already aimed at g8**. What is in the way on f7?',
          highlight: {
            squares: [
              { square: 'h5', color: '#07DA63' },
              { square: 'c4', color: '#07DA63' },
              { square: 'f7', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. Your bishop on c4 is **already aimed at g8**. What is in the way on f7?',
            '**Queen takes on f7.**',
          ],
        },
        2: {
          hintText:
            'His own pawns box him in. **Where does your queen land, protected by the bishop?**',
          missTexts: [
            'Not that. His own pawns box him in. **Where does your queen land, protected by the bishop?**',
            '**Queen to g8.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Qxf7+.** Clears the diagonal and checks at the same time. **One legal reply.**',
      },
      doneText:
        "**Qg8#.** The bishop on c4 guards your queen, so **the king can't take her**.",
      hintText:
        'Not that. Your bishop on c4 is **already aimed at g8**. What is in the way on f7?',
    },
    // ---------- Primer 3 - skakac gura kralja na ivicu ----------
    {
      id: 'p3-knight-pushes-to-edge',
      kind: 'puzzle',
      fen: '5rk1/5pp1/2N5/8/6K1/3P4/8/3Q4 w - - 0 1',
      orientation: 'w',
      // Crni igra Kh7 (klasican Anastasia polozaj za kviz). Qh1# je mat i posle Kh8.
      solution: ['c6e7', 'g8h7', 'd1h1'],
      prompt: 'Knight check, queen on the edge',
      introText: '**Find mate in two.**',
      moveGuides: {
        0: {
          hintText:
            'Your knight can **check him and take away his escape squares** in one jump. Which square does that?',
          highlight: {
            squares: [
              { square: 'c6', color: '#07DA63' },
              { square: 'e7', color: L2_ESCAPE, fill: true },
              { square: 'h8', color: L2_ESCAPE, fill: true },
              { square: 'h7', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. Your knight can **check him and take away his escape squares** in one jump.',
            '**Knight to e7.**',
          ],
          replyText: 'Kh7. **Kh8 loses the same way.**',
        },
        2: {
          hintText:
            'His own pawns trap him on the edge. **The h-file is wide open.**',
          missTexts: [
            'Not that. His own pawns trap him on the edge. **The h-file is wide open.**',
            '**Queen to h1.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Ne7+.** He gets pushed to the edge. **Two squares, both losing.**',
      },
      doneText:
        '**Qh1#.** Your knight holds g6 and g8, his own pawn blocks g7, and **the h-file is completely open**.',
      hintText:
        'Not that. Your knight can **check him and take away his escape squares** in one jump.',
    },
    l2NameTheMate(
      'p3-name-the-mate',
      '5r2/4Nppk/8/8/6K1/3P4/8/7Q b - - 3 2',
      ['Smothered Mate', "Anastasia's Mate"],
      1,
      'No. In a Smothered Mate the **knight gives the check**. Here the knight only shuts the doors, and **the queen mates on the file**.',
      "**Anastasia's Mate.** The knight shuts the escape squares, his own pawn blocks the rest, and **the queen mates down the h-file**."
    ),
    // ---------- Primer 4 - lovac sece g7 ----------
    {
      id: 'p4-bishop-cuts-off',
      kind: 'puzzle',
      fen: '1r3r2/5pk1/4b1p1/6B1/5R2/4K3/7R/8 w - - 0 1',
      orientation: 'w',
      solution: ['g5f6', 'g7g8', 'h2h8'],
      prompt: 'The quiet check',
      introText: '**Find mate in two.**',
      moveGuides: {
        0: {
          hintText:
            'This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**',
          highlight: {
            squares: [
              { square: 'g5', color: '#07DA63' },
              { square: 'g7', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**',
            '**Bishop to f6.**',
          ],
        },
        2: {
          hintText: 'He went to g8. **Your rook on h2 owns the whole h-file.**',
          missTexts: [
            'Not that. **Your rook on h2 owns the whole h-file.**',
            '**Rook to h8.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Bf6+.** Quiet-looking check. Your rook on f4 protects the bishop, and **from f6 it keeps watching g7**. One square left for the king.',
      },
      doneText: '**Rh8#.** The bishop holds g7, the rook mates on the file.',
      hintText:
        'Not that. This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**',
    },
    // ---------- Primer 5 - zrtva dame, pesak matira ----------
    {
      id: 'p5-queen-sac-pawn-mates',
      kind: 'puzzle',
      fen: 'r5k1/5pbp/6p1/8/4P2P/q1p3P1/P1Qn4/K7 b - - 0 1',
      orientation: 'b',
      solution: ['a3b2', 'c2b2', 'c3b2'],
      prompt: 'Hardest: give up the queen',
      introText: "You're Black. **Find mate in two.**",
      moveGuides: {
        0: {
          hintText:
            "Hardest one. **It starts with giving up your queen.** Find the check he's forced to take.",
          highlight: {
            squares: [
              { square: 'a3', color: '#07DA63' },
              { square: 'c3', color: '#07DA63' },
            ],
          },
          missTexts: [
            "Not that. **It starts with giving up your queen.** Find the check he's forced to take.",
            '**Queen to b2.**',
          ],
        },
        2: {
          hintText: 'His queen took yours. **Look what still hits b2.**',
          missTexts: [
            'Not that. **Look what still hits b2.**',
            '**Pawn takes on b2.**',
          ],
        },
      },
      moveExplanations: {
        0: "**Qb2+.** His king can't take, your c3 pawn guards b2. **He has to take with the queen.**",
      },
      doneText:
        '**cxb2#.** A pawn mates. Your knight covers b1, his own pawn blocks a2, and **your bishop on g7 guards the pawn**.',
      hintText:
        "Not that. **It starts with giving up your queen.** Find the check he's forced to take.",
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

const L2_RACE_PAWN = 'rgba(7, 218, 99, 0.45)';
const L2_RACE_KING = 'rgba(255, 199, 0, 0.35)';

// Prognoza pre trke: ko pobedjuje, pa ponovo dok ne pogodi. Ne ulazi u progress.
const l2RaceQuestion = (
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  introText: string,
  correct: number,
  wrongText: string,
  rightText: string
): LessonStep => ({
  id,
  kind: 'quiz',
  fen,
  orientation,
  solution: ['quiz'],
  prompt: 'Predict the race',
  introText,
  quizOptions: ['White', 'Black', 'Draw'],
  quizCorrectIndex: correct,
  quizRetryOnWrong: true,
  quizExplanationWrong: wrongText,
  quizExplanation: rightText,
  doneText: rightText,
  hintText: '',
  excludeFromProgress: true,
});

const l2RaceSquares = (squares: string[], color = L2_RACE_PAWN) =>
  squares.map((square) => ({ square, color, fill: true }));

// Provereno: chess.js (legalnost linija) + Stockfish 18 u browseru (P2/P3 0.00 na dubini 60+).
const L2_DAY_25_PAWN_RACES: Lesson = {
  id: 'l2-d25-pawn-races',
  level: 2,
  day: 25,
  title: 'Pawn Races',
  endScreenTitle: 'Count it. Then look again.',
  endScreenText:
    "A race is calculation, not instinct. **Count the moves, see who queens first**, then check the position with both queens on the board. And sometimes the fastest way to win is to **give up a pawn on purpose. That's a breakthrough.**",
  flatProgressSegments: true,
  piece: {
    name: 'pawn races',
    glyph: '♙',
    movement: 'static',
    bannerText: 'Pawn Races',
  },
  intro: {
    title: 'Pawn races',
    text: 'Both sides push, and the kings are too far away to help. **Count the moves each pawn needs.** The side to move often wins. Then check one more thing: **what happens once both queens are on the board.**',
  },
  introSteps: [
    {
      text: 'Both sides push, and the kings are too far away to help. **Count the moves each pawn needs.** The side to move often wins. Then check one more thing: **what happens once both queens are on the board.**',
      buttonText: 'Start racing',
    },
  ],
  steps: [
    // ---------- Primer 1 - prosto brojanje ----------
    l2RaceQuestion(
      'p1-predict',
      '7k/7p/8/8/8/8/P7/K7 w - - 0 1',
      'w',
      'Both sides just push. White to move. **Who wins?**',
      0,
      'Count it out. White needs **5 moves** with the double step, and so does Black. **Who moves first?**',
      '**White.** Same number of moves, and White moves first, so **White queens one tempo sooner**.'
    ),
    {
      id: 'p1-play',
      requireExactPromotion: true,
      nonQueenPromotionText:
        'Legal, and maybe not even bad. **Always take the strongest piece: the Queen.**',
      kind: 'puzzle',
      fen: '7k/7p/8/8/8/8/P7/K7 w - - 0 1',
      orientation: 'w',
      solution: [
        'a2a4',
        'h7h5',
        'a4a5',
        'h5h4',
        'a5a6',
        'h4h3',
        'a6a7',
        'h3h2',
        'a7a8q',
      ],
      prompt: 'Simple count',
      introText: '**Now play it out.**',
      moveGuides: {
        0: {
          hintText: 'Use the **double step**. Every tempo counts.',
          highlight: { squares: l2RaceSquares(['a2', 'h7']) },
          missTexts: [
            'Not that. **Push the a-pawn two squares.** Every tempo counts.',
            '**a4.**',
          ],
        },
      },
      missTexts: [
        'Not that. **Keep pushing the a-pawn.**',
        '**Push the a-pawn.**',
      ],
      doneText:
        '**a8=Q+.** You queen first, with check. He has to deal with the check, and **your queen already covers h1**.',
      hintText: 'Not that. **Keep pushing the a-pawn.**',
    },
    // ---------- Primer 2 - zamka: crni prvi, a remi ----------
    l2RaceQuestion(
      'p2-predict',
      '8/8/6k1/6p1/P7/8/1K6/8 b - - 0 1',
      'b',
      "You're Black, and it's your move. Count the moves. **Who wins?**",
      2,
      'Black needs **4 moves**, White needs **4 too**. Black moves first and queens one move sooner. **Does that actually win?**',
      '**Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything. **Counting tells you who queens first. Not who wins.**'
    ),
    {
      id: 'p2-play',
      requireExactPromotion: true,
      nonQueenPromotionText:
        'Legal, and maybe not even bad. **Always take the strongest piece: the Queen.**',
      kind: 'puzzle',
      fen: '8/8/6k1/6p1/P7/8/1K6/8 b - - 0 1',
      orientation: 'b',
      // Linija se zavrsava belim a8=Q, posle toga je 0.00.
      solution: [
        'g5g4',
        'a4a5',
        'g4g3',
        'a5a6',
        'g3g2',
        'a6a7',
        'g2g1q',
        'a7a8q',
      ],
      prompt: 'The trap',
      introText: "You're Black. **Now play it out.**",
      moveGuides: {
        0: {
          hintText: 'Push the g-pawn. **Every tempo counts.**',
          highlight: {
            squares: [
              ...l2RaceSquares(['g5', 'a4']),
              ...l2RaceSquares(['g6', 'b2'], L2_RACE_KING),
            ],
          },
          missTexts: ['Not that. **Push the g-pawn.**', '**g4.**'],
        },
      },
      missTexts: [
        'Not that. **Keep pushing the g-pawn.**',
        '**Push the g-pawn.**',
      ],
      doneText:
        "Both queens are on. **Equal material, nothing to force.** That's the trap: you queened first and still only got a draw.",
      hintText: 'Not that. **Keep pushing the g-pawn.**',
    },
    // ---------- Primer 3 - ista zamka, prvo razmena ----------
    l2RaceQuestion(
      'p3-predict',
      '8/5k2/1p6/6pp/PP6/7P/8/K7 w - - 0 1',
      'w',
      'This one starts with a trade. White to move. **Who wins?**',
      2,
      "White trades on a5 first. Then **White's a-pawn races Black's g-pawn**. Count from there, and don't stop at who queens first.",
      "**Draw again.** After the trade, both sides queen almost together. **Same trap as before:** finishing the count isn't the same as knowing who wins."
    ),
    {
      id: 'p3-play',
      requireExactPromotion: true,
      nonQueenPromotionText:
        'Legal, and maybe not even bad. **Always take the strongest piece: the Queen.**',
      kind: 'puzzle',
      fen: '8/5k2/1p6/6pp/PP6/7P/8/K7 w - - 0 1',
      orientation: 'w',
      // Linija se zavrsava crnim g1=Q+, posle toga je 0.00.
      solution: [
        'a4a5',
        'b6a5',
        'b4a5',
        'g5g4',
        'a5a6',
        'g4g3',
        'a6a7',
        'g3g2',
        'a7a8q',
        'g2g1q',
      ],
      prompt: 'Trade first, then race',
      introText: '**Now play it out.**',
      moveGuides: {
        0: {
          hintText: 'Start with the **trade on a5**.',
          highlight: { squares: l2RaceSquares(['a4', 'b4', 'b6']) },
          missTexts: ['Not that. **Start with the trade: a5.**', '**a5.**'],
        },
        2: {
          hintText: '**Take back on a5.**',
          missTexts: [
            'Not that. **Take back on a5.**',
            '**b-pawn takes on a5.**',
          ],
        },
      },
      // Provereno: i ovi potezi drze remi, samo nisu trka koju vezbamo.
      otherTypeMoves: {
        4: [
          {
            uci: 'h3g4',
            message:
              "That draws too. **This one's about the race.** Push the a-pawn.",
          },
        ],
        8: [
          { uci: 'a1b2', message: 'That draws too. **Queen first.**' },
          { uci: 'a1a2', message: 'That draws too. **Queen first.**' },
        ],
      },
      missTexts: [
        'Not that. **Keep pushing the a-pawn.**',
        '**Push the a-pawn.**',
      ],
      doneText:
        'Both queens are on, and his came **with check**. Still nothing to force. **Dead equal.**',
      hintText: 'Not that. **Keep pushing the a-pawn.**',
    },
    // ---------- Primer 4 - proboj belog ----------
    l2RaceQuestion(
      'p4-predict',
      '7k/8/1p6/pP5p/P1P5/8/K7/8 w - - 0 1',
      'w',
      'White is about to **give up a pawn on purpose**. White to move. **Who wins?**',
      0,
      "White has **only one pawn move** here. It looks like it just loses a pawn. **It doesn't.**",
      "**White wins.** That's a **pawn breakthrough**: c5 gives up a pawn to open the road for **b6**. Nothing stops the b-pawn after that."
    ),
    {
      id: 'p4-play',
      requireExactPromotion: true,
      nonQueenPromotionText:
        'Legal, and maybe not even bad. **Always take the strongest piece: the Queen.**',
      kind: 'puzzle',
      fen: '7k/8/1p6/pP5p/P1P5/8/K7/8 w - - 0 1',
      orientation: 'w',
      solution: ['c4c5', 'b6c5', 'b5b6', 'h5h4', 'b6b7', 'h4h3', 'b7b8q'],
      prompt: 'Breakthrough',
      introText: '**Now play it out.**',
      moveGuides: {
        0: {
          hintText: 'Your only pawn move is the one. **Give it up.**',
          highlight: {
            squares: [
              ...l2RaceSquares(['a4', 'b5', 'c4']),
              ...l2RaceSquares(['a5', 'b6'], L2_RACE_KING),
            ],
          },
          missTexts: [
            'Not that. **Sacrifice a pawn to open the way.**',
            '**c5.**',
          ],
        },
        2: {
          hintText: 'His b-pawn is gone. **Nothing guards b6 now.**',
          missTexts: ['Not that. **Push to b6.**', '**b6.**'],
        },
      },
      moveExplanations: {
        0: "**c5.** He took. Now look: **his pawns on a5 and c5 can't touch b6.**",
      },
      // Provereno: i dalje dobija, samo sporije.
      otherTypeMoves: {
        0: [
          {
            uci: 'a2b3',
            message: 'That still wins, slower. **Find the breakthrough.**',
          },
          {
            uci: 'a2b2',
            message: 'That still wins, slower. **Find the breakthrough.**',
          },
        ],
      },
      missTexts: [
        'Not that. **Keep pushing the b-pawn.**',
        '**Push the b-pawn.**',
      ],
      doneText:
        "**b8=Q+.** One pawn given up, one queen made. **That's a breakthrough.**",
      hintText: 'Not that. **Keep pushing the b-pawn.**',
    },
    // ---------- Primer 5 - proboj crnog ----------
    l2RaceQuestion(
      'p5-predict',
      '7k/8/1p6/pPp2p1p/P1P2Pp1/2K3P1/8/8 b - - 0 1',
      'b',
      "You're Black, **three pawns against two** on the kingside. Black to move. **Who wins?**",
      1,
      "Black has a push that **gives up a pawn on purpose**, to drag White's g-pawn off g3. **Look again.**",
      '**Black wins.** Another **breakthrough**: h4 lures the g3 pawn away, and **your g-pawn gets a clear road**.'
    ),
    {
      id: 'p5-play',
      requireExactPromotion: true,
      nonQueenPromotionText:
        'Legal, and maybe not even bad. **Always take the strongest piece: the Queen.**',
      kind: 'puzzle',
      fen: '7k/8/1p6/pPp2p1p/P1P2Pp1/2K3P1/8/8 b - - 0 1',
      orientation: 'b',
      solution: ['h5h4', 'g3h4', 'g4g3', 'c3d2', 'g3g2', 'd2e2', 'g2g1q'],
      prompt: 'Hardest: breakthrough for Black',
      introText: "You're Black. **Now play it out.**",
      moveGuides: {
        0: {
          hintText: 'Give up a pawn to **drag his g-pawn off g3**.',
          highlight: {
            squares: [
              ...l2RaceSquares(['f5', 'g4', 'h5']),
              ...l2RaceSquares(['f4', 'g3'], L2_RACE_KING),
            ],
          },
          missTexts: [
            'Not that. **Which push drags his g-pawn away?**',
            '**h4.**',
          ],
        },
        2: {
          hintText: '**g3 is empty.** Nothing stands in front of your g-pawn.',
          missTexts: ['Not that. **Push the g-pawn.**', '**g3.**'],
        },
      },
      moveExplanations: {
        0: '**h4.** He took. **g3 is empty now.**',
      },
      // Provereno: i dalje dobija, samo sporije.
      otherTypeMoves: {
        0: [
          {
            uci: 'h8h7',
            message: 'That still wins, slower. **Find the breakthrough.**',
          },
          {
            uci: 'h8g7',
            message: 'That still wins, slower. **Find the breakthrough.**',
          },
        ],
      },
      missTexts: [
        'Not that. **Keep pushing the g-pawn.**',
        '**Push the g-pawn.**',
      ],
      doneText:
        "**g1=Q.** You gave up a pawn, and **his king was never close enough**. Breakthrough, from Black's side this time.",
      hintText: 'Not that. **Keep pushing the g-pawn.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Provereno: chess.js (svi legalni odgovori) + Stockfish 18 (svaka odbrana gubi).
// Deflection: natpisi na tabli (odvlacenje, plen, osvojen plen).
const L2_DEFL_PRIZE = 'rgba(255, 196, 0, 0.5)';
const l2Deflection = (square: string) => ({
  square,
  color: 'rgba(242, 53, 141, 0.45)',
  fill: true,
  label: 'DEFLECTION',
});
const l2Prize = (square: string) => ({
  square,
  color: L2_DEFL_PRIZE,
  fill: true,
  label: 'PRIZE',
});
const l2PrizeWon = (square: string) => ({
  square,
  color: 'rgba(7, 218, 99, 0.55)',
  fill: true,
  label: 'PRIZE!',
});

const L2_DAY_26_DEFLECTION: Lesson = {
  id: 'l2-d26-deflection',
  level: 2,
  day: 26,
  title: 'Deflection',
  endScreenTitle: 'Find the only defender. Then move it.',
  endScreenText:
    'Every time, one piece was **the only thing holding something together**. A check, a pawn push, a sacrifice: **make it leave, then take what it guarded.**',
  flatProgressSegments: true,
  piece: {
    name: 'deflection',
    glyph: '♜',
    movement: 'static',
    bannerText: 'Deflection',
  },
  intro: {
    title: 'Deflection',
    text: '**Force a defender away from its post**, usually with a check, then take what it was guarding. Ask one question: **what is this piece the only defender of?**',
  },
  introSteps: [
    {
      text: '**Force a defender away from its post**, usually with a check, then take what it was guarding. Ask one question: **what is this piece the only defender of?**',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 0 - vodjeni primer, potez po potez ----------
    {
      id: 'p0-worked-example',
      kind: 'puzzle',
      fen: '1k6/1Pr5/K1nR1p2/4p3/4P3/4BP2/8/8 w - - 0 1',
      orientation: 'w',
      // Mat u 2 (Stockfish). Na Rd8+ crni moze i Rc8, posle toga bxc8=Q#.
      solution: ['d6d8', 'c6d8', 'e3a7'],
      prompt: 'Worked example',
      introText:
        "Let's walk through this one together. **Find the defender first.** His knight on c6 guards two squares: **a7 and d8**. Your bishop wants a7. Follow the arrow.",
      showSolutionArrowUpfront: true,
      quizBoardHighlightUpfront: true,
      excludeFromProgress: true,
      moveGuides: {
        0: {
          hintText:
            'Check him on **d8**. The knight is the only piece that can take.',
          highlight: {
            squares: [
              { square: 'c6', color: L2_ESCAPE, fill: true, label: 'DEFENDER' },
              {
                square: 'a7',
                color: L2_DEFL_PRIZE,
                fill: true,
                label: 'PRIZE',
              },
              { square: 'd8', color: 'rgba(255, 199, 0, 0.35)', fill: true },
              { square: 'e3', color: '#07DA63' },
            ],
          },
          missTexts: ['Not that. **Follow the arrow: Rd8+.**', '**Rd8+.**'],
          replyText:
            'He took with the knight. **Look what the knight just left behind: a7.**',
        },
        2: {
          hintText: 'Your bishop can reach a7 now. **Nobody guards it.**',
          missTexts: [
            'Not that. **Follow the arrow: bishop to a7.**',
            '**Ba7#.**',
          ],
        },
      },
      moveBackdrops: {
        0: [l2Deflection('d8'), l2Prize('a7')],
        2: [l2PrizeWon('a7')],
      },
      moveExplanations: {
        0: '**Rd8+.** Your rook checks on the back rank. Blocking with Rc8 runs straight into bxc8=Q mate. **Taking with the knight is his only real try.**',
      },
      doneText:
        '**Ba7#.** The knight guarded a7, your check dragged it to d8, and the bishop walked in. Your king and b7 pawn cover the rest. **Now you find them.**',
      hintText: 'Not that. **Follow the arrow: Rd8+.**',
    },
    // ---------- Primer 1 - pesak sahom odvlaci kralja ----------
    {
      id: 'p1-pawn-checks',
      kind: 'puzzle',
      fen: '5r2/pp2k1pp/8/3P4/5R2/1P6/6PP/6K1 w - - 0 1',
      orientation: 'w',
      // Crni igra Ke8. Svih 5 odgovora na d6+ gubi (Stockfish -5.9 do -6.4).
      solution: ['d5d6', 'e7e8', 'd6d7', 'e8d7', 'f4f8'],
      prompt: 'Drag the king away',
      introText: "**Find White's best move.**",
      moveGuides: {
        0: {
          hintText:
            'Your passed pawn can **check the king twice in a row**. Keep checking until he has to let go of f8.',
          highlight: {
            squares: [
              { square: 'd5', color: '#07DA63' },
              { square: 'f8', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            "Not that. **Your d-pawn can check the king.** What's he defending?",
            '**d6+.**',
          ],
          replyText: 'Ke8. **Still guarding f8.** Check him again.',
        },
        2: {
          hintText: '**Push again, with check.**',
          missTexts: ['Not that. **One more pawn check.**', '**d7+.**'],
        },
        4: {
          hintText: '**f8 has no defender.**',
          missTexts: [
            'Not that. **Nobody guards f8 anymore.**',
            '**Rook takes on f8.**',
          ],
        },
      },
      // Posle prvog tacnog poteza: DEFLECTION i PRIZE, posle uzimanja PRIZE!.
      moveBackdrops: {
        0: [l2Deflection('d6'), l2Prize('f8')],
        2: [l2Deflection('d7'), l2Prize('f8')],
        4: [l2PrizeWon('f8')],
      },
      moveExplanations: {
        0: '**d6+.** He has to answer the check first.',
        2: '**d7+.** He took the pawn, and **f8 is on its own now**.',
      },
      doneText:
        '**A whole rook for a pawn.** The checks dragged his king off f8. Any square he picked after d6+ loses the same way.',
      hintText:
        "Not that. **Your d-pawn can check the king.** What's he defending?",
    },
    // ---------- Primer 2 - skakac branilac ----------
    {
      id: 'p2-knight-defender',
      kind: 'puzzle',
      fen: '3rkr2/1R3pp1/2p1b2p/3n4/2B5/Q1q5/P4PPP/5RK1 w - - 0 1',
      orientation: 'w',
      solution: ['b7e7', 'd5e7', 'a3c3'],
      prompt: 'A knight defender',
      introText: "**Find White's best move.**",
      moveGuides: {
        0: {
          hintText:
            'Your queen wants c3, and **a knight guards it**. Can you force that knight to move?',
          highlight: {
            squares: [
              { square: 'b7', color: '#07DA63' },
              { square: 'd5', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. **The knight on d5 guards c3.** Make it move first.',
            '**Re7+.**',
          ],
        },
        2: {
          hintText: '**c3 is wide open now.**',
          missTexts: [
            'Not that. **Nothing guards his queen now.**',
            '**Queen takes on c3.**',
          ],
        },
      },
      // Posle prvog tacnog poteza: DEFLECTION i PRIZE, posle uzimanja PRIZE!.
      moveBackdrops: {
        0: [l2Deflection('e7'), l2Prize('c3')],
        2: [l2PrizeWon('c3')],
      },
      moveExplanations: {
        0: '**Re7+.** Only the knight could deal with this check. **It had to take.**',
      },
      doneText:
        '**His queen falls.** The knight was the only defender, and your check pulled it away.',
      hintText: 'Not that. **The knight on d5 guards c3.** Make it move first.',
    },
    // ---------- Primer 3 - top branilac, crni ----------
    {
      id: 'p3-rook-defender',
      kind: 'puzzle',
      fen: '3qr1k1/5pp1/1p4bp/8/3Q4/5P2/P1P3PP/R2R3K b - - 0 2',
      orientation: 'b',
      // Beli igra Rxe1. Qg1 gubi damu takodje (Stockfish -4.35).
      solution: ['e8e1', 'd1e1', 'd8d4'],
      prompt: 'Check the defender away',
      introText: "You're Black. **Find your best move.**",
      moveGuides: {
        0: {
          hintText:
            'Your queen is staring at d4. **Something defends it.** Find the check that removes it.',
          highlight: {
            squares: [
              { square: 'e8', color: '#07DA63' },
              { square: 'd1', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. **The rook on d1 guards his queen.** Check it away.',
            '**Re1+.**',
          ],
        },
        2: {
          hintText: '**d4 has no defender now.**',
          missTexts: [
            'Not that. **Nothing guards his queen now.**',
            '**Queen takes on d4.**',
          ],
        },
      },
      // Posle prvog tacnog poteza: DEFLECTION i PRIZE, posle uzimanja PRIZE!.
      moveBackdrops: {
        0: [l2Deflection('e1'), l2Prize('d4')],
        2: [l2PrizeWon('d4')],
      },
      moveExplanations: {
        0: "**Re1+.** His rook had to take. Blocking with the queen on g1 loses her too: **you'd just take it with check.**",
      },
      doneText:
        '**Queen for a rook.** The d1 rook was the only defender, and one check pulled it off the file.',
      hintText: 'Not that. **The rook on d1 guards his queen.** Check it away.',
    },
    // ---------- Primer 4 - zrtva topa odvlaci kralja ----------
    {
      id: 'p4-rook-sac',
      kind: 'puzzle',
      fen: '1k1r4/2q1Q1p1/4p2p/1P3p2/6n1/6P1/5P1P/R5K1 w - - 0 2',
      orientation: 'w',
      // Crni igra Kxa8. Posle Kb7 sledi Ra7+ i mat u 6 (Stockfish).
      solution: ['a1a8', 'b8a8', 'e7c7'],
      prompt: 'Sacrifice the rook',
      introText: "**Find White's best move.**",
      moveGuides: {
        0: {
          hintText:
            'His king is **the only defender of his queen**. What if you gave up your rook to move it?',
          highlight: {
            squares: [
              { square: 'a1', color: '#07DA63' },
              { square: 'c7', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. **His king is the only thing guarding c7.**',
            '**Ra8+.**',
          ],
        },
        2: {
          hintText: '**His king left c7 behind.**',
          missTexts: [
            'Not that. **Nothing guards his queen now.**',
            '**Queen takes on c7.**',
          ],
        },
      },
      // Posle prvog tacnog poteza: DEFLECTION i PRIZE, posle uzimanja PRIZE!.
      moveBackdrops: {
        0: [l2Deflection('a8'), l2Prize('c7')],
        2: [l2PrizeWon('c7')],
      },
      moveExplanations: {
        0: "**Ra8+.** A real sacrifice. He took. If he'd run to b7 instead, **Ra7+ does the same job again**.",
      },
      doneText:
        '**Rook for a queen.** You gave up the rook on purpose, and the king had to leave his queen.',
      hintText: 'Not that. **His king is the only thing guarding c7.**',
    },
    // ---------- Primer 5 - dva topa, samo jedan moze ----------
    {
      id: 'p5-doubled-rooks',
      kind: 'puzzle',
      fen: 'rr4k1/5ppp/8/p1R5/P7/7P/Qq3PP1/5BK1 w - - 0 1',
      orientation: 'w',
      solution: ['c5c8', 'b8c8', 'a2b2'],
      prompt: 'Hardest: two rooks, one defender',
      introText: "**Find White's best move.**",
      moveGuides: {
        0: {
          hintText:
            'Two rooks on the back rank, **only one of them can move**. Which one guards b2?',
          highlight: {
            squares: [
              { square: 'c5', color: '#07DA63' },
              { square: 'b8', color: L2_ESCAPE, fill: true },
              { square: 'b2', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. **Which rook really guards b2?** Make it leave.',
            '**Rc8+.**',
          ],
        },
        2: {
          hintText: '**b2 has no defender now.**',
          missTexts: [
            'Not that. **Nothing guards his queen now.**',
            '**Queen takes on b2.**',
          ],
        },
      },
      // Posle prvog tacnog poteza: DEFLECTION i PRIZE, posle uzimanja PRIZE!.
      moveBackdrops: {
        0: [l2Deflection('c8'), l2Prize('b2')],
        2: [l2PrizeWon('b2')],
      },
      moveExplanations: {
        0: '**Rc8+.** The a8 rook is stuck behind b8, so **only b8 could answer**. It took, and left b2 behind.',
      },
      doneText:
        '**His queen falls.** Two rooks looked like two defenders. **Only one could move, and you pulled it away.**',
      hintText: 'Not that. **Which rook really guards b2?** Make it leave.',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Double Attack, pokazni primer: boje za napadaca i kralja.
const L2_DA_ME = 'rgba(17, 198, 209, 0.35)';
const L2_DA_KING = 'rgba(242, 53, 141, 0.45)';

// Provereno: chess.js (svi legalni odgovori) + Stockfish 18 (najbolji potez, P6 mat u 5).
const L2_DAY_28_DOUBLE_ATTACK: Lesson = {
  id: 'l2-d28-double-attack',
  level: 2,
  day: 27,
  title: 'Double Attack',
  endScreenTitle: 'One move. Two threats.',
  endScreenText:
    'He only gets to answer one. Watch for **knight forks, rooks on open lines, queens on two diagonals**. And sometimes a double attack is **the first move of a mate**.',
  flatProgressSegments: true,
  piece: {
    name: 'double attack',
    glyph: '♞',
    movement: 'static',
    bannerText: 'Double Attack',
  },
  intro: {
    title: 'Double attack',
    text: 'A double attack is **one move, two threats**. He can only answer one. Knights do it best, any piece can. **A double attack with check is the hardest to escape.**',
  },
  introSteps: [
    {
      text: 'A double attack is **one move, two threats**. He can only answer one. Knights do it best, any piece can. **A double attack with check is the hardest to escape.**',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 1 - skakac, sah i top ----------
    {
      id: 'p1-knight-check-rook',
      moveGlyphs: { 0: '!' },
      kind: 'puzzle',
      fen: '8/p1p5/k3rbp1/4n3/4N3/2P2P2/PP2K3/6R1 w - - 0 1',
      orientation: 'w',
      // Crni bira Kb6/Kb5/Ka5, Nxe6 uzima topa u sva tri slucaja.
      solution: ['e4c5', ANY_LEGAL_REPLY, 'c5e6'],
      prompt: 'Knight fork with check',
      introText:
        'Watch your **knight on e4**. Jump it to **c5**: from there it hits **his king** and **his rook** at once.',
      // Pokazni primer: ko napada, ko je kralj, ko je plen.
      boardBackdrop: [
        { square: 'e4', color: L2_DA_ME, fill: true, label: 'KNIGHT' },
        { square: 'c5', color: L2_DA_ME, fill: true },
        { square: 'a6', color: L2_DA_KING, fill: true, label: 'KING' },
        { square: 'e6', color: L2_DEFL_PRIZE, fill: true, label: 'PRIZE' },
      ],
      // Posle Nc5+: strelice od skakaca do oba cilja.
      moveHighlightHoldMs: 2600,
      moveHighlights: {
        0: {
          arrows: [
            { from: 'c5', to: 'a6', color: 'rgba(242, 53, 141, 0.85)' },
            { from: 'c5', to: 'e6', color: 'rgba(255, 196, 0, 0.9)' },
          ],
          squares: [
            { square: 'a6', color: L2_DA_KING, fill: true, label: 'CHECK' },
            { square: 'e6', color: L2_DEFL_PRIZE, fill: true, label: 'PRIZE' },
          ],
        },
      },
      moveBackdrops: {
        0: [
          { square: 'c5', color: L2_DA_ME, fill: true, label: 'FORK' },
          { square: 'e6', color: L2_DEFL_PRIZE, fill: true, label: 'PRIZE' },
        ],
        2: [l2PrizeWon('e6')],
      },
      moveGuides: {
        0: {
          hintText: 'Jump your knight to **c5**.',
          missTexts: ['Not that. **Knight to c5.**', '**Nc5+.**'],
          replyText: 'He had to move the king. **Now cash in.**',
          // Kralj pobegao, skakac i dalje gadja topa.
          replyHighlight: {
            arrows: [{ from: 'c5', to: 'e6', color: 'rgba(255, 196, 0, 0.9)' }],
            squares: [
              {
                square: 'e6',
                color: L2_DEFL_PRIZE,
                fill: true,
                label: 'PRIZE',
              },
            ],
          },
        },
        2: {
          hintText: 'Your knight on c5 is **still hitting the rook**.',
          missTexts: [
            'Not that. **Take the rook.**',
            '**Knight takes on e6.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Nc5+.** One knight, two targets: **check on the king** and **a hit on the rook**. He has to answer the check first.',
      },
      doneText:
        "**A whole rook.** One move, two threats. That's a double attack.",
      hintText: 'Jump your knight to **c5**.',
      hintTextAlways: true,
    },
    // ---------- Primer 2 - isto, crni ----------
    {
      id: 'p2-knight-check-bishop',
      moveGlyphs: { 0: '!' },
      kind: 'puzzle',
      fen: '8/p5k1/1p3p2/8/1PB3n1/6P1/P5KP/8 b - - 0 1',
      orientation: 'b',
      // Beli bira bilo koji od 5 poteza kraljem, lovac na c4 pada svaki put.
      solution: ['g4e3', ANY_LEGAL_REPLY, 'e3c4'],
      prompt: 'Same fork, from Black',
      introText: "You're Black. **Find your best move.**",
      moveGuides: {
        0: {
          hintText:
            'Your knight on g4 can **check the king on g2** and hit his bishop on c4 at the same time.',
          highlight: {
            squares: [
              { square: 'g4', color: '#07DA63' },
              { square: 'g2', color: L2_ESCAPE, fill: true },
              { square: 'c4', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. **Which knight jump checks g2 and hits c4?**',
            '**Ne3+.**',
          ],
          replyText: 'His king moved. **The bishop is still hanging.**',
        },
        2: {
          hintText: 'Your knight on e3 is **hitting the bishop on c4**.',
          missTexts: [
            'Not that. **Take the bishop.**',
            '**Knight takes on c4.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Ne3+.** Check first, and the knight **already hits c4**. Same idea as before, from the other side.',
      },
      doneText:
        '**A free bishop.** Wherever his king went, nothing was guarding c4.',
      hintText: 'Not that. **Which knight jump checks g2 and hits c4?**',
    },
    // ---------- Primer 3 - skakac bez saha ----------
    {
      id: 'p3-knight-no-check',
      kind: 'puzzle',
      fen: '1r4k1/p5pp/4pp2/b2pN3/3P3P/4P3/P4PP1/2R3K1 w - - 0 1',
      orientation: 'w',
      // Crni igra Rc8 (Stockfish: Ne7+ onda +6, Nxa5? Rxc1+ -5.75). Najbolji spas crnog je Bd2.
      solution: ['e5c6', 'b8c8', 'c6e7', 'g8f7', 'e7c8'],
      altMoves: { 4: ['c1c8'] },
      moveGlyphs: { 0: '!', 2: '!' },
      prompt: 'Fork without check',
      introText: "**Find White's best move.**",
      otherTypeMoves: {
        2: [
          {
            uci: 'c6a5',
            glyph: '?',
            message:
              '**Nxa5?** Greedy. **Rxc1+** and your rook is gone. Look for a check first.',
          },
        ],
      },
      moveGuides: {
        0: {
          hintText:
            'No check this time. Find the square where your knight **hits two pieces that cannot protect each other**.',
          highlight: {
            squares: [
              { square: 'e5', color: '#07DA63' },
              { square: 'b8', color: L2_ESCAPE, fill: true },
              { square: 'a5', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: [
            'Not that. **Which knight jump hits both b8 and a5?**',
            '**Nc6.**',
          ],
          replyText:
            'He moved the rook to c8. **Careful:** look at that rook before you grab anything.',
        },
        2: {
          hintText:
            'Your knight can **check the king and hit the rook on c8** in one jump.',
          highlight: {
            squares: [
              { square: 'c6', color: '#07DA63' },
              { square: 'g8', color: L2_ESCAPE, fill: true },
              { square: 'c8', color: L2_ESCAPE, fill: true },
            ],
          },
          missTexts: ['Not that. **Find the knight check.**', '**Ne7+.**'],
        },
        4: {
          hintText: '**The rook on c8 is hanging.**',
          missTexts: [
            'Not that. **The rook on c8 is hanging.**',
            '**Take on c8.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Nc6!** The knight hits **the rook and the bishop** at once.',
        2: '**Ne7+!** Check, and the knight **hits the rook on c8**. A second fork.',
      },
      doneText:
        '**A whole rook.** Two forks in a row: rook and bishop, then king and rook. His best try was **Bd2** right after Nc6, hitting your rook. Even then you stand better.',
      hintText: 'Not that. **Which knight jump hits both b8 and a5?**',
    },
    // ---------- Primer 4 - top po otvorenoj liniji ----------
    {
      id: 'p4-rook-fork',
      moveGlyphs: { 0: '!' },
      kind: 'puzzle',
      fen: 'r1r1n3/pb5k/1p5p/3PB3/8/P7/1P4PP/R4R1K w - - 0 1',
      orientation: 'w',
      // Crni bira Kg8/Kg6/Ng7, Rxb7 dobija u sva tri slucaja (Stockfish +4).
      solution: ['f1f7', ANY_LEGAL_REPLY, 'f7b7'],
      prompt: 'Rook fork, win it back',
      introText:
        "**Find White's best move.** You're **down a piece** here. Win it back.",
      moveGuides: {
        0: {
          hintText:
            'The **f-file is wide open**. Where does your rook land with check and line up with something on the same rank?',
          highlight: {
            squares: [
              { square: 'f1', color: '#07DA63' },
              { square: 'b7', color: L2_ESCAPE, fill: true },
            ],
            arrows: [{ from: 'f1', to: 'f7', color: L2_LINE }],
          },
          missTexts: ['Not that. **Use the open f-file.**', '**Rf7+.**'],
          replyText:
            'He dealt with the check. **The 7th rank is still yours.**',
        },
        2: {
          hintText:
            'Your rook on f7 is **looking straight down the 7th rank**.',
          missTexts: [
            'Not that. **Take the bishop.**',
            '**Rook takes on b7.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Rf7+.** Check on the king, and the rook **lines up with the bishop on b7**.',
      },
      doneText:
        '**Piece back.** You started a piece down. **The fork is what won it back.**',
      hintText: 'Not that. **Use the open f-file.**',
    },
    // ---------- Primer 5 - dama na dve dijagonale ----------
    {
      id: 'p5-queen-two-diagonals',
      moveGlyphs: { 0: '!' },
      kind: 'puzzle',
      fen: 'r2qk1nr/2p2ppp/p3p3/8/1BnP4/2N1PQ2/PP3PPP/R1B1K2R w - - 0 1',
      orientation: 'w',
      solution: ['f3c6', 'd8d7', 'c6a8'],
      prompt: 'Queen on two diagonals',
      introText: "**Find White's best move.**",
      moveGuides: {
        0: {
          hintText:
            'Your queen can **check along one diagonal** and sit on another one pointing at his rook.',
          highlight: {
            squares: [
              { square: 'f3', color: '#07DA63' },
              { square: 'e8', color: L2_ESCAPE, fill: true },
              { square: 'a8', color: L2_ESCAPE, fill: true },
            ],
            arrows: [
              { from: 'c6', to: 'e8', color: L2_LINE },
              { from: 'c6', to: 'a8', color: L2_LINE },
            ],
          },
          missTexts: [
            'Not that. **Find the queen check that also looks at a8.**',
            '**Qc6+.**',
          ],
        },
        2: {
          hintText: '**The a8 rook is still on your diagonal.**',
          missTexts: ['Not that. **Take the rook.**', '**Queen takes on a8.**'],
        },
      },
      moveExplanations: {
        0: '**Qc6+.** His only legal move is to block with the queen. **Your queen is still looking at a8.**',
      },
      doneText:
        '**Qxa8+.** A whole rook, **with check again**. He never got a move to save it.',
      hintText: 'Not that. **Find the queen check that also looks at a8.**',
    },
    // ---------- Primer 6 - najtezi: mat u 5 ----------
    {
      id: 'p6-mate-in-five',
      moveGlyphs: { 0: '!' },
      kind: 'puzzle',
      fen: '2r2r2/3q1p1k/p3p3/3PpP1p/1Pp1P1n1/P1P4Q/2B5/3R2RK w - - 0 1',
      orientation: 'w',
      // Mat u 5 (Stockfish). 1.Rxg4 je takodje mat u 5, ali nije ideja ove lekcije.
      solution: [
        'h3h5',
        'g4h6',
        'h5h6',
        'h7h6',
        'd1d2',
        'd7e7',
        'd2h2',
        'e7h4',
        'h2h4',
      ],
      prompt: 'Hardest: double attack into mate',
      introText:
        "Hardest one. **Find White's best move.** It's forced mate if you find the idea.",
      otherTypeMoves: {
        0: [
          {
            uci: 'g1g4',
            message:
              "That's also mate in five. **This lesson starts with the queen.** Find the queen check.",
          },
        ],
      },
      moveGuides: {
        0: {
          hintText:
            'Your queen on h3 is **lined up with his king on h7**. What if you take the pawn in the way, with check?',
          highlight: {
            squares: [
              { square: 'h3', color: '#07DA63' },
              { square: 'h7', color: L2_ESCAPE, fill: true },
            ],
            arrows: [{ from: 'h3', to: 'h7', color: L2_LINE }],
          },
          missTexts: [
            'Not that. **Open the h-file, with check.**',
            '**Queen takes on h5.**',
          ],
          replyText: 'He blocked with the knight. **Now tear it open.**',
        },
        2: {
          hintText: 'Give the queen back. **Take on h6, with check.**',
          missTexts: [
            'Not that. **Sacrifice the queen on h6.**',
            '**Queen takes on h6.**',
          ],
          replyText:
            'His king had to take. **Now bring a rook to the h-file.**',
        },
        4: {
          hintText:
            'Your d1 rook can **reach the h-file in two moves**. Start with d2.',
          missTexts: [
            'Not that. **Get a rook to the h-file.**',
            '**Rook to d2.**',
          ],
          replyText: 'Nothing stops it. **Check him on the h-file.**',
        },
        6: {
          hintText: '**Rook to h2, with check.**',
          missTexts: ['Not that. **Check on the h-file.**', '**Rh2+.**'],
          replyText: 'He blocked with the queen. **Finish it.**',
        },
        8: {
          hintText: '**Take the queen on h4.** That is mate.',
          missTexts: ['Not that. **Take on h4.**', '**Rxh4#.**'],
        },
      },
      moveExplanations: {
        0: '**Qxh5+.** Check, and the **h-file is open now**.',
        2: '**Qxh6+.** The queen goes, and his king is **dragged out to h6**.',
        4: '**Rd2.** Quiet, and **every answer loses**. The rook is coming to h2.',
        6: '**Rh2+.** Only a block is left.',
      },
      doneText:
        '**Rxh4#.** One check opened the file, one sacrifice pulled the king out, and the rook did the rest.',
      hintText: 'Not that. **Open the h-file, with check.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Day 29 - Box method (top i kralj protiv kralja) ----------
const L2_BOX_CUT = 'rgba(17, 198, 209, 0.28)';
const L2_BOX_CHECK = 'rgba(242, 53, 141, 0.35)';
const L2_BOX_KING = 'rgba(7, 218, 99, 0.45)';
const L2_BOX_ARROW = 'rgba(7, 218, 99, 0.85)';
const L2_BOX_THREAT_ARROW = 'rgba(242, 53, 141, 0.85)';
const L2_BOX_WRONG =
  "Might not be a bad move. **We're drilling one exact method right now.** Play the highlighted move.";

// Ceo red (rank) obojen, natpis na jednom polju.
const l2BoxRank = (
  rank: number,
  label: string,
  color = L2_BOX_CUT,
  labelFile = 'h'
) =>
  ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((file) => ({
    square: `${file}${rank}`,
    color,
    fill: true,
    ...(file === labelFile ? { label } : {}),
  }));

// "I 'L' you": oba kralja obojena, strelica od belog do crnog (skakacev skok).
// Red koji top drzi je u boardBackdrop, pa ovde samo kraljevi.
const l2BoxL = (white: string, black: string) => ({
  squares: [
    { square: white, color: L2_BOX_KING, fill: true },
    { square: black, color: L2_BOX_KING, fill: true, label: 'L' },
  ],
  arrows: [{ from: white, to: black, color: L2_BOX_ARROW }],
});

// Linija je provedena kroz chess.js (37 polu-poteza, mat na kraju). Crni igra
// Dragutinovu skriptu, ne najbolju odbranu; jedini prisilan odgovor je pretposlednji Kb8.
const l2BoxStep = (
  step: Partial<LessonStep> &
    Pick<LessonStep, 'id' | 'prompt' | 'solution' | 'doneText'>
): LessonStep => ({
  kind: 'puzzle',
  fen: '8/8/4k3/8/8/8/4K3/R7 w - - 0 1',
  orientation: 'w',
  introText: '',
  hintText: L2_BOX_WRONG,
  hintTextAlways: true,
  missTexts: [L2_BOX_WRONG],
  suggestSolutionMoves: true,
  ...step,
});

const L2_DAY_29_BOX_METHOD: Lesson = {
  id: 'l2-d29-box-method',
  level: 2,
  day: 28,
  title: 'The One-Rook Mate',
  endScreenTitle: 'Box closed.',
  endScreenText:
    "Four pictures, every time: **the L approach, the face-off, the rook switching sides** when it's attacked, and **handing over the move** when you can't advance. That's the whole technique. Next lesson, you run it yourself.",
  flatProgressSegments: true,
  piece: {
    name: 'box method',
    glyph: '♜',
    movement: 'static',
    bannerText: 'The One-Rook Mate',
  },
  intro: {
    title: 'The One-Rook Mate',
    text: "King and rook against a lone king always wins. **Your rook cuts off a rank or a file. Your king walks in to shrink the space.** Four pictures do all the work here: the knight's-move approach, the face-off, the rook switching sides when it's attacked, and handing over the move when you can't advance. Watch for all four. You'll see each one more than once.",
  },
  introSteps: [
    {
      text: "King and rook against a lone king always wins. **Your rook cuts off a rank or a file. Your king walks in to shrink the space.** Four pictures do all the work here: the knight's-move approach, the face-off, the rook switching sides when it's attacked, and handing over the move when you can't advance. Watch for all four. You'll see each one more than once.",
      buttonText: 'Start!',
    },
  ],
  steps: [
    // ---------- Deo 1 - kutija i prvo "L" ----------
    l2BoxStep({
      id: 'box-1-cut-off',
      prompt: 'Build the box',
      introText: 'Play each move as it shows up. **Drag it, or tap it below.**',
      solution: ['a1a5', 'e6d6', 'e2d3', 'd6e6', 'd3d4', 'e6f6'],
      moveExplanations: {
        0: "**Ra5.** The rook seals off the whole 5th rank. The king can't cross it. **That's the box.**",
        2: '**Kd3.** Now the king walks in.',
        4: "**Kd4.** See the shape between the kings? **A knight's jump. An L.**",
      },
      moveGuides: {
        0: {
          replyText: 'Kd6. **Nowhere to go except deeper into the box.**',
        },
        2: {
          replyText:
            "Ke6. Won't retreat. **Retreat and the rook shrinks the box another row.**",
        },
      },
      moveBackdrops: { 0: l2BoxRank(5, 'CUT OFF') },
      moveHighlights: {
        4: l2BoxL('d4', 'e6'),
      },
      doneText:
        "Kf6. Running from the face-off. **It knows what's coming if it stays.**",
    }),
    // ---------- Deo 2 - "L" do suocavanja ----------
    l2BoxStep({
      id: 'box-2-l-approach',
      boardBackdrop: l2BoxRank(5, 'CUT OFF'),
      continuesGame: true,
      fen: '8/8/5k2/R7/3K4/8/8/8 w - - 6 4',
      introText: 'Keep making **the L**.',
      prompt: "I 'L' you",
      preStepIntro: {
        title: "I 'L' you with my King",
        text: "See the shape between the two kings? **That's a knight's jump. An L.** Keep making that shape, one step at a time, until the kings end up face to face. **That face-off is the next picture you need to remember.**",
        diagramFen: '8/8/4k3/R7/3K4/8/8/8 b - - 5 3',
        diagramMarks: {
          squares: [
            { square: 'd4', color: L2_BOX_KING },
            { square: 'e6', color: L2_BOX_KING, label: 'L' },
            ...l2BoxRank(5, 'CUT OFF', L2_BOX_CUT, 'f'),
          ],
          arrows: [{ from: 'd4', to: 'e6', color: L2_BOX_ARROW }],
        },
        buttonText: 'Got it!',
      },
      solution: ['d4e4', 'f6g6', 'e4f4', 'g6h6', 'f4g4', 'h6g6'],
      moveExplanations: {
        0: '**Ke4.** Same shape, new square.',
        2: '**Kf4.**',
        4: '**Kg4.**',
      },
      moveGuides: {
        0: { replyText: 'Kg6. Still running.' },
        2: { replyText: "Kh6. **Corner's getting close.**" },
      },
      moveHighlights: {
        0: l2BoxL('e4', 'f6'),
        2: l2BoxL('f4', 'g6'),
        4: l2BoxL('g4', 'h6'),
      },
      quizBoardHighlight: {
        squares: [
          { square: 'g4', color: L2_BOX_KING, fill: true },
          { square: 'g5', color: L2_BOX_CHECK, fill: true, label: 'FACE-OFF' },
          { square: 'g6', color: L2_BOX_KING, fill: true },
        ],
        arrows: [],
      },
      doneText: 'Kg6. Out of room. **This is the face-off.**',
    }),
    // ---------- Deo 3 - bocni sah i nazad na "L" ----------
    l2BoxStep({
      id: 'box-3-face-off',
      boardBackdrop: l2BoxRank(5, 'CUT OFF'),
      moveBackdrops: { 0: l2BoxRank(6, 'CUT OFF') },
      continuesGame: true,
      fen: '8/8/6k1/R7/6K1/8/8/8 w - - 12 7',
      introText: 'Face-off on the board. **Time for the side check.**',
      prompt: 'Face to face',
      preStepIntro: {
        title: 'Face to face',
        text: "Kings lined up, one square apart, same file or rank. **Whenever you see this picture, it's time for a side check.** It pushes the king down another row.",
        diagramFen: '8/8/6k1/R7/6K1/8/8/8 w - - 12 7',
        diagramMarks: {
          squares: [
            { square: 'g4', color: L2_BOX_KING },
            { square: 'g6', color: L2_BOX_KING },
            { square: 'g5', color: L2_BOX_CHECK, label: 'FACE-OFF' },
            ...l2BoxRank(5, 'CUT OFF', L2_BOX_CUT, 'c'),
          ],
          arrows: [{ from: 'a5', to: 'a6', color: L2_BOX_ARROW }],
        },
        buttonText: 'Got it!',
      },
      solution: [
        'a5a6',
        'g6f7',
        'g4g5',
        'f7e7',
        'g5f5',
        'e7d7',
        'f5e5',
        'd7c7',
        'e5d5',
        'c7b7',
      ],
      moveExplanations: {
        0: '**Ra6+.** Side check. **Down you go.**',
        2: '**Kg5.** Here we go again.',
        4: '**Kf5.**',
        6: '**Ke5.**',
        8: '**Kd5.**',
      },
      moveGuides: {
        0: {
          replyText: 'Kf7. Forced back a row. **The box just got smaller.**',
        },
        2: { replyText: 'Ke7.' },
        4: { replyText: 'Kd7.' },
        6: { replyText: 'Kc7.' },
      },
      moveHighlights: {
        0: { squares: l2BoxRank(6, 'CHECK', L2_BOX_CHECK), arrows: [] },
        2: l2BoxL('g5', 'f7'),
        4: l2BoxL('f5', 'e7'),
        6: l2BoxL('e5', 'd7'),
        8: l2BoxL('d5', 'c7'),
      },
      quizBoardHighlight: {
        squares: [
          { square: 'a6', color: L2_BOX_CHECK, fill: true, label: 'ATTACKED' },
          { square: 'b7', color: L2_BOX_CHECK, fill: true },
        ],
        arrows: [{ from: 'b7', to: 'a6', color: 'rgba(242, 53, 141, 0.85)' }],
      },
      doneText: "Kb7. Not running anymore. **It's going after your rook.**",
    }),
    // ---------- Deo 4 - top menja stranu ----------
    l2BoxStep({
      id: 'box-4-switch-sides',
      boardBackdrop: l2BoxRank(6, 'CUT OFF'),
      continuesGame: true,
      fen: '8/1k6/R7/3K4/8/8/8/8 w - - 22 12',
      introText: '**Your rook is attacked.** Switch sides.',
      prompt: 'Rook switches sides',
      preStepIntro: {
        title: 'Rook switches sides',
        text: 'Rook under attack? **It just slides to the far end of the same line it is already holding.** Same cutoff. Zero risk.',
        diagramFen: '8/1k6/R7/3K4/8/8/8/8 w - - 22 12',
        diagramMarks: {
          squares: [
            { square: 'a6', color: L2_BOX_CHECK, label: 'ATTACKED' },
            { square: 'b7', color: L2_BOX_CHECK },
            { square: 'h6', color: L2_BOX_KING },
            ...l2BoxRank(6, 'CUT OFF', L2_BOX_CUT, 'e'),
          ],
          arrows: [
            { from: 'b7', to: 'a6', color: L2_BOX_THREAT_ARROW },
            { from: 'a6', to: 'h6', color: L2_BOX_ARROW },
          ],
        },
        buttonText: 'Got it!',
      },
      solution: ['a6h6', 'b7c7'],
      moveGlyphs: { 0: '!' },
      moveExplanations: {
        0: "**Rh6!** Rook's safe. **The box didn't move an inch.**",
      },
      moveHighlights: {
        0: {
          squares: [{ square: 'h6', color: L2_BOX_KING, fill: true }],
          arrows: [{ from: 'a6', to: 'h6', color: L2_BOX_ARROW }],
        },
      },
      // Crni kralj sada pravi "L" nama, oznaceno magentom.
      quizBoardHighlight: {
        squares: [
          { square: 'c7', color: L2_BOX_CHECK, fill: true },
          { square: 'd5', color: L2_BOX_CHECK, fill: true, label: 'L' },
        ],
        arrows: [{ from: 'c7', to: 'd5', color: L2_BOX_THREAT_ARROW }],
      },
      doneText:
        "Kc7. Smart. **Making sure you can't play the L move this time.**",
    }),
    // ---------- Deo 5 - predaj potez, pa mat ----------
    l2BoxStep({
      id: 'box-5-hand-over',
      boardBackdrop: l2BoxRank(6, 'CUT OFF'),
      moveBackdrops: {
        6: l2BoxRank(7, 'CUT OFF'),
        12: l2BoxRank(8, 'MATE', L2_BOX_CHECK),
      },
      continuesGame: true,
      fen: '8/2k5/7R/3K4/8/8/8/8 w - - 24 13',
      introText: '**No L move available.** Hand over the move.',
      prompt: 'Hand over the move',
      preStepIntro: {
        title: 'Hand over the move',
        text: "Aha. Now he's the one putting you in the L shape. That's your cue to **pass the move**. Next turn he has to step into the opposition, or into your L shape. Exactly what you want.",
        diagramFen: '8/2k5/7R/3K4/8/8/8/8 w - - 24 13',
        diagramMarks: {
          squares: [
            { square: 'c7', color: L2_BOX_CHECK },
            { square: 'd5', color: L2_BOX_CHECK, label: 'L' },
            { square: 'g6', color: L2_BOX_KING, label: 'PASS' },
            ...l2BoxRank(6, 'CUT OFF', L2_BOX_CUT, 'b'),
          ],
          arrows: [
            { from: 'c7', to: 'd5', color: L2_BOX_THREAT_ARROW },
            { from: 'h6', to: 'g6', color: L2_BOX_ARROW },
          ],
        },
        buttonText: 'Got it!',
      },
      solution: [
        'h6g6',
        'c7b7',
        'd5c5',
        'b7a7',
        'c5b5',
        'a7b7',
        'g6g7',
        'b7b8',
        'b5c6',
        'b8a8',
        'c6b6',
        'a8b8',
        'g7g8',
      ],
      moveGlyphs: { 0: '!' },
      moveExplanations: {
        0: "**Rg6!** That's the pass. **Watch what it walks into.**",
        2: "**Kc5.** L move's back on.",
        4: '**Kb5.**',
        6: '**Rg7+.** You know this picture by now.',
        8: '**Kc6.**',
        10: '**Kb6.**',
      },
      moveGuides: {
        0: {
          replyText: 'Kb7. Had to move somewhere. **Right back into range.**',
        },
        2: { replyText: 'Ka7.' },
        4: {
          replyText: "Kb7. Last row's getting close. **Nowhere left to hide.**",
        },
        6: { replyText: 'Kb8. One row from the edge.' },
        8: { replyText: 'Ka8.' },
        10: { replyText: 'Kb8. **Only square left.**' },
      },
      moveHighlights: {
        0: {
          squares: [
            { square: 'g6', color: L2_BOX_KING, fill: true, label: 'PASS' },
          ],
          arrows: [{ from: 'h6', to: 'g6', color: L2_BOX_ARROW }],
        },
        2: l2BoxL('c5', 'b7'),
        4: l2BoxL('b5', 'a7'),
        6: { squares: l2BoxRank(7, 'CHECK', L2_BOX_CHECK), arrows: [] },
        8: l2BoxL('c6', 'b8'),
        10: l2BoxL('b6', 'a8'),
      },
      quizBoardHighlight: {
        squares: [{ square: 'b8', color: L2_BOX_CHECK, fill: true }],
        arrows: [],
      },
      doneText: "**Rg8#.** That's the technique. **Start to finish.**",
    }),
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Lessons 2 Day 30 - ista linija kao Day 29 (37 polu-poteza, proverena u chess.js), korisnik igra sam.
const L2_ROOK_TRY_WRONG =
  "That's OK. **You're still winning.** We're learning one exact technique here. **Follow the method.**";
const L2_ROOK_TRY_L_HINT = "**Make the L.** A knight's jump from his king.";
const L2_ROOK_TRY_SIDE_HINT =
  '**Kings face to face.** Time for the side check.';
const l2FaceOff = (white: string, gap: string, black: string) => ({
  squares: [
    { square: white, color: L2_BOX_KING, fill: true },
    { square: gap, color: L2_BOX_CHECK, fill: true, label: 'FACE-OFF' },
    { square: black, color: L2_BOX_KING, fill: true },
  ],
  arrows: [],
});

const L2_DAY_30_ROOK_MATE_PRACTICE: Lesson = {
  id: 'l2-d30-rook-mate-practice',
  level: 2,
  day: 29,
  title: 'Rook Mate: Try It Yourself',
  endScreenTitle: 'Congrats!',
  endScreenText: 'You just delivered a checkmate!',
  flatProgressSegments: true,
  piece: {
    name: 'rook mate',
    glyph: '♜',
    movement: 'static',
    bannerText: 'Rook Mate: Try It Yourself',
  },
  intro: {
    title: 'Try it yourself',
    text: 'Same position as last lesson. **Same method, this time you play it.** Box, L, face-off, switch sides, hand over the move. Stuck? **Hint 1** shows the piece, **Hint 2** shows the move.',
  },
  introSteps: [
    {
      title: 'Try it yourself',
      text: 'Same position as last lesson. **Same method, this time you play it.** Box, L, face-off, switch sides, hand over the move. Stuck? **Hint 1** shows the piece, **Hint 2** shows the move.',
      buttonText: "Let's Start",
    },
  ],
  steps: [
    {
      id: 'rook-try-full-line',
      kind: 'puzzle',
      fen: '8/8/4k3/8/8/8/4K3/R7 w - - 0 1',
      orientation: 'w',
      prompt: 'Deliver the mate',
      introText:
        'Your rook and king against the lone king. **Cut it off, box it in, finish it.**',
      solution: [
        'a1a5',
        'e6d6',
        'e2d3',
        'd6e6',
        'd3d4',
        'e6f6',
        'd4e4',
        'f6g6',
        'e4f4',
        'g6h6',
        'f4g4',
        'h6g6',
        'a5a6',
        'g6f7',
        'g4g5',
        'f7e7',
        'g5f5',
        'e7d7',
        'f5e5',
        'd7c7',
        'e5d5',
        'c7b7',
        'a6h6',
        'b7c7',
        'h6g6',
        'c7b7',
        'd5c5',
        'b7a7',
        'c5b5',
        'a7b7',
        'g6g7',
        'b7b8',
        'b5c6',
        'b8a8',
        'c6b6',
        'a8b8',
        'g7g8',
      ],
      hintText: L2_ROOK_TRY_WRONG,
      hintTextAlways: true,
      wrongMoveBlunderTexts: {
        hangs: 'That hangs the rook. **No rook, no mate.** Try another move.',
        stalemate:
          "That's **stalemate**. No check, and no legal move left. **A draw, not a win.** Try another move.",
      },
      moveBackdrops: {
        0: l2BoxRank(5, 'CUT OFF'),
        12: l2BoxRank(6, 'CUT OFF'),
        30: l2BoxRank(7, 'CUT OFF'),
        36: l2BoxRank(8, 'MATE', L2_BOX_CHECK),
      },
      moveHighlights: {
        4: l2BoxL('d4', 'e6'),
        6: l2BoxL('e4', 'f6'),
        8: l2BoxL('f4', 'g6'),
        10: l2BoxL('g4', 'h6'),
        12: { squares: l2BoxRank(6, 'CHECK', L2_BOX_CHECK), arrows: [] },
        14: l2BoxL('g5', 'f7'),
        16: l2BoxL('f5', 'e7'),
        18: l2BoxL('e5', 'd7'),
        20: l2BoxL('d5', 'c7'),
        22: {
          squares: [{ square: 'h6', color: L2_BOX_KING, fill: true }],
          arrows: [{ from: 'a6', to: 'h6', color: L2_BOX_ARROW }],
        },
        24: {
          squares: [
            { square: 'g6', color: L2_BOX_KING, fill: true, label: 'PASS' },
          ],
          arrows: [{ from: 'h6', to: 'g6', color: L2_BOX_ARROW }],
        },
        26: l2BoxL('c5', 'b7'),
        28: l2BoxL('b5', 'a7'),
        30: { squares: l2BoxRank(7, 'CHECK', L2_BOX_CHECK), arrows: [] },
        32: l2BoxL('c6', 'b8'),
        34: l2BoxL('b6', 'a8'),
      },
      moveExplanations: {
        0: "**Cut off.** The 5th rank is sealed. **That's the box.**",
        2: '**Kd3.** King walks in.',
        4: "**I 'L' you.** Knight's jump between the kings.",
        6: '**L** again.',
        8: '**L.**',
        10: '**L.**',
        12: '**Side check.** Down a row.',
        14: '**L.**',
        16: '**L.**',
        18: '**L.**',
        20: '**L.**',
        22: '**Rook switches sides.** Same box, zero risk.',
        24: '**Hand over the move.** He has to walk into it.',
        26: "**L** move's back on.",
        28: '**L.**',
        30: '**Side check.** One row left.',
        32: '**L.**',
        34: '**L.**',
      },
      moveGlyphs: { 22: '!', 24: '!' },
      moveGuides: {
        0: { hintText: '**Cut it off first.** Which rank can your rook seal?' },
        2: { hintText: '**Bring your king in.** Toward the box.' },
        4: { hintText: L2_ROOK_TRY_L_HINT },
        6: { hintText: L2_ROOK_TRY_L_HINT },
        8: { hintText: L2_ROOK_TRY_L_HINT },
        10: {
          hintText: L2_ROOK_TRY_L_HINT,
          replyText: 'Kg6. **Face-off. Opposition.** You know what comes next.',
          replyHighlight: l2FaceOff('g4', 'g5', 'g6'),
        },
        12: { hintText: L2_ROOK_TRY_SIDE_HINT },
        14: { hintText: L2_ROOK_TRY_L_HINT },
        16: { hintText: L2_ROOK_TRY_L_HINT },
        18: { hintText: L2_ROOK_TRY_L_HINT },
        20: {
          hintText: L2_ROOK_TRY_L_HINT,
          replyText: "Kb7. **Your rook's attacked.**",
          replyHighlight: {
            squares: [
              {
                square: 'a6',
                color: L2_BOX_CHECK,
                fill: true,
                label: 'ATTACKED',
              },
              { square: 'b7', color: L2_BOX_CHECK, fill: true },
            ],
            arrows: [{ from: 'b7', to: 'a6', color: L2_BOX_THREAT_ARROW }],
          },
        },
        22: {
          hintText:
            "**Rook's attacked.** Slide it along the same line, far away.",
          replyText: "Kc7. **He's making the L now.** No L move for you.",
          replyHighlight: {
            squares: [
              { square: 'c7', color: L2_BOX_CHECK, fill: true },
              { square: 'd5', color: L2_BOX_CHECK, fill: true, label: 'L' },
            ],
            arrows: [{ from: 'c7', to: 'd5', color: L2_BOX_THREAT_ARROW }],
          },
        },
        24: {
          hintText:
            '**No L move.** Shift the rook one square. Hand over the move.',
        },
        26: { hintText: L2_ROOK_TRY_L_HINT },
        28: {
          hintText: L2_ROOK_TRY_L_HINT,
          replyText: 'Kb7. **Face-off. Opposition.**',
          replyHighlight: l2FaceOff('b5', 'b6', 'b7'),
        },
        30: { hintText: L2_ROOK_TRY_SIDE_HINT },
        32: { hintText: L2_ROOK_TRY_L_HINT },
        34: {
          hintText: L2_ROOK_TRY_L_HINT,
          replyText: 'Kb8. **Face-off.** Last row.',
          replyHighlight: l2FaceOff('b6', 'b7', 'b8'),
        },
        36: { hintText: '**Finish it.** Side check on the last row.' },
      },
      quizBoardHighlight: {
        squares: [{ square: 'b8', color: L2_BOX_CHECK, fill: true }],
        arrows: [],
      },
      doneText: '**Rg8#.** No script on the board. **Your technique.**',
    },
  ],
  endScreenButtons: [
    { label: 'Repeat Lesson', action: 'repeat' },
    { label: 'Done', action: 'done' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Lessons 2 Day 31 - Graduation 2.0, Test 1. Pozicije iz izvornih lekcija, provereno Stockfish-om.
const L2_GRAD_EMPTY = '8/8/8/8/8/8/8/8 w - - 0 1';

// Board pitanje u testu: cela linija (do mata ili dobijenog materijala), bodovana kao puzzle.
const l2GradBoard = (
  id: string,
  prompt: string,
  fen: string,
  orientation: 'w' | 'b',
  solution: string[],
  introText: string,
  wrongText: string,
  doneText: string,
  extra: Partial<LessonStep> = {}
): LessonStep => ({
  id,
  kind: 'puzzle',
  fen,
  orientation,
  solution,
  prompt,
  introText,
  hintText: wrongText,
  hintTextAlways: true,
  doneText,
  ...extra,
});

const l2GradQuiz = (
  id: string,
  prompt: string,
  fen: string,
  introText: string,
  quizOptions: string[],
  quizCorrectIndex: number,
  quizExplanation: string,
  quizExplanationWrong: string,
  extra: Partial<LessonStep> = {}
): LessonStep => ({
  id,
  kind: 'quiz',
  fen,
  orientation: 'w',
  solution: ['quiz'],
  prompt,
  introText,
  quizOptions,
  quizCorrectIndex,
  quizExplanation,
  quizExplanationWrong,
  autoAdvanceOnCorrect: true,
  doneText: '',
  hintText: '',
  ...extra,
});

const L2_DAY_31_GRADUATION_TEST_1: Lesson = {
  id: 'l2-d31-graduation-test-1',
  level: 2,
  day: 30,
  title: 'Graduation 2.0: Test 1',
  flatProgressSegments: true,
  piece: {
    name: 'everything so far',
    glyph: '🎓',
    movement: 'static',
    bannerText: 'Graduation 2.0 · Test 1',
  },
  intro: {
    title: 'Graduation Test 1 of 2',
    text: 'Everything from Course 2 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.',
  },
  introSteps: [
    {
      title: 'Graduation Test 1 of 2',
      text: 'Everything from Course 2 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.',
      buttonText: 'Start test',
    },
  ],
  steps: [
    // Q1
    l2GradQuiz(
      'q1-what-is-smothered',
      'Smothered mate',
      L2_GRAD_EMPTY,
      'What actually makes a mate **smothered**?',
      [
        'Two rooks mate the king',
        'Its own pieces block every escape',
        "The king hasn't moved yet",
      ],
      1,
      "Right. **Its own pieces box it in.** That's why a knight can mate from a square the king can't even touch.",
      "Smothered mate means **the king's own pieces trap it** with no legal escape square. Then a knight mates from right next to it."
    ),
    // Q2 - Smothered Mate, Primer 1
    l2GradBoard(
      'q2-smothered-mate',
      'Smothered mate',
      '6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1',
      'w',
      ['h6f7'],
      "The king's already smothered by its own pieces. **Find mate in one.**",
      'Not mate yet. **The rook and both pawns already block every escape square.** Your knight just needs the right square.',
      "**Nf7#.** No square to run, nothing to block with. **That's smothered mate.**"
    ),
    // Q3 - Decoy: The Outside Passed Pawn, Primer 1 (FEN iz lekcije, crni na potezu)
    l2GradQuiz(
      'q3-outside-passer-win',
      'Outside passed pawn',
      '8/8/4k3/P5p1/6P1/4K3/8/8 b - - 0 1',
      "White's a-pawn has nothing left in front of it. **Win or Draw?**",
      ['Win', 'Draw'],
      0,
      "Right. **Win.** That a-pawn has nobody left to stop it, and **chasing it costs Black's king everything.**",
      "This is a **Win**. Count Black's king's round trip to stop the a-pawn. **By the time it gets back, White's king has already cleaned up.**"
    ),
    // Q4 - Decoy: The Outside Passed Pawn, Primer 2
    l2GradQuiz(
      'q4-outside-passer-draw',
      'Outside passed pawn',
      '8/8/4k3/6p1/6P1/4K3/8/8 w - - 0 1',
      'Same shape as the last position. **Win or Draw?**',
      ['Win', 'Draw'],
      1,
      'Right. **Draw.** Both pawns are stuck facing each other. **No outside passed pawn** to pull a king away.',
      "This is a **Draw**. Neither pawn is passed, so **there's nothing to decoy either king with.**"
    ),
    // Q5 - Pawn Races, Primer 2
    l2GradQuiz(
      'q5-race-counting-trap',
      'Pawn race',
      '8/8/6k1/6p1/P7/8/1K6/8 b - - 0 1',
      '**Black to move.** Count the moves to promotion for both pawns. Who wins the race?',
      ['White', 'Black', 'Draw'],
      2,
      'Right. **Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything.',
      "It's a **Draw**. Black does queen first. **Counting tells you who queens first. Not who wins.** White queens right after."
    ),
    // Q6
    l2GradQuiz(
      'q6-what-is-passed',
      'Passed pawn',
      L2_GRAD_EMPTY,
      'A pawn is **passed** when...',
      [
        "It's on the 6th rank",
        "It's defended by a pawn",
        'No enemy pawn ahead on its file or the files next to it',
      ],
      2,
      'Right. **Check its own file and both neighbors.** Nothing there, nothing stops it.',
      "A pawn is passed when **no enemy pawn on its file or either neighboring file** can block or capture it. Rank and support don't matter."
    ),
    // Q7 - Passed Pawn, Primer 7
    l2GradBoard(
      'q7-push-with-tempo',
      'Passed pawn',
      '8/1r3kp1/3p1p1p/3P4/4P2P/R4P2/p5P1/5K2 b - - 0 1',
      'b',
      ['b7b1', ANY_LEGAL_REPLY, 'a2a1q', 'a3a1', 'b1a1'],
      '**Black to move.** You know this pawn is passed. Now push it home. Tip: **look for a move that gives check first.**',
      "That doesn't give check. **White gets time to deal with the a-pawn.** A move that forces the king to react buys the pawn its tempo.",
      "**Rxa1.** The pawn cost White its rook. **That's the tempo paying off.**",
      {
        // Promocija samo u damu, ostalo je greska.
        requireExactPromotion: true,
        nonQueenPromotionText:
          'Wrong piece. **Always promote to the strongest piece you can: the Queen.**',
        moveExplanations: {
          0: "**Rb1+.** Check first. **White's king has to answer you.**",
        },
        moveGuides: {
          2: { wrongText: '**Push the pawn.** Your rook already covers a1.' },
          4: { wrongText: '**Take back on a1.**' },
        },
      }
    ),
    // Q8 - Pawn Islands, Primer 7
    l2GradQuiz(
      'q8-islands-white',
      'Pawn islands',
      '6k1/1ppp1pp1/8/8/8/8/P1P1P3/6K1 w - - 0 1',
      'How many **pawn islands** does White have?',
      ['2', '3', '4', '5'],
      1,
      'Right. **3.** a2, c2 and e2, each cut off by an empty file.',
      "It's **3**. Every White pawn here is cut off from the others by a gap. **Check each one.**"
    ),
    // Q9 - Pawn Islands, Primer 9
    l2GradQuiz(
      'q9-islands-black',
      'Pawn islands',
      '6k1/pp1pp2p/8/8/8/8/PPP2PPP/6K1 w - - 0 1',
      "Same idea, Black's side this time. How many **pawn islands** does Black have?",
      ['1', '2', '3'],
      2,
      'Right. **3.** a7-b7, d7-e7, and h7 on its own.',
      "It's **3**. Find every empty file between Black's pawns. **There's more than one gap.**"
    ),
    // Q10
    l2GradQuiz(
      'q10-discovered-rule',
      'Discovered attack',
      L2_GRAD_EMPTY,
      'In a discovered attack, **the piece that moves...**',
      ['Must give check', 'Can do anything it wants', 'Must capture something'],
      1,
      'Right. **The moving piece is free to do its own thing.** The danger is the piece that was waiting behind it.',
      'The piece that moves **can do anything at all**. The real attack comes from the piece it was blocking.'
    ),
    // Q11 - Discovered Attack, Primer 1 (FEN iz lekcije; tiketov FEN nema Nxc6 kao najbolji)
    l2GradBoard(
      'q11-discovered-attack',
      'Discovered attack',
      '6k1/r4ppp/2p5/4r3/3N4/1P5P/PB3PP1/R5K1 w - - 0 1',
      'w',
      ['d4c6', 'e5e8', 'c6a7'],
      "Your knight is standing right in your own bishop's way. **Find White's best move.**",
      "Look at the knight on d4. **It's blocking your own bishop's diagonal.** What happens when it steps aside and grabs something on the way?",
      '**Nxa7.** Two rooks attacked, one saved. **The other one is yours.**',
      {
        moveExplanations: {
          0: '**Nxc6.** The bishop hits the rook on e5, and **the knight hits a7.**',
        },
        moveGuides: {
          2: {
            wrongText:
              'The rook on e5 got away. **Which rook is still hanging?**',
          },
        },
      }
    ),
    // Q12 - Discovered / Double Check, Primer 1
    l2GradBoard(
      'q12-discovered-check',
      'Discovered check',
      'r3k3/1p6/2b5/4N3/8/8/6P1/4R1K1 w - - 0 1',
      'w',
      ['e5c6', 'e8d7', 'c6b4'],
      "Your knight is sitting between your rook and the black king. **Find White's best move.**",
      "The knight on e5 is **in your own rook's way** on the e-file. What happens when it steps off, picking something up too?",
      '**Knight safe from the b7 pawn.** Discovered check, **a whole piece up.**',
      {
        moveExplanations: {
          0: '**Nxc6+.** Bishop gone, and **the rook checks down the open e-file.**',
        },
        altMoves: { 2: ['c6d4', 'c6e5'] },
        moveGuides: {
          2: {
            wrongText:
              'Your knight on c6 is attacked by the b7 pawn. **Get it to a safe square.**',
          },
        },
      }
    ),
    // Q13
    l2GradQuiz(
      'q13-why-double-check',
      'Double check',
      L2_GRAD_EMPTY,
      'Why can a double check **never be blocked or captured away**?',
      [
        'Two checkers. One move stops only one',
        "The king's on the back rank",
        'Only a queen and knight can do it',
      ],
      0,
      'Right. **One move blocks one line, or captures one piece.** Never both. The king has to move.',
      '**Two separate pieces attack at once.** Block or capture one, and the other checker is still there.'
    ),
    // Q14 - Discovered / Double Check, Primer 3
    l2GradBoard(
      'q14-double-check',
      'Double check',
      '4k2r/6p1/5b2/7r/4N3/8/7P/4R1K1 w - - 0 1',
      'w',
      ['e4f6', ANY_LEGAL_REPLY, 'f6h5'],
      'Your knight on e4 blocks your own rook. **It can also jump somewhere that attacks the king directly.** Find the move.',
      'This needs a square that does two things at once: **attacks the king itself, and clears the e-file** for your rook.',
      "**Nxh5.** Bishop and rook back for one knight. **That's what a double check buys.**",
      {
        moveExplanations: {
          0: '**Nxf6+.** Double check. **The king has to move.**',
        },
        moveGuides: {
          2: {
            wrongText: 'The king moved. **What can your knight grab now?**',
          },
        },
      }
    ),
    // Q15 - nova pozicija (nije iz lekcije): Stockfish +1.5 posle Nxd5, napad 3 (Nc3, c4, Qd1) protiv odbrane 2 (Nf6, Qd8)
    l2GradQuiz(
      'q15-count-attackers',
      'Attackers vs defenders',
      'rnbq1rk1/pp2bppp/5n2/1B1p4/2P5/2N2N2/PP3PPP/R1BQ1RK1 w - - 0 1',
      'White plays **Nxd5**. Count the attackers and defenders on d5. **Good move or bad?**',
      ['Good', 'Bad'],
      0,
      'Right. **3 attackers** on d5 (Nc3, the c4 pawn, Qd1) against **2 defenders** (Nf6, Qd8). One extra attacker wins the pawn.',
      "It's **good**. Count again: **3 attackers** on d5, only **2 defenders**. More attackers than defenders wins material.",
      {
        celebrate: true,
        quizBoardHighlightUpfront: true,
        quizBoardHighlight: {
          squares: [
            { square: 'd5', color: 'rgba(242, 53, 141, 0.35)', fill: true },
          ],
          arrows: [{ from: 'c3', to: 'd5', color: 'rgba(7, 218, 99, 0.85)' }],
        },
      }
    ),
  ],
  graduationTest: {
    maxScore: 15,
    passThreshold: 0.6,
    passTitle: 'Test 1 passed',
    passBody: 'On to the final one.',
    passButtons: [
      { label: 'Done', action: 'done' },
      { label: 'Start Test 2', action: 'nextLesson' },
    ],
    failTitle: 'Not quite',
    failBody: 'You need **60%** to move on. **Give it another run.**',
    failButtons: [{ label: 'Repeat', action: 'repeat' }],
  },
};

// Lessons 2 Day 32 - Graduation 2.0, Test 2 (final). Sve pozicije provere Stockfish-om; Q9 (x-ray) i Q14 nisu iz lekcija.
const L2_DAY_32_GRADUATION_TEST_2: Lesson = {
  id: 'l2-d32-graduation-test-2',
  level: 2,
  day: 31,
  title: 'Graduation 2.0: Test 2 (Final)',
  flatProgressSegments: true,
  piece: {
    name: 'everything so far',
    glyph: '🎓',
    movement: 'static',
    bannerText: 'Graduation 2.0 · Final',
  },
  intro: {
    title: 'Graduation Test 2 of 2: Final',
    text: '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 2.',
  },
  introSteps: [
    {
      title: 'Graduation Test 2 of 2: Final',
      text: '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 2.',
      buttonText: 'Start test',
    },
  ],
  steps: [
    // Q1
    l2GradQuiz(
      'q1-what-is-double-attack',
      'Double attack',
      L2_GRAD_EMPTY,
      'A **double attack** is...',
      [
        'Two checks in a row',
        'One move, two threats',
        'Two pieces hitting one square',
      ],
      1,
      'Right. **One move, two threats.** The defender only saves one.',
      "It's **one move that creates two threats** at once. The defender can only answer one."
    ),
    // Q2 - Double Attack, Primer 1
    l2GradBoard(
      'q2-double-attack',
      'Double attack',
      '8/p1p5/k3rbp1/4n3/4N3/2P2P2/PP2K3/6R1 w - - 0 1',
      'w',
      ['e4c5', ANY_LEGAL_REPLY, 'c5e6'],
      'Your knight on e4 can **check the king and attack something valuable** from the same square. Find the move.',
      'Look for a knight move that **checks the king on a6** and, from that same square, **hits the rook on e6**.',
      "**Nxe6.** The rook falls. **That's a double attack.**",
      {
        moveExplanations: {
          0: '**Nc5+.** Check first. **The king has to move.**',
        },
        moveGuides: {
          2: {
            wrongText: 'The king moved. **Now take what you were attacking.**',
          },
        },
      }
    ),
    // Q3 - Mate in Two, Primer 1
    l2GradBoard(
      'q3-mate-in-two',
      'Mate in two',
      '1r1qr1k1/p1p1bppp/2ppb3/4p1NQ/4P3/2NPB3/PPP2PPP/R4RK1 w - - 0 1',
      'w',
      ['h5h7', 'g8f8', 'h7h8'],
      "Find **mate in 2**. What's White's first move?",
      'Your knight on g5 already eyes h7. **What if your queen takes that pawn too?**',
      '**Qh8#.** Mate in two.',
      {
        moveExplanations: { 0: '**Qxh7+.** One square for the king.' },
        moveGuides: {
          2: {
            wrongText: 'The king went to f8. **Your queen mates next move.**',
          },
        },
      }
    ),
    // Q4 - Mate in Two, Primer 3
    l2GradBoard(
      'q4-mate-in-two-harder',
      'Mate in two',
      '5rk1/5pp1/2N5/8/6K1/3P4/8/3Q4 w - - 0 1',
      'w',
      ['c6e7', 'g8h7', 'd1h1'],
      "Find **mate in 2**. What's White's first move?",
      'Look for a knight move that **checks the king and takes away its best escape square**.',
      '**Qh1#.** Mate in two.',
      {
        moveExplanations: { 0: '**Ne7+.** The king is pushed to the edge.' },
        moveGuides: {
          2: {
            wrongText:
              'The king is on the h-file. **Your queen mates next move.**',
          },
        },
      }
    ),
    // Q5
    l2GradQuiz(
      'q5-what-is-deflection',
      'Deflection',
      L2_GRAD_EMPTY,
      '**Deflection** means...',
      [
        'Luring the king with a pawn',
        'Attacking through a blocker',
        'Forcing a defender off its post',
      ],
      2,
      'Right. **Force the defender off its post**, then take what it was guarding.',
      'Deflection **forces a defender away** from what it guards, usually with a check. Pawn bait is decoy. Through a blocker is x-ray.'
    ),
    // Q6 - Deflection, Primer 3
    l2GradBoard(
      'q6-deflection',
      'Deflection',
      '3qr1k1/5pp1/1p4bp/8/3Q4/5P2/P1P3PP/R2R3K b - - 0 2',
      'b',
      ['e8e1', 'd1e1', 'd8d4'],
      "**Black to move.** Your queen stares at White's queen on d4, and **something guards d4**. Find the move.",
      "Find the check that **pulls away the one piece guarding d4**. It's a rook.",
      '**Qxd4.** d4 lost its only guard. **The queen falls.**',
      {
        moveExplanations: { 0: '**Re1+.** The rook on d1 has to take.' },
        moveGuides: {
          2: { wrongText: 'The d1 rook is gone from d4. **Take the queen.**' },
        },
      }
    ),
    // Q7
    l2GradQuiz(
      'q7-what-is-decoy',
      'Decoy',
      L2_GRAD_EMPTY,
      'A **decoy** move...',
      [
        'Offers bait while the real win happens elsewhere',
        'Checks a defender off its square',
        'Counts attackers and defenders',
      ],
      0,
      "Right. **Let them take the bait.** That's the point, not a mistake.",
      'A decoy **offers something tempting on purpose**. The real win happens elsewhere while they collect it.'
    ),
    // Q8 - Decoy Pawn, Example 2 (h4 i Kb2 dobijaju, a6 je remi)
    l2GradQuiz(
      'q8-dont-take-bait',
      'Decoy pawn',
      '8/1p6/8/P4k2/8/8/7P/1K6 w - - 0 1',
      'Which White move **only draws** instead of winning? **Tap it, or play it on the board.**',
      ['h4', 'Kb2', 'a6'],
      2,
      'Right. **a6.** bxa6 just trades your extra pawn away. **That pawn was never in danger.**',
      "It's **a6**. bxa6 trades the a-pawn off for nothing. **Leave it alone** and almost anything else wins.",
      {
        quizMoveOptions: [['h2h4'], ['b1b2'], ['a5a6']],
        quizMoveOtherWrong: true,
      }
    ),
    // Q9
    l2GradQuiz(
      'q9-what-is-x-ray',
      'X-ray attack',
      L2_GRAD_EMPTY,
      'An **x-ray attack** means...',
      [
        'Check from far away',
        'Attacking through a blocker',
        'Rooks defending each other',
      ],
      1,
      'Right. **The attack was already there, just blocked.** Force the blocker onto that square.',
      'X-ray is an attack **already lined up behind a blocker**. A forcing move clears the way.'
    ),
    // Q10 - x-ray, nova pozicija (u Course 2 nema x-ray lekcije): Qe8+ Rxe8 Rxe8#
    l2GradBoard(
      'q10-x-ray',
      'X-ray attack',
      '1R1r2k1/2q2ppp/8/1Q6/8/5K2/8/8 w - - 0 1',
      'w',
      ['b5e8', 'd8e8', 'b8e8'],
      "Your rook on b8 aims down the 8th rank, **blocked only by Black's rook**. Find White's best move.",
      "Find a check that **forces Black's rook onto the square** your rook is already aiming at.",
      "**Rxe8#.** Black's rook stepped right into your rook's line. **Mate.**",
      {
        moveExplanations: { 0: '**Qe8+.** Black has one answer.' },
        moveGuides: {
          2: {
            wrongText:
              'The rook took on e8. **Your rook on b8 is aiming right at it.**',
          },
        },
      }
    ),
    // Q11 - The One-Rook Mate
    l2GradQuiz(
      'q11-face-off',
      'Rook mate',
      L2_GRAD_EMPTY,
      'Rook mate technique: **kings face to face**, one square apart. What do you do?',
      ['Side check with the rook', 'Step your king back', 'Trade the rook off'],
      0,
      'Right. **The side check is what makes progress.** It pushes the king down a row.',
      "Kings face to face means **side check**. That's what pushes the king down a row."
    ),
    // Q12 - The One-Rook Mate
    l2GradQuiz(
      'q12-rook-attacked',
      'Rook mate',
      L2_GRAD_EMPTY,
      "The enemy king **attacks your rook** while it's cutting off a line. What now?",
      [
        'Move it to another file',
        'Trade it off',
        'Slide it to the far end of its line',
      ],
      2,
      "Right. **Same cut-off, zero risk.** The box doesn't move an inch.",
      'Slide it to the **far end of the same line**. Same cut-off, and the king never catches it.'
    ),
    // Q13 - The One-Rook Mate / Try It Yourself
    l2GradQuiz(
      'q13-stalemate',
      'Stalemate',
      L2_GRAD_EMPTY,
      'True or false: the lone king on the edge, **zero legal moves, not in check**, is a win.',
      ["True. That's checkmate", "False. That's stalemate"],
      1,
      'Right. **No check plus no moves is stalemate.** Leave the king a move until the mating one.',
      "It's **false**. Zero moves without check is **stalemate, a draw**. A won position, thrown away."
    ),
    // Q14 - nova pozicija, Rg8# provereno
    l2GradBoard(
      'q14-final-mate',
      'Deliver the mate',
      '1k6/6R1/1K6/8/8/8/8/8 w - - 0 1',
      'w',
      ['g7g8'],
      'Your king on b6, rook on g7, his king **boxed in on b8**. **Finish it.**',
      "The king's already boxed in on the back rank. **Your rook just needs to get onto that rank.**",
      "**Rg8#.** Check along the back rank, and your king covers the rest. **That's the technique.**"
    ),
    // Q15 - capstone
    l2GradQuiz(
      'q15-name-the-tactic',
      'Name the tactic',
      L2_GRAD_EMPTY,
      "A forcing move makes a defender step **onto the exact square** another of your pieces was already attacking. What's it called?",
      ['X-ray attack', 'Decoy', 'Deflection'],
      0,
      'Right. **X-ray.** The attack was already there, hidden behind the blocker.',
      "It's **x-ray**. Your piece was **already lined up behind the blocker** the whole time.",
      { celebrate: true }
    ),
  ],
  graduationTest: {
    maxScore: 15,
    passThreshold: 0.6,
    passTitle: 'Test 2 passed',
    passBody: '**Go finish Test 1** to graduate.',
    passButtons: [{ label: 'Done', action: 'done' }],
    failTitle: 'Not quite',
    failBody: 'You need **60%** to pass. **Run it back.**',
    failButtons: [{ label: 'Repeat', action: 'repeat' }],
    finalScreen: {
      requiresPriorPassLessonId: 'l2-d31-graduation-test-1',
      title: 'Level 2 Graduate',
      body: '**Course 2 complete.** Tactics, endgames, the rook mate. All of it, on the board.',
      buttons: [
        { label: 'Repeat', action: 'repeat' },
        { label: 'Play', action: 'play' },
        { label: 'Done', action: 'done' },
      ],
    },
  },
};

// Lessons 2 tura, prikazuje se na /lesson_2. Id-jevi moraju biti jedinstveni u obe ture.
export const LESSON_DATABASE_2: Lesson[] = [
  L2_DAY_1_PIN,
  L2_DAY_2_BACK_RANK_MATE,
  L2_DAY_3_RULE_OF_SQUARE,
  L2_DAY_4_CENTER_CONTROL,
  L2_DAY_5_OPENING_MISTAKES,
  L2_DAY_6_FORK,
  L2_DAY_7_PAWNY_4,
  L2_DAY_8_LADDER_MATE,
  L2_DAY_9_OPPOSITION_2,
  L2_DAY_10_DEVELOPMENT,
  L2_DAY_11_OPENING_NAMES,
  L2_DAY_12_SKEWER,
  L2_DAY_13_SMOTHERED_MATE,
  L2_DAY_14_PAWNY_5,
  L2_DAY_15_DECOY,
  L2_DAY_16_HANGS,
  L2_DAY_17_OPENING_TRAPS,
  L2_DAY_18_DISCOVERED_ATTACK,
  L2_DAY_19_ANASTASIA_MATE,
  L2_DAY_20_PASSED_PAWN,
  L2_DAY_21_PAWN_ISLANDS,
  L2_DAY_22_PAWNY_6,
  L2_DAY_23_DISCOVERED_CHECK,
  L2_DAY_24_MATE_IN_TWO,
  L2_DAY_25_PAWN_RACES,
  L2_DAY_26_DEFLECTION,
  L2_DAY_28_DOUBLE_ATTACK,
  L2_DAY_29_BOX_METHOD,
  L2_DAY_30_ROOK_MATE_PRACTICE,
  L2_DAY_31_GRADUATION_TEST_1,
  L2_DAY_32_GRADUATION_TEST_2,
];

// ===================== Lessons 3 (1200-1600) =====================
const L3_GREEN = '#07DA63';
const l3Mark = (square: string, label?: string) => ({
  square,
  color: L2_ESCAPE,
  fill: true,
  ...(label ? { label } : {}),
});
const l3Prize = (square: string) => ({
  square,
  color: L2_DEFL_PRIZE,
  fill: true,
  label: 'PRIZE',
});

// FEN-ovi od Dragutina; provereno chess.js (svi odgovori) + Stockfish 18.
const L3_DAY_1_REMOVING_THE_DEFENDER: Lesson = {
  id: 'l3-d1-removing-the-defender',
  level: 3,
  day: 1,
  title: 'Removing the Defender',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'The piece defending the prize is rarely safe itself. **Deal with it first.**',
  flatProgressSegments: true,
  piece: {
    name: 'removing the defender',
    glyph: '♜',
    movement: 'static',
    bannerText: 'Removing the Defender',
  },
  intro: {
    title: 'Removing the defender',
    text: "Before you grab the prize, check **who's guarding it**. Deal with the defender first. **The prize isn't going anywhere.**",
  },
  introSteps: [
    {
      text: "Before you grab the prize, check **who's guarding it**. Deal with the defender first. **The prize isn't going anywhere.**",
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 1 - pokazni: kralj cuva topa, Bxg2+ Kxg2 Rxe1 ----------
    {
      id: 'p1-king-two-jobs',
      kind: 'puzzle',
      fen: '4r1k1/5ppp/2b5/8/8/8/5PPP/4RK2 b - - 0 1',
      orientation: 'b',
      solution: ['c6g2', 'f1g2', 'e8e1'],
      // Bb5+ takodje dobija (Stockfish): Re2 Rxe2/Bxe2+, ili Kg1 Rxe1#.
      altLines: [
        {
          firstMove: 'c6b5',
          solution: ['c6b5', ANY_LEGAL_REPLY, 'e8e2'],
          altMoves: { 2: ['b5e2', 'e8e1'] },
          moveExplanations: {
            0: '**Bb5+.** Check on the diagonal. **Whatever answers it stops guarding something.**',
          },
          moveGuides: {
            0: {
              hintText: '',
              replyText: 'He answered the check. **Now find what is loose.**',
            },
            2: {
              hintText: '**Something is loose now.** Take it.',
              missTexts: [
                'Not that. **Find the piece with no guard.**',
                '**Take what blocked the check.**',
              ],
            },
          },
          moveBackdrops: {},
          doneText:
            '**That works too.** The check forced White to give up a guard, and **the material fell.**',
        },
      ],
      moveGlyphs: { 0: '!' },
      prompt: 'Worked example',
      introText:
        "Watch this one first. **White's king is the only defender of the rook on e1.** Hit the king with check, and **the rook loses its guard.** Follow the arrow.",
      // Pokazni primer: sve oznaceno i strelica od starta, vezba krece od Primera 2.
      showSolutionArrowUpfront: true,
      boardBackdrop: [
        l3Mark('f1', 'DEFENDER'),
        l3Prize('e1'),
        {
          square: 'c6',
          color: 'rgba(17, 198, 209, 0.35)',
          fill: true,
          label: 'ATTACKER',
        },
      ],
      // Posle Bxg2+: sah kralju, koji mora da napusti odbranu.
      moveHighlightHoldMs: 300,
      moveHighlights: {
        0: {
          arrows: [{ from: 'g2', to: 'f1', color: 'rgba(242, 53, 141, 0.85)' }],
          squares: [l3Mark('f1', 'CHECK'), l3Prize('e1')],
        },
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'e8e1',
            message:
              '**Rxe1+ Kxe1** just trades rooks. **Hit the defender instead**, and the rook falls with nothing traded.',
          },
        ],
      },
      moveGuides: {
        0: {
          hintText:
            "Look at what defends White's rook on e1. **Then look at what you can throw at it.**",
          highlight: {
            squares: [
              l3Mark('f1', 'DEFENDER'),
              l3Prize('e1'),
              { square: 'c6', color: L3_GREEN },
            ],
          },
          missTexts: ['Not that. **Follow the arrow: Bxg2+.**', '**Bxg2+.**'],
          replyText: 'The king took the bishop. **e1 has no guard now.**',
        },
        2: {
          hintText: '**Nothing guards e1.** Take it.',
          highlight: { squares: [l3Prize('e1')] },
          missTexts: ['Not that. **Take the rook.**', '**Rook takes on e1.**'],
        },
      },
      moveBackdrops: {
        0: [l3Prize('e1')],
        2: [l2PrizeWon('e1')],
      },
      moveExplanations: {
        0: '**Bxg2+.** The king is the only thing guarding the rook on e1. **Now it has to move.**',
      },
      doneText:
        "**A whole rook.** The king was the rook's only defender. **Chase the defender away, then take the prize.** Your turn from here.",
      hintText: 'Not that. **Follow the arrow: Bxg2+.**',
      hintTextAlways: true,
    },
    // ---------- Primer 2 - lanac branilaca (crni uzima nazad sa c6) ----------
    {
      id: 'p2-chain-of-defenders',
      kind: 'puzzle',
      fen: 'k7/4n3/2np4/8/1b6/3N4/4R3/7K w - - 0 1',
      orientation: 'w',
      solution: ['d3b4', 'c6b4', 'e2e7'],
      moveGlyphs: { 0: '!' },
      prompt: 'Pull the first thread',
      introText: '**White to move.** Win material.',
      moveGuides: {
        0: {
          hintText:
            'One knight guards the bishop. **The other knight guards that knight.** Pull the first thread.',
          highlight: {
            squares: [
              l3Prize('b4'),
              l3Mark('c6', 'DEFENDER'),
              l3Mark('e7'),
              { square: 'd3', color: L3_GREEN },
            ],
          },
          missTexts: [
            'Not that. **A chain of defenders on the queenside.** Pull the first thread.',
            '**Nxb4.**',
          ],
          replyText:
            'He took back with the c6 knight. **Look at what it stopped guarding.**',
        },
        2: {
          hintText: '**Nothing guards e7 now.**',
          missTexts: [
            'Not that. **The knight on e7 is loose.**',
            '**Rook takes on e7.**',
          ],
        },
      },
      moveBackdrops: {
        0: [l3Prize('e7')],
        2: [l2PrizeWon('e7')],
      },
      moveExplanations: {
        0: '**Nxb4.** If the c6 knight takes back, **it stops guarding e7.**',
      },
      doneText:
        "**Bishop and knight for one knight.** If he hadn't taken back, **you'd still have the bishop for free.**",
      hintText:
        'Not that. **One knight guards the bishop, the other guards that knight.** Pull the first thread.',
    },
    // ---------- Primer 3 - kralj je jedini cuvar dame (Kh8 i Kxh7 isto) ----------
    {
      id: 'p3-king-guards-queen',
      kind: 'puzzle',
      fen: '1Q3qk1/5pp1/5b1p/8/8/3B4/8/7K w - - 2 2',
      orientation: 'w',
      solution: ['d3h7', ANY_LEGAL_REPLY, 'b8f8'],
      moveGlyphs: { 0: '!' },
      prompt: 'Win the queen',
      introText: '**White to move.** Win the queen.',
      otherTypeMoves: {
        0: [
          {
            uci: 'b8f8',
            message:
              '**Qxf8+ is a straight queen trade.** Nothing extra. Find what guards f8 and move that first.',
          },
        ],
      },
      moveGuides: {
        0: {
          hintText:
            "Something guards Black's queen right now. **Move that something, not your queen.**",
          highlight: {
            squares: [
              l3Mark('g8', 'DEFENDER'),
              l3Prize('f8'),
              { square: 'd3', color: L3_GREEN },
            ],
          },
          missTexts: [
            "Not that. **Something guards Black's queen.** Move that, not your queen.",
            '**Bh7+.**',
          ],
          replyText: 'The king moved. **f8 has no guard.**',
        },
        2: {
          hintText: '**Nothing guards f8 now.**',
          missTexts: [
            'Not that. **Take the queen.**',
            '**Queen takes on f8.**',
          ],
        },
      },
      moveBackdrops: {
        0: [l3Prize('f8')],
        2: [l2PrizeWon('f8')],
      },
      moveExplanations: {
        0: '**Bh7+.** The king was the only guard on f8. **Takes the bishop or steps aside, f8 is left alone.**',
      },
      doneText: '**A free queen.** One check pulled the guard off its post.',
      hintText:
        "Not that. **Something guards Black's queen right now.** Move that something, not your queen.",
    },
    // ---------- Primer 4 - zrtva topa (Rc8+ ima samo Rxc8 i Ka7) ----------
    {
      id: 'p4-give-the-rook',
      kind: 'puzzle',
      fen: 'k2r4/1p6/p7/3q4/8/3Q4/8/K1R5 w - - 0 1',
      orientation: 'w',
      solution: ['c1c8', 'd8c8', 'd3d5'],
      moveGlyphs: { 0: '!' },
      prompt: 'Give something first',
      introText:
        "**White to move.** Win the queen. **You'll have to give something up first.**",
      otherTypeMoves: {
        0: [
          {
            uci: 'd3d5',
            message:
              '**Qxd5 Rxd5** is just a queen trade, and Black stays 2 pawns up. **The rook on d8 is the only defender.** Remove it first.',
          },
        ],
      },
      moveGuides: {
        0: {
          hintText:
            "The rook on d8 is the queen's only defender. **Make it leave, even at a cost.**",
          highlight: {
            squares: [
              l3Mark('a8', 'CHECK'),
              l3Mark('d8', 'DEFENDER'),
              l3Prize('d5'),
              { square: 'c1', color: L3_GREEN },
            ],
          },
          missTexts: [
            "Not that. **The rook on d8 is the queen's only defender.** Remove it first.",
            '**Rc8+.**',
          ],
          replyText: 'He took with the rook. **d5 has no defender now.**',
        },
        2: {
          hintText: '**Nothing guards d5 now.**',
          missTexts: [
            'Not that. **Take the queen.**',
            '**Queen takes on d5.**',
          ],
        },
      },
      moveBackdrops: {
        0: [l3Prize('d5')],
        2: [l2PrizeWon('d5')],
      },
      moveExplanations: {
        0: "**Rc8+.** You offer the rook. **The only piece that can take it is the queen's defender.**",
      },
      doneText:
        '**Rook for a queen.** Ka7 instead drops the d8 rook to Rxd8. **Either way, the defender pays.**',
      hintText:
        "Not that. **The rook on d8 is the queen's only defender.** Remove it first, even at a cost.",
    },
    // ---------- Primer 5 - Kxh8 je jedini odgovor, posle Qxf8+ mat u 12 (Stockfish) ----------
    {
      id: 'p5-forced-win',
      kind: 'puzzle',
      fen: '1Q3qk1/5pp1/8/8/8/8/8/6KR w - - 0 3',
      orientation: 'w',
      solution: ['h1h8', 'g8h8', 'b8f8'],
      moveGlyphs: { 0: '!' },
      prompt: 'The forced win',
      introText: '**White to move.** Find the forced win.',
      otherTypeMoves: {
        0: [
          {
            uci: 'b8f8',
            message:
              "Queen trade again. **Same mistake as before, different position.** Your rook can do something the queen can't.",
          },
        ],
      },
      moveGuides: {
        0: {
          hintText: "**Something only the rook can do here.** The queen can't.",
          highlight: {
            squares: [
              l3Mark('g8', 'NO ESCAPE'),
              l3Prize('f8'),
              { square: 'h1', color: L3_GREEN },
            ],
          },
          missTexts: [
            "Not that. **Something only the rook can do here.** The queen can't.",
            '**Rh8+.**',
          ],
          replyText: 'He had to take. **The king just left f8 alone.**',
        },
        2: {
          hintText: '**Take the queen, with check.**',
          missTexts: [
            'Not that. **Take the queen.**',
            '**Queen takes on f8.**',
          ],
        },
      },
      moveBackdrops: {
        0: [l3Prize('f8')],
        2: [l2PrizeWon('f8')],
      },
      moveExplanations: {
        0: '**Rh8+.** No escape square, nothing to block. **Kxh8 is forced.**',
      },
      doneText:
        '**Qxf8+, and White is winning.** Same idea as the third puzzle. **This time Black had no choice at all.**',
      hintText:
        "Not that. **Something only the rook can do here.** The queen can't.",
    },
    // ---------- Pravi primer 1 - lovac cuva skakaca (Rxe7 Rxe7 Rxb4, Stockfish +1) ----------
    {
      id: 'r1-bishop-guards-knight',
      kind: 'puzzle',
      fen: '3rr1k1/p3bpp1/1p5p/8/1nP5/5NPB/P4PKP/1R2R3 w - - 0 1',
      orientation: 'w',
      solution: ['e1e7', 'e8e7', 'b1b4'],
      moveGlyphs: { 0: '!' },
      prompt: 'Real example 1',
      introText: '**White to move.** Win material.',
      preStepIntro: {
        title: 'Now the real ones',
        text: 'Real positions now. **No labels, no arrows.** Find the defender yourself, then take the prize.',
        buttonText: "Let's go",
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'b1b4',
            message:
              '**Rxb4 Bxb4** and your rook is gone. **The bishop guards b4.** Deal with it first.',
          },
        ],
      },
      moveGuides: {
        0: {
          hintText: 'The knight on b4 has one guard: **the bishop on e7.**',
          highlight: {
            squares: [
              l3Mark('e7', 'DEFENDER'),
              l3Prize('b4'),
              { square: 'e1', color: L3_GREEN },
            ],
          },
          missTexts: [
            'Not that. **What guards the knight on b4?**',
            '**Rxe7.**',
          ],
          replyText: 'He took back. **b4 has no guard now.**',
        },
        2: {
          hintText: '**Nothing guards b4 now.**',
          missTexts: [
            'Not that. **Take the knight.**',
            '**Rook takes on b4.**',
          ],
        },
      },
      moveBackdrops: {
        0: [l3Prize('b4')],
        2: [l2PrizeWon('b4')],
      },
      moveExplanations: {
        0: '**Rxe7.** You give a rook for the bishop. **The knight on b4 just lost its only guard.**',
      },
      doneText:
        '**Bishop and knight for one rook.** Removing the defender cost you something. **You still came out ahead.**',
      hintText: 'Not that. **What guards the knight on b4?**',
    },
    // ---------- Pravi primer 2 - skakac cuva topa (Rxd6 cxd6 Qe6+ Kb7 Qxf7+, Stockfish +8) ----------
    {
      id: 'r2-knight-guards-rook',
      kind: 'puzzle',
      fen: '2k5/p1p2rp1/2Nn4/1P5p/7P/2q1P3/Q4PP1/3R2K1 w - - 0 1',
      orientation: 'w',
      solution: ['d1d6', 'c7d6', 'a2f7'],
      moveGlyphs: { 0: '!' },
      prompt: 'Real example 2',
      introText: '**White to move.** Win material.',
      otherTypeMoves: {
        0: [
          {
            uci: 'c6a7',
            noPenalty: true,
            message:
              '**Nxa7+** wins too. Here, look at **what guards the rook on f7.**',
          },
        ],
      },
      moveGuides: {
        0: {
          hintText: 'The rook on f7 has one guard: **the knight on d6.**',
          highlight: {
            squares: [
              l3Mark('d6', 'DEFENDER'),
              l3Prize('f7'),
              { square: 'd1', color: L3_GREEN },
            ],
          },
          missTexts: ['Not that. **What guards the rook on f7?**', '**Rxd6.**'],
          replyText: 'He took back. **Nothing guards f7 now.**',
        },
        2: {
          hintText: '**Nothing guards f7 now.** Take it.',
          highlight: { squares: [l3Prize('f7')] },
          missTexts: ['Not that. **Take the rook on f7.**', '**Qxf7.**'],
        },
      },
      moveBackdrops: {
        0: [l3Prize('f7')],
        2: [l2PrizeWon('f7')],
      },
      moveExplanations: {
        0: '**Rxd6.** The knight was the only guard of f7.',
      },
      doneText:
        '**Knight and rook for your rook.** Remove the guard, then **take what it guarded.**',
      hintText: 'Not that. **What guards the rook on f7?**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// FEN-ovi od Dragutina; provereno chess.js (svi odgovori) + Stockfish 18.
const L3_CYAN = 'rgba(17, 198, 209, 0.35)';
const L3_DAY_2_BODENS_MATE: Lesson = {
  id: 'l3-d2-bodens-mate',
  level: 3,
  day: 2,
  title: "Boden's Mate",
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'Two bishops on crossing diagonals can trap a king completely. **Sometimes they need a sacrifice to clear the last square first.**',
  flatProgressSegments: true,
  piece: {
    name: "boden's mate",
    glyph: '♝',
    movement: 'static',
    bannerText: "Boden's Mate",
  },
  intro: {
    title: "Boden's mate",
    text: 'Two bishops on crossing diagonals can box a king in. **Its own pieces block the rest.** Spot the box, then find the move that closes it.',
  },
  introSteps: [
    {
      text: 'Two bishops on crossing diagonals can box a king in. **Its own pieces block the rest.** Spot the box, then find the move that closes it.',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 1 - pokazni: Ba3# ----------
    {
      id: 'p1-worked-boden',
      kind: 'puzzle',
      fen: '3q1rk1/pp3ppp/3b1n2/3p2B1/8/1NPb1Q1P/P2N1PP1/2KR3R b - - 0 19',
      orientation: 'b',
      solution: ['d6a3'],
      moveGlyphs: { 0: '#' },
      mateHighlight: true,
      prompt: 'Worked example',
      introText:
        "Watch this one first. **The bishop on d3 covers b1 and c2.** White's own knight and rook block d1 and d2. Check from a3 with the other bishop, and **the king has nowhere to go.** Follow the arrow.",
      showSolutionArrowUpfront: true,
      boardBackdrop: [
        l3Mark('c1', 'KING'),
        { square: 'd3', color: L3_CYAN, fill: true, label: 'BOX' },
        { square: 'c2', color: L3_CYAN, fill: true },
        { square: 'b1', color: L3_CYAN, fill: true, label: 'COVERED' },
        {
          square: 'd2',
          color: 'rgba(120, 120, 120, 0.45)',
          fill: true,
          label: 'BLOCKED',
        },
        { square: 'd6', color: L3_CYAN, fill: true, label: 'ATTACKER' },
      ],
      moveGuides: {
        0: {
          hintText: 'Follow the arrow: **bishop to a3.**',
          missTexts: ['Not that. **Follow the arrow: Ba3#.**', '**Ba3#.**'],
        },
      },
      doneText:
        "**Ba3#.** One bishop seals the escape squares, the other gives check. **That's Boden's mate.** Your turn from here.",
      hintText: 'Not that. **Follow the arrow: Ba3#.**',
      hintTextAlways: true,
    },
    // ---------- Primer 2 - dama zavrsava: Qxa3# ----------
    {
      id: 'p2-queen-finishes',
      kind: 'puzzle',
      fen: 'q5k1/1pQ2pp1/2p5/5bb1/2B5/P1P5/3R1P2/2KR2N1 b - - 0 2',
      orientation: 'b',
      solution: ['a8a3'],
      moveGlyphs: { 0: '#' },
      mateHighlight: true,
      prompt: 'Mate in 1',
      introText: '**Black to move.** Find mate in 1.',
      otherTypeMoves: {
        0: [
          {
            uci: 'g5d2',
            message: '**Bxd2+** is check, not mate. **Kxd2** gets out.',
          },
        ],
      },
      moveGuides: {
        0: {
          hintText:
            'Your bishops already box the king in. **The finishing piece does not have to be a bishop.**',
          highlight: {
            squares: [
              l3Mark('c1', 'KING'),
              { square: 'f5', color: L3_CYAN, fill: true, label: 'BOX' },
              { square: 'g5', color: L3_CYAN, fill: true, label: 'BOX' },
              { square: 'a8', color: L3_GREEN },
            ],
          },
          missTexts: [
            'Not mate. **The bishops do the boxing.** Something else can give the check.',
            '**Qxa3#.**',
          ],
        },
      },
      doneText:
        '**Qxa3#.** The f5 bishop covers b1 and c2. **The queen just delivers the check.** Same box, different finisher.',
      hintText:
        'Not mate. **Your bishops already cover the escape squares.** Something else can give the check.',
    },
    // ---------- Primer 3 - Rxc6+ bxc6 Ba6# ----------
    {
      id: 'p3-rook-clears-a6',
      kind: 'puzzle',
      fen: '2krq3/pp1n1pbp/2p3p1/8/1P6/P5BP/2R2PP1/2R2BK1 w - - 0 1',
      orientation: 'w',
      solution: ['c2c6', 'b7c6', 'f1a6'],
      moveGlyphs: { 0: '!', 2: '#' },
      mateHighlight: true,
      prompt: 'Mate in 2',
      introText: '**White to move.** Find mate in 2.',
      moveGuides: {
        0: {
          hintText:
            'Your f1 bishop wants **a6**. The b7 pawn guards it. **Remove the guard, even at a cost.**',
          highlight: {
            squares: [
              l3Mark('b7', 'GUARD'),
              l3Prize('a6'),
              { square: 'c2', color: L3_GREEN },
            ],
          },
          missTexts: [
            'No mate there. **The b7 pawn is the only thing stopping mate.**',
            '**Rxc6+.**',
          ],
          replyText: 'Forced. **a6 is open now.**',
        },
        2: {
          hintText: '**Your f1 bishop can reach a6.**',
          missTexts: ['Not that. **Bishop to a6.**', '**Ba6#.**'],
        },
      },
      moveExplanations: {
        0: '**Rxc6+.** bxc6 is the only legal reply. **That pulls the pawn off b7.**',
      },
      doneText:
        '**Ba6#.** The g3 bishop covers c7 and b8, the a6 bishop gives check. **A rook for mate.**',
      hintText:
        'No mate there. **Something guards the square your bishop needs.**',
    },
    // ---------- Primer 4 - klasika: Qxc6+ bxc6 Ba6# ----------
    {
      id: 'p4-queen-sacrifice',
      kind: 'puzzle',
      fen: '2kr1b1r/pp1n1pp1/2p1pn1p/2p2q2/5B2/2N2Q1P/PP2BPP1/3R1RK1 w - - 2 2',
      orientation: 'w',
      solution: ['f3c6', 'b7c6', 'e2a6'],
      moveGlyphs: { 0: '!!', 2: '#' },
      mateHighlight: true,
      prompt: 'Mate in 2',
      introText: '**White to move.** Find mate in 2.',
      moveGuides: {
        0: {
          hintText:
            'Same square as before: **a6**, guarded by b7. **This time the queen opens it.**',
          highlight: {
            squares: [
              l3Mark('b7', 'GUARD'),
              l3Prize('a6'),
              { square: 'f3', color: L3_GREEN },
            ],
          },
          missTexts: [
            'No mate there. **Your queen can force open the square your bishop needs.**',
            '**Qxc6+.**',
          ],
          replyText: 'Forced again. **a6 is open.**',
        },
        2: {
          hintText: '**Your e2 bishop can reach a6.**',
          missTexts: ['Not that. **Bishop to a6.**', '**Ba6#.**'],
        },
      },
      moveExplanations: {
        0: '**Qxc6+.** The queen goes. bxc6 is forced.',
      },
      doneText:
        "**Ba6#.** The f4 bishop covers c7 and b8. **That's the textbook Boden's mate, queen sacrifice and all.**",
      hintText:
        'No mate there. **Your queen can force open the square your bishop needs.**',
    },
    // ---------- Primer 5 - pozicija iz Primera 1, sa pesakom na b2: Rxc3+ bxc3 Ba3# ----------
    {
      id: 'p5-rook-clears-b2',
      kind: 'puzzle',
      fen: '2rq1rk1/pp3ppp/3b1n2/3p2B1/8/1NPb1Q1P/PP1N1PP1/2KR3R b - - 9 18',
      orientation: 'b',
      solution: ['c8c3', 'b2c3', 'd6a3'],
      moveGlyphs: { 0: '!', 2: '#' },
      mateHighlight: true,
      prompt: 'Mate in 2',
      introText: '**Black to move.** Find mate in 2.',
      moveGuides: {
        0: {
          hintText:
            'The first puzzle, with one change: **a pawn on b2.** Get it off that square.',
          highlight: {
            squares: [
              l3Mark('b2', 'IN THE WAY'),
              { square: 'c8', color: L3_GREEN },
            ],
          },
          missTexts: [
            'No mate yet. **Same idea as the first puzzle.** The b2 pawn is in the way.',
            '**Rxc3+.**',
          ],
          replyText: 'Forced. **b2 is empty now.**',
        },
        2: {
          hintText: '**Same finish as the first puzzle.**',
          missTexts: ['Not that. **Bishop to a3.**', '**Ba3#.**'],
        },
      },
      moveExplanations: {
        0: '**Rxc3+.** bxc3 is the only reply. **The pawn leaves b2.**',
      },
      doneText:
        '**Ba3#.** Same finish as the first puzzle. **You just had to pay a rook to get there.**',
      hintText:
        'No mate yet. **Same idea as the first puzzle.** Something is in the way.',
    },
    // ---------- Primer 6 - bonus: Rxe6+ Qe7 Rxe7+ Kf8 Re8+ Kxe8 Bb5 h6 Qxd7# (Stockfish mat u 5) ----------
    {
      id: 'p6-bonus-forced-mate',
      kind: 'puzzle',
      fen: 'r2qk2r/pp1n1ppp/4b3/2B1R3/8/3B4/P4PPP/R2Q2K1 w kq - 0 1',
      orientation: 'w',
      // Glavna linija fxe6: Qh5+ g6 (jedini), Bxg6+ hxg6 (jedini), Qxg6#. Isto radi Qxg6+ hxg6 Bxg6#.
      solution: ['e5e6', 'f7e6', 'd1h5', 'g7g6', 'd3g6', 'h7g6', 'h5g6'],
      altMoves: { 4: ['h5g6'], 6: ['d3g6'] },
      altSolutions: [
        {
          uci: 'd3g6',
          doneText:
            '**Bxg6#.** Rook, then queen, given up to open the king. **Every Black move was forced.**',
        },
      ],
      moveGlyphs: { 0: '!', 4: '!', 6: '#' },
      mateHighlight: true,
      excludeFromProgress: true,
      prompt: 'Bonus: forced mate',
      introText:
        "**White to move.** Find the forced mate. **Fair warning: this one's long.**",
      preStepIntro: {
        title: 'Bonus round',
        text: 'One more, for the strongest players. **Optional, and long.** It does not count toward the lesson.',
        buttonText: "I'm in",
      },
      moveGuides: {
        0: {
          hintText:
            'Your rook can **force the position open.** Start with a check.',
          highlight: {
            squares: [
              l3Mark('e8', 'KING'),
              { square: 'c5', color: L3_GREEN },
              { square: 'd3', color: L3_GREEN },
              { square: 'e5', color: L3_GREEN },
            ],
          },
          missTexts: [
            'Not the start. **Find the check that forces it open.**',
            '**Rxe6+.**',
          ],
          replyText:
            'He took the rook. **Now the light squares around his king are open.**',
        },
        2: {
          hintText: '**Check from h5.**',
          missTexts: ['Not that. **Queen check.**', '**Qh5+.**'],
          replyText: 'g6. **His only move.**',
        },
        4: {
          hintText: '**Take on g6, with check.**',
          missTexts: ['Not that. **Take on g6.**', '**Bxg6+.**'],
          replyText: 'hxg6. **Forced again.**',
        },
        6: {
          hintText: '**Mate on g6.**',
          missTexts: [
            'Not that. **Take back on g6.**',
            '**Your other piece aimed at g6 takes it. Mate.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Rxe6+.** Every reply loses by force.',
        4: '**Sacrifice on g6, with check.** The king loses its last cover.',
      },
      doneText:
        '**Qxg6#.** Rook, then bishop, given up to open the king. **Every Black move was forced.**',
      hintText: 'Not the start. **Find the check that forces it open.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Lucena: linija iz Wikipedije (Lucena position), b8=Q dodat; provereno chess.js + Stockfish 18.
const L3_WALL = 'rgba(17, 198, 209, 0.3)';
const L3_CHECK = 'rgba(242, 53, 141, 0.45)';
const L3_BRIDGE = 'rgba(7, 218, 99, 0.5)';
const L3_DEAD = 'rgba(120, 120, 120, 0.5)';
const l3Fill = (squares: string[], color: string) =>
  squares.map((square) => ({ square, color, fill: true }));
const l3Arrow = (
  from: string,
  to: string,
  color = 'rgba(7, 218, 99, 0.85)'
) => ({
  from,
  to,
  color,
});
const l3Sq = (square: string, color = L3_WALL, label?: string) => ({
  square,
  color,
  fill: true,
  ...(label ? { label } : {}),
});
const L3_DAY_3_LUCENA: Lesson = {
  id: 'l3-d3-lucena',
  level: 3,
  day: 3,
  title: 'Lucena Position',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'When your king needs to step aside for the pawn, **build the bridge first.** Your rook on the 4th rank blocks every check the defense has left.',
  flatProgressSegments: true,
  piece: {
    name: 'lucena position',
    glyph: '♜',
    movement: 'static',
    bannerText: 'Building the Bridge',
  },
  intro: {
    title: 'Lucena position',
    text: "When your king steps aside for the pawn, the other rook checks you the whole way. **The fix: put your rook on the 4th rank first, so it blocks every check.** That's building the bridge.",
  },
  introSteps: [
    {
      text: "When your king steps aside for the pawn, the other rook checks you the whole way. **The fix: put your rook on the 4th rank first, so it blocks every check.** That's building the bridge.",
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - pokazna linija, svaki potez sa svojim oznakama ----------
    {
      id: 'p1-textbook-line',
      kind: 'puzzle',
      fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
      orientation: 'w',
      solution: [
        'c1d1',
        'd8e7',
        'd1d4',
        'a2a1',
        'b8c7',
        'a1c1',
        'c7b6',
        'c1b1',
        'b6c6',
        'b1c1',
        'c6b5',
        'c1b1',
        'd4b4',
        'b1g1',
        'b7b8q',
      ],
      requireExactPromotion: true,
      nonQueenPromotionText: 'Promote to a **Queen**.',
      suggestSolutionMoves: true,
      showSolutionArrowUpfront: true,
      moveGlyphs: { 12: '!' },
      prompt: 'Learn it: the textbook line',
      introText:
        "Your king already reached the queening square. **Now it has to get out of the pawn's way.** Play each move on the board or tap it here.",
      moveHighlights: {
        0: {
          arrows: [l3Arrow('c1', 'd1')],
          squares: [
            ...l3Fill(['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'], L3_WALL),
            { square: 'd8', color: L3_CHECK, fill: true, label: 'CHECK' },
          ],
        },
        2: {
          arrows: [l3Arrow('d1', 'd4')],
          squares: [
            {
              square: 'b4',
              color: 'rgba(7, 218, 99, 0.25)',
              fill: true,
              label: 'BRIDGE',
            },
            { square: 'c4', color: 'rgba(7, 218, 99, 0.25)', fill: true },
          ],
        },
        4: {
          arrows: [l3Arrow('b8', 'c7')],
          squares: l3Fill(['c1', 'c2', 'c3', 'c4', 'c5', 'c6'], L3_WALL),
        },
        6: {
          arrows: [l3Arrow('c7', 'b6')],
          squares: l3Fill(['b1', 'b2', 'b3', 'b4', 'b5'], L3_WALL),
        },
        8: {
          arrows: [l3Arrow('b6', 'c6')],
          squares: l3Fill(['c1', 'c2', 'c3', 'c4', 'c5'], L3_WALL),
        },
        10: {
          arrows: [l3Arrow('c6', 'b5')],
          squares: l3Fill(['b1', 'b2', 'b3', 'b4'], L3_WALL),
        },
        12: {
          arrows: [l3Arrow('d4', 'b4')],
          squares: [
            ...l3Fill(['b2', 'b3'], L3_DEAD),
            { square: 'b4', color: L3_BRIDGE, fill: true, label: 'BRIDGE' },
          ],
        },
        14: {
          arrows: [l3Arrow('b7', 'b8')],
          squares: [
            { square: 'b8', color: L3_BRIDGE, fill: true, label: 'QUEEN' },
          ],
        },
      },
      moveGuides: {
        0: {
          hintText: 'Follow the arrow: **Rd1+.**',
          replyText: 'Ke7. **The king steps away from the wall.**',
          replyHighlight: {
            arrows: [l3Arrow('d8', 'e7', L3_CHECK)],
            squares: [{ square: 'e7', color: L3_CHECK, fill: true }],
          },
        },
        2: {
          hintText: 'Follow the arrow: **Rd4.**',
          replyText: "Ra1. **Black's rook gets ready to check from behind.**",
          replyHighlight: { arrows: [l3Arrow('a2', 'a1', L3_CHECK)] },
        },
        4: {
          hintText: 'Follow the arrow: **Kc7.**',
          replyText:
            'Rc1+. **The king is on the c-file, so the rook checks from there.**',
          replyHighlight: {
            arrows: [l3Arrow('a1', 'c1', L3_CHECK)],
            squares: [
              ...l3Fill(['c2', 'c3', 'c4', 'c5', 'c6'], L3_CHECK),
              { square: 'c7', color: L3_CHECK, fill: true, label: 'CHECK' },
            ],
          },
        },
        6: {
          hintText: 'Follow the arrow: **Kb6.**',
          replyText:
            'Rb1+. **Same trick:** the rook switches to whatever file the king stands on.',
          replyHighlight: {
            arrows: [l3Arrow('c1', 'b1', L3_CHECK)],
            squares: [
              ...l3Fill(['b2', 'b3', 'b4', 'b5'], L3_CHECK),
              { square: 'b6', color: L3_CHECK, fill: true, label: 'CHECK' },
            ],
          },
        },
        8: {
          hintText: 'Follow the arrow: **Kc6.**',
          replyText: 'Rc1+. Check again.',
          replyHighlight: {
            arrows: [l3Arrow('b1', 'c1', L3_CHECK)],
            squares: [
              ...l3Fill(['c2', 'c3', 'c4', 'c5'], L3_CHECK),
              { square: 'c6', color: L3_CHECK, fill: true, label: 'CHECK' },
            ],
          },
        },
        10: {
          hintText: 'Follow the arrow: **Kb5.**',
          replyText:
            "Rb1+. **Every time the king comes close, the rook checks from behind.** That's what the bridge is for.",
          replyHighlight: {
            arrows: [l3Arrow('c1', 'b1', L3_CHECK)],
            squares: [
              ...l3Fill(['b2', 'b3', 'b4'], L3_CHECK),
              { square: 'b5', color: L3_CHECK, fill: true, label: 'CHECK' },
            ],
          },
        },
        12: {
          hintText: 'Follow the arrow: **Rb4.**',
          replyText:
            'Rg1. **No check left to give.** Whatever Black tries here changes nothing.',
          replyHighlight: {
            arrows: [l3Arrow('b1', 'g1', 'rgba(150, 150, 150, 0.6)')],
            squares: [
              { square: 'b4', color: L3_BRIDGE, fill: true, label: 'BRIDGE' },
            ],
          },
        },
        14: { hintText: 'Follow the arrow: **b8=Q.**' },
      },
      moveExplanations: {
        0: '**Rd1+.** The rook takes the d-file. **That whole file is a wall** the king cannot stand on.',
        2: '**Rd4.** The key regroup. **The rook heads for the 4th rank**, where the bridge gets built later.',
        4: "**Kc7.** The king steps out beside the pawn, **onto a file Black's rook can reach.**",
        6: '**Kb6.** Out of check, still close to the pawn.',
        8: '**Kc6.** Still working toward the pawn.',
        10: '**Kb5.** One more step.',
        12: '**Rb4.** The bridge. **Your rook stands between his rook and your king**, so the checks are over.',
      },
      doneText:
        '**b8=Q.** The pawn promotes and White is winning. **Rook to the 4th rank, king steps out, every check runs into the bridge.**',
      hintText:
        "We're learning this exact technique first. **Follow it through once**, then you try it yourself.",
      hintTextAlways: true,
    },
    // ---------- Part 2 - cela linija iz Part 1, sam, Hint za svaki potez ----------
    {
      id: 'p2-build-it-yourself',
      kind: 'puzzle',
      fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
      orientation: 'w',
      solution: [
        'c1d1',
        'd8e7',
        'd1d4',
        'a2a1',
        'b8c7',
        'a1c1',
        'c7b6',
        'c1b1',
        'b6c6',
        'b1c1',
        'c6b5',
        'c1b1',
        'd4b4',
        'b1g1',
        'b7b8q',
      ],
      requireExactPromotion: true,
      nonQueenPromotionText: 'Promote to a **Queen**.',
      moveGlyphs: { 12: '!' },
      prompt: 'Now you try it',
      introText:
        '**Same position. You play the whole line.** Stuck? Hit **Hint**.',
      preStepIntro: {
        title: 'Your turn',
        text: 'Same position, the whole line, **on your own.** Black answers the same way. **Stuck? Hit Hint.**',
        buttonText: "Let's go",
      },
      moveGuides: {
        0: {
          hintText: '**Check from the d-file.** Cut the king off.',
          highlight: { squares: [l3Sq('d1', L3_BRIDGE, 'NEXT')] },
        },
        2: {
          hintText:
            '**Rook to the 4th rank.** The bridge gets built there later.',
          highlight: { squares: [l3Sq('d4', L3_BRIDGE, 'NEXT')] },
        },
        4: {
          hintText: '**The king steps out beside the pawn.**',
          highlight: { squares: [l3Sq('c7', L3_BRIDGE, 'NEXT')] },
        },
        6: {
          hintText: '**Out of check, staying close to the pawn.**',
          highlight: { squares: [l3Sq('b6', L3_BRIDGE, 'NEXT')] },
        },
        8: {
          hintText: '**Out of check again.**',
          highlight: { squares: [l3Sq('c6', L3_BRIDGE, 'NEXT')] },
        },
        10: {
          hintText: '**One more step, toward your rook.**',
          highlight: { squares: [l3Sq('b5', L3_BRIDGE, 'NEXT')] },
        },
        12: {
          hintText: '**Build the bridge.** Block the check with the rook.',
          highlight: { squares: [l3Sq('b4', L3_BRIDGE, 'BRIDGE')] },
        },
        14: {
          hintText: '**Promote.**',
          highlight: { squares: [l3Sq('b8', L3_BRIDGE, 'QUEEN')] },
        },
      },
      moveExplanations: {
        12: '**Rb4.** The bridge. **No more checks.**',
      },
      doneText:
        '**b8=Q.** The whole Lucena, on your own. **Rook to the 4th rank, king steps out, the bridge stops the checks.**',
      hintText: 'Not this line. **Think back to the moves you just played.**',
      hintTextAlways: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// FEN-ovi od Dragutina; dometi lovaca izracunati (chess.js), ocene Stockfish 18.
const L3_GOOD = 'rgba(7, 218, 99, 0.85)';
const L3_BAD = 'rgba(242, 53, 141, 0.85)';
const L3_GOOD_FILL = 'rgba(7, 218, 99, 0.45)';
const L3_BAD_FILL = 'rgba(242, 53, 141, 0.45)';
const L3_NEUTRAL = '#11C6D1';
const l3Bishops = (
  good: { from: string; to: string[] },
  bad: { from: string; to: string[]; blockers: string[] }
) => ({
  arrows: [
    ...good.to.map((to) => ({ from: good.from, to, color: L3_GOOD })),
    ...bad.to.map((to) => ({ from: bad.from, to, color: L3_BAD })),
  ],
  squares: [
    { square: good.from, color: L3_GOOD_FILL, fill: true, label: 'GOOD' },
    { square: bad.from, color: L3_BAD_FILL, fill: true, label: 'BAD' },
    ...bad.blockers.map((square) => ({
      square,
      color: 'rgba(120, 120, 120, 0.5)',
      fill: true,
      label: 'BLOCKS',
    })),
  ],
});
const l3BishopQuiz = (
  id: string,
  fen: string,
  introText: string,
  correct: 0 | 1,
  right: string,
  wrong: string,
  outline: [string, string],
  reveal: ReturnType<typeof l3Bishops>
): LessonStep => ({
  id,
  kind: 'quiz',
  fen,
  orientation: 'w',
  solution: ['quiz'],
  prompt: 'Which bishop is better?',
  introText,
  quizOptions: ["White's bishop", "Black's bishop"],
  quizCorrectIndex: correct,
  quizExplanation: right,
  quizExplanationWrong: wrong,
  // Pre odgovora: samo neutralni okvir, posle odgovora zeleno/roze sa dometom.
  boardBackdrop: outline.map((square) => ({ square, color: L3_NEUTRAL })),
  quizBoardHighlight: reveal,
  doneText: '',
  hintText: '',
});

const L3_DAY_4_GOOD_BAD_BISHOP: Lesson = {
  id: 'l3-d4-good-bad-bishop',
  level: 3,
  day: 4,
  title: 'Good Bishop vs. Bad Bishop',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'A bishop is only as good as the diagonal its own pawns leave open. **Count the squares, not just the piece.**',
  flatProgressSegments: true,
  piece: {
    name: 'good and bad bishops',
    glyph: '♝',
    movement: 'static',
    bannerText: 'Good vs. Bad Bishop',
  },
  intro: {
    title: 'Good bishop, bad bishop',
    text: "A bishop's value isn't fixed. **It depends on whether its own pawns block its diagonals or leave them open.**",
  },
  introSteps: [
    {
      text: "A bishop's value isn't fixed. **It depends on whether its own pawns block its diagonals or leave them open.**",
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 1 - pokazni: Bc1 (1 polje) vs Bd6 (9 polja), Stockfish crni +2 ----------
    {
      id: 'p1-what-it-looks-like',
      kind: 'quiz',
      fen: 'r2qk2r/ppp2ppp/2nb1n2/3p4/3Pp3/N1P1P2N/PP3PPP/R1BQ1RK1 b kq - 0 1',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Good bishop, bad bishop',
      introText:
        "Same color bishops, different jobs. **White's bishop on c1 is stuck behind its own pawns: one square, d2.** Black's on d6 sits outside its pawns, **9 squares, including h2 next to White's king.** It's never about the bishop. **It's about whether its own pawns let it work.**",
      nextButtonText: 'Got it',
      quizBoardHighlight: l3Bishops(
        { from: 'd6', to: ['f8', 'h2', 'a3'] },
        { from: 'c1', to: ['d2'], blockers: ['e3', 'b2'] }
      ),
      doneText: '',
      hintText: '',
    },
    // ---------- Primer 2 - Bd3 (10 polja) vs Bc8 (1 polje), Stockfish beli +4 ----------
    l3BishopQuiz(
      'p2-quiz-white-better',
      'r1bqr1k1/ppp2ppp/2n1pn2/3pP3/3P4/N1PB1N2/PP3PPP/2RQ1RK1 w - - 0 1',
      "Two bishops, two diagonals. **Which one's actually earning its keep:** White's on d3, or Black's still at home on c8?",
      0,
      "Right. **White's bishop reaches 10 squares, all the way to h7 next to Black's king.** Black's is boxed in on c8 by its own pawns on b7 and e6: **one square.**",
      "Not this one. **Count how far each diagonal really goes.** White's bishop reaches 10 squares, up to h7 next to Black's king. Black's reaches one, d7, boxed in by its own pawns on b7 and e6.",
      ['d3', 'c8'],
      l3Bishops(
        { from: 'd3', to: ['h7', 'a6', 'b1', 'e2'] },
        { from: 'c8', to: ['d7'], blockers: ['b7', 'e6'] }
      )
    ),
    // ---------- Primer 3 - Bf5 (7 polja) vs Bd2 (2 polja), suprotne boje, Stockfish crni malo bolji ----------
    l3BishopQuiz(
      'p3-quiz-black-better',
      '8/pppk1ppp/4p3/3pPb2/3P1P2/2P1K1P1/PP1B3P/8 w - - 0 1',
      "Same question, different position. These bishops run on different colors, so **judge each one by its own pawns.** Which one is working: White's on d2, or Black's on f5?",
      1,
      "Right. **Black's bishop sits outside its pawns and reaches 7 squares**, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: **two squares, both useless.**",
      "Not this time. **Count the squares, don't assume.** Black's bishop reaches 7, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: two squares.",
      ['d2', 'f5'],
      l3Bishops(
        { from: 'f5', to: ['b1', 'h3', 'g6'] },
        { from: 'd2', to: ['c1', 'e1'], blockers: ['e3', 'c3'] }
      )
    ),
    // ---------- Primer 4 - popravi lovca: Bd7, Be8, Bg6 (beli tiho Be1/Bd2) ----------
    {
      id: 'p4-bonus-heal-the-bishop',
      kind: 'puzzle',
      fen: '2b5/2p1k1pp/1p2p3/p2pP3/P2P1P2/1PP1K3/3B3P/8 b - - 0 1',
      orientation: 'b',
      solution: ['c8d7', 'd2e1', 'd7e8', 'e1d2', 'e8g6'],
      prompt: 'Fix the bad bishop',
      introText:
        '**Black to move.** The bishop on c8 is doing nothing. **Find the 3-move plan that makes it a good bishop.**',
      preStepIntro: {
        title: 'Now fix it',
        text: "You can spot a bad bishop. **Now's the time to fix one and find the plan.** Two positions, both count.",
        buttonText: "Let's go",
      },
      moveGuides: {
        0: {
          hintText: 'First stop: **d7.**',
          highlight: {
            squares: [
              {
                square: 'd7',
                color: L3_GOOD_FILL,
                fill: true,
                label: 'NEXT STOP',
              },
            ],
          },
          missTexts: ['Not part of the plan. **First stop: d7.**', '**Bd7.**'],
        },
        2: {
          hintText: 'Next stop: **e8.**',
          highlight: {
            squares: [
              {
                square: 'e8',
                color: L3_GOOD_FILL,
                fill: true,
                label: 'NEXT STOP',
              },
            ],
          },
          missTexts: ['Not part of the plan. **Next stop: e8.**', '**Be8.**'],
        },
        4: {
          hintText: 'Last stop: **g6.**',
          highlight: {
            squares: [
              {
                square: 'g6',
                color: L3_GOOD_FILL,
                fill: true,
                label: 'NEXT STOP',
              },
            ],
          },
          missTexts: ['Not part of the plan. **Last stop: g6.**', '**Bg6.**'],
        },
      },
      moveExplanations: {
        0: '**Bd7.** Step one. Off c8, out from behind the pawns.',
        2: '**Be8.** Step two. Looks strange. **It clears the way to swing out to the kingside.**',
      },
      moveHighlights: {
        4: {
          arrows: [
            { from: 'g6', to: 'b1', color: L3_GOOD },
            { from: 'g6', to: 'h5', color: L3_GOOD },
            { from: 'g6', to: 'e8', color: L3_GOOD },
          ],
          squares: [
            { square: 'g6', color: L3_GOOD_FILL, fill: true, label: 'GOOD' },
          ],
        },
      },
      doneText:
        '**Bg6.** From here the bishop finally has a real diagonal, all the way to b1. **Same piece, different job.**',
      hintText:
        'Not part of the plan. **The bishop needs three moves to reach a good diagonal.**',
    },
    // ---------- Primer 5 - Bc2 (pretnja Qh7#; Stockfish: f5/f6 drze oko -1.3) ----------
    {
      id: 'p5-bonus-mating-bishop',
      kind: 'puzzle',
      fen: '5rk1/3bqp2/1p2p2p/p2pP1p1/P2P4/1BPQ1P2/6PP/5RK1 w - - 0 1',
      orientation: 'w',
      solution: ['b3c2'],
      moveGlyphs: { 0: '!' },
      prompt: 'Make it dangerous',
      introText:
        '**White to move.** Your bishop on b3 only bites into its own pawn chain. **Find the move that makes it dangerous.**',
      moveGuides: {
        0: {
          hintText:
            'The diagonal to **h7** opens the moment your queen leaves d3.',
          highlight: {
            squares: [
              { square: 'd3', color: L3_NEUTRAL },
              { square: 'h7', color: L3_BAD_FILL, fill: true, label: 'TARGET' },
              { square: 'b3', color: L3_GREEN },
            ],
          },
          missTexts: [
            "That doesn't change what the bishop's doing. **It needs the diagonal your queen is standing on.**",
            '**Bc2.**',
          ],
        },
      },
      moveHighlights: {
        0: {
          arrows: [
            { from: 'c2', to: 'h7', color: L3_GOOD },
            { from: 'd3', to: 'h7', color: L3_BAD },
          ],
          squares: [
            { square: 'c2', color: L3_GOOD_FILL, fill: true, label: 'GOOD' },
            { square: 'h7', color: L3_BAD_FILL, fill: true, label: 'Qh7#?' },
          ],
        },
      },
      doneText:
        '**Bc2.** Quiet, and dangerous. **The threat is Qh7#**: the queen leaves d3, the diagonal opens, and the king cannot take on h7. Black has to answer with f5 or f6.',
      hintText:
        "That doesn't change what the bishop's doing. **It needs the diagonal your queen is standing on.**",
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Dragon (Yugoslav Attack), glavna linija; provereno chess.js (svi potezi legalni, krajnji FEN iz tiketa).
const L3_DRAGON_LINE = [
  'e2e4',
  'c7c5',
  'g1f3',
  'd7d6',
  'd2d4',
  'c5d4',
  'f3d4',
  'g8f6',
  'b1c3',
  'g7g6',
  'c1e3',
  'f8g7',
  'f2f3',
  'e8g8',
  'd1d2',
  'b8c6',
  'e1c1',
  'c8d7',
  'c1b1',
  'a8c8',
];
const L3_START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const L3_SOFT = 'rgba(17, 198, 209, 0.22)';
const L3_FAINT_ARROW = 'rgba(150, 150, 150, 0.55)';
// Suprotne rokade: daminsko krilo (beli kralj) i kraljevo krilo (crni kralj) obojeni razlicito.
const L3_SPLIT_BOARD = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].flatMap(
  (f, fi) =>
    [1, 2, 3, 4, 5, 6, 7, 8].map((r) => ({
      square: `${f}${r}`,
      color: fi < 4 ? 'rgba(17, 198, 209, 0.16)' : 'rgba(242, 53, 141, 0.14)',
      fill: true,
    }))
);
const L3_DAY_5_DRAGON: Lesson = {
  id: 'l3-d5-sicilian-dragon',
  level: 3,
  day: 5,
  title: 'Sicilian Defense: Dragon',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "The Sicilian is Black's most popular answer to 1.e4, and the Dragon is one of its sharpest forms. **Opposite-side castling means both kings are racing, not hiding.**",
  flatProgressSegments: true,
  piece: {
    name: 'sicilian dragon',
    glyph: '♞',
    movement: 'static',
    bannerText: 'Sicilian Dragon',
  },
  intro: {
    title: 'Sicilian Defense',
    text: 'The Sicilian is the most popular answer to 1.e4, at every level up to the very top. Today you play one real, standard line: **the Dragon.** Watch for two things: **the kings castle on opposite sides**, and that turns the game into a race.',
  },
  introSteps: [
    {
      text: 'The Sicilian is the most popular answer to 1.e4, at every level up to the very top. Today you play one real, standard line: **the Dragon.** Watch for two things: **the kings castle on opposite sides**, and that turns the game into a race.',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - linija sa objasnjenjima, svaki potez sa svojim oznakama ----------
    {
      id: 'p1-learn-the-dragon',
      kind: 'puzzle',
      fen: L3_START_FEN,
      orientation: 'b',
      solution: L3_DRAGON_LINE,
      suggestSolutionMoves: true,
      hideHint: true,
      showSolutionArrowUpfront: true,
      prompt: 'Learn it: the Dragon',
      introText:
        "You're Black. **White opens 1.e4**, the most popular first move in chess, grabbing the center with the king's pawn. Play each move on the board or tap it here.",
      boardBackdrop: [l3Sq('e4', L3_SOFT, 'e4')],
      moveHighlights: {
        1: { arrows: [l3Arrow('c7', 'c5')], squares: [l3Sq('c5', L3_BRIDGE)] },
        3: { arrows: [l3Arrow('d7', 'd6')], squares: [l3Sq('d6', L3_BRIDGE)] },
        5: { arrows: [l3Arrow('c5', 'd4')], squares: [l3Sq('d4', L3_BRIDGE)] },
        7: {
          arrows: [l3Arrow('g8', 'f6'), l3Arrow('f6', 'e4', L3_BAD)],
          squares: [l3Sq('f6', L3_BRIDGE), l3Sq('e4', L3_CHECK, 'TARGET')],
        },
        9: {
          arrows: [l3Arrow('g7', 'g6')],
          squares: [l3Sq('g6', L3_BRIDGE, 'DRAGON'), l3Sq('g7', L3_SOFT)],
        },
        11: {
          arrows: [l3Arrow('f8', 'g7'), l3Arrow('g7', 'h8', L3_FAINT_ARROW)],
          squares: [l3Sq('g7', L3_BRIDGE)],
        },
        13: {
          arrows: [l3Arrow('e8', 'g8'), l3Arrow('h8', 'f8')],
          squares: [l3Sq('g8', L3_BRIDGE), l3Sq('f8', L3_BRIDGE)],
        },
        15: {
          arrows: [l3Arrow('b8', 'c6'), l3Arrow('c6', 'd4', L3_BAD)],
          squares: [l3Sq('c6', L3_BRIDGE), l3Sq('d4', L3_CHECK, 'PRESSURE')],
        },
        17: { arrows: [l3Arrow('c8', 'd7')], squares: [l3Sq('d7', L3_BRIDGE)] },
        19: {
          arrows: [l3Arrow('a8', 'c8'), l3Arrow('c8', 'c3', L3_BAD)],
          squares: [
            l3Sq('c8', L3_BRIDGE),
            ...l3Fill(['c7', 'c5', 'c4'], 'rgba(242, 53, 141, 0.2)'),
            l3Sq('b1', L3_CHECK, 'KING'),
          ],
        },
      },
      moveExplanations: {
        1: '**c5. This is the Sicilian Defense**, the most popular reply to 1.e4. Instead of mirroring White in the center, **Black strikes from the side.**',
        3: '**d6.** A quiet support move. It holds e5 and opens a path for the dark-squared bishop later.',
        5: "**cxd4.** The point of c5: **trade a wing pawn for one of White's central pawns.**",
        7: '**Nf6.** Development, and **it hits e4 right away.** White has to deal with that.',
        9: "**g6. This is the move that names the line.** The bishop goes to g7 next. The pawns on f7, g6, h7 are said to look like a **dragon's back.**",
        11: "**Bg7.** The fianchetto is done. **This bishop aims down the long diagonal**, one of Black's main weapons in the Dragon.",
        13: '**O-O.** Black castles kingside. The king looks safe, for now.',
        15: "**Nc6.** Development, and **a second attacker on White's knight on d4.**",
        17: '**Bd7.** The last minor piece out, keeping options open.',
        19: "**Rc8.** Black's side of the race: **the rook takes the c-file, pointed at White's king.** Both sides now attack where the other castled. That's the Dragon.",
      },
      moveGuides: {
        1: {
          hintText: 'Follow the arrow: **c5.**',
          replyText:
            'Nf3. White develops toward the center, **eyeing d4 and e5.**',
          replyHighlight: {
            arrows: [l3Arrow('g1', 'f3', L3_FAINT_ARROW)],
            squares: [l3Sq('d4', L3_SOFT), l3Sq('e5', L3_SOFT)],
          },
        },
        3: {
          hintText: 'Follow the arrow: **d6.**',
          replyText: 'd4. White offers a trade **right in the center.**',
          replyHighlight: {
            arrows: [l3Arrow('d2', 'd4', L3_FAINT_ARROW)],
            squares: [l3Sq('d4', L3_SOFT, 'TRADE'), l3Sq('c5', L3_SOFT)],
          },
        },
        5: {
          hintText: 'Follow the arrow: **cxd4.**',
          replyText:
            'Nxd4. The knight lands in the center. **This is the Open Sicilian**, the sharpest version of this opening.',
          replyHighlight: {
            arrows: [l3Arrow('f3', 'd4', L3_FAINT_ARROW)],
            squares: [
              l3Sq('d4', L3_SOFT),
              ...l3Fill(['b5', 'c6', 'e6', 'f5'], 'rgba(17, 198, 209, 0.12)'),
            ],
          },
        },
        7: {
          hintText: 'Follow the arrow: **Nf6.**',
          replyText:
            'Nc3. **Defends e4**, standard in this whole family of Sicilians.',
          replyHighlight: {
            arrows: [
              l3Arrow('b1', 'c3', L3_FAINT_ARROW),
              l3Arrow('c3', 'e4', L3_NEUTRAL),
            ],
            squares: [l3Sq('e4', L3_SOFT, 'DEFENDED')],
          },
        },
        9: {
          hintText: 'Follow the arrow: **g6.**',
          replyText:
            'Be3. Supports the knight on d4 and **clears d2 for the queen.**',
          replyHighlight: {
            arrows: [l3Arrow('c1', 'e3', L3_FAINT_ARROW)],
            squares: [l3Sq('d4', L3_SOFT), l3Sq('d2', L3_SOFT)],
          },
        },
        11: {
          hintText: 'Follow the arrow: **Bg7.**',
          replyText:
            "f3. Quiet-looking. **It's the first sign of White's plan:** a pawn storm on the kingside, right where Black's king is going.",
          replyHighlight: {
            arrows: [l3Arrow('f2', 'f3', L3_FAINT_ARROW)],
            squares: [l3Sq('e4', L3_SOFT), l3Sq('g4', L3_SOFT)],
          },
        },
        13: {
          hintText: 'Follow the arrow: **castle kingside.**',
          replyText:
            "Qd2. **This is the real signal.** The queen steps aside so White's king can go queenside next.",
          replyHighlight: {
            arrows: [
              l3Arrow('d1', 'd2', L3_FAINT_ARROW),
              l3Arrow('e1', 'c1', L3_NEUTRAL),
            ],
            squares: [l3Sq('c1', L3_SOFT, 'KING NEXT')],
          },
        },
        15: {
          hintText: 'Follow the arrow: **Nc6.**',
          replyText:
            "O-O-O. **There it is: opposite-side castling.** White's king goes queenside, Black's is kingside. **Both sides can throw pawns at the other king** without weakening their own. That's why the Sicilian turns into a race.",
          replyHighlight: {
            arrows: [
              l3Arrow('e1', 'c1', L3_NEUTRAL),
              l3Arrow('a1', 'd1', L3_NEUTRAL),
            ],
            squares: [
              ...L3_SPLIT_BOARD.filter(
                (q) => q.square !== 'c1' && q.square !== 'g8'
              ),
              l3Sq('c1', 'rgba(17, 198, 209, 0.5)', 'O-O-O'),
              l3Sq('g8', 'rgba(242, 53, 141, 0.5)', 'O-O'),
            ],
          },
        },
        17: {
          hintText: 'Follow the arrow: **Bd7.**',
          replyText:
            "Kb1. A safety move: **White's king steps off the c-file** before the real fight starts.",
          replyHighlight: {
            arrows: [l3Arrow('c1', 'b1', L3_FAINT_ARROW)],
            squares: [l3Sq('b1', L3_SOFT, 'SAFE')],
          },
        },
        19: { hintText: 'Follow the arrow: **Rc8.**' },
      },
      doneText:
        "**That's the Dragon.** Popular, sharp, opposite-side castling. **Now play it yourself.**",
      hintText:
        "We're learning this exact line first. **Follow it through once**, then branch out later.",
      hintTextAlways: true,
    },
    // ---------- Part 2 - ista linija, crni sam ----------
    {
      id: 'p2-play-the-dragon',
      kind: 'puzzle',
      fen: L3_START_FEN,
      orientation: 'b',
      solution: L3_DRAGON_LINE,
      prompt: 'Now you try it',
      introText: "Same line, the Dragon. **This time you find Black's moves.**",
      preStepIntro: {
        title: 'Your turn',
        text: "Same line, no explanations. **You find Black's moves.** Hints are there if you get stuck.",
        buttonText: "Let's go",
      },
      moveGuides: {
        1: {
          hintText: '**The move that makes it a Sicilian.**',
          highlight: { squares: [l3Sq('c5', L3_BRIDGE, 'SICILIAN')] },
        },
        3: {
          hintText: '**Support a central square, free a bishop later.**',
          highlight: { squares: [l3Sq('d6', L3_BRIDGE)] },
        },
        5: {
          hintText: '**These two pawns can trade.**',
          highlight: {
            squares: [l3Sq('c5', L3_BRIDGE), l3Sq('d4', L3_SOFT, 'TRADE')],
          },
        },
        7: {
          hintText: "**Develop a piece that hits White's last central pawn.**",
          highlight: {
            squares: [l3Sq('f6', L3_BRIDGE), l3Sq('e4', L3_CHECK, 'TARGET')],
          },
        },
        9: {
          hintText: '**The move that names the whole variation.**',
          highlight: { squares: [l3Sq('g6', L3_BRIDGE, 'DRAGON')] },
        },
        11: {
          hintText: '**Finish the fianchetto.**',
          highlight: { squares: [l3Sq('g7', L3_BRIDGE)] },
        },
        13: {
          hintText: '**Get the king safe, kingside.**',
          highlight: { squares: [l3Sq('g8', L3_BRIDGE, 'KING')] },
        },
        15: {
          hintText: "**A second piece on White's knight.**",
          highlight: {
            squares: [l3Sq('c6', L3_BRIDGE), l3Sq('d4', L3_CHECK, 'KNIGHT')],
          },
        },
        17: {
          hintText: '**Last minor piece out.**',
          highlight: { squares: [l3Sq('d7', L3_BRIDGE)] },
        },
        19: {
          hintText: "**Point a rook down the c-file, at White's king.**",
          highlight: {
            squares: [
              l3Sq('c8', L3_BRIDGE),
              ...l3Fill(['c7', 'c5', 'c4'], 'rgba(242, 53, 141, 0.2)'),
            ],
          },
        },
      },
      doneText:
        '**The whole Dragon, from memory.** Opposite-side castling, and both sides already aiming at the other king.',
      hintText: 'Not this line. **Think back to the moves you just played.**',
      hintTextAlways: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// FEN-ovi od Dragutina; provereno chess.js + Stockfish 18 (odgovori protivnika = prvi izbor Stockfish-a).
const l3Trap = (
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  solution: string[],
  introText: string,
  hint: string,
  hintSquares: {
    square: string;
    color: string;
    fill?: boolean;
    label?: string;
  }[],
  explanation: string,
  replyText: string,
  captureHint: string,
  prize: string,
  doneText: string,
  wrong: string
): LessonStep => ({
  id,
  kind: 'puzzle',
  fen,
  orientation,
  solution,
  moveGlyphs: { 0: '!' },
  prompt: 'Trap it',
  introText,
  moveGuides: {
    0: {
      hintText: hint,
      highlight: { squares: hintSquares },
      missTexts: [
        wrong,
        `**${explanation.match(/^\*\*([^*]+)\*\*/)?.[1] ?? ''}**`,
      ],
      replyText,
    },
    2: {
      hintText: captureHint,
      missTexts: ['Not that. **Take it.**', captureHint],
    },
  },
  moveExplanations: { 0: explanation },
  moveBackdrops: { 0: [l3Prize(prize)], 2: [l2PrizeWon(prize)] },
  doneText,
  hintText: wrong,
});

const L3_DAY_6_TRAPPED_PIECE: Lesson = {
  id: 'l3-d6-trapped-piece',
  level: 3,
  day: 6,
  title: 'Trapped Piece',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "A piece doesn't need to be attacked to be lost. **Check if it has anywhere left to run.**",
  flatProgressSegments: true,
  piece: {
    name: 'trapped pieces',
    glyph: '♞',
    movement: 'static',
    bannerText: 'Trapped Piece',
  },
  intro: {
    title: 'Trapped piece',
    text: "A piece can be lost before it's even attacked. **If it has nowhere safe left to go, it's already trapped.**",
  },
  introSteps: [
    {
      text: "A piece can be lost before it's even attacked. **If it has nowhere safe left to go, it's already trapped.**",
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 1 - pokazni: Ra1 Rb8 Rxa5 (Stockfish +2.6) ----------
    {
      id: 'p1-worked-trapped-knight',
      kind: 'puzzle',
      fen: '2r3k1/p1p2pbp/5n2/n7/8/2NP2P1/2PP1PBP/4R1K1 w - - 0 1',
      orientation: 'w',
      solution: ['e1a1', 'c8b8', 'a1a5'],
      moveGlyphs: { 0: '!' },
      prompt: 'Worked example',
      introText:
        "Watch this one first. **Black's knight on a5 has four squares, and you cover all of them**: b3 and c4 with pawns, b7 and c6 with your bishop. It's trapped. **Now aim a rook at it.** Follow the arrow.",
      showSolutionArrowUpfront: true,
      boardBackdrop: [
        l3Mark('a5', 'TRAPPED'),
        ...['b3', 'c4', 'b7', 'c6'].map((square) => ({
          square,
          color: 'rgba(120, 120, 120, 0.45)',
          fill: true,
          label: 'COVERED',
        })),
      ],
      moveGuides: {
        0: {
          hintText: 'Follow the arrow: **Ra1.**',
          missTexts: ['Not that. **Follow the arrow: Ra1.**', '**Ra1.**'],
          replyText: 'Rb8. **The knight still has nowhere to go.**',
        },
        2: {
          hintText: '**Take the knight.**',
          highlight: { squares: [l3Prize('a5')] },
          missTexts: ['Not that. **Take the knight.**', '**Rxa5.**'],
        },
      },
      moveHighlights: {
        0: {
          arrows: [{ from: 'a1', to: 'a5', color: L3_BAD }],
          squares: [l3Mark('a5', 'TRAPPED')],
        },
      },
      moveBackdrops: { 2: [l2PrizeWon('a5')] },
      moveExplanations: {
        0: '**Ra1.** The rook sees straight down to a5. **Whatever Black plays, the knight falls.**',
      },
      doneText:
        "**Rxa5.** The knight wasn't attacked at first. **It just had nowhere to run.** Your turn from here.",
      hintText: 'Not that. **Follow the arrow: Ra1.**',
      hintTextAlways: true,
    },
    // ---------- Primer 2 - Ra7 Qxa7 Qxa7 ----------
    l3Trap(
      'p2-queen-no-square',
      'Q2b2k1/2q3pp/2p1p1p1/2PpP3/3B2P1/3KP3/5r2/R7 w - - 6 28',
      'w',
      ['a1a7', 'c7a7', 'a8a7'],
      "**White to move.** Black's queen on c7 is about to get trapped.",
      '**Attack the queen along the 7th rank.**',
      [
        l3Fill(['a7', 'b7'], L3_SOFT)[0],
        l3Fill(['b7'], L3_SOFT)[0],
        l3Mark('c7', 'QUEEN'),
        { square: 'a1', color: L3_GREEN },
      ],
      '**Ra7.** The queen has no good square. **Taking the rook is her best try.**',
      'Qxa7. She had to.',
      '**Take the queen back.**',
      'a7',
      '**Qxa7.** Rook for a queen. **She had nowhere else to go.**',
      "The queen's still safe. **You haven't attacked it yet.**"
    ),
    // ---------- Primer 3 - Kg3 Kg6 Kxh4 (Stockfish +12) ----------
    l3Trap(
      'p3-rook-boxed-in',
      '8/2R3pk/7p/p7/6Pr/7P/7K/8 w - - 1 37',
      'w',
      ['h2g3', 'h7g6', 'g3h4'],
      "**White to move.** Black's rook on h4 is boxed in by its own pawns, and yours. **Bring the king.**",
      '**The rook has no safe square.** Your king closes the box.',
      [l3Mark('h4', 'TRAPPED'), { square: 'h2', color: L3_GREEN }],
      '**Kg3.** Now the rook has no safe square. **It is lost, whatever Black tries.**',
      'Kg6. Nothing saves it.',
      '**Take the rook.**',
      'h4',
      '**Kxh4.** Your king did the trapping and the taking.',
      'The rook can still hold on. **It needs your king to close in.**'
    ),
    // ---------- Primer 4 - Bc7 Qxc7 Qxc7 (Qxc7 je jedini potez dame) ----------
    l3Trap(
      'p4-queen-boxed-by-own-pieces',
      'rnbqkb1r/pp1ppppp/5n2/8/5B2/4PN2/PPQ2PPP/RN2KB1R w KQkq - 3 8',
      'w',
      ['f4c7', 'd8c7', 'c2c7'],
      "**White to move.** Black's own pieces box in their queen. **Find the move that finishes it.**",
      '**Attack the queen on her one open diagonal.**',
      [
        l3Mark('d8', 'QUEEN'),
        l3Sq('c7', L3_SOFT),
        l3Sq('b6', L3_SOFT),
        l3Sq('a5', L3_SOFT),
        { square: 'f4', color: L3_GREEN },
      ],
      '**Bc7.** Her own pieces block every other square. **Qxc7 is her only move.**',
      'Qxc7. Forced.',
      '**Take the queen.**',
      'c7',
      '**Qxc7.** Bishop for a queen. **Her own pieces did the trapping.**',
      "The queen's still breathing. **Attack it on its one open diagonal.**"
    ),
    // ---------- Primer 5 - crni: Rh8 Qxh8+ Bxh8 ----------
    l3Trap(
      'p5-queen-grabbed-h7',
      'r1bqk1r1/2pp1p1Q/1pn1pbp1/p7/3PPPP1/P1N5/1PP1N2P/2KR1B1R b q - 0 16',
      'b',
      ['g8h8', 'h7h8', 'f6h8'],
      "**Black to move.** White's queen grabbed a pawn on h7 and **now it's stuck.**",
      '**Attack the queen directly.**',
      [
        l3Mark('h7', 'QUEEN'),
        l3Sq('h8', L3_SOFT),
        { square: 'g8', color: L3_GREEN },
      ],
      '**Rh8.** The queen has no square. **Taking the rook is her best try.**',
      'Qxh8+. She had to.',
      '**Take the queen back.**',
      'h8',
      '**Bxh8.** Rook for a queen. **Greedy queens get trapped.**',
      'The queen can still get away. **Attack it directly first.**'
    ),
    // ---------- Primer 6 - b4 Qxb4 axb4 ----------
    l3Trap(
      'p6-poisoned-pawn',
      '6k1/1p3pb1/pn2p1pp/q2pP3/3P4/P1N2N1P/1P3PP1/2Q3K1 w - - 1 24',
      'w',
      ['b2b4', 'a5b4', 'a3b4'],
      "**White to move.** Black's queen looks safe on a5. **It isn't.** Find the pawn move that traps it.",
      '**Attack the queen with a pawn.**',
      [l3Mark('a5', 'QUEEN'), { square: 'b2', color: L3_GREEN }],
      '**b4.** The queen has no good square. **Taking the pawn is her best try.**',
      'Qxb4. She had to.',
      '**Take the queen with your pawn.**',
      'b4',
      '**axb4.** A pawn for a queen. **She had nowhere good to go.**',
      "The queen's not under pressure yet. **Attack it with the pawn.**"
    ),
    // ---------- Primer 7 - crni: Bd5 Rd1 Bxb7 (Stockfish +4) ----------
    l3Trap(
      'p7-overextended-queen',
      'rn1q1rk1/pQ3pp1/4b2p/1B6/2N5/2P3P1/PP3P1P/R4RK1 b - - 0 19',
      'b',
      ['e6d5', 'f1d1', 'd5b7'],
      "**Black to move.** White's queen sits deep on b7. **Attack it, and there's no good square left.**",
      '**Attack the queen with the bishop.**',
      [
        l3Mark('b7', 'QUEEN'),
        l3Sq('d5', L3_SOFT),
        { square: 'e6', color: L3_GREEN },
      ],
      '**Bd5.** Every square the queen tries still loses material.',
      'The rook to d1 hits your queen back. **Take first.**',
      '**Take the queen.**',
      'b7',
      '**Bxb7.** The queen went too deep. **No way back.**',
      "The queen's still comfortable. **Attack it with the bishop.**"
    ),
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Prva partija u trecoj turi (tiket: Pawny 7.0, 1150-1350). Isti mehanizam kao Leo, fiksni rejting.
const L3_BEN_LINES = [
  "First game at this level. Let's see where you're at.",
  'I know this opening. Do you?',
  "That's a book move. I've read the book.",
  'Every tempo counts at this level.',
  'Interesting. Not what the engine would play.',
  "You're thinking longer. Good. Me too.",
  "Loose pieces don't last long here.",
  "Fine move. I'll find the reply.",
  'The theory runs out in the middlegame. Welcome.',
  'Still level. For now.',
];
const L3_DAY_7_BEN: Lesson = {
  id: 'l3-d7-game-vs-ben',
  level: 3,
  day: 7,
  title: 'Game vs Ben',
  endScreenTitle: 'Game over vs. Ben ({rating})',
  piece: {
    name: 'ben',
    glyph: '♟',
    movement: 'mascot',
    bannerText: 'Ben ({rating})',
    subBannerText: 'Rated 1150–1350',
  },
  intro: {
    title: 'Meet Ben',
    text: "**Your first game at the 1200-1600 level.** Ben knows his openings and checks every line. Today's rating: **{rating}**. Full game, no hints.",
  },
  introSteps: [
    {
      text: "**Your first game at the 1200-1600 level.** Ben knows his openings and checks every line. Today's rating: **{rating}**. Full game, no hints.",
      buttonText: 'Ready',
    },
  ],
  pawnyAvatar: '/opponents/ben.webp',
  opponentName: 'Ben',
  opponentTagline: 'Theorist',
  pawnyAvatarFramed: true,
  // Nastavak skale posle Lea (1200): raspon iz tiketa, jitter 40, klamp 1100-1400.
  pawnyRating: {
    fixed: 1250,
    min: 1150,
    max: 1350,
    jitter: 40,
    clampMin: 1100,
    clampMax: 1400,
    randomAtMin: 0.05,
    randomAtMax: 0,
  },
  steps: [
    {
      id: 'vs-ben',
      kind: 'freePlay',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: [],
      prompt: 'Game vs Ben',
      introText: "Make your first move **whenever you're ready**.",
      hintText: '',
      doneText:
        'First game at this level, done. **No puzzles, no hints, just you.**',
      freePlayMessages: L3_BEN_LINES,
    },
  ],
  endScreenButtons: L2_PAWNY_END_BUTTONS,
};

// FEN-ovi od Dragutina; Part 2 primer 2 rekonstruisan (top nazad na a1), primer 5 beli na potezu (iz tiketa).
const L3_ORANGE = 'rgba(255, 165, 0, 0.35)';
const L3_ROOK_GREEN = 'rgba(7, 218, 99, 0.35)';
const l3Rank = (rank: number, color: string) =>
  ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((f) => ({
    square: `${f}${rank}`,
    color,
    fill: true,
  }));
const l3File = (file: string, from: number, to: number, color: string) =>
  Array.from({ length: to - from + 1 }, (_, i) => ({
    square: `${file}${from + i}`,
    color,
    fill: true,
  }));
const l3RookWatch = (
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  playMoveOnLoad: string | string[] | undefined,
  prompt: string,
  introText: string,
  highlight: NonNullable<LessonStep['quizBoardHighlight']>,
  nextButtonText = 'Got it'
): LessonStep => ({
  id,
  kind: 'quiz',
  fen,
  orientation,
  solution: ['quiz'],
  ...(playMoveOnLoad ? { playMoveOnLoad } : {}),
  prompt,
  introText,
  nextButtonText,
  quizBoardHighlight: highlight,
  doneText: '',
  hintText: '',
});
const l3RookPuzzle = (
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  uci: string,
  introText: string,
  hint: string,
  hintSquares: NonNullable<
    NonNullable<LessonStep['moveGuides']>[number]['highlight']
  >['squares'],
  wrong: string,
  doneText: string,
  extra: Partial<LessonStep> = {}
): LessonStep => ({
  id,
  kind: 'puzzle',
  fen,
  orientation,
  solution: [uci],
  prompt: 'Find the rook move',
  introText,
  moveGuides: {
    0: {
      hintText: hint,
      highlight: { squares: hintSquares },
      missTexts: [wrong],
    },
  },
  doneText,
  hintText: wrong,
  ...extra,
});

const L3_DAY_8_WHAT_ROOKS_LOVE: Lesson = {
  id: 'l3-d8-what-rooks-love',
  level: 3,
  day: 8,
  title: 'What Rooks Love',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'A rook wants **an open file, a partner, the rank behind the enemy pawns, or a lift into the attack.** Give it one of those and it stops being a back-rank piece.',
  flatProgressSegments: true,
  piece: {
    name: 'rooks',
    glyph: '♜',
    movement: 'static',
    bannerText: 'What Rooks Love',
  },
  intro: {
    title: 'What rooks love',
    text: 'A rook is only as good as the line in front of it. **Open file, doubled up, deep in the enemy camp, or lifted into the attack.** That is what a rook is always looking for.',
  },
  introSteps: [
    {
      text: 'A rook is only as good as the line in front of it. **Open file, doubled up, deep in the enemy camp, or lifted into the attack.** That is what a rook is always looking for.',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - pet pokaznih koraka ----------
    l3RookWatch(
      'w1-open-file',
      'r1bq1rk1/1p2bpp1/n2p1n1p/p2Np3/4P3/3BBN2/PP3PPP/2RQ1RK1 w - - 0 1',
      'w',
      undefined,
      'The open file',
      "**Rc1.** No pawns on the c-file for anyone. **This rook sees all the way down the board.** That's an open file: nothing in the way.",
      {
        arrows: [{ from: 'a1', to: 'c1', color: L3_FAINT_ARROW }],
        squares: [
          ...l3File('c', 2, 7, L3_ROOK_GREEN),
          { square: 'c1', color: L3_GOOD_FILL, fill: true, label: 'OPEN FILE' },
        ],
      }
    ),
    l3RookWatch(
      'w2-doubling',
      '5rk1/4bpp1/rq1p1n1p/2p1p3/2P1P3/1NQ1B3/P1R2PPP/3R2K1 b - - 0 1',
      'b',
      'f8a8',
      'Doubling up',
      '**Rfa8.** Two rooks, one file. **Whatever happens on the a-file, they back each other up.** A rook gets much stronger when its partner joins it.',
      {
        arrows: [{ from: 'f8', to: 'a8', color: L3_GOOD }],
        squares: [
          { square: 'a8', color: L3_GOOD_FILL, fill: true, label: 'DOUBLED' },
          { square: 'a7', color: L3_ROOK_GREEN, fill: true },
          { square: 'a6', color: L3_GOOD_FILL, fill: true },
        ],
      }
    ),
    l3RookWatch(
      'w3-seventh-rank',
      'r2n1rk1/pb3pp1/1p5p/2p1p3/2P1P3/1P2BP2/P1R1N1PP/3R2K1 w - - 0 1',
      'w',
      'd1d7',
      'Behind the pawns',
      "**Rd7.** This rank sits right behind Black's pawns. **The rook hits them from the side**, where they can't fight back. A rook loves getting there.",
      {
        arrows: [{ from: 'd1', to: 'd7', color: L3_GOOD }],
        squares: [
          ...l3Rank(7, L3_ORANGE).filter((q) => q.square !== 'd7'),
          { square: 'd7', color: L3_GOOD_FILL, fill: true, label: 'DEEP' },
        ],
      }
    ),
    l3RookWatch(
      'w4-doubled-on-rank',
      '3r2k1/5pp1/1p5p/p3p3/R3P3/1P3P2/P1r3PP/5RK1 b - - 0 1',
      'b',
      'd8d2',
      'Doubled on that rank',
      "**Rdd2.** Same idea as doubling on a file, on that dangerous rank instead. **Two rooks deep in White's camp, side by side.** That's about as dangerous as a rook pair gets.",
      {
        arrows: [{ from: 'd8', to: 'd2', color: L3_GOOD }],
        squares: [
          ...l3Rank(2, L3_ORANGE).filter(
            (q) => q.square !== 'c2' && q.square !== 'd2'
          ),
          { square: 'c2', color: L3_GOOD_FILL, fill: true, label: 'DOUBLED' },
          { square: 'd2', color: L3_GOOD_FILL, fill: true },
        ],
      }
    ),
    l3RookWatch(
      'w5-lift',
      'r2r2k1/2n2p2/qp3Q2/p3p3/7p/1P3P2/2P3PP/R4RK1 w - - 0 1',
      'w',
      'a1a4',
      'The lift',
      "**Ra4.** First the rook climbs off the back rank. **It isn't attacking yet**, it just gets to a rank where it can swing sideways.",
      {
        arrows: [{ from: 'a1', to: 'a4', color: L3_GOOD }],
        squares: [
          ...l3Rank(4, 'rgba(17, 198, 209, 0.25)').filter(
            (q) => q.square !== 'a4'
          ),
          { square: 'a4', color: L3_GOOD_FILL, fill: true, label: 'LIFT' },
        ],
      }
    ),
    l3RookWatch(
      'w6-swing',
      'r2r2k1/2n2p2/qp3Q2/p3p3/R6p/1P3P2/2P3PP/5RK1 b - - 1 1',
      'w',
      ['g8h7', 'a4h4'],
      'The swing',
      "**Rxh4+.** That's the point of the lift. **One move up, one move sideways**, and the rook from a1 gives check next to the king.",
      {
        arrows: [{ from: 'a4', to: 'h4', color: L3_BAD }],
        squares: [
          { square: 'h4', color: L3_GOOD_FILL, fill: true, label: 'SWING' },
          { square: 'h7', color: L3_BAD_FILL, fill: true, label: 'CHECK' },
        ],
      }
    ),
    // ---------- Part 2 - isti primeri, ispremestani, korisnik nalazi potez ----------
    l3RookPuzzle(
      'p1-double-on-rank',
      '3r2k1/5pp1/1p5p/p3p3/R3P3/1P3P2/P1r3PP/5RK1 b - - 0 1',
      'b',
      'd8d2',
      "**Black to move.** Double your rooks on White's 2nd rank.",
      'Your rook is already on **c2**. Put the other one next to it.',
      [
        { square: 'c2', color: L3_GOOD_FILL, fill: true, label: 'ROOK' },
        { square: 'd2', color: L3_ROOK_GREEN, fill: true },
      ],
      "That doesn't put your rooks together. **Where's the other rook already sitting?**",
      "**Rdd2.** Both rooks, same rank, right in White's camp.",
      {
        preStepIntro: {
          title: 'Now you find it',
          text: 'Same five ideas, one move earlier, in a new order. **Find the rook move.** Hints are there if you need them.',
          buttonText: "Let's go",
        },
      }
    ),
    l3RookPuzzle(
      'p2-open-file',
      'r1bq1rk1/1p2bpp1/n2p1n1p/p2Np3/4P3/3BBN2/PP3PPP/R2Q1RK1 w - - 0 1',
      'w',
      'a1c1',
      '**White to move.** Put your rook on the file that is completely open.',
      '**The c-file** has no pawns on it.',
      l3File('c', 1, 7, L3_ROOK_GREEN),
      "That rook's still on the side. **Which file has no pawns on it at all?**",
      '**Rc1.** Straight onto the one file nothing blocks.'
    ),
    {
      id: 'p3-lift-and-swing',
      kind: 'puzzle',
      fen: 'r2r2k1/2n2p2/qp3Q2/p3p3/7p/1P3P2/2P3PP/R4RK1 w - - 0 1',
      orientation: 'w',
      solution: ['a1a4', 'g8h7', 'a4h4'],
      moveGlyphs: { 2: '!' },
      prompt: 'Find the rook move',
      introText:
        '**White to move.** Lift the rook off the back rank. **It is about to swing into the attack.**',
      moveGuides: {
        0: {
          hintText: '**Climb up the a-file first.**',
          highlight: { squares: l3File('a', 2, 4, L3_ROOK_GREEN) },
          missTexts: [
            "That rook's still stuck on the back rank. **Climb it up the file first.**",
          ],
          replyText: 'Kh7. **Now swing.**',
        },
        2: {
          hintText: '**The 4th rank is open all the way to h4.**',
          highlight: {
            squares: [
              ...l3Rank(4, 'rgba(17, 198, 209, 0.25)').filter(
                (q) => q.square !== 'a4'
              ),
              { square: 'h7', color: L3_BAD_FILL, fill: true, label: 'KING' },
            ],
          },
          missTexts: [
            "The rook's in position. **Swing it all the way across the open rank.**",
          ],
        },
      },
      moveExplanations: {
        0: '**Ra4.** Up off the back rank. Now it can go sideways.',
      },
      doneText: '**Rxh4+.** One lift, one swing, check next to the king.',
      hintText:
        "That rook's still stuck on the back rank. **Climb it up the file first.**",
    },
    l3RookPuzzle(
      'p4-doubling',
      '5rk1/4bpp1/rq1p1n1p/2p1p3/2P1P3/1NQ1B3/P1R2PPP/3R2K1 b - - 0 1',
      'b',
      'f8a8',
      '**Black to move.** Bring the other rook to join the one on the a-file.',
      'Your rook on **a6** owns the a-file. Join it.',
      [
        { square: 'a6', color: L3_GOOD_FILL, fill: true, label: 'ROOK' },
        ...l3File('a', 7, 8, L3_ROOK_GREEN),
      ],
      "That doesn't connect your rooks. **Where's your other rook headed?**",
      '**Rfa8.** Both rooks, one file, backing each other up.'
    ),
    l3RookPuzzle(
      'p5-seventh-rank',
      'r2n1rk1/pb3pp1/1p5p/2p1p3/2P1P3/1P2BP2/P1R1N1PP/3R2K1 w - - 0 1',
      'w',
      'd1d7',
      "**White to move.** Get a rook onto the rank right behind Black's pawns.",
      "**The 7th rank**, right behind Black's pawns.",
      l3Rank(7, L3_ORANGE),
      "That rook's still on the back rank. **One rank deeper, and it's in Black's camp.**",
      '**Rd7.** Right behind the pawns, attacking from the side.'
    ),
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Philidor (pozicija iz tiketa, samostalno konstruisana): chess.js + Stockfish 18, cela linija 0.00.
const L3_PHIL_LINE = [
  'a1a3',
  'h8h2',
  'e1d1',
  'e5f4',
  'd1e1',
  'e4e3',
  'a3a8',
  'f4f3',
  'a8f8',
  'f3e4',
  'f8e8',
  'e4f4',
  'e8f8',
  'f4e5',
  'f8e8',
];
const L3_BLUE = 'rgba(17, 120, 209, 0.35)';
const l3PhilWatch = (
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  playMoveOnLoad: string | string[],
  prompt: string,
  introText: string,
  highlight: NonNullable<LessonStep['quizBoardHighlight']>,
  first = false
): LessonStep => ({
  ...l3RookWatch(
    id,
    fen,
    orientation,
    playMoveOnLoad,
    prompt,
    introText,
    highlight
  ),
  // Ceo Part 1 je jedan segment trake (puni se korak po korak).
  ...(first
    ? {}
    : { excludeFromProgress: true, progressAttachToPrevious: true }),
});
const L3_DAY_9_PHILIDOR: Lesson = {
  id: 'l3-d9-philidor',
  level: 3,
  day: 9,
  title: 'The Philidor Position',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'Rook vs. rook and pawn: **rook on the rank between king and pawn**, hold it as long as you can, **then check from behind.** A draw you can hold with your eyes closed.',
  flatProgressSegments: true,
  piece: {
    name: 'philidor position',
    glyph: '♜',
    movement: 'static',
    bannerText: 'Philidor Draw',
  },
  intro: {
    title: 'The Philidor drawing position',
    text: 'Rook and pawn vs. rook is one of the most common endgames there is. **Down the pawn, you can still hold the draw.** It starts with one move: **your rook on the rank between their king and their pawn.** Watch what that one move does.',
  },
  introSteps: [
    {
      text: 'Rook and pawn vs. rook is one of the most common endgames there is. **Down the pawn, you can still hold the draw.** It starts with one move: **your rook on the rank between their king and their pawn.** Watch what that one move does.',
      title: 'The Philidor drawing position',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - pokazna linija, Got it posle svakog poteza ----------
    l3PhilWatch(
      'w1-ra3',
      '7r/8/8/4k3/4p3/8/8/R3K3 w - - 0 1',
      'w',
      'a1a3',
      'Key moment 1 of 3',
      "**Ra3! This is the core of the whole defense.** Your rook takes the 3rd rank, and **Black's king must never step onto it.** (Defending with Black, it's the 6th rank.) Hold that rank and the king can never get in front of its pawn.",
      {
        arrows: [{ from: 'a1', to: 'a3', color: 'rgba(255, 196, 0, 0.95)' }],
        squares: [
          ...l3Rank(3, L3_ROOK_GREEN).filter(
            (q) => !['a3', 'd3', 'e3', 'f3'].includes(q.square)
          ),
          { square: 'a3', color: L3_GOOD_FILL, fill: true, label: 'KEY' },
          ...['d3', 'e3', 'f3'].map((square, i) => ({
            square,
            color: L3_BAD_FILL,
            fill: true,
            ...(i === 1 ? { label: 'NO ENTRY' } : {}),
          })),
        ],
      },
      true
    ),
    l3PhilWatch(
      'w2-rh2',
      '7r/8/8/4k3/4p3/R7/8/4K3 b - - 1 1',
      'w',
      'h8h2',
      'Black tries something',
      "**Rh2.** Black's rook moves around. **It doesn't touch the real problem:** the king still can't set foot on the 3rd rank.",
      {
        arrows: [{ from: 'h8', to: 'h2', color: L3_FAINT_ARROW }],
        squares: l3Rank(3, L3_ROOK_GREEN),
      }
    ),
    l3PhilWatch(
      'w3-kd1',
      '8/8/8/4k3/4p3/R7/7r/4K3 w - - 2 2',
      'w',
      'e1d1',
      'White waits',
      '**Kd1.** Nothing urgent to do. **While the rook holds the 3rd rank, White just waits.** Black has no way to make progress.',
      {
        arrows: [{ from: 'e1', to: 'd1', color: L3_GOOD }],
        squares: l3Rank(3, L3_ROOK_GREEN),
      }
    ),
    l3PhilWatch(
      'w4-kf4',
      '8/8/8/4k3/4p3/R7/7r/3K4 b - - 3 2',
      'w',
      'e5f4',
      'The king creeps closer',
      '**Kf4.** The king creeps closer. **f3 and g3 are still on the guarded rank**, still off-limits.',
      {
        arrows: [{ from: 'e5', to: 'f4', color: L3_FAINT_ARROW }],
        squares: [
          { square: 'f3', color: L3_ORANGE, fill: true, label: 'NO ENTRY' },
          { square: 'g3', color: L3_ORANGE, fill: true },
        ],
      }
    ),
    l3PhilWatch(
      'w5-ke1',
      '8/8/8/8/4pk2/R7/7r/3K4 w - - 4 3',
      'w',
      'd1e1',
      'Still waiting',
      '**Ke1.** Still no need to commit. **The rook alone does all the defending.**',
      {
        arrows: [{ from: 'd1', to: 'e1', color: L3_GOOD }],
        squares: l3Rank(3, L3_ROOK_GREEN),
      }
    ),
    l3PhilWatch(
      'w6-e3',
      '8/8/8/8/4pk2/R7/7r/4K3 b - - 5 3',
      'w',
      'e4e3',
      'The pawn steps onto the rank',
      '**e3.** This changes everything. **The pawn just stepped onto the rank your rook was guarding.** Something has to give.',
      {
        arrows: [{ from: 'e4', to: 'e3', color: L3_BAD }],
        squares: [
          ...l3Rank(3, L3_ROOK_GREEN).filter((q) => q.square !== 'e3'),
          { square: 'e3', color: L3_BAD_FILL, fill: true, label: 'PAWN' },
        ],
      }
    ),
    l3PhilWatch(
      'w7-ra8',
      '8/8/8/8/5k2/R3p3/7r/4K3 w - - 0 4',
      'w',
      'a3a8',
      'Key moment 2 of 3',
      "**Ra8! Remember this picture too.** The moment the pawn steps onto that rank, **don't stay and don't grab it. Swing the rook behind the pawn.** Pawn steps onto the rank, rook goes behind it.",
      {
        arrows: [{ from: 'a3', to: 'a8', color: 'rgba(255, 196, 0, 0.95)' }],
        squares: [
          { square: 'e3', color: L3_BAD_FILL, fill: true, label: 'TRIGGER' },
          ...l3Rank(8, L3_BLUE).filter((q) => q.square !== 'a8'),
          { square: 'a8', color: L3_BLUE, fill: true, label: 'BEHIND' },
        ],
      }
    ),
    l3PhilWatch(
      'w8-kf3',
      'R7/8/8/8/5k2/4p3/7r/4K3 b - - 1 4',
      'w',
      'f4f3',
      'The king joins the pawn',
      "**Kf3.** The rank is clear, so the king joins the pawn. **It doesn't matter. The checks are coming.**",
      {
        arrows: [{ from: 'f4', to: 'f3', color: L3_FAINT_ARROW }],
        squares: l3Rank(8, L3_BLUE),
      }
    ),
    l3PhilWatch(
      'w9-rf8',
      'R7/8/8/8/8/4pk2/7r/4K3 w - - 2 5',
      'w',
      'a8f8',
      'The first check',
      '**Rf8+.** Check from behind. **The king has to move**, and it never gets comfortable enough to push the pawn.',
      {
        arrows: [{ from: 'f8', to: 'f3', color: L3_BAD }],
        squares: [
          { square: 'f3', color: L3_BAD_FILL, fill: true, label: 'CHECK' },
        ],
      }
    ),
    l3PhilWatch(
      'w10-checks',
      '5R2/8/8/8/8/4pk2/7r/4K3 b - - 3 5',
      'w',
      ['f3e4', 'f8e8', 'e4f4', 'e8f8', 'f4e5', 'f8e8'],
      'Key moment 3 of 3',
      "**Re8+, Rf8+, Re8+. Remember this picture.** The rook follows the king and keeps checking. **The king never gets close enough to chase it, and can't leave its pawn to try.** That's a draw.",
      {
        arrows: [{ from: 'e8', to: 'e5', color: L3_BAD }],
        squares: [
          { square: 'e8', color: L3_BLUE, fill: true, label: 'CHECK' },
          { square: 'e7', color: L3_BAD_FILL, fill: true, label: 'TOO FAR' },
          { square: 'e6', color: L3_BAD_FILL, fill: true },
          {
            square: 'e3',
            color: 'rgba(120, 120, 120, 0.5)',
            fill: true,
            label: 'ALONE',
          },
        ],
      }
    ),
    // ---------- Part 2 - cela odbrana, sam; kralj na potezima 2 i 4 moze i drugim putem ----------
    {
      id: 'p2-hold-the-draw',
      kind: 'puzzle',
      fen: '7r/8/8/4k3/4p3/8/8/R3K3 w - - 0 1',
      orientation: 'w',
      solution: L3_PHIL_LINE,
      // Samo kraljevi potezi posle kojih ostatak linije ostaje legalan (provereno chess.js).
      altMoves: { 2: ['e1f1'], 4: ['d1c1', 'f1e1', 'f1g1'] },
      moveGlyphs: { 0: '!', 6: '!' },
      prompt: 'Now you hold the draw',
      introText:
        '**Same position, you play White.** Black answers the same way. Stuck? Hit **Hint**.',
      preStepIntro: {
        title: 'Three pictures',
        text: '**Remember these three, and this endgame is always a draw:**',
        bullets: [
          'Rook on the 3rd rank (the 6th if you defend with Black). **The enemy king must never step onto it.**',
          'The moment the pawn steps onto that rank, rook goes behind it.',
          'Then check forever. The king can never get close enough to stop it.',
        ],
        buttonText: "Let's go",
      },
      otherTypeMoves: {
        6: [
          {
            uci: 'a3e3',
            message:
              "**Rxe3?? Kxe3** and your rook is gone. **Don't grab it. Swing behind the pawn.**",
          },
        ],
      },
      moveGuides: {
        0: {
          hintText: '**The rank between the king and the pawn.**',
          highlight: { squares: l3Rank(3, L3_ROOK_GREEN) },
          missTexts: [
            "That doesn't block anything yet. **Which rank is between Black's king and pawn?**",
          ],
        },
        2: {
          hintText: "**Don't touch the rook.** Just move your king.",
          highlight: { squares: l3Rank(3, L3_ROOK_GREEN) },
          missTexts: [
            "Don't move the rook off the 3rd rank. **Move the king instead.**",
          ],
        },
        4: {
          hintText: '**Still nothing to do.** Another quiet king move.',
          highlight: {
            squares: [
              { square: 'f3', color: L3_ORANGE, fill: true, label: 'NO ENTRY' },
              { square: 'g3', color: L3_ORANGE, fill: true },
            ],
          },
          missTexts: [
            'The rook stays on the 3rd rank until the pawn forces it. **Move the king.**',
          ],
        },
        6: {
          hintText: '**The pawn stepped onto your rank.** Get behind it.',
          highlight: {
            squares: [
              {
                square: 'e3',
                color: L3_BAD_FILL,
                fill: true,
                label: 'TRIGGER',
              },
              ...l3Rank(8, L3_BLUE),
            ],
          },
          missTexts: [
            "Don't grab it, don't stay. **Get your rook behind the pawn.**",
          ],
        },
        8: {
          hintText: '**Check from behind.**',
          highlight: { squares: l3File('f', 4, 8, L3_BLUE) },
          missTexts: [
            "You're lined up behind the pawn. **Check the king from the back rank.**",
          ],
        },
        10: {
          hintText: '**Follow the king. Check again.**',
          highlight: { squares: l3File('e', 5, 8, L3_BLUE) },
          missTexts: ['**Follow the king and check it again.**'],
        },
        12: {
          hintText: '**Keep checking.**',
          highlight: { squares: l3File('f', 5, 8, L3_BLUE) },
          missTexts: ['**Keep checking from behind.**'],
        },
        14: {
          hintText: '**One more check. This is the draw.**',
          highlight: { squares: l3File('e', 6, 8, L3_BLUE) },
          missTexts: ['**One more check from behind.**'],
        },
      },
      moveExplanations: {
        0: '**Ra3.** Key moment 1, the core: **the king must never step onto the 3rd rank.**',
        6: '**Ra8.** Key moment 2. Pawn on the rank, rook behind it.',
      },
      doneText:
        "**Re8+. Draw held.** Key moment 3: the king can't escape the checks and can't leave its pawn. **Rank, behind, check forever.**",
      hintText: 'Not this line. **Think back to the three pictures.**',
      hintTextAlways: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// FEN-ovi: Primer 1 iz tiketa (Claude), ostali od Dragutina; Primer 4 iz tiketa ceka potez (izostavljen).
// Provereno chess.js + Stockfish 18; odgovori crnog su iz tiketa.
const l3Overload = (
  defender: string,
  jobs: [string, string]
): NonNullable<LessonStep['quizBoardHighlight']> => ({
  arrows: jobs.map((to) => ({ from: defender, to, color: L3_BAD })),
  squares: [
    l3Mark(defender, 'OVERLOADED'),
    ...jobs.map((square, i) => ({
      square,
      color: L2_DEFL_PRIZE,
      fill: true,
      label: `JOB ${i + 1}`,
    })),
  ],
});
const L3_DAY_10_OVERLOADING: Lesson = {
  id: 'l3-d10-overloading',
  level: 3,
  day: 10,
  title: 'Overloading',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'A piece defending two things at once can only save one. **Attack the first, and the second one is yours.**',
  flatProgressSegments: true,
  piece: {
    name: 'overloaded pieces',
    glyph: '♛',
    movement: 'static',
    bannerText: 'Overloading',
  },
  intro: {
    title: 'Overloading',
    text: 'A piece defending two things at once is one hit away from failing at both. **Take the first thing. The trade drags the defender away from the second, and that one is free.**',
  },
  introSteps: [
    {
      text: 'A piece defending two things at once is one hit away from failing at both. **Take the first thing. The trade drags the defender away from the second, and that one is free.**',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 1 - pokazni: Rxd8+ Rxd8 Bxh5 (Rxd8 je jedini odgovor) ----------
    {
      id: 'p1-worked-overloaded-rook',
      kind: 'puzzle',
      fen: 'R2r2k1/5ppp/8/3r3n/6B1/8/5PPP/6KR w - - 0 1',
      orientation: 'w',
      solution: ['a8d8', 'd5d8', 'g4h5'],
      moveGlyphs: { 0: '!' },
      prompt: 'Worked example',
      introText:
        "Watch this one first. **Black's rook on d5 guards two things: the rook on d8 and the knight on h5.** Take on d8 with check. When it recaptures, h5 is left alone. Follow the arrow.",
      showSolutionArrowUpfront: true,
      boardBackdrop: l3Overload('d5', ['d8', 'h5']).squares,
      moveGuides: {
        0: {
          hintText: 'Follow the arrow: **Rxd8+.**',
          missTexts: ['Not that. **Follow the arrow: Rxd8+.**'],
          replyText: 'Rxd8, his only move. **The rook just left h5 alone.**',
        },
        2: {
          hintText: '**Take the knight.**',
          highlight: { squares: [l3Prize('h5')] },
          missTexts: ['Not that. **Take the knight on h5.**'],
        },
      },
      moveBackdrops: { 0: [l3Prize('h5')], 2: [l2PrizeWon('h5')] },
      moveExplanations: {
        0: '**Rxd8+.** Check. **Black has exactly one reply.**',
      },
      doneText:
        "**Bxh5.** An even trade, then a free knight. **The rook couldn't be in two places at once.** Your turn from here.",
      hintText: 'Not that. **Follow the arrow: Rxd8+.**',
      hintTextAlways: true,
    },
    // ---------- Primer 2 - pesak e6: Bxd5 exd5 Nxf5 ----------
    {
      id: 'p2-overloaded-pawn',
      kind: 'puzzle',
      fen: '2k5/ppp5/4p3/3n1b2/8/5BN1/6PP/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['f3d5', 'e6d5', 'g3f5'],
      moveGlyphs: { 0: '!' },
      prompt: 'Overload it',
      introText:
        "**White to move.** Black's e6 pawn guards two pieces at once. **Trade the first one off.**",
      moveGuides: {
        0: {
          hintText: '**The e6 pawn guards d5 and f5.** Take one of them.',
          highlight: l3Overload('e6', ['d5', 'f5']),
          missTexts: ['Not yet. **Take one of the pieces that pawn guards.**'],
          replyText: 'exd5. **The pawn left e6.**',
        },
        2: {
          hintText: '**Nothing guards f5 now.**',
          highlight: { squares: [l3Prize('f5')] },
          missTexts: ['Not that. **Take the bishop on f5.**'],
        },
      },
      moveBackdrops: { 0: [l3Prize('f5')], 2: [l2PrizeWon('f5')] },
      moveExplanations: {
        0: '**Bxd5.** An even trade. If the pawn takes back, **it stops guarding f5.**',
      },
      doneText: '**Nxf5.** One pawn, two jobs. **It could only keep one.**',
      hintText: 'Not yet. **Take one of the pieces that pawn guards.**',
    },
    // ---------- Primer 3 - dama e8: Rxe7 Qxe7 Qxa8+ Qf8 Qxf8+ (Stockfish +7) ----------
    {
      id: 'p3-overloaded-queen',
      kind: 'puzzle',
      fen: 'r3q1k1/4nppp/8/3Q4/P7/1P6/5PPP/4R1K1 w - - 0 1',
      orientation: 'w',
      solution: ['e1e7', 'e8e7', 'd5a8', 'e7f8', 'a8f8'],
      moveGlyphs: { 0: '!' },
      prompt: 'Overload it',
      introText:
        "**White to move.** Black's queen on e8 guards two things: **the knight on e7 and the rook on a8.** Start unraveling it.",
      moveGuides: {
        0: {
          hintText: '**The queen guards e7 and a8.** Take the knight first.',
          highlight: l3Overload('e8', ['e7', 'a8']),
          missTexts: [
            'Not yet. **Take the piece the queen guards on the e-file.**',
          ],
          replyText: 'Qxe7. **The queen left the 8th rank.**',
        },
        2: {
          hintText: '**Nothing guards a8 now.** Take it, with check.',
          highlight: { squares: [l3Prize('a8')] },
          missTexts: ['Not that. **Take the rook on a8.**'],
          replyText:
            'Qf8, the only block that is not mate. **Look what it walked into.**',
        },
        4: {
          hintText: '**Take the queen.**',
          highlight: { squares: [l3Prize('f8')] },
          missTexts: ['Not that. **Take the queen on f8.**'],
        },
      },
      moveBackdrops: { 2: [l3Prize('a8')], 4: [l2PrizeWon('f8')] },
      moveExplanations: {
        0: "**Rxe7.** Looks like a rook for a knight. **It isn't.**",
        2: '**Qxa8+.** The rook falls with check.',
      },
      doneText:
        '**Qxf8+.** Rook, then queen. **The queen could guard the knight or the rook, never both.**',
      hintText: 'Not yet. **Take the piece the queen guards on the e-file.**',
    },
    // ---------- Primer 5 iz tiketa - dama a8: Nxd5 Qxd5 a8=Q (Stockfish +5.7) ----------
    {
      id: 'p5-queen-blocks-promotion',
      kind: 'puzzle',
      fen: 'q7/P7/6pk/3b3p/5N1P/6PK/8/R7 w - - 0 1',
      orientation: 'w',
      solution: ['f4d5', 'a8d5', 'a7a8q'],
      requireExactPromotion: true,
      nonQueenPromotionText: 'Promote to a **Queen**.',
      moveGlyphs: { 0: '!' },
      prompt: 'Overload it',
      introText:
        "**White to move.** Black's queen on a8 does two jobs: **guards the bishop on d5 and blocks your a-pawn.** Attack the bishop.",
      moveGuides: {
        0: {
          hintText: '**The queen guards d5 and blocks a8.** Take the bishop.',
          highlight: {
            arrows: [{ from: 'a8', to: 'd5', color: L3_BAD }],
            squares: [
              l3Mark('a8', 'OVERLOADED'),
              {
                square: 'd5',
                color: L2_DEFL_PRIZE,
                fill: true,
                label: 'JOB 1',
              },
              {
                square: 'a7',
                color: L2_DEFL_PRIZE,
                fill: true,
                label: 'JOB 2',
              },
            ],
          },
          missTexts: [
            'Not yet. **Attack what the queen guards on the long diagonal.**',
          ],
          replyText: 'Qxd5. **The queen left a8.**',
        },
        2: {
          hintText: '**Promote.**',
          highlight: { squares: [l3Prize('a8')] },
          missTexts: ['Not that. **Push the pawn and promote.**'],
        },
      },
      moveExplanations: {
        0: '**Nxd5.** If the queen takes back, **a8 is free.**',
      },
      doneText:
        '**a8=Q.** A brand new queen. **One queen, two jobs, and she could only keep one.**',
      hintText:
        'Not yet. **Attack what the queen guards on the long diagonal.**',
    },
    // ---------- Iz pravih partija 1 - dama d8 cuva e7 i poslednji red: Rxe7 Qxe7 Qc8+ Qd8 Qxd8# (Stockfish) ----------
    {
      id: 'r1-queen-guards-two',
      kind: 'puzzle',
      fen: '3q3k/pp2b1pp/8/2P5/1P2RBQ1/2P5/P4rPp/7K w - - 0 1',
      orientation: 'w',
      solution: ['e4e7', 'd8e7', 'g4c8', 'e7d8', 'c8d8'],
      moveGlyphs: { 0: '!', 4: '#' },
      prompt: 'From a real game',
      introText:
        "**White to move.** Black's queen on d8 has two jobs. **Find them, then hit the first one.**",
      preStepIntro: {
        title: 'From real games',
        text: 'Now two positions from real games. **Same idea: one defender, two jobs.** Both count.',
        buttonText: "Let's go",
      },
      moveGuides: {
        0: {
          hintText: '**The queen guards the bishop on e7 and the back rank.**',
          highlight: {
            arrows: [
              { from: 'd8', to: 'e7', color: L3_BAD },
              { from: 'd8', to: 'c8', color: L3_BAD },
            ],
            squares: [
              l3Mark('d8', 'OVERLOADED'),
              {
                square: 'e7',
                color: L2_DEFL_PRIZE,
                fill: true,
                label: 'JOB 1',
              },
              {
                square: 'c8',
                color: L2_DEFL_PRIZE,
                fill: true,
                label: 'JOB 2',
              },
            ],
          },
          missTexts: ['Not yet. **Take the piece the queen guards.**'],
          replyText: 'Qxe7. **The queen left the back rank.**',
        },
        2: {
          hintText: '**The back rank has no guard now.**',
          highlight: {
            squares: l3Rank(8, L3_BAD_FILL).filter((q) => q.square !== 'h8'),
          },
          missTexts: ['Not that. **Check on the back rank.**'],
          replyText: 'Qd8, the only block.',
        },
        4: {
          hintText: '**Take the queen. It is mate.**',
          missTexts: ['Not that. **Take on d8.**'],
        },
      },
      moveExplanations: {
        0: '**Rxe7!** If the queen takes back, **the back rank is empty.**',
        2: '**Qc8+.** Check on the rank the queen just left.',
      },
      doneText:
        '**Qxd8#.** The queen guarded the bishop and the back rank. **She could only keep one.**',
      hintText: 'Not yet. **Take the piece the queen guards.**',
    },
    // ---------- Iz pravih partija 2 - pesak c6 cuva b5 i d5: Rxb5 cxb5 Qxd5+ (Stockfish +10) ----------
    {
      id: 'r2-pawn-guards-two',
      kind: 'puzzle',
      fen: '6k1/2q3pp/2p5/PnPb1Q2/8/5P1P/6P1/1R5K w - - 0 1',
      orientation: 'w',
      solution: ['b1b5', 'c6b5', 'f5d5'],
      moveGlyphs: { 0: '!' },
      prompt: 'From a real game',
      introText:
        '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**',
      moveGuides: {
        0: {
          hintText:
            '**The c6 pawn guards the knight on b5 and the bishop on d5.**',
          highlight: l3Overload('c6', ['b5', 'd5']),
          missTexts: ['Not yet. **Take one of the pieces that pawn guards.**'],
          replyText: 'cxb5. **The pawn left c6.**',
        },
        2: {
          hintText: '**Nothing guards d5 now.**',
          highlight: { squares: [l3Prize('d5')] },
          missTexts: ['Not that. **Take the bishop on d5.**'],
        },
      },
      moveBackdrops: { 0: [l3Prize('d5')], 2: [l2PrizeWon('d5')] },
      moveExplanations: {
        0: '**Rxb5!** If the pawn takes back, **it stops guarding d5.**',
      },
      doneText:
        '**Qxd5+.** The bishop falls with check. **One pawn, two pieces to guard. It could only keep one.**',
      hintText: 'Not yet. **Take one of the pieces that pawn guards.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Opozicija: linija od Dragutina (chess.js: 26 legalnih poteza, kraj je pat). Part 2: otvoreno, svaki potez koji drzi remi.
const L3_WAIT = 'rgba(200, 160, 125, 0.95)';
const L3_DAY_11_OPPOSITION_DRAW: Lesson = {
  id: 'l3-d11-opposition-draw',
  level: 3,
  day: 11,
  title: 'King vs. Pawn: Opposition Draw',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "A lone king holds king and pawn: **never let the enemy king get ahead of its pawn**, take the opposition when it's offered, **use the waiting move when it isn't.** Every move exact, and it's a draw.",
  flatProgressSegments: true,
  piece: {
    name: 'opposition draw',
    glyph: '♚',
    movement: 'static',
    bannerText: 'Opposition Draw',
  },
  intro: {
    title: 'The opposition draw',
    text: "Never let the enemy king get in front of its pawn. **Push it back with opposition**, and the pawn has to advance to get anywhere. **That's a draw, only if you play it exactly right.** One wrong move can turn it into a loss.",
  },
  introSteps: [
    {
      text: "Never let the enemy king get in front of its pawn. **Push it back with opposition**, and the pawn has to advance to get anywhere. **That's a draw, only if you play it exactly right.** One wrong move can turn it into a loss.",
      buttonText: 'Learn the draw',
      diagramFen: '8/8/3k4/8/3PK3/8/8/8 b - - 0 1',
    },
  ],
  steps: [
    l3PhilWatch(
      'w1',
      '8/8/3k4/8/3PK3/8/8/8 b - - 0 1',
      'b',
      'd6e6',
      'Opposition',
      "**Ke6. Opposition!** Don't let the king get ahead of its pawn. **Face it, two squares apart on the same file.** Hold this and White can't make progress.",
      {
        squares: [
          {
            square: 'e6',
            color: L3_GOOD_FILL,
            fill: true,
            label: 'OPPOSITION',
          },
        ],
      },
      true
    ),
    l3PhilWatch(
      'w2',
      '8/8/4k3/8/3PK3/8/8/8 w - - 1 2',
      'b',
      'e4d3',
      'White tests you',
      'Kd3. White steps back instead of pushing. **Still a draw.**',
      { arrows: [{ from: 'e4', to: 'd3', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w3',
      '8/8/4k3/8/3P4/3K4/8/8 b - - 2 2',
      'b',
      'e6d5',
      'Opposition',
      "**Kd5.** Same idea, new file. **Kings facing each other with White to move: you're fine.**",
      {
        squares: [
          {
            square: 'd5',
            color: L3_GOOD_FILL,
            fill: true,
            label: 'OPPOSITION',
          },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w4',
      '8/8/8/3k4/3P4/3K4/8/8 w - - 3 3',
      'b',
      'd3c3',
      'White tests you',
      'Kc3. White tries the other side.',
      { arrows: [{ from: 'd3', to: 'c3', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w5',
      '8/8/8/3k4/3P4/2K5/8/8 b - - 4 3',
      'b',
      'd5d6',
      'The waiting move',
      "**Kd6! Remember this one: the waiting move.** Don't chase the king sideways. **Step back onto the pawn's file and wait.** Wherever White goes next, you meet it with opposition.",
      {
        squares: [
          { square: 'd6', color: L3_WAIT, fill: true, label: 'WAITING MOVE' },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w6',
      '8/8/3k4/8/3P4/2K5/8/8 w - - 5 4',
      'b',
      'c3d2',
      'White tests you',
      'Kd2. White tests whether you know this.',
      { arrows: [{ from: 'c3', to: 'd2', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w7',
      '8/8/3k4/8/3P4/8/3K4/8 b - - 6 4',
      'b',
      'd6d5',
      'Opposition',
      "**Kd5!** Back into opposition. **Take it every time it's offered.**",
      {
        squares: [
          {
            square: 'd5',
            color: L3_GOOD_FILL,
            fill: true,
            label: 'OPPOSITION',
          },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w8',
      '8/8/8/3k4/3P4/8/3K4/8 w - - 7 5',
      'b',
      'd2d3',
      'White tests you',
      'Kd3. Same test, different square.',
      { arrows: [{ from: 'd2', to: 'd3', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w9',
      '8/8/8/3k4/3P4/3K4/8/8 b - - 8 5',
      'b',
      'd5d6',
      'The waiting move',
      '**Kd6! The waiting move again.** Whichever side White tries, you have the same answer.',
      {
        squares: [
          { square: 'd6', color: L3_WAIT, fill: true, label: 'WAITING MOVE' },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w10',
      '8/8/3k4/8/3P4/3K4/8/8 w - - 9 6',
      'b',
      'd3e4',
      'White tests you',
      'Ke4. White finally picks a side.',
      { arrows: [{ from: 'd3', to: 'e4', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w11',
      '8/8/3k4/8/3PK3/8/8/8 b - - 10 6',
      'b',
      'd6e6',
      'Opposition',
      '**Ke6. Opposition, right on time.** The waiting move set it up.',
      {
        squares: [
          {
            square: 'e6',
            color: L3_GOOD_FILL,
            fill: true,
            label: 'OPPOSITION',
          },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w12',
      '8/8/4k3/8/3PK3/8/8/8 w - - 11 7',
      'b',
      'd4d5',
      'The pawn pushes',
      '**d5+.** White has no useful king moves left, so **the pawn has to push.** Every push, you meet it again one rank closer.',
      {
        squares: [
          { square: 'd5', color: L3_BAD_FILL, fill: true, label: 'PUSH' },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w13',
      '8/8/4k3/3P4/4K3/8/8/8 b - - 0 7',
      'b',
      'e6d6',
      'Hold the line',
      '**Kd6.** Same setup, one rank closer to the queening square.',
      { arrows: [{ from: 'e6', to: 'd6', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w14',
      '8/8/3k4/3P4/4K3/8/8/8 w - - 1 8',
      'b',
      'e4d4',
      'White tests you',
      'Kd4.',
      { arrows: [{ from: 'e4', to: 'd4', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w15',
      '8/8/3k4/3P4/3K4/8/8/8 b - - 2 8',
      'b',
      'd6d7',
      'The waiting move',
      '**Kd7! The waiting move.** Closer to the edge, same technique.',
      {
        squares: [
          { square: 'd7', color: L3_WAIT, fill: true, label: 'WAITING MOVE' },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w16',
      '8/3k4/8/3P4/3K4/8/8/8 w - - 3 9',
      'b',
      'd4c5',
      'White tests you',
      'Kc5.',
      { arrows: [{ from: 'd4', to: 'c5', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w17',
      '8/3k4/8/2KP4/8/8/8/8 b - - 4 9',
      'b',
      'd7c7',
      'Opposition',
      '**Kc7. Opposition!** Every flank try gets the same answer.',
      {
        squares: [
          {
            square: 'c7',
            color: L3_GOOD_FILL,
            fill: true,
            label: 'OPPOSITION',
          },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w18',
      '8/2k5/8/2KP4/8/8/8/8 w - - 5 10',
      'b',
      'd5d6',
      'The pawn pushes',
      '**d6+.** Forced again. You know what to do.',
      {
        squares: [
          { square: 'd6', color: L3_BAD_FILL, fill: true, label: 'PUSH' },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w19',
      '8/2k5/3P4/2K5/8/8/8/8 b - - 0 10',
      'b',
      'c7d7',
      'Hold the line',
      'Kd7.',
      { arrows: [{ from: 'c7', to: 'd7', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w20',
      '8/3k4/3P4/2K5/8/8/8/8 w - - 1 11',
      'b',
      'c5d5',
      'White tests you',
      'Kd5.',
      { arrows: [{ from: 'c5', to: 'd5', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w21',
      '8/3k4/3P4/3K4/8/8/8/8 b - - 2 11',
      'b',
      'd7d8',
      'The waiting move',
      '**Kd8! The waiting move**, on the back rank. **The technique holds all the way to the edge.**',
      {
        squares: [
          { square: 'd8', color: L3_WAIT, fill: true, label: 'WAITING MOVE' },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w22',
      '3k4/8/3P4/3K4/8/8/8/8 w - - 3 12',
      'b',
      'd5e6',
      'White tests you',
      'Ke6.',
      { arrows: [{ from: 'd5', to: 'e6', color: L3_FAINT_ARROW }] },
      false
    ),
    l3PhilWatch(
      'w23',
      '3k4/8/3PK3/8/8/8/8/8 b - - 4 12',
      'b',
      'd8e8',
      'Opposition',
      '**Ke8. Opposition!** Last rank, same idea.',
      {
        squares: [
          {
            square: 'e8',
            color: L3_GOOD_FILL,
            fill: true,
            label: 'OPPOSITION',
          },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w24',
      '4k3/8/3PK3/8/8/8/8/8 w - - 5 13',
      'b',
      'd6d7',
      'The pawn pushes',
      "**d7+.** One square from queening, and **it still doesn't matter.**",
      {
        squares: [
          { square: 'd7', color: L3_BAD_FILL, fill: true, label: 'PUSH' },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w25',
      '4k3/3P4/4K3/8/8/8/8/8 b - - 0 13',
      'b',
      'e8d8',
      'The waiting move',
      '**Kd8! The waiting move, one last time.** Right in front of the pawn, blocking the queening square.',
      {
        squares: [
          { square: 'd8', color: L3_WAIT, fill: true, label: 'WAITING MOVE' },
        ],
      },
      false
    ),
    l3PhilWatch(
      'w26',
      '3k4/3P4/4K3/8/8/8/8/8 w - - 1 14',
      'b',
      'e6d6',
      'Stalemate',
      "Kd6. **Stalemate. Draw!** Black's king has no legal move and isn't in check. **Play it exactly like this.** One wrong move anywhere can turn it into a loss.",
      {
        squares: [
          { square: 'd8', color: L3_BLUE, fill: true, label: 'STALEMATE' },
        ],
      },
      false
    ),
    // ---------- Part 2 - otvoreno: beli sam drzi remi, Stockfish brani crnog punom snagom ----------
    {
      id: 'p2-hold-it-yourself',
      kind: 'freePlay',
      fen: '8/8/8/3k4/3p4/8/2K5/8 w - - 0 1',
      orientation: 'w',
      solution: [],
      strongOpponent: true,
      hideFreePlayControls: true,
      opponentPushesPawn: true,
      oppositionCoachTexts: [
        '**Opposition!** Kings face to face, and Black has to give way.',
        '**Opposition.** That is the move.',
        "**Opposition!** Black's king can't get past.",
      ],
      waitingMoveCoachTexts: [
        "**The waiting move.** Back on the pawn's file. Now meet whatever comes.",
        '**Waiting move.** Stay in front of the pawn and let Black commit.',
      ],
      liveHint: true,
      hintTechnique: 'kpkOpposition',
      freePlayKeepDraw: {
        wrongText:
          "That lets Black's king get ahead of the pawn. **Stay in its path:** opposition when it's offered, the waiting move when it isn't.",
      },
      prompt: 'Now you hold the draw',
      introText:
        "**You're White now, the lone king.** Same technique, mirrored. Hold the draw until the game ends.",
      preStepIntro: {
        title: 'Your turn',
        text: "Same idea, mirrored. **You're White now, the lone king.** A move that loses gets taken back. Stuck? Hit **Hint**. Hold it until the draw.",
        buttonText: "Let's go",
      },
      hintText: '',
      doneText:
        "**Draw held.** Opposition when it's offered, the waiting move when it isn't.",
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// QGD Classical (Bg5), 15 poteza; provereno chess.js (krajnji FEN iz tiketa).
const L3_QGD_LINE = [
  'd2d4',
  'd7d5',
  'c2c4',
  'e7e6',
  'b1c3',
  'g8f6',
  'c1g5',
  'f8e7',
  'e2e3',
  'e8g8',
  'g1f3',
  'h7h6',
  'g5h4',
  'b7b6',
  'c4d5',
  'f6d5',
  'h4e7',
  'd8e7',
  'c3d5',
  'e6d5',
  'a1c1',
  'c8b7',
  'f1d3',
  'b8d7',
  'e1g1',
  'a8c8',
  'd1b3',
  'a7a5',
  'f1d1',
  'e7d6',
];
const l3Mv = (
  from: string,
  to: string,
  squares: ReturnType<typeof l3Sq>[] = []
) => ({
  arrows: [l3Arrow(from, to)],
  squares: [l3Sq(to, L3_BRIDGE), ...squares],
});
const l3Rep = (
  from: string,
  to: string,
  replyText: string,
  squares: ReturnType<typeof l3Sq>[] = []
) => ({
  replyText,
  replyHighlight: {
    arrows: [l3Arrow(from, to, L3_FAINT_ARROW)],
    squares: [l3Sq(to, L3_SOFT), ...squares],
  },
});
const L3_DAY_12_QUEENS_GAMBIT: Lesson = {
  id: 'l3-d12-queens-gambit',
  level: 3,
  day: 12,
  title: "Queen's Gambit",
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "The Queen's Gambit isn't about keeping the pawn. **It's about trading on d5 and using the open files that trade leaves behind.** 15 moves deep, both times.",
  flatProgressSegments: true,
  piece: {
    name: "queen's gambit",
    glyph: '♛',
    movement: 'static',
    bannerText: "Queen's Gambit",
  },
  intro: {
    title: "Queen's Gambit",
    text: 'One of the most played, most respected ways to open as White. **Despite the name, you almost never give the pawn away for good.** Today: the first 15 moves of the main line. Watch the plan: **trade on d5, then pile rooks and queen onto the open files.**',
  },
  introSteps: [
    {
      text: 'One of the most played, most respected ways to open as White. **Despite the name, you almost never give the pawn away for good.** Today: the first 15 moves of the main line. Watch the plan: **trade on d5, then pile rooks and queen onto the open files.**',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - linija sa objasnjenjima ----------
    {
      id: 'p1-learn-the-qgd',
      kind: 'puzzle',
      fen: L3_START_FEN,
      orientation: 'w',
      solution: L3_QGD_LINE,
      suggestSolutionMoves: true,
      showSolutionArrowUpfront: true,
      hideHint: true,
      prompt: "Learn it: the Queen's Gambit",
      introText:
        "You're White. **Play each move on the board or tap it here.** Black answers with the main line.",
      moveGlyphs: { 18: '!', 20: '!' },
      moveHighlights: {
        0: l3Mv('d2', 'd4'),
        2: {
          arrows: [l3Arrow('c2', 'c4'), l3Arrow('c4', 'd5', L3_FAINT_ARROW)],
          squares: [l3Sq('c4', L3_BRIDGE, 'GAMBIT')],
        },
        4: {
          arrows: [l3Arrow('b1', 'c3'), l3Arrow('c3', 'd5', L3_FAINT_ARROW)],
          squares: [l3Sq('c3', L3_BRIDGE)],
        },
        6: {
          arrows: [l3Arrow('c1', 'g5'), l3Arrow('g5', 'd8', L3_BAD)],
          squares: [l3Sq('g5', L3_BRIDGE), l3Sq('f6', L3_CHECK, 'PINNED')],
        },
        8: l3Mv('e2', 'e3', [l3Sq('f1', L3_SOFT)]),
        10: {
          arrows: [l3Arrow('g1', 'f3'), l3Arrow('f3', 'd4', L3_FAINT_ARROW)],
          squares: [l3Sq('f3', L3_BRIDGE)],
        },
        12: l3Mv('g5', 'h4', [l3Sq('f6', L3_CHECK, 'STILL PINNED')]),
        14: l3Mv('c4', 'd5'),
        16: l3Mv('h4', 'e7'),
        18: {
          arrows: [l3Arrow('c3', 'd5')],
          squares: [l3Sq('d5', L3_BRIDGE, 'THE TRADE')],
        },
        20: {
          arrows: [l3Arrow('a1', 'c1')],
          squares: [
            l3Sq('c1', L3_BRIDGE, 'OPEN FILE'),
            ...l3File('c', 2, 6, L3_ROOK_GREEN),
          ],
        },
        22: {
          arrows: [l3Arrow('f1', 'd3'), l3Arrow('d3', 'h7', L3_FAINT_ARROW)],
          squares: [l3Sq('d3', L3_BRIDGE)],
        },
        24: {
          arrows: [l3Arrow('e1', 'g1'), l3Arrow('h1', 'f1')],
          squares: [l3Sq('g1', L3_BRIDGE), l3Sq('f1', L3_BRIDGE)],
        },
        26: {
          arrows: [
            l3Arrow('d1', 'b3'),
            l3Arrow('b3', 'd5', L3_BAD),
            l3Arrow('b3', 'b6', L3_BAD),
          ],
          squares: [l3Sq('b3', L3_BRIDGE)],
        },
        28: {
          arrows: [l3Arrow('f1', 'd1')],
          squares: [
            l3Sq('d1', L3_BRIDGE, 'OPEN FILE'),
            ...l3File('d', 2, 4, L3_ROOK_GREEN),
          ],
        },
      },
      moveExplanations: {
        0: "**d4.** The queen's pawn takes the center. It opens the door for the whole plan.",
        2: "**c4. This is the Queen's Gambit.** You offer the c-pawn. **It almost always comes back**, so the name is a bit of a lie.",
        4: '**Nc3.** Development, and **more pressure on d5.**',
        6: '**Bg5.** The move that names the line. **It pins the knight to the queen on d8.**',
        8: '**e3.** Supports d4 and **opens a path for your other bishop.**',
        10: '**Nf3.** A second defender for d4.',
        12: '**Bh4.** You keep the bishop and **keep the pin alive.**',
        14: '**cxd5.** The gambit pawn does its job. **You resolve the center on your terms.**',
        16: '**Bxe7.** The bishop cashes in the pin it held since move 4.',
        18: '**Nxd5! The key moment.** A second trade right on d5. **This is what the opening was building toward.**',
        20: '**Rc1! The plan pays off.** The trades opened the c-file, and **your rook takes it first.**',
        22: "**Bd3.** The last bishop comes out, **aiming at Black's kingside** and watching d5.",
        24: "**O-O.** Development done, king safe. **Now it's all about the open files.**",
        26: '**Qb3.** The queen hits **two weaknesses at once: d5 and b6.**',
        28: "**Rfd1.** Both rooks on the two open files, the queen on two weaknesses. **That's the Queen's Gambit Declined in one picture.**",
      },
      moveGuides: {
        0: {
          hintText: '',
          ...l3Rep(
            'd7',
            'd5',
            'd5. Black meets the center head on. **Now White has an idea ready.**'
          ),
        },
        2: {
          hintText: '',
          ...l3Rep(
            'e7',
            'e6',
            "e6. **This is the Declined part.** Black doesn't take, just supports d5 and opens a path for the bishop."
          ),
        },
        4: {
          hintText: '',
          ...l3Rep(
            'g8',
            'f6',
            'Nf6. Black develops and **adds a defender to d5.**'
          ),
        },
        6: {
          hintText: '',
          ...l3Rep(
            'f8',
            'e7',
            'Be7. Black takes the sting out of the pin and **gets ready to castle.**'
          ),
        },
        8: {
          hintText: '',
          ...l3Rep('e8', 'g8', 'O-O. Black tucks the king away kingside.', [
            l3Sq('f8', L3_SOFT),
          ]),
        },
        10: {
          hintText: '',
          ...l3Rep(
            'h7',
            'h6',
            'h6. **A direct question to your bishop:** trade, or step back?'
          ),
        },
        12: {
          hintText: '',
          ...l3Rep(
            'b7',
            'b6',
            'b6. Black prepares Bb7, **aiming down the long diagonal.**'
          ),
        },
        14: {
          hintText: '',
          ...l3Rep(
            'f6',
            'd5',
            'Nxd5. Black takes back with the knight, back in the center.'
          ),
        },
        16: {
          hintText: '',
          ...l3Rep('d8', 'e7', 'Qxe7. Black takes back with the queen.'),
        },
        18: {
          hintText: '',
          ...l3Rep(
            'e6',
            'd5',
            'exd5. **This is the structure for the rest of the game:** a lonely pawn on d5, **open c- and d-files on both sides of it.**',
            [l3Sq('d5', L3_CHECK, 'TARGET')]
          ),
        },
        20: {
          hintText: '',
          ...l3Rep(
            'c8',
            'b7',
            'Bb7. Black finally develops the last bishop, following through on b6.'
          ),
        },
        22: {
          hintText: '',
          ...l3Rep(
            'b8',
            'd7',
            "Nd7. Black's last piece comes out, ready to fight for the open files."
          ),
        },
        24: {
          hintText: '',
          ...l3Rep(
            'a8',
            'c8',
            'Rac8. **Black contests the c-file** instead of handing it over.'
          ),
        },
        26: {
          hintText: '',
          ...l3Rep(
            'a7',
            'a5',
            'a5. Holds b6 in place and **gains a little queenside space.**'
          ),
        },
        28: {
          hintText: '',
          ...l3Rep(
            'e7',
            'd6',
            'Qd6. **Black adds a direct defender to d5.** The position is balanced, and **White has the easier plan.**'
          ),
        },
      },
      doneText:
        "**That's the Queen's Gambit Declined.** Trade on d5, take the open files. **Now play it yourself.**",
      hintText:
        "We're learning this exact line first. **Follow it through once**, then branch out later.",
      hintTextAlways: true,
    },
    // ---------- Part 2 - ista linija, beli sam, do Rfd1 ----------
    {
      id: 'p2-play-the-qgd',
      kind: 'puzzle',
      fen: L3_START_FEN,
      orientation: 'w',
      solution: L3_QGD_LINE.slice(0, 29),
      prompt: 'Opening test',
      introText:
        "Same line, the Queen's Gambit Declined. **This time you find White's moves.**",
      preStepIntro: {
        title: 'Opening test',
        text: "Same line, no explanations. **You find White's moves.** Hints are there if you get stuck.",
        buttonText: "Let's go",
      },
      moveGuides: {
        0: {
          hintText: '**One of the two most popular first moves.**',
          highlight: { squares: [l3Sq('d4', L3_BRIDGE)] },
        },
        2: {
          hintText: "**The move that makes it the Queen's Gambit.**",
          highlight: { squares: [l3Sq('c4', L3_BRIDGE, 'GAMBIT')] },
        },
        4: {
          hintText: "**Develop, and add pressure on Black's center pawn.**",
          highlight: { squares: [l3Sq('c3', L3_BRIDGE)] },
        },
        6: {
          hintText: '**Pin the knight to the queen.**',
          highlight: { squares: [l3Sq('g5', L3_BRIDGE)] },
        },
        8: {
          hintText: '**Support d4 and free the other bishop.**',
          highlight: { squares: [l3Sq('e3', L3_BRIDGE)] },
        },
        10: {
          hintText: '**A second defender for the center.**',
          highlight: { squares: [l3Sq('f3', L3_BRIDGE)] },
        },
        12: {
          hintText: '**Keep the pin alive.**',
          highlight: { squares: [l3Sq('h4', L3_BRIDGE)] },
        },
        14: {
          hintText: '**The gambit pawn finally does its job.**',
          highlight: { squares: [l3Sq('c4', L3_BRIDGE), l3Sq('d5', L3_CHECK)] },
        },
        16: {
          hintText: '**Cash in the pin from move 4.**',
          highlight: { squares: [l3Sq('e7', L3_CHECK)] },
        },
        18: {
          hintText: '**The key central trade.**',
          highlight: { squares: [l3Sq('d5', L3_CHECK, 'THE TRADE')] },
        },
        20: {
          hintText: '**The c-file is wide open. Claim it first.**',
          highlight: { squares: l3File('c', 1, 8, L3_ROOK_GREEN) },
        },
        22: {
          hintText: '**The last bishop, aiming at the kingside.**',
          highlight: { squares: [l3Sq('d3', L3_BRIDGE)] },
        },
        24: {
          hintText: '**Development done. Get the king safe.**',
          highlight: { squares: [l3Sq('g1', L3_BRIDGE)] },
        },
        26: {
          hintText: '**Hit d5 and b6 at the same time.**',
          highlight: { squares: [l3Sq('b3', L3_BRIDGE)] },
        },
        28: {
          hintText: '**The second open file. Double up on it.**',
          highlight: { squares: l3File('d', 1, 5, L3_ROOK_GREEN) },
        },
      },
      doneText:
        '**The whole line, from memory.** Trade on d5, take the c- and d-files, hit d5 and b6.',
      hintText: 'Not this line. **Think back to the moves you just played.**',
      hintTextAlways: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Outposts: pozicije iz tiketa ispravljene po jedan pesak (inace bi protivnicki pesak mogao da napadne polje).
// Provereno chess.js (ni jedan protivnicki pesak ne moze do polja, sopstveni pesak ga cuva) + Stockfish 18.
const L3_OP_DIAGRAM = '4k3/p1p3pp/2p2p2/3p1P2/3P4/2P5/PP4P1/4K3 w - - 0 1';
const L3_OP_EX2 =
  'r2q1rk1/pp2bppp/3p1n2/2p3B1/4P3/2N5/PPP2PPP/1R1Q1RK1 w - - 0 1';
const L3_OP_EX3 =
  'r1bq1rk1/ppp2ppp/3p1n2/4p3/4P3/2N2P2/PPP1BP1P/R2Q1RK1 b - - 0 1';
const L3_OP_EX4 = '3q1rk1/p1p3pp/b3p3/3p4/3P4/5P2/PPP2NPP/R2Q2K1 w - - 0 1';
const L3_OP_P4 = 'r1bq1rk1/pp3ppp/3p4/2p5/4P3/8/PPP2PPP/RNBQ1RK1 w - - 0 1';
const l3Outpost = (square: string, label = 'OUTPOST') =>
  l3Sq(square, L3_GOOD_FILL, label);
// Skakac na outpostu: nasa braon, natpis OUTPOST!
const l3OutpostWon = (square: string) => ({
  square,
  color: 'rgba(200, 160, 125, 0.95)',
  fill: true,
  label: 'OUTPOST!',
});
const L3_DAY_13_OUTPOSTS: Lesson = {
  id: 'l3-d13-outposts',
  level: 3,
  day: 13,
  title: 'Outposts',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'An outpost is a square the enemy pawns can never reach, guarded by one of yours. **Remove the guard before you land, use the holes their pawns leave, and check every route.**',
  flatProgressSegments: true,
  piece: {
    name: 'outposts',
    glyph: '♞',
    movement: 'static',
    bannerText: 'Outposts',
  },
  intro: {
    title: 'Outposts',
    text: "Rooks want open files. Bishops want open diagonals. **A knight wants an outpost:** a square on the enemy side that their pawns can never attack, guarded by one of yours. **Park a knight there and it's a monster for the rest of the game.**",
  },
  introSteps: [
    {
      text: "Rooks want open files. Bishops want open diagonals. **A knight wants an outpost:** a square on the enemy side that their pawns can never attack, guarded by one of yours. **Park a knight there and it's a monster for the rest of the game.**",
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - pokazni koraci (jedan segment trake) ----------
    l3PhilWatch(
      'w1-definition',
      L3_OP_DIAGRAM,
      'w',
      [],
      'What counts as an outpost',
      "**c5 and e6 are outposts for White.** No black pawn can ever attack them, and a white pawn already guards each one: d4 guards c5, f5 guards e6. **e4 is an outpost for Black**, guarded by d5. Two things, every time: **their pawns can't touch it, and one of yours defends it.**",
      {
        squares: [
          l3Outpost('c5'),
          l3Outpost('e6'),
          l3Sq('e4', L3_BLUE, 'BLACK OUTPOST'),
        ],
      },
      true
    ),
    l3PhilWatch(
      'w2-too-early',
      L3_OP_EX2,
      'w',
      [],
      "Don't land too early",
      '**d5 is a great outpost for your knight.** Jump there now, though, and Black just trades it off: **Nxd5, exd5, and your knight is gone from it.** The guard has to go first.',
      {
        arrows: [{ from: 'f6', to: 'd5', color: L3_BAD }],
        squares: [l3Outpost('d5'), l3Mark('f6', 'GUARD')],
      }
    ),
    l3PhilWatch(
      'w3-bxf6',
      L3_OP_EX2,
      'w',
      'g5f6',
      'Remove the guard',
      '**Bxf6!** Trade off the piece that guards the outpost, **not the piece you want sitting there.**',
      {
        arrows: [{ from: 'g5', to: 'f6', color: L3_GOOD }],
        squares: [l3Outpost('d5')],
      }
    ),
    l3PhilWatch(
      'w4-bxf6',
      'r2q1rk1/pp2bppp/3p1B2/2p5/4P3/2N5/PPP2PPP/1R1Q1RK1 b - - 0 1',
      'w',
      'e7f6',
      'Remove the guard',
      'Bxf6. Black takes back. **Now nothing can ever challenge d5.**',
      {
        arrows: [{ from: 'e7', to: 'f6', color: L3_FAINT_ARROW }],
        squares: [l3Outpost('d5')],
      }
    ),
    l3PhilWatch(
      'w5-nd5',
      'r2q1rk1/pp3ppp/3p1b2/2p5/4P3/2N5/PPP2PPP/1R1Q1RK1 w - - 0 2',
      'w',
      'c3d5',
      'Now land',
      '**Nd5!** Guarded by e4, untouchable by any black pawn, nothing left to trade it off. **Same square as before, and this time the knight stays.**',
      {
        arrows: [{ from: 'c3', to: 'd5', color: L3_GOOD }],
        squares: [l3OutpostWon('d5')],
      }
    ),
    l3PhilWatch(
      'w6-hole',
      L3_OP_EX3,
      'b',
      [],
      'Doubled pawns leave a hole',
      "**White's doubled f-pawns leave a hole on f4.** Neither can ever cover it, and White has no e- or g-pawn to do it either. **That square will never be contested by a pawn.**",
      {
        squares: [
          l3Sq('f2', L3_BAD_FILL, 'DOUBLED'),
          l3Sq('f3', L3_BAD_FILL),
          l3Outpost('f4', 'HOLE'),
        ],
      }
    ),
    l3PhilWatch(
      'w7-nh5',
      L3_OP_EX3,
      'b',
      'f6h5',
      'Head for the hole',
      '**Nh5.** The knight heads for the hole: **f6, h5, f4. Two jumps.**',
      {
        arrows: [
          { from: 'f6', to: 'h5', color: L3_GOOD },
          { from: 'h5', to: 'f4', color: L3_FAINT_ARROW },
        ],
        squares: [l3Outpost('f4', 'HOLE')],
      }
    ),
    l3PhilWatch(
      'w8-nf4',
      'r1bq1rk1/ppp2ppp/3p4/4p2n/4P3/2N2P2/PPP1BP1P/R2Q1RK1 w - - 1 2',
      'b',
      ['g1h1', 'h5f4'],
      'Land on it',
      "**Nf4!** The outpost, guarded by your e5 pawn, right in the middle of White's camp. **A doubled pawn isn't abstract. It's a square with your name on it.**",
      {
        arrows: [{ from: 'h5', to: 'f4', color: L3_GOOD }],
        squares: [l3OutpostWon('f4')],
      }
    ),
    l3PhilWatch(
      'w9-two-routes',
      L3_OP_EX4,
      'w',
      [],
      'Two routes',
      '**e5 is your outpost:** Black has no f-pawn, so no black pawn can ever attack it, and d4 guards it. The knight on f2 can get there **through d3 or through g4.** Check both first.',
      { squares: [l3Outpost('e5'), l3Sq('d3', L3_SOFT), l3Sq('g4', L3_SOFT)] }
    ),
    l3PhilWatch(
      'w10-blocked',
      L3_OP_EX4,
      'w',
      [],
      'One road is closed',
      "**Black's bishop on a6 covers d3.** Play Nd3 and the bishop just takes it. **One road is closed.**",
      {
        arrows: [{ from: 'a6', to: 'f1', color: L3_BAD }],
        squares: [l3Sq('d3', L3_BAD_FILL, 'COVERED'), l3Outpost('e5')],
      }
    ),
    l3PhilWatch(
      'w11-ng4',
      L3_OP_EX4,
      'w',
      'f2g4',
      'Take the other road',
      "**Ng4!** This route doesn't cross the bishop's diagonal at all.",
      {
        arrows: [
          { from: 'f2', to: 'g4', color: L3_GOOD },
          { from: 'g4', to: 'e5', color: L3_FAINT_ARROW },
        ],
        squares: [l3Outpost('e5')],
      }
    ),
    l3PhilWatch(
      'w12-ne5',
      '3q1rk1/p1p3pp/b3p3/3p4/3P2N1/5P2/PPP3PP/R2Q2K1 b - - 1 1',
      'w',
      ['d8d7', 'g4e5'],
      'Safe on the outpost',
      '**Ne5!** Safe on the outpost. **Check both routes before you commit.** If they can only block one, the other is yours.',
      {
        arrows: [{ from: 'g4', to: 'e5', color: L3_GOOD }],
        squares: [l3OutpostWon('e5')],
      }
    ),
    // ---------- Part 2 - sam ----------
    {
      id: 'p1-remove-the-guard',
      kind: 'puzzle',
      fen: L3_OP_EX2,
      orientation: 'w',
      solution: ['g5f6', 'e7f6', 'c3d5'],
      prompt: 'Find the outpost move',
      introText:
        "**White to move.** d5 is the outpost. **Don't jump there yet.** Deal with its guard first.",
      preStepIntro: {
        title: 'Now you play it',
        text: 'The same three ideas, plus one new position. **No explanations. Find the moves.** Hints are there if you need them.',
        buttonText: "Let's go",
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'c3d5',
            message:
              'Not yet. **Nxd5 exd5** and your knight is traded off the outpost. **Remove the guard first.**',
          },
        ],
      },
      moveBackdrops: { 2: [l3OutpostWon('d5')] },
      moveGuides: {
        0: {
          hintText:
            '**The knight on f6 is the only piece that can ever take on d5.**',
          highlight: { squares: [l3Mark('f6', 'GUARD'), l3Outpost('d5')] },
          missTexts: ['Not yet. **Trade off the piece guarding d5 first.**'],
        },
        2: {
          hintText: '**Now land on the outpost.**',
          highlight: { squares: [l3Outpost('d5')] },
          missTexts: ['Not that. **The knight goes to d5.**'],
        },
      },
      doneText:
        '**Nd5.** Trade the guard, then land. **The knight stays for good.**',
      hintText: 'Not yet. **Trade off the piece guarding d5 first.**',
    },
    {
      id: 'p2-the-hole',
      kind: 'puzzle',
      fen: L3_OP_EX3,
      orientation: 'b',
      solution: ['f6h5', 'g1h1', 'h5f4'],
      prompt: 'Find the outpost move',
      introText:
        "**Black to move.** White's doubled f-pawns left a hole. **Find your knight's path to it.**",
      moveBackdrops: { 2: [l3OutpostWon('f4')] },
      moveGuides: {
        0: {
          hintText: '**f4: no white pawn can ever cover it.**',
          highlight: { squares: [l3Outpost('f4', 'HOLE')] },
          missTexts: [
            "Not the right direction. **Where's the square White's pawns can never cover?**",
          ],
        },
        2: {
          hintText: '**Land in the hole.**',
          highlight: { squares: [l3Outpost('f4', 'HOLE')] },
          missTexts: ['Not that. **The knight goes to f4.**'],
        },
      },
      doneText: '**Nf4.** Parked in the hole, guarded by your e5 pawn.',
      hintText:
        "Not the right direction. **Where's the square White's pawns can never cover?**",
    },
    {
      id: 'p3-the-open-road',
      kind: 'puzzle',
      fen: L3_OP_EX4,
      orientation: 'w',
      solution: ['f2g4', 'd8d7', 'g4e5'],
      prompt: 'Find the outpost move',
      introText:
        '**White to move.** e5 is the outpost. **There are two ways there, and one is closed.** Find the other.',
      otherTypeMoves: {
        0: [
          {
            uci: 'f2d3',
            message:
              "That hangs the knight. **Black's bishop on a6 covers d3.** Use the other route.",
          },
        ],
      },
      moveBackdrops: { 2: [l3OutpostWon('e5')] },
      moveGuides: {
        0: {
          hintText: "**The a6 bishop's diagonal runs through d3.**",
          highlight: {
            arrows: [{ from: 'a6', to: 'f1', color: L3_BAD }],
            squares: [l3Sq('d3', L3_BAD_FILL, 'COVERED'), l3Outpost('e5')],
          },
          missTexts: [
            'Not this path. **The knight has two routes to e5, and one is blocked.**',
          ],
        },
        2: {
          hintText: '**Land on the outpost.**',
          highlight: { squares: [l3Outpost('e5')] },
          missTexts: ['Not that. **The knight goes to e5.**'],
        },
      },
      doneText:
        '**Ne5.** Safe on the outpost, through the road that stayed open.',
      hintText:
        'Not this path. **The knight has two routes to e5, and one is blocked.**',
    },
    {
      id: 'p4-find-it-yourself',
      kind: 'puzzle',
      fen: L3_OP_P4,
      orientation: 'w',
      solution: ['b1c3', 'a7a6', 'c3d5'],
      prompt: 'New position',
      introText:
        '**White to move.** No hint about the square this time. **Find the best outpost for your knight, then the path there.**',
      moveBackdrops: { 2: [l3OutpostWon('d5')] },
      moveGuides: {
        0: {
          hintText:
            '**d5: no black pawn can ever attack it, and your e4 pawn guards it.**',
          highlight: { squares: [l3Outpost('d5')] },
          missTexts: [
            "Not yet. **Find a square Black's pawns can never attack that one of yours guards.** Then the path.",
          ],
        },
        2: {
          hintText: '**Land on the outpost.**',
          highlight: { squares: [l3Outpost('d5')] },
          missTexts: ['Not that. **The knight goes to d5.**'],
        },
      },
      doneText:
        '**Nd5.** You found the square and the road. **Nothing can ever touch it there.**',
      hintText:
        "Not yet. **Find a square Black's pawns can never attack that one of yours guards.** Then the path.",
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Druga partija u trecoj turi (tiket: Lara / Pawny 8.0, 1300-1500). Isti mehanizam kao Ben, korak jaca.
const L3_LARA_LINES = [
  'This one bites back a little harder. Stay sharp.',
  "I don't hang pieces. Let's see if you do.",
  'Every loose square is a target.',
  'Nice. I had that one prepared too.',
  'You think, I calculate. Fair fight.',
  "I like this position. You shouldn't.",
  'Tempo matters more than material. Remember that.',
  'Still standing. Good.',
  "That move has a hole in it. I'm looking.",
  "You've improved since Ben. So have I.",
];
const L3_DAY_14_LARA: Lesson = {
  id: 'l3-d14-game-vs-lara',
  level: 3,
  day: 14,
  title: 'Game vs Lara',
  endScreenTitle: 'Game over vs. Lara ({rating})',
  piece: {
    name: 'lara',
    glyph: '♟',
    movement: 'mascot',
    bannerText: 'Lara ({rating})',
    subBannerText: 'Rated 1300–1500',
  },
  intro: {
    title: 'Meet Lara',
    text: "**A step up from Ben.** Lara attacks first and asks questions later. Today's rating: **{rating}**. Full game, no hints.",
  },
  introSteps: [
    {
      text: "**A step up from Ben.** Lara attacks first and asks questions later. Today's rating: **{rating}**. Full game, no hints.",
      buttonText: 'Ready',
    },
  ],
  pawnyAvatar: '/opponents/lara.webp',
  opponentName: 'Lara',
  opponentTagline: 'Attacker',
  pawnyAvatarFramed: true,
  // Raspon iz tiketa, jitter 40, klamp 1250-1550; manje nasumicnih poteza nego Ben.
  pawnyRating: {
    fixed: 1400,
    min: 1300,
    max: 1500,
    jitter: 40,
    clampMin: 1250,
    clampMax: 1550,
    randomAtMin: 0.02,
    randomAtMax: 0,
  },
  steps: [
    {
      id: 'vs-lara',
      kind: 'freePlay',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: [],
      prompt: 'Game vs Lara',
      introText: "Make your first move **whenever you're ready**.",
      hintText: '',
      doneText:
        'Second game at this level, done. **No puzzles, no hints, just you.**',
      freePlayMessages: L3_LARA_LINES,
    },
  ],
  endScreenButtons: L2_PAWNY_END_BUTTONS,
};

// Hook mate: Part 1 pozicije iz tiketa (Claude), Part 2 od Dragutina; chess.js: svaki kraj je mat.
// Gde beli/crni bira (Primeri 1, 3, 4), igra se jedna grana (tiket: obe vode u mat).
const L3_GREY = 'rgba(120, 120, 120, 0.5)';
const l3Own = (square: string, label?: string) => l3Sq(square, L3_GREY, label);
const l3Covered = (square: string, label?: string) =>
  l3Sq(square, 'rgba(17, 198, 209, 0.35)', label);
const L3_DAY_15_HOOK_MATE: Lesson = {
  id: 'l3-d15-hook-mate',
  level: 3,
  day: 15,
  title: 'Hook Mate',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "Hook mate: **box the king with its own pawns, let the knight cover what's left, then bring the rook in.** Six real puzzles down. The pattern is yours.",
  flatProgressSegments: true,
  piece: {
    name: 'hook mate',
    glyph: '♞',
    movement: 'static',
    bannerText: 'Hook Mate',
  },
  intro: {
    title: 'Hook mate',
    text: "A king boxed in by its own pawns, **a knight covering the escape squares**, and a rook finishing it from a distance. **The knight's L-shaped reach is the hook** that closes the last way out.",
  },
  introSteps: [
    {
      text: "A king boxed in by its own pawns, **a knight covering the escape squares**, and a rook finishing it from a distance. **The knight's L-shaped reach is the hook** that closes the last way out.",
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - tri primera, po dva koraka ----------
    l3PhilWatch(
      'w1-box',
      '7k/1p3pp1/2p2N1p/1p6/8/8/2PPPPPP/R5K1 w - - 0 1',
      'w',
      [],
      'The box',
      "**Look at the king first.** g7 is its own pawn. **The knight on f6 reaches both g8 and h7 at once.** That's the hook: one knight, two escape squares.",
      {
        arrows: [
          { from: 'f6', to: 'g8', color: L3_NEUTRAL },
          { from: 'f6', to: 'h7', color: L3_NEUTRAL },
        ],
        squares: [
          l3Mark('h8', 'KING'),
          l3Own('g7', 'OWN PAWN'),
          l3Covered('g8', 'HOOK'),
          l3Covered('h7'),
        ],
      },
      true
    ),
    l3PhilWatch(
      'w2-ra8',
      '7k/1p3pp1/2p2N1p/1p6/8/8/2PPPPPP/R5K1 w - - 0 1',
      'w',
      'a1a8',
      'The rook finishes',
      '**Ra8#.** The rook checks from across the board, and every square around the king is already covered. **The knight does the quiet work, the rook just shows up.**',
      {
        arrows: [{ from: 'a1', to: 'a8', color: L3_GOOD }],
        squares: l3File('a', 2, 7, L3_ROOK_GREEN),
      }
    ),
    l3PhilWatch(
      'w5-box',
      'k7/pp6/2N5/2p1p3/8/8/4PPPP/3R2K1 w - - 0 1',
      'w',
      [],
      'The other corner',
      '**a7 and b7 are its own pawns.** The knight on c6 reaches **b8, the only square left.** Boxed in, same as before.',
      {
        arrows: [{ from: 'c6', to: 'b8', color: L3_NEUTRAL }],
        squares: [
          l3Mark('a8', 'KING'),
          l3Own('a7', 'OWN PAWN'),
          l3Own('b7'),
          l3Covered('b8', 'HOOK'),
        ],
      }
    ),
    l3PhilWatch(
      'w6-rd8',
      'k7/pp6/2N5/2p1p3/8/8/4PPPP/3R2K1 w - - 0 1',
      'w',
      'd1d8',
      'The rook finishes',
      '**Rd8#.** Two boards, two corners, one mechanism: **pawns box the king, the knight covers the rest, the rook comes in from far away.**',
      {
        arrows: [{ from: 'd1', to: 'd8', color: L3_GOOD }],
        squares: l3File('d', 2, 7, L3_ROOK_GREEN),
      }
    ),
    // ---------- Part 2 - cetiri prava primera ----------
    {
      id: 'p1-mate-in-2',
      kind: 'puzzle',
      fen: '7k/ppR5/3r3p/7N/2B1pP2/5n1P/P1P2P2/5K2 b - - 0 1',
      orientation: 'b',
      solution: ['d6d1', 'f1g2', 'd1g1'],
      moveGlyphs: { 0: '!', 2: '#' },
      prompt: 'Mate in 2',
      introText:
        "**Black to move. Mate in 2.** White's king is short on room. **Find the check that drives it to a worse square.**",
      preStepIntro: {
        title: 'Now you find it',
        text: 'Six real Hook mates. **Each one ends only when the mate lands.** Hints are there if you need them.',
        buttonText: "Let's go",
      },
      moveGuides: {
        0: {
          hintText: '**The first rank is open.** Check along it.',
          highlight: {
            squares: l3Rank(1, L3_ROOK_GREEN).filter((q) => q.square !== 'f1'),
          },
          missTexts: [
            "Not forcing enough. **Check along the back rank, where the king can't block or take.**",
          ],
          replyText: 'Kg2. **The king stepped onto the g-file.**',
        },
        2: {
          hintText: '**Use the g-file.**',
          missTexts: ['The king just stepped onto the g-file. **Use it.**'],
        },
      },
      moveExplanations: {
        0: '**Rd1+.** Check along the first rank. The king has to move.',
      },
      doneText:
        '**Rg1#.** Your knight on f3 covers the squares next to the king, and **the rook finishes it.**',
      hintText:
        "Not forcing enough. **Check along the back rank, where the king can't block or take.**",
    },
    {
      id: 'p2-mate-in-2',
      kind: 'puzzle',
      fen: '8/1p3R1p/p4Npk/8/1P3P1K/P1r1n1PP/8/8 b - - 0 1',
      orientation: 'b',
      solution: ['e3f5', 'h4g4', 'c3g3'],
      moveGlyphs: { 0: '!', 2: '#' },
      prompt: 'Mate in 2',
      introText:
        '**Black to move. Mate in 2.** The king is boxed in by its own pawns. **Find the check that leaves it one square.**',
      moveGuides: {
        0: {
          hintText: "**A knight check the king can't walk away from.**",
          highlight: {
            squares: [l3Mark('h4', 'KING'), l3Covered('g4', 'ONLY SQUARE')],
          },
          missTexts: [
            "Not quite. **Look for a knight check the king can't just walk away from.**",
          ],
          replyText: 'Kg4, his only move.',
        },
        2: {
          hintText: '**Take the pawn right next to the king.**',
          missTexts: [
            'The king is cornered. **One of your pieces can capture right next to it.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Nf5+.** Check, and **the king has exactly one square.**',
      },
      doneText:
        "**Rxg3#.** The rook takes the king's last cover, and **the knight on f5 seals the rest.**",
      hintText:
        "Not quite. **Look for a knight check the king can't just walk away from.**",
    },
    {
      id: 'p3-mate-in-2',
      kind: 'puzzle',
      fen: 'r1bqk1nr/1p1n1pp1/7p/p2PPN1P/2Pp4/P1N5/1P2B1P1/R4RK1 w kq - 0 1',
      orientation: 'w',
      solution: ['f5d6', 'e8f8', 'f1f7'],
      moveGlyphs: { 0: '!', 2: '#' },
      prompt: 'Mate in 2',
      introText:
        "**White to move. Mate in 2.** Black's king is still in the center. **Find the knight check that drives it where your rook already aims.**",
      moveGuides: {
        0: {
          hintText: '**Your rook already looks down the f-file.**',
          highlight: { squares: l3File('f', 2, 7, L3_ROOK_GREEN) },
          missTexts: [
            'Not this one. **Look for a knight check.** Then look at the f-file.',
          ],
          replyText: 'Kf8.',
        },
        2: {
          hintText: '**Look at what your rook on f1 already sees.**',
          missTexts: ['**Look at what your rook on f1 already sees.**'],
        },
      },
      moveExplanations: {
        0: '**Nd6+.** Check, and **the f-file is about to matter.**',
      },
      doneText:
        '**Rxf7#.** The knight on d6 and the pawn on e5 cover everything else. **The rook just had to arrive.** Ke7 instead ends the same way.',
      hintText:
        'Not this one. **Look for a knight check.** Then look at the f-file.',
    },
    {
      id: 'p4-mate-in-3',
      kind: 'puzzle',
      fen: '8/3k4/8/2R5/4Np2/2PPn2P/6PK/r7 b - - 0 1',
      orientation: 'b',
      solution: ['e3f1', 'h2h1', 'f1g3', 'h1h2', 'a1h1'],
      moveGlyphs: { 0: '!', 2: '!', 4: '#' },
      prompt: 'Mate in 3',
      introText:
        '**Black to move. Mate in 3**, the longest one here. **Start with a knight check and keep the pressure on.**',
      moveGuides: {
        0: {
          hintText:
            '**A knight check that also opens the first rank for your rook.**',
          highlight: {
            squares: l3Rank(1, L3_ROOK_GREEN).filter((q) => q.square !== 'a1'),
          },
          missTexts: [
            'Not forcing. **Find a knight check that also opens a line for your rook.**',
          ],
          replyText: 'Kh1.',
        },
        2: {
          hintText: '**Move the same knight again, with check.**',
          missTexts: ['Keep going. **Move the same knight again.**'],
          replyText: 'Kh2, forced.',
        },
        4: {
          hintText: '**Bring the rook to the file the king just landed on.**',
          missTexts: ['One more. **Bring the rook down to the king.**'],
        },
      },
      moveExplanations: {
        0: '**Nf1+.** Check, and **the rook on a1 now sees down the first rank.**',
        2: '**Ng3+.** The knight keeps checking and **covers the escape squares.**',
      },
      doneText:
        '**Rh1#.** One knight doing all the forcing, the rook finishing from across the board. **Same hook, one extra step.**',
      hintText:
        'Not forcing. **Find a knight check that also opens a line for your rook.**',
    },
    // Mat u 3, sve forsirano (chess.js): Rxd8+ Bf8 Rxf8+ Kg7 Rg8#.
    {
      id: 'p5-mate-in-3',
      kind: 'puzzle',
      fen: 'R2n3k/5pb1/4pNp1/1p2q1Pp/2p1P2r/2P5/1P6/4R1K1 w - - 0 36',
      orientation: 'w',
      solution: ['a8d8', 'g7f8', 'd8f8', 'h8g7', 'f8g8'],
      matingFinal: true,
      moveGlyphs: { 0: '!', 4: '#' },
      prompt: 'Mate in 3',
      introText:
        '**White to move. Mate in 3.** Your knight on f6 is already in place. **Clear the back rank for your rook.**',
      moveGuides: {
        0: {
          hintText:
            '**The back rank is the road.** Start with a capture that gives check.',
          highlight: {
            squares: [l3Mark('h8', 'KING'), l3Sq('f6', L3_CYAN, 'HOOK')],
          },
          missTexts: [
            'Not forcing. **Start with a rook capture that gives check.**',
          ],
          replyText: 'Bf8, the only block.',
        },
        2: {
          hintText: '**Take the blocker, with check again.**',
          missTexts: ['**Take the bishop on f8.**'],
          replyText: 'Kg7, forced.',
        },
        4: {
          hintText: '**The knight guards g8.** Put the rook there.',
          missTexts: [
            'One more. **The knight on f6 protects the mating square.**',
          ],
        },
      },
      moveExplanations: {
        0: '**Rxd8+!** Check along the back rank.',
        2: '**Rxf8+.** The blocker is gone. **The king has to step out.**',
      },
      doneText:
        "**Rg8#.** The knight guards the rook and h7, the g5 pawn covers f6 and h6, and f7 and g6 are the king's own pawns. **The hook, closed.**",
      hintText: 'Not forcing. **Start with a rook capture that gives check.**',
    },
    // Mat u 3 (chess.js): Rb5+ Rc5 Rxc5+ e5 Rxe5#; na 1...e5 odmah Rxe5#, igra se duza grana.
    {
      id: 'p6-mate-in-3',
      kind: 'puzzle',
      fen: '8/1R3pp1/4p1bp/5k2/r5NP/2r2PK1/6P1/8 w - - 1 36',
      orientation: 'w',
      solution: ['b7b5', 'c3c5', 'b5c5', 'e6e5', 'c5e5'],
      matingFinal: true,
      moveGlyphs: { 0: '!', 4: '#' },
      prompt: 'Mate in 3',
      introText:
        "**White to move. Mate in 3.** Black's king is out on f5, **and your knight on g4 already guards squares around it.**",
      moveGuides: {
        0: {
          hintText: '**Check the king along its own rank.**',
          highlight: {
            squares: [l3Mark('f5', 'KING'), l3Sq('g4', L3_CYAN, 'HOOK')],
          },
          missTexts: ['Not forcing. **Check the king along the 5th rank.**'],
          replyText: 'Rc5. **Black blocks with the rook.**',
        },
        2: {
          hintText: '**Take the blocker, with check.**',
          missTexts: ['**Take the rook on c5.**'],
          replyText: 'e5, the only block left.',
        },
        4: {
          hintText: '**Take on e5. The knight guards it.**',
          missTexts: ['One more. **Take the pawn that just blocked.**'],
        },
      },
      moveExplanations: {
        0: '**Rb5+!** Check along the 5th rank.',
        2: '**Rxc5+.** One blocker gone. **Black has one left.**',
      },
      doneText:
        '**Rxe5#.** The knight on g4 guards the rook and f6, your h-pawn takes g5 and your king takes f4. **Hook mate, in the middle of the board.**',
      hintText: 'Not forcing. **Check the king along the 5th rank.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// Zugzwang: Primeri 1-2 iz tiketa, Part 2 od Dragutina; chess.js: Kd2 jedini potez, posle Kc2 crni ima samo h5, svi krajevi mat.
const L3_ZUG_EX1 = '8/8/8/8/8/5k2/4p3/4K3 w - - 0 1';
const L3_ZUG_EX2 = '8/8/7p/6p1/6P1/8/pk1K4/2R5 w - - 0 1';
const L3_ZUG_MATE = '7Q/8/8/8/8/8/p1K3p1/k7 b - - 0 6';
const l3ZugQuiz = (
  id: string,
  introText: string,
  quizOptions: string[],
  right: string,
  wrong: string
): LessonStep => ({
  id,
  kind: 'quiz',
  // Tabla ostaje na poslednjoj poziciji (mat iz primera 2), zatamnjena.
  fen: L3_ZUG_MATE,
  dimBoard: true,
  mateHighlight: false,
  orientation: 'w',
  solution: ['quiz'],
  prompt: 'Quick check',
  introText,
  quizOptions,
  quizCorrectIndex: 0,
  quizExplanation: right,
  quizExplanationWrong: wrong,
  // Kviz je deo Part 1 (isti segment trake).
  excludeFromProgress: true,
  progressAttachToPrevious: true,
  doneText: '',
  hintText: '',
});
const L3_DAY_16_ZUGZWANG: Lesson = {
  id: 'l3-d16-zugzwang',
  level: 3,
  day: 16,
  title: 'Zugzwang',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "Zugzwang: every move they have makes things worse, and chess never lets them pass. **Spot it, then don't rush.** Put every piece on its best square first.",
  flatProgressSegments: true,
  piece: {
    name: 'zugzwang',
    glyph: '♚',
    movement: 'static',
    bannerText: 'Every move hurts',
  },
  intro: {
    title: 'Zugzwang',
    text: "In chess you always have to move. **You can never pass.** Zugzwang is when every move you have makes things worse. Spot it, and **don't rush:** get every piece to its best square first, because the opponent is stuck either way.",
  },
  introSteps: [
    {
      text: "In chess you always have to move. **You can never pass.** Zugzwang is when every move you have makes things worse. Spot it, and **don't rush:** get every piece to its best square first, because the opponent is stuck either way.",
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - dva primera + kviz (jedan segment trake) ----------
    l3PhilWatch(
      'w1-forced',
      L3_ZUG_EX1,
      'w',
      [],
      'You have to move',
      "**You're White, and it's your move. That's the problem.** The king can't take the pawn: Black's king guards it. **Your only legal move is a bad one.** You're in zugzwang: you have to move, and every move hurts.",
      {
        squares: [
          l3Sq('e1', 'rgba(200, 160, 125, 0.95)', 'ZUGZWANG'),
          l3Sq('e2', L3_CHECK, 'GUARDED'),
        ],
      },
      true
    ),
    // Primer 1: korisnik igra jedini legalan potez, crni Kf2 i pesak ide u damu.
    {
      id: 'w2-kd2',
      keepBoardLit: true,
      kind: 'puzzle',
      fen: L3_ZUG_EX1,
      orientation: 'w',
      solution: ['e1d2', 'f3f2'],
      showSolutionArrowUpfront: true,
      prompt: 'The only move',
      introText:
        "**Play it.** Follow the arrow. **It's the only legal move you have.**",
      boardBackdrop: [l3Sq('d2', 'rgba(200, 160, 125, 0.95)', 'ONLY MOVE')],
      moveGuides: {
        0: {
          hintText: 'Follow the arrow: **Kd2.**',
          missTexts: ['**Kd2** is the only legal move.'],
          replyText:
            "Kf2. **Now e1 is covered, and nothing can stop the pawn.** It's queening.",
          // Tek posle Kf2: pesak ide na e1, kralj ga podrzava.
          replyHighlight: {
            arrows: [
              l3Arrow('e2', 'e1', L3_BAD),
              l3Arrow('f2', 'e1', L3_NEUTRAL),
            ],
            squares: [
              l3Sq('e1', L3_CHECK, 'QUEENS'),
              l3Sq('f2', L3_CYAN, 'SUPPORT'),
            ],
          },
        },
      },
      doneText:
        "**Kf2.** Now e1 is covered and nothing can stop the pawn. **It's queening, and Black wins**, only because you had to move. If you could pass, it's a draw. **That's zugzwang.**",
      hintText: '**Kd2** is the only legal move.',
      hintTextAlways: true,
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    // Primer 2 nastavak: korisnik igra sve poteze, vodjeno strelicom.
    {
      id: 'w4-play-it',
      keepBoardLit: true,
      kind: 'puzzle',
      fen: L3_ZUG_EX2,
      orientation: 'w',
      solution: [
        'c1a1',
        'b2a1',
        'd2c2',
        'h6h5',
        'g4h5',
        'g5g4',
        'h5h6',
        'g4g3',
        'h6h7',
        'g3g2',
        'h7h8q',
      ],
      requireExactPromotion: true,
      nonQueenPromotionText: 'Promote to a **Queen**.',
      matingFinal: true,
      moveGlyphs: { 0: '!!', 2: '!', 10: '#' },
      prompt: 'Your task',
      introText:
        "**Your job: drive Black's king into the corner.** The moment it's there, you can put Black in zugzwang and win the game. **Look for a brilliant sacrifice.** Stuck? Tap **Hint**.",
      // CORNER pre poteza, ONLY MOVE posle Ra1, posle Kc2 kralj je zarobljen.
      boardBackdrop: [
        l3Mark('b2', 'BOXED IN'),
        l3Sq('a1', 'rgba(200, 160, 125, 0.95)', 'CORNER'),
      ],
      moveBackdrops: {
        0: [l3Sq('a1', 'rgba(200, 160, 125, 0.95)', 'ONLY MOVE')],
        2: [
          l3Sq('a1', L3_CHECK, 'STUCK'),
          l3Sq('b1', L3_BAD_FILL),
          l3Sq('b2', L3_BAD_FILL),
          l3Sq('a2', L3_GREY),
        ],
        4: [],
      },
      otherTypeMoves: {
        2: [
          {
            uci: 'd2c1',
            message:
              "Kc1 boxes the king in too. **Black's g-pawn queens on g1 later, and on the first rank that's check.** On c2 your king is safe from it. **Play Kc2.**",
          },
        ],
      },
      moveGuides: {
        0: {
          hintText: '**Give up the rook.** Drag the king into the corner.',
          missTexts: [
            'Not that. **A rook sacrifice drags the king into the corner.**',
          ],
          replyText:
            "Kxa1. **Black's king lands on a1**, the worst square on the board for it.",
        },
        2: {
          hintText:
            '**Kc2.** Take away b1 and b2, and keep your king off the first rank.',
          missTexts: [
            'Not that. **Kc2** takes away b1 and b2, and keeps your king off the first rank.',
          ],
          replyText:
            "h5. **The only legal move Black has, and it helps you.** That's zugzwang.",
        },
        4: {
          hintText: '**Take on h5.** Your pawn runs from there.',
          missTexts: ['**Take the pawn on h5.**'],
          replyText: 'g4. Black has nothing else.',
        },
        6: {
          hintText: '**Push the h-pawn.**',
          missTexts: ['**Keep pushing the h-pawn.**'],
          replyText: 'g3.',
        },
        8: {
          hintText: '**One more step.**',
          missTexts: ['**Push it to h7.**'],
          replyText: 'g2. Too slow.',
        },
        10: {
          hintText: "**Promote to a queen. It's mate.**",
          missTexts: ['**h8=Q#.**'],
        },
      },
      moveExplanations: {
        0: '**Ra1!!** A rook sacrifice, and **the only move that wins.**',
        2: "**Kc2! This is zugzwang.** Black's king can't move, and Black still has to play something. **Every move it has works against it.** Kc2, not Kc1: when Black's g-pawn queens on g1, a king on the first rank is in check. **On c2 it's safe.**",
      },
      doneText:
        '**h8=Q#.** After Kc2, Black never got one useful move. **No flashy attack. The other side just ran out of moves.**',
      hintText:
        'Not that. **A rook sacrifice drags the king into the corner.**',
      hintTextAlways: true,
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    l3ZugQuiz(
      'q1-what-is-zugzwang',
      'In your own words: **what is zugzwang?**',
      [
        'Every legal move makes your position worse, and you still have to move',
        'You have no legal moves at all, and it is a draw',
        "A forced checkmate that can't be avoided",
      ],
      "Right. **Zugzwang isn't about having no moves.** It's about every move you do have being bad, and chess never lets you pass.",
      'Not quite. **No legal moves at all is stalemate.** Zugzwang is when you must move and every option makes things worse.'
    ),
    l3ZugQuiz(
      'q2-what-to-do',
      "Your opponent is already in zugzwang, and you haven't struck yet. **What's the smart move first?**",
      [
        'Take your time and put every piece on its best square',
        'Attack right away with the most forcing move',
        'Trade pieces as fast as possible',
      ],
      "Right. **There's no rush.** They're stuck whatever they play, so use the free moves to make your position as strong as it gets.",
      "Not the idea. **When they're in zugzwang, time is on your side.** Spend a few moves making your pieces as strong as possible first."
    ),
    // ---------- Part 2 - Primer 1: Ra6, crni bira bilo koji od 7 poteza, svaki vodi u mat ----------
    {
      id: 'p1-total-zugzwang',
      keepBoardLit: true,
      kind: 'puzzle',
      fen: 'kbK5/pp6/1P6/8/8/8/8/R7 w - - 0 1',
      orientation: 'w',
      solution: ['a1a6', ANY_LEGAL_REPLY, 'a6a7'],
      // Posle bxa6 nema topa: Hint pokazuje b7#.
      altMoves: { 2: ['b6b7'] },
      matingFinal: true,
      moveGlyphs: { 0: '!' },
      prompt: 'Total zugzwang',
      introText:
        "**White to move.** Black's king is stuck between its own pieces. **Find the rook move that leaves Black no useful move anywhere.**",
      preStepIntro: {
        title: 'Now you find it',
        text: 'Two positions. **Spot the zugzwang, then finish it.** Each one ends only when the mate lands.',
        buttonText: "Let's go",
      },
      moveGuides: {
        0: {
          hintText:
            "**The king can't move at all.** Take away every other piece's safe option too.",
          highlight: {
            squares: [
              l3Mark('a8', "CAN'T MOVE"),
              l3Sq('a7', L3_GREY),
              l3Sq('b7', L3_GREY),
              l3Sq('b8', L3_GREY),
            ],
          },
          missTexts: [
            "Not forcing enough. **Find a rook move that takes away the bishop's and the pawn's safe options too.**",
          ],
          replyText: '**Every move Black has loses.** Find the mate.',
        },
        2: {
          hintText: '**Mate in one.** Look at what Black just gave up.',
          missTexts: ['Not mate. **Look at what Black just gave up.**'],
        },
      },
      moveExplanations: {
        0: '**Ra6! Zugzwang.** Any bishop move allows Rxa7#, and bxa6 allows b7#.',
      },
      doneText:
        "**Mate.** It didn't matter what Black played. **Every move lost the same way.**",
      hintText:
        "Not forcing enough. **Find a rook move that takes away the bishop's and the pawn's safe options too.**",
    },
    // ---------- Part 2 - Primer 2: g8=Q+ Kxg8 Ke6 Kh8 Kf7 e6/e5 Bg7# (svi odgovori crnog forsirani) ----------
    {
      id: 'p2-squeeze-to-mate',
      keepBoardLit: true,
      kind: 'puzzle',
      fen: '8/4pkPp/6pB/3K2P1/8/8/8/8 w - - 0 1',
      orientation: 'w',
      solution: [
        'g7g8q',
        'f7g8',
        'd5e6',
        'g8h8',
        'e6f7',
        ANY_LEGAL_REPLY,
        'h6g7',
      ],
      requireExactPromotion: true,
      nonQueenPromotionText: 'Promote to a **Queen**.',
      moveGlyphs: { 0: '!', 4: '!', 6: '#' },
      prompt: 'Squeeze to mate',
      introText:
        "**White to move.** This one's tricky. **Try it yourself first.** Stuck? Hit **Hint** any time.",
      moveGuides: {
        0: {
          hintText:
            '**The pawn on g7 is one square from queening.** What if you promote it, even as a sacrifice?',
          highlight: {
            squares: [l3Sq('g8', 'rgba(200, 160, 125, 0.95)', 'PROMOTE')],
          },
          missTexts: [
            'Not yet. **The g7 pawn can promote right now, with check.**',
          ],
          replyText: 'Kxg8, forced.',
        },
        2: {
          hintText: '**Walk your king toward the corner.**',
          highlight: {
            arrows: [
              { from: 'd5', to: 'e6', color: L3_GOOD },
              { from: 'e6', to: 'f7', color: L3_FAINT_ARROW },
            ],
          },
          missTexts: [
            "Keep squeezing. **Bring your king in. There's nowhere to hide.**",
          ],
          replyText: 'Kh8, the only square left.',
        },
        4: {
          hintText: '**One more step. Close the net.**',
          missTexts: ['One more step. **Close the net completely.**'],
          replyText: "**Zugzwang.** The king can't move, only the e-pawn can.",
        },
        6: {
          hintText: '**The bishop covers the last square.**',
          missTexts: [
            'Finish it. **Bring the bishop to the square that covers every escape.**',
          ],
        },
      },
      moveExplanations: {
        0: '**g8=Q+!** A queen sacrifice. **Black has to take.**',
        2: '**Ke6.** The king is pushed toward the corner.',
        4: "**Kf7! Pure zugzwang.** Black's king is boxed into the corner.",
      },
      doneText:
        "**Bg7#.** You gave up a queen to drag the king into the corner. **Zugzwang doesn't care about material**, only whether the other side has a move that doesn't hurt.",
      hintText: 'Not yet. **The g7 pawn can promote right now, with check.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 17 - Pawn Structures: Basics ----------
// Kraljevi na g1/g8 samo zato sto tabla ne prima poziciju bez kraljeva.
const L3_PS = {
  center: '6k1/8/8/8/3PP3/8/8/6K1 w - - 0 1',
  chain: '6k1/8/8/2P5/3P4/4P3/5P2/6K1 w - - 0 1',
  isolated: '6k1/8/8/8/3P4/8/PP3PPP/6K1 w - - 0 1',
  // b2 dodat: bez njega c-pesaci su i izolovani (isto kao double-isolated).
  doubled: '6k1/8/8/8/2P5/2P5/PP3PPP/6K1 w - - 0 1',
  doubleIsolated: '6k1/8/8/8/3P4/3P4/P4PPP/6K1 w - - 0 1',
  tripled: '6k1/8/8/3P4/3P4/3P4/P4PPP/6K1 w - - 0 1',
  passed: '6k1/8/p2p4/8/8/2PP2P1/8/6K1 w - - 0 1',
  protectedPassed: '6k1/p5pp/2p5/2Pp4/8/P7/1P4PP/6K1 b - - 0 1',
  decoy: '6k1/6pp/5p2/8/8/P4P2/6PP/6K1 w - - 0 1',
  hanging: '6k1/1p4pp/2p2p2/8/2PP4/8/P5PP/6K1 w - - 0 1',
  backward: '6k1/6pp/2p2p2/2P5/3P4/8/6PP/6K1 w - - 0 1',
};
const L3_PS_BLUE = 'rgba(17, 120, 209, 0.55)';
const L3_PS_BLUE_ARROW = 'rgba(17, 120, 209, 0.9)';
const L3_PS_ORANGE = 'rgba(255, 165, 0, 0.55)';
// Kartica: ceo Part 1 je jedan segment trake.
const l3PsCard = (
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  prompt: string,
  introText: string,
  highlight: NonNullable<LessonStep['quizBoardHighlight']>,
  nextButtonText: string,
  first = false
): LessonStep => ({
  ...l3RookWatch(
    id,
    fen,
    orientation,
    undefined,
    prompt,
    introText,
    highlight,
    nextButtonText
  ),
  ...(first
    ? {}
    : { excludeFromProgress: true, progressAttachToPrevious: true }),
});
// Kviz: cista tabla, bez oznaka.
const l3PsQuiz = (
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  quizOptions: string[],
  quizCorrectIndex: number,
  right: string,
  wrong: string,
  // Pesaci o kojima je pitanje, oznaceni od pocetka (bez natpisa).
  focus: string[]
): LessonStep => ({
  id,
  kind: 'quiz',
  fen,
  orientation,
  solution: ['quiz'],
  prompt: 'Name it',
  introText: '**Name this structure.** Pick the most precise name.',
  quizOptions,
  quizCorrectIndex,
  quizExplanation: right,
  quizExplanationWrong: wrong,
  quizBoardHighlight: { squares: focus.map((sq) => l3Sq(sq, L3_CYAN)) },
  quizBoardHighlightUpfront: true,
  doneText: '',
  hintText: '',
});
const L3_PS_INTRO =
  'The shape your pawns make **decides what your pieces can do** for the rest of the game. Today: 11 structures, one at a time, then a short quiz.';
const L3_DAY_17_PAWN_STRUCTURES: Lesson = {
  id: 'l3-d17-pawn-structures',
  level: 3,
  day: 17,
  title: 'Pawn Structures: Basics',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'Center, chain, isolated, doubled, double-isolated, tripled, passed, protected passed, decoy, hanging, backward. **You can name them on sight now.** Next comes what to do with each one.',
  flatProgressSegments: true,
  // 11 kartica, pa 4 nasumicna kviz pitanja od 11.
  shuffleStepsFrom: 11,
  sampleShuffledSteps: 4,
  piece: {
    name: 'pawn structures',
    glyph: '♙',
    movement: 'static',
    bannerText: 'Pawn Structure Types',
  },
  intro: { title: 'Pawn Structures: Basics', text: L3_PS_INTRO },
  introSteps: [
    {
      text: L3_PS_INTRO,
      title: 'Pawn Structures: Basics',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - 11 kartica ----------
    l3PsCard(
      'c1-center',
      L3_PS.center,
      'w',
      'Pawn center',
      '**Two pawns side by side in the middle**, here d4 and e4. Together they **control c5, d5, e5 and f5.** That is the strongest center you can build. Fewer good squares for the opponent, more for you.',
      {
        squares: [l3Sq('d4', L3_GOOD_FILL, 'CENTER'), l3Sq('e4', L3_GOOD_FILL)],
        arrows: [
          l3Arrow('d4', 'c5'),
          l3Arrow('d4', 'e5'),
          l3Arrow('e4', 'd5'),
          l3Arrow('e4', 'f5'),
        ],
      },
      'Got it',
      true
    ),
    l3PsCard(
      'c2-chain',
      L3_PS.chain,
      'w',
      'Pawn chain',
      '**Pawns on a diagonal, each one protecting the pawn in front.** f2 guards e3, e3 guards d4, d4 guards c5. Very hard to break through the middle. **The weak link is the base, f2:** nobody protects it. Attacking a chain? **Aim at the base.**',
      {
        squares: [
          l3Sq('c5', L3_SOFT),
          l3Sq('d4', L3_SOFT),
          l3Sq('e3', L3_SOFT),
          l3Sq('f2', L3_BAD_FILL, 'BASE'),
        ],
        arrows: [l3Arrow('f2', 'c5', L3_NEUTRAL)],
      },
      'Next'
    ),
    l3PsCard(
      'c3-isolated',
      L3_PS.isolated,
      'w',
      'Isolated pawn',
      "**No friendly pawn on either neighboring file.** Nothing on c, nothing on e, so **no pawn can ever protect d4.** Only pieces can, and pieces hate babysitting. Not fatal. **A long-term weakness you'll be watching all game.**",
      {
        squares: [l3Sq('d4', L3_BAD_FILL, 'ISOLATED')],
        arrows: [
          l3Arrow('c1', 'c8', L3_FAINT_ARROW),
          l3Arrow('e1', 'e8', L3_FAINT_ARROW),
        ],
      },
      'Understood'
    ),
    l3PsCard(
      'c4-doubled',
      L3_PS.doubled,
      'w',
      'Doubled pawns',
      "**Two pawns of the same color on one file**, here c4 and c3. Could go either way. They can cover extra squares. **They're also slow, can't protect each other, and make easy targets.** Don't create them for no reason. Don't panic when you get them.",
      {
        squares: [l3Sq('c4', L3_BAD_FILL, 'DOUBLED'), l3Sq('c3', L3_BAD_FILL)],
      },
      'Onward'
    ),
    l3PsCard(
      'c5-double-isolated',
      L3_PS.doubleIsolated,
      'w',
      'Double-isolated pawns',
      '**Doubled and isolated at once.** d4 and d3, with nothing on c or e to help. Slow, easy to hit, and **they can never form a chain.** As pawn weaknesses go, this is close to the worst.',
      {
        squares: [
          l3Sq('d4', L3_BAD_FILL, 'DOUBLED'),
          l3Sq('d3', L3_BAD_FILL, 'ISOLATED'),
        ],
      },
      'Got it'
    ),
    l3PsCard(
      'c6-tripled',
      L3_PS.tripled,
      'w',
      'Tripled pawns',
      '**Three pawns on one file.** Same problem as doubled pawns, only bigger. **Three pawns that could cover three files, stuck fighting over one.** You will rarely see it. When you do, **that file is a target for the rest of the game.**',
      {
        squares: [
          l3Sq('d5', L3_BAD_FILL, 'TRIPLED'),
          l3Sq('d4', L3_BAD_FILL),
          l3Sq('d3', L3_BAD_FILL),
        ],
      },
      'Noted'
    ),
    l3PsCard(
      'c7-passed',
      L3_PS.passed,
      'w',
      'Passed pawn',
      "**No enemy pawn ahead of it, on its own file or the files next to it.** Only the king or pieces can stop it. **Black's a6 and White's g3 are both passed.** c3 and d3 are not: d6 blocks d3 and covers c5. **The closer a passed pawn gets to queening, the more it's worth.**",
      {
        squares: [
          l3Sq('a6', L3_PS_BLUE, 'PASSED'),
          l3Sq('g3', L3_PS_BLUE, 'PASSED'),
        ],
        arrows: [
          l3Arrow('a6', 'a1', L3_PS_BLUE_ARROW),
          l3Arrow('g3', 'g7', L3_PS_BLUE_ARROW),
        ],
      },
      'Next'
    ),
    l3PsCard(
      'c8-protected-passed',
      L3_PS.protectedPassed,
      'w',
      'Protected passed pawn',
      '**The strongest pawn there is.** d5 is passed: nothing stops it on the way to d1. **And c6 protects it.** A free road plus a bodyguard. **It does its job just standing there.** Push it when the moment is right, not before.',
      {
        squares: [l3Sq('d5', L3_PS_BLUE, 'PROTECTED'), l3Sq('c6', L3_SOFT)],
        arrows: [
          l3Arrow('d5', 'd1', L3_PS_BLUE_ARROW),
          l3Arrow('c6', 'd5', L3_GOOD),
        ],
      },
      'Clear'
    ),
    l3PsCard(
      'c9-decoy',
      L3_PS.decoy,
      'w',
      'Decoy pawn',
      "**A passed pawn far away from the other pawns**, like a3 here. The opponent can't ignore it, or it queens. **So their king has to go chase it**, far from where the real fight is. Often the pawn falls anyway. **The win is what their king left behind.**",
      {
        squares: [l3Sq('a3', L3_PS_BLUE, 'DECOY')],
        arrows: [l3Arrow('a3', 'a8', L3_PS_BLUE_ARROW)],
      },
      'Got it'
    ),
    l3PsCard(
      'c10-hanging',
      L3_PS.hanging,
      'w',
      'Hanging pawns',
      '**Two pawns side by side, no friendly pawns on the files next to them.** c4 and d4, nothing on b or e. **They can be a strength or a weakness.** They grab central space and can push together. They can also become two fixed targets. **For now, just recognize them.** When they are good and when they are bad comes in a later lesson.',
      {
        squares: [
          l3Sq('c4', L3_PS_ORANGE, 'HANGING'),
          l3Sq('d4', L3_PS_ORANGE),
        ],
      },
      'Onward'
    ),
    l3PsCard(
      'c11-backward',
      L3_PS.backward,
      'w',
      'Backward pawn',
      "**A pawn left behind by its neighbor.** d4 is behind c5, and no pawn can protect it anymore. **The square in front, d5, is covered by Black's c6 pawn**, so pushing just loses it. **A fixed target that can't move forward.**",
      {
        squares: [
          l3Sq('d4', L3_BAD_FILL, 'BACKWARD'),
          l3Sq('d5', L3_CHECK, 'NO GO'),
        ],
        arrows: [l3Arrow('c6', 'd5', L3_BAD)],
      },
      "Let's go"
    ),
    // ---------- Part 2 - kviz: 4 nasumicna od 11 ----------
    l3PsQuiz(
      'q-center',
      L3_PS.center,
      'w',
      ['Pawn chain', 'Pawn center', 'Doubled pawns', 'Backward pawn'],
      1,
      '**Pawn center.** Two pawns side by side in the middle, controlling four central squares.',
      "That's a **pawn center.** Giveaway: **two pawns side by side** on d4 and e4, not on a diagonal.",
      ['d4', 'e4']
    ),
    l3PsQuiz(
      'q-chain',
      L3_PS.chain,
      'w',
      ['Pawn chain', 'Pawn center', 'Tripled pawns', 'Hanging pawns'],
      0,
      '**Pawn chain.** A diagonal of pawns, each protecting the one in front. The base is the weak link.',
      "That's a **pawn chain.** Giveaway: **one diagonal line**, each pawn protecting the next.",
      ['c5', 'd4', 'e3', 'f2']
    ),
    l3PsQuiz(
      'q-isolated',
      L3_PS.isolated,
      'w',
      ['Doubled pawns', 'Backward pawn', 'Isolated pawn', 'Pawn chain'],
      2,
      '**Isolated pawn.** No friendly pawn on either neighboring file, so only pieces can defend it.',
      "That's an **isolated pawn.** Giveaway: **the c-file and e-file are empty**, so no pawn can ever protect d4.",
      ['d4']
    ),
    l3PsQuiz(
      'q-doubled',
      L3_PS.doubled,
      'w',
      [
        'Tripled pawns',
        'Double-isolated pawns',
        'Hanging pawns',
        'Doubled pawns',
      ],
      3,
      '**Doubled pawns.** Two pawns of the same color on one file.',
      "That's **doubled pawns.** Giveaway: **two pawns on the c-file**, and b2 next to them, so they're not isolated.",
      ['c4', 'c3']
    ),
    l3PsQuiz(
      'q-double-isolated',
      L3_PS.doubleIsolated,
      'w',
      [
        'Doubled pawns',
        'Double-isolated pawns',
        'Tripled pawns',
        'Isolated pawn',
      ],
      1,
      '**Double-isolated pawns.** Doubled, with no friendly pawns on the files next to them.',
      "That's **double-isolated pawns.** Giveaway: **two pawns on the d-file and nothing on c or e.** Doubled and isolated at once.",
      ['d4', 'd3']
    ),
    l3PsQuiz(
      'q-tripled',
      L3_PS.tripled,
      'w',
      ['Doubled pawns', 'Double-isolated pawns', 'Tripled pawns', 'Pawn chain'],
      2,
      '**Tripled pawns.** Three pawns of the same color on one file.',
      "That's **tripled pawns.** Giveaway: **count them. Three pawns on the d-file**, not two.",
      ['d5', 'd4', 'd3']
    ),
    l3PsQuiz(
      'q-passed',
      L3_PS.passed,
      'w',
      ['Protected passed pawn', 'Passed pawn', 'Tripled pawns', 'Pawn chain'],
      1,
      '**Passed pawns.** a6 and g3 have no enemy pawn ahead of them on their own file or the files next to it.',
      "That's **passed pawns.** Giveaway: **a6 and g3 have a free road**, and no pawn protects either of them.",
      ['a6', 'g3']
    ),
    l3PsQuiz(
      'q-protected-passed',
      L3_PS.protectedPassed,
      'w',
      ['Passed pawn', 'Decoy pawn', 'Protected passed pawn', 'Doubled pawns'],
      2,
      '**Protected passed pawn.** d5 has a free road to d1, and c6 guards it.',
      "That's a **protected passed pawn.** Giveaway: d5 is passed **and c6 protects it.** That makes it more than just passed.",
      ['d5']
    ),
    l3PsQuiz(
      'q-decoy',
      L3_PS.decoy,
      'w',
      ['Decoy pawn', 'Protected passed pawn', 'Backward pawn', 'Doubled pawns'],
      0,
      '**Decoy pawn.** A passed pawn far from the rest, there to drag the enemy king away.',
      "That's a **decoy pawn.** Giveaway: **a3 is alone on the other wing**, far from every other pawn, with nothing protecting it.",
      ['a3']
    ),
    l3PsQuiz(
      'q-hanging',
      L3_PS.hanging,
      'w',
      ['Pawn chain', 'Doubled pawns', 'Backward pawn', 'Hanging pawns'],
      3,
      '**Hanging pawns.** Two pawns side by side with no friendly pawns on the files next to them.',
      "That's **hanging pawns.** Giveaway: **c4 and d4 side by side, nothing on b or e** to support them.",
      ['c4', 'd4']
    ),
    l3PsQuiz(
      'q-backward',
      L3_PS.backward,
      'w',
      ['Isolated pawn', 'Backward pawn', 'Doubled pawns', 'Hanging pawns'],
      1,
      '**Backward pawn.** Left behind by its neighbor, with the square in front covered by an enemy pawn.',
      "That's a **backward pawn**, not isolated. Giveaway: **c5 is right next to it**, already past it, and Black's c6 covers d5.",
      ['d4']
    ),
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 18 - Opening Principles ----------
const L3_OP_GOOD = 'rgba(7, 218, 99, 0.45)';
const L3_OP_PASSIVE = 'rgba(255, 200, 0, 0.5)';
const L3_OP_PASSIVE_ARROW = 'rgba(255, 200, 0, 0.9)';
// Jedan polupotez: sam se odigra, ocena na tabli i u chatu, dalje na Next.
const l3OpStep = (
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  uci: string,
  prompt: string,
  introText: string,
  highlight: NonNullable<LessonStep['quizBoardHighlight']>,
  first = false
): LessonStep => ({
  ...l3RookWatch(
    id,
    fen,
    orientation,
    uci,
    prompt,
    introText,
    highlight,
    'Next'
  ),
  ...(first
    ? {}
    : { excludeFromProgress: true, progressAttachToPrevious: true }),
});
const L3_OP_INTRO =
  'No new opening today. **Two games: one side follows the rules, the other breaks them.** Every move gets a verdict.';
const L3_DAY_18_OPENING_PRINCIPLES: Lesson = {
  id: 'l3-d18-opening-principles',
  level: 3,
  day: 18,
  title: 'Opening Principles',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "Develop with purpose, fight for the center, get your king safe, **and don't move the same piece twice without a reason, especially the queen.** Break those rules and nobody needs a trick to punish you. **The position does it.**",
  flatProgressSegments: true,
  piece: {
    name: 'opening principles',
    glyph: '♞',
    movement: 'static',
    bannerText: 'The four rules',
  },
  intro: { title: 'Opening Principles', text: L3_OP_INTRO },
  introSteps: [
    {
      text: L3_OP_INTRO,
      title: 'Opening Principles',
      bullets: [
        'Control the center',
        'Develop your pieces fast',
        'Get your king safe',
        "Don't waste moves",
      ],
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Primer 1 - beli po pravilima, crni ih krsi ----------
    l3OpStep(
      'ex1-1',
      'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      'w',
      'e2e4',
      '1.e4',
      '**Good.** Grabs a central square on move one and **opens lines for the bishop and the queen.** The most principled first move there is.',
      {
        arrows: [l3Arrow('e2', 'e4', L3_GOOD)],
        squares: [l3Sq('e4', L3_OP_GOOD, 'GOOD')],
      },
      true
    ),
    l3OpStep(
      'ex1-2',
      'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
      'w',
      'e7e5',
      '1...e5',
      '**Good.** Black claims the center right back. **Equal and balanced.**',
      {
        arrows: [l3Arrow('e7', 'e5', L3_GOOD)],
        squares: [l3Sq('e5', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex1-3',
      'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
      'w',
      'g1f3',
      '2.Nf3',
      '**Good.** A piece comes out **with a threat:** e5 is attacked. Develop with purpose.',
      {
        arrows: [
          l3Arrow('g1', 'f3', L3_GOOD),
          l3Arrow('f3', 'e5', L3_FAINT_ARROW),
        ],
        squares: [l3Sq('f3', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex1-4',
      'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
      'w',
      'd7d6',
      '2...d6',
      '**Mistake.** It defends e5 **with a pawn instead of a piece.** Nc6 or Nf6 do the same job and develop. **Still zero black pieces out.**',
      {
        arrows: [l3Arrow('d7', 'd6', L3_BAD)],
        squares: [l3Sq('d6', L3_BAD_FILL, 'MISTAKE')],
      }
    ),
    l3OpStep(
      'ex1-5',
      'rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',
      'w',
      'f1c4',
      '3.Bc4',
      '**Good.** Second piece out, on its best diagonal, **aimed at f7.** Right now only the king defends that square.',
      {
        arrows: [
          l3Arrow('f1', 'c4', L3_GOOD),
          l3Arrow('c4', 'f7', L3_FAINT_ARROW),
        ],
        squares: [
          l3Sq('c4', L3_OP_GOOD, 'GOOD'),
          l3Sq('f7', L3_BAD_FILL, 'WEAK'),
        ],
      }
    ),
    l3OpStep(
      'ex1-6',
      'rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 3',
      'w',
      'f8e7',
      '3...Be7',
      "**Passive.** A piece is out, finally. **On a square that attacks nothing.** Black is already a tempo behind, and this doesn't close the gap.",
      {
        arrows: [l3Arrow('f8', 'e7', L3_OP_PASSIVE_ARROW)],
        squares: [l3Sq('e7', L3_OP_PASSIVE, 'PASSIVE')],
      }
    ),
    l3OpStep(
      'ex1-7',
      'rnbqk1nr/ppp1bppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4',
      'w',
      'e1g1',
      '4.O-O',
      '**Good.** King safe, **castled before the center opens.**',
      {
        arrows: [
          l3Arrow('e1', 'g1', L3_GOOD),
          l3Arrow('h1', 'f1', L3_FAINT_ARROW),
        ],
        squares: [l3Sq('g1', L3_OP_GOOD, 'GOOD'), l3Sq('f1', L3_OP_GOOD)],
      }
    ),
    l3OpStep(
      'ex1-8',
      'rnbqk1nr/ppp1bppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 3 4',
      'w',
      'h7h6',
      '4...h6',
      '**Mistake.** It stops Ng5. **The e7 bishop already covers g5.** Both knights still at home, king still in the center. **Second wasted pawn move.**',
      {
        arrows: [l3Arrow('h7', 'h6', L3_BAD)],
        squares: [l3Sq('h6', L3_BAD_FILL, 'MISTAKE')],
      }
    ),
    l3OpStep(
      'ex1-9',
      'rnbqk1nr/ppp1bpp1/3p3p/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 0 5',
      'w',
      'd2d4',
      '5.d4',
      "**Good.** Ahead in development, **White opens the center now**, while Black's pieces are still at home.",
      {
        arrows: [
          l3Arrow('d2', 'd4', L3_GOOD),
          l3Arrow('d4', 'e5', L3_FAINT_ARROW),
        ],
        squares: [l3Sq('d4', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex1-10',
      'rnbqk1nr/ppp1bpp1/3p3p/4p3/2BPP3/5N2/PPP2PPP/RNBQ1RK1 b kq - 0 5',
      'w',
      'a7a6',
      '5...a6',
      '**Mistake, the clearest one yet.** Nothing is aimed at b5. **Three pawn moves: d6, h6, a6.** Zero knights out, king still on e8.',
      {
        arrows: [l3Arrow('a7', 'a6', L3_BAD)],
        squares: [l3Sq('a6', L3_BAD_FILL, 'MISTAKE')],
      }
    ),
    l3OpStep(
      'ex1-11',
      'rnbqk1nr/1pp1bpp1/p2p3p/4p3/2BPP3/5N2/PPP2PPP/RNBQ1RK1 w kq - 0 6',
      'w',
      'd4e5',
      '6.dxe5',
      '**Good.** The center opens **exactly when the lead in development hurts most.**',
      {
        arrows: [l3Arrow('d4', 'e5', L3_GOOD)],
        squares: [l3Sq('e5', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex1-12',
      'rnbqk1nr/1pp1bpp1/p2p3p/4P3/2B1P3/5N2/PPP2PPP/RNBQ1RK1 b kq - 0 6',
      'w',
      'd6e5',
      '6...dxe5',
      "**Forced.** The natural recapture. **The center is wide open now**, and Black's king is still on e8.",
      {
        arrows: [l3Arrow('d6', 'e5', L3_FAINT_ARROW)],
        squares: [l3Sq('e5', L3_GREY, 'FORCED')],
      }
    ),
    l3OpStep(
      'ex1-13',
      'rnbqk1nr/1pp1bpp1/p6p/4p3/2B1P3/5N2/PPP2PPP/RNBQ1RK1 w kq - 0 7',
      'w',
      'd1d8',
      '7.Qxd8+',
      '**Good.** Queens come off with check. **Black has to recapture on d8**, and after that nothing defends e5.',
      {
        arrows: [l3Arrow('d1', 'd8', L3_GOOD)],
        squares: [l3Sq('d8', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex1-14',
      'rnbQk1nr/1pp1bpp1/p6p/4p3/2B1P3/5N2/PPP2PPP/RNB2RK1 b kq - 0 7',
      'w',
      'e8d8',
      '7...Kxd8',
      '**Mistake.** Bxd8 was there, and it kept castling rights. **Kxd8 gives them up for good.** The king is stuck in the middle of an open board.',
      {
        arrows: [l3Arrow('e8', 'd8', L3_BAD)],
        squares: [l3Sq('d8', L3_BAD_FILL, 'MISTAKE')],
      }
    ),
    // Poslednji potez primera 1 igra korisnik: zgrabi poklon.
    {
      id: 'ex1-15',
      kind: 'puzzle',
      fen: 'rnbk2nr/1pp1bpp1/p6p/4p3/2B1P3/5N2/PPP2PPP/RNB2RK1 w - - 0 8',
      orientation: 'w',
      solution: ['f3e5'],
      keepBoardLit: true,
      prompt: 'Your move',
      introText:
        '**Your move.** Good play from you, bad play from Black. **Now grab your gift.** Stuck? Tap **Hint**.',
      moveGuides: {
        0: {
          hintText: '**e5 has no defender left.** Take it.',
          highlight: { squares: [l3Sq('e5', L3_CHECK)] },
          missTexts: ['Not that. **e5 has no defender left.**'],
        },
      },
      moveBackdrops: { 0: [l3Sq('e5', L3_CHECK, '+1 PAWN')] },
      doneText:
        '**Nxe5.** A free pawn. **And Nxf7+ is coming next**, forking king and rook.',
      hintText: 'Not that. **e5 has no defender left.**',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    {
      ...l3RookWatch(
        'ex1-verdict',
        'rnbk2nr/1pp1bpp1/p6p/4N3/2B1P3/8/PPP2PPP/RNB2RK1 b - - 0 8',
        'w',
        undefined,
        'Verdict',
        '**White was winning before move 10.** No trick, just the rules: **pieces out with purpose** (Nf3 with a threat, Bc4 on its best diagonal), **the center opened at the right moment** (d4, dxe5), **the king safe early** (O-O). Black spent three moves on pawns (d6, h6, a6) and paid: **a pawn down, no castling, king stuck in the center.**',
        {
          squares: [
            l3Sq('e5', L3_OP_GOOD, '+1 PAWN'),
            l3Sq('d8', L3_BAD_FILL, 'NO CASTLING'),
          ],
        },
        'Next'
      ),
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    // ---------- Primer 2 - crni po pravilima, beli ih krsi ----------
    {
      ...l3OpStep(
        'ex2-1',
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        'b',
        'd2d4',
        '1.d4',
        '**Good.** Center control, and **the c1 bishop gets a line.**',
        {
          arrows: [l3Arrow('d2', 'd4', L3_GOOD)],
          squares: [l3Sq('d4', L3_OP_GOOD, 'GOOD')],
        },
        true
      ),
      preStepIntro: {
        title: 'Now the colors flip',
        text: 'This time **Black plays by the rules.** White wastes moves on pawns and the queen. **Watch who pays for it.**',
        buttonText: "Let's go",
      },
    },
    l3OpStep(
      'ex2-2',
      'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1',
      'b',
      'd7d5',
      '1...d5',
      '**Good.** Black meets the center head-on. **Balanced.**',
      {
        arrows: [l3Arrow('d7', 'd5', L3_GOOD)],
        squares: [l3Sq('d5', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex2-3',
      'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
      'b',
      'f2f3',
      '2.f3',
      "**Mistake.** No piece out, no fight for the center, **and it takes f3, the knight's best square.** It also loosens the squares around White's king.",
      {
        arrows: [l3Arrow('f2', 'f3', L3_BAD)],
        squares: [l3Sq('f3', L3_BAD_FILL, 'MISTAKE')],
      }
    ),
    l3OpStep(
      'ex2-4',
      'rnbqkbnr/ppp1pppp/8/3p4/3P4/5P2/PPP1P1PP/RNBQKBNR b KQkq - 0 2',
      'b',
      'g8f6',
      '2...Nf6',
      '**Good.** A knight toward the center on move 2. **Black is already playing the better chess.**',
      {
        arrows: [l3Arrow('g8', 'f6', L3_GOOD)],
        squares: [l3Sq('f6', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex2-5',
      'rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5P2/PPP1P1PP/RNBQKBNR w KQkq - 1 3',
      'b',
      'c1g5',
      '3.Bg5',
      // Bez ocene na tabli, samo kratak komentar.
      '**Okay.** The bishop develops. Not bad.',
      {
        arrows: [l3Arrow('c1', 'g5', L3_NEUTRAL)],
        squares: [l3Sq('g5', L3_SOFT)],
      }
    ),
    l3OpStep(
      'ex2-6',
      'rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5P2/PPP1P1PP/RN1QKBNR b KQkq - 2 3',
      'b',
      'e7e6',
      '3...e6',
      '**Good.** A solid center **and a way out for the f8 bishop.** The knight is pinned now, and Be7 can break that any time.',
      {
        arrows: [l3Arrow('e7', 'e6', L3_GOOD)],
        squares: [l3Sq('e6', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex2-7',
      'rnbqkb1r/ppp2ppp/4pn2/3p2B1/3P4/5P2/PPP1P1PP/RN1QKBNR w KQkq - 0 4',
      'b',
      'g5h4',
      '4.Bh4',
      "**Passive.** The pin stays. **Same bishop, second move**, while the g1 knight and the king haven't moved.",
      {
        arrows: [l3Arrow('g5', 'h4', L3_OP_PASSIVE_ARROW)],
        squares: [l3Sq('h4', L3_OP_PASSIVE, 'PASSIVE')],
      }
    ),
    l3OpStep(
      'ex2-8',
      'rnbqkb1r/ppp2ppp/4pn2/3p4/3P3B/5P2/PPP1P1PP/RN1QKBNR b KQkq - 1 4',
      'b',
      'c7c5',
      '4...c5',
      "**Good, and sharp.** Black hits White's center **instead of developing quietly.**",
      {
        arrows: [
          l3Arrow('c7', 'c5', L3_GOOD),
          l3Arrow('c5', 'd4', L3_FAINT_ARROW),
        ],
        squares: [l3Sq('c5', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex2-9',
      'rnbqkb1r/pp3ppp/4pn2/2pp4/3P3B/5P2/PPP1P1PP/RN1QKBNR w KQkq - 0 5',
      'b',
      'c2c3',
      '5.c3',
      // Bez ocene na tabli, samo kratak komentar.
      '**OK.** It connects the pawns: c3 supports d4.',
      {
        arrows: [l3Arrow('c2', 'c3', L3_NEUTRAL)],
        squares: [l3Sq('c3', L3_SOFT)],
      }
    ),
    l3OpStep(
      'ex2-10',
      'rnbqkb1r/pp3ppp/4pn2/2pp4/3P3B/2P2P2/PP2P1PP/RN1QKBNR b KQkq - 0 5',
      'b',
      'b8c6',
      '5...Nc6',
      '**Good.** Second knight out, **more pressure on d4.** Black has two pieces out, White has one.',
      {
        arrows: [
          l3Arrow('b8', 'c6', L3_GOOD),
          l3Arrow('c6', 'd4', L3_FAINT_ARROW),
        ],
        squares: [l3Sq('c6', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex2-11',
      'r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P3B/2P2P2/PP2P1PP/RN1QKBNR w KQkq - 1 6',
      'b',
      'd1a4',
      '6.Qa4',
      '**Mistake, a classic one.** The queen comes out with one minor piece developed and the king in the center. **Every hit on the queen is a free tempo for Black.**',
      {
        arrows: [l3Arrow('d1', 'a4', L3_BAD)],
        squares: [l3Sq('a4', L3_BAD_FILL, 'MISTAKE')],
      }
    ),
    l3OpStep(
      'ex2-12',
      'r1bqkb1r/pp3ppp/2n1pn2/2pp4/Q2P3B/2P2P2/PP2P1PP/RN2KBNR b KQkq - 2 6',
      'b',
      'c5d4',
      '6...cxd4',
      '**Good.** Black settles the center on its own terms **and opens the c-file** for a rook later.',
      {
        arrows: [l3Arrow('c5', 'd4', L3_GOOD)],
        squares: [l3Sq('d4', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex2-13',
      'r1bqkb1r/pp3ppp/2n1pn2/3p4/Q2p3B/2P2P2/PP2P1PP/RN2KBNR w KQkq - 0 7',
      'b',
      'c3d4',
      '7.cxd4',
      '**Forced.** The natural recapture. **d4 is loose now**, and White still has one piece out.',
      {
        arrows: [l3Arrow('c3', 'd4', L3_FAINT_ARROW)],
        squares: [l3Sq('d4', L3_GREY, 'FORCED')],
      }
    ),
    l3OpStep(
      'ex2-14',
      'r1bqkb1r/pp3ppp/2n1pn2/3p4/Q2P3B/5P2/PP2P1PP/RN2KBNR b KQkq - 0 7',
      'b',
      'd8b6',
      '7...Qb6',
      '**Excellent.** Develop with a threat, in its purest form: **the queen hits b2 and d4 at once.**',
      {
        arrows: [
          l3Arrow('d8', 'b6', L3_GOOD),
          l3Arrow('b6', 'b2', L3_FAINT_ARROW),
          l3Arrow('b6', 'd4', L3_FAINT_ARROW),
        ],
        squares: [l3Sq('b6', L3_OP_GOOD, 'DOUBLE ATTACK')],
      }
    ),
    l3OpStep(
      'ex2-15',
      'r1b1kb1r/pp3ppp/1qn1pn2/3p4/Q2P3B/5P2/PP2P1PP/RN2KBNR w KQkq - 1 8',
      'b',
      'a4c2',
      '8.Qc2',
      "**Mistake.** The queen's second move. It covers b2. **d4 is still loose**, and the g1 knight, the f1 bishop and the king haven't moved.",
      {
        arrows: [l3Arrow('a4', 'c2', L3_BAD)],
        squares: [l3Sq('c2', L3_BAD_FILL, 'MISTAKE')],
      }
    ),
    // Korisnik sam uzima pesaka na d4.
    {
      id: 'ex2-16',
      kind: 'puzzle',
      fen: 'r1b1kb1r/pp3ppp/1qn1pn2/3p4/3P3B/5P2/PPQ1P1PP/RN2KBNR b KQkq - 2 8',
      orientation: 'b',
      solution: ['c6d4'],
      keepBoardLit: true,
      prompt: 'Your move',
      introText:
        "**Your move.** White's queen just walked away from d4. **Take what's loose.** Stuck? Tap **Hint**.",
      moveGuides: {
        0: {
          hintText:
            '**d4 is loose.** Take it with a piece that also hits the queen.',
          highlight: { squares: [l3Sq('d4', L3_CHECK)] },
          missTexts: ['Not that. **d4 is loose.** Take it.'],
        },
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'b6d4',
            noPenalty: true,
            message:
              "Qxd4 wins the pawn too. **Nxd4 is stronger: the knight also hits White's queen.**",
          },
        ],
      },
      moveBackdrops: { 0: [l3Sq('d4', L3_CHECK, '+1 PAWN')] },
      doneText:
        '**Nxd4. Black cashes in.** A pawn up, **the knight hits the queen**, and nothing White has attacks d4.',
      hintText: 'Not that. **d4 is loose.** Take it.',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    l3OpStep(
      'ex2-17',
      'r1b1kb1r/pp3ppp/1q2pn2/3p4/3n3B/5P2/PPQ1P1PP/RN2KBNR w KQkq - 0 9',
      'b',
      'c2c1',
      '9.Qc1',
      "**Mistake.** The queen's third move, **almost back where it started.** Still no castling, one minor piece out, a pawn down.",
      {
        arrows: [l3Arrow('c2', 'c1', L3_BAD)],
        squares: [l3Sq('c1', L3_BAD_FILL, 'MISTAKE')],
      }
    ),
    l3OpStep(
      'ex2-18',
      'r1b1kb1r/pp3ppp/1q2pn2/3p4/3n3B/5P2/PP2P1PP/RNQ1KBNR b KQkq - 1 9',
      'b',
      'f8c5',
      '9...Bc5',
      '**Good.** The last bishop comes out **and backs up the knight on d4.** More pressure while White is still untangling.',
      {
        arrows: [
          l3Arrow('f8', 'c5', L3_GOOD),
          l3Arrow('c5', 'd4', L3_FAINT_ARROW),
        ],
        squares: [l3Sq('c5', L3_OP_GOOD, 'GOOD')],
      }
    ),
    l3OpStep(
      'ex2-19',
      'r1b1k2r/pp3ppp/1q2pn2/2bp4/3n3B/5P2/PP2P1PP/RNQ1KBNR w KQkq - 2 10',
      'b',
      'b1c3',
      '10.Nc3',
      'A second piece out, **on move 10.** No castling, a pawn down, and the knight on d4 still untouched.',
      {
        arrows: [l3Arrow('b1', 'c3', L3_NEUTRAL)],
        squares: [l3Sq('c3', L3_SOFT)],
      }
    ),
    l3OpStep(
      'ex2-20',
      'r1b1k2r/pp3ppp/1q2pn2/2bp4/3n3B/2N2P2/PP2P1PP/R1Q1KBNR b KQkq - 3 10',
      'b',
      'c8d7',
      '10...Bd7',
      '**Good.** Development done. **Black can castle on either side** whenever it wants. Not one wasted move.',
      {
        arrows: [l3Arrow('c8', 'd7', L3_GOOD)],
        squares: [l3Sq('d7', L3_OP_GOOD, 'GOOD')],
      }
    ),
    {
      ...l3RookWatch(
        'ex2-verdict',
        'r3k2r/pp1b1ppp/1q2pn2/2bp4/3n3B/2N2P2/PP2P1PP/R1Q1KBNR w KQkq - 4 11',
        'b',
        undefined,
        'Verdict',
        '**Same story, colors flipped.** Black played every move with a purpose: **hit the center** (c5), **develop with threats** (Qb6 on two pawns), **never move a piece twice for nothing.** White wasted a move on f3 and three on the queen (Qa4, Qc2, Qc1). **Result: a pawn down, king still in the center, and a black knight on d4 that nothing attacks.**',
        {
          squares: [
            l3Sq('d4', L3_OP_GOOD, '+1 PAWN'),
            l3Sq('c1', L3_BAD_FILL, '3 QUEEN MOVES'),
            l3Sq('e1', L3_BAD_FILL),
          ],
        },
        'Finish'
      ),
      // Poslednji korak: kviz sa jednim dugmetom, da se otvori zavrsni ekran.
      quizOptions: ['Finish'],
      quizCorrectIndex: 0,
      quizAnswerViaNextButton: true,
      quizBoardHighlightUpfront: true,
      quizExplanation: '',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 19 - Intermezzo ----------
const L3_IZ_INTRO =
  "There's always a move that looks obvious: a recapture, a trade, a hanging piece. **Before you play it, ask if there's a stronger move right now**, one your opponent has to answer first. That's the **intermezzo**, the in-between move. Check is the most common one. **Any big enough threat works.** Play that first. Collect the rest after.";
const L3_DAY_19_INTERMEZZO: Lesson = {
  id: 'l3-d19-intermezzo',
  level: 3,
  day: 19,
  title: 'Intermezzo',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "Before the obvious move, a recapture, a trade, a hanging piece, **ask if there's a forcing move first.** They have to answer it. **By the time they do, there's more on the board for you.**",
  flatProgressSegments: true,
  piece: {
    name: 'intermezzo',
    glyph: '♞',
    movement: 'static',
    bannerText: 'The in-between move',
  },
  intro: { title: 'Intermezzo', text: L3_IZ_INTRO },
  introSteps: [
    {
      text: "There's always an **obvious move**. A recapture. A trade. A hanging piece.",
      buttonText: 'Next',
      big: true,
    },
    {
      text: '**Before you play it, look for a stronger move.** One they have to answer first.',
      buttonText: 'Next',
      big: true,
    },
    {
      text: "That's the **intermezzo**. Usually a check. **Play it first. Collect the rest after.**",
      buttonText: 'Go!',
      big: true,
    },
  ],
  steps: [
    // ---------- Primer 1 - pokazni: Nxf3+ (bilo koji odgovor) Rxd8 ----------
    {
      id: 'p1-worked-check-first',
      kind: 'puzzle',
      fen: '3R1rk1/ppp2ppp/8/4n3/8/1B3R1P/PPP3P1/6K1 b - - 0 1',
      orientation: 'b',
      solution: ['e5f3', ANY_LEGAL_REPLY, 'f8d8'],
      moveGlyphs: { 0: '!' },
      prompt: 'Worked example',
      introText:
        'Watch this one first. **The rooks on d8 and f8 face each other.** Rxd8 is right there. **Before you take it, look for a check:** Nxf3+ takes a rook with check. Follow the arrow.',
      showSolutionArrowUpfront: true,
      boardBackdrop: [l3Prize('f3'), l3Mark('d8', 'LATER')],
      moveGuides: {
        0: {
          hintText: 'Follow the arrow: **Nxf3+.**',
          missTexts: [
            "Not yet. **The rook trade isn't going anywhere.** Check first: **Nxf3+.**",
          ],
          replyText:
            '**White has to answer the check.** Nothing else matters to them right now.',
        },
        2: {
          hintText: '**Now take the rook on d8.**',
          highlight: { squares: [l3Prize('d8')] },
          missTexts: ['**Rxd8.** The second rook is still there.'],
        },
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'f8d8',
            message:
              'That wins one rook. **Check first and you get both.** Follow the arrow: **Nxf3+.**',
          },
        ],
      },
      moveHighlights: {
        0: {
          arrows: [l3Arrow('e5', 'f3'), l3Arrow('f3', 'g1', L3_BAD)],
          squares: [l3Prize('f3'), l3Sq('g1', L3_CHECK, 'CHECK')],
        },
      },
      moveBackdrops: { 2: [l2PrizeWon('d8')] },
      moveExplanations: {
        0: '**Nxf3+!** A whole rook, **with check.**',
      },
      doneText:
        '**Rxd8.** Two rooks instead of one. **Rxd8 right away wins one rook. Check first got you both.** Your turn from here.',
      hintText:
        "Not yet. **The rook trade isn't going anywhere.** Check first: **Nxf3+.**",
      hintTextAlways: true,
    },
    // ---------- Primer 2 - Nxf3+ (bilo koji odgovor) Nxd7 ----------
    {
      id: 'p2-queen-can-wait',
      kind: 'puzzle',
      fen: 'r3r1k1/pppQ1ppp/5n2/4n3/2B5/2N2R1P/PPP3P1/R5K1 b - - 0 1',
      orientation: 'b',
      solution: ['e5f3', ANY_LEGAL_REPLY, 'f6d7'],
      moveGlyphs: { 0: '!' },
      prompt: 'The queen can wait',
      introText:
        "**Black to move.** White's queen on d7 is hanging. **Tempting. Don't grab it yet.** There's something better first.",
      moveGuides: {
        0: {
          hintText: '**A check hides here. The queen can wait.**',
          highlight: {
            squares: [l3Sq('e5', L3_CYAN), l3Sq('f3', L3_CHECK)],
          },
          missTexts: [
            '**Look for a check first.** It wins material on its own.',
          ],
          replyText:
            '**White has to answer the check.** No time to save the queen.',
        },
        2: {
          hintText: '**Now the queen.**',
          highlight: { squares: [l3Prize('d7')] },
          missTexts: ['**Take the queen now.**'],
        },
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'f6d7',
            message:
              'That wins the queen. **Check first: White never gets a move to save her**, and you take a rook on the way.',
          },
          {
            uci: 'e5d7',
            message:
              'That wins the queen. **Check first: White never gets a move to save her**, and you take a rook on the way.',
          },
        ],
      },
      moveBackdrops: { 2: [l2PrizeWon('d7')] },
      moveExplanations: {
        0: '**Nxf3+!** A free rook, **with check.**',
      },
      doneText:
        '**Nxd7.** A rook and a queen. **Grab the queen first and you only get the queen.**',
      hintText: '**Look for a check first.** It wins material on its own.',
    },
    // ---------- Primer 3 - Qg4 Qxf4 Qxf4 (Stockfish: Qg4 +2, dxe5 -3.3) ----------
    {
      id: 'p3-threaten-mate-first',
      kind: 'puzzle',
      fen: '5rk1/pppq1ppp/3p4/4Q3/2P1Pn2/1P6/P1B2PPP/3R1RK1 b - - 0 1',
      orientation: 'b',
      solution: ['d7g4', 'e5f4', 'g4f4'],
      moveGlyphs: { 0: '!' },
      prompt: 'Bigger than a capture',
      introText:
        "**Black to move.** dxe5 takes White's queen right now. **Make sure it's the best move.** Is there something that wins more?",
      moveGuides: {
        0: {
          hintText: '**Not a capture. A mate threat.** Look at g2.',
          highlight: {
            squares: [l3Sq('d7', L3_CYAN), l3Sq('g2', L3_CHECK, 'MATE?')],
          },
          missTexts: ['Not that. **Find a move that threatens mate.**'],
          replyText:
            "**Qxf4.** White's best try: grab the knight before **Qxg2#** lands.",
        },
        2: {
          hintText: "**White's queen just walked into your queen's path.**",
          missTexts: ['**Take the queen.**'],
        },
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'd6e5',
            glyph: '?',
            message:
              'Careful. **dxe5 opens the d-file onto your own queen**, and Rxd7 takes her right back. **Find a mate threat first.**',
          },
        ],
      },
      moveBackdrops: { 2: [l2PrizeWon('f4')] },
      moveExplanations: {
        0: '**Qg4!** Threatens **Qxg2#.**',
      },
      doneText:
        '**Qxf4.** A queen for a knight. **dxe5 looked like it won a queen. It only traded one.**',
      hintText: 'Not that. **Find a move that threatens mate.**',
    },
    // ---------- Primer 4 - Rxd6 Rxc3 Rd8+ Kg7 bxc3 (Stockfish +4.6) ----------
    {
      id: 'p4-defender-first',
      kind: 'puzzle',
      fen: '6k1/2p2p1p/3n4/r5p1/2r5/2R2B1P/1P3PP1/3R2K1 w - - 0 1',
      orientation: 'w',
      solution: ['d1d6', 'c4c3', 'd6d8', 'g8g7', 'b2c3'],
      moveGlyphs: { 0: '!', 2: '!' },
      prompt: 'Remove the defender',
      introText:
        "**White to move.** Your rook on c3 and Black's rook on c4 attack each other. **Something quietly defends Black's rook.** Deal with that first.",
      moveGuides: {
        0: {
          hintText: '**This knight is the only thing defending c4.**',
          highlight: {
            squares: [l3Sq('d6', L3_CHECK, 'DEFENDER'), l3Sq('c4', L3_SOFT)],
            arrows: [l3Arrow('d6', 'c4', L3_FAINT_ARROW)],
          },
          missTexts: ['**Attack the defender, not the rook.**'],
          replyText:
            "Rxc3. **Black takes your rook.** Don't recapture on autopilot.",
        },
        2: {
          hintText:
            '**Your rook on d6 hangs to the c7 pawn.** Get it out, with check.',
          highlight: { squares: [l3Sq('d6', L3_CHECK, 'HANGING')] },
          missTexts: ['**Save the d6 rook first, with check.**'],
          replyText: 'Kg7, forced.',
        },
        4: {
          hintText: '**Now take the rook back.**',
          highlight: { squares: [l3Prize('c3')] },
          missTexts: ['**Recapture on c3.**'],
        },
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'c3c4',
            message:
              "That's an even trade. **Nxc4 takes back and nothing's gained.** Hit the defender, not the rook.",
          },
        ],
        2: [
          {
            uci: 'b2c3',
            glyph: '?',
            message:
              '**Then cxd6 takes your other rook.** Another in-between move first: **save the d6 rook with check.**',
          },
        ],
      },
      moveBackdrops: { 4: [l2PrizeWon('c3')] },
      moveExplanations: {
        0: '**Rxd6!** The defender goes first.',
        2: '**Rd8+!** A second intermezzo. **The rook escapes with check.**',
      },
      doneText:
        '**bxc3.** A knight up. **Two in-between moves in one combination.** Trading on c4 right away wins nothing.',
      hintText: '**Attack the defender, not the rook.**',
    },
    // ---------- Primer 5 - Qf1+ Qf7 Qxf7+ Kxf7 Bxa5 (Stockfish +3) ----------
    {
      id: 'p5-your-queen-first',
      kind: 'puzzle',
      fen: '5k2/1p1q2p1/p2p2p1/n2Nb2p/8/1PB4P/P5P1/Q5K1 w - - 0 1',
      orientation: 'w',
      solution: ['a1f1', 'd7f7', 'f1f7', 'f8f7', 'c3a5'],
      moveGlyphs: { 0: '!' },
      prompt: 'Check your own pieces',
      introText:
        "**White to move.** Black's knight on a5 hangs to your bishop. **Before you take it, check what happens to your own queen.**",
      moveGuides: {
        0: {
          hintText:
            '**Your bishop on c3 is shielding your queen.** Move it and Bxa1 follows.',
          highlight: {
            squares: [
              l3Sq('a1', L3_CHECK, 'IN DANGER'),
              l3Sq('c3', L3_SOFT),
              l3Sq('e5', L3_BAD_FILL),
            ],
            arrows: [l3Arrow('e5', 'a1', L3_BAD)],
          },
          missTexts: ['**Get your queen off that diagonal, with check.**'],
          replyText: 'Qf7. **Black blocks and offers a trade.**',
        },
        2: {
          hintText: '**Trade queens.**',
          missTexts: ['**Take the queen on f7.**'],
          replyText: 'Kxf7.',
        },
        4: {
          hintText: '**Now the knight is free.**',
          highlight: { squares: [l3Prize('a5')] },
          missTexts: ['**Take the knight now.**'],
        },
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'c3a5',
            glyph: '?',
            message:
              'Careful. **Bxa5 opens the long diagonal and Bxa1 takes your queen.** Get the queen out first, with check.',
          },
        ],
      },
      moveBackdrops: { 4: [l2PrizeWon('a5')] },
      moveExplanations: {
        0: '**Qf1+!** The queen leaves the diagonal, **with check.**',
      },
      doneText:
        "**Bxa5.** Now it's free. **The knight hung all along. Your queen hung the moment you took it.** Check your own pieces before you cash in.",
      hintText: '**Get your queen off that diagonal, with check.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 20 - Epaulette Mate (pozicije od Dragutina, chess.js: svaki kraj je mat) ----------
const L3_EP_INTRO =
  "You know a king trapped by its own pawns. **Now meet one trapped by its own rooks.** A king on the back rank with a rook on each side is wearing **epaulettes**, and it can't step sideways onto either one.";
const l3EpBox = (
  king: string,
  own: [string, string],
  labels = ['OWN ROOK', 'OWN ROOK']
) => [l3Mark(king, 'KING'), l3Own(own[0], labels[0]), l3Own(own[1], labels[1])];
const L3_DAY_20_EPAULETTE_MATE: Lesson = {
  id: 'l3-d20-epaulette-mate',
  level: 3,
  day: 20,
  title: 'Epaulette Mate',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "Epaulette mate: **the king's own pieces sit on both sides of it on the back rank**, and they block its way out. **Check from the front, cover what's left, it's over.**",
  flatProgressSegments: true,
  piece: {
    name: 'epaulette mate',
    glyph: '♜',
    movement: 'static',
    bannerText: 'Epaulette Mate',
  },
  intro: { title: 'Epaulette mate', text: L3_EP_INTRO },
  introSteps: [
    { text: L3_EP_INTRO, title: 'Epaulette mate', buttonText: 'Start' },
  ],
  steps: [
    // ---------- Part 1 - jedan pokazni dijagram (FEN iz tiketa, crni na potezu) ----------
    l3PhilWatch(
      'w1-epaulettes',
      '5rkr/p3R3/b1p3R1/q7/1p1P4/8/PPP5/2K5 b - - 0 1',
      'w',
      [],
      'What it looks like',
      "**Look at the king's own rooks first.** f8 and h8 aren't protecting it. **They box it in, like epaulettes on its shoulders.** The rook on e7 covers f7, g7 and h7. So the check from g6 leaves nowhere to go. **That's an Epaulette mate.**",
      {
        arrows: [
          { from: 'g6', to: 'g8', color: L3_GOOD },
          { from: 'e7', to: 'h7', color: L3_NEUTRAL },
        ],
        squares: [
          ...l3EpBox('g8', ['f8', 'h8'], ['EPAULETTE', 'EPAULETTE']),
          l3Covered('f7'),
          l3Covered('g7', 'COVERED'),
          l3Covered('h7'),
        ],
      },
      true
    ),
    // ---------- Part 2 - pet mat-u-2 primera ----------
    {
      id: 'p1-mate-in-2',
      keepBoardLit: true,
      kind: 'puzzle',
      fen: '5rkr/p3R2p/b1p3p1/q7/1p1P4/8/PPP3Q1/2K3R1 w - - 0 1',
      orientation: 'w',
      solution: ['g2g6', 'h7g6', 'g1g6'],
      matingFinal: true,
      moveGlyphs: { 0: '!', 2: '#' },
      prompt: 'Mate in 2',
      introText:
        '**White to move. Mate in 2.** The king is already boxed in by its own rooks on f8 and h8. **Find the queen move that forces its hand.**',
      preStepIntro: {
        title: 'Now you find it',
        text: 'Five real Epaulette mates, all mate in 2. **Each one ends only when the mate lands.** Hints are there if you need them.',
        buttonText: "Let's go",
      },
      moveGuides: {
        0: {
          hintText:
            '**No sideways escape.** Look for a capture with check on the g-file.',
          highlight: { squares: l3EpBox('g8', ['f8', 'h8']) },
          missTexts: [
            'Not forcing enough. **Look for a queen capture with check on the g-file.**',
          ],
          replyText: 'hxg6, the only legal move.',
        },
        2: {
          hintText: '**Something else is lined up on the g-file.**',
          missTexts: ['**One more capture on g6 finishes it.**'],
        },
      },
      moveExplanations: {
        0: '**Qxg6+!** A queen sacrifice. **Black has exactly one legal reply.**',
      },
      doneText:
        "**Rxg6#.** Check up the g-file, and the king's own rooks seal both sides. **Classic Epaulette mate.**",
      hintText:
        'Not forcing enough. **Look for a queen capture with check on the g-file.**',
    },
    {
      id: 'p2-mate-in-2',
      keepBoardLit: true,
      kind: 'puzzle',
      fen: '1rkr3q/R7/2p5/3bp3/5pp1/1PQ3P1/4PP2/2R3K1 w - - 0 1',
      orientation: 'w',
      solution: ['c3c6', 'd5c6', 'c1c6'],
      matingFinal: true,
      moveGlyphs: { 0: '!', 2: '#' },
      prompt: 'Mate in 2',
      introText:
        '**White to move. Mate in 2.** The king on c8 has its own rooks on b8 and d8. **Find the queen move that forces the only recapture.**',
      moveGuides: {
        0: {
          hintText:
            '**Same shape, other side of the board.** A queen capture with check on the c-file.',
          highlight: { squares: l3EpBox('c8', ['b8', 'd8']) },
          missTexts: [
            "Not quite. **A queen capture with check on the king's file.**",
          ],
          replyText: 'Bxc6, the only legal move.',
        },
        2: {
          hintText: '**The rook on c1 reaches the same square.**',
          missTexts: ['**Recapture on c6 with the rook.**'],
        },
      },
      moveExplanations: {
        0: '**Qxc6+!** Only the bishop can take back.',
      },
      doneText:
        '**Rxc6#.** Up the c-file, and the rooks on b8 and d8 seal both sides. **Same pattern, mirrored.**',
      hintText: "Not quite. **A queen capture with check on the king's file.**",
    },
    // Crni bira Re6 ili Rxd5; svaki mat se prihvata (Bxe6#/Qxe6# ili Qxg6#/Qe6#).
    {
      id: 'p3-mate-in-2',
      keepBoardLit: true,
      kind: 'puzzle',
      fen: 'R4qkr/7n/Q2r2p1/3p3N/7P/1p3B2/2p2PP1/6K1 w - - 0 1',
      orientation: 'w',
      solution: ['f3d5', ANY_LEGAL_REPLY, 'd5e6'],
      altMoves: { 2: ['a6e6'] },
      matingFinal: true,
      moveGlyphs: { 0: '!', 2: '#' },
      prompt: 'Mate in 2',
      introText:
        '**White to move. Mate in 2.** This time the king is boxed in by **its own queen on f8 and rook on h8.** Find the bishop check, then finish it however Black answers.',
      moveGuides: {
        0: {
          hintText: '**Check with the bishop.** It takes a pawn on the way.',
          highlight: {
            squares: l3EpBox('g8', ['f8', 'h8'], ['OWN QUEEN', 'OWN ROOK']),
          },
          missTexts: [
            '**Look for a bishop check.** It takes a pawn on the way.',
          ],
          replyText: '**Black has two answers. Both lose.**',
        },
        2: {
          hintText:
            '**Mate in one.** Blocked with the rook? Take it. Lost the bishop? **The queen on a6 finishes.**',
          missTexts: [
            '**Mate in one.** Look at your bishop and the queen on a6.',
          ],
        },
      },
      moveExplanations: {
        0: "**Bxd5+!** Check, and the king can't move.",
      },
      doneText:
        "**Mate.** The king's own queen and rook boxed it in. **Any two of its own pieces make the epaulettes.**",
      hintText: '**Look for a bishop check.** It takes a pawn on the way.',
    },
    {
      id: 'p4-mate-in-2',
      keepBoardLit: true,
      kind: 'puzzle',
      fen: '1k4r1/ppp4p/8/2b1n3/P7/1PN2qP1/2PQ1P1P/2B2RKR b - - 0 1',
      orientation: 'b',
      solution: ['g8g3', 'h2g3', 'f3g3'],
      matingFinal: true,
      moveGlyphs: { 0: '!', 2: '#' },
      prompt: 'Mate in 2',
      introText:
        "**Black to move. Mate in 2.** You're on the other side now. **White's king on g1 has its own rooks on f1 and h1.**",
      moveGuides: {
        0: {
          hintText: '**A rook capture with check on the g-file.**',
          highlight: { squares: l3EpBox('g1', ['f1', 'h1']) },
          missTexts: ['Look for a **rook capture with check on the g-file.**'],
          replyText: "hxg3. **f2 can't take: your bishop on c5 pins it.**",
        },
        2: {
          hintText: '**Your queen reaches the same square.**',
          missTexts: ['**Recapture on g3 with the queen.**'],
        },
      },
      moveExplanations: {
        0: '**Rxg3+!** Only the h-pawn can take back.',
      },
      doneText:
        "**Qxg3#.** Up the g-file, and the king's own rooks on f1 and h1 seal both exits. **Same shape, other side of the board.**",
      hintText: 'Look for a **rook capture with check on the g-file.**',
    },
    {
      id: 'p5-mate-in-2',
      keepBoardLit: true,
      kind: 'puzzle',
      fen: '3rq1k1/3r1pp1/7p/p1p2Q2/P4nPb/4B2P/1PP2P2/R2NKR2 b Q - 0 1',
      orientation: 'b',
      // Na d1 moze samo top sa d7 (d8 je iza njega).
      solution: ['d7d1', 'a1d1', 'e8e3'],
      matingFinal: true,
      moveGlyphs: { 0: '!', 2: '#' },
      prompt: 'Mate in 2',
      introText:
        "**Black to move. Mate in 2.** White's king on e1 has a rook on f1 and a knight on d1. **Find the check that puts a second rook next to the king.**",
      moveGuides: {
        0: {
          hintText: '**A rook capture with check, right next to the king.**',
          highlight: {
            squares: [
              l3Mark('e1', 'KING'),
              l3Own('f1', 'OWN ROOK'),
              l3Sq('d1', L3_CHECK),
            ],
          },
          missTexts: [
            'Look for a **rook capture with check next to the king.**',
          ],
          replyText:
            'Rxd1, the only legal move. **Now the king has a rook on each side.**',
        },
        2: {
          hintText: '**Your queen has been watching e3 from the start.**',
          missTexts: ['**Look down the e-file at e3.**'],
        },
      },
      moveExplanations: {
        0: '**Rxd1+!** White has to take back with the rook.',
      },
      doneText:
        "**Qxe3#.** Up the e-file, rooks on d1 and f1, and **f2 can't take: your bishop on h4 pins it.** The hardest one, same idea underneath.",
      hintText: 'Look for a **rook capture with check next to the king.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 21 - Wrong Bishop, Right Bishop (pozicije od Dragutina) ----------
const L3_WB_FORTRESS = '7k/8/5KB1/7P/8/8/8/8 b - - 0 1';
const L3_WB_WIN = '8/k7/5K2/8/8/P2B4/8/8 w - - 0 1';
const L3_WB_INTRO =
  '**King, bishop and pawn against a lone king** in both positions coming up. Draw or win depends on one thing: **does the bishop control the square the pawn promotes on.**';
const L3_DAY_21_WRONG_BISHOP: Lesson = {
  id: 'l3-d21-wrong-bishop',
  level: 3,
  day: 21,
  title: 'Wrong Bishop, Right Bishop',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "Same king, bishop and pawn, opposite result. **Does the bishop's color match the queening square?** Wrong bishop: the defender builds a fortress in the corner. **Right bishop: there's no fortress at all.**",
  flatProgressSegments: true,
  piece: {
    name: 'wrong bishop',
    glyph: '♝',
    movement: 'static',
    bannerText: 'Wrong Bishop, Right Bishop',
  },
  intro: { title: 'Wrong bishop, right bishop', text: L3_WB_INTRO },
  introSteps: [
    {
      text: L3_WB_INTRO,
      title: 'Wrong bishop, right bishop',
      buttonText: 'Start',
    },
  ],
  steps: [
    // ---------- Part 1 - kviz, pa odbrana remija 10 poteza ----------
    {
      id: 'p1-quiz-fortress',
      kind: 'quiz',
      fen: L3_WB_FORTRESS,
      orientation: 'b',
      solution: ['quiz'],
      prompt: 'How are you doing?',
      introText:
        "**You're Black.** Down a bishop and a pawn, no pieces at all. **How are you doing here?**",
      quizOptions: [
        "You're losing. White's a bishop and a pawn up.",
        "It's a draw, whatever White tries.",
        "You're winning somehow.",
      ],
      quizCorrectIndex: 1,
      quizBoardHighlight: {
        squares: [
          l3Sq('h8', L3_GOOD_FILL, 'DARK SQUARE'),
          l3Sq('g6', L3_SOFT, 'LIGHT BISHOP'),
        ],
      },
      quizExplanation:
        '**Dead draw.** The bishop on g6 runs on light squares. The pawn promotes on **h8, a dark square.** The bishop can never check you there or take it away, so **your king sits in the corner forever.**',
      quizExplanationWrong:
        "**It's a draw.** The pawn promotes on **h8, a dark square**, and White's bishop only covers light ones. It can never drive your king out of that corner. **Wrong-colored bishop, no win.**",
      doneText: '',
      hintText: '',
    },
    {
      id: 'p1-hold-the-draw',
      kind: 'freePlay',
      fen: L3_WB_FORTRESS,
      orientation: 'b',
      solution: [],
      prompt: 'Hold the draw',
      introText:
        '**Now prove it.** Hold the draw for **10 moves** against the engine. **Keep your king in the corner.**',
      strongOpponent: true,
      hideFreePlayControls: true,
      liveHint: true,
      hintTechnique: 'engine',
      freePlayGoal: 'survive',
      freePlaySurviveMoves: 10,
      // Pravilo umesto engine-a: lite Stockfish ovu tvrdjavu ocenjuje oko +1.
      freePlayKeepZone: {
        squares: ['g8', 'h8', 'g7', 'h7'],
        wrongText:
          'That walks out of the corner. **Once the king leaves, the fortress is gone.** Stay on g8, h8, g7 or h7.',
      },
      motivationMessages: [
        '**Still a fortress.** Nothing White does changes it while you stay put.',
        "**Corner held.** The bishop can't touch h8.",
        "**Keep shuffling.** That's all a fortress needs.",
      ],
      doneText:
        "**Draw held.** A bishop and a pawn up, and White still can't win. **That's the wrong bishop.**",
      hintText: '',
    },
    // ---------- Part 2 - kviz, dva zadata poteza, pa realizacija ----------
    {
      id: 'p2-quiz-right-bishop',
      kind: 'quiz',
      fen: L3_WB_WIN,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'And this one?',
      preStepIntro: {
        title: 'Part 2: The right bishop',
        text: 'Same shape, other side. **This time you have the bishop and the pawn.** Win it.',
        buttonText: "Let's go",
      },
      introText:
        '**New position, same shape.** King, bishop and pawn against a lone king. **Look at the bishop. How are you doing as White?**',
      quizOptions: [
        'Losing.',
        'Drawn, same as the last one.',
        'Winning, completely.',
      ],
      quizCorrectIndex: 2,
      quizBoardHighlight: {
        squares: [
          l3Sq('a8', L3_GOOD_FILL, 'LIGHT SQUARE'),
          l3Sq('d3', L3_SOFT, 'LIGHT BISHOP'),
        ],
      },
      quizExplanation:
        '**Winning.** The pawn promotes on **a8, a light square**, and the bishop on d3 is light-squared too. **It controls the corner**, so Black has no fortress to hide in.',
      quizExplanationWrong:
        "**This one's a win.** The pawn promotes on **a8, a light square**, same color as your bishop. **Right bishop: the corner is yours.** That's the only difference from Part 1.",
      doneText: '',
      hintText: '',
    },
    {
      ...l3RookWatch(
        'p2-a4',
        L3_WB_WIN,
        'w',
        ['a3a4', 'a7b6'],
        'a4!',
        "**a4!** First job: put the pawn where the bishop can protect it, **before your king is anywhere near.** Kb6: Black's king heads for the pawn.",
        {
          arrows: [l3Arrow('a3', 'a4'), l3Arrow('d3', 'b5', L3_FAINT_ARROW)],
          squares: [l3Sq('a4', L3_BRIDGE)],
        }
      ),
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    {
      ...l3RookWatch(
        'p2-bb5',
        '8/8/1k3K2/8/P7/3B4/8/8 w - - 1 2',
        'w',
        ['d3b5', 'b6c5'],
        'Bb5',
        "**Bb5.** The bishop guards the pawn, and the pawn guards the bishop. **Black's king can't take either one.** Kc5.",
        {
          arrows: [l3Arrow('d3', 'b5'), l3Arrow('b5', 'a4', L3_NEUTRAL)],
          squares: [l3Sq('b5', L3_BRIDGE), l3Sq('a4', L3_SOFT)],
        }
      ),
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    {
      id: 'p2-convert',
      kind: 'freePlay',
      fen: '8/8/5K2/1Bk5/P7/8/8/8 w - - 3 3',
      orientation: 'w',
      solution: [],
      prompt: 'Bring it home',
      introText:
        '**Your turn.** Walk your king over to the queenside, then push the pawn home with king and bishop behind it. **Promote, or mate the king if it blocks the corner.**',
      strongOpponent: true,
      hideFreePlayControls: true,
      liveHint: true,
      hintTechnique: 'engine',
      freePlayGoal: 'promote',
      freePlayKeepWinning: {
        wrongText:
          "Careful. **That lets Black's king back into the game.** Keep the pawn protected and walk your king over.",
        minCp: 300,
      },
      motivationMessages: [
        '**Every step closer helps.** Keep the king walking.',
        '**Still winning cleanly.** Same plan.',
        '**King and bishop escort, the pawn walks.** That is the method.',
      ],
      freePlayFailText:
        "That threw the win away. **Let's reset and try again.**",
      doneText:
        '**Done.** Right bishop, no fortress. **The corner was yours the whole time.**',
      hintText: '',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 22 - Mate in Three (pozicije od Dragutina, chess.js: sve grane provereno) ----------
const L3_DAY_22_MATE_IN_THREE: Lesson = {
  id: 'l3-d22-mate-in-three',
  level: 3,
  day: 22,
  title: 'Mate in Three',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "Mate in 3 is mate in 2, one layer deeper. **Find the forcing move, check every reply, keep going until it's mate.** The defender's best try only changes the path.",
  flatProgressSegments: true,
  piece: {
    name: 'mate in three',
    glyph: '♛',
    movement: 'static',
    bannerText: 'Three moves deep',
  },
  intro: {
    title: 'Mate in Three',
    text: 'Mate in 2 was two moves deep. **Now go one further.**',
  },
  introSteps: [
    {
      text: "Find the forcing move. **Check every reply.** Don't stop until it's mate.",
      buttonText: 'Go!',
      big: true,
    },
  ],
  steps: [
    // ---------- Primer 1 - pokazni, sve forsirano ----------
    {
      id: 'p1-worked',
      kind: 'puzzle',
      fen: 'kr6/p1Q1q3/3R1p2/1P6/8/4r1B1/1K6/8 w - - 0 1',
      orientation: 'w',
      solution: ['c7b8', 'a8b8', 'd6d8', 'b8b7', 'd8b8'],
      matingFinal: true,
      keepBoardLit: true,
      showSolutionArrowUpfront: true,
      moveGlyphs: { 0: '!', 4: '#' },
      prompt: 'Worked example',
      introText:
        'Watch this one first. **Every move is a check, and Black never gets a choice.** Follow the arrows.',
      boardBackdrop: [l3Mark('a8', 'KING'), l3Prize('b8')],
      moveBackdrops: { 0: [], 2: [l3Sq('b8', L3_CHECK, 'NEXT')] },
      moveGuides: {
        0: {
          hintText: 'Follow the arrow: **Qxb8+.**',
          missTexts: ['Not forcing. **Follow the arrow: Qxb8+.**'],
          replyText: 'Kxb8, the only legal move.',
        },
        2: {
          hintText: 'Follow the arrow: **Rd8+.**',
          missTexts: ['**Rd8+.** Check from the back rank.'],
          replyText: 'Kb7, the only square left.',
        },
        4: {
          hintText: 'Follow the arrow: **Rb8#.**',
          missTexts: ['**Rb8#.** The rook is already on the back rank.'],
        },
      },
      moveExplanations: {
        0: '**Qxb8+!** A queen sacrifice. **Black has one legal reply.**',
        2: '**Rd8+.** Check again, and again only one square.',
      },
      doneText:
        '**Rb8#.** Your bishop on g3 guards the rook, the b5 pawn takes a6 and c6. **Three forcing moves, zero choices for Black.** Your turn from here.',
      hintText: 'Not forcing. **Follow the arrow: Qxb8+.**',
      hintTextAlways: true,
    },
    // ---------- Primer 2 - crni, sve forsirano ----------
    {
      id: 'p2-knight-sac',
      kind: 'puzzle',
      fen: '8/1p2Qpk1/p1p5/P2p4/1P1P1Pnp/2P3Pq/7P/6BK b - - 0 1',
      orientation: 'b',
      solution: ['g4f2', 'g1f2', 'h3f1', 'f2g1', 'f1f3'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!', 4: '#' },
      prompt: 'Mate in 3',
      introText: '**Black to move. Mate in 3.** It starts with a sacrifice.',
      moveGuides: {
        0: {
          hintText: '**A knight check that forces the bishop to take.**',
          highlight: { squares: [l3Sq('g4', L3_CYAN), l3Sq('g1', L3_CHECK)] },
          missTexts: ['Not forcing. **A knight check comes first.**'],
          replyText: 'Bxf2, the only legal move.',
        },
        2: {
          hintText:
            '**Check the king with your queen.** Only the bishop can block.',
          missTexts: ['**Queen check, now.**'],
          replyText: 'Bg1, the only block.',
        },
        4: {
          hintText: '**One more queen move, on the long diagonal.**',
          missTexts: ['**Finish it on the long diagonal.**'],
        },
      },
      moveExplanations: {
        0: '**Nf2+!** A knight sacrifice. **The bishop has to take.**',
        2: '**Qf1+.** Check, and the bishop goes back to block.',
      },
      doneText:
        "**Qf3#.** The king's own bishop and pawn box it in, and your queen covers g2. **The sacrifice pulled the bishop away and back.**",
      hintText: 'Not forcing. **A knight check comes first.**',
    },
    // ---------- Primer 3 - grana: Kh8 (mat u 2) ili Rxg6 (mat u 3) ----------
    {
      id: 'p3-two-replies',
      kind: 'puzzle',
      fen: '1q4r1/p5pk/1p2r2p/3pNp1P/P2P4/1P4Q1/2P5/K5R1 w - - 0 1',
      orientation: 'w',
      // Crni uvek uzima damu (Rxg6), pa je resenje uvek mat u 3.
      solution: ['g3g6', 'e6g6', 'h5g6', 'h7h8', 'e5f7'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!', 4: '#' },
      prompt: 'Mate in 3',
      introText: '**White to move. Mate in 3.** It starts with a queen offer.',
      moveGuides: {
        0: {
          hintText: '**A queen check next to the king.** It also hits g8.',
          highlight: { squares: [l3Sq('g3', L3_CYAN), l3Sq('e5', L3_CYAN)] },
          missTexts: ['Not forcing. **Check with the queen first.**'],
          replyText: 'Rxg6. **Black takes the queen.**',
        },
        2: {
          hintText: '**Take back on g6, with check.**',
          missTexts: ['**Recapture on g6 with the pawn.**'],
          replyText: 'Kh8, the only square.',
        },
        4: {
          hintText: '**Your knight on e5 is one jump from mate.**',
          missTexts: ['**The knight jump from e5.**'],
        },
      },
      moveExplanations: {
        0: '**Qg6+!** A queen offer, with check.',
        2: '**hxg6+.** The pawn takes back with check.',
      },
      doneText:
        "**Nf7#.** The king's own rook on g8 and pawn on g7 box it in, and the g6 pawn covers h7. **The queen was a gift that paid off.**",
      hintText: 'Not forcing. **Check with the queen first.**',
    },
    // ---------- Primer 4 - grana: Kxg8 ili Rxg8, razliciti nastavci ----------
    {
      id: 'p4-rook-sac',
      kind: 'puzzle',
      fen: 'r6k/1p2BpRp/8/2p5/8/7P/qPP5/2KR4 w - - 0 1',
      orientation: 'w',
      solution: ['g7g8', ANY_LEGAL_REPLY, 'd1g1', 'g8h8', 'e7f6'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'Mate in 3',
      introText:
        '**White to move. Mate in 3.** Two different defenses, **two different finishes.**',
      moveGuides: {
        0: {
          hintText: '**A rook check right next to the king.**',
          highlight: { squares: [l3Sq('g7', L3_CYAN), l3Mark('h8', 'KING')] },
          missTexts: ['Not forcing. **A rook check next to the king.**'],
          replyText: '**Black has two answers.** Both lose.',
        },
      },
      moveExplanations: { 0: '**Rg8+!** A rook sacrifice, with check.' },
      altLines: [
        {
          afterReply: 'h8g8',
          solution: ['g7g8', ANY_LEGAL_REPLY, 'd1g1', 'g8h8', 'e7f6'],
          moveGuides: {
            2: {
              hintText: '**Your other rook swings to the g-file, with check.**',
              missTexts: ['**Check with the rook on d1.**'],
              replyText: 'Kh8, the only square.',
            },
            4: {
              hintText: '**The bishop has the long diagonal.**',
              missTexts: ['**Bishop check on the long diagonal.**'],
            },
          },
          doneText:
            "**Bf6#.** The rook on g1 covers g8 and g7, and h7 is the king's own pawn.",
        },
        {
          afterReply: 'a8g8',
          solution: ['g7g8', ANY_LEGAL_REPLY, 'e7f6', 'g8g7', 'd1d8'],
          moveGuides: {
            2: {
              hintText: '**Bishop check. Only the rook can block.**',
              missTexts: ['**Check with the bishop.**'],
              replyText: 'Rg7, the only block.',
            },
            4: {
              hintText: '**The back rank is empty now.**',
              missTexts: ['**Your d1 rook to the back rank.**'],
            },
          },
          doneText:
            '**Rd8#.** The rook on g7 blocks its own king, h7 is a pawn. **Back rank, no way out.**',
        },
      ],
      doneText: '**Mate.**',
      hintText: 'Not forcing. **A rook check next to the king.**',
    },
    // ---------- Primer 5 - tri grane: Rxd8 (mat u 3), Bc8/Nc8 (mat u 2) ----------
    {
      id: 'p5-quiet-knight',
      kind: 'puzzle',
      fen: 'kN1Rr3/pbQ2p2/1n2p2p/4P1p1/qP6/7P/6PK/8 w - - 0 1',
      orientation: 'w',
      solution: ['b8a6', ANY_LEGAL_REPLY, 'c7b8', 'd8b8', 'a6c7'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'Mate in 3',
      introText:
        "**White to move. Mate in 3.** The hardest one. **It starts with a move that doesn't capture anything.**",
      moveGuides: {
        0: {
          hintText: '**A quiet knight check.** Watch what it takes away.',
          highlight: { squares: [l3Sq('b8', L3_CYAN), l3Mark('a8', 'KING')] },
          missTexts: ['Not that. **Your knight on b8 has a check.**'],
          replyText: '**Black has three answers.** All of them lose.',
        },
      },
      moveExplanations: { 0: '**Na6+!** A quiet knight check.' },
      altLines: [
        {
          afterReply: 'e8d8',
          solution: ['b8a6', ANY_LEGAL_REPLY, 'c7b8', 'd8b8', 'a6c7'],
          moveGuides: {
            2: {
              hintText: '**Queen check. Only one piece can take it.**',
              missTexts: ['**Queen check on b8.**'],
              replyText: 'Rxb8, forced.',
            },
            4: {
              hintText: '**The knight finishes it.**',
              missTexts: ['**A knight jump from a6.**'],
            },
          },
          doneText:
            "**Nc7#.** The king's own rook, pawn and bishop box it in. **The longest line, and it still ends in mate.**",
        },
        {
          afterReply: 'b7c8',
          solution: ['b8a6', ANY_LEGAL_REPLY, 'c7b8'],
          moveGuides: {
            2: {
              hintText: "**Your queen has a check the bishop can't stop.**",
              missTexts: ['**Queen to b8.**'],
            },
          },
          doneText:
            '**Qb8#.** The knight on a6 guards the queen. **The bishop blocked the wrong square.**',
        },
        {
          afterReply: 'b6c8',
          solution: ['b8a6', ANY_LEGAL_REPLY, 'c7b8'],
          moveGuides: {
            2: {
              hintText: "**Your queen has a check the knight can't stop.**",
              missTexts: ['**Queen to b8.**'],
            },
          },
          doneText:
            '**Qb8#.** Same finish. **The knight blocked the wrong square too.**',
        },
      ],
      doneText: '**Mate.**',
      hintText: 'Not that. **Your knight on b8 has a check.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 23 - Minority Attack (pozicije i linije od Dragutina) ----------
const L3_MA_BROWN = 'rgba(200, 160, 125, 0.95)';
const L3_MA_P1 = [
  'r1bqrnk1/pp3ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 6 12',
  'r1bqrnk1/pp3ppp/2pb1n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 12',
  'r1bqr1k1/pp3ppp/2pb1nn1/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 1 13',
  'r1bqr1k1/pp3ppp/2pb1nn1/1P1p2B1/3P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 13',
  '1rbqr1k1/pp3ppp/2pb1nn1/1P1p2B1/3P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 1 14',
  '1rbqr1k1/p4ppp/2pb1nn1/3p2B1/3P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 0 15',
];
// c6 slab, otvorena c-linija, c5 uporiste (nijedan crni pesak ga ne napada).
const l3MaPlan = (): NonNullable<LessonStep['quizBoardHighlight']> => ({
  squares: [
    ...['c1', 'c2', 'c3', 'c4', 'c7', 'c8'].map((sq) => l3Sq(sq, L3_SOFT)),
    l3Sq('c5', L3_MA_BROWN, 'OUTPOST'),
    l3Sq('c6', L3_CHECK, 'WEAK'),
  ],
});
const L3_DAY_23_MINORITY_ATTACK: Lesson = {
  id: 'l3-d23-minority-attack',
  level: 3,
  day: 23,
  title: 'Minority Attack',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'A minority attack trades fewer pawns for more on purpose. **Not to win material: to leave a pawn no other pawn can ever defend.** Then the plan is simple. Never stop attacking it.',
  flatProgressSegments: true,
  piece: {
    name: 'minority attack',
    glyph: '♙',
    movement: 'static',
    bannerText: '2 against 3',
  },
  intro: {
    title: 'Minority Attack',
    text: "Fewer pawns attacking more pawns. That's called a **minority attack**.",
  },
  introSteps: [
    {
      text: "Fewer pawns attacking more pawns. That's called a **minority attack**.",
      buttonText: 'Next',
      big: true,
      // Samo pesaci: 2 bela protiv 3 crna.
      diagramFen: '8/pp6/2p5/8/8/8/PP6/8 w - - 0 1',
      diagramMarks: {
        squares: [
          { square: 'a2', color: L3_CHECK },
          { square: 'b2', color: L3_CHECK, label: 'MINORITY (2)' },
          { square: 'a7', color: L3_CYAN },
          { square: 'b7', color: L3_CYAN, label: 'MAJORITY (3)' },
          { square: 'c6', color: L3_CYAN },
        ],
      },
    },
    {
      text: "It's one of the most reliable plans in chess. **Watch 2 pawns go after 3.**",
      buttonText: 'Go!',
      big: true,
    },
  ],
  steps: [
    // ---------- Part 1 - pokazna linija ----------
    l3PhilWatch(
      'w1-scene',
      L3_MA_P1[0],
      'w',
      [],
      'Fewer pawns',
      "**White has 2 pawns on the queenside, Black has 3.** Fewer pawns attacking more: that's the **minority attack.** Sounds like a disadvantage. It isn't.",
      {
        squares: [
          l3Sq('a2', L3_CHECK),
          l3Sq('b2', L3_CHECK, 'MINORITY (2)'),
          l3Sq('a7', L3_CYAN),
          l3Sq('b7', L3_CYAN, 'MAJORITY (3)'),
          l3Sq('c6', L3_CYAN),
        ],
      },
      true
    ),
    l3PhilWatch(
      'w2-b4',
      L3_MA_P1[0],
      'w',
      'b2b4',
      'b4!',
      '**b4!** First step. The pawn heads for b5, **where it hits c6.**',
      { arrows: [l3Arrow('b4', 'b5', L3_FAINT_ARROW)] }
    ),
    l3PhilWatch(
      'w3-ng6',
      L3_MA_P1[1],
      'w',
      'f8g6',
      'Ng6',
      "**Ng6.** Black regroups. **It doesn't stop what's coming.**",
      { squares: [] }
    ),
    l3PhilWatch(
      'w4-b5',
      L3_MA_P1[2],
      'w',
      'b4b5',
      'b5!',
      '**b5!** The strike. c6 is attacked, and **every way Black handles it leaves a weak pawn behind.**',
      { squares: [l3Sq('c6', L3_CHECK, 'TARGET')] }
    ),
    l3PhilWatch(
      'w5-rb8',
      L3_MA_P1[3],
      'w',
      'a8b8',
      'Rb8',
      "**Rb8.** Black lines up on the b-file. **It doesn't change the outcome.**",
      { squares: [l3Sq('c6', L3_CHECK, 'TARGET')] }
    ),
    l3PhilWatch(
      'w6-trade',
      L3_MA_P1[4],
      'w',
      ['b5c6', 'b7c6'],
      'bxc6 bxc6',
      "**bxc6, bxc6.** The trade happens. **The b-pawn that guarded c6 is gone**, and d5 can't defend backward. c6 is weak for good.",
      { squares: [l3Sq('c6', L3_CHECK, 'WEAK')] }
    ),
    l3PhilWatch(
      'w7-plan',
      L3_MA_P1[5],
      'w',
      [],
      'The plan',
      "**Now there's one plan: attack c6.** A rook on the open c-file. A knight on **c5**, where no black pawn can ever kick it. Pile up until c6 falls, or until defending it breaks something else. **Create the weakness first, then never let go.**",
      l3MaPlan()
    ),
    // ---------- Part 2 - korisnik igra sve bele poteze (zadati) ----------
    {
      id: 'p2-play-it',
      kind: 'puzzle',
      fen: 'r2qrnk1/pp3pbp/2p1bnp1/3p2B1/3P4/3BPN1P/PPQ1NPP1/1R3RK1 w - - 6 12',
      orientation: 'w',
      solution: [
        'b2b4',
        'a7a6',
        'a2a4',
        'f8d7',
        'b4b5',
        'a6b5',
        'a4b5',
        'd8c8',
        'b5c6',
        'b7c6',
      ],
      showSolutionArrowUpfront: true,
      suggestSolutionMoves: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!', 2: '!', 4: '!', 8: '!' },
      prompt: 'Now you play it',
      preStepIntro: {
        title: 'Now you play it',
        text: 'Same structure, new board. **You play every White move.** Follow the arrows.',
        buttonText: "Let's go",
      },
      introText:
        '**White to move.** Same plan as the demo. **Start the minority attack.**',
      boardBackdrop: [
        l3Sq('a2', L3_CHECK),
        l3Sq('b2', L3_CHECK, 'MINORITY (2)'),
      ],
      moveBackdrops: {
        0: [],
        4: [l3Sq('c6', L3_CHECK, 'TARGET')],
        8: [],
      },
      moveGuides: {
        0: {
          hintText: 'Follow the arrow: **b4.**',
          missTexts: ['Follow the arrow: **b4.**'],
          replyText: 'a6. Black tries to keep the structure solid.',
        },
        2: {
          hintText: 'Follow the arrow: **a4.**',
          missTexts: ['Follow the arrow: **a4.**'],
          replyText:
            "Nd7. Black regroups. **It doesn't change what's coming.**",
        },
        4: {
          hintText: 'Follow the arrow: **b5.**',
          missTexts: ['Follow the arrow: **b5.**'],
          replyText: 'axb5. Black releases the tension.',
        },
        6: {
          hintText: 'Follow the arrow: **axb5.**',
          missTexts: ['Follow the arrow: **axb5.**'],
          replyText:
            'Qc8. The queen regroups. **The queenside problem is still there.**',
        },
        8: {
          hintText: 'Follow the arrow: **bxc6.**',
          missTexts: ['Follow the arrow: **bxc6.**'],
          replyHighlight: l3MaPlan(),
        },
      },
      moveExplanations: {
        0: '**b4!** Same idea you just watched.',
        2: "**a4!** Support the push. **The b-pawn doesn't go alone.**",
        4: '**b5!** The minority strike.',
        6: "**axb5.** Material is even. **Watch Black's structure.**",
        8: '**bxc6!** The trade that creates the weakness.',
      },
      doneText: '**bxc6.** Black takes back.',
      hintText: 'Follow the arrow.',
      hintTextAlways: true,
    },
    // Kviz: kako se zove slab pesak na c6.
    {
      id: 'p2-name-it',
      kind: 'quiz',
      fen: 'r1q1r1k1/3n1pbp/2p1bnp1/3p2B1/3P4/3BPN1P/2Q1NPP1/1R3RK1 w - - 0 17',
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'We learned this',
      introText: '**We learned this.** What do you call the pawn on c6?',
      quizOptions: ['Isolated pawn', 'Backward pawn', 'Doubled pawns'],
      quizCorrectIndex: 1,
      quizBoardHighlightUpfront: true,
      quizBoardHighlight: { squares: [l3Sq('c6', L3_CHECK)] },
      quizExplanation:
        "Right. **A backward pawn.** The b-pawn is gone and d5 can't come back to defend it.",
      quizExplanationWrong:
        "It's a **backward pawn.** It still has a neighbor on d5, but that pawn is ahead of it and **can never come back to defend c6.**",
      doneText: '',
      hintText: '',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    // Rfc1: top na otvorenu c-liniju, pravo na slabog pesaka.
    {
      id: 'p2-rook-to-c1',
      kind: 'puzzle',
      fen: 'r1q1r1k1/3n1pbp/2p1bnp1/3p2B1/3P4/3BPN1P/2Q1NPP1/1R3RK1 w - - 0 17',
      orientation: 'w',
      solution: ['f1c1'],
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'Activate the rook',
      introText:
        "**The weakness is on c6 now.** Time to activate a rook. **What's the right move?**",
      boardBackdrop: [l3Sq('c6', L3_CHECK, 'WEAK')],
      moveBackdrops: {
        0: [
          l3Sq('c1', L3_MA_BROWN, 'ROOK'),
          ...['c3', 'c4', 'c5'].map((sq) => l3Sq(sq, L3_SOFT)),
          l3Sq('c6', L3_CHECK, 'WEAK'),
        ],
      },
      otherTypeMoves: {
        0: [
          {
            uci: 'b1c1',
            noPenalty: true,
            message:
              'Rbc1 works too. **Use the f1 rook** and keep the b1 rook on the open b-file.',
          },
        ],
      },
      moveGuides: {
        0: {
          hintText: '**Which file has the weak pawn on it?** Put a rook there.',
          missTexts: ['**Look at the c-file.** Bring a rook to it.'],
        },
      },
      doneText:
        '**Rfc1!** The rook lines up on the c-file, **straight at the weak pawn on c6.**',
      hintText: '**Look at the c-file.** Bring a rook to it.',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    // Zavrsni pogled na slabog pesaka pre zavrsnog prozora.
    {
      ...l3RookWatch(
        'p2-the-result',
        'r1q1r1k1/3n1pbp/2p1bnp1/3p2B1/3P4/3BPN1P/2Q1NPP1/1RR3K1 b - - 1 17',
        'w',
        undefined,
        'The result',
        '**Look what you did.** Same structure as the demo: **c6 can never be defended by a pawn again.** Now the plan is simple: attack it until it falls.',
        l3MaPlan()
      ),
      excludeFromProgress: true,
      progressAttachToPrevious: true,
      quizOptions: ['Finish'],
      quizCorrectIndex: 0,
      quizAnswerViaNextButton: true,
      quizBoardHighlightUpfront: true,
      quizExplanation: '',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 24 - Game vs Zakinho (Pawny 9.0 iz tiketa, poslednja partija) ----------
const L3_ZAKINHO_LINES = [
  'Last game before graduation. Make it count.',
  'Ben and Lara warned you about me, right?',
  "Slow cooking. I'm in no hurry.",
  'Every piece has a job. Some of yours look unemployed.',
  'Good move. I saw it too.',
  'One loose pawn is all I need.',
  "You're still here. Respect.",
  "I've tasted that plan before.",
  "Patience. That's the whole recipe.",
  'Show me what this course taught you.',
];
const L3_DAY_24_ZAKINHO: Lesson = {
  id: 'l3-d24-game-vs-zakinho',
  level: 3,
  day: 24,
  title: 'Game vs Zakinho',
  endScreenTitle: 'Game over vs. Zakinho ({rating})',
  piece: {
    name: 'zakinho',
    glyph: '♟',
    movement: 'mascot',
    bannerText: 'Zakinho ({rating})',
    subBannerText: 'Rated 1450–1650',
  },
  intro: {
    title: 'Meet Zakinho',
    text: "**The last game before graduation.** Zakinho is patient, solid and stronger than anyone you've played here. Today's rating: **{rating}**. Full game, no hints.",
  },
  introSteps: [
    {
      text: "**The last game before graduation.** Zakinho is patient, solid and stronger than anyone you've played here. Today's rating: **{rating}**. Full game, no hints.",
      buttonText: 'Ready',
    },
  ],
  pawnyAvatar: '/opponents/zakinho.webp',
  pawnyGuardQueen: true,
  opponentName: 'Zakinho',
  opponentTagline: 'Final boss',
  pawnyAvatarFramed: true,
  // Stalan rejting kao Ben/Lara (sredina 1450-1650), jitter 40, klamp 1400-1700.
  pawnyRating: {
    fixed: 1550,
    min: 1450,
    max: 1650,
    jitter: 40,
    clampMin: 1400,
    clampMax: 1700,
    randomAtMin: 0,
    randomAtMax: 0,
  },
  steps: [
    {
      id: 'vs-zakinho',
      kind: 'freePlay',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      orientation: 'w',
      solution: [],
      prompt: 'Game vs Zakinho',
      introText: "Make your first move **whenever you're ready**.",
      hintText: '',
      doneText:
        'Last game of the course, done. **Everything you learned, one board.**',
      freePlayMessages: L3_ZAKINHO_LINES,
    },
  ],
  endScreenButtons: L2_PAWNY_END_BUTTONS,
};

// ---------- Course 3 Day 25 - Pawn Structures Part 2: The Backward Pawn (pozicije od Dragutina) ----------
const L3_BP_E1 =
  'r1q1r1k1/3n1pbp/2p1bnp1/3p2B1/3P4/3BPN1P/2Q1NPP1/1R3RK1 w - - 0 1';
const L3_BP_E2 =
  'r2q1rk1/pp1bbpp1/3p1n1p/4p3/P1P1P3/1PN2N1P/2Q2PP1/R1BR2K1 w - - 0 1';
const L3_BP_E3 =
  '3r1rk1/p3qpp1/2p1bn1p/2pp4/3P4/3BP1N1/P2Q1PPP/1RR3K1 w - - 0 2';
const L3_BP_E4 =
  '3r1rk1/ppq1bpp1/2npbn1p/4p3/2N1P3/1NPB1P2/PP2Q1PP/R1B2R1K b - - 1 1';
const L3_BP_E5 =
  'r2q1rk1/2p1bppp/p3b3/1p1pP3/3n4/1BP1RN2/PP3PPP/2RQ2K1 w - - 0 2';
const L3_BP_E5B =
  'r2q1rk1/2p1bpp1/p3b2p/1p1pP3/3P4/1B2RN2/PP3PPP/2RQ2K1 w - - 0 3';
const l3Bp = (sq: string, label = 'BACKWARD PAWN') => l3Sq(sq, L3_CHECK, label);
const l3BpFile = (file: string, skip: string[]) =>
  [1, 2, 3, 4, 5, 6, 7, 8]
    .map((r) => `${file}${r}`)
    .filter((sq) => !skip.includes(sq))
    .map((sq) => l3Sq(sq, L3_SOFT));
// Zadatak "klikni na zaostalog pesaka": obican klik, greska ne zavrsava korak.
const l3BpFind = (
  id: string,
  fen: string,
  orientation: 'w' | 'b',
  square: string,
  introText: string,
  missText: string,
  doneText: string,
  label = 'BACKWARD PAWN'
): LessonStep => ({
  id,
  kind: 'markSquares',
  fen,
  orientation,
  solution: [square],
  markRetryOnWrong: true,
  keepBoardLit: true,
  prompt: 'Find it',
  introText,
  firstMissText: missText,
  extraHintText: `It's **${square}**.`,
  quizBoardHighlight: { squares: [l3Bp(square, label)] },
  doneText,
  hintText: missText,
  excludeFromProgress: true,
  progressAttachToPrevious: true,
});
const L3_BP_INTRO =
  'The backward pawn is the weakest pawn in any structure. **It fell behind its neighbors, and no pawn can ever defend it again.** You created one in the last lesson. Your pieces now have two jobs:';
const L3_DAY_25_BACKWARD_PAWN: Lesson = {
  id: 'l3-d25-backward-pawn',
  level: 3,
  day: 25,
  title: 'The Backward Pawn',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "A backward pawn can only be defended by pieces, and pieces get traded or outnumbered. **Attack it, or sit on the square in front of it.** And if it's yours, get rid of it before it's permanent.",
  flatProgressSegments: true,
  piece: {
    name: 'backward pawn',
    glyph: '♙',
    movement: 'static',
    bannerText: 'The weakest pawn',
  },
  intro: { title: 'The Backward Pawn', text: L3_BP_INTRO },
  introSteps: [
    {
      text: 'The backward pawn **fell behind its neighbors.** No pawn can ever come back to defend it.',
      buttonText: 'Next',
      big: true,
    },
    {
      text: 'Your pieces get two jobs: **sit on the square in front of it**, or **attack the pawn itself.**',
      buttonText: 'Next',
      big: true,
    },
    {
      text: 'Got one yourself? **Get rid of it before it sticks.**',
      buttonText: 'Go!',
      big: true,
    },
  ],
  steps: [
    // ---------- Primer 1 - podsetnik, pa top na c-liniju ----------
    l3PhilWatch(
      'e1-remember',
      L3_BP_E1,
      'w',
      [],
      'Remember me?',
      "**This is where the minority attack left off.** The pawn on c6 can never be defended by another pawn again. **That's a backward pawn.** Now put it to work.",
      { squares: [l3Bp('c6')] },
      true
    ),
    {
      id: 'e1-rook-to-c1',
      kind: 'puzzle',
      fen: L3_BP_E1,
      orientation: 'w',
      solution: ['f1c1'],
      altMoves: { 0: ['b1c1'] },
      keepBoardLit: true,
      prompt: 'Aim at it',
      introText: '**Point your pieces at the weakness.** Find the move.',
      boardBackdrop: [l3Bp('c6')],
      moveBackdrops: { 0: [...l3BpFile('c', ['c6']), l3Bp('c6')] },
      moveGuides: {
        0: {
          hintText: '**Which file has the weak pawn on it?** Put a rook there.',
          missTexts: [
            '**Look at the c-file.** Which piece belongs there, aimed at the weak pawn?',
          ],
        },
      },
      moveExplanations: {},
      doneText:
        '**Rc1.** The rook joins the c-file and c6 is under pressure. **Job one against a backward pawn: attack it directly.** Either rook works.',
      hintText:
        '**Look at the c-file.** Which piece belongs there, aimed at the weak pawn?',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    // ---------- Primer 2 - nadji ga, pa Ba3 ----------
    {
      ...l3BpFind(
        'e2-find',
        L3_BP_E2,
        'w',
        'd6',
        "**Tap Black's backward pawn.** The one no other pawn can ever defend.",
        'Not that one. **Which black pawn has no pawn beside it that could come back to defend it?**',
        "**d6.** There's no c-pawn, and the e-pawn already went past it to e5. **Backward pawn.**"
      ),
      excludeFromProgress: false,
      progressAttachToPrevious: false,
    },
    {
      id: 'e2-ba3',
      kind: 'puzzle',
      fen: L3_BP_E2,
      orientation: 'w',
      solution: ['c1a3'],
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'Hit it',
      introText:
        "**Only pieces can guard d6 now.** Black's bishop on e7 does the job. **Find the move that hits d6.**",
      boardBackdrop: [l3Bp('d6'), l3Sq('e7', L3_SOFT, 'DEFENDER')],
      moveBackdrops: {
        0: [
          l3Sq('b4', L3_SOFT),
          l3Sq('c5', L3_SOFT),
          l3Bp('d6'),
          l3Sq('e7', L3_SOFT, 'DEFENDER'),
        ],
      },
      moveGuides: {
        0: {
          hintText:
            '**Your dark-squared bishop on c1.** Which diagonal runs through d6 and e7?',
          missTexts: [
            '**Think diagonals.** Which piece can line up on d6 and the bishop behind it?',
          ],
        },
      },
      doneText:
        '**Ba3!** Now d6 is attacked, and **only the bishop on e7 holds it.** Trade that bishop off and the pawn falls.',
      hintText:
        '**Think diagonals.** Which piece can line up on d6 and the bishop behind it?',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    // ---------- Primer 3 - napravi ga: Rxc5 Qc7 ----------
    {
      id: 'e3-create',
      kind: 'puzzle',
      fen: L3_BP_E3,
      orientation: 'w',
      // Tacno je samo Rxc5 (Stockfish: crni Qc7); dxc5 je greska.
      solution: ['c1c5', 'e7c7'],
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'Create one',
      introText: '**Capture on c5, and leave Black with a backward pawn.**',
      boardBackdrop: [
        l3Sq('c5', L3_SOFT),
        l3Sq('c6', L3_SOFT),
        l3Sq('d5', L3_SOFT),
      ],
      moveBackdrops: { 0: [l3Bp('c6', 'BACKWARD')] },
      otherTypeMoves: {
        0: [
          {
            uci: 'd4c5',
            glyph: '?',
            message:
              "dxc5? **That lets Black off the hook.** Black doesn't have to take back, and your d4 pawn is gone. **Take with the rook.**",
          },
        ],
      },
      moveGuides: {
        0: {
          hintText: '**Capture on c5 with the rook.**',
          highlight: { squares: [l3Sq('c1', L3_CYAN), l3Sq('c5', L3_CHECK)] },
          missTexts: ['**Capture on c5.** Which piece should take?'],
        },
      },
      doneText:
        "**Rxc5!** A pawn up. Black answers Qc7, since Qxc5 dxc5 would cost the queen. **And c6 is backward:** no b-pawn, and the d5 pawn can't come back to defend it.",
      hintText: '**Capture on c5.** Which piece should take?',
    },
    // ---------- Primer 4 - tvoj zaostali pesak: nadji ga, pa d5 ----------
    {
      ...l3BpFind(
        'e4-find',
        L3_BP_E4,
        'b',
        'd6',
        "**Now you're Black.** Tap your own pawn that's about to become a problem.",
        '**Look at your own pawns.** Which one has no pawn beside it that could ever defend it?',
        "**d6.** No c-pawn, your knight is on c6, and e5 already went past it. **Unless you act now, it's weak for good.**",
        'YOUR BACKWARD PAWN'
      ),
      excludeFromProgress: false,
      progressAttachToPrevious: false,
    },
    {
      id: 'e4-d5',
      kind: 'puzzle',
      fen: L3_BP_E4,
      orientation: 'b',
      solution: ['d6d5'],
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'Fix it',
      introText:
        "**You move first.** A backward pawn you still control doesn't have to stay backward. **Get rid of the weakness.**",
      boardBackdrop: [l3Bp('d6', 'YOUR BACKWARD PAWN')],
      moveBackdrops: { 0: [] },
      moveGuides: {
        0: {
          hintText:
            '**The pawn on d6 can still move.** Can it just go forward?',
          missTexts: ['**The pawn itself can still move.** Push it.'],
        },
      },
      doneText:
        "**d5!** It isn't backward anymore. **It traded its weakness for activity**, while it still had the chance. One more move and White could have clamped down on d6.",
      hintText: '**The pawn itself can still move.** Push it.',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    // ---------- Primer 5 - cxd4, nadji c7, pa Rec3 ----------
    {
      id: 'e5-take',
      kind: 'puzzle',
      fen: L3_BP_E5,
      orientation: 'w',
      solution: ['c3d4', 'h7h6'],
      keepBoardLit: true,
      prompt: 'Capture',
      introText:
        "**Black's knight sits deep in your position on d4.** Take it.",
      moveGuides: {
        0: {
          hintText: '**A pawn can take on d4.**',
          missTexts: ['**Something of Black’s sits on d4. What can take it?**'],
          replyText:
            "h6. A waiting move. **It doesn't change what just happened on the queenside.**",
        },
      },
      doneText: '**cxd4.** And the c-file just opened for your rook.',
      hintText: '**Something of Black’s sits on d4. What can take it?**',
    },
    {
      ...l3BpFind(
        'e5-find',
        L3_BP_E5B,
        'w',
        'c7',
        "**Which of Black's pawns is backward now?** Tap it.",
        '**Check the b-file and the d-file.** Which black pawn has both neighbors ahead of it?',
        '**c7.** The b-pawn is already on b5 and the d-pawn on d5, both ahead of it. **No pawn can ever defend c7.**'
      ),
      quizBoardHighlight: { squares: [...l3BpFile('c', ['c7']), l3Bp('c7')] },
    },
    {
      id: 'e5-double',
      kind: 'puzzle',
      fen: L3_BP_E5B,
      orientation: 'w',
      solution: ['e3c3'],
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'Double up',
      introText:
        '**You already have a rook on the open c-file.** Now double up.',
      boardBackdrop: [...l3BpFile('c', ['c1', 'c7']), l3Bp('c7')],
      otherTypeMoves: {
        0: [
          {
            uci: 'c1c3',
            message:
              "That's the rook already on the file. **Bring the e3 rook over and double up.**",
          },
        ],
      },
      moveGuides: {
        0: {
          hintText: '**Your e3 rook can reach the c-file too.**',
          missTexts: [
            '**A second rook on the c-file.** Which rook gets there, and where?',
          ],
        },
      },
      doneText:
        '**Rec3!** Two rooks on the open file, both aimed at c7. **Job two: pile on until it falls.**',
      hintText:
        '**A second rook on the c-file.** Which rook gets there, and where?',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 26 - Interference (pozicije iz partija, od Dragutina) ----------
// Primer 3 (Bird-Blackburne) izostavljen: u datoj poziciji crni lovac sa d6 uzima damu na a3.
const L3_IF_E1 = '2B4k/4bQ1p/6p1/3rq3/p6P/8/5PP1/5RK1 w - - 0 1';
const L3_IF_E1B = '7k/4bQ1p/4B1p1/3rq3/p6P/8/5PP1/5RK1 b - - 1 1';
const L3_IF_E4 = 'r4bkr/pppq2pp/2n1R3/6N1/2pp2P1/5Q2/PPP2P1P/R1B3K1 w - - 0 17';
// Plen u nasoj braon boji.
const l3IfPrize = (square: string, label = 'PRIZE') =>
  l3Sq(square, 'rgba(200, 160, 125, 0.95)', label);
const L3_DAY_26_INTERFERENCE: Lesson = {
  id: 'l3-d26-interference',
  level: 3,
  day: 26,
  title: 'Interference',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'A defender only works while its line is open. **Drop anything onto that line, even a piece you expect to lose, and the defense is gone.** Sometimes it wins material. Sometimes the game.',
  flatProgressSegments: true,
  piece: {
    name: 'interference',
    glyph: '♝',
    movement: 'static',
    bannerText: 'Block the line',
  },
  intro: {
    title: 'Interference',
    text: 'A defender only works while **its line stays open**.',
  },
  introSteps: [
    {
      text: 'A defender only works while **its line stays open**. A file, a rank, a diagonal.',
      buttonText: 'Next',
      big: true,
    },
    {
      text: "**Drop any piece onto that line**, even one you'll lose, and the defense is gone.",
      buttonText: 'Go!',
      big: true,
    },
  ],
  steps: [
    // ---------- Primer 1 - Jakovenko-Nepomniachtchi 2011, pokazni ----------
    l3PhilWatch(
      'e1-setup',
      L3_IF_E1,
      'w',
      [],
      'Jakovenko vs Nepomniachtchi, 2011',
      "**White's queen eyes g8.** It only needs support there to mate. And look at Black's bishop on e7: **only the queen on e5 defends it, along the e-file.**",
      {
        arrows: [{ from: 'e5', to: 'e7', color: L3_FAINT_ARROW }],
        squares: [
          l3Sq('f7', L3_CYAN),
          l3Sq('c8', L3_CYAN),
          l3Sq('g8', L3_CHECK, 'MATE SQUARE'),
          l3IfPrize('e7'),
        ],
      },
      true
    ),
    l3PhilWatch(
      'e1-be6',
      L3_IF_E1,
      'w',
      'c8e6',
      'Be6!!',
      '**Be6!!** Two jobs at once. **It supports Qg8#**, and it lands on the e-file, **cutting the queen off from the bishop on e7.**',
      {
        arrows: [{ from: 'e6', to: 'g8', color: L3_GOOD }],
        squares: [l3Sq('e6', L3_CHECK, 'BLOCKS THE E-FILE'), l3IfPrize('e7')],
      }
    ),
    l3PhilWatch(
      'e1-runs',
      L3_IF_E1B,
      'w',
      [],
      'If the bishop runs',
      'Move the e7 bishop to any square, **and Qg8# lands anyway.** Black needs something that stops the mate itself.',
      {
        squares: [l3Sq('g8', L3_CHECK, 'MATE'), l3IfPrize('e7')],
      }
    ),
    l3PhilWatch(
      'e1-qxe6',
      L3_IF_E1B,
      'w',
      ['e5e6', 'f7e6'],
      'Qxe6 Qxe6',
      "**Qxe6, Qxe6.** Taking the bishop doesn't help: White's queen was watching e6 too, and **the bishop on e7 still hangs.** Black's best try, Qg7, loses as well.",
      { squares: [l3Sq('e6', L3_CYAN)] }
    ),
    // ---------- Primer 2 - Fink-Alekhine 1932, zadatak ----------
    {
      id: 'e2-bb5',
      kind: 'puzzle',
      fen: '1r2r1k1/p1pbqppp/Q2b1n2/3p4/P2P4/2P5/P2BPPPR/R1B1KN1R b - - 1 14',
      orientation: 'b',
      solution: ['d7b5', 'a6b5', 'b8b5', 'a4b5', 'e7e2'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!!', 4: '#' },
      prompt: 'Fink vs Alekhine, 1932',
      preStepIntro: {
        title: 'Now you find it',
        text: 'Real games. **Find the move that blocks the line.** Hints are there if you need them.',
        buttonText: "Let's go",
      },
      introText:
        "**Black to move.** White's queen on a6 defends something far away. **Cut that line.**",
      moveGuides: {
        0: {
          hintText:
            '**The queen on a6 guards e2 along one diagonal.** Put a piece in the middle of it.',
          highlight: {
            squares: [
              l3Sq('a6', L3_CYAN),
              l3Sq('b5', L3_SOFT),
              l3Sq('c4', L3_SOFT),
              l3Sq('d3', L3_SOFT),
              l3IfPrize('e2'),
            ],
          },
          missTexts: [
            '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?',
          ],
          replyText: 'Qxb5. White takes the bishop.',
        },
        2: {
          hintText: '**Take back on b5 with the rook.**',
          missTexts: ['**Recapture on b5.**'],
          replyText: 'axb5. White takes back too.',
        },
        4: {
          hintText: '**e2 has no defender now.**',
          missTexts: ['**Your queen sees e2.**'],
        },
      },
      moveBackdrops: { 0: [l3IfPrize('e2')] },
      moveExplanations: {
        0: "**Bb5!!** Right onto the a6-e2 diagonal. **The queen can't see e2 anymore.**",
        2: '**Rxb5.** One piece for another so far.',
      },
      doneText:
        "**Qxe2#.** And Qa5 instead of Qxb5 gets mated the same way. **White's only way out was giving up the queen**, so White resigned.",
      hintText:
        '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?',
    },
    // ---------- Primer 3 - Maroczy-Vidmar 1922, zadatak (Hint tek na klik) ----------
    {
      id: 'e4-re7',
      kind: 'puzzle',
      fen: L3_IF_E4,
      orientation: 'w',
      solution: ['e6e7', 'd7e7', 'f3d5', 'e7f7', 'd5f7'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!!', 4: '#' },
      prompt: 'Maroczy vs Vidmar, 1922',
      introText:
        '**White to move.** Three black pieces guard e7. **Find the move that blocks their defense of f7.**',
      moveGuides: {
        0: {
          hintText:
            '**Put a rook on e7 anyway.** Whatever takes it blocks the defense of f7.',
          highlight: {
            squares: [
              l3Sq('e7', L3_CHECK, 'TRIPLE DEFENDED'),
              l3IfPrize('f7', 'MATE SQUARE'),
            ],
          },
          missTexts: [
            '**Look at e7.** Three pieces guard it. What happens if one of them has to take there?',
          ],
          replyText:
            'Qxe7. **The queen takes, and now she blocks her own defense of f7.**',
        },
        2: {
          hintText: '**Queen check on the diagonal to the king.**',
          missTexts: ['**Check the king with your queen.**'],
          replyText: 'Qf7, the only block.',
        },
        4: {
          hintText: '**Take on f7.**',
          missTexts: ['**One more capture finishes it.**'],
        },
      },
      moveExplanations: {
        0: '**Re7!!** Right into three defenders.',
        2: '**Qd5+.** Check, and the queen has to come back to block.',
      },
      doneText:
        "**Qxf7#.** Whatever takes on e7 blocks Black's own defense: **Bxe7 or Nxe7 allow Qf7# at once.** Only Ne5 avoided mate, and Rxd7 still won the queen.",
      hintText:
        '**Look at e7.** Three pieces guard it. What happens if one of them has to take there?',
    },
    // ---------- Primer 4 - Nc6+, zadatak (najtezi) ----------
    {
      id: 'e5-nc6',
      kind: 'puzzle',
      fen: '1k5r/1pr2p2/p2Qp2p/NPq1P3/2P5/5Pp1/PKR5/8 w - - 0 1',
      orientation: 'w',
      solution: ['a5c6', 'b7c6', 'd6c5'],
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'The hardest one',
      introText:
        "**White to move.** Black's queen on c5 looks safe: **the rook on c7 guards it down the c-file.** Fix that.",
      moveGuides: {
        0: {
          hintText:
            '**A check that lands on the c-file.** Between the rook and the queen.',
          highlight: {
            squares: [
              l3Sq('c7', L3_CYAN),
              l3Sq('c6', L3_SOFT),
              l3IfPrize('c5'),
            ],
          },
          missTexts: [
            '**The queen is guarded only along the c-file.** What can land on c6, with check?',
          ],
          replyText:
            "bxc6. **Black's own pawn now blocks the rook's view of c5.**",
          replyHighlight: {
            squares: [
              l3Sq('c6', L3_CHECK, 'BLOCKS THE C-FILE'),
              l3IfPrize('c5'),
            ],
          },
        },
        2: {
          hintText: '**The queen on c5 has no defender now.**',
          missTexts: ['**Take the queen.**'],
        },
      },
      moveExplanations: {
        0: '**Nc6+!** Check, and the knight sits right on the c-file.',
      },
      doneText:
        "**Qxc5.** A knight for a queen. **Black's own recapture blocked its own defense.** A king move instead loses the queen the same way.",
      hintText:
        '**The queen is guarded only along the c-file.** What can land on c6, with check?',
    },
    // ---------- Primer 5 - Bb8! (beli), Stockfish +4 ----------
    {
      id: 'e6-bb8',
      kind: 'puzzle',
      fen: 'r2q2k1/pQ2bppp/4p3/3r4/5B2/6P1/P3PP1P/1R3RK1 w - - 0 1',
      orientation: 'w',
      solution: ['f4b8', 'a8b8', 'b7b8'],
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'Two more',
      preStepIntro: {
        title: 'Two more',
        text: '**Two more positions.** Same idea: find the square that cuts the line.',
        buttonText: "Let's go",
      },
      introText:
        "**White to move.** Black's rook on a8 guards the queen on d8 along the back rank. **Cut that line.**",
      moveGuides: {
        0: {
          hintText:
            '**Drop a piece between a8 and d8.** Your bishop can get there.',
          highlight: {
            squares: [
              l3Sq('a8', L3_CYAN),
              l3Sq('b8', L3_SOFT),
              l3Sq('c8', L3_SOFT),
              l3IfPrize('d8'),
            ],
          },
          missTexts: [
            '**Look at the back rank.** What guards the queen on d8, and how can you block it?',
          ],
          replyText: 'Rxb8. The rook takes the bishop.',
        },
        2: {
          hintText: '**Take back on b8 with the queen.**',
          missTexts: ['**Recapture on b8.**'],
        },
      },
      moveExplanations: {
        0: '**Bb8!** Right between the rook and the queen.',
      },
      moveBackdrops: { 2: [l3IfPrize('d8')] },
      doneText:
        '**Qxb8.** A bishop for a rook, and **your queen now hits d8.** Black loses more material.',
      hintText:
        '**Look at the back rank.** What guards the queen on d8, and how can you block it?',
    },
    // ---------- Primer 6 - Nf3+! (crni), Stockfish +6 ----------
    {
      id: 'e7-nf3',
      kind: 'puzzle',
      fen: '5rk1/1p4pp/3p4/p1P1n2Q/q2B4/2P4P/P2p2P1/3R2K1 b - - 0 1',
      orientation: 'b',
      solution: ['e5f3', 'h5f3', 'f8f3'],
      keepBoardLit: true,
      moveGlyphs: { 0: '!' },
      prompt: 'The last one',
      introText:
        "**Black to move.** White's queen on h5 guards the rook on d1 along one diagonal. **Cut it, with check.**",
      moveGuides: {
        0: {
          hintText: '**A knight check that lands on the h5-d1 diagonal.**',
          highlight: {
            squares: [
              l3Sq('h5', L3_CYAN),
              l3Sq('g4', L3_SOFT),
              l3Sq('f3', L3_SOFT),
              l3Sq('e2', L3_SOFT),
              l3IfPrize('d1'),
            ],
          },
          missTexts: [
            '**Look at the h5-d1 diagonal.** What can you drop on it, with check?',
          ],
          replyText:
            'Qxf3. White takes with the queen. **gxf3 runs into Qxd1+.**',
        },
        2: {
          hintText: '**Take the queen.**',
          missTexts: ['**Your rook sees f3.**'],
        },
      },
      moveExplanations: {
        0: '**Nf3+!** Check, and the knight sits right on the diagonal.',
      },
      moveBackdrops: { 2: [l3IfPrize('f3')] },
      doneText:
        '**Rxf3.** A knight for a queen. And if White had taken with the pawn, **Qxd1+ and the d-pawn queens.**',
      hintText:
        '**Look at the h5-d1 diagonal.** What can you drop on it, with check?',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 27 - Greco's Mate (pozicije od Dragutina, chess.js: svaki kraj je mat) ----------
const L3_GR_DIAG = ['c4', 'd5', 'e6', 'f7', 'g8'];
const L3_DAY_27_GRECO_MATE: Lesson = {
  id: 'l3-d27-greco-mate',
  level: 3,
  day: 27,
  title: "Greco's Mate",
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "Greco's mate: **a king behind its own pawns is only as safe as the squares they leave open.** Own the diagonal, open the file, and the king's own pawns do the rest.",
  flatProgressSegments: true,
  piece: {
    name: 'greco mate',
    glyph: '♜',
    movement: 'static',
    bannerText: 'The pawn shelter trap',
  },
  intro: {
    title: "Greco's Mate",
    text: 'Castled kings feel safe behind their pawns. **Until the pawns become the trap.**',
  },
  introSteps: [
    {
      text: 'The bishop already owns the diagonal to g8. **The rook swings to the open h-file: Rh3+.**',
      title: "Greco's Mate",
      buttonText: 'Next',
      diagramFen: '2rq1b1k/1p1n2p1/p2p2p1/3B1p2/8/P3R3/1P3PP1/1N4K1 w - - 2 3',
      diagramMove: 'e3h3',
      diagramMarks: {
        squares: [{ square: 'g8', color: 'rgba(17, 198, 209, 0.45)' }],
      },
    },
    {
      text: "**Qh4** is the only block. **Rxh4#.** The king's own g7 pawn leaves it nowhere to go.",
      title: "Greco's Mate",
      buttonText: 'Start',
      diagramFen: '2r2b1k/1p1n2p1/p2p2p1/3B1p2/7q/P6R/1P3PP1/1N4K1 w - - 4 4',
      diagramMove: 'h3h4',
      diagramMarks: {
        squares: [
          { square: 'g8', color: 'rgba(17, 198, 209, 0.45)' },
          { square: 'h8', color: 'rgba(242, 53, 141, 0.55)', label: 'MATE' },
        ],
      },
    },
  ],
  steps: [
    // ---------- Primer 1 - pokazni, mat u 1 ----------
    l3PhilWatch(
      'w1-rxh5',
      '1r3b1k/p5p1/1p6/2n3Pp/2B5/P7/1P6/1K5R w - - 0 3',
      'w',
      'h1h5',
      'The pattern',
      "**The bishop covers g8. The h-file is open.** One move ends it: **Rxh5#.** g8 is covered, g7 is the king's own pawn, and the rook covers h7.",
      {
        squares: [
          ...L3_GR_DIAG.map((sq) =>
            l3Sq(sq, L3_SOFT, sq === 'g8' ? 'COVERED' : undefined)
          ),
          l3Sq('g7', L3_GREY, 'OWN PAWN'),
        ],
      },
      true
    ),
    // ---------- Primer 2 - Qh7+ Kxh7 Bxf7# ----------
    {
      id: 'p1-qh7',
      kind: 'puzzle',
      fen: '1r3rk1/5pp1/1q1p4/p1p4B/P4P2/3Q4/1PP5/1K5R w - - 0 1',
      orientation: 'w',
      solution: ['d3h7', 'g8h7', 'h5f7'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!', 2: '#' },
      prompt: 'Mate in 2',
      preStepIntro: {
        title: 'Now you find it',
        text: '**Each one ends only when the mate lands.** Hints are there if you need them.',
        buttonText: "Let's go",
      },
      introText:
        "**White to move. Mate in 2.** The king's own pawns are the trap. **Drag the king out first.**",
      moveGuides: {
        0: {
          hintText:
            '**A queen check right next to the king.** The king has to take.',
          highlight: { squares: [l3Sq('h5', L3_CYAN), l3Sq('h7', L3_CHECK)] },
          missTexts: ['Not forcing. **Find a queen check next to the king.**'],
          replyText: 'Kxh7, the only legal move.',
        },
        2: {
          hintText:
            '**Move the bishop off h5 and the rook on h1 gives check.** Where does the bishop go?',
          highlight: {
            squares: ['h2', 'h3', 'h4'].map((sq) => l3Sq(sq, L3_SOFT)),
          },
          missTexts: ['**Move the bishop. Open the h-file for the rook.**'],
        },
      },
      moveExplanations: {
        0: '**Qh7+!** A queen sacrifice. **The king has to take.**',
      },
      doneText:
        '**Bxf7#.** The bishop steps off the h-file, **the rook on h1 gives check**, and the bishop on f7 covers g6 and g8.',
      hintText: 'Not forcing. **Find a queen check next to the king.**',
    },
    // ---------- Primer 3 - crni: Qxg3 fxg3 Be3+ K Rh6# ----------
    {
      id: 'p2-qxg3',
      kind: 'puzzle',
      fen: '5rk1/p4p1p/1p1r2qb/1Pp5/P7/1QP3R1/5PP1/R4BK1 b - - 0 1',
      orientation: 'b',
      solution: ['g6g3', 'f2g3', 'h6e3', ANY_LEGAL_REPLY, 'd6h6'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!', 2: '!', 4: '#' },
      prompt: 'Mate in 3',
      introText:
        '**Black to move.** Your queen does more given away than kept. **Take on g3.**',
      moveGuides: {
        0: {
          hintText: "**Take the rook on g3.** It's defended. Take it anyway.",
          highlight: { squares: [l3Sq('g3', L3_CHECK), l3Sq('f2', L3_SOFT)] },
          missTexts: ['**Look at what your queen can take on the g-file.**'],
          replyText: 'fxg3. White takes the queen.',
        },
        2: {
          hintText: '**Your bishop on h6 has a check.**',
          missTexts: ['**Check the king with your bishop.**'],
          replyText: '**The king has two squares.** Both lose.',
        },
        4: {
          hintText: '**The rook on d6 swings to the h-file.**',
          missTexts: ['**Bring the d6 rook to the h-file.**'],
        },
      },
      moveExplanations: {
        0: '**Qxg3!** The queen for a rook. **There is more coming.**',
        2: '**Be3+!** Check, and the bishop covers g1.',
      },
      doneText:
        "**Rh6#.** The rook comes down the h-file, your bishop covers the escape square, **and White's own g-pawns block the rest.**",
      hintText: '**Look at what your queen can take on the g-file.**',
    },
    // ---------- Primer 4 - crni: Nb3+ axb3 b5 (tih potez) ... Ra6# ----------
    {
      id: 'p3-quiet-b5',
      kind: 'puzzle',
      fen: '1kr5/p1p4R/1p1r2pP/2n2b2/7P/2P5/PP2N3/K1B4R b - - 0 1',
      orientation: 'b',
      solution: ['c5b3', 'a2b3', 'b6b5', ANY_LEGAL_REPLY, 'd6a6'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!', 2: '!', 4: '#' },
      prompt: 'The quiet move',
      introText:
        '**Black to move.** Not a one-shot mate. **A knight check, then a quiet move that makes the mate unstoppable.**',
      moveGuides: {
        0: {
          hintText: '**A knight check first.** White has only one answer.',
          highlight: { squares: [l3Sq('c5', L3_CYAN), l3Mark('a1', 'KING')] },
          missTexts: ['**Look for a knight check first.**'],
          replyText: 'axb3, the only legal move.',
        },
        2: {
          hintText:
            '**No check, no capture.** A quiet pawn move that clears the 6th rank for your rook.',
          highlight: {
            arrows: [{ from: 'd6', to: 'a6', color: L3_FAINT_ARROW }],
          },
          missTexts: [
            "**This one isn't a check.** Clear the 6th rank for your rook.",
          ],
          replyText:
            '**White can play anything.** Ra6 is coming no matter what.',
        },
        4: {
          hintText: '**The rook all the way across the 6th rank.**',
          missTexts: ['**Bring the rook to the a-file.**'],
        },
      },
      moveExplanations: {
        0: '**Nb3+!** Check, and the a-pawn has to take.',
        2: '**b5!** Quiet. **No check, no capture**, and nothing White does stops Ra6.',
      },
      doneText:
        "**Ra6#.** The same shape on the other side: **White's own pawn on b2 boxes the king in**, and your bishop on f5 covers b1.",
      hintText: '**Look for a knight check first.**',
    },
    // ---------- Primer 5 - Qg8+ Kxg8 Bd5+ K Rh3+ Qh4 Rxh4# ----------
    {
      id: 'p4-queen-sac',
      kind: 'puzzle',
      fen: '2rq1b1k/1p1n2p1/p2p2p1/5p2/2Q5/P3RB2/1P3PP1/1N4K1 w - - 0 1',
      orientation: 'w',
      solution: [
        'c4g8',
        'h8g8',
        'f3d5',
        ANY_LEGAL_REPLY,
        'e3h3',
        'd8h4',
        'h3h4',
      ],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!!', 2: '!', 4: '!', 6: '#' },
      prompt: 'Mate in 4',
      introText:
        '**White to move. Mate in 4.** The pieces are almost there. **The queen has to go first.**',
      moveGuides: {
        0: {
          hintText:
            "**A queen sacrifice with check, on the king's back rank.**",
          highlight: { squares: [l3Sq('g8', L3_CHECK), l3Sq('h7', L3_SOFT)] },
          missTexts: ['**Look for a queen sacrifice with check.**'],
          replyText: 'Kxg8, the only legal move.',
        },
        2: {
          hintText:
            '**Your bishop checks on the diagonal the queen just opened.**',
          missTexts: ['**Bishop check on the long diagonal.**'],
          replyText: '**The king has two squares.** Both lose.',
        },
        4: {
          hintText: '**Swing the rook to the open h-file.**',
          missTexts: ['**Rook to the h-file, with check.**'],
          replyText: 'Qh4, the only block.',
        },
        6: {
          hintText: '**Take the blocker.**',
          missTexts: ['**One more capture on h4.**'],
        },
      },
      moveExplanations: {
        0: '**Qg8+!!** The whole queen. **The king has to take.**',
        2: '**Bd5+!** Now the bishop owns the diagonal to g8.',
        4: '**Rh3+!** Down the h-file.',
      },
      doneText:
        '**Rxh4#.** The bishop on d5 still covers g8. **The same mate as the intro**, two moves later.',
      hintText: '**Look for a queen sacrifice with check.**',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 28 - Isolated Queen Pawn (pozicije od Dragutina) ----------
const L3_IQP_BASIC =
  'rnbq1rk1/pp3ppp/4pn2/8/1bBP4/2N2N2/PP3PPP/R1BQ1RK1 b - - 0 9';
const L3_IQP_ADV =
  '2rq1rk1/pb2bppp/1pn1pn2/6B1/3P4/P1NQ1N2/1PB2PPP/R3R1K1 b - - 5 14';
const L3_IQP_ADV_A6 =
  '2rq1rk1/1b2bppp/ppn1pn2/6B1/3P4/P1NQ1N2/1PB2PPP/R3R1K1 w - - 0 15';
const L3_IQP_WEAK = 'r2q1rk1/pp2npp1/4p2p/8/3P4/5N2/PP3PPP/R2QR1K1 b - - 0 15';
const L3_IQP_WEAK_ND5 =
  'r2q1rk1/pp3pp1/4p2p/3n4/3P4/5N2/PP3PPP/R2QR1K1 w - - 1 16';
const L3_IQP_ISO = (): NonNullable<LessonStep['quizBoardHighlight']> => ({
  squares: [
    ...['c2', 'c3', 'c4', 'c5', 'e2', 'e3', 'e4', 'e5'].map((sq) =>
      l3Sq(sq, L3_SOFT)
    ),
    l3Sq('d4', L3_CHECK, 'ISOLATED PAWN'),
  ],
});
const L3_DAY_28_IQP: Lesson = {
  id: 'l3-d28-isolated-queen-pawn',
  level: 3,
  day: 28,
  title: 'Isolated Queen Pawn',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    "The isolated pawn does two different jobs. **Fuel for an attack while the board is full, a target once it's empty.** Know which game you're in, and play it that way.",
  flatProgressSegments: true,
  piece: {
    name: 'isolated queen pawn',
    glyph: '♙',
    movement: 'static',
    bannerText: 'Weapon or weakness',
  },
  intro: {
    title: 'Isolated Queen Pawn',
    text: 'An isolated pawn has **no pawn beside it.**',
  },
  introSteps: [
    {
      text: 'An isolated pawn has **no pawn beside it.** No pawn can ever come to defend it.',
      buttonText: 'Next',
      big: true,
    },
    {
      text: 'Weapon or weakness? **It depends on what else is still on the board.**',
      buttonText: 'Go!',
      big: true,
    },
  ],
  steps: [
    // ---------- Osnovna struktura ----------
    l3PhilWatch(
      'b1-spot-it',
      L3_IQP_BASIC,
      'w',
      [],
      'Spot it',
      "**Look at White's pawns.** Nothing on the c-file, nothing on the e-file. **d4 stands alone**, and no pawn can ever come to defend it. **That's an isolated pawn.**",
      L3_IQP_ISO(),
      true
    ),
    l3PhilWatch(
      'b2-two-faces',
      L3_IQP_BASIC,
      'w',
      [],
      'Two faces',
      "**Remember this: it cuts both ways.** Sometimes it's an advantage, sometimes a weakness. **The rest of this lesson is telling the two apart.**",
      L3_IQP_ISO()
    ),
    // ---------- Prednost: puno figura, napad ----------
    {
      id: 'a1-attack',
      kind: 'puzzle',
      fen: L3_IQP_ADV,
      orientation: 'w',
      solution: ['a7a6', 'g5f6', 'g7f6', 'd3h7'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 1: '!', 3: '#' },
      prompt: 'The advantage case',
      introText:
        '**The board is still full of pieces**, and the space behind d4 fuels a real attack. Black plays a6, a quiet move. **Find the winning strike.**',
      moveGuides: {
        1: {
          hintText: '**One black piece guards h7 alone.** Remove it.',
          highlight: {
            squares: [l3Sq('f6', L3_CHECK, 'DEFENDER'), l3Sq('h7', L3_SOFT)],
          },
          missTexts: ["**What's guarding h7?** Remove it."],
          replyText: 'gxf6. Taking back opens the king even more.',
        },
        3: {
          hintText: '**Your queen has a clear diagonal to h7.**',
          missTexts: ['**h7 just lost its guard.**'],
        },
      },
      moveExplanations: {
        1: '**Bxf6!** The knight was the only guard on h7.',
      },
      doneText:
        "**Qxh7#.** Lots of pieces and a target: **the isolated pawn gave you the space to set this up.** Black's best try was g6, and it still loses.",
      hintText: "**What's guarding h7?** Remove it.",
    },
    {
      id: 'a2-quiz',
      kind: 'quiz',
      fen: L3_IQP_ADV_A6,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Quick check',
      introText:
        '**With this many pieces on the board**, what should the side with the isolated pawn do?',
      quizOptions: [
        'Keep the pieces on and attack',
        'Trade pieces as fast as possible',
      ],
      quizCorrectIndex: 0,
      quizExplanation:
        "**Don't trade, attack.** More pieces, more ways to use the space the pawn gives you.",
      quizExplanationWrong:
        '**Other way around.** With this many pieces on, trading just hands the advantage away. **Keep them and come forward.**',
      doneText: '',
      hintText: '',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    // ---------- Slabost: figure razmenjene ----------
    l3PhilWatch(
      'w1-traded',
      L3_IQP_WEAK,
      'w',
      [],
      'The weakness case',
      '**Now the other face.** Most pieces are gone. **No attack left**, and d4 is just a target the opponent can lean on, with no counterplay to worry about.',
      {
        squares: [
          l3Sq('d1', L3_CYAN, "ALL THAT'S LEFT"),
          l3Sq('a1', L3_CYAN),
          l3Sq('e1', L3_CYAN),
          l3Sq('f3', L3_CYAN),
          l3Sq('d4', L3_CHECK, 'TARGET'),
        ],
      },
      true
    ),
    l3PhilWatch(
      'w2-nd5',
      L3_IQP_WEAK,
      'w',
      'e7d5',
      'Nd5',
      '**Nd5.** The knight parks right in front of the isolated pawn, **on a square no white pawn can ever attack.** From here Black leans on d4 and waits.',
      {
        squares: [
          l3Sq('d5', 'rgba(200, 160, 125, 0.95)', 'BLOCKADE'),
          l3Sq('d4', L3_CHECK, 'TARGET'),
        ],
      }
    ),
    {
      id: 'w3-quiz',
      kind: 'quiz',
      fen: L3_IQP_WEAK_ND5,
      orientation: 'w',
      solution: ['quiz'],
      prompt: 'Quick check',
      introText: '**So when does the isolated pawn become a real weakness?**',
      quizOptions: [
        'In a simple position, most pieces traded',
        'In a complex position, full of pieces',
      ],
      quizCorrectIndex: 0,
      quizExplanation:
        "**Right: simple positions.** No attack to make up for the weakness. **Lots of pieces: keep them and attack. Pieces gone: it's a target.**",
      quizExplanationWrong:
        "**The other way around.** Full of pieces, the isolated pawn's side is the dangerous one. **Simplified, it's just a target.**",
      doneText: '',
      hintText: '',
      excludeFromProgress: true,
      progressAttachToPrevious: true,
    },
    // ---------- Vezba: Bg5 h6 Bxf6 Bxf6 Qh7# (sve forsirano skriptom) ----------
    {
      id: 'g1-find-it',
      kind: 'puzzle',
      fen: '2rq1rk1/pb2bppp/1pn1pn2/8/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 w - - 4 14',
      orientation: 'w',
      solution: ['c1g5', 'h7h6', 'g5f6', 'e7f6', 'd3h7'],
      matingFinal: true,
      keepBoardLit: true,
      moveGlyphs: { 0: '!', 2: '!', 4: '#' },
      prompt: 'Your turn',
      preStepIntro: {
        title: 'One more test',
        text: "**You've seen this attacking idea once already.** Now find it yourself.",
        buttonText: "Let's go",
      },
      introText:
        '**White to move.** Find the move that sets up the attack on h7.',
      moveGuides: {
        0: {
          hintText: '**Pin the knight on f6.** It is the only guard of h7.',
          highlight: {
            squares: [l3Sq('f6', L3_CHECK, 'DEFENDER'), l3Sq('h7', L3_SOFT)],
          },
          missTexts: [
            '**Not that one.** Which bishop move puts pressure on the f6 knight, the guard of h7?',
          ],
          replyText: 'h6. Black asks the bishop what it wants.',
        },
        2: {
          hintText: '**Remove the defender of h7.**',
          missTexts: ['**Take the piece that guards h7.**'],
          replyText: 'Bxf6. Black takes back.',
        },
        4: {
          hintText: '**Your queen has a clear diagonal to h7.**',
          missTexts: ['**h7 has no guard left.**'],
        },
      },
      moveExplanations: {
        0: '**Bg5!** Same idea as before: pin the knight and aim at h7.',
        2: '**Bxf6!** The guard of h7 is gone.',
      },
      doneText:
        '**Qh7#. Well found.** Same pattern as the lesson: **remove the guard of h7, then mate.**',
      hintText:
        '**Not that one.** Which bishop move puts pressure on the f6 knight, the guard of h7?',
    },
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 29 - Two Bishops Mate (linija iz tiketa, chess.js: legalna, mat na kraju) ----------
const L3_TB_WRONG =
  "We're learning this exact mate right now. **Follow along**, and once you've got the pattern, add your own flair.";
const L3_TB_KING = 'rgba(7, 218, 99, 0.45)';
const L3_TB_FENCE = 'rgba(17, 198, 209, 0.28)';
// Dijagonale lovaca na h4 i f3 (ograda).
const L3_TB_FENCE_SQ = [
  'g5',
  'f6',
  'e7',
  'd8',
  'e4',
  'd5',
  'c6',
  'b7',
  'a8',
  'g4',
  'h5',
];
const l3TbFence = (label = 'FENCE') =>
  L3_TB_FENCE_SQ.map((square) => ({
    square,
    color: L3_TB_FENCE,
    fill: true,
    ...(square === 'e7' ? { label } : {}),
  }));
const l3TbStep = (
  step: Partial<LessonStep> &
    Pick<LessonStep, 'id' | 'prompt' | 'solution' | 'doneText'>
): LessonStep => ({
  kind: 'puzzle',
  fen: '8/8/3k4/8/3BK3/5B2/8/8 w - - 0 1',
  orientation: 'w',
  introText: '',
  hintText: L3_TB_WRONG,
  hintTextAlways: true,
  missTexts: [L3_TB_WRONG],
  suggestSolutionMoves: true,
  showSolutionArrowUpfront: true,
  keepBoardLit: true,
  ...step,
});
const L3_TB_INTRO =
  "Two bishops always mate a lone king. **They can't do it alone.** Watch for three pictures:";
const L3_DAY_29_TWO_BISHOPS: Lesson = {
  id: 'l3-d29-two-bishops-mate',
  level: 3,
  day: 29,
  title: 'Two Bishops Mate',
  endScreenTitle: 'Lesson complete.',
  endScreenText:
    'Two bishops mate every time, **but only with your king doing real work**, and only in a corner, never just the edge. **Build the fence, bring the king up, finish it there.**',
  flatProgressSegments: true,
  piece: {
    name: 'two bishops',
    glyph: '♝',
    movement: 'static',
    bannerText: 'Into the corner',
  },
  intro: { title: 'Two bishops vs. a lone king', text: L3_TB_INTRO },
  introSteps: [
    {
      text: L3_TB_INTRO,
      title: 'Two bishops vs. a lone king',
      bullets: [
        '**Your king joins the fight.**',
        "**The bishops build a fence** the king can't cross.",
        '**Only a corner finishes it.** Not just any edge.',
      ],
      buttonText: 'Start!',
    },
  ],
  steps: [
    // ---------- Pocetak ----------
    l3TbStep({
      id: 'tb-1-start',
      prompt: 'Two bishops',
      introText: 'Play each move as it shows up. **Drag it, or tap it below.**',
      solution: ['d4f2', 'd6d7'],
      moveExplanations: {
        0: '**Bf2.** A small repositioning move. This bishop is getting ready to join the fence.',
      },
      doneText:
        'Kd7. The lone king has one job: **stay central and free as long as it can.**',
    }),
    // ---------- Slika 1 - kralj ulazi u igru ----------
    l3TbStep({
      id: 'tb-2-king-joins',
      continuesGame: true,
      fen: '8/3k4/8/8/4K3/5B2/5B2/8 w - - 2 2',
      prompt: 'The king joins the fight',
      introText: '**Bring your king forward.**',
      preStepIntro: {
        title: 'The king joins the fight',
        text: 'Two bishops alone **can never** force mate. **Your own king has to walk forward** and do real work: cover squares, cut off escapes, stand next to the enemy king at the finish.',
        diagramFen: '8/3k4/8/8/4K3/5B2/5B2/8 w - - 2 2',
        diagramMarks: {
          squares: [{ square: 'e4', color: L3_TB_KING }],
          arrows: [{ from: 'e4', to: 'd5', color: 'rgba(7, 218, 99, 0.85)' }],
        },
        buttonText: 'Got it!',
      },
      solution: ['e4d5', 'd7d8', 'd5d6', 'd8e8'],
      moveExplanations: {
        0: '**Kd5.** The king comes forward. **From here on it works as hard as the bishops.**',
        2: '**Kd6.** Keep marching.',
      },
      moveGuides: {
        0: { replyText: 'Kd8. Still looking for room.' },
      },
      moveHighlights: {
        0: { squares: [{ square: 'd5', color: L3_TB_KING, fill: true }] },
        2: { squares: [{ square: 'd6', color: L3_TB_KING, fill: true }] },
      },
      doneText: "Ke8. **It's running out of central squares.**",
    }),
    // ---------- Slika 2 - ograda od lovaca ----------
    l3TbStep({
      id: 'tb-3-fence',
      continuesGame: true,
      fen: '4k3/8/3K4/8/8/5B2/5B2/8 w - - 6 4',
      prompt: 'The bishop fence',
      introText: '**Build the fence**, then walk the king up behind it.',
      preStepIntro: {
        title: 'The bishop fence',
        text: "One bishop on light squares, one on dark, side by side: **together they build a wall the king can't step through.** Push that wall forward one step at a time and the king's space keeps shrinking.",
        diagramFen: '8/5k2/3K4/8/7B/5B2/8/8 w - - 8 5',
        diagramMarks: {
          squares: L3_TB_FENCE_SQ.map((square) => ({
            square,
            color: L3_TB_FENCE,
          })),
        },
        buttonText: 'Got it!',
      },
      solution: [
        'f2h4',
        'e8f7',
        'd6e5',
        'f7g8',
        'e5f6',
        'g8f8',
        'f6g6',
        'f8g8',
      ],
      moveBackdrops: { 0: l3TbFence() },
      moveExplanations: {
        0: '**Bh4.** Both bishops now cut off the kingside. **That is where this king gets trapped.**',
        2: '**Ke5.** The king closes the distance.',
        4: '**Kf6.** Right behind the fence.',
        6: '**Kg6.** Close enough to help finish it.',
      },
      moveGuides: {
        0: {
          replyText:
            'Kf7. Trying for the center. **The fence already closes it off.**',
        },
        2: { replyText: 'Kg8. Pushed toward the corner.' },
        4: { replyText: 'Kf8. Shuffling along the back rank.' },
      },
      doneText: 'Kg8. **Stuck on the back rank, one corner away.**',
    }),
    // ---------- Slika 3 - samo ugao ----------
    l3TbStep({
      id: 'tb-4-corner',
      continuesGame: true,
      fen: '6k1/8/6K1/8/7B/5B2/8/8 w - - 14 8',
      prompt: 'Only a corner finishes it',
      introText: '**Steer the king into h8**, then finish it.',
      preStepIntro: {
        title: 'Only a corner finishes it',
        text: 'With a rook you can mate on any edge square. **With two bishops, only in a corner.** It takes a light and a dark diagonal covering the escape squares at once, and **only a corner gives that geometry.**',
        diagramFen: '6k1/8/6K1/8/7B/5B2/8/8 w - - 14 8',
        diagramMarks: {
          squares: [
            {
              square: 'h8',
              color: 'rgba(242, 53, 141, 0.55)',
              label: 'CORNER',
            },
            { square: 'g8', color: L3_TB_FENCE },
            { square: 'g7', color: L3_TB_FENCE },
            { square: 'h7', color: L3_TB_FENCE },
          ],
        },
        buttonText: 'Got it!',
      },
      solution: ['h4e7', 'g8h8', 'f3g4', 'h8g8', 'g4e6', 'g8h8', 'e7f6'],
      matingFinal: true,
      moveGlyphs: { 4: '!', 6: '#' },
      boardBackdrop: [
        {
          square: 'h8',
          color: 'rgba(242, 53, 141, 0.35)',
          fill: true,
          label: 'CORNER',
        },
      ],
      moveExplanations: {
        0: '**Be7.** f8 is cut off. **Only the h8 corner is left.**',
        2: '**Bg4.** The second bishop heads for the mating diagonal.',
        4: '**Be6+!** Check, and one square left.',
      },
      moveGuides: {
        0: { replyText: 'Kh8. **Exactly where this has been heading.**' },
        2: { replyText: 'Kg8, the only legal square.' },
        4: { replyText: 'Kh8. Forced. **The net is set.**' },
      },
      doneText:
        '**Bf6#.** Your king covers g7 and h7, the f6 bishop gives check, **the e6 bishop covers g8.** King in, fence built, corner reached.',
    }),
  ],
  endScreenButtons: [
    { label: 'Done', action: 'done' },
    { label: 'Repeat', action: 'repeat' },
    { label: 'Next', action: 'nextLesson' },
  ],
};

// ---------- Course 3 Day 30 - Graduation 3.0: Test 1 (pozicije iz lekcija 1-24, chess.js provereno) ----------
const L3_GT1_INTRO =
  'Everything from Course 3 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.';
const L3_DAY_30_GRADUATION_TEST_1: Lesson = {
  id: 'l3-d30-graduation-test-1',
  level: 3,
  day: 30,
  title: 'Graduation 3.0: Test 1',
  flatProgressSegments: true,
  piece: {
    name: 'everything so far',
    glyph: '🎓',
    movement: 'static',
    bannerText: 'Graduation 3.0 · Test 1',
  },
  intro: { title: 'Graduation Test 1 of 2', text: L3_GT1_INTRO },
  introSteps: [
    {
      title: 'Graduation Test 1 of 2',
      text: L3_GT1_INTRO,
      buttonText: 'Start test',
    },
  ],
  // Tabla ostaje svetla izmedju pitanja.
  steps: (
    [
      // Q1 - Removing the Defender
      l2GradBoard(
        'q1-removing-defender',
        'Removing the defender',
        '4r1k1/5ppp/2b5/8/8/8/5PPP/4RK2 b - - 0 1',
        'b',
        ['c6g2', ANY_LEGAL_REPLY, 'e8e1'],
        "**Black to move.** White's king is the only defender of the rook on e1. **Win material.**",
        'Not the strongest shot. **Look at what defends the e1 rook**, then at what you can throw at it.',
        '**Rxe1.** Bxg2+ dragged the king away from e1. **The rook was left with no defender.**'
      ),
      // Q2 - Boden's Mate
      l2GradBoard(
        'q2-bodens-mate',
        "Boden's mate",
        '3q1rk1/pp3ppp/3b1n2/3p2B1/8/1NPb1Q1P/P2N1PP1/2KR3R b - - 0 19',
        'b',
        ['d6a3'],
        "**Black to move.** Two bishops already aim at the squares around White's king. **Mate in 1.**",
        'Not mate. **Count every square around the king.** One bishop already covers b1.',
        "**Ba3#.** The d3 bishop covers b1, Ba3 checks from the other side. **That's Boden's mate.**"
      ),
      // Q3 - Lucena
      l2GradBoard(
        'q3-lucena-bridge',
        'The Lucena bridge',
        '8/1P2k3/8/1K6/3R4/8/8/1r6 w - - 12 7',
        'w',
        ['d4b4'],
        "**White to move. You're in check.** Escape it and win.",
        'That gets you out of check. **Look at what happens to the pawn** once the king steps away.',
        '**Rb4!** Blocks the check and builds the bridge. **Nothing stops b8=Q now.**'
      ),
      // Q4 - Good vs Bad Bishop
      l2GradQuiz(
        'q4-good-bishop',
        'Good vs bad bishop',
        // Napadnuti skakac sa f6 je vec otisao na f8.
        'r1bqrnk1/ppp2ppp/2n1p3/3pP3/3P4/N1PB1N2/PP3PPP/2RQ1RK1 w - - 0 1',
        "Two bishops. **Which one is earning its keep:** White's on d3 or Black's on c8?",
        ["White's bishop", "Black's bishop"],
        0,
        "Right. **White's bishop has an open road to h7.** Black's is boxed in on c8 behind its own pawns.",
        "It's **White's bishop.** Its diagonal runs all the way to h7. **Black's barely has a square to go to.**",
        {
          quizBoardHighlightUpfront: true,
          quizBoardHighlight: {
            squares: [
              l3Sq('d3', L3_CYAN, 'BISHOP'),
              l3Sq('c8', L3_CYAN, 'BISHOP'),
            ],
          },
        }
      ),
      // Q5 - Trapped Piece
      l2GradBoard(
        'q5-trapped-rook',
        'Trapped piece',
        '8/2R3pk/7p/p7/6Pr/7P/7K/8 w - - 1 37',
        'w',
        ['h2g3', 'h7g6', 'g3h4'],
        "**White to move.** Black's rook on h4 is boxed in by pawns. **Bring the king.**",
        '**The rook can still hold on.** Your king has to close in.',
        '**Kxh4.** The rook had no safe square anywhere. **It was lost the moment your king came.**'
      ),
      // Q6 - Philidor
      l2GradBoard(
        'q6-philidor',
        'The Philidor position',
        '7r/8/8/4k3/4p3/8/8/R3K3 w - - 0 1',
        'w',
        ['a1a3'],
        "**White to move.** Put your rook on the rank between Black's king and pawn.",
        "That doesn't block anything yet. **Which rank is between the king and the pawn?**",
        "**Ra3!** The king can't cross that rank. **One move sets up the whole Philidor defense.**"
      ),
      // Q7 - Outposts
      l2GradQuiz(
        'q7-outpost',
        'Outposts',
        L3_OP_DIAGRAM,
        'A square is a real **outpost** for your knight when...',
        [
          'Enemy pawns can never attack it, and your own pawn guards it',
          "It's on the opponent's half of the board",
          "It's defended by two of your pieces",
        ],
        0,
        'Right. **Both have to be true:** no enemy pawn can reach it, and one of yours guards it.',
        'An outpost needs **both**: enemy pawns can never attack it, **and one of your own pawns guards it.** Being far up the board is not enough.',
        {
          quizBoardHighlightUpfront: true,
          quizBoardHighlight: {
            squares: [l3Sq('c5', L3_CYAN, 'OUTPOST')],
            arrows: [l3Arrow('d4', 'c5', L3_FAINT_ARROW)],
          },
        }
      ),
      // Q8 - Hook Mate
      l2GradBoard(
        'q8-hook-mate',
        'Hook mate',
        '8/1p3R1p/p4Npk/8/1P3P1K/P1r1n1PP/8/8 b - - 0 1',
        'b',
        ['e3f5', 'h4g4', 'c3g3'],
        "**Black to move. Mate in 2.** White's king is boxed in by its own pawns. **Find the check that leaves it one square.**",
        "Not quite. **Look for a knight check the king can't walk away from.**",
        '**Rxg3#.** Nf5+ left the king one square, and **the rook took the last pawn guarding it.**'
      ),
      // Q9 - Pawn Structures (kraljevi dodati kao u lekciji)
      l2GradQuiz(
        'q9-pawn-structure',
        'Pawn structures',
        '6k1/8/8/3P4/3P4/3P4/P4PPP/6K1 w - - 0 1',
        'What **pawn structure** is this?',
        [
          'Doubled pawns',
          'Tripled pawns',
          'Double-isolated pawns',
          'Hanging pawns',
        ],
        1,
        'Right. **Tripled pawns.** Three pawns stuck on the d-file.',
        "It's **tripled pawns.** Count the pawns on the d-file: **three, not two.**",
        {
          quizBoardHighlightUpfront: true,
          quizBoardHighlight: {
            squares: ['d3', 'd4', 'd5'].map((sq) => l3Sq(sq, L3_CYAN)),
          },
        }
      ),
      // Q10 - Opening Principles
      l2GradQuiz(
        'q10-wasted-tempo',
        'Opening principles',
        'r3k2r/pp1b1ppp/1q2pn2/2bp4/3n3B/2N2P2/PP2P1PP/R1Q1KBNR w KQkq - 4 11',
        "White's queen moved **three times** before White developed. The queen was never lost. **What was the real problem?**",
        [
          'Every queen move was a tempo that should have gone to development and king safety',
          "You can't move the queen more than once before move 10",
          'A queen that moves twice always gets trapped',
        ],
        0,
        "Right. **The problem was time.** Every extra queen move is a move another piece didn't get.",
        'The cost was **tempo, not safety.** Three queen moves meant three moves that did nothing for development or the king.',
        {
          quizBoardHighlightUpfront: true,
          quizBoardHighlight: {
            squares: [
              l3Sq('c1', L3_CYAN, 'QUEEN'),
              l3Sq('f1', L3_CHECK, 'HOME'),
              l3Sq('g1', L3_CHECK, 'HOME'),
              l3Sq('e1', L3_SOFT),
            ],
          },
        }
      ),
      // Q11 - Intermezzo
      l2GradBoard(
        'q11-intermezzo',
        'Intermezzo',
        '3R1rk1/ppp2ppp/8/4n3/8/1B3R1P/PPP3P1/6K1 b - - 0 1',
        'b',
        ['e5f3', ANY_LEGAL_REPLY, 'f8d8'],
        '**Black to move.** The rooks on d8 and f8 face each other. **Before you trade, look for a check.**',
        "Not yet. **The rook trade isn't going anywhere.** Check first, it wins something extra.",
        '**Rxd8.** Nxf3+ took a rook with check. **Two rooks instead of one.**'
      ),
      // Q12 - Epaulette Mate
      l2GradBoard(
        'q12-epaulette',
        'Epaulette mate',
        '5rkr/p3R2p/b1p3p1/q7/1p1P4/8/PPP3Q1/2K3R1 w - - 0 1',
        'w',
        ['g2g6', 'h7g6', 'g1g6'],
        "**White to move. Mate in 2.** Black's own rooks box the king in. **Find the queen move that forces its hand.**",
        'Not forcing enough. **A queen capture with check the king cannot ignore.**',
        "**Rxg6#.** Qxg6+ forced hxg6, then the rook mated. **The king's own rooks sealed both sides.**"
      ),
      // Q13 - Wrong Bishop
      l2GradQuiz(
        'q13-wrong-bishop',
        'The wrong bishop',
        '7k/8/5KB1/7P/8/8/8/8 b - - 0 1',
        'Black has only a king, down a bishop and a pawn. **How is Black doing?**',
        ['Losing', 'Draw, whatever White tries', 'Winning'],
        1,
        'Right. **Dead draw.** The light-squared bishop can never control h8, a dark square.',
        "It's a **draw.** The pawn queens on h8, a dark square, and **the bishop only covers light ones.**",
        {
          quizBoardHighlightUpfront: true,
          quizBoardHighlight: {
            squares: [l3Sq('h8', L3_CHECK, 'DARK'), l3Sq('g6', L3_CYAN)],
          },
        }
      ),
      // Q14 - Minority Attack
      l2GradQuiz(
        'q14-minority-attack',
        'Minority attack',
        'r1q1r1k1/3n1pbp/2p1bnp1/3p2B1/3P4/3BPN1P/2Q1NPP1/1R3RK1 w - - 0 17',
        'In a minority attack you trade off your own queenside pawns on purpose. **What is the goal?**',
        [
          'Win material from the pawn trade',
          'Leave a pawn that no other pawn can ever defend',
          'Open your own king for an attack',
        ],
        1,
        'Right. **The trade is even.** The prize is the pawn it leaves behind, weak for good.',
        "It's about **a permanent weakness**, not material. The prize is the pawn left behind that **no other pawn can ever defend.**",
        {
          quizBoardHighlightUpfront: true,
          quizBoardHighlight: {
            squares: [l3Sq('c6', L3_CHECK, 'WEAK')],
          },
        }
      ),
      // Q15 - Interference
      l2GradBoard(
        'q15-interference',
        'Interference',
        '1r2r1k1/p1pbqppp/Q2b1n2/3p4/P2P4/2P5/P2BPPPR/R1B1KN1R b - - 1 14',
        'b',
        ['d7b5'],
        "**Black to move.** White's queen on a6 guards something far away, along one diagonal. **Cut that line.**",
        '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?',
        "**Bb5!** Right onto the a6-e2 diagonal. **The queen can't guard e2 anymore**, and White has to give her up to avoid mate there."
      ),
    ] as LessonStep[]
  ).map((st) => ({ ...st, keepBoardLit: true })),
  graduationTest: {
    maxScore: 15,
    passThreshold: 0.6,
    passTitle: 'Test 1 passed',
    passBody: 'On to the final one.',
    passButtons: [
      { label: 'Done', action: 'done' },
      { label: 'Start Test 2', action: 'nextLesson' },
    ],
    failTitle: 'Not quite',
    failBody: 'You need **60%** to move on. **Give it another run.**',
    failButtons: [{ label: 'Repeat', action: 'repeat' }],
  },
};

// ---------- Course 3 Day 31 - Graduation 3.0: Test 2 (Final), chess.js provereno ----------
// Q5/Q6 iz tiketa (Pawny rejting i Rematch) zamenjeni sahovskim pitanjima iz Mate in Three i Backward Pawn.
const L3_GT2_INTRO =
  '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 3.';
const L3_DAY_31_GRADUATION_TEST_2: Lesson = {
  id: 'l3-d31-graduation-test-2',
  level: 3,
  day: 31,
  title: 'Graduation 3.0: Test 2 (Final)',
  flatProgressSegments: true,
  piece: {
    name: 'everything so far',
    glyph: '🎓',
    movement: 'static',
    bannerText: 'Graduation 3.0 · Final',
  },
  intro: { title: 'Graduation Test 2 of 2: Final', text: L3_GT2_INTRO },
  introSteps: [
    {
      title: 'Graduation Test 2 of 2: Final',
      text: L3_GT2_INTRO,
      buttonText: 'Start test',
    },
  ],
  // Tabla ostaje svetla izmedju pitanja.
  steps: (
    [
      // Q1 - Greco's Mate, pokazni primer
      l2GradBoard(
        'q1-greco',
        "Greco's mate",
        '1r3b1k/p5p1/1p6/2n3Pp/2B5/P7/1P6/1K5R w - - 0 3',
        'w',
        ['h1h5'],
        '**White to move.** The bishop covers g8, the h-file is open. **One move ends it.**',
        'Not mate yet. **Look at what the c4 bishop covers**, and at what stands on the h-file.',
        "**Rxh5#.** g8 is covered, g7 is the king's own pawn, the rook covers h7. **Greco's mate.**"
      ),
      // Q2 - Greco's Mate, tihi potez (posle Nb3+ axb3): b5 pa Ra6#
      l2GradBoard(
        'q2-quiet-move',
        'The quiet move',
        '1kr5/p1p4R/1p1r2pP/5b2/7P/1PP5/1P2N3/K1B4R b - - 0 2',
        'b',
        ['b6b5', ANY_LEGAL_REPLY, 'd6a6'],
        "**Black to move. Mate in 2.** No check, no capture. **Find the quiet move that sets up Greco's mate.**",
        '**Your own b6 pawn blocks the 6th rank.** Clear it for the rook.',
        "**Ra6#.** b5 cleared the 6th rank. **The b2 pawn boxes the king in, your f5 bishop covers b1.** Greco's mate.",
        { matingFinal: true }
      ),
      // Q3 - Mate in Three, Primer 2 (umesto pitanja o Pawny rejtingu)
      l2GradBoard(
        'q5-mate-in-three',
        'Mate in three',
        '8/1p2Qpk1/p1p5/P2p4/1P1P1Pnp/2P3Pq/7P/6BK b - - 0 1',
        'b',
        ['g4f2', 'g1f2', 'h3f1', 'f2g1', 'f1f3'],
        '**Black to move. Mate in 3.** It starts with a sacrifice.',
        'Not forcing. **A knight check that forces the bishop to take.**',
        '**Qf3#.** The knight sacrifice pulled the bishop away, and the queen check sent it back. **Three forcing moves.**'
      ),
      // Q4 - Backward Pawn, Primer 4 (umesto pitanja o Rematch-u)
      l2GradBoard(
        'q6-fix-backward-pawn',
        'The backward pawn',
        '3r1rk1/ppq1bpp1/2npbn1p/4p3/2N1P3/1NPB1P2/PP2Q1PP/R1B2R1K b - - 1 1',
        'b',
        ['d6d5'],
        "**You're Black.** Your d6 pawn is about to become backward for good. **Get rid of the weakness.**",
        '**The d6 pawn can still move.** What if it just goes forward?',
        "**d5!** It isn't backward anymore. **Fix your own weakness while you still can.**"
      ),
      // Q5 - IQP, osnovna struktura
      l2GradQuiz(
        'q7-isolated',
        'Isolated pawn',
        'rnbq1rk1/pp3ppp/4pn2/8/1bBP4/2N2N2/PP3PPP/R1BQ1RK1 b - - 0 9',
        "Look at White's pawn on d4. **What makes it isolated?**",
        [
          'No white pawn on the c-file or the e-file',
          "It's on the 4th rank",
          "It's the only central pawn on the board",
        ],
        0,
        'Right. **Nothing on c or e**, so no pawn can ever defend it.',
        "It's isolated because **there's no white pawn on the c-file or the e-file.** The neighboring files decide it, not the rank.",
        {
          quizBoardHighlightUpfront: true,
          quizBoardHighlight: {
            squares: [l3Sq('d4', L3_CYAN, 'THIS PAWN')],
          },
        }
      ),
      // Q6 - IQP, primer sa prednoscu
      l2GradBoard(
        'q8-iqp-attack',
        'Isolated pawn: attack',
        '2rq1rk1/1b2bppp/ppn1pn2/6B1/3P4/P1NQ1N2/1PB2PPP/R3R1K1 w - - 0 15',
        'w',
        ['g5f6', 'g7f6', 'd3h7'],
        '**White to move.** Your pieces are aimed at the king. **Find the winning strike.**',
        "**What's guarding h7?** Remove it.",
        '**Qxh7#.** Bxf6 removed the only guard of h7. **The isolated pawn gave you the space for this.**'
      ),
      // Q7 - Sicilian Dragon
      l2GradBoard(
        'q7-dragon',
        'The Dragon',
        'rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5',
        'b',
        ['g7g6'],
        "**You're Black.** 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3. **Play the move that names the Dragon.**",
        '**The bishop wants the long diagonal.** Make room for it on g7.',
        "**g6!** The bishop goes to g7 next. **That's the Dragon.**"
      ),
      // Q8 - Queen's Gambit
      l2GradBoard(
        'q8-queens-gambit',
        "Queen's Gambit",
        'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4',
        'w',
        ['c1g5'],
        "**White to move.** Queen's Gambit Declined, move 4. **Pin the f6 knight to the queen.**",
        "**The f6 knight stands in front of Black's queen.** Which bishop move pins it?",
        "**Bg5!** The knight can't move without losing the queen. **The main line of the Queen's Gambit.**"
      ),
      // Q9 - Opposition draw (Stockfish: samo Ke6 drzi remi)
      l2GradBoard(
        'q9-opposition',
        'The opposition',
        '8/8/3k4/8/3PK3/8/8/8 b - - 0 1',
        'b',
        ['d6e6'],
        "**Black to move.** Only one move holds the draw. **Don't let the white king get ahead of its pawn.**",
        '**That one loses.** Face the white king on the same file, two squares apart.',
        '**Ke6. Opposition.** Every other move lets the king through and loses.'
      ),
      // Q10 - Zugzwang, Primer 1 (crni bira odgovor, svaki gubi)
      l2GradBoard(
        'q12-zugzwang',
        'Zugzwang',
        'kbK5/pp6/1P6/8/8/8/8/R7 w - - 0 1',
        'w',
        ['a1a6', ANY_LEGAL_REPLY, 'a6a7'],
        "**White to move.** Black's king can't move. **Find the rook move that leaves Black no safe move anywhere.**",
        "Not forcing enough. **Take away the bishop's and the pawn's safe moves too.**",
        '**Mate.** After Ra6 every Black move lost. **That is zugzwang.**',
        { altMoves: { 2: ['b6b7'] }, matingFinal: true }
      ),
      // Q11 - Interference
      l2GradBoard(
        'q11-interference',
        'Interference',
        'r2q2k1/pQ2bppp/4p3/3r4/5B2/6P1/P3PP1P/1R3RK1 w - - 0 1',
        'w',
        ['f4b8', 'a8b8', 'b7b8'],
        "**White to move.** Black's queen on d8 guards the a8 rook. **Cut the line.**",
        '**Drop a piece between the d8 queen and the a8 rook.**',
        "**Qxb8.** Bb8 cut the queen off from a8. **The rook couldn't be guarded anymore.**"
      ),
      // Q12 - Overloading (iz partije)
      l2GradBoard(
        'q13-overloading',
        'Overloading',
        '6k1/2q3pp/2p5/PnPb1Q2/8/5P1P/6P1/1R5K w - - 0 1',
        'w',
        ['b1b5', 'c6b5', 'f5d5'],
        '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**',
        '**Which black pawn is doing two jobs?** Make it choose.',
        '**Qxd5+.** The c6 pawn could only guard one piece. **Overloaded.**'
      ),
      // Q13 - What Rooks Love
      l2GradQuiz(
        'q15-rooks',
        'What rooks love',
        'r1q1r1k1/3n1pbp/2p1bnp1/3p2B1/3P4/3BPN1P/2Q1NPP1/1RR3K1 b - - 1 17',
        'Where does a rook do its best work?',
        [
          'On open files and the 7th rank',
          'Behind its own pawns, guarding them',
          'In the corner, next to the king',
        ],
        0,
        "Right. **Open files and the 7th rank.** That's where a rook has room to attack.",
        'Rooks love **open files and the 7th rank.** Behind pawns or in the corner, they do nothing.',
        {
          quizBoardHighlightUpfront: true,
          quizBoardHighlight: {
            squares: [
              l3Sq('b1', L3_CYAN, 'ROOK'),
              l3Sq('c1', L3_CYAN, 'ROOK'),
              ...['b2', 'b3', 'b4', 'b5', 'b6', 'b7'].map((sq) =>
                l3Sq(sq, L3_SOFT)
              ),
            ],
          },
        }
      ),
      // Q14 - Two Bishops, mat (Bf6# igra lovac sa e7)
      l2GradBoard(
        'q14-final-mate',
        'Finish it',
        '7k/4B3/4B1K1/8/8/8/8/8 w - - 20 11',
        'w',
        ['e7f6'],
        '**White to move.** The net is set. **Finish it.**',
        '**Your king already covers g7 and h7.** Which bishop can check along the long diagonal?',
        '**Bf6#.** King covers g7 and h7, the f6 bishop checks, the e6 bishop covers g8. **The whole technique.**'
      ),
      // Q15 - Minority attack, b5 iz lekcije (posle b4 a6 a4 Nd7)
      l2GradBoard(
        'q15-minority-b5',
        'Minority attack',
        'r2qr1k1/1p1n1pbp/p1p1bnp1/3p2B1/PP1P4/3BPN1P/2Q1NPP1/1R3RK1 w - - 1 14',
        'w',
        ['b4b5'],
        '**White to move.** b4 and a4 are in. **Play the move that strikes the minority attack.**',
        '**Your b-pawn has one more step.** Aim it at c6.',
        '**b5!** It hits c6. **Every way Black answers leaves a weak pawn behind.**',
        {
          boardBackdrop: [
            l3Sq('a4', L3_CHECK),
            l3Sq('b4', L3_CHECK, 'MINORITY (2)'),
          ],
          moveBackdrops: { 0: [l3Sq('c6', L3_CHECK, 'TARGET')] },
        }
      ),
    ] as LessonStep[]
  ).map((st) => ({ ...st, keepBoardLit: true })),
  graduationTest: {
    maxScore: 15,
    passThreshold: 0.6,
    passTitle: 'Test 2 passed',
    passBody: '**Go finish Test 1** to graduate.',
    passButtons: [{ label: 'Done', action: 'done' }],
    failTitle: 'Not quite',
    failBody: 'You need **60%** to pass. **Run it back.**',
    failButtons: [{ label: 'Repeat', action: 'repeat' }],
    finalScreen: {
      requiresPriorPassLessonId: 'l3-d30-graduation-test-1',
      title: 'Level 3 Graduate',
      body: '**Course 3 complete.** Tactics, mate patterns, endgames, strategy. All of it, on the board.',
      buttons: [
        { label: 'Repeat', action: 'repeat' },
        { label: 'Play', action: 'play' },
        { label: 'Done', action: 'done' },
      ],
    },
  },
};

// Lessons 3 tura (1200-1600), prikazuje se na /lesson_3. Lekcije: level: 3, day: 1, 2, 3...
// Id-jevi moraju biti jedinstveni u svim turama (npr. 'l3-d1-...').
export const LESSON_DATABASE_3: Lesson[] = [
  L3_DAY_1_REMOVING_THE_DEFENDER,
  L3_DAY_2_BODENS_MATE,
  L3_DAY_3_LUCENA,
  L3_DAY_4_GOOD_BAD_BISHOP,
  L3_DAY_5_DRAGON,
  L3_DAY_6_TRAPPED_PIECE,
  L3_DAY_7_BEN,
  L3_DAY_8_WHAT_ROOKS_LOVE,
  L3_DAY_9_PHILIDOR,
  L3_DAY_10_OVERLOADING,
  L3_DAY_11_OPPOSITION_DRAW,
  L3_DAY_12_QUEENS_GAMBIT,
  L3_DAY_13_OUTPOSTS,
  L3_DAY_14_LARA,
  L3_DAY_15_HOOK_MATE,
  L3_DAY_16_ZUGZWANG,
  L3_DAY_17_PAWN_STRUCTURES,
  L3_DAY_18_OPENING_PRINCIPLES,
  L3_DAY_19_INTERMEZZO,
  L3_DAY_20_EPAULETTE_MATE,
  L3_DAY_21_WRONG_BISHOP,
  L3_DAY_22_MATE_IN_THREE,
  L3_DAY_23_MINORITY_ATTACK,
  L3_DAY_24_ZAKINHO,
  L3_DAY_25_BACKWARD_PAWN,
  L3_DAY_26_INTERFERENCE,
  L3_DAY_27_GRECO_MATE,
  L3_DAY_28_IQP,
  L3_DAY_29_TWO_BISHOPS,
  L3_DAY_30_GRADUATION_TEST_1,
  L3_DAY_31_GRADUATION_TEST_2,
];

const LESSON_TRACKS: Lesson[][] = [
  LESSON_DATABASE,
  LESSON_DATABASE_2,
  LESSON_DATABASE_3,
];

// web app po okruzenju: play -> test-app, chess -> app, lokalno isti host na portu 8080
function webAppOrigin(): string {
  const { hostname, protocol } = window.location;
  if (hostname.startsWith('play.')) return 'https://test-app.outpostchess.com';
  if (hostname.endsWith('outpostchess.com'))
    return 'https://app.outpostchess.com';
  return `${protocol}//${hostname}:8080`;
}

/** Stranica sa spiskom lekcija iz iste ture (Done dugme). */
export function getLessonsPagePath(lessonId?: string): string {
  const level =
    lessonId && LESSON_DATABASE_3.some((l) => l.id === lessonId)
      ? 3
      : lessonId && LESSON_DATABASE_2.some((l) => l.id === lessonId)
      ? 2
      : 1;
  // lekcija otvorena sa web app-a (from=web) vraca se na njegovu stranicu /lessons/N
  if (
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('from') === 'web'
  )
    return `${webAppOrigin()}/lessons/${level}`;
  return level === 1 ? '/lessons' : `/lesson_${level}`;
}

export const DEFAULT_LESSON_ID = DAY_1_ROOK.id;

export function findLesson(lessonId: string): Lesson | null {
  for (const track of LESSON_TRACKS) {
    const lesson = track.find((l) => l.id === lessonId);
    if (lesson) return lesson;
  }
  return null;
}

export function findLessonStep(
  lessonId: string,
  stepIndex: number
): LessonStep | null {
  return findLesson(lessonId)?.steps[stepIndex] ?? null;
}

/** Id sledece lekcije u nizu (npr. Rook -> Bishop), ili null ako je poslednja. */
export function getNextLessonId(currentLessonId: string): string | null {
  // Sledeca lekcija uvek iz iste ture.
  for (const track of LESSON_TRACKS) {
    const idx = track.findIndex((l) => l.id === currentLessonId);
    if (idx === -1) continue;
    return idx === track.length - 1 ? null : track[idx + 1].id;
  }
  return null;
}
