import type { IllegalMoveReason } from './lessonEngine';
import type { LangPack } from './lessonI18n';

// Nemacki (Nemacka): kljuc je engleski tekst iz lessonDatabase.ts, vrednost prevod.
// Kad se engleski tekst promeni, njegov prevod se vise ne nalazi i prikazuje se engleski.
// Ucitava se tek kad je izabran nemacki (vidi lessonI18n.ts).

// Fraze iz koda (dugmad, sistemske poruke), zajednicke za sve prevedene lekcije.
const UI_DE: Record<string, string> = {
  Hint: 'Tipp',
  'Thinking...': 'Denke nach...',
  Next: 'Weiter',
  Play: 'Spielen',
  Repeat: 'Wiederholen',
  Done: 'Fertig',
  Day: 'Tag',
  'Restart the whole lesson': 'Ganze Lektion neu starten',
  'Ask your coach...': 'Frag deinen Coach...',
  'Voice input': 'Spracheingabe',
  'Stop listening': 'Zuhören beenden',
  'Play a move, make magic✨': 'Mach einen Zug, zaubere✨',
  'Not quite right.': 'Nicht ganz.',
  "Didn't catch that. Pick an answer above. **Right or wrong**, I'll explain it.":
    'Das habe ich nicht verstanden. Wähle oben eine Antwort. **Richtig oder falsch**, ich erkläre es dir.',
  "Didn't catch that. Stuck? Tap **Hint** below.":
    'Das habe ich nicht verstanden. Kommst du nicht weiter? Tippe unten auf **Tipp**.',
  'Play the move above, or tap it in the chat.': 'Spiel den Zug oben oder tippe ihn im Chat an.',
  'Solve the quiz above first — the board comes right after! 👆':
    'Löse zuerst das Quiz oben. Das Brett kommt direkt danach! 👆',
  'Lesson complete! 🎉': 'Lektion geschafft! 🎉',
  "Let's start": 'Los geht’s',
  hint: 'Tipp',
  hints: 'Tipps',
  error: 'Fehler',
  errors: 'Fehler',
  'How stars work':
    'So funktionieren Sterne',
  'No hints, no mistakes.':
    'Ohne Tipps, ohne Fehler.',
  'Done with hints or mistakes.':
    'Geschafft, mit Tipps oder Fehlern.',
  'Done after a restart.':
    'Geschafft nach einem Neustart.',
  'Replay the lesson to raise your stars. Your best run counts.':
    'Wiederhole die Lektion, um mehr Sterne zu holen. Dein bester Versuch zählt.',
  "Didn't catch that. **Right-click** the squares you think are right (long-press on mobile). Stuck? Tap **Hint**.":
    'Das habe ich nicht verstanden. Mach einen **Rechtsklick** auf die Felder, die du für richtig hältst (am Handy lange drücken). Kommst du nicht weiter? Tippe auf **Tipp**.',
  'Got it': 'Verstanden',
  'Next Lesson': 'Nächste Lektion',
  'Play again': 'Nochmal spielen',
  'Game Review': 'Partieanalyse',
  'Coming soon': 'Bald verfügbar',
  'More lessons coming soon': 'Weitere Lektionen folgen bald',
  Skip: 'Überspringen',
  'Your opponent': 'Dein Gegenüber',
  'Meet Pawny': 'Das ist Pawny',
  correct: 'richtig',
  pts: 'Pkt.',
  'Pass mark': 'Bestehensgrenze',
  'First try': 'Beim ersten Versuch',
  'Missed or retried': 'Verfehlt oder wiederholt',
  'Draw?': 'Remis?',
  'Undo?': 'Rückgängig?',
  'Resign?': 'Aufgeben?',
  'Take Back': 'Zug zurücknehmen',
  'Outposty has more to say': 'Outposty hat noch mehr zu sagen',
  'Unlock unlimited chat with your AI coach': 'Schalte unbegrenzten Chat mit deinem KI-Coach frei',

  // Opste poruke trenera (util.ts)
  'Nice — keep going!': 'Gut, weiter so!',
  'Good move!': 'Guter Zug!',
  "That's it!": 'Genau!',
  'Keep it up!': 'Weiter so!',
  'Well played!': 'Gut gespielt!',
  'Sharp!': 'Präzise!',
  'Not quite — try again.': 'Nicht ganz. Versuch es nochmal.',
  "Close, but that's not it.": 'Knapp, aber das ist es nicht.',
  'Give it another shot.': 'Versuch es nochmal.',
  'Not this time — look again.': 'Diesmal nicht. Schau nochmal hin.',
  "Almost — that's not the square.": 'Fast. Das ist nicht das richtige Feld.',
  "Here's some help — take a look at the board!": 'Ein kleiner Tipp: Schau aufs Brett!',
  "I've marked the move for you — check the board!": 'Ich habe dir den Zug markiert. Schau aufs Brett!',
  'Look at the board, I highlighted it for you.': 'Schau aufs Brett, ich habe es dir hervorgehoben.',
  'Here you go — follow the arrow!': 'Bitte schön: Folge dem Pfeil!',
  "Take a peek — I've shown you the way.": 'Wirf einen Blick drauf. Ich habe dir den Weg gezeigt.',

  // Poruke iz DailyLessonActivity
  'Try again!': 'Versuch es nochmal!',
  "That's a draw. Let's reset and try again.":
    'Das ist Remis. Wir setzen zurück und versuchen es nochmal.',
  "That's not checkmate yet - try a different move.":
    'Das ist noch kein Schachmatt. Versuch einen anderen Zug.',
  'Promote to a **Queen**.': 'Wandle in eine **Dame** um.',
  "Sure, let's call it a draw.": 'Klar, einigen wir uns auf Remis.',
  "That's the king. You can't capture it, not even here.":
    'Das ist der König. Den kannst du nicht schlagen, nicht einmal hier.',
  "That works, but you've got a stronger piece waiting. Promote to a queen instead.":
    'Das geht, aber eine stärkere Figur wartet auf dich. Wandle lieber in eine Dame um.',
  "That's not the fastest start. From the starting square, you can push two. Get to a queen as fast as you can.":
    'Das ist nicht der schnellste Start. Vom Ausgangsfeld kann der Bauer zwei Felder ziehen. Mach so schnell wie möglich eine Dame.',
  'Just watch this one. Click **{option}** to start.':
    'Schau hier einfach zu. Klicke auf **{option}**, um zu starten.',
  'Just watch for now.': 'Schau vorerst einfach zu.',
  'Nothing to play here, just look at the board.':
    'Hier gibt es nichts zu spielen, schau einfach aufs Brett.',
  '{lead} Click **{next}** to keep going.': '{lead} Klicke auf **{next}**, um weiterzumachen.',
  'Nothing to play here. Click **{next}** to keep going.':
    'Hier gibt es nichts zu spielen. Klicke auf **{next}**, um weiterzumachen.',
  'Time!': 'Jetzt geht’s los!',
  'Play one of the two moves above, or tap it in the chat.':
    'Spiel einen der beiden Züge oben oder tippe ihn im Chat an.',
  'This is a static example — just look at the board and read the text, no need to play. Click Got it and let’s keep learning.':
    'Das ist ein festes Beispiel: Schau einfach aufs Brett und lies den Text, du musst nichts spielen. Klicke auf Verstanden und lass uns weiterlernen.',
  'The right answer: {answer}.': 'Die richtige Antwort: {answer}.',
  "To mark a square: right-click it with your mouse on desktop — or tap it if you're on mobile. Give that a try!":
    'So markierst du ein Feld: am Computer mit der rechten Maustaste anklicken, am Handy antippen. Probier es aus!',
  'To mark a square: right-click it on desktop, or tap it on mobile.':
    'So markierst du ein Feld: am Computer Rechtsklick, am Handy antippen.',
  "Couldn't reach the engine just now. Try Hint again in a moment.":
    'Die Engine war gerade nicht erreichbar. Versuch den Tipp gleich nochmal.',
  'Try {san}. It boxes the king in further before your own king comes up.':
    'Versuch {san}. Damit sperrst du den König weiter ein, bevor dein eigener König nachrückt.',
  "Try {san}. The king's boxed in now - bring your own king up to help.":
    'Versuch {san}. Der König ist jetzt eingesperrt: Hol deinen eigenen König zur Hilfe.',
  "Try {san}. That's checkmate.": 'Versuch {san}. Das ist Schachmatt.',
  'Try {san}. Keep your king in front of the pawn and take the opposition.':
    'Versuch {san}. Halte deinen König vor dem Bauern und nimm die Opposition.',
  "{fallback} I'm out of live explanations for today.":
    '{fallback} Für heute habe ich keine Live-Erklärungen mehr.',
  "You've used **both hints** for this move. Look at the board, you'll spot it.":
    'Du hast für diesen Zug **beide Tipps** genutzt. Schau aufs Brett, du findest es.',
};

// Tekstovi lekcija, po id-ju lekcije.
const LESSONS_DE: Record<string, Record<string, string>> = {
  // Lessons Day 1
  'l1-d1-rook': {
    'Rook: How the Rook Moves': 'Der Turm: So zieht der Turm',
    'The rook moves in **straight lines**: left, right, up and down. As far as it likes. It can **never jump** over another piece.':
      'Der Turm zieht in **geraden Linien**: nach links, rechts, oben und unten. So weit er will. Er kann **nie über eine andere Figur springen**.',
    'Capture all three pawns': 'Schlag alle drei Bauern',
    'Your rook is on a4. Slide it **sideways** and capture every pawn on the row.':
      'Dein Turm steht auf a4. Schieb ihn **zur Seite** und schlag jeden Bauern auf der Reihe.',
    'Good. **Keep going.**': 'Gut. **Weiter so.**',
    'All pawns gone. The rook owns the **whole row**.': 'Alle Bauern weg. Der Turm beherrscht die **ganze Reihe**.',
    'The rook moves **straight only**: left, right, up or down.':
      'Der Turm zieht **nur geradeaus**: nach links, rechts, oben oder unten.',
    'Now capture going up the board': 'Jetzt schlag nach oben',
    'Same rook, new direction. Climb the **d-file** and take both pawns.':
      'Gleicher Turm, neue Richtung. Zieh die **d-Linie** hinauf und schlag beide Bauern.',
    "That's it. **One more.**": 'Genau. **Noch einer.**',
    'The rook goes **up and down** too.': 'Der Turm zieht auch **nach oben und unten**.',
    "The rook can't jump. Take the **closest pawn** first.":
      'Der Turm kann nicht springen. Schlag zuerst den **nächsten Bauern**.',
    'Mix it up: sideways, up and down': 'Gemischt: zur Seite, nach oben und unten',
    'Four pawns this time. Use **both directions** to collect them all.':
      'Diesmal vier Bauern. Nutze **beide Richtungen**, um alle einzusammeln.',
    'Good. **Next pawn.**': 'Gut. **Nächster Bauer.**',
    'Four for four. You move the rook in **every direction** now.':
      'Vier von vier. Jetzt ziehst du den Turm in **alle Richtungen**.',
    "Straight lines only. Find a pawn on the rook's **row or column**.":
      'Nur gerade Linien. Such einen Bauern auf der **Reihe oder Linie** des Turms.',
    "One move. It's checkmate. Find it.": 'Ein Zug. Es ist Schachmatt. Finde ihn.',
    'The black king is trapped behind **its own pawns**. One rook move ends the game.':
      'Der schwarze König ist hinter **seinen eigenen Bauern** gefangen. Ein Turmzug beendet die Partie.',
    "Checkmate. 🎉 You know how the rook moves. That's a **real start**.":
      'Schachmatt. 🎉 Du weißt, wie der Turm zieht. Das ist ein **echter Anfang**.',
    "The king can't breathe behind its own pawns. Take the **back rank**.":
      'Der König bekommt hinter seinen eigenen Bauern keine Luft. Nimm die **Grundreihe**.',
    'White to play: mate in 1': 'Weiß am Zug: Matt in 1',
    'Same idea as before. The **back rank** is wide open.':
      'Gleiche Idee wie vorhin. Die **Grundreihe** ist weit offen.',
    'Checkmate. **One down.**': 'Schachmatt. **Eins geschafft.**',
    'Look at the open **d-file** and the black back rank.':
      'Schau dir die offene **d-Linie** und die schwarze Grundreihe an.',
    'White to play: mate in 2': 'Weiß am Zug: Matt in 2',
    'You have two rooks on the d-file. **Give the first one away** to open the door.':
      'Du hast zwei Türme auf der d-Linie. **Opfere den ersten**, um die Tür zu öffnen.',
    'Now **finish it**.': 'Jetzt **mach es fertig**.',
    'A **rook sacrifice** into mate. Clean.': 'Ein **Turmopfer**, das ins Matt führt. Sauber.',
    'Sacrifice on **d8** first. The second rook delivers mate.':
      'Opfere zuerst auf **d8**. Der zweite Turm setzt matt.',
    'Black to play: win a piece': 'Schwarz am Zug: Gewinne eine Figur',
    'You are Black now. Both your rooks look down the e-file. **Count the attackers.**':
      'Jetzt spielst du Schwarz. Beide Türme zielen die e-Linie hinunter. **Zähl die Angreifer.**',
    'Good. Now **take it back**.': 'Gut. Jetzt **schlag zurück**.',
    'A **whole knight** up.': 'Ein **ganzer Springer** mehr.',
    'Stack your rooks on the e-file and take on **e2** twice.':
      'Verdopple deine Türme auf der e-Linie und schlag zweimal auf **e2**.',
    'Black to play: mate in 2': 'Schwarz am Zug: Matt in 2',
    'The white king is stuck on the **back rank** and your pawn on h3 covers g2.':
      'Der weiße König steckt auf der **Grundreihe** fest, und dein Bauer auf h3 deckt g2.',
    'He blocked. Now **take it**.': 'Er hat dazwischengezogen. Jetzt **schlag**.',
    'Checkmate. The **back rank** strikes again.': 'Schachmatt. Das **Grundreihenmatt** schlägt wieder zu.',
    'Bring your rook to the **first rank** with check.': 'Bring deinen Turm mit Schach auf die **erste Reihe**.',
    'Two rooks, no king needed. Push the black king up **one rank at a time**.':
      'Zwei Türme, kein König nötig. Drück den schwarzen König **Reihe für Reihe** nach oben.',
    'Now the **other rook** finishes it.': 'Jetzt macht der **andere Turm** es fertig.',
    'That is a **ladder mate**. Five puzzles, five solved. The rook is yours.':
      'Das ist ein **Treppenmatt**. Fünf Aufgaben, fünf gelöst. Den Turm hast du drauf.',
    'Check with one rook to push the king up, then **mate with the other**.':
      'Gib mit einem Turm Schach, um den König hochzudrücken, dann **setz mit dem anderen matt**.',
    'You mastered the rook today. Come back tomorrow for the next lesson!':
      'Heute hast du den Turm gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 2
  'l1-d2-bishop': {
    'Bishop: How the Bishop Moves': 'Der Läufer: So zieht der Läufer',
    'The bishop moves **diagonally**, in all four corner directions. As far as it likes. It can **never jump** over another piece.':
      'Der Läufer zieht **schräg**, in alle vier Richtungen zu den Ecken. So weit er will. Er kann **nie über eine andere Figur springen**.',
    'Capture all three pawns': 'Schlag alle drei Bauern',
    'Your bishop is on a1. Slide it along the **diagonal** and capture every pawn in its path.':
      'Dein Läufer steht auf a1. Schieb ihn die **Diagonale** entlang und schlag jeden Bauern auf seinem Weg.',
    'Good. **Keep going.**': 'Gut. **Weiter so.**',
    'All pawns gone. One **diagonal**, three captures.': 'Alle Bauern weg. Eine **Diagonale**, drei Schlagzüge.',
    'The bishop moves **diagonally only**, like a slanted line.':
      'Der Läufer zieht **nur schräg**, wie eine schiefe Linie.',
    'Now capture along the other diagonal': 'Jetzt schlag auf der anderen Diagonale',
    'Same bishop, opposite corner. Climb the diagonal from **h1** and take both pawns.':
      'Gleicher Läufer, gegenüberliegende Ecke. Zieh die Diagonale ab **h1** hinauf und schlag beide Bauern.',
    "That's it. **One more.**": 'Genau. **Noch einer.**',
    'The bishop goes diagonally in **every direction**.': 'Der Läufer zieht schräg in **alle Richtungen**.',
    "The bishop can't jump. Take the **closest pawn** first.":
      'Der Läufer kann nicht springen. Schlag zuerst den **nächsten Bauern**.',
    'Mix it up: zigzag across the diagonals': 'Gemischt: Zickzack über die Diagonalen',
    'Three pawns, different directions. **Zigzag** across the board to collect them all.':
      'Drei Bauern, verschiedene Richtungen. Zieh im **Zickzack** übers Brett, um alle einzusammeln.',
    'Good. **Next pawn.**': 'Gut. **Nächster Bauer.**',
    'Three for three. You move the bishop in **every direction** now.':
      'Drei von drei. Jetzt ziehst du den Läufer in **alle Richtungen**.',
    'Diagonals only. Find a pawn on one of the **four diagonals**.':
      'Nur Diagonalen. Such einen Bauern auf einer der **vier Diagonalen**.',
    "One move. It's checkmate. Find it.": 'Ein Zug. Es ist Schachmatt. Finde ihn.',
    'The black king is trapped in the corner by **its own pawns**. Your king cuts off the escape. One bishop move ends it.':
      'Der schwarze König ist in der Ecke von **seinen eigenen Bauern** gefangen. Dein König schneidet die Flucht ab. Ein Läuferzug beendet es.',
    "Checkmate. 🎉 You know how the bishop moves. That's a **real start**.":
      'Schachmatt. 🎉 Du weißt, wie der Läufer zieht. Das ist ein **echter Anfang**.',
    "The king can't breathe in the corner. **Take the pawn.**":
      'Der König bekommt in der Ecke keine Luft. **Schlag den Bauern.**',
    'White to play: mate in 1': 'Weiß am Zug: Matt in 1',
    'Same idea as before. Find the **diagonal** into the knight.':
      'Gleiche Idee wie vorhin. Finde die **Diagonale** zum Springer.',
    'Checkmate. **One down.**': 'Schachmatt. **Eins geschafft.**',
    'Look at both bishops. One of them reaches **d4** with mate.':
      'Schau dir beide Läufer an. Einer von ihnen erreicht **d4** mit Matt.',
    'Two bishops, one king with **nowhere to go**.': 'Zwei Läufer, ein König **ohne Ausweg**.',
    'Checkmate. **Two down.**': 'Schachmatt. **Zwei geschafft.**',
    'The king on g8 is boxed in. Find the **check that ends it**.':
      'Der König auf g8 ist eingesperrt. Finde das **Schach, das es beendet**.',
    'The bishop has a **long, clear diagonal** into the black camp.':
      'Der Läufer hat eine **lange, freie Diagonale** ins schwarze Lager.',
    'Checkmate. Three puzzles, three solved. The **bishop** is yours.':
      'Schachmatt. Drei Aufgaben, drei gelöst. Den **Läufer** hast du drauf.',
    'Follow the long diagonal all the way to **f6**.': 'Folge der langen Diagonale bis nach **f6**.',
    'You mastered the bishop today. Come back tomorrow for the next lesson!':
      'Heute hast du den Läufer gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 3
  'l1-d3-king': {
    'King: How the King Moves': 'Der König: So zieht der König',
    'The King moves **one square** at a time, in any direction. Up, down, left, right or diagonal. It can **never move into danger**.':
      'Der König zieht immer **ein Feld**, in jede Richtung. Nach oben, unten, links, rechts oder schräg. Er darf sich **nie in Gefahr begeben**.',
    'Collect the pawns': 'Sammle die Bauern ein',
    'Your King is on d4. Step **one square at a time** to capture the pawns to the right.':
      'Dein König steht auf d4. Geh **Feld für Feld**, um die Bauern rechts zu schlagen.',
    'Good. **Keep going.**': 'Gut. **Weiter so.**',
    'All pawns gone, **one step at a time**.': 'Alle Bauern weg, **Schritt für Schritt**.',
    'The King moves only **one square** at a time. Follow the arrows.':
      'Der König zieht immer nur **ein Feld**. Folge den Pfeilen.',
    'Up and sideways': 'Nach oben und zur Seite',
    'Same King, new directions. Step **forward**, then **sideways**. Either pawn first.':
      'Gleicher König, neue Richtungen. Geh **nach vorn**, dann **zur Seite**. Mit welchem Bauern du anfängst, ist egal.',
    'The King walks forward and sideways. **One square, any direction.**':
      'Der König geht nach vorn und zur Seite. **Ein Feld, jede Richtung.**',
    'Mix: all 8 directions': 'Gemischt: alle 8 Richtungen',
    'Now mix it up: diagonal, sideways and straight. Find the **fastest route** to all three pawns.':
      'Jetzt gemischt: schräg, seitlich und gerade. Finde den **schnellsten Weg** zu allen drei Bauern.',
    'Good. **Next pawn.**': 'Gut. **Nächster Bauer.**',
    'Three directions, three captures. The King goes **anywhere**, one step at a time.':
      'Drei Richtungen, drei Schlagzüge. Der König kommt **überallhin**, Schritt für Schritt.',
    'Stop the pawn': 'Halte den Bauern auf',
    'That pawn is about to promote. **Stop it with your King.** Two moves.':
      'Dieser Bauer wandelt gleich um. **Halte ihn mit deinem König auf.** Zwei Züge.',
    'Your King **catches the pawn**.': 'Dein König **holt den Bauern ein**.',
    'Chase the pawn. Move your King **one square closer**.':
      'Jag den Bauern. Bring deinen König **ein Feld näher**.',
    'Castle king-side': 'Kurze Rochade',
    'Small castling is a special king move 👑. The king moves **2 squares toward the rook**, then the rook jumps next to the king.':
      'Die kurze Rochade ist ein besonderer Königszug 👑. Der König zieht **2 Felder in Richtung Turm**, dann springt der Turm neben den König.',
    'That is **king-side castling**, or small castling. It keeps the king safe and brings the rook into the game faster.':
      'Das ist die **kurze Rochade**, auf dem Königsflügel. Sie bringt den König in Sicherheit und den Turm schneller ins Spiel.',
    "Move your King **two squares** toward the rook. That's castling.":
      'Zieh deinen König **zwei Felder** in Richtung Turm. Das ist die Rochade.',
    "Let's learn castling": 'Lernen wir die Rochade',
    "Time to learn **castling**, the king's favorite move.":
      'Zeit, die **Rochade** zu lernen, den Lieblingszug des Königs.',
    'Castling helps keep your **king safe**': 'Die Rochade bringt deinen **König in Sicherheit**',
    'It **connects your rooks** and improves your position':
      'Sie **verbindet deine Türme** und verbessert deine Stellung',
    'It is one of the **most important moves** in chess opening strategy':
      'Sie ist einer der **wichtigsten Züge** in der Eröffnungsstrategie',
    "Let's go!": 'Los geht’s!',
    'Castle queen-side': 'Lange Rochade',
    'Big castling works the same way, on the other side of the board. Grab the king and move it **two squares toward the rook**. King e1 to **c1**, rook a1 to **d1**. This is queen-side castling, or big castling.':
      'Die lange Rochade funktioniert genauso, auf der anderen Seite des Bretts. Nimm den König und zieh ihn **zwei Felder in Richtung Turm**. König von e1 nach **c1**, Turm von a1 nach **d1**. Das ist die lange Rochade, auf dem Damenflügel.',
    'Both castles done. **King lesson complete.** See you tomorrow.':
      'Beide Rochaden geschafft. **Königslektion abgeschlossen.** Bis morgen.',
    'Move your King **two squares** toward the a1 rook.':
      'Zieh deinen König **zwei Felder** in Richtung des Turms auf a1.',
    "Let's learn queen-side castling": 'Lernen wir die lange Rochade',
    'This is **big castling**. Same idea, other side of the board.':
      'Das ist die **lange Rochade**. Gleiche Idee, andere Seite des Bretts.',
    'The king still moves just **two squares**': 'Der König zieht wieder nur **zwei Felder**',
    'This time it moves toward the **a1 rook**': 'Diesmal geht es in Richtung des **Turms auf a1**',
    'The rook lands right next to the king, on **d1**': 'Der Turm landet direkt neben dem König, auf **d1**',
    'You mastered the king today. Come back tomorrow for the next lesson!':
      'Heute hast du den König gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 4
  'l1-d4-knight': {
    'Knight: How the Knight Moves': 'Der Springer: So zieht der Springer',
    "The Knight moves in an **L-shape**: 2 squares in one direction, then 1 to the side. It's the **only piece that can jump** over other pieces.":
      'Der Springer zieht in **L-Form**: 2 Felder in eine Richtung, dann 1 zur Seite. Er ist die **einzige Figur, die springen kann**, über andere Figuren hinweg.',
    'Collect the pawns': 'Sammle die Bauern ein',
    'Your Knight is on d4. Jump to each pawn. The L-shape can face **any of 8 directions**.':
      'Dein Springer steht auf d4. Spring zu jedem Bauern. Das L kann in **jede der 8 Richtungen** zeigen.',
    "That's it. **Two squares, then one** to the side.": 'Genau. **Zwei Felder, dann eins** zur Seite.',
    "Same **L-shape** every time. Two squares, then one. That's the Knight's signature.":
      'Immer das gleiche **L**. Zwei Felder, dann eins. Das ist das Markenzeichen des Springers.',
    'The Knight moves in an **L-shape**: two squares, then one to the side. Follow the arrows.':
      'Der Springer zieht in **L-Form**: zwei Felder, dann eins zur Seite. Folge den Pfeilen.',
    'Find the safe square': 'Finde das sichere Feld',
    'Every square around the Knight looks blocked. Find the **safe square** anyway.':
      'Jedes Feld um den Springer sieht blockiert aus. Finde trotzdem das **sichere Feld**.',
    'The Knight ignores traffic. It **jumps over everything**. No other piece can.':
      'Den Springer stört kein Stau. Er **springt über alles**. Keine andere Figur kann das.',
    'Zigzag across the board': 'Im Zickzack übers Brett',
    'Now the Knight zigzags. Every capture faces a **different direction**.':
      'Jetzt zieht der Springer im Zickzack. Jeder Schlagzug geht in eine **andere Richtung**.',
    "That's it. A **new direction** every jump.": 'Genau. Bei jedem Sprung eine **neue Richtung**.',
    'The Knight zigzags like no other piece. The L-shape works in **8 directions**.':
      'Der Springer zieht im Zickzack wie keine andere Figur. Das L funktioniert in **8 Richtungen**.',
    "The Knight's march": 'Der Marsch des Springers',
    'The Knight starts in the corner. Guide it **across the board**. Four captures.':
      'Der Springer startet in der Ecke. Führ ihn **übers Brett**. Vier Schlagzüge.',
    'The Knight **keeps marching**.': 'Der Springer **marschiert weiter**.',
    "Corner to corner. 🐴 You've got the **L-shape** down.": 'Von Ecke zu Ecke. 🐴 Das **L** hast du drauf.',
    'Follow the L: two squares then one, or **one then two**. Follow the arrows.':
      'Folge dem L: zwei Felder, dann eins, oder **eins, dann zwei**. Folge den Pfeilen.',
    'Single capture: warm up': 'Ein Schlagzug: Aufwärmen',
    'Test time. **Take the pawn** with the Knight.': 'Testzeit. **Schlag den Bauern** mit dem Springer.',
    'Got it. **Warm-up done.**': 'Geschafft. **Aufwärmen erledigt.**',
    "That's not an **L-shape**. Follow the arrows to where the Knight can land.":
      'Das ist kein **L**. Folge den Pfeilen dorthin, wo der Springer landen kann.',
    'Two captures in sequence': 'Zwei Schlagzüge hintereinander',
    'Two pawns this time. **Plan your route.**': 'Diesmal zwei Bauern. **Plane deinen Weg.**',
    'Good. **One more.**': 'Gut. **Noch einer.**',
    'Both pawns. **Route planned right.**': 'Beide Bauern. **Weg richtig geplant.**',
    'Find the fork': 'Finde die Gabel',
    'One move. Find the **Knight fork**: one jump, two targets.':
      'Ein Zug. Finde die **Springergabel**: ein Sprung, zwei Ziele.',
    "King and Rook, both attacked. That's a **fork**. 🐴 Knight lesson done, see you tomorrow.":
      'König und Turm, beide angegriffen. Das ist eine **Gabel**. 🐴 Springerlektion abgeschlossen, bis morgen.',
    'You mastered the knight today. Come back tomorrow for the next lesson!':
      'Heute hast du den Springer gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 5
  'l1-d5-queen': {
    'Queen: How the Queen Moves': 'Die Dame: So zieht die Dame',
    "The Queen is the **most powerful piece** on the board. She moves straight and diagonally, in all 8 directions, as far as she likes. She's the **Rook and Bishop combined**.":
      'Die Dame ist die **stärkste Figur** auf dem Brett. Sie zieht geradeaus und schräg, in alle 8 Richtungen, so weit sie will. Sie ist **Turm und Läufer in einem**.',
    'Wrong pawn. Capture them in an order that lets you take **every pawn in a row**, all the way to the end. Think again ;)':
      'Falscher Bauer. Schlag sie in einer Reihenfolge, mit der du **alle Bauern nacheinander** nehmen kannst, bis zum Ende. Denk nochmal nach ;)',
    'Collect the pawns': 'Sammle die Bauern ein',
    'Every move must **capture a pawn**. Plan the route ahead.':
      'Jeder Zug muss **einen Bauern schlagen**. Plane den Weg im Voraus.',
    'Straight line. **Good.**': 'Gerade Linie. **Gut.**',
    "The Queen moves straight: left, right, up, down. **Like a Rook**, and that's only half of her.":
      'Die Dame zieht geradeaus: links, rechts, oben, unten. **Wie ein Turm**, und das ist nur die Hälfte ihres Könnens.',
    'The Queen moves **straight or diagonally**. Every move must capture a pawn, so plan ahead.':
      'Die Dame zieht **geradeaus oder schräg**. Jeder Zug muss einen Bauern schlagen, also plane voraus.',
    'Collect the pawns diagonally': 'Sammle die Bauern schräg ein',
    'Good. **Diagonal** power.': 'Gut. Die Kraft der **Diagonale**.',
    'The Queen also moves diagonally, **like a Bishop**. Queen = Rook + Bishop.':
      'Die Dame zieht auch schräg, **wie ein Läufer**. Dame = Turm + Läufer.',
    'The Queen moves **straight or diagonally**. Check the highlighted squares.':
      'Die Dame zieht **geradeaus oder schräg**. Schau dir die markierten Felder an.',
    'Mix: every direction': 'Gemischt: alle Richtungen',
    "Any direction. **That's the Queen.**": 'Jede Richtung. **Das ist die Dame.**',
    'Straight and diagonal, **every direction**. No piece does more.':
      'Gerade und schräg, **alle Richtungen**. Keine Figur kann mehr.',
    "The Queen's reign": 'Die Herrschaft der Dame',
    'The Queen starts in the corner. Guide her **across the board**. Every move must capture a pawn.':
      'Die Dame startet in der Ecke. Führ sie **übers Brett**. Jeder Zug muss einen Bauern schlagen.',
    'Onward, **Your Majesty**.': 'Vorwärts, **Eure Majestät**.',
    "Up, down, sideways, diagonal. 👑 You've got the **most powerful piece** down.":
      'Hoch, runter, zur Seite, schräg. 👑 Die **stärkste Figur** hast du drauf.',
    'The Queen moves **straight or diagonally**. Follow the arrows.':
      'Die Dame zieht **geradeaus oder schräg**. Folge den Pfeilen.',
    'Checkmate in one': 'Matt in einem Zug',
    'Test time, real game. White to play and **checkmate in one**.':
      'Testzeit, echte Partie. Weiß am Zug setzt **in einem Zug matt**.',
    'Checkmate. **Well spotted.**': 'Schachmatt. **Gut gesehen.**',
    "That's not a **Queen move**. Follow the arrows to where she can go.":
      'Das ist kein **Damenzug**. Folge den Pfeilen dorthin, wo sie hinkann.',
    'Find the checkmate': 'Finde das Schachmatt',
    'Black to move. Find **mate in one** with the Queen.':
      'Schwarz am Zug. Finde das **Matt in einem Zug** mit der Dame.',
    'Checkmate. The **Queen delivers**.': 'Schachmatt. Die **Dame liefert**.',
    "The Queen's triumph": 'Der Triumph der Dame',
    'This is a real game. White to play, **checkmate in one**. Yes, really.':
      'Das ist eine echte Partie. Weiß am Zug, **Matt in einem Zug**. Ja, wirklich.',
    'Checkmate. 👑 **Queen lesson done.** See you tomorrow.':
      'Schachmatt. 👑 **Damenlektion abgeschlossen.** Bis morgen.',
    'You mastered the queen today. Come back tomorrow for the next lesson!':
      'Heute hast du die Dame gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 6
  'l1-d6-pawn': {
    'Pawn: Small but Mighty': 'Der Bauer: klein, aber oho',
    'The Pawn is the **only piece that can never move backward**. It also has a few **secret rules**. Here they are.':
      'Der Bauer ist die **einzige Figur, die nie rückwärts ziehen kann**. Außerdem hat er ein paar **geheime Regeln**. Hier sind sie.',
    'Move the pawn forward': 'Zieh den Bauern vor',
    "This pawn isn't on its starting square. Move it **forward**.":
      'Dieser Bauer steht nicht auf seinem Ausgangsfeld. Zieh ihn **nach vorn**.',
    "Right. **One square forward** is the pawn's everyday move.":
      'Richtig. **Ein Feld vor** ist der Alltagszug des Bauern.',
    'Only **one square**. This pawn left its starting square, so the two-square bonus is gone.':
      'Nur **ein Feld**. Dieser Bauer hat sein Ausgangsfeld verlassen, also gibt es den Doppelschritt nicht mehr.',
    'Pawn Movement': 'So zieht der Bauer',
    "The Pawn moves **straight ahead**. There's a twist, depending on where it stands.":
      'Der Bauer zieht **geradeaus nach vorn**. Mit einem Kniff, je nachdem, wo er steht.',
    'Normally, it moves just **one square** forward': 'Normalerweise zieht er nur **ein Feld** vor',
    'From its **starting square**, it gets a bonus: **one or two squares**, just this once':
      'Von seinem **Ausgangsfeld** bekommt er einen Bonus: **ein oder zwei Felder**, nur dieses eine Mal',
    "After that first move, it's **always one square** forever":
      'Nach diesem ersten Zug ist es **immer ein Feld**, für immer',
    "Got it, let's go!": 'Verstanden, los geht’s!',
    'Use the bonus: jump two': 'Nutze den Bonus: zwei Felder',
    "This pawn hasn't moved yet. Jump it forward **two squares**.":
      'Dieser Bauer hat noch nicht gezogen. Zieh ihn **zwei Felder** vor.',
    'Two squares at once. That bonus works **only once**.':
      'Zwei Felder auf einmal. Dieser Bonus gilt **nur einmal**.',
    'Jump **two squares**. This pawn is still on its starting square.':
      'Zieh **zwei Felder**. Dieser Bauer steht noch auf seinem Ausgangsfeld.',
    'Find the pawn that can move': 'Finde den Bauern, der ziehen kann',
    "Three pawns are stuck and can't move. Find the **free pawn** and move it.":
      'Drei Bauern stecken fest und können nicht ziehen. Finde den **freien Bauern** und zieh ihn.',
    'One square or two, both work. You found the **free pawn**.':
      'Ein Feld oder zwei, beides geht. Du hast den **freien Bauern** gefunden.',
    'This pawn is **blocked**: an enemy piece stands right in front of it. Try another pawn.':
      'Dieser Bauer ist **blockiert**: Direkt vor ihm steht eine gegnerische Figur. Versuch einen anderen Bauern.',
    'Capture both pawns': 'Schlag beide Bauern',
    'Capture **diagonally** right, then diagonally left.':
      'Schlag **schräg** nach rechts, dann schräg nach links.',
    'Good. Now capture diagonally to the **other side**.':
      'Gut. Jetzt schlag schräg zur **anderen Seite**.',
    "Left and right, diagonally. That's the pawn's **only way to attack**.":
      'Links und rechts, schräg. Das ist die **einzige Art, wie der Bauer angreift**.',
    "The Pawn can't capture straight ahead. It captures **diagonally**. Check the highlighted squares.":
      'Der Bauer kann nicht geradeaus schlagen. Er schlägt **schräg**. Schau dir die markierten Felder an.',
    'How the Pawn Captures': 'So schlägt der Bauer',
    'The Pawn moves straight, but **captures diagonally**.':
      'Der Bauer zieht geradeaus, **schlägt aber schräg**.',
    'It can capture **one square diagonally forward**, left or right':
      'Er kann **ein Feld schräg nach vorn** schlagen, links oder rechts',
    'It can **never** capture straight ahead': 'Er kann **nie** geradeaus schlagen',
    'No target, no diagonal move. It steps diagonally **only onto an enemy piece**':
      'Kein Ziel, kein schräger Zug. Schräg zieht er **nur auf eine gegnerische Figur**',
    'Show me!': 'Zeig’s mir!',
    'Find the en passant capture': 'Finde das Schlagen en passant',
    'A black pawn just jumped from h7 to h5. **Now or never**: only one of your pawns can capture it en passant. Which one?':
      'Ein schwarzer Bauer ist gerade von h7 nach h5 gezogen. **Jetzt oder nie**: Nur einer deiner Bauern kann ihn en passant schlagen. Welcher?',
    "g5×h6. The pawn on h5 is gone and yours lands on h6. That's **en passant**, the strangest move in chess.":
      'g5×h6. Der Bauer auf h5 ist weg und deiner landet auf h6. Das ist **en passant**, der seltsamste Zug im Schach.',
    'This pawn is blocked. En passant only works for the pawn **right beside** the black pawn that just jumped.':
      'Dieser Bauer ist blockiert. En passant geht nur mit dem Bauern **direkt neben** dem schwarzen Bauern, der gerade gezogen hat.',
    'En Passant: the Secret Capture': 'En passant: der geheime Schlagzug',
    "The pawn's strangest rule: a **capture nobody expects**.":
      'Die seltsamste Regel des Bauern: ein **Schlagzug, mit dem niemand rechnet**.',
    'If an enemy pawn jumps **two squares** and lands right beside yours, you can capture it **as if it only moved one**':
      'Wenn ein gegnerischer Bauer **zwei Felder** zieht und direkt neben deinem landet, kannst du ihn schlagen, **als wäre er nur eins gezogen**',
    'You can only do this **immediately**, on your very next move':
      'Das geht nur **sofort**, direkt mit deinem nächsten Zug',
    'Wait even one move and the chance is **gone forever**':
      'Wartest du auch nur einen Zug, ist die Chance **für immer weg**',
    'Got it!': 'Verstanden!',
    'Promote to a Queen': 'Wandle in eine Dame um',
    'The pawn is one step from transforming. Move it to the **last rank** and choose a Queen.':
      'Der Bauer ist einen Schritt von der Verwandlung entfernt. Zieh ihn auf die **letzte Reihe** und wähle die Dame.',
    'Pawn to Queen. ♟️→♛ From the **weakest piece to the strongest** in one move.':
      'Vom Bauern zur Dame. ♟️→♛ Von der **schwächsten zur stärksten Figur** in einem Zug.',
    "Good, that's a legal move. Still, the **Queen** is always the strongest choice. Promote to a Queen.":
      'Gut, das ist ein legaler Zug. Trotzdem ist die **Dame** immer die stärkste Wahl. Wandle in eine Dame um.',
    'The Pawn only moves forward. Get it to the **last rank**.':
      'Der Bauer zieht nur vorwärts. Bring ihn auf die **letzte Reihe**.',
    "Promotion: The Pawn's Transformation": 'Umwandlung: die Verwandlung des Bauern',
    'When a pawn reaches the last rank, it **transforms** into a new piece.':
      'Wenn ein Bauer die letzte Reihe erreicht, **verwandelt** er sich in eine neue Figur.',
    'You can choose: **Queen**, Rook, Bishop, or Knight':
      'Du kannst wählen: **Dame**, Turm, Läufer oder Springer',
    "⭐ Almost always choose the **Queen**. She's the most powerful":
      '⭐ Wähle fast immer die **Dame**. Sie ist die stärkste',
    'This is how the weakest piece becomes the strongest, in a single move':
      'So wird die schwächste Figur zur stärksten, in einem einzigen Zug',
    "Let's try it!": 'Probieren wir’s!',
    'How far can it go?': 'Wie weit kann er ziehen?',
    "Test time. Each puzzle checks one rule. This pawn isn't on e2. **How far** can it go?":
      'Testzeit. Jede Aufgabe prüft eine Regel. Dieser Bauer steht nicht auf e2. **Wie weit** kann er ziehen?',
    'Right. **One square.**': 'Richtig. **Ein Feld.**',
    'This pawn is not on its starting square. The bonus only works from **e2 or e7**. From here, one square.':
      'Dieser Bauer steht nicht auf seinem Ausgangsfeld. Der Bonus gilt nur von **e2 oder e7** aus. Von hier aus ein Feld.',
    'Find the capture': 'Finde den Schlagzug',
    'This pawn is blocked straight ahead. It can still **capture diagonally**.':
      'Dieser Bauer ist nach vorn blockiert. Er kann trotzdem **schräg schlagen**.',
    'Diagonal capture. The **only way** a pawn attacks.':
      'Schräg geschlagen. Die **einzige Art**, wie ein Bauer angreift.',
    "The Pawn can't capture straight ahead. Capturing is **always diagonal**.":
      'Der Bauer kann nicht geradeaus schlagen. Geschlagen wird **immer schräg**.',
    'En passant: now or never': 'En passant: jetzt oder nie',
    'The black pawn just jumped from e7 to e5. Your pawn on d5 is blocked. **En passant** is the only option.':
      'Der schwarze Bauer ist gerade von e7 nach e5 gezogen. Dein Bauer auf d5 ist blockiert. **En passant** ist die einzige Möglichkeit.',
    'd5×e6. The black pawn disappears and yours lands behind it. **En passant**, caught in the act.':
      'd5×e6. Der schwarze Bauer verschwindet und deiner landet dahinter. **En passant**, auf frischer Tat ertappt.',
    'd6 is blocked. Look at the black pawn on **e5**. It just jumped two squares.':
      'd6 ist blockiert. Schau dir den schwarzen Bauern auf **e5** an. Er ist gerade zwei Felder gezogen.',
    'One step from transformation': 'Einen Schritt vor der Verwandlung',
    'The pawn is on d7, **one step** from becoming a Queen.':
      'Der Bauer steht auf d7, **einen Schritt** davon entfernt, eine Dame zu werden.',
    'Promoted. ♟️ **Pawn lesson done.** See you tomorrow.':
      'Umgewandelt. ♟️ **Bauernlektion abgeschlossen.** Bis morgen.',
    'The Pawn only moves forward. Get it to the **last rank** and choose your piece.':
      'Der Bauer zieht nur vorwärts. Bring ihn auf die **letzte Reihe** und wähle deine Figur.',
    'You mastered the pawn today. Come back tomorrow for the next lesson!':
      'Heute hast du den Bauern gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 7
  'l1-d7-history': {
    'The History of Chess': 'Die Geschichte des Schachs',
    'Chess History Time': 'Zeit für Schachgeschichte',
    'Meet the game itself. A few **facts from history**, then a quick **board challenge**.':
      'Lerne das Spiel selbst kennen. Ein paar **Fakten aus der Geschichte**, dann eine kurze **Aufgabe am Brett**.',
    'Question 1: Origin of Chess': 'Frage 1: Der Ursprung des Schachs',
    'Where did chess **originate**?': 'Wo ist Schach **entstanden**?',
    China: 'China',
    Persia: 'Persien',
    India: 'Indien',
    Egypt: 'Ägypten',
    'Chess traces back to **India**, where a game called **Chaturanga** appeared around the 6th century, during the Gupta Empire. From India it spread to Persia, then to the Arab world and Europe.':
      'Schach stammt aus **Indien**, wo um das 6. Jahrhundert, zur Zeit des Gupta-Reichs, ein Spiel namens **Chaturanga** entstand. Von Indien verbreitete es sich nach Persien, dann in die arabische Welt und nach Europa.',
    'Chess traces back to **India**, around the 6th century, as a game called Chaturanga.':
      'Schach stammt aus **Indien**, um das 6. Jahrhundert, als Spiel namens Chaturanga.',
    'Question 2: Original Name': 'Frage 2: Der ursprüngliche Name',
    'What was chess **originally called**?': 'Wie hieß Schach **ursprünglich**?',
    Chaturanga: 'Chaturanga',
    Vizier: 'Wesir',
    Sultania: 'Sultania',
    Shahinshah: 'Shahinshah',
    'In Sanskrit, "chaturanga" means **"four divisions of the army"**: infantry, cavalry, elephants and chariots. Those were the first four types of pieces. Through Persia it reached the Arabs as **"shatranj"**, because Arabic has no "ch" or "ng" sounds.':
      'Auf Sanskrit bedeutet „Chaturanga“ **„vier Teile des Heeres“**: Fußsoldaten, Reiterei, Elefanten und Streitwagen. Das waren die ersten vier Figurenarten. Über Persien kam das Spiel zu den Arabern als **„Schatrandsch“**, weil es im Arabischen die Laute „ch“ und „ng“ nicht gibt.',
    '"Chaturanga" means **"four divisions of the army"** in Sanskrit.':
      '„Chaturanga“ bedeutet auf Sanskrit **„vier Teile des Heeres“**.',
    'Question 3: What Checkmate Really Means': 'Frage 3: Was Schachmatt wirklich bedeutet',
    'What does **"checkmate"** actually mean?': 'Was bedeutet **„Schachmatt“** eigentlich?',
    '"The king has escaped"': '„Der König ist entkommen“',
    '"The king is trapped / has no way out"': '„Der König ist gefangen / hat keinen Ausweg“',
    '"The king is captured"': '„Der König ist geschlagen“',
    '"The king changes places"': '„Der König wechselt den Platz“',
    'It comes from the Persian **"Shah Mat"**: "shah" means king, "mat" means helpless, **trapped, with no escape**. People later read it as "the king is dead". The accurate meaning is a king with no way out. That\'s why the king is never actually captured: the game ends the moment there\'s no escape.':
      'Es kommt vom persischen **„Schah Mat“**: „Schah“ heißt König, „mat“ heißt hilflos, **gefangen, ohne Ausweg**. Später wurde es als „der König ist tot“ verstanden. Die genaue Bedeutung ist ein König ohne Ausweg. Deshalb wird der König nie wirklich geschlagen: Die Partie endet in dem Moment, in dem es keinen Ausweg mehr gibt.',
    '"Shah Mat" means the king is **trapped, with no escape**. That\'s checkmate.':
      '„Schah Mat“ bedeutet, der König ist **gefangen, ohne Ausweg**. Das ist Schachmatt.',
    'Question 4: Number of Squares': 'Frage 4: Anzahl der Felder',
    'How many **squares** does a chessboard have?': 'Wie viele **Felder** hat ein Schachbrett?',
    'The board has 8 rows and 8 columns: 8×8 = **64 squares**, alternating light and dark.':
      'Das Brett hat 8 Reihen und 8 Linien: 8×8 = **64 Felder**, abwechselnd hell und dunkel.',
    'The board has 8×8 = **64 squares**, alternating light and dark.':
      'Das Brett hat 8×8 = **64 Felder**, abwechselnd hell und dunkel.',
    'Question 5: Number of Pieces': 'Frage 5: Anzahl der Figuren',
    'How many **pieces** does each player start with?': 'Mit wie vielen **Figuren** beginnt jede Seite?',
    'Each player starts with 8 pawns and 8 other pieces (2 rooks, 2 knights, 2 bishops, a queen and a king): **16 in total**.':
      'Jede Seite beginnt mit 8 Bauern und 8 weiteren Figuren (2 Türme, 2 Springer, 2 Läufer, eine Dame und ein König): **insgesamt 16**.',
    'Each player starts with **16 pieces**: 8 pawns and 8 others.':
      'Jede Seite beginnt mit **16 Figuren**: 8 Bauern und 8 weiteren.',
    'Question 6: Players in the Earliest Version': 'Frage 6: Spieler in der frühesten Version',
    'How many **players** took part when chess was first invented?':
      'Wie viele **Spieler** nahmen teil, als Schach erfunden wurde?',
    'The earliest known version in India, **Chaturaji** ("four kings"), was played by **four people**, each with an army, moves decided by dice. The two-player game came later.':
      'Die früheste bekannte Version in Indien, **Chaturaji** („vier Könige“), wurde von **vier Personen** gespielt, jede mit einem eigenen Heer, und die Züge wurden ausgewürfelt. Das Spiel zu zweit kam erst später.',
    'The earliest version, Chaturaji ("four kings"), was played by **four people** at once.':
      'Die früheste Version, Chaturaji („vier Könige“), wurde von **vier Personen** gleichzeitig gespielt.',
    'Question 7: Correctly Set Up Board': 'Frage 7: Das richtig aufgestellte Brett',
    'The board is **set up correctly** when:': 'Das Brett ist **richtig aufgestellt**, wenn:',
    "There's a light square in the bottom-left corner": 'Unten links ist ein helles Feld',
    "There's a dark square in the bottom-left corner": 'Unten links ist ein dunkles Feld',
    "It doesn't matter, any square works": 'Egal, jedes Feld geht',
    'The queen is always on a dark square regardless of the corner':
      'Die Dame steht immer auf einem dunklen Feld, egal in welcher Ecke',
    'The rule: **dark corner on the left**. Your bottom-left square must be dark. It stops the most common beginner mistake: a board set up backwards.':
      'Die Regel: **dunkle Ecke links**. Dein Feld unten links muss dunkel sein. So vermeidest du den häufigsten Anfängerfehler: ein falsch herum aufgestelltes Brett.',
    'The rule to remember: **dark corner on the left**.': 'Die Regel zum Merken: **dunkle Ecke links**.',
    'Mark one row': 'Markiere eine Reihe',
    'Drag the Queen straight across the board, **same number** the whole way. From a1 to h1.':
      'Zieh die Dame gerade übers Brett, **gleiche Zahl** den ganzen Weg. Von a1 bis h1.',
    "That's a **row**: 8 squares running left to right.":
      'Das ist eine **Reihe**: 8 Felder von links nach rechts.',
    'A row runs left to right, all on the **same number**. Follow the arrow.':
      'Eine Reihe läuft von links nach rechts, alles mit der **gleichen Zahl**. Folge dem Pfeil.',
    'Row, File, Diagonal': 'Reihe, Linie, Diagonale',
    'The board has **three basic lines**. Here they are.': 'Das Brett hat **drei Grundlinien**. Hier sind sie.',
    '**Row (rank)**: 8 squares running left to right, numbered 1-8':
      '**Reihe**: 8 Felder von links nach rechts, nummeriert von 1 bis 8',
    '**File**: 8 squares running bottom to top, labeled a-h':
      '**Linie**: 8 Felder von unten nach oben, bezeichnet mit a bis h',
    '**Diagonal**: same-colored squares running corner to corner':
      '**Diagonale**: gleichfarbige Felder von Ecke zu Ecke',
    "Let's try it": 'Probieren wir’s',
    'Mark one file': 'Markiere eine Linie',
    'Now drag the Queen straight up the board, **same letter** the whole way. From a1 to a8.':
      'Jetzt zieh die Dame gerade nach oben, **gleicher Buchstabe** den ganzen Weg. Von a1 bis a8.',
    "That's a **file**: 8 squares running bottom to top, same letter.":
      'Das ist eine **Linie**: 8 Felder von unten nach oben, gleicher Buchstabe.',
    'A file runs up and down, all on the **same letter**. Follow the arrow.':
      'Eine Linie läuft von unten nach oben, alles mit dem **gleichen Buchstaben**. Folge dem Pfeil.',
    'Mark one diagonal': 'Markiere eine Diagonale',
    'Last one. Drag the Queen along a diagonal: **corner to corner**, same-colored squares.':
      'Die letzte. Zieh die Dame entlang einer Diagonale: **von Ecke zu Ecke**, gleichfarbige Felder.',
    "That's a **diagonal**: same-colored squares, corner to corner.":
      'Das ist eine **Diagonale**: gleichfarbige Felder, von Ecke zu Ecke.',
    'A diagonal cuts across the board, **corner to corner**. Follow the arrow.':
      'Eine Diagonale läuft quer übers Brett, **von Ecke zu Ecke**. Folge dem Pfeil.',
    'You mastered the history today. Come back tomorrow for the next lesson!':
      'Heute hast du die Geschichte des Schachs kennengelernt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 8
  'l1-d8-piece-values': {
    'Piece Values': 'Der Wert der Figuren',
    "Chess has a little math in it. Simple math. Every piece has a **point value**, like a score, and you add them up. That tells you if a **trade is a good deal**. You guess each value, I tell you if you're right. 🎯":
      'Im Schach steckt ein bisschen Mathe. Einfache Mathe. Jede Figur hat einen **Punktwert**, wie ein Spielstand, und du zählst sie zusammen. So siehst du, ob ein **Tausch ein gutes Geschäft ist**. Du rätst jeden Wert, ich sage dir, ob du richtig liegst. 🎯',
    'Chess mathematician': 'Rechenass',
    'Nothing gets **past you**.': 'Dir **entgeht nichts**.',
    'Almost there': 'Fast geschafft',
    "A bit more practice and it's **perfect**.": 'Noch ein bisschen Übung und es ist **perfekt**.',
    'Good start': 'Guter Anfang',
    'Check the **table** one more time and try again.':
      'Schau dir die **Tabelle** nochmal an und versuch es erneut.',
    'Not yet': 'Noch nicht',
    'Piece values are easy to learn. Give it **another shot**.':
      'Figurenwerte lernt man leicht. **Versuch es nochmal**.',
    'How much is a Pawn worth?': 'Wie viel ist ein Bauer wert?',
    'Start with the humblest piece: the **pawn**. ♟️ How much is one pawn worth?':
      'Fang mit der bescheidensten Figur an: dem **Bauern**. ♟️ Wie viel ist ein Bauer wert?',
    '0 points': '0 Punkte',
    '1 point': '1 Punkt',
    '2 points': '2 Punkte',
    '3 points': '3 Punkte',
    '4 points': '4 Punkte',
    '5 points': '5 Punkte',
    '6 points': '6 Punkte',
    '7 points': '7 Punkte',
    '8 points': '8 Punkte',
    '9 points': '9 Punkte',
    '10 points': '10 Punkte',
    '12 points': '12 Punkte',
    'Correct. A pawn is worth **1 point**. Small, and you have 8 of them. Reach the other end and it **becomes a queen**. 👑':
      'Richtig. Ein Bauer ist **1 Punkt** wert. Klein, und du hast 8 davon. Erreicht er die andere Seite, **wird er zur Dame**. 👑',
    "The pawn is the weakest piece: **1 point**. Don't underestimate it. You have 8, and they can become queens. 👑":
      'Der Bauer ist die schwächste Figur: **1 Punkt**. Unterschätz ihn nicht. Du hast 8, und sie können zu Damen werden. 👑',
    'A pawn is worth **1 point**. Small, and there are 8 of them.':
      'Ein Bauer ist **1 Punkt** wert. Klein, und es gibt 8 davon.',
    'How much is a Knight worth?': 'Wie viel ist ein Springer wert?',
    'The **knight**. 🐴 It jumps in an L-shape and leaps over pieces. How much is it worth?':
      'Der **Springer**. 🐴 Er springt in L-Form über andere Figuren. Wie viel ist er wert?',
    "Correct. The knight is worth **3 points**. It's the only piece that **jumps over others**.":
      'Richtig. Der Springer ist **3 Punkte** wert. Er ist die einzige Figur, die **über andere springt**.',
    'The knight is worth **3 points**. More than a pawn, less than a rook or queen. Its secret weapon: it **jumps over others**. 🐴':
      'Der Springer ist **3 Punkte** wert. Mehr als ein Bauer, weniger als ein Turm oder eine Dame. Seine Geheimwaffe: Er **springt über andere**. 🐴',
    "The knight is worth **3 points**, and it's the only piece that jumps.":
      'Der Springer ist **3 Punkte** wert, und er ist die einzige Figur, die springt.',
    'How much is a Bishop worth?': 'Wie viel ist ein Läufer wert?',
    'The **bishop**. ⚡ It slides along diagonals, fast and far. How much is it worth?':
      'Der **Läufer**. ⚡ Er gleitet die Diagonalen entlang, schnell und weit. Wie viel ist er wert?',
    'Correct. The bishop is worth **3 points**, same as the knight. Same value, different style: the knight jumps, the bishop glides.':
      'Richtig. Der Läufer ist **3 Punkte** wert, genau wie der Springer. Gleicher Wert, anderer Stil: Der Springer springt, der Läufer gleitet.',
    'The bishop is worth **3 points**, same as the knight. They are "value twins": same score, different moves.':
      'Der Läufer ist **3 Punkte** wert, genau wie der Springer. Sie sind „Wertzwillinge“: gleiche Punktzahl, andere Züge.',
    'The bishop is worth **3 points**, same as the knight. The "value twins".':
      'Der Läufer ist **3 Punkte** wert, genau wie der Springer. Die „Wertzwillinge“.',
    'How much is a Rook worth?': 'Wie viel ist ein Turm wert?',
    'The **rook**. 🏰 It controls entire rows and columns. How many points is it worth?':
      'Der **Turm**. 🏰 Er kontrolliert ganze Reihen und Linien. Wie viele Punkte ist er wert?',
    'Correct. The rook is worth **5 points**, more than a knight or bishop. Trade a knight for a rook and you **win the exchange**. ♜':
      'Richtig. Der Turm ist **5 Punkte** wert, mehr als ein Springer oder Läufer. Tauschst du einen Springer gegen einen Turm, **gewinnst du die Qualität**. ♜',
    'The rook is worth **5 points**, more than a knight or bishop. Getting a rook for one of them is called **winning the exchange**. ♜':
      'Der Turm ist **5 Punkte** wert, mehr als ein Springer oder Läufer. Einen Turm für eine dieser Figuren zu bekommen, nennt man **die Qualität gewinnen**. ♜',
    'The rook is worth **5 points**, more than a knight or bishop.':
      'Der Turm ist **5 Punkte** wert, mehr als ein Springer oder Läufer.',
    'How much is the King worth?': 'Wie viel ist der König wert?',
    'The **king**. 👑 How much is it worth?': 'Der **König**. 👑 Wie viel ist er wert?',
    "No price. It's worth everything": 'Unbezahlbar. Er ist alles wert',
    'Exactly. The king is **priceless**. ∞ Lose the king and you **lose the game**. It can never be traded. 👑':
      'Genau. Der König ist **unbezahlbar**. ∞ Verlierst du den König, **verlierst du die Partie**. Er kann nie getauscht werden. 👑',
    "The king has no point value. It's worth **∞**, because when the king falls, the **game is over**. It can fight, never be traded. 👑":
      'Der König hat keinen Punktwert. Er ist **∞** wert, denn wenn der König fällt, ist die **Partie vorbei**. Er kann kämpfen, wird aber nie getauscht. 👑',
    'The king is **priceless**. Lose it and you lose the game.':
      'Der König ist **unbezahlbar**. Verlierst du ihn, verlierst du die Partie.',
    'How much is the Queen worth?': 'Wie viel ist die Dame wert?',
    'Last one: the **queen**. ⭐ Any direction, any number of squares. How many points is she worth?':
      'Die letzte: die **Dame**. ⭐ Jede Richtung, beliebig viele Felder. Wie viele Punkte ist sie wert?',
    "Correct. 🎉 The queen is worth **9 points**. That's nine pawns, almost two rooks, or three knights. That's why everyone **guards the queen**.":
      'Richtig. 🎉 Die Dame ist **9 Punkte** wert. Das sind neun Bauern, fast zwei Türme oder drei Springer. Deshalb **beschützt jeder seine Dame**.',
    'The queen is worth **9 points**, the most of any piece. Lose her and you **lose 9 points** at once. 🛡️':
      'Die Dame ist **9 Punkte** wert, mehr als jede andere Figur. Verlierst du sie, **verlierst du 9 Punkte** auf einmal. 🛡️',
    'The queen is worth **9 points**, the most of any piece.':
      'Die Dame ist **9 Punkte** wert, mehr als jede andere Figur.',
    "Mixed Position 1: White's material": 'Gemischte Stellung 1: Das Material von Weiß',
    'White has a rook and a bishop. Black has two knights. How many points does **white** have?':
      'Weiß hat einen Turm und einen Läufer. Schwarz hat zwei Springer. Wie viele Punkte hat **Weiß**?',
    'Correct. Rook (5) + Bishop (3) = **8 points** for white. ✅ Now black.':
      'Richtig. Turm (5) + Läufer (3) = **8 Punkte** für Weiß. ✅ Jetzt Schwarz.',
    "Rook = 5, Bishop = 3. Together that's **8 points**. Now black.":
      'Turm = 5, Läufer = 3. Zusammen sind das **8 Punkte**. Jetzt Schwarz.',
    'White has **8 points**: Rook (5) + Bishop (3).': 'Weiß hat **8 Punkte**: Turm (5) + Läufer (3).',
    'Piece Values: Quick Recap': 'Figurenwerte: kurze Wiederholung',
    'All values in one place. Next, the real challenge: **add it all up** on the board. 🧮':
      'Alle Werte auf einen Blick. Als Nächstes die echte Herausforderung: **alles zusammenzählen** auf dem Brett. 🧮',
    '♟️ **Pawn**: 1 point': '♟️ **Bauer**: 1 Punkt',
    '🐴 **Knight**: 3 points': '🐴 **Springer**: 3 Punkte',
    '⚡ **Bishop**: 3 points': '⚡ **Läufer**: 3 Punkte',
    '🏰 **Rook**: 5 points': '🏰 **Turm**: 5 Punkte',
    '⭐ **Queen**: 9 points': '⭐ **Dame**: 9 Punkte',
    '👑 **King**: ∞ (never traded)': '👑 **König**: ∞ (wird nie getauscht)',
    Ready: 'Los geht’s',
    "Mixed Position 1: Black's material": 'Gemischte Stellung 1: Das Material von Schwarz',
    "Black has **two knights**. What's the total?": 'Schwarz hat **zwei Springer**. Was ist die Summe?',
    'Correct. Knight (3) + Knight (3) = **6 points** for black. ✅ White 8, black 6.':
      'Richtig. Springer (3) + Springer (3) = **6 Punkte** für Schwarz. ✅ Weiß 8, Schwarz 6.',
    'Knight + knight = 3 + 3 = **6 points** for black. White 8, black 6.':
      'Springer + Springer = 3 + 3 = **6 Punkte** für Schwarz. Weiß 8, Schwarz 6.',
    'Black has **6 points**: Knight (3) + Knight (3).': 'Schwarz hat **6 Punkte**: Springer (3) + Springer (3).',
    'Mixed Position 1: Who is ahead?': 'Gemischte Stellung 1: Wer liegt vorn?',
    'White has 8, black has 6. **Who is ahead?**': 'Weiß hat 8, Schwarz hat 6. **Wer liegt vorn?**',
    'White is winning': 'Weiß liegt vorn',
    'Black is winning': 'Schwarz liegt vorn',
    "It's equal": 'Es ist ausgeglichen',
    'Correct. 🎉 White is **2 points ahead**. That is called a **material advantage**. ♟️':
      'Richtig. 🎉 Weiß liegt **2 Punkte vorn**. Das nennt man **Materialvorteil**. ♟️',
    'White 8, black 6. White is ahead by **2 points**: a material advantage. 🧮':
      'Weiß 8, Schwarz 6. Weiß liegt **2 Punkte** vorn: ein Materialvorteil. 🧮',
    'White is ahead by 2 points: a **material advantage**.': 'Weiß liegt 2 Punkte vorn: ein **Materialvorteil**.',
    "Mixed Position 2: Black's material": 'Gemischte Stellung 2: Das Material von Schwarz',
    'Next position. 👀 White has a queen. Black has a rook and a bishop. How many points does **black** have?':
      'Nächste Stellung. 👀 Weiß hat eine Dame. Schwarz hat einen Turm und einen Läufer. Wie viele Punkte hat **Schwarz**?',
    'Correct. Rook (5) + Bishop (3) = **8 points** for black. ✅ Now white.':
      'Richtig. Turm (5) + Läufer (3) = **8 Punkte** für Schwarz. ✅ Jetzt Weiß.',
    'Rook (5) + Bishop (3) = **8 points** for black. Now white.':
      'Turm (5) + Läufer (3) = **8 Punkte** für Schwarz. Jetzt Weiß.',
    'Black has **8 points**: Rook (5) + Bishop (3).': 'Schwarz hat **8 Punkte**: Turm (5) + Läufer (3).',
    "Mixed Position 2: White's material": 'Gemischte Stellung 2: Das Material von Weiß',
    'White only has a **queen**. How much is that worth?': 'Weiß hat nur eine **Dame**. Wie viel ist das wert?',
    'Right. Queen = **9 points**. ✅ White 9, black 8. Close.':
      'Richtig. Dame = **9 Punkte**. ✅ Weiß 9, Schwarz 8. Knapp.',
    'Queen = **9 points**. White 9, black 8. Close.': 'Dame = **9 Punkte**. Weiß 9, Schwarz 8. Knapp.',
    'White has **9 points**, all in the queen.': 'Weiß hat **9 Punkte**, alle in der Dame.',
    'Mixed Position 2: Who is ahead?': 'Gemischte Stellung 2: Wer liegt vorn?',
    'White has 9, black has 8. **Who is ahead?**': 'Weiß hat 9, Schwarz hat 8. **Wer liegt vorn?**',
    "It's almost equal": 'Es ist fast ausgeglichen',
    'Correct. White is ahead by **1 point**. Small, and real. A queen outweighs a **rook + bishop**. 👑':
      'Richtig. Weiß liegt **1 Punkt** vorn. Klein, aber echt. Eine Dame wiegt mehr als **Turm + Läufer**. 👑',
    'White 9, black 8. White is ahead, barely. Queen (9) > Rook + Bishop (8). **1 point** is still an advantage.':
      'Weiß 9, Schwarz 8. Weiß liegt vorn, ganz knapp. Dame (9) > Turm + Läufer (8). **1 Punkt** ist trotzdem ein Vorteil.',
    'White is ahead by **1 point**. A queen edges out a rook + bishop.':
      'Weiß liegt **1 Punkt** vorn. Eine Dame ist knapp mehr wert als Turm + Läufer.',
    "Mixed Position 3: White's material": 'Gemischte Stellung 3: Das Material von Weiß',
    "Last position, now with pawns. Each pawn is **1 point**. 🎯 White has a rook and two pawns. What's the total?":
      'Letzte Stellung, jetzt mit Bauern. Jeder Bauer ist **1 Punkt** wert. 🎯 Weiß hat einen Turm und zwei Bauern. Was ist die Summe?',
    'Correct. Rook (5) + Pawn (1) + Pawn (1) = **7 points**. ✅ Now black.':
      'Richtig. Turm (5) + Bauer (1) + Bauer (1) = **7 Punkte**. ✅ Jetzt Schwarz.',
    'Rook (5) + Pawn (1) + Pawn (1) = **7 points** for white. Now black.':
      'Turm (5) + Bauer (1) + Bauer (1) = **7 Punkte** für Weiß. Jetzt Schwarz.',
    'White has **7 points**: Rook (5) + Pawn (1) + Pawn (1).':
      'Weiß hat **7 Punkte**: Turm (5) + Bauer (1) + Bauer (1).',
    "Mixed Position 3: Black's material": 'Gemischte Stellung 3: Das Material von Schwarz',
    'Black only has **one pawn**. How much is that worth?': 'Schwarz hat nur **einen Bauern**. Wie viel ist das wert?',
    'Correct. One pawn = **1 point**. ✅ White 7, black 1.': 'Richtig. Ein Bauer = **1 Punkt**. ✅ Weiß 7, Schwarz 1.',
    'One pawn = **1 point**. White 7, black 1.': 'Ein Bauer = **1 Punkt**. Weiß 7, Schwarz 1.',
    'Black has just **1 point**, a single pawn.': 'Schwarz hat nur **1 Punkt**, einen einzigen Bauern.',
    'Mixed Position 3: Who is ahead?': 'Gemischte Stellung 3: Wer liegt vorn?',
    'White has 7, black has 1. **Who is ahead?**': 'Weiß hat 7, Schwarz hat 1. **Wer liegt vorn?**',
    'White is winning by a lot': 'Weiß liegt deutlich vorn',
    'Correct. 🏆 White is **6 points** ahead. That is huge. In a real game, white almost always wins from here. The points tell you **who is ahead**, no guessing. 🧮':
      'Richtig. 🏆 Weiß liegt **6 Punkte** vorn. Das ist riesig. In einer echten Partie gewinnt Weiß von hier fast immer. Die Punkte zeigen dir, **wer vorn liegt**, ganz ohne Raten. 🧮',
    'White 7, black 1. White is winning **by a lot**: 6 points ahead. 🧮':
      'Weiß 7, Schwarz 1. Weiß liegt **deutlich** vorn: 6 Punkte. 🧮',
    "⭐ Piece values, done. Pawn = 1, Knight/Bishop = 3, Rook = 5, Queen = 9, King = ∞. Count both sides: more points means a **material advantage**. Chess isn't only math. **Position matters** too.":
      '⭐ Figurenwerte, geschafft. Bauer = 1, Springer/Läufer = 3, Turm = 5, Dame = 9, König = ∞. Zähl beide Seiten: Mehr Punkte bedeuten einen **Materialvorteil**. Schach ist aber nicht nur Mathe. **Die Stellung zählt** auch.',
    'You mastered the piece values today. Come back tomorrow for the next lesson!':
      'Heute hast du die Figurenwerte gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 9
  'l1-d9-checkmate-vs-stalemate': {
    'Checkmate vs Stalemate': 'Schachmatt oder Patt',
    'Checkmate or Stalemate?': 'Schachmatt oder Patt?',
    'Two endings confuse beginners most: **Checkmate** and **Stalemate**. They look similar. One is a **win**, the other a **draw**. Real positions below.':
      'Zwei Partieenden verwirren Anfänger am meisten: **Schachmatt** und **Patt**. Sie sehen sich ähnlich. Das eine ist ein **Sieg**, das andere ein **Remis**. Unten echte Stellungen.',
    'Is this Checkmate, Stalemate, or Neither?': 'Ist das Schachmatt, Patt oder keins von beiden?',
    "Look at Black's king on g8. Check **every square** it could move to before you decide.":
      'Schau dir den schwarzen König auf g8 an. Prüf **jedes Feld**, auf das er ziehen könnte, bevor du entscheidest.',
    Checkmate: 'Schachmatt',
    Stalemate: 'Patt',
    Neither: 'Keins von beiden',
    "This is **Checkmate**. The rook on d8 checks the king on g8. f8 and h8 are covered by the same rook, and f7, g7, h7 are blocked by **Black's own pawns**. No escape, no block, no capture: game over.":
      'Das ist **Schachmatt**. Der Turm auf d8 gibt dem König auf g8 Schach. f8 und h8 deckt derselbe Turm, und f7, g7, h7 sind von **den eigenen schwarzen Bauern** blockiert. Keine Flucht, kein Dazwischenziehen, kein Schlagen: Partie vorbei.',
    "Look at the king's **escape squares**. Are they all blocked or covered?":
      'Schau dir die **Fluchtfelder** des Königs an. Sind alle blockiert oder gedeckt?',
    'This is **Checkmate**. The king had nowhere to go.': 'Das ist **Schachmatt**. Der König konnte nirgendwohin.',
    'The white queen just moved right next to the black king. Can the king **capture it, block it, or run**?':
      'Die weiße Dame ist gerade direkt neben den schwarzen König gezogen. Kann der König **sie schlagen, etwas dazwischenstellen oder fliehen**?',
    "This is **Checkmate**. The queen on g7, protected by her king, gives check, and every square around the black king is covered. It's called the **Kiss of Death**: the queen sits right next to the king she mates.":
      'Das ist **Schachmatt**. Die Dame auf g7, von ihrem König gedeckt, gibt Schach, und jedes Feld um den schwarzen König ist gedeckt. Das nennt man den **Todeskuss**: Die Dame steht direkt neben dem König, den sie mattsetzt.',
    'Check every square around the black king. Is **even one** safe?':
      'Prüf jedes Feld um den schwarzen König. Ist **auch nur eins** sicher?',
    'This is **Checkmate**: the Kiss of Death pattern.': 'Das ist **Schachmatt**: das Muster des Todeskusses.',
    "Look carefully. Is Black's king **in check** right now? Always check that first.":
      'Schau genau hin. Steht der schwarze König gerade **im Schach**? Prüf das immer zuerst.',
    "This is **Stalemate**: a draw, not a win. Black's king is not in check and has no legal move. g8, g7 and h7 are all covered. No legal move and no check means an instant draw. It's the most common way winning players **throw away a win**.":
      'Das ist **Patt**: Remis, kein Sieg. Der schwarze König steht nicht im Schach und hat keinen legalen Zug. g8, g7 und h7 sind alle gedeckt. Kein legaler Zug und kein Schach bedeutet sofort Remis. So **verschenken Spieler den Sieg** am häufigsten, wenn sie vorn liegen.',
    'First: is the king **in check**? Then: does it have **any legal square**?':
      'Zuerst: Steht der König **im Schach**? Dann: Hat er **irgendein legales Feld**?',
    'This is **Stalemate**: no check, no moves, a draw.': 'Das ist **Patt**: kein Schach, keine Züge, Remis.',
    "Check **both** of Black's pieces, not just the king. Does either one have a legal move?":
      'Prüf **beide** schwarzen Figuren, nicht nur den König. Hat eine davon einen legalen Zug?',
    "Also **Stalemate**. b7 and b8 are covered by White's king. a7 holds Black's own pawn, blocked by the pawn on a6. No check, no legal moves. In real games, **your own pawns** can trap your own king like this.":
      'Auch **Patt**. b7 und b8 deckt der weiße König. Auf a7 steht der eigene schwarze Bauer, blockiert vom Bauern auf a6. Kein Schach, keine legalen Züge. In echten Partien können **deine eigenen Bauern** deinen König genau so einsperren.',
    'Look at every Black piece. Does the **pawn** have a move? Does the king?':
      'Schau dir jede schwarze Figur an. Hat der **Bauer** einen Zug? Hat der König einen?',
    'This is **Stalemate**. The black pawn trapped its own king.':
      'Das ist **Patt**. Der schwarze Bauer hat seinen eigenen König eingesperrt.',
    'Part B: Play It': 'Teil B: Spiel es',
    'Your turn. You get a position and **find the move yourself**.':
      'Du bist dran. Du bekommst eine Stellung und **findest den Zug selbst**.',
    'Find the checkmate': 'Finde das Schachmatt',
    'Black to move. Find **checkmate in one**.': 'Schwarz am Zug. Finde das **Matt in einem Zug**.',
    'Checkmate. The white king is boxed in by its own pawns, and your rook mates on the **back rank**.':
      'Schachmatt. Der weiße König ist von seinen eigenen Bauern eingesperrt, und dein Turm setzt auf der **Grundreihe** matt.',
    "The pawns on f2, g2 and h2 aren't protection here. **They're a trap.** Which file is open for your rook?":
      'Die Bauern auf f2, g2 und h2 schützen hier nicht. **Sie sind eine Falle.** Welche Linie ist für deinen Turm offen?',
    "That's not **checkmate** yet. Try again.": 'Das ist noch kein **Schachmatt**. Versuch es nochmal.',
    'Find the stalemate': 'Finde das Patt',
    'Heads up: stalemate turns a **winning position into a draw**. You learn it here so you can **avoid it**. White to move, way ahead in material. Find the queen move that would stalemate Black.':
      'Achtung: Ein Patt macht aus einer **Gewinnstellung ein Remis**. Du lernst es hier, damit du es **vermeiden** kannst. Weiß am Zug, mit viel mehr Material. Finde den Damenzug, der Schwarz patt setzen würde.',
    "That's Stalemate. No check, zero legal moves, instant draw. White was winning and this move **throws the win away**. Now you know the move to avoid.":
      'Das ist Patt. Kein Schach, kein legaler Zug, sofort Remis. Weiß stand auf Gewinn, und dieser Zug **verschenkt den Sieg**. Jetzt weißt du, welchen Zug du vermeiden musst.',
    'Stalemate = no legal moves and **no check**. Find the square where the queen covers **g7, g8 and h7** at once without giving check.':
      'Patt = kein legaler Zug und **kein Schach**. Finde das Feld, von dem die Dame **g7, g8 und h7** gleichzeitig deckt, ohne Schach zu geben.',
    'Not a **stalemate** yet. Try again.': 'Das ist noch kein **Patt**. Versuch es nochmal.',
    'Checkmate, Stalemate, or Neither?': 'Schachmatt, Patt oder keins von beiden?',
    'Black to move. Checkmate, Stalemate, or **Neither**?':
      'Schwarz am Zug. Schachmatt, Patt oder **keins von beiden**?',
    "Exactly. Black's king can go to **d8**. Not stuck, not in check. A normal position.":
      'Genau. Der schwarze König kann nach **d8**. Nicht eingesperrt, nicht im Schach. Eine normale Stellung.',
    'Look again. Is the black king **in check**? Does it have anywhere to go?':
      'Schau nochmal. Steht der schwarze König **im Schach**? Kann er irgendwohin?',
    'Check the **d8** square.': 'Prüf das Feld **d8**.',
    "That's **Neither**. A normal, ongoing position.":
      'Das ist **keins von beiden**. Eine normale Stellung, die Partie geht weiter.',
    "Next one. **What's happening** here?": 'Die nächste. **Was ist hier los**?',
    'Correct. This is a **ladder mate**: two rooks climbing the board, cutting off the king rank by rank.':
      'Richtig. Das ist ein **Treppenmatt**: Zwei Türme klettern übers Brett und schneiden den König Reihe für Reihe ab.',
    'Look at both rooks. One covers the **7th rank**, the other checks on the 8th. Any square left?':
      'Schau dir beide Türme an. Einer deckt die **7. Reihe**, der andere gibt auf der 8. Schach. Bleibt noch ein Feld?',
    'Count the squares next to the black king. **Who covers each one?**':
      'Zähl die Felder neben dem schwarzen König. **Wer deckt welches?**',
    "That's **Checkmate**: a ladder mate.": 'Das ist **Schachmatt**: ein Treppenmatt.',
    'Last one. The **trickiest** of the three.': 'Die letzte. Die **kniffligste** der drei.',
    "Exactly. Black's king isn't in check, and every square is covered. A **draw**, even though White is clearly stronger.":
      'Genau. Der schwarze König steht nicht im Schach, und jedes Feld ist gedeckt. **Remis**, obwohl Weiß klar stärker ist.',
    'Check first: is the king **in check**? If not, and it has no moves, what does that mean?':
      'Prüf zuerst: Steht der König **im Schach**? Wenn nicht, und er hat keine Züge, was bedeutet das?',
    'Is the black king **in check** right now? Look closely.':
      'Steht der schwarze König gerade **im Schach**? Schau genau hin.',
    'Checkmate is a **win**. Stalemate is a **draw**, no matter the material. Knowing the difference saves you points. See you next lesson.':
      'Schachmatt ist ein **Sieg**. Patt ist ein **Remis**, egal wie viel Material. Wer den Unterschied kennt, verschenkt keine Punkte. Bis zur nächsten Lektion.',
    'You mastered the checkmate vs stalemate today. Come back tomorrow for the next lesson!':
      'Heute hast du den Unterschied zwischen Schachmatt und Patt gelernt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 10
  'l1-d10-checkmate-patterns': {
    'Checkmate Patterns': 'Mattbilder',
    "Checkmate **ends the game**: the king is in check and can't escape, block, or capture. Today, **5 different pieces** deliver it, even the smallest one.":
      'Schachmatt **beendet die Partie**: Der König steht im Schach und kann weder fliehen noch etwas dazwischenstellen noch schlagen. Heute setzen **5 verschiedene Figuren** matt, sogar die kleinste.',
    Start: 'Starten',
    'Example 1: Queen & Rook': 'Beispiel 1: Dame und Turm',
    "This is what checkmate looks like. The queen on e8 checks along the **back rank**, and the rook behind her means she **can't be captured**. f8 and h8 are covered, and Black's own pawns block the rest. No escape.":
      'So sieht Schachmatt aus. Die Dame auf e8 gibt entlang der **Grundreihe** Schach, und der Turm dahinter sorgt dafür, dass sie **nicht geschlagen werden kann**. f8 und h8 sind gedeckt, und die eigenen schwarzen Bauern blockieren den Rest. Kein Ausweg.',
    "That's checkmate: **no escape, no block, no capture**. The king is never actually captured. The game ends right here.":
      'Das ist Schachmatt: **keine Flucht, kein Dazwischenziehen, kein Schlagen**. Der König wird nie wirklich geschlagen. Die Partie endet genau hier.',
    'Example 2: Ladder Mate': 'Beispiel 2: Treppenmatt',
    "Now White's king is in trouble. The rook on b1 checks on the back rank, and the rook on a2 **seals off the escape**. Two rooks as a team. Checkmate.":
      'Jetzt steckt der weiße König in Schwierigkeiten. Der Turm auf b1 gibt auf der Grundreihe Schach, und der Turm auf a2 **versperrt die Flucht**. Zwei Türme als Team. Schachmatt.',
    'Two rooks, **ladder mate**. Textbook.': 'Zwei Türme, **Treppenmatt**. Wie aus dem Lehrbuch.',
    'Find the checkmate: Queen': 'Finde das Schachmatt: Dame',
    'Your queen and king **team up** to trap the enemy king. Find mate in one.':
      'Deine Dame und dein König **arbeiten zusammen**, um den gegnerischen König einzusperren. Finde das Matt in einem Zug.',
    'Put your queen right next to the black king, on a square **your king protects**.':
      'Stell deine Dame direkt neben den schwarzen König, auf ein Feld, das **dein König deckt**.',
    "Qg7#. Your king on g6 protects the queen, so Black can't take her. Every square is covered. This is the **Kiss of Death**. You'll see it a lot.":
      'Qg7#. Dein König auf g6 deckt die Dame, also kann Schwarz sie nicht schlagen. Jedes Feld ist gedeckt. Das ist der **Todeskuss**. Den wirst du oft sehen.',
    "That's not checkmate. Give check so the king has **no escape at all**. There's more than one mate here.":
      'Das ist kein Schachmatt. Gib so Schach, dass der König **gar keinen Ausweg** hat. Hier gibt es mehr als ein Matt.',
    'Qa8#. Your queen checks along the back rank and your king on g6 covers the rest. A clean **back-rank mate**.':
      'Qa8#. Deine Dame gibt entlang der Grundreihe Schach, und dein König auf g6 deckt den Rest. Ein sauberes **Grundreihenmatt**.',
    'Qb8#. Same idea, different square. The queen owns the back rank, your king seals the rest. **Back-rank mate**.':
      'Qb8#. Gleiche Idee, anderes Feld. Die Dame beherrscht die Grundreihe, dein König riegelt den Rest ab. **Grundreihenmatt**.',
    'Qc8#. Your queen checks on the back rank, your king on g6 covers every escape. **Back-rank mate**.':
      'Qc8#. Deine Dame gibt auf der Grundreihe Schach, dein König auf g6 deckt jede Flucht. **Grundreihenmatt**.',
    'Find the checkmate: Rook': 'Finde das Schachmatt: Turm',
    'A rook alone can mate too, if the king has **nowhere to hide**. Find mate in one.':
      'Auch ein Turm allein kann mattsetzen, wenn der König **sich nirgends verstecken kann**. Finde das Matt in einem Zug.',
    "White's pawns on g2 and h2 trap their own king. Which file is **open** for your rook?":
      'Die weißen Bauern auf g2 und h2 sperren ihren eigenen König ein. Welche Linie ist für deinen Turm **offen**?',
    'Rb1#. The pawns on g2 and h2 look safe and **block their own king**. Your rook owns the back rank. This is a **back-rank mate**, one of the most common in chess.':
      'Rb1#. Die Bauern auf g2 und h2 sehen sicher aus und **blockieren ihren eigenen König**. Dein Turm beherrscht die Grundreihe. Das ist ein **Grundreihenmatt**, eines der häufigsten im Schach.',
    'Not **checkmate** yet. Try again.': 'Noch kein **Schachmatt**. Versuch es nochmal.',
    'Find the checkmate: Knight': 'Finde das Schachmatt: Springer',
    'Knights move like no other piece. Perfect for a **sneaky checkmate**. Find mate in one.':
      'Springer ziehen wie keine andere Figur. Perfekt für ein **hinterlistiges Matt**. Finde das Matt in einem Zug.',
    "White's own rook and pawns surround the king. Does it have **any square**? Now find a knight check.":
      'Der eigene weiße Turm und die Bauern umzingeln den König. Hat er **irgendein Feld**? Jetzt finde ein Springerschach.',
    "Nf7#. This is a **smothered mate**. White's own pieces box the king in, and your knight alone finishes it. Nobody can capture the knight.":
      'Nf7#. Das ist ein **ersticktes Matt**. Die eigenen weißen Figuren sperren den König ein, und dein Springer allein erledigt den Rest. Niemand kann den Springer schlagen.',
    "That's not **checkmate**. Try again.": 'Das ist kein **Schachmatt**. Versuch es nochmal.',
    'Find the checkmate: Bishop': 'Finde das Schachmatt: Läufer',
    'Even a bishop, **diagonals only**, can deliver checkmate. Find mate in one.':
      'Sogar ein Läufer, **nur auf Diagonalen**, kann mattsetzen. Finde das Matt in einem Zug.',
    'Your bishop can **capture a pawn and check** at the same time. Which pawn sits on its diagonal?':
      'Dein Läufer kann **einen Bauern schlagen und Schach geben**, beides gleichzeitig. Welcher Bauer steht auf seiner Diagonale?',
    "Bxg7#. The bishop captures and checks. Your king on f7 **protects it**, and h7 is blocked by Black's own pawn.":
      'Bxg7#. Der Läufer schlägt und gibt Schach. Dein König auf f7 **deckt ihn**, und h7 ist vom eigenen schwarzen Bauern blockiert.',
    'Find the checkmate: Pawn': 'Finde das Schachmatt: Bauer',
    'This one surprises everyone. Even a **pawn** can deliver checkmate. Find it.':
      'Das überrascht alle. Sogar ein **Bauer** kann mattsetzen. Finde es.',
    'Your pawn can **capture next to the black king**. What happens to the king after that?':
      'Dein Bauer kann **neben dem schwarzen König schlagen**. Was passiert danach mit dem König?',
    'cxb7#. The pawn captures and checks. Your king on c8 protects it and covers b8, and a7 is blocked. The **smallest piece** just delivered mate.':
      'cxb7#. Der Bauer schlägt und gibt Schach. Dein König auf c8 deckt ihn und kontrolliert b8, und a7 ist blockiert. Die **kleinste Figur** hat gerade mattgesetzt.',
    'Bonus 1: Queen & Knight': 'Bonus 1: Dame und Springer',
    'Your queen and knight **combine** for a clean checkmate. Find it.':
      'Deine Dame und dein Springer **arbeiten zusammen** für ein sauberes Schachmatt. Finde es.',
    'Put your queen next to the black king, on a square **your knight defends**.':
      'Stell deine Dame neben den schwarzen König, auf ein Feld, das **dein Springer deckt**.',
    "Qg7#. Your knight on e6 defends the queen, so the king can't take her. A classic **queen-and-knight** mate.":
      'Qg7#. Dein Springer auf e6 deckt die Dame, also kann der König sie nicht schlagen. Ein klassisches Matt mit **Dame und Springer**.',
    'Qa8#. Queen on the back rank, knight covers g7, h7 is blocked. **Back-rank mate**.':
      'Qa8#. Dame auf der Grundreihe, der Springer deckt g7, h7 ist blockiert. **Grundreihenmatt**.',
    'Qb8#. Same idea, different square. Queen on the back rank, knight covers g7. **Back-rank mate**.':
      'Qb8#. Gleiche Idee, anderes Feld. Dame auf der Grundreihe, der Springer deckt g7. **Grundreihenmatt**.',
    'Bonus 2: Rook & Bishop': 'Bonus 2: Turm und Läufer',
    'This time your rook needs **help from the bishop**. Find the checkmate.':
      'Diesmal braucht dein Turm **Hilfe vom Läufer**. Finde das Schachmatt.',
    'Move your rook all the way up its file to the **back rank**.':
      'Zieh deinen Turm die Linie ganz hinauf bis zur **Grundreihe**.',
    'Ra8#. The rook checks on the back rank and the bishop on h6 **covers g7**. Teamwork.':
      'Ra8#. Der Turm gibt auf der Grundreihe Schach, und der Läufer auf h6 **deckt g7**. Teamarbeit.',
    'Bonus 3: Epaulette Mate': 'Bonus 3: Epaulettenmatt',
    "Black's own rooks are about to become **the problem**. Find the checkmate.":
      'Die eigenen schwarzen Türme werden gleich zum **Problem**. Finde das Schachmatt.',
    'One queen square checks along the file and covers **both diagonals** next to the king at once.':
      'Von einem Feld aus gibt die Dame entlang der Linie Schach und deckt gleichzeitig **beide Diagonalen** neben dem König.',
    "Qe6#. This is an **epaulette mate**. Black's own rooks block the sides, like epaulettes on a uniform, and your queen covers the rest.":
      'Qe6#. Das ist ein **Epaulettenmatt**. Die eigenen schwarzen Türme blockieren die Seiten wie Schulterklappen an einer Uniform, und deine Dame deckt den Rest.',
    'You mastered the checkmate patterns today. Come back tomorrow for the next lesson!':
      'Heute hast du die Mattbilder gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 11
  'l1-d11-meet-the-board': {
    'Meet the Chess Board': 'Das Schachbrett kennenlernen',
    'Meet the Board': 'Das Brett kennenlernen',
    'Get to know the board itself: the **Kingside**, the **Queenside**, the **center**, and the lines every piece moves along.':
      'Lerne das Brett selbst kennen: den **Königsflügel**, den **Damenflügel**, das **Zentrum** und die Linien, auf denen jede Figur zieht.',
    'The Kingside': 'Der Königsflügel',
    'This half, the e, f, g and h files, is the **Kingside**. Your king usually ends up here after castling.':
      'Diese Hälfte, die Linien e, f, g und h, ist der **Königsflügel**. Hier landet dein König meistens nach der Rochade.',
    "That's the **Kingside**: e, f, g, h.": 'Das ist der **Königsflügel**: e, f, g, h.',
    'The Queenside': 'Der Damenflügel',
    "This half, a, b, c, d, is the **Queenside**. Castling here is a **long castle**: the king travels further. On the Kingside it's a **short castle**.":
      'Diese Hälfte, a, b, c, d, ist der **Damenflügel**. Hier rochiert man **lang**: Der König zieht weiter. Auf dem Königsflügel ist es die **kurze Rochade**.',
    "That's the **Queenside**: a, b, c, d.": 'Das ist der **Damenflügel**: a, b, c, d.',
    'Good. **Next one.**': 'Gut. **Der Nächste.**',
    'Mark the Center': 'Markiere das Zentrum',
    'Find the heart of the board: the **4 most important squares** in the center. To mark a square, **right-click** it on desktop or tap it on mobile.':
      'Finde das Herz des Bretts: die **4 wichtigsten Felder** im Zentrum. Um ein Feld zu markieren, mach am Computer einen **Rechtsklick** darauf oder tippe es am Handy an.',
    'The center is **d4, d5, e4 and e5**. Control them and you control the board. Every strong opening fights for them.':
      'Das Zentrum sind **d4, d5, e4 und e5**. Kontrollierst du sie, kontrollierst du das Brett. Jede starke Eröffnung kämpft um sie.',
    'These four, **d4, d5, e4, e5**, are the center. Control them, control the board.':
      'Diese vier, **d4, d5, e4, e5**, sind das Zentrum. Wer sie kontrolliert, kontrolliert das Brett.',
    'Exactly: **d4, d5, e4, e5**. Control them and you control the board. Every strong opening fights for them.':
      'Genau: **d4, d5, e4, e5**. Kontrollierst du sie, kontrollierst du das Brett. Jede starke Eröffnung kämpft um sie.',
    'Mark the Wide Center': 'Markiere das erweiterte Zentrum',
    'The ring around the center matters too: the **wide center**. Same as before: right-click on desktop, tap on mobile. Mark it.':
      'Der Ring um das Zentrum zählt auch: das **erweiterte Zentrum**. Wie vorhin: am Computer Rechtsklick, am Handy antippen. Markiere es.',
    'The wide center is this 16-square zone, **c3 to f6**. Pieces here have more room and more targets.':
      'Das erweiterte Zentrum ist diese Zone aus 16 Feldern, **von c3 bis f6**. Figuren haben hier mehr Platz und mehr Ziele.',
    'This whole zone, **c3 to f6**, is the wide center. More space, more targets.':
      'Diese ganze Zone, **von c3 bis f6**, ist das erweiterte Zentrum. Mehr Platz, mehr Ziele.',
    'With the center, that makes a 16-square zone, **c3 to f6**. Pieces here have more room and more targets.':
      'Zusammen mit dem Zentrum ergibt das eine Zone aus 16 Feldern, **von c3 bis f6**. Figuren haben hier mehr Platz und mehr Ziele.',
    'What kind of line is this?': 'Was für eine Linie ist das?',
    "Take a look. **What's drawn** here?": 'Schau mal. **Was ist hier eingezeichnet**?',
    'A Row': 'Eine Reihe',
    'A File': 'Eine Linie',
    'A Diagonal': 'Eine Diagonale',
    'This is a **Row**, also called a rank: 8 squares side to side. The **back row** matters most: castling happens there, and so do the checkmates from Day 10.':
      'Das ist eine **Reihe**: 8 Felder von einer Seite zur anderen. Die **Grundreihe** ist die wichtigste: Dort wird rochiert, und dort passieren auch die Mattbilder aus Tag 10.',
    "That's a **Row** (rank): 8 squares side to side.": 'Das ist eine **Reihe**: 8 Felder von einer Seite zur anderen.',
    'And **this one**?': 'Und **diese**?',
    "This is a **Diagonal**. Bishops live here, it's the only line they move on. The queen uses diagonals too.":
      'Das ist eine **Diagonale**. Hier sind die Läufer zu Hause, es ist die einzige Linie, auf der sie ziehen. Die Dame nutzt Diagonalen auch.',
    "That's a **Diagonal**.": 'Das ist eine **Diagonale**.',
    "Last one. **What's this?**": 'Die letzte. **Was ist das?**',
    'This is a **File**. Rooks love files, especially **open files** with no pawns in the way. An open file for your rook is a big advantage.':
      'Das ist eine **Linie**. Türme lieben Linien, besonders **offene Linien** ohne Bauern im Weg. Eine offene Linie für deinen Turm ist ein großer Vorteil.',
    "You've met the **whole board**: Kingside, Queenside, the center, and every line on it.":
      'Jetzt kennst du das **ganze Brett**: Königsflügel, Damenflügel, Zentrum und jede Linie darauf.',
    'You mastered the the chess board today. Come back tomorrow for the next lesson!':
      'Heute hast du das Schachbrett kennengelernt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 12
  'l1-d12-checkmate-with-queen': {
    'Checkmate with Queen': 'Schachmatt mit der Dame',
    'King + Queen Checkmate': 'Matt mit König und Dame',
    "Your queen is the strongest piece on the board. She still **can't mate alone**: she needs **her own king's help**. Today you learn how they work together.":
      'Deine Dame ist die stärkste Figur auf dem Brett. Trotzdem **kann sie nicht allein mattsetzen**: Sie braucht **die Hilfe ihres eigenen Königs**. Heute lernst du, wie die beiden zusammenarbeiten.',
    'Watch Out for Stalemate': 'Vorsicht vor dem Patt',
    "Remember this one? **Stalemate**, not checkmate. It's the most common way players ruin this ending. Rule: the king must **always have a legal move**, until the very last one.":
      'Erinnerst du dich? **Patt**, nicht Schachmatt. So verderben Spieler dieses Endspiel am häufigsten. Regel: Der König muss **immer einen legalen Zug haben**, bis zum allerletzten.',
    'That is **stalemate**: no legal move, no check.': 'Das ist **Patt**: kein legaler Zug, kein Schach.',
    'The Plan': 'Der Plan',
    "The plan: **box the king in** with your queen, a knight's move away so she's safe. Then **walk your king in** and finish together.":
      'Der Plan: **Sperr den König ein** mit deiner Dame, einen Springerzug entfernt, damit sie sicher steht. Dann **bring deinen König heran**, und ihr erledigt es zusammen.',
    'The plan: **box the king in**, then bring your king up.':
      'Der Plan: **Sperr den König ein**, dann bring deinen König heran.',
    Ready: 'Los geht’s',
    'Bring It On': 'Her damit!',
    "Practice time. I'll **guide every move**. Follow along.":
      'Übungszeit. Ich **führe dich durch jeden Zug**. Mach einfach mit.',
    Start: 'Starten',
    'Move 1: Box the King In': 'Zug 1: Sperr den König ein',
    "The queen doesn't need to give check. She's **fencing in squares** around the king, not attacking him.":
      'Die Dame muss kein Schach geben. Sie **zäunt Felder ein** rund um den König, statt ihn anzugreifen.',
    'The king has **one square** left. Always leave at least one legal square. **Zero means stalemate**, not checkmate.':
      'Der König hat noch **ein Feld**. Lass immer mindestens ein legales Feld frei. **Null bedeutet Patt**, nicht Schachmatt.',
    "That's not the move. **Follow the arrow.**": 'Das ist nicht der Zug. **Folge dem Pfeil.**',
    'Move 2: Pack Him Into the Corner': 'Zug 2: Drück ihn in die Ecke',
    'Qg5. Pack the king into the corner so he has **only one square**.':
      'Qg5. Drück den König in die Ecke, sodass er **nur noch ein Feld** hat.',
    'Remember this position. **This is your goal.** From here, bring up your king and help the queen deliver the **Kiss of Death**.':
      'Merk dir diese Stellung. **Das ist dein Ziel.** Von hier aus bringst du deinen König heran und hilfst der Dame beim **Todeskuss**.',
    'Move 3: Bring the King In': 'Zug 3: Bring den König heran',
    'Your turn. The only piece that can help the queen now is **your king**.':
      'Du bist dran. Die einzige Figur, die der Dame jetzt helfen kann, ist **dein König**.',
    'Exactly. **King in place.**': 'Genau. **König in Position.**',
    'Look where **your king** needs to go.': 'Schau, wohin **dein König** muss.',
    'Find the Checkmate': 'Finde das Schachmatt',
    'Deliver the **Kiss of Death**.': 'Gib den **Todeskuss**.',
    'The **Kiss of Death**: the queen goes right in front of the king, protected by your king.':
      'Der **Todeskuss**: Die Dame stellt sich direkt vor den König, gedeckt von deinem König.',
    "The **Kiss of Death**. The queen sits in front of the king, protected by yours. Checkmate. King and queen mate is a skill you'll use **in almost every game**.":
      'Der **Todeskuss**. Die Dame steht vor dem König, gedeckt von deinem. Schachmatt. Das Matt mit König und Dame brauchst du **in fast jeder Partie**.',
    'Not **checkmate** yet. Try again.': 'Noch kein **Schachmatt**. Versuch es nochmal.',
    "That's checkmate. It's not the **Kiss of Death**, and that's the mate we're learning. Try again.":
      'Das ist Schachmatt. Aber nicht der **Todeskuss**, und genau den lernen wir hier. Versuch es nochmal.',
    "Qh5#. Different square, same idea: the queen checks, your king protects. King and queen mate, a skill you'll use **in almost every game**.":
      'Qh5#. Anderes Feld, gleiche Idee: Die Dame gibt Schach, dein König deckt sie. Das Matt mit König und Dame brauchst du **in fast jeder Partie**.',
    "Qh4#. The queen checks on the h-file, your king backs her up. King and queen mate, a skill you'll use **in almost every game**.":
      'Qh4#. Die Dame gibt auf der h-Linie Schach, dein König unterstützt sie. Das Matt mit König und Dame brauchst du **in fast jeder Partie**.',
    'You mastered the checkmate with queen today. Come back tomorrow for the next lesson!':
      'Heute hast du das Schachmatt mit der Dame gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 13
  'l1-d13-openings': {
    'Openings: The Basics': 'Eröffnungen: die Grundlagen',
    'Opening Basics': 'Eröffnungsgrundlagen',
    'The opening is the **first few moves** of a game, where both players set up their pieces. A good opening gets your pieces **ready to attack and defend** before the real fight.':
      'Die Eröffnung sind die **ersten Züge** einer Partie, in denen beide Seiten ihre Figuren aufstellen. Eine gute Eröffnung macht deine Figuren **bereit zum Angreifen und Verteidigen**, bevor der echte Kampf beginnt.',
    'Principle 1 of 5: Control the Center': 'Prinzip 1 von 5: Kontrolliere das Zentrum',
    'The middle of the board, **d4, d5, e4, e5**, is the most valuable real estate. Both sides are already **fighting for it** after move 1.':
      'Die Mitte des Bretts, **d4, d5, e4, e5**, ist das wertvollste Gelände. Beide Seiten **kämpfen schon ab dem ersten Zug** darum.',
    'Control the center: the fight for **d4, d5, e4, e5**.':
      'Kontrolliere das Zentrum: der Kampf um **d4, d5, e4, e5**.',
    'Principle 2 of 5: Develop Your Pieces': 'Prinzip 2 von 5: Entwickle deine Figuren',
    'Bring your **knights and bishops out** before anything else. Both knights are already in the game here.':
      'Bring zuerst deine **Springer und Läufer ins Spiel**. Hier sind beide Springer schon draußen.',
    'Knights out first, **bishops next**.': 'Zuerst die Springer, **dann die Läufer**.',
    "Principle 3 of 5: Don't Move the Same Piece Twice": 'Prinzip 3 von 5: Zieh nicht zweimal mit derselben Figur',
    "Every knight and bishop here moved **exactly once**. That's why development is this far ahead.":
      'Jeder Springer und jeder Läufer hat hier **genau einmal** gezogen. Deshalb ist die Entwicklung schon so weit.',
    'Four pieces developed, each moved **only once**.': 'Vier Figuren entwickelt, jede **nur einmal** gezogen.',
    'Principle 4 of 5: Castle Early': 'Prinzip 4 von 5: Rochiere früh',
    'Get your **king to safety** as soon as you can. White just did: the king is tucked in the corner.':
      'Bring deinen **König so früh wie möglich in Sicherheit**. Weiß hat es gerade getan: Der König steht geschützt in der Ecke.',
    'Castled. King **safe in the corner**.': 'Rochiert. Der König steht **sicher in der Ecke**.',
    'Principle 5 of 5: Keep Your Queen Home for Now': 'Prinzip 5 von 5: Lass die Dame vorerst zu Hause',
    "Bring the queen out too early and your opponent **attacks her and gains time**. White's queen hasn't moved yet. That's fine this early.":
      'Holst du die Dame zu früh raus, **greift dein Gegenüber sie an und gewinnt Zeit**. Die weiße Dame hat noch nicht gezogen. So früh ist das völlig in Ordnung.',
    'Both queens still home. **No rush.**': 'Beide Damen noch zu Hause. **Keine Eile.**',
    'Ready for Your First Opening?': 'Bereit für deine erste Eröffnung?',
    'Next: the **London System**, one of the simplest and most popular openings for White.':
      'Als Nächstes: das **Londoner System**, eine der einfachsten und beliebtesten Eröffnungen für Weiß.',
    'Time to see it **in action**.': 'Zeit, es **in Aktion** zu sehen.',
    'London System': 'Londoner System',
    'London S.': 'Londoner S.',
    'Your First Opening: The London System': 'Deine erste Eröffnung: das Londoner System',
    'Play it together. **Follow the arrow** for each move. I play Black.':
      'Spielen wir sie zusammen. **Folge dem Pfeil** bei jedem Zug. Ich spiele Schwarz.',
    "Follow the **London System's plan**.": 'Folge dem **Plan des Londoner Systems**.',
    'You just played the **first 5 moves** of the London System.':
      'Du hast gerade die **ersten 5 Züge** des Londoner Systems gespielt.',
    'You mastered the opening today. Come back tomorrow for the next lesson!':
      'Heute hast du die Grundlagen der Eröffnung gelernt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 14 - prva partija protiv Pawnyja
  'l1-d14-first-game': {
    'Game 1.0': 'Partie 1.0',
    'Your first game is complete! 🎉': 'Deine erste Partie ist geschafft! 🎉',
    'Meet Pawny': 'Das ist Pawny',
    'Rated 100–300': 'Elo 100–300',
    'Time for your First game': 'Zeit für deine erste Partie',
    'All the lessons led here. Meet **Pawny**, your first opponent. Rated 100 to 300, still figuring out how bishops move. **Loses pieces for fun.** Perfect for a real first game.':
      'Alle Lektionen haben hierher geführt. Das ist **Pawny**, dein erster Gegner. Elo 100 bis 300, rätselt noch, wie Läufer ziehen. **Verliert gern mal Figuren.** Perfekt für eine echte erste Partie.',
    'Start Play': 'Spiel starten',
    'Your First Game': 'Deine erste Partie',
    "Make your first move **whenever you're ready**.": 'Mach deinen ersten Zug, **wann immer du willst**.',
    "Interesting game. Your **first real match**, no puzzles, no hints. That's chess now.":
      'Spannende Partie. Deine **erste echte Partie**, ohne Aufgaben, ohne Tipps. Das ist jetzt Schach.',
    "I only just learned how bishops move. Don't tell anyone.":
      'Ich habe gerade erst gelernt, wie Läufer ziehen. Sag’s keinem.',
    'This is the first game where nobody yells at me for hanging my queen.':
      'Das ist die erste Partie, in der mich niemand anschreit, weil ich meine Dame eingestellt habe.',
    "My last training partner resigned on move 3. You're already ahead of him.":
      'Mein letzter Trainingspartner hat im 3. Zug aufgegeben. Du bist schon weiter als er.',
    "I'm still counting squares in my head. Don't rush me.":
      'Ich zähle die Felder noch im Kopf. Hetz mich nicht.',
    "Neither of us fully knows what we're doing. That's the fun part.":
      'Keiner von uns weiß so richtig, was er tut. Das ist ja das Lustige.',
    "I'd castle now if I remembered which side.": 'Ich würde jetzt rochieren, wenn ich wüsste, auf welche Seite.',
    "This is the longest I've survived all week.": 'So lange habe ich die ganze Woche nicht überlebt.',
    "Every move you make, I'm taking notes.": 'Bei jedem deiner Züge mache ich mir Notizen.',
    'Grandmasters probably started exactly like this. Probably.':
      'Großmeister haben wahrscheinlich genau so angefangen. Wahrscheinlich.',
    'Still here. Still confused. Still fun.': 'Immer noch da. Immer noch verwirrt. Immer noch lustig.',
    "You've got more of a plan than I do.": 'Du hast mehr Plan als ich.',
    "This board's seen worse games. Mine, mostly.": 'Dieses Brett hat schon schlimmere Partien gesehen. Meistens meine.',
    'I respect a player who thinks before moving. Unlike me.':
      'Ich respektiere alle, die vor dem Ziehen nachdenken. Anders als ich.',
    'Real chess feels different than the puzzles.': 'Echtes Schach fühlt sich anders an als die Aufgaben.',
    'Whatever happens next, this counts as your first real game.':
      'Egal, was jetzt passiert: Das zählt als deine erste echte Partie.',
    'Nice and steady.': 'Ruhig und sicher.',
    "You're reading the position well.": 'Du liest die Stellung gut.',
    'That was a thoughtful choice.': 'Das war eine überlegte Wahl.',
    'Keep that rhythm going.': 'Halt diesen Rhythmus.',
    'Smart move.': 'Kluger Zug.',
    "You're finding your footing fast.": 'Du findest dich schnell zurecht.',
    "That's real progress.": 'Das ist echter Fortschritt.',
    'Patient play like that pays off.': 'So geduldig zu spielen zahlt sich aus.',
    "You're playing with real focus.": 'Du spielst richtig konzentriert.',
    'Nice instincts there.': 'Gutes Gespür.',
    'Every move like that adds up.': 'Jeder Zug wie dieser zählt.',
    "You're getting the hang of this.": 'Du kriegst den Dreh raus.',
    'Good sense on that one.': 'Gutes Gefühl bei dem hier.',
    "You're settling in nicely.": 'Du kommst gut rein.',
    'That kind of focus wins games.': 'Mit so viel Konzentration gewinnt man Partien.',
    'You mastered the first game today. Come back tomorrow for the next lesson!':
      'Heute hast du deine erste Partie gespielt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 15
  'l1-d15-castling-rules': {
    'Castling Rules: When You Can’t Castle': 'Rochaderegeln: Wann du nicht rochieren darfst',
    'Castling Rules': 'Rochaderegeln',
    "Castling isn't always allowed. First you'll learn **when you can't castle**. Then you'll use those rules to **stop your opponent from castling**.":
      'Rochieren ist nicht immer erlaubt. Zuerst lernst du, **wann du nicht rochieren darfst**. Dann nutzt du diese Regeln, um **deinem Gegenüber die Rochade zu verbauen**.',
    'Position 1: The King Has Already Moved': 'Stellung 1: Der König hat schon gezogen',
    "White's king is on e2, not e1. Rule #1: once your king moves, even one square, **you lose the right to castle** for the rest of the game, even if it comes back to e1. No castling for White, either side.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Der weiße König steht auf e2, nicht auf e1. Regel Nr. 1: Sobald dein König zieht, auch nur ein Feld, **verlierst du das Recht zu rochieren**, für den Rest der Partie, selbst wenn er nach e1 zurückkehrt. Weiß kann auf keiner Seite rochieren.\n\nFürs Erste **lernen wir nur**. Gleich probierst du es selbst.',
    'The king moved. Castling rights are **gone for good**.':
      'Der König hat gezogen. Das Rochaderecht ist **für immer weg**.',
    'Position 2: One Rook Has Moved': 'Stellung 2: Ein Turm hat gezogen',
    "White's queenside rook already stepped from a1 to b1. A rook move only costs castling **on that rook's side**. Queenside (O-O-O) is gone for both sides. Kingside (O-O) is still legal: the h1 rook and the king never moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Der weiße Turm am Damenflügel ist schon von a1 nach b1 gezogen. Ein Turmzug kostet die Rochade **nur auf der Seite dieses Turms**. Die lange Rochade (O-O-O) ist für immer weg. Die kurze Rochade (O-O) ist noch erlaubt: Der Turm auf h1 und der König haben nie gezogen.\n\nFürs Erste **lernen wir nur**. Gleich probierst du es selbst.',
    'Queenside rook moved. O-O-O is gone, **O-O is still fine**.':
      'Der Turm am Damenflügel hat gezogen. O-O-O ist weg, **O-O geht noch**.',
    'Castle on the Side You Still Can': 'Rochiere auf der Seite, die noch geht',
    'Castle on the side where castling is **still legal**.':
      'Rochiere auf der Seite, auf der die Rochade **noch erlaubt ist**.',
    'O-O. Castled **kingside**, the side you still had.': 'O-O. **Kurz** rochiert, die Seite, die dir noch blieb.',
    "We want **the castle** here. Other moves aren't the point right now.":
      'Hier wollen wir **die Rochade**. Andere Züge sind gerade nicht das Thema.',
    'Position 3: The Other Rook Has Moved': 'Stellung 3: Der andere Turm hat gezogen',
    "Now the other rook: White moved it from h1 to g1 to support the pawn storm. Same rule, mirrored. O-O is gone because **that rook moved**. O-O-O is still fine: the a1 rook and the king haven't moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Jetzt der andere Turm: Weiß hat ihn von h1 nach g1 gezogen, um den Bauernsturm zu unterstützen. Gleiche Regel, gespiegelt. O-O ist weg, weil **dieser Turm gezogen hat**. O-O-O geht noch: Der Turm auf a1 und der König haben nicht gezogen.\n\nFürs Erste **lernen wir nur**. Gleich probierst du es selbst.',
    'Kingside rook moved. O-O is gone, **O-O-O is still fine**.':
      'Der Turm am Königsflügel hat gezogen. O-O ist weg, **O-O-O geht noch**.',
    "So, What's the Move?": 'Also, welcher Zug ist es?',
    'O-O-O. Castled **queenside**, the only side left.': 'O-O-O. **Lang** rochiert, die einzige Seite, die noch blieb.',
    "We want **a castle** here. Other moves aren't the point right now.":
      'Hier wollen wir **eine Rochade**. Andere Züge sind gerade nicht das Thema.',
    'Position 4: A Bishop Attacks the Crossing Square': 'Stellung 4: Ein Läufer greift das Durchgangsfeld an',
    "Having the right to castle isn't enough. The move must also be legal **right now**. The king can never cross a square that's **under attack**. Black's bishop covers f1, the square the king crosses to reach g1, so O-O is illegal this turn.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Das Recht zu rochieren reicht nicht. Der Zug muss auch **genau jetzt** erlaubt sein. Der König darf nie über ein Feld ziehen, das **angegriffen wird**. Der schwarze Läufer kontrolliert f1, das Feld, über das der König nach g1 zieht, also ist O-O in diesem Zug nicht erlaubt.\n\nFürs Erste **lernen wir nur**. Gleich probierst du es selbst.',
    "f1 is attacked. The king **can't cross it**, so O-O is out.":
      'f1 wird angegriffen. Der König **darf nicht darüber**, also fällt O-O aus.',
    'Position 5: A Queen Attacks the Landing Square': 'Stellung 5: Eine Dame greift das Zielfeld an',
    "Same idea, different square. Now g1 itself, where the king would land, is covered by the black queen on the g-file. **Landing square attacked** means no castling to that side, even with no check and no king move.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Gleiche Idee, anderes Feld. Jetzt wird g1 selbst, wo der König landen würde, von der schwarzen Dame auf der g-Linie kontrolliert. **Zielfeld angegriffen** heißt: keine Rochade auf diese Seite, selbst ohne Schach und ohne Königszug.\n\nFürs Erste **lernen wir nur**. Gleich probierst du es selbst.',
    'g1 is attacked. O-O is out, **O-O-O is still open**.':
      'g1 wird angegriffen. O-O fällt aus, **O-O-O ist noch möglich**.',
    'One Castle Is Still Possible Here': 'Eine Rochade geht hier noch',
    'Find the castle that is **still legal**.': 'Finde die Rochade, die **noch erlaubt ist**.',
    'O-O-O. The **queenside castle** was still legal.': 'O-O-O. Die **lange Rochade** war noch erlaubt.',
    "Position 6: The Trick, an Attacked Square That Doesn't Matter":
      'Stellung 6: Der Trick, ein angegriffenes Feld, das keine Rolle spielt',
    "The part almost nobody knows. Castling is only blocked by **squares the king itself touches**: where it starts, every square it crosses, and where it lands. For Black's queenside castle that's e8, d8 and c8 only. b8 doesn't count: the rook passes it, the king never does.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Der Teil, den fast niemand kennt. Die Rochade wird nur durch **Felder verhindert, die der König selbst berührt**: wo er startet, jedes Feld, über das er zieht, und wo er landet. Bei der langen Rochade von Schwarz sind das nur e8, d8 und c8. b8 zählt nicht: Der Turm zieht darüber, der König nie.\n\nFürs Erste **lernen wir nur**. Gleich probierst du es selbst.',
    'Only squares **the king itself touches** matter.': 'Es zählen nur Felder, **die der König selbst berührt**.',
    'So: Is Black’s Queenside Castle Still Legal Here, Even With White’s Queen Attacking b8?':
      'Also: Ist die lange Rochade von Schwarz hier noch erlaubt, obwohl die weiße Dame b8 angreift?',
    'Is Black’s queenside castle **still legal** here, with White’s queen on b1 attacking b8?':
      'Ist die lange Rochade von Schwarz hier **noch erlaubt**, wenn die weiße Dame auf b1 das Feld b8 angreift?',
    Yes: 'Ja',
    No: 'Nein',
    'Check which squares **the king** actually touches.': 'Prüf, welche Felder **der König** wirklich berührt.',
    "Yes, it's legal. It doesn't look it. The queen attacks b8, a square the king **never crosses or lands on**, so it changes nothing. Only e8, d8 and c8 matter.":
      'Ja, sie ist erlaubt. Sieht nicht so aus. Die Dame greift b8 an, ein Feld, über das der König **nie zieht und auf dem er nie landet**, also ändert das nichts. Nur e8, d8 und c8 zählen.',
    'One More Thing to Remember': 'Noch eine Sache zum Merken',
    "One more thing: castling is **a king move**. Over the board or online, you move the king two squares toward the rook. Never touch the rook first. That's the habit to build.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Noch eine Sache: Die Rochade ist **ein Königszug**. Am Brett oder online ziehst du den König zwei Felder in Richtung Turm. Fass nie zuerst den Turm an. Das ist die Gewohnheit, die du dir aneignen solltest.\n\nFürs Erste **lernen wir nur**. Gleich probierst du es selbst.',
    'Castling is always **a king move**, two squares toward the rook.':
      'Die Rochade ist immer **ein Königszug**, zwei Felder in Richtung Turm.',
    'Stop the Castle!': 'Verhindere die Rochade!',
    "Now flip it around: you're the one trying to **stop your opponent** from castling. Find the move.":
      'Jetzt andersherum: Du versuchst, **deinem Gegenüber die Rochade zu verbauen**. Finde den Zug.',
    'Time to **take that option away** from your opponent.':
      'Zeit, deinem Gegenüber **diese Möglichkeit zu nehmen**.',
    "Let's Go": 'Los geht’s',
    'Puzzle 1: Cut It Off With a Bishop': 'Aufgabe 1: Mit dem Läufer abschneiden',
    'White to move. Black is ready to castle queenside. **Find the move** that stops it.':
      'Weiß am Zug. Schwarz will lang rochieren. **Finde den Zug**, der das verhindert.',
    "Which diagonal from your bishop reaches **Black's back rank**?":
      'Welche Diagonale deines Läufers erreicht die **schwarze Grundreihe**?',
    "Exactly. Bf5 **covers c8**, the king's landing square. No legal O-O-O for Black now.":
      'Genau. Bf5 **kontrolliert c8**, das Zielfeld des Königs. Jetzt hat Schwarz kein erlaubtes O-O-O mehr.',
    "That doesn't **stop the castle**. Try again.": 'Das **verhindert die Rochade** nicht. Versuch es nochmal.',
    'That stops the castle. It also leaves your bishop **stuck in the corner** for nothing. Find a square that does the same job.':
      'Das verhindert die Rochade. Aber dein Läufer **steckt dann umsonst in der Ecke fest**. Finde ein Feld, das denselben Zweck erfüllt.',
    'Ba6 also covers c8, same as Bf5, from a **much less useful square**.':
      'Ba6 kontrolliert auch c8, genau wie Bf5, aber von einem **viel weniger nützlichen Feld**.',
    "Check. Black can't block or capture, so the king must move, and then queenside castling is **gone for good** (remember Position 1).":
      'Schach. Schwarz kann nichts dazwischenstellen und nicht schlagen, also muss der König ziehen, und dann ist die lange Rochade **für immer weg** (denk an Stellung 1).',
    "Got it, Qh3 **covers c8**, the king's landing square. Same result, different square.":
      'Genau, Qh3 **kontrolliert c8**, das Zielfeld des Königs. Gleiches Ergebnis, anderes Feld.',
    "That works too. It's **check**, so the king has to move. And once the king moves, castling is **gone for good**.":
      'Das geht auch. Es ist **Schach**, also muss der König ziehen. Und sobald der König zieht, ist die Rochade **für immer weg**.',
    "It's **check**, so no castling this turn. Your queen is **hanging**, though: Black takes it with bxc6.":
      'Es ist **Schach**, also keine Rochade in diesem Zug. Aber deine Dame **hängt**: Schwarz schlägt sie mit bxc6.',
    'Puzzle 2: Cut It Off With a Queen': 'Aufgabe 2: Mit der Dame abschneiden',
    'Same idea, bigger piece. **Find the queen move** that stops Black’s castle.':
      'Gleiche Idee, größere Figur. **Finde den Damenzug**, der die schwarze Rochade verhindert.',
    'Look at the diagonal from h4 or h3. Which back-rank square does it reach, and does **the king pass through it**?':
      'Schau dir die Diagonale von h4 oder h3 an. Welches Feld der Grundreihe erreicht sie, und **zieht der König darüber**?',
    "Got it, Qh4 **hits d8**, the square the king has to pass through. Doesn't matter that c8 itself is totally safe.":
      'Genau, Qh4 **greift d8 an**, das Feld, über das der König ziehen muss. Dass c8 selbst völlig sicher ist, spielt keine Rolle.',
    'Puzzle 3: Cut It Off With a Knight': 'Aufgabe 3: Mit dem Springer abschneiden',
    'One more, with a knight. **Find the move** that stops Black’s kingside castle.':
      'Noch eine, mit dem Springer. **Finde den Zug**, der die kurze Rochade von Schwarz verhindert.',
    "Which knight move attacks a **dark square** right next to Black's king?":
      'Welcher Springerzug greift ein **dunkles Feld** direkt neben dem schwarzen König an?',
    "Ne6! It **attacks f8**, right in the king's path. No legal O-O for Black now.":
      'Ne6! Er **greift f8 an**, genau auf dem Weg des Königs. Jetzt hat Schwarz kein erlaubtes O-O mehr.',
    'Repeat Lesson': 'Lektion wiederholen',
    'You mastered the castling today. Come back tomorrow for the next lesson!':
      'Heute hast du die Rochaderegeln gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 16
  'l1-d16-puzzle-time': {
    'Puzzle time!': 'Zeit für Aufgaben!',
    '5 for 5.': '5 von 5.',
    'Puzzle Time!': 'Zeit für Aufgaben!',
    'A puzzle is a chess position where you find the **best move** to win an advantage. This one is simple: one position, one move. Find the piece you can **take for free**. Tap it, then tap where it lands.':
      'Eine Aufgabe ist eine Schachstellung, in der du den **besten Zug** findest, um einen Vorteil zu gewinnen. Diese hier ist einfach: eine Stellung, ein Zug. Finde die Figur, die du **gratis schlagen** kannst. Tippe deine Figur an, dann das Feld, auf dem sie landet.',
    'Start Puzzling!': 'Los geht’s mit den Aufgaben!',
    'White to play: take the free piece': 'Weiß am Zug: Schlag die freie Figur',
    'First one. Scan the board for anything **undefended**.':
      'Die erste. Such auf dem Brett nach allem, was **ungedeckt** ist.',
    'Queen captured. **Nothing traded back.**': 'Dame geschlagen. **Nichts zurückgegeben.**',
    'Not that one. Something here is **hanging**. Look again.': 'Die nicht. Hier **hängt** etwas. Schau nochmal.',
    'Someone left their **queen** out in the open.': 'Da hat jemand seine **Dame** ungeschützt stehen lassen.',
    "Same idea. Check what your **rook's file** actually covers.":
      'Gleiche Idee. Prüf, was die **Linie deines Turms** wirklich abdeckt.',
    'Rook takes **bishop**. On to the next.': 'Turm schlägt **Läufer**. Weiter zur nächsten.',
    'Not quite. Look at the **file** your rook sits on.': 'Nicht ganz. Schau dir die **Linie** an, auf der dein Turm steht.',
    "A **bishop** wandered onto your rook's line.": 'Ein **Läufer** hat sich auf die Linie deines Turms verirrt.',
    'Longer reach this time. Follow the **diagonal** all the way.':
      'Diesmal weiter weg. Folge der **Diagonale** bis zum Ende.',
    'All the way **across the board**.': 'Einmal **quer übers Brett**.',
    'Try again. Your bishop sees **further** than it looks.':
      'Versuch es nochmal. Dein Läufer sieht **weiter**, als es aussieht.',
    'Check the **far corner** of that diagonal.': 'Schau in die **gegenüberliegende Ecke** dieser Diagonale.',
    "Different piece, same question: **what's hanging?**": 'Andere Figur, gleiche Frage: **Was hängt?**',
    "Knight takes the **queen**. That's the whole move.": 'Springer schlägt die **Dame**. Das ist schon der ganze Zug.',
    "Not that move. Knights jump in an **L**. Check what's in range.":
      'Nicht dieser Zug. Springer springen im **L**. Schau, was in Reichweite ist.',
    "Knights jump in an L. **Queens** don't always see it coming.":
      'Springer springen im L. **Damen** sehen das nicht immer kommen.',
    'Last one. Find the **free piece** and close it out.':
      'Die letzte. Finde die **freie Figur** und mach den Sack zu.',
    'Pawn does the work this time. Five puzzles, five pieces. Every one was **there for the taking**.':
      'Diesmal erledigt der Bauer die Arbeit. Fünf Aufgaben, fünf Figuren. Jede lag **einfach zum Mitnehmen da**.',
    'Not this time. Pawns only capture **to the side**.': 'Diesmal nicht. Bauern schlagen nur **schräg**.',
    "Pawns capture **sideways**, not straight. This one's ready.":
      'Bauern schlagen **schräg**, nicht geradeaus. Dieser hier ist bereit.',
    'You mastered the puzzle solving today. Come back tomorrow for the next lesson!':
      'Heute hast du das Lösen von Aufgaben geübt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 17
  'l1-d17-two-rooks-checkmate': {
    'Two Rooks Checkmate': 'Matt mit zwei Türmen',
    'Two rooks and a lone king. **No king support needed.** Two rooks, working together, force the king to the **edge of the board**.':
      'Zwei Türme gegen einen einsamen König. **Der eigene König muss nicht helfen.** Zwei Türme treiben den König gemeinsam an den **Rand des Bretts**.',
    'Spread your rooks out': 'Verteil deine Türme',
    "The goal: **cut off** the opponent's king. Move the rook to shrink the king's space by **one more line**.":
      'Das Ziel: den gegnerischen König **abschneiden**. Zieh den Turm so, dass der König **eine Linie weniger** Platz hat.',
    'Line your rooks up **side by side**, not on the same file. Stacked, they block each other. Spread out, they cover the whole board.':
      'Stell deine Türme **nebeneinander**, nicht auf dieselbe Linie. Übereinander blockieren sie sich. Verteilt decken sie das ganze Brett ab.',
    'Not that one. **Spread the rooks out**, not on top of each other.':
      'Der nicht. **Verteil die Türme**, nicht übereinander.',
    'Got it!': 'Verstanden!',
    'Cut off, then check': 'Abschneiden, dann Schach',
    'Now the king is cut off. One rook holds it there, **the other delivers check**. Make the move.':
      'Jetzt ist der König abgeschnitten. Ein Turm hält ihn dort fest, **der andere gibt Schach**. Mach den Zug.',
    "One rook **cuts off a rank** so the king can't cross it. The other checks and **pushes the king back**.":
      'Ein Turm **schneidet eine Reihe ab**, damit der König sie nicht überqueren kann. Der andere gibt Schach und **drängt den König zurück**.',
    'Not that one. **The other rook** delivers the check.': 'Der nicht. **Der andere Turm** gibt das Schach.',
    'After every check, **the jobs swap**. The rook that just checked becomes the new cutoff. The other lines up the next check.':
      'Nach jedem Schach **tauschen die Aufgaben**. Der Turm, der gerade Schach gegeben hat, wird zur neuen Sperre. Der andere bereitet das nächste Schach vor.',
    'Keep your distance': 'Halte Abstand',
    'The king is closing in on your rook. Slide that rook **as far from the king as possible**, along the same rank.':
      'Der König rückt deinem Turm auf die Pelle. Schieb diesen Turm **so weit wie möglich vom König weg**, auf derselben Reihe.',
    "Check too close and the king **captures your rook**. Keep the cutoff rook on the same rank, slid all the way across, **out of the king's reach**. Then you push it down another rank.":
      'Gibst du zu nah Schach, **schlägt der König deinen Turm**. Lass den Sperrturm auf derselben Reihe, ganz ans andere Ende geschoben, **außer Reichweite des Königs**. Dann drängst du ihn eine Reihe weiter.',
    'Not that one. Slide it all the way across the rank, **away from the king**.':
      'Der nicht. Schieb ihn ganz ans andere Ende der Reihe, **weg vom König**.',
    'Now finish it yourself. Same idea, **five moves to mate**.':
      'Jetzt mach es selbst fertig. Gleiche Idee, **fünf Züge bis zum Matt**.',
    'Mate in 5: finish it yourself': 'Matt in 5: Mach es selbst fertig',
    'First, **cut off the king** when you can. Then split your rooks and **take turns checking**, all the way to mate.':
      'Zuerst **schneid den König ab**, sobald es geht. Dann verteil deine Türme und **gib abwechselnd Schach**, bis zum Matt.',
    'That could work too. Learn the method that **always gets you there** first.':
      'Das könnte auch klappen. Lern zuerst die Methode, die **immer zum Ziel führt**.',
    "Ra5 cuts off rank 5. The king can't cross it. Fewer squares, no way back.":
      'Ra5 schneidet die 5. Reihe ab. Der König kann sie nicht überqueren. Weniger Felder, kein Zurück.',
    "Rooks need room to move. Keep them off the same file, or they get in each other's way.":
      'Türme brauchen Platz. Stell sie nicht auf dieselbe Linie, sonst stehen sie sich im Weg.',
    'One rook holds the rank. The other checks. Same two jobs, every time.':
      'Ein Turm hält die Reihe. Der andere gibt Schach. Immer dieselben zwei Aufgaben.',
    "Same idea, roles swapped. This rook checks now, that one holds the line. The king's running out of board.":
      'Gleiche Idee, Rollen getauscht. Jetzt gibt dieser Turm Schach, der andere hält die Linie. Dem König geht das Brett aus.',
    'You can checkmate with **two rooks** now. Every time.':
      'Jetzt kannst du mit **zwei Türmen** mattsetzen. Jedes Mal.',
    'Repeat lesson': 'Lektion wiederholen',
    'You mastered the two rooks today. Come back tomorrow for the next lesson!':
      'Heute hast du das Matt mit zwei Türmen gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 18 - druga partija protiv Pawnyja
  'l1-d18-second-game': {
    'Game 2.0': 'Partie 2.0',
    'Second game complete.': 'Zweite Partie geschafft.',
    'Pawny 2.0': 'Pawny 2.0',
    'Rated 150–350': 'Elo 150–350',
    'Time for Game 2': 'Zeit für Partie 2',
    "You've covered a lot since your first game. Time to test it. Same Pawny, a little sharper this time. Rated **150 to 350**, and paying more attention. Let's see what stuck.":
      'Seit deiner ersten Partie hast du viel gelernt. Zeit, es zu testen. Derselbe Pawny, diesmal etwas schärfer. Elo **150 bis 350**, und er passt besser auf. Mal sehen, was hängen geblieben ist.',
    Ready: 'Los geht’s!',
    'Your Second Game': 'Deine zweite Partie',
    "Make your first move **whenever you're ready**.": 'Mach deinen ersten Zug, **wann immer du willst**.',
    "Second **real game** down. Still no puzzles, still no hints. That's the part that counts.":
      'Zweite **echte Partie** gespielt. Immer noch ohne Aufgaben, immer noch ohne Tipps. Genau das zählt.',
    "I've been practicing since our last game. Don't get used to easy wins.":
      'Ich habe seit unserer letzten Partie geübt. Gewöhn dich nicht an leichte Siege.',
    "Still can't tell you why the knight moves like that. Works though.":
      'Ich kann dir immer noch nicht sagen, warum der Springer so zieht. Funktioniert aber.',
    "This one's tighter than our first game. I think.": 'Die hier ist enger als unsere erste Partie. Glaube ich.',
    'I remember losing a piece right about here last time. Not today.':
      'Ich weiß noch, dass ich letztes Mal ungefähr hier eine Figur verloren habe. Heute nicht.',
    'Somebody taught me what a fork is. Watch out.': 'Jemand hat mir beigebracht, was eine Gabel ist. Pass auf.',
    'I used to hang my queen every game. Down to every other game now.':
      'Früher habe ich in jeder Partie meine Dame eingestellt. Jetzt nur noch in jeder zweiten.',
    "You've gotten better since Game 1. Rude, honestly.":
      'Du bist seit Partie 1 besser geworden. Ehrlich gesagt ganz schön frech.',
    'This is the part where I usually panic. Not yet.':
      'Jetzt kommt die Stelle, an der ich normalerweise in Panik gerate. Noch nicht.',
    "I looked up 'good chess moves' before this game. Didn't help much.":
      'Ich habe vor dieser Partie „gute Schachzüge“ gegoogelt. Hat nicht viel gebracht.',
    "Two games in and I still don't trust my own rooks.":
      'Zwei Partien, und ich traue meinen eigenen Türmen immer noch nicht.',
    "If I win this one, I'm retiring undefeated.": 'Wenn ich die hier gewinne, trete ich ungeschlagen zurück.',
    "You're playing like you've actually done the lessons.":
      'Du spielst, als hättest du die Lektionen wirklich gemacht.',
    'I upgraded from clueless to slightly less clueless.':
      'Ich habe mich von ahnungslos zu etwas weniger ahnungslos hochgearbeitet.',
    "This board's seen one loss of mine already. Might see two.":
      'Dieses Brett hat schon eine Niederlage von mir gesehen. Vielleicht werden es zwei.',
    'Whatever happens, this one counts more than the first.':
      'Egal was passiert, die hier zählt mehr als die erste.',
    'You mastered the second game today. Come back tomorrow for the next lesson!':
      'Heute hast du deine zweite Partie gespielt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 19
  'l1-d19-pawn-promotion': {
    'Pawn Promotion': 'Die Bauernumwandlung',
    'A pawn that reaches the last rank **becomes a queen**. Racing to promote, or **stopping the other side** from doing it, decides plenty of endgames. Two racing drills, two defending.':
      'Ein Bauer, der die letzte Reihe erreicht, **wird zur Dame**. Das Wettrennen zur Umwandlung, oder **den Gegner daran zu hindern**, entscheidet viele Endspiele. Zwei Übungen zum Rennen, zwei zum Verteidigen.',
    'White to move: win the race': 'Weiß am Zug: Gewinne das Rennen',
    'This looks like a real race. Who gets a queen first? **Move fast**.':
      'Das sieht nach einem echten Rennen aus. Wer bekommt zuerst eine Dame? **Mach schnell**.',
    'You got there first. **Queen takes queen**, race won.':
      'Du warst zuerst da. **Dame schlägt Dame**, Rennen gewonnen.',
    "You have to be **fast** with your pawn. That's the only real way through.":
      'Dein Bauer muss **schnell** sein. Das ist der einzige echte Weg.',
    'Black to move: win the race': 'Schwarz am Zug: Gewinne das Rennen',
    'Your turn to race. **Push and promote** before White does.':
      'Jetzt bist du im Rennen. **Zieh vor und wandle um**, bevor Weiß es tut.',
    'Queen takes queen. You **won the race**.': 'Dame schlägt Dame. Du hast **das Rennen gewonnen**.',
    'This is a pawn race. **Whoever queens first wins**.':
      'Das ist ein Bauernrennen. **Wer zuerst eine Dame macht, gewinnt**.',
    'Black to move: catch the pawn': 'Schwarz am Zug: Hol den Bauern ein',
    "Stop. Don't just push blindly. Check if your king can **catch the pawn** first. Time to practice stopping a promotion.":
      'Stopp. Zieh nicht blind vor. Prüf zuerst, ob dein König **den Bauern einholen** kann. Zeit zu üben, wie man eine Umwandlung verhindert.',
    "You caught it. **That's a draw**. Your own pawn can't queen either, for the same reason.":
      'Du hast ihn eingeholt. **Das ist Remis**. Dein eigener Bauer kann aus demselben Grund auch keine Dame werden.',
    "That doesn't keep you in the race. Try a square **closer to the pawn's path**.":
      'Damit bleibst du nicht im Rennen. Versuch ein Feld **näher am Weg des Bauern**.',
    'White to move: catch the pawn': 'Weiß am Zug: Hol den Bauern ein',
    'Same idea, your turn to defend. **Catch the pawn** before it queens.':
      'Gleiche Idee, jetzt verteidigst du. **Hol den Bauern ein**, bevor er zur Dame wird.',
    'Pawn caught. You **stopped the promotion**.': 'Bauer eingeholt. Du hast **die Umwandlung verhindert**.',
    "That doesn't get you **closer to the pawn**. Think again.":
      'Damit kommst du **dem Bauern nicht näher**. Denk nochmal nach.',
    'You are Pawn Promotion Master!': 'Die Umwandlung hast du voll drauf!',
    'Repeat lesson': 'Lektion wiederholen',
    'You mastered the pawn promotion today. Come back tomorrow for the next lesson!':
      'Heute hast du die Bauernumwandlung gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 20
  'l1-d20-deliver-mate': {
    'Promote & Checkmate': 'Umwandeln und mattsetzen',
    'Deliver Mate': 'Setz matt',
    'Time to deliver mate': 'Zeit fürs Matt',
    "You know how to promote a pawn. Now finish the game. Race to a **queen** first, then **checkmate** the lone king with it. Stuck? Hint's got you.":
      'Du weißt, wie man einen Bauern umwandelt. Jetzt bring die Partie zu Ende. Hol dir zuerst eine **Dame**, dann setz mit ihr den einsamen König **matt**. Kommst du nicht weiter? Der Tipp hilft dir.',
    "Let's Start": 'Los geht’s',
    "Take it. **Queen for queen**, and you're up a whole board.":
      'Schlag sie. **Dame gegen Dame**, und das ganze Brett gehört dir.',
    'White to move: win the race': 'Weiß am Zug: Gewinne das Rennen',
    'Same idea as before. First queen wins the tempo. **Push**.':
      'Gleiche Idee wie vorhin. Die erste Dame gewinnt das Tempo. **Zieh vor**.',
    "Now finish it. **Corner the king**. Hint's there if you want it.":
      'Jetzt mach es fertig. **Treib den König in die Ecke**. Der Tipp ist da, wenn du ihn brauchst.',
    'The only way to win this race: **push the pawn**.':
      'Die einzige Art, dieses Rennen zu gewinnen: **Zieh den Bauern vor**.',
    Start: 'Starten',
    'Bring your **king closer** to the enemy king. Any route works, as long as each step gets nearer.':
      'Bring **deinen König** näher an den gegnerischen König. Jeder Weg geht, solange jeder Schritt dich näher bringt.',
    "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square.":
      'Vorsicht, das ist **Patt**. Der König hat keinen Zug und steht nicht im Schach. Lass ihm ein Feld.',
    "Super, that's checkmate too. Today we're learning the **kiss of death**, though: queen right next to the king, guarded by yours.":
      'Super, das ist auch Schachmatt. Heute lernen wir aber den **Todeskuss**: die Dame direkt neben dem König, gedeckt von deinem.',
    "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square until the mate.":
      'Vorsicht, das ist **Patt**. Der König hat keinen Zug und steht nicht im Schach. Lass ihm bis zum Matt ein Feld.',
    "No check, just a wall. Rank 4 is closed. The king **can't come down**.":
      'Kein Schach, nur eine Mauer. Die 4. Reihe ist zu. Der König **kommt nicht herunter**.',
    "The queen sits a **knight's jump** from the king. He's boxed in, a5 to d8.":
      'Die Dame steht einen **Springersprung** vom König entfernt. Er ist eingesperrt, von a5 bis d8.',
    'Same trick, smaller box. Only **files a to c** left.':
      'Gleicher Trick, kleinerer Käfig. Nur noch die **Linien a bis c** bleiben.',
    'Two files left. Keep **shadowing** him.': 'Noch zwei Linien. Bleib ihm **auf den Fersen**.',
    "He steps, you follow at a **knight's jump**.":
      'Er macht einen Schritt, du folgst im Abstand eines **Springersprungs**.',
    "One file left. He's **on the edge**.": 'Noch eine Linie. Er steht **am Rand**.',
    "**REMEMBER THIS, IT MATTERS!** This is the picture you want for every queen mate. The king has just **2 squares**, a7 and a8. Always leave him at least one, or it's **stalemate**. Now it's your king's turn. **King up!**":
      '**MERK DIR DAS, ES IST WICHTIG!** Dieses Bild willst du bei jedem Damenmatt sehen. Der König hat nur **2 Felder**, a7 und a8. Lass ihm immer mindestens eins, sonst ist es **Patt**. Jetzt ist dein König dran. **König nach vorn!**',
    'The queen holds the box alone. Keep walking toward **c7**.':
      'Die Dame hält den Käfig allein. Geh weiter in Richtung **c7**.',
    'Closer.': 'Näher.',
    'One more step.': 'Noch ein Schritt.',
    'Now the queen goes **right next to the king**, guarded by yours.':
      'Jetzt geht die Dame **direkt neben den König**, gedeckt von deinem.',
    'Checkmate with Queen + King': 'Schachmatt mit Dame + König',
    'No checks. The queen **boxes the king in**, step by step. Then your king comes up.':
      'Keine Schachs. Die Dame **sperrt den König ein**, Schritt für Schritt. Dann kommt dein König nach.',
    "Not that one. Follow the plan: **box first, no checks**, then bring your king. Hint's there.":
      'Der nicht. Folge dem Plan: **erst einsperren, kein Schach**, dann deinen König holen. Der Tipp ist da.',
    'Checkmate. The **kiss of death**: queen next to the king, guarded by yours.':
      'Schachmatt. Der **Todeskuss**: die Dame neben dem König, gedeckt von deinem.',
    'Congrats! You just delivered a checkmate!': 'Glückwunsch! Du hast gerade mattgesetzt!',
    'Repeat lesson': 'Lektion wiederholen',
    'You mastered the checkmate today. Come back tomorrow for the next lesson!':
      'Heute hast du das Schachmatt gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 21
  'l1-d21-opposition': {
    'King Opposition': 'Die Opposition der Könige',
    Opposition: 'Opposition',
    "Two kings, **one empty square** between them. Whoever has to move first **gives ground**. That's what decides who promotes a pawn, or who's shut out for good.":
      'Zwei Könige, **ein leeres Feld** dazwischen. Wer zuerst ziehen muss, **gibt Boden preis**. Das entscheidet, wer einen Bauern umwandelt oder wer für immer draußen bleibt.',
    'This is **opposition**. Kings facing off, one empty square between them, **same file or rank**. Whoever has to move gives ground. That lost ground is what lets a pawn slip through, or keeps one shut out for good.':
      'Das ist die **Opposition**. Die Könige stehen sich gegenüber, ein leeres Feld dazwischen, **auf derselben Linie oder Reihe**. Wer ziehen muss, gibt Boden preis. Dieser verlorene Boden lässt einen Bauern durch oder hält ihn für immer auf.',
    'Opposition: **one square** between, same file or rank.':
      'Opposition: **ein Feld** dazwischen, gleiche Linie oder Reihe.',
    'Got it!': 'Verstanden!',
    'Take the Opposition': 'Nimm die Opposition',
    'Play the move that takes the **opposition**.': 'Spiel den Zug, der die **Opposition** nimmt.',
    "That's it. Same file, **one square gap**, black has to move next.":
      'Genau. Gleiche Linie, **ein Feld Abstand**, und Schwarz muss als Nächstes ziehen.',
    'Not lined up yet. Same file or rank, **one square** between the kings.':
      'Noch nicht ausgerichtet. Gleiche Linie oder Reihe, **ein Feld** zwischen den Königen.',
    'Diagonal Opposition': 'Diagonale Opposition',
    "Opposition doesn't need to be in a straight line. **Same diagonal**, one square between them, works exactly the same way.":
      'Die Opposition muss nicht in gerader Linie sein. **Auf derselben Diagonale**, mit einem Feld dazwischen, funktioniert sie genauso.',
    'Opposition works on the **diagonal** too.': 'Die Opposition funktioniert auch auf der **Diagonale**.',
    'Find the Diagonal': 'Finde die Diagonale',
    'Now find the **diagonal opposition**.': 'Jetzt finde die **diagonale Opposition**.',
    "Same idea, different angle. The gap's **on the diagonal** now. Black still has to give way.":
      'Gleiche Idee, anderer Winkel. Der Abstand liegt jetzt **auf der Diagonale**. Schwarz muss trotzdem weichen.',
    'Not on the diagonal yet. Same distance from the corner square, **one gap** between the kings.':
      'Noch nicht auf der Diagonale. Gleicher Abstand vom Eckfeld, **ein Feld** zwischen den Königen.',
    "Good, that's the other kind of opposition. We need **the parallel one** here to keep the king out.":
      'Gut, das ist die andere Art von Opposition. Hier brauchen wir die **direkte Opposition**, um den König draußen zu halten.',
    "That still keeps the win, just not the opposition trick we're drilling. Try the move that **takes the opposition**.":
      'Das gewinnt auch noch, ist aber nicht der Oppositionstrick, den wir üben. Versuch den Zug, der **die Opposition nimmt**.',
    'Opposition Earns the Win': 'Die Opposition bringt den Sieg',
    "Here's why opposition actually matters! You've got the technique. Now use it: an extra pawn, and **opposition gets it home**.":
      'Hier siehst du, warum die Opposition wirklich wichtig ist! Die Technik hast du drauf. Jetzt nutz sie: ein Mehrbauer, und **die Opposition bringt ihn ins Ziel**.',
    "The king can't get back in front of the pawn now. **Attack c8** next. That's the square your pawn needs to promote. **Play Kd7**.":
      'Der König kommt jetzt nicht mehr vor den Bauern. Als Nächstes **greif c8 an**. Das ist das Feld, das dein Bauer zur Umwandlung braucht. **Spiel Kd7**.',
    "Now there's a **clear path to promotion**. That's why opposition matters.":
      'Jetzt ist der **Weg zur Umwandlung frei**. Deshalb ist die Opposition so wichtig.',
    'That lets the king back in front of the pawn. Look for the move that **takes the opposition** instead.':
      'So kommt der König wieder vor den Bauern. Such stattdessen den Zug, der **die Opposition nimmt**.',
    "Good, that's the other kind of opposition. We need **the parallel one** here.":
      'Gut, das ist die andere Art von Opposition. Hier brauchen wir die **direkte Opposition**.',
    'Opposition Works Both Ways': 'Die Opposition funktioniert in beide Richtungen',
    'Same idea, other side. Find the move that boots the white king **off d1**.':
      'Gleiche Idee, andere Seite. Finde den Zug, der den weißen König **von d1 vertreibt**.',
    "Opposition doesn't care about color. Whoever takes it wins the tempo. **Attack d1** next. That's the square your pawn needs to promote. **Play Kc2**.":
      'Der Opposition ist die Farbe egal. Wer sie nimmt, gewinnt das Tempo. Als Nächstes **greif d1 an**. Das ist das Feld, das dein Bauer zur Umwandlung braucht. **Spiel Kc2**.',
    'That lets the white king slip back. Look for the move that **takes the opposition** instead.':
      'So schlüpft der weiße König zurück. Such stattdessen den Zug, der **die Opposition nimmt**.',
    'Repeat lesson': 'Lektion wiederholen',
    'You mastered the opposition today. Come back tomorrow for the next lesson!':
      'Heute hast du die Opposition gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 22
  'l1-d22-material': {
    Material: 'Material',
    "What's a position evaluation?": 'Was ist eine Stellungsbewertung?',
    "Every position has a score. Part of that score is **material**: who's holding more piece value. Today you learn to count it. Get it right and **you'll know what to play for** before you make a move.":
      'Jede Stellung hat einen Wert. Ein Teil davon ist das **Material**: Wer hat mehr Figurenwert? Heute lernst du, es zu zählen. Wenn du das kannst, **weißt du, worauf du spielst**, bevor du einen Zug machst.',
    'Who has the material advantage?': 'Wer hat den Materialvorteil?',
    'Just pawns here. Count them.': 'Hier nur Bauern. Zähl sie.',
    White: 'Weiß',
    Black: 'Schwarz',
    "Count again. I'm not convinced Black's ahead there. **Pawn 1, knight 3, bishop 3, rook 5, queen 9.**":
      'Zähl nochmal. Ich bin nicht überzeugt, dass Schwarz da vorn liegt. **Bauer 1, Springer 3, Läufer 3, Turm 5, Dame 9.**',
    "Pawn: 1. Knight: 3. Bishop: 3. Rook: 5. Queen: 9. King: can't be traded. Now do the math. Simple math for you.":
      'Bauer: 1. Springer: 3. Läufer: 3. Turm: 5. Dame: 9. König: kann nicht getauscht werden. Jetzt rechne. Einfache Mathe für dich.',
    "That's the first read in every position, before a single move gets played. More material, you press it. Less material, you find another plan. This is where strategy starts.":
      'Das ist der erste Blick in jeder Stellung, bevor auch nur ein Zug gespielt wird. Mehr Material, du machst Druck. Weniger Material, du suchst einen anderen Plan. Hier beginnt die Strategie.',
    'Quick refresher': 'Kurze Auffrischung',
    "Here's what each piece is **worth**:": 'So viel ist jede Figur **wert**:',
    '♙ Pawn: 1': '♙ Bauer: 1',
    '♘ Knight: 3': '♘ Springer: 3',
    '♗ Bishop: 3': '♗ Läufer: 3',
    '♖ Rook: 5': '♖ Turm: 5',
    '♕ Queen: 9': '♕ Dame: 9',
    "♔ King: ∞ (can't be traded)": '♔ König: ∞ (kann nicht getauscht werden)',
    "Let's Start": 'Los geht’s',
    'One knight makes the difference. Spot it?': 'Ein Springer macht den Unterschied. Siehst du ihn?',
    "Count again. I'm not convinced White's ahead there. **Pawn 1, knight 3, bishop 3, rook 5, queen 9.**":
      'Zähl nochmal. Ich bin nicht überzeugt, dass Weiß da vorn liegt. **Bauer 1, Springer 3, Läufer 3, Turm 5, Dame 9.**',
    'One rook says it all.': 'Ein Turm sagt alles.',
    'One bishop tips the scale.': 'Ein Läufer gibt den Ausschlag.',
    "Count the **rooks** first, this one's not close.": 'Zähl zuerst die **Türme**, das hier ist nicht knapp.',
    "Don't just scan the center, check **every square**.": 'Schau nicht nur aufs Zentrum, prüf **jedes Feld**.',
    'A queen against two rooks. **Numbers over feelings**.': 'Eine Dame gegen zwei Türme. **Zahlen statt Bauchgefühl**.',
    'Just **one extra pawn** can be the whole story.': 'Schon **ein Mehrbauer** kann alles entscheiden.',
    'Two bishops against one rook. **Add it up**.': 'Zwei Läufer gegen einen Turm. **Zähl zusammen**.',
    'You count material now.': 'Jetzt kannst du Material zählen.',
    'Repeat lesson': 'Lektion wiederholen',
    'You mastered the material today. Come back tomorrow for the next lesson!':
      'Heute hast du gelernt, Material zu zählen. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 23
  'l1-d23-bridge': {
    'Learn & Quiz Time': 'Lernen und Quiz',
    'Chess Essentials': 'Schach-Grundwissen',
    'Rule number 1: "Up material? Start trading."': 'Regel Nummer 1: „Mehr Material? Fang an zu tauschen.“',
    "Fewer pieces on the board favors the side that's already ahead. Trade knights, bishops, rooks, queens. **Keep your pawns**, they're your endgame plan.":
      'Weniger Figuren auf dem Brett helfen der Seite, die schon vorn liegt. Tausch Springer, Läufer, Türme, Damen. **Behalte deine Bauern**, sie sind dein Plan fürs Endspiel.',
    'Start quiz': 'Quiz starten',
    'Question 1 of 10': 'Frage 1 von 10',
    "You're **ahead in material**. What's usually the smart plan?":
      'Du hast **mehr Material**. Was ist meistens der kluge Plan?',
    'Trade pieces, keep your pawns': 'Figuren tauschen, Bauern behalten',
    'Trade pawns, keep your pieces': 'Bauern tauschen, Figuren behalten',
    'Avoid every trade': 'Jeden Tausch vermeiden',
    "That's it.": 'Genau.',
    'Right.': 'Richtig.',
    "That's the one.": 'Das ist sie.',
    "Here's **how you did**.": 'So **hast du abgeschnitten**.',
    'Question 2 of 10': 'Frage 2 von 10',
    'When does the king become a **fighting piece**?': 'Wann wird der König zur **kämpfenden Figur**?',
    'The opening': 'In der Eröffnung',
    'The middlegame': 'Im Mittelspiel',
    'The endgame': 'Im Endspiel',
    'Quick refresher': 'Kurze Auffrischung',
    "Here's what each piece is **worth**:": 'So viel ist jede Figur **wert**:',
    '♙ Pawn: 1': '♙ Bauer: 1',
    '♘ Knight: 3': '♘ Springer: 3',
    '♗ Bishop: 3': '♗ Läufer: 3',
    '♖ Rook: 5': '♖ Turm: 5',
    '♕ Queen: 9': '♕ Dame: 9',
    "♔ King: ∞ (can't be traded)": '♔ König: ∞ (kann nicht getauscht werden)',
    'Question 3 of 10': 'Frage 3 von 10',
    'Which piece is **worth the most**?': 'Welche Figur ist **am meisten wert**?',
    Rook: 'Turm',
    Queen: 'Dame',
    Bishop: 'Läufer',
    'Question 4 of 10': 'Frage 4 von 10',
    'Where did chess **originally come from**?': 'Woher stammt Schach **ursprünglich**?',
    India: 'Indien',
    Italy: 'Italien',
    China: 'China',
    'Question 5 of 10': 'Frage 5 von 10',
    'What do we call the rows that go **from 1 to 8** on the board?':
      'Wie heißen die Zeilen **von 1 bis 8** auf dem Brett?',
    Files: 'Linien',
    Ranks: 'Reihen',
    Diagonals: 'Diagonalen',
    'Question 6 of 10': 'Frage 6 von 10',
    'Which phase comes **right after the opening**?': 'Welche Phase kommt **direkt nach der Eröffnung**?',
    Endgame: 'Endspiel',
    Middlegame: 'Mittelspiel',
    Checkmate: 'Schachmatt',
    'Question 7 of 10': 'Frage 7 von 10',
    "What's it called when your pawn **reaches the last rank** and becomes a queen?":
      'Wie heißt es, wenn dein Bauer **die letzte Reihe erreicht** und zur Dame wird?',
    'En passant': 'En passant',
    Castling: 'Rochade',
    Promotion: 'Umwandlung',
    'Castling: yes or no': 'Rochade: ja oder nein',
    "You can castle if **neither the king nor that rook has moved**, nothing sits between them, and the king isn't in check, doesn't pass through check, and doesn't land in check. Break any of those, it's off the table.":
      'Du darfst rochieren, wenn **weder der König noch dieser Turm gezogen haben**, nichts dazwischen steht und der König nicht im Schach steht, nicht über ein angegriffenes Feld zieht und nicht im Schach landet. Fehlt eine dieser Bedingungen, ist die Rochade vom Tisch.',
    'Question 8 of 10': 'Frage 8 von 10',
    "You **can't castle** if...": 'Du **darfst nicht rochieren**, wenn...',
    'Your king has already moved': 'dein König schon gezogen hat',
    'Your bishop already moved.': 'dein Läufer schon gezogen hat.',
    'You have more pawns than your opponent': 'du mehr Bauern hast als dein Gegenüber',
    'Question 9 of 10': 'Frage 9 von 10',
    'How many **squares** are on a chessboard?': 'Wie viele **Felder** hat ein Schachbrett?',
    'Question 10 of 10': 'Frage 10 von 10',
    'How many **pawns** does each player start with?': 'Mit wie vielen **Bauern** beginnt jede Seite?',
    'Absolute genius': 'Absolutes Genie',
    'Absolute genius! Total chess mastery, **not a single wrong answer**!':
      'Absolutes Genie! Totale Schachbeherrschung, **keine einzige falsche Antwort**!',
    'So close': 'So knapp',
    'So close! Just **one wrong answer** kept you from ultimate chess glory.':
      'So knapp! Nur **eine falsche Antwort** trennt dich vom ultimativen Schachruhm.',
    'Sharp mind': 'Scharfer Verstand',
    "Sharp mind! That's a **serious display** of chess knowledge.":
      'Scharfer Verstand! Das ist eine **beeindruckende Vorstellung** an Schachwissen.',
    'Solid score': 'Solides Ergebnis',
    'Solid score! You clearly **know your chess stuff**, almost impressed!':
      'Solides Ergebnis! Du **kennst dich im Schach** eindeutig aus, ich bin fast beeindruckt!',
    'Not bad': 'Nicht schlecht',
    'Not bad! Your chess brain is definitely **starting to kick in**.':
      'Nicht schlecht! Dein Schachhirn **kommt definitiv in Fahrt**.',
    'Halfway there': 'Halbzeit',
    'Halfway there! Average score, yet we both know you can **push higher**.':
      'Halbzeit! Ein durchschnittliches Ergebnis, aber wir wissen beide, dass du **mehr drauf hast**.',
    Ouch: 'Autsch',
    'Not a total disaster, yet your chess IQ is taking a hit. **Try again!**':
      'Keine totale Katastrophe, aber dein Schach-IQ hat einen Dämpfer bekommen. **Versuch es nochmal!**',
    'Keep practicing': 'Weiter üben',
    'Chess trivia is tough, yet you can definitely **do better** than this!':
      'Schachwissen ist knifflig, aber das kannst du definitiv **besser**!',
    'Needs work': 'Da geht noch was',
    "Well, at least it's not a 1/10... barely! **Hit retry** and test your brain again.":
      'Na ja, immerhin keine 1/10... gerade so! **Versuch es nochmal** und teste dein Hirn erneut.',
    'Back to the books': 'Zurück zu den Büchern',
    'Ouch! Did you guess every answer with your eyes closed? Time to **open the books**!':
      'Autsch! Hast du jede Antwort mit geschlossenen Augen geraten? Zeit, **die Bücher aufzuschlagen**!',
    'Repeat Quiz': 'Quiz wiederholen',
    'You mastered the chess essentials today. Come back tomorrow for the next lesson!':
      'Heute hast du das Schach-Grundwissen wiederholt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 24 - treca partija protiv Pawnyja
  'l1-d24-third-game': {
    'Game 3.0': 'Partie 3.0',
    'Third game complete.': 'Dritte Partie geschafft.',
    'Pawny 3.0': 'Pawny 3.0',
    'Rated 200–400': 'Elo 200–400',
    'Time for Game 3': 'Zeit für Partie 3',
    "Two games down against Pawny. This is the third, and **the sharpest yet**. Rated **200 to 400**. Let's see how close this one really is.":
      'Zwei Partien gegen Pawny gespielt. Das ist die dritte und **die schärfste bisher**. Elo **200 bis 400**. Mal sehen, wie knapp es diesmal wirklich wird.',
    Ready: 'Los geht’s!',
    'Game 3': 'Partie 3',
    "Make your first move **whenever you're ready**.": 'Mach deinen ersten Zug, **wann immer du willst**.',
    "Third real game down. Still no puzzles, still no hints. **Three in a row** now, that's the part that counts.":
      'Dritte echte Partie gespielt. Immer noch ohne Aufgaben, immer noch ohne Tipps. **Drei hintereinander** jetzt, genau das zählt.',
    "Third game. I'm basically a veteran now.": 'Dritte Partie. Ich bin quasi schon ein Veteran.',
    'I actually knew that opening had a name this time.':
      'Diesmal wusste ich sogar, dass diese Eröffnung einen Namen hat.',
    "Two games taught me a few things. Let's see if I actually learned them.":
      'Zwei Partien haben mir ein paar Dinge beigebracht. Mal sehen, ob ich sie wirklich gelernt habe.',
    "I still count on my fingers sometimes. Don't judge.":
      'Manchmal zähle ich noch an den Fingern ab. Nicht urteilen.',
    'This one I actually prepared for. Barely.': 'Auf die hier habe ich mich sogar vorbereitet. Ein bisschen.',
    "Whatever the score is between us, today's the one that matters.":
      'Egal, wie es zwischen uns steht: Heute ist die Partie, die zählt.',
    'Someone told me castling early is good. I did it. Feels weird.':
      'Jemand hat mir gesagt, früh rochieren ist gut. Hab ich gemacht. Fühlt sich komisch an.',
    "I've stopped hanging my queen in move ten. Progress.":
      'Ich stelle meine Dame nicht mehr im zehnten Zug ein. Fortschritt.',
    "I've watched two of my own games back. Learned more than I expected.":
      'Ich habe mir zwei meiner Partien nochmal angesehen. Mehr gelernt als gedacht.',
    "This board doesn't scare me anymore. The position still does.":
      'Dieses Brett macht mir keine Angst mehr. Die Stellung schon.',
    "I know what a fork is now. Doesn't mean I can dodge one.":
      'Ich weiß jetzt, was eine Gabel ist. Heißt nicht, dass ich einer ausweichen kann.',
    'Third game, same nerves, slightly better math.':
      'Dritte Partie, gleiche Nervosität, etwas bessere Rechenkünste.',
    "If this one goes sideways, I'm blaming the opening.": 'Wenn die hier schiefgeht, ist die Eröffnung schuld.',
    "I've read about the endgame. Reading and playing are different things.":
      'Ich habe über Endspiele gelesen. Lesen und Spielen sind zwei Paar Schuhe.',
    "Two games made me stubborn, not smart. Let's go.":
      'Zwei Partien haben mich stur gemacht, nicht schlau. Los geht’s.',
    'You mastered the third game today. Come back tomorrow for the next lesson!':
      'Heute hast du deine dritte Partie gespielt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 25
  'l1-d25-mate-in-one': {
    'Checkmate in One with the Queen': 'Matt in einem Zug mit der Dame',
    '5 for 5.': '5 von 5.',
    'Mate in One': 'Matt in einem Zug',
    'Mate in one': 'Matt in einem Zug',
    "Five positions, **one move each**. Your job: **find checkmate**. Tap the piece, then tap the square it mates from. Stuck? The hint's always there.":
      'Fünf Stellungen, **jeweils ein Zug**. Deine Aufgabe: **Finde das Schachmatt**. Tippe die Figur an, dann das Feld, von dem aus sie mattsetzt. Kommst du nicht weiter? Der Tipp ist immer da.',
    'Deliver Mate!': 'Setz matt!',
    'Queen mates on the back rank': 'Die Dame setzt auf der Grundreihe matt',
    'Find the move that ends it. **His own pawns** are in the way.':
      'Finde den Zug, der es beendet. **Seine eigenen Bauern** stehen im Weg.',
    "King's **out of moves**. Mate.": 'Der König hat **keine Züge mehr**. Matt.',
    "Not yet. Look at what's **blocking his own escape**.": 'Noch nicht. Schau, was **seine eigene Flucht blockiert**.',
    'His pawns never left home. Now they\'re the trap. Check the **back rank**.':
      'Seine Bauern haben ihr Zuhause nie verlassen. Jetzt sind sie die Falle. Schau dir die **Grundreihe** an.',
    'Queen mates with knight support': 'Die Dame setzt mit Hilfe des Springers matt',
    "One move. Your knight's **already helping**.": 'Ein Zug. Dein Springer **hilft schon mit**.',
    "Not one square left. **That's mate.**": 'Kein einziges Feld mehr. **Das ist Matt.**',
    'Not that square. The **knight** already covers one side.':
      'Nicht dieses Feld. Der **Springer** deckt schon eine Seite.',
    'The knight already covers his escape. Find the **queen move** that finishes it.':
      'Der Springer deckt seine Flucht schon ab. Finde den **Damenzug**, der es beendet.',
    'Queen and bishop mate': 'Matt mit Dame und Läufer',
    "One move finishes this. Your bishop's **lined up**.": 'Ein Zug beendet das. Dein Läufer ist **schon ausgerichtet**.',
    'Queen and bishop **close the door**. Mate.': 'Dame und Läufer **machen die Tür zu**. Matt.',
    'Not quite. Your **bishop** already does half the work.':
      'Nicht ganz. Dein **Läufer** erledigt schon die halbe Arbeit.',
    "Your bishop's already lined up. Bring the **queen in behind it**.":
      'Dein Läufer steht schon bereit. Bring die **Dame dahinter**.',
    'Queen and rook mate': 'Matt mit Dame und Turm',
    'One move. Your rook already **cuts off an escape**.': 'Ein Zug. Dein Turm **schneidet schon eine Flucht ab**.',
    'Rook cuts, **queen finishes**. Mate.': 'Der Turm schneidet ab, **die Dame vollendet**. Matt.',
    'Not that one. The **rook** already holds one side.': 'Der nicht. Der **Turm** hält schon eine Seite.',
    'The rook already cut off one side. **Queen takes the other.**':
      'Der Turm hat schon eine Seite abgeschnitten. **Die Dame übernimmt die andere.**',
    'Queen and pawn mate': 'Matt mit Dame und Bauer',
    "One move. That pawn's doing **more than you think**.": 'Ein Zug. Dieser Bauer tut **mehr, als du denkst**.',
    'Five mates, five patterns, **one queen**. You found the move each time.':
      'Fünf Matts, fünf Muster, **eine Dame**. Du hast jedes Mal den Zug gefunden.',
    'Not yet. One **pawn** already does half the job.':
      'Noch nicht. Ein **Bauer** erledigt schon die halbe Arbeit.',
    'One pawn, one queen, **nowhere for the king** to go.':
      'Ein Bauer, eine Dame und **kein Ausweg für den König**.',
    'You mastered the mate in one today. Come back tomorrow for the next lesson!':
      'Heute hast du das Matt in einem Zug gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 26
  'l1-d26-perpetual-check': {
    'Perpetual Check': 'Dauerschach',
    "That's perpetual check.": 'Das ist Dauerschach.',
    'Perpetual check': 'Dauerschach',
    'Check the king again and again. If it can never get away, **neither side can make progress**. That forces a draw. This is a **perpetual check**.':
      'Gib dem König immer wieder Schach. Wenn er nie entkommen kann, **kommt keine Seite voran**. Das erzwingt ein Remis. Das ist **Dauerschach**.',
    "Let's go": 'Los geht’s',
    'The queen alone chases a king with nowhere to hide':
      'Die Dame allein jagt einen König, der sich nirgends verstecken kann',
    "The queen alone chases this king, and **any check works**. Give check, over and over - that's the whole idea.":
      'Die Dame allein jagt diesen König, und **jedes Schach funktioniert**. Gib Schach, immer wieder: Das ist die ganze Idee.',
    "Why perpetual check? When you're **down on material**, a draw is a good result. Now see it in real positions.":
      'Warum Dauerschach? Wenn du **weniger Material** hast, ist ein Remis ein gutes Ergebnis. Jetzt sieh es dir in echten Stellungen an.',
    "The point: **check the king again and again**. Press Hint if you're stuck.":
      'Der Punkt: **Gib dem König immer wieder Schach**. Drück auf Tipp, wenn du nicht weiterkommst.',
    "That's a check, just not the safe one. Find the check that keeps the king running forever.":
      'Das ist ein Schach, aber nicht das sichere. Finde das Schach, das den König für immer auf Trab hält.',
    'Any legal check works here. **Keep the king running.**':
      'Hier funktioniert jedes legale Schach. **Halt den König auf Trab.**',
    "Let's go!": 'Los geht’s!',
    'Down material, saving half a point with a perpetual':
      'Weniger Material, mit Dauerschach einen halben Punkt retten',
    "Black is up in material. You're not winning this one. **The draw is sitting right here**. Don't let the king breathe.":
      'Schwarz hat mehr Material. Diese hier gewinnst du nicht. **Das Remis liegt direkt vor dir**. Lass den König nicht durchatmen.',
    "Same two squares, over and over. Black can't stop it. **Draw by repetition.**":
      'Immer wieder dieselben zwei Felder. Schwarz kann es nicht verhindern. **Remis durch Zugwiederholung.**',
    "That's not check. Down this much material, **check is all you've got**. Try again, or use Hint.":
      'Das ist kein Schach. Mit so viel weniger Material ist **Schach alles, was du hast**. Versuch es nochmal oder nutz den Tipp.',
    "That's a check, just not the one that holds the draw. Stick to the safe square.":
      'Das ist ein Schach, aber nicht das, das das Remis hält. Bleib beim sicheren Feld.',
    'One of **two squares** keeps this going. Hint shows you which.':
      'Eines von **zwei Feldern** hält das am Laufen. Der Tipp zeigt dir, welches.',
    'A perpetual check along the 6th rank': 'Ein Dauerschach entlang der 6. Reihe',
    'Find the perpetual check along **the 6th rank**. Black is stronger on material here, and a draw would suit you. Just dance along the 6th rank.':
      'Finde das Dauerschach entlang der **6. Reihe**. Schwarz hat hier mehr Material, und ein Remis käme dir gelegen. Tanz einfach die 6. Reihe entlang.',
    'Check, check, check. The king **never gets a say**. Three examples, one pattern.':
      'Schach, Schach, Schach. Der König hat **nie etwas zu melden**. Drei Beispiele, ein Muster.',
    'Not check. Black is ahead on material. Stay on the **6th rank** and keep checking.':
      'Kein Schach. Schwarz hat mehr Material. Bleib auf der **6. Reihe** und gib weiter Schach.',
    "That's a check, just not the one that keeps the dance going. Find the safe square on the 6th rank.":
      'Das ist ein Schach, aber nicht das, das den Tanz am Laufen hält. Finde das sichere Feld auf der 6. Reihe.',
    'Stay on the **6th rank**. Hint shows you the exact square.':
      'Bleib auf der **6. Reihe**. Der Tipp zeigt dir das genaue Feld.',
    'You mastered the perpetual check today. Come back tomorrow for the next lesson!':
      'Heute hast du das Dauerschach gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 27
  'l1-d27-chess-notation': {
    'Chess Notation': 'Die Schachnotation',
    'You can read the board now.': 'Jetzt kannst du das Brett lesen.',
    'Chess notation': 'Schachnotation',
    'The board is built from files, A to H, and ranks, 1 to 8. Put them together and every square gets its own name: **a first name** (the letter) and **a last name** (the number).':
      'Das Brett besteht aus Linien, von A bis H, und Reihen, von 1 bis 8. Setz sie zusammen, und jedes Feld bekommt seinen eigenen Namen: **einen Vornamen** (den Buchstaben) und **einen Nachnamen** (die Zahl).',
    "Let's learn!": 'Los, lernen wir!',
    "Notation isn't just for writing moves down. It's how you **see the whole board in your head**, and count moves ahead before you touch a piece.":
      'Notation ist nicht nur zum Aufschreiben von Zügen da. So **siehst du das ganze Brett im Kopf** und rechnest Züge voraus, bevor du eine Figur anfasst.',
    "Let's get started.": 'Fangen wir an.',
    "Let's go!": 'Los geht’s!',
    'Name the square': 'Nenne das Feld',
    "What's this square **called**?": 'Wie **heißt** dieses Feld?',
    "Right. That's e4.": 'Richtig. Das ist e4.',
    'Read it in **two steps**: find the letter below the square, then the number beside it. That\'s your square.':
      'Lies es in **zwei Schritten**: Such den Buchstaben unter dem Feld, dann die Zahl daneben. Das ist dein Feld.',
    'Square named.': 'Feld benannt.',
    "Right. That's a1.": 'Richtig. Das ist a1.',
    "Right. That's h8.": 'Richtig. Das ist h8.',
    "Right. That's c6.": 'Richtig. Das ist c6.',
    "Right. That's f2.": 'Richtig. Das ist f2.',
    'Find the square': 'Finde das Feld',
    "Now I'll give you the square. Find it on the board and mark it for me, right-click it on desktop, or tap it if you're on mobile. Find **d5**.":
      'Jetzt nenne ich dir das Feld. Finde es auf dem Brett und markiere es für mich: am Computer Rechtsklick, am Handy antippen. Finde **d5**.',
    "Let's read this one together. Follow the rank across, and the file up. Where they cross, that's your square.":
      'Lesen wir dieses zusammen. Folge der Reihe zur Seite und der Linie nach oben. Wo sie sich kreuzen, ist dein Feld.',
    "Here's **the square**. Take a look, then we move on.": 'Hier ist **das Feld**. Schau es dir an, dann geht es weiter.',
    "That's it. **Next square.**": 'Genau. **Nächstes Feld.**',
    'Find **b3**.': 'Finde **b3**.',
    'Find **g7**.': 'Finde **g7**.',
    'Find **a4**.': 'Finde **a4**.',
    'Find **h1**.': 'Finde **h1**.',
    'Now you learn how to **write moves**.': 'Jetzt lernst du, **Züge aufzuschreiben**.',
    'Yeah!': 'Jawohl!',
    'Writing moves': 'Züge aufschreiben',
    'In notation: King is **K**, Queen **Q**, Rook **R**, Bishop **B**, Knight **N**. Pawns get **no letter**, just the square they land on. Clear?':
      'In der Notation (mit den englischen Buchstaben): König ist **K**, Dame **Q**, Turm **R**, Läufer **B**, Springer **N**. Bauern bekommen **keinen Buchstaben**, nur das Feld, auf dem sie landen. Klar?',
    'Clear.': 'Klar.',
    'Got it!': 'Verstanden!',
    "Now that's clear, let's learn the order: first write the piece letter, then the file letter, then the rank number. An example is **Qd2**. Ready?":
      'Jetzt, wo das klar ist, lernen wir die Reihenfolge: erst der Buchstabe der Figur, dann der Buchstabe der Linie, dann die Zahl der Reihe. Ein Beispiel ist **Qd2**. Bereit?',
    'Ready.': 'Bereit.',
    'Yeap!': 'Jep!',
    'Write the move': 'Schreib den Zug auf',
    'The knight just landed on f3. How would you write this move?':
      'Der Springer ist gerade auf f3 gelandet. Wie würdest du diesen Zug aufschreiben?',
    'Right.': 'Richtig.',
    'Read it again: **letter below, number beside**. Where they cross is your square. Only one option matches.':
      'Lies nochmal: **Buchstabe unten, Zahl daneben**. Wo sie sich kreuzen, ist dein Feld. Nur eine Option passt.',
    'Move written.': 'Zug aufgeschrieben.',
    'The queen just landed on h3. How would you write this move?':
      'Die Dame ist gerade auf h3 gelandet. Wie würdest du diesen Zug aufschreiben?',
    'The bishop just landed on g2. How would you write this move?':
      'Der Läufer ist gerade auf g2 gelandet. Wie würdest du diesen Zug aufschreiben?',
    'With pawns, remember: you never write a letter first, just the square it lands on. How would you write this move?':
      'Bei Bauern gilt: Du schreibst nie einen Buchstaben davor, nur das Feld, auf dem er landet. Wie würdest du diesen Zug aufschreiben?',
    Pa4: 'Pa4',
    'Pawns **never get a letter** in notation, just their square.':
      'Bauern bekommen in der Notation **nie einen Buchstaben**, nur ihr Feld.',
    'The rook just landed on d1. How would you write this move?':
      'Der Turm ist gerade auf d1 gelandet. Wie würdest du diesen Zug aufschreiben?',
    'The king just landed on g1. How would you write this move?':
      'Der König ist gerade auf g1 gelandet. Wie würdest du diesen Zug aufschreiben?',
    "Every square has a name. Every move has a notation. That's **the whole language**.":
      'Jedes Feld hat einen Namen. Jeder Zug hat eine Notation. Das ist **die ganze Sprache**.',
    'You mastered the chess notation today. Come back tomorrow for the next lesson!':
      'Heute hast du die Schachnotation gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 28
  'l1-d28-first-opening-london': {
    'My First Opening with White - London': 'Meine erste Eröffnung mit Weiß: Londoner System',
    'You played your first opening! 🎉': 'Du hast deine erste Eröffnung gespielt! 🎉',
    'Your First Opening': 'Deine erste Eröffnung',
    "Now you're a real Player. It's time to learn the first moves of **an opening**. Let's start with a simple one and learn step by step!":
      'Jetzt spielst du richtig. Zeit, die ersten Züge **einer Eröffnung** zu lernen. Fangen wir mit einer einfachen an und lernen Schritt für Schritt!',
    Start: 'Starten',
    'Your First Opening: The London System': 'Deine erste Eröffnung: das Londoner System',
    "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of Black.":
      'Spielen wir sie zusammen, **Zug für Zug**. Folge dem Pfeil, ich kümmere mich um Schwarz.',
    "Not quite. Follow **the London System's** plan.": 'Nicht ganz. Folge dem Plan des **Londoner Systems**.',
    "That's an **illegal move**. Follow the London System line. Stuck? Tap **Hint**.":
      'Das ist ein **illegaler Zug**. Folge der Variante des Londoner Systems. Kommst du nicht weiter? Tippe auf **Tipp**.',
    '**The London System** starts in the center. Both sides grab a central pawn right away.':
      '**Das Londoner System** beginnt im Zentrum. Beide Seiten besetzen sofort mit einem Bauern die Mitte.',
    'Knights **develop** first, nothing fancy yet.': 'Die Springer **entwickeln sich** zuerst, noch nichts Besonderes.',
    'The bishop leaves home for **f4** before the e-pawn can box it in. That\'s the whole point of the London. Black opens a path for the other bishop.':
      'Der Läufer zieht nach **f4**, bevor der e-Bauer ihn einsperren kann. Das ist der ganze Sinn des Londoner Systems. Schwarz öffnet dem anderen Läufer einen Weg.',
    'White **supports the center**. Black develops, eyeing the bishop on f4.':
      'Weiß **stützt das Zentrum**. Schwarz entwickelt sich und nimmt den Läufer auf f4 ins Visier.',
    'Rather than trade it off, the bishop steps back to **g3**. Black castles into safety.':
      'Statt ihn abzutauschen, zieht sich der Läufer nach **g3** zurück. Schwarz rochiert in Sicherheit.',
    'The last knight joins in. Black strikes back at the center with **c5**.':
      'Der letzte Springer kommt dazu. Schwarz schlägt im Zentrum mit **c5** zurück.',
    'White **reinforces d4**. Black finishes developing.': 'Weiß **verstärkt d4**. Schwarz beendet die Entwicklung.',
    'The other bishop joins the game. Black **trades off** the one on g3.':
      'Der andere Läufer kommt ins Spiel. Schwarz **tauscht den auf g3 ab**.',
    "You just played a complete London System, from the first pawn move to a safe, developed position. **Castled king, solid center, every piece in play.** That's a real opening.":
      'Du hast gerade ein komplettes Londoner System gespielt, vom ersten Bauernzug bis zu einer sicheren, entwickelten Stellung. **König rochiert, Zentrum solide, alle Figuren im Spiel.** Das ist eine echte Eröffnung.',
    "Now let's see if it stuck. Same opening, this time **from memory**.":
      'Jetzt schauen wir, ob es hängen geblieben ist. Gleiche Eröffnung, diesmal **aus dem Gedächtnis**.',
    'Test Yourself: The London System': 'Teste dich: das Londoner System',
    "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of Black.":
      'Mal sehen, ob es hängen geblieben ist. Spiel dieselbe Eröffnung nochmal, diesmal **aus dem Gedächtnis**. Ich kümmere mich um Schwarz.',
    'Think back to the **pattern** you just played.': 'Denk an das **Muster**, das du gerade gespielt hast.',
    'You know **the London System** now. That line is yours.':
      'Jetzt kennst du **das Londoner System**. Diese Variante gehört dir.',
    'Test Opening': 'Eröffnung testen',
    'You mastered the the London System today. Come back tomorrow for the next lesson!':
      'Heute hast du das Londoner System gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 29
  'l1-d29-first-opening-caro-kann': {
    'My First Opening with Black - Caro-Kann': 'Meine erste Eröffnung mit Schwarz: Caro-Kann',
    'You played your first opening as Black! 🎉': 'Du hast deine erste Eröffnung mit Schwarz gespielt! 🎉',
    'Your First Opening (Black)': 'Deine erste Eröffnung (Schwarz)',
    'Your First Opening with Black': 'Deine erste Eröffnung mit Schwarz',
    "You've learned your first moves with White, but now let's do **Black**. Easy and simple, as always!":
      'Deine ersten Züge mit Weiß kennst du schon, jetzt ist **Schwarz** dran. Leicht und einfach, wie immer!',
    Start: 'Starten',
    'Your First Opening: The Caro-Kann Defense': 'Deine erste Eröffnung: die Caro-Kann-Verteidigung',
    "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of White.":
      'Spielen wir sie zusammen, **Zug für Zug**. Folge dem Pfeil, ich kümmere mich um Weiß.',
    "Not quite. Follow **the Caro-Kann's** plan.": 'Nicht ganz. Folge dem Plan der **Caro-Kann**.',
    "That's an **illegal move**. Follow the Caro-Kann line. Stuck? Tap **Hint**.":
      'Das ist ein **illegaler Zug**. Folge der Caro-Kann-Variante. Kommst du nicht weiter? Tippe auf **Tipp**.',
    '**The Caro-Kann** starts with c6, preparing ...d5 without blocking the light-squared bishop, the usual problem in the French. White claims more center with d4.':
      '**Die Caro-Kann** beginnt mit c6 und bereitet ...d5 vor, ohne den weißfeldrigen Läufer einzusperren, das übliche Problem der Französischen. Weiß nimmt sich mit d4 mehr Zentrum.',
    'Black strikes the center with **d5**. White develops a knight, adding pressure on that pawn.':
      'Schwarz greift das Zentrum mit **d5** an. Weiß entwickelt einen Springer und erhöht den Druck auf diesen Bauern.',
    'Black trades on e4. White recaptures with the knight, **centralizing** it.':
      'Schwarz tauscht auf e4. Weiß schlägt mit dem Springer zurück und **zentralisiert** ihn.',
    "The whole point of the Caro-Kann: the bishop gets out to **f5** before e6 locks it in. White's knight hops to g3, eyeing the bishop.":
      'Der ganze Sinn der Caro-Kann: Der Läufer kommt nach **f5** raus, bevor e6 ihn einsperrt. Der weiße Springer hüpft nach g3 und nimmt den Läufer ins Visier.',
    'The bishop tucks back to g6, out of reach. White starts **pushing the h-pawn**, gaining space and eyeing the bishop.':
      'Der Läufer zieht sich nach g6 zurück, außer Reichweite. Weiß beginnt, **den h-Bauern vorzuschieben**, gewinnt Raum und nimmt den Läufer ins Visier.',
    "Black plays h6, a useful little move that keeps White's pieces out of g5. White develops the other knight.":
      'Schwarz spielt h6, ein nützlicher kleiner Zug, der die weißen Figuren von g5 fernhält. Weiß entwickelt den anderen Springer.',
    'Black brings out a knight. White pushes the h-pawn again, **attacking the bishop**.':
      'Schwarz bringt einen Springer heraus. Weiß schiebt den h-Bauern erneut vor und **greift den Läufer an**.',
    'The bishop retreats once more, to h7. White develops the last bishop, eyeing it right back.':
      'Der Läufer zieht sich noch einmal zurück, nach h7. Weiß entwickelt den letzten Läufer, der ihn gleich wieder ins Visier nimmt.',
    "You just played a complete Caro-Kann Defense as Black, trading when it helped and keeping your position solid the whole way. **That's a real opening, from the other side of the board.**":
      'Du hast gerade eine komplette Caro-Kann-Verteidigung mit Schwarz gespielt, hast getauscht, wenn es half, und deine Stellung die ganze Zeit solide gehalten. **Das ist eine echte Eröffnung, von der anderen Seite des Bretts.**',
    "Now let's see if it stuck. Same opening, this time **from memory**.":
      'Jetzt schauen wir, ob es hängen geblieben ist. Gleiche Eröffnung, diesmal **aus dem Gedächtnis**.',
    'Test Yourself: The Caro-Kann Defense': 'Teste dich: die Caro-Kann-Verteidigung',
    "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of White.":
      'Mal sehen, ob es hängen geblieben ist. Spiel dieselbe Eröffnung nochmal, diesmal **aus dem Gedächtnis**. Ich kümmere mich um Weiß.',
    'Think back to the **pattern** you just played.': 'Denk an das **Muster**, das du gerade gespielt hast.',
    'You know **the Caro-Kann** now. That line is yours.': 'Jetzt kennst du **die Caro-Kann**. Diese Variante gehört dir.',
    'Test Opening': 'Eröffnung testen',
    'You mastered the the Caro-Kann Defense today. Come back tomorrow for the next lesson!':
      'Heute hast du die Caro-Kann-Verteidigung gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons Day 30 - prva zavrsna provera
  'l1-d30-graduation-test-1': {
    'Graduation Checkpoint 1': 'Abschlussprüfung: Etappe 1',
    'Graduation Test 1': 'Abschlussprüfung 1',
    'Graduation Test 1 of 2': 'Abschlussprüfung: Test 1 von 2',
    "**Sixteen questions**, everything you've learned so far. First eight are on **a real board**. Play the actual move. Last eight are **quick-fire**. Get **60%** and you move on.":
      '**Sechzehn Fragen**, alles, was du bisher gelernt hast. Die ersten acht sind **auf dem Brett**: Spiel den echten Zug. Die letzten acht sind **Schnellfragen**. Schaff **60 %** und es geht weiter.',
    'Start test': 'Test starten',
    'Piece Moves': 'Figurenzüge',
    'Show me how the rook moves. Play **any 3 legal rook moves** in a row.':
      'Zeig mir, wie der Turm zieht. Spiel **3 beliebige legale Turmzüge** hintereinander.',
    "Hold on. The rook only moves straight, along a rank or a file. It doesn't jump like the knight, and it doesn't move diagonally like the bishop.":
      'Moment. Der Turm zieht nur geradeaus, entlang einer Reihe oder Linie. Er springt nicht wie der Springer und zieht nicht schräg wie der Läufer.',
    "That's the rook. **Straight lines, any distance.**": 'Das ist der Turm. **Gerade Linien, beliebig weit.**',
    'Now the bishop. Play **any 3 legal bishop moves** in a row.':
      'Jetzt der Läufer. Spiel **3 beliebige legale Läuferzüge** hintereinander.',
    'Hold on. The bishop only moves diagonally. Never straight up a file, never across a rank.':
      'Moment. Der Läufer zieht nur schräg. Nie gerade eine Linie hinauf, nie eine Reihe entlang.',
    "That's the bishop. **Diagonals only, any distance.**": 'Das ist der Läufer. **Nur Diagonalen, beliebig weit.**',
    'Now the king. Play **any 3 legal king moves** in a row.':
      'Jetzt der König. Spiel **3 beliebige legale Königszüge** hintereinander.',
    'Hold on. The king moves one square at a time, in any direction. Never two, never a jump.':
      'Moment. Der König zieht immer ein Feld, in jede Richtung. Nie zwei, nie ein Sprung.',
    "That's the king. **One square, any direction.**": 'Das ist der König. **Ein Feld, jede Richtung.**',
    'Now the knight. Play **any 3 legal knight moves** in a row.':
      'Jetzt der Springer. Spiel **3 beliebige legale Springerzüge** hintereinander.',
    "Hold on. The knight moves in an L: two squares one way, one square the other. It's the only piece that jumps over anything in its path.":
      'Moment. Der Springer zieht im L: zwei Felder in eine Richtung, ein Feld in die andere. Er ist die einzige Figur, die über alles in ihrem Weg springt.',
    "That's the knight. **The only piece that jumps.**": 'Das ist der Springer. **Die einzige Figur, die springt.**',
    'Now the queen. Play **any 3 legal queen moves** in a row.':
      'Jetzt die Dame. Spiel **3 beliebige legale Damenzüge** hintereinander.',
    'Hold on. The queen moves any direction, any distance. Ranks, files, or diagonals. But always in a straight line.':
      'Moment. Die Dame zieht in jede Richtung, beliebig weit. Reihen, Linien oder Diagonalen. Aber immer in gerader Linie.',
    "That's the queen. **Every direction, every distance.**": 'Das ist die Dame. **Jede Richtung, jede Entfernung.**',
    'Pawn Double Step': 'Der Doppelschritt des Bauern',
    'Pawns get one special move: **two squares forward**, but only from their starting square. Play it.':
      'Bauern haben einen besonderen Zug: **zwei Felder vorwärts**, aber nur von ihrem Ausgangsfeld. Spiel ihn.',
    'A pawn moves two squares only from its **starting square**. Push it: a2 to a4.':
      'Ein Bauer zieht nur von seinem **Ausgangsfeld** zwei Felder. Zieh ihn: von a2 nach a4.',
    "That's the pawn's double step. **One-time offer, starting square only.**":
      'Das ist der Doppelschritt des Bauern. **Einmaliges Angebot, nur vom Ausgangsfeld.**',
    'Pawn Capture': 'Der Schlagzug des Bauern',
    "Pawns don't capture the way they move. Find **the diagonal capture**.":
      'Bauern schlagen nicht so, wie sie ziehen. Finde **den schrägen Schlagzug**.',
    'A pawn moves straight but **captures diagonally**. Look one square diagonally ahead.':
      'Ein Bauer zieht geradeaus, **schlägt aber schräg**. Schau ein Feld schräg nach vorn.',
    "That's how a pawn eats. **Straight to move, diagonal to capture.**":
      'So frisst ein Bauer. **Geradeaus ziehen, schräg schlagen.**',
    'Pawn Promotion Race': 'Wettrennen zur Umwandlung',
    'Play as many moves as you need, but get this pawn to **a queen** as fast as possible.':
      'Spiel so viele Züge, wie du brauchst, aber mach aus diesem Bauern so schnell wie möglich **eine Dame**.',
    "That's not how a pawn moves. Straight ahead, one square, or **two only on its first move**.":
      'So zieht ein Bauer nicht. Geradeaus, ein Feld, oder **zwei nur beim ersten Zug**.',
    "That's a queen. The fastest path used the **double-step**. Did you catch it?":
      'Das ist eine Dame. Der schnellste Weg nutzte den **Doppelschritt**. Hast du es gemerkt?',
    'Quick one': 'Schnellfrage',
    'Where did **chess** come from?': 'Woher kommt **Schach**?',
    China: 'China',
    Persia: 'Persien',
    India: 'Indien',
    Egypt: 'Ägypten',
    'Right. **India**, around the 6th century. It spread from there.':
      'Richtig. **Indien**, um das 6. Jahrhundert. Von dort hat es sich verbreitet.',
    'It started in **India**, around the 6th century, then spread through Persia and beyond.':
      'Es begann in **Indien**, um das 6. Jahrhundert, und verbreitete sich dann über Persien und weiter.',
    'The Board': 'Das Brett',
    'What does the **chessboard** consist of?': 'Woraus besteht das **Schachbrett**?',
    'Ranks and files': 'Reihen und Linien',
    'Ranks, files, and diagonals': 'Reihen, Linien und Diagonalen',
    'Right. Every line on the board is **one of those three**.':
      'Richtig. Jede Linie auf dem Brett ist **eine dieser drei**.',
    'Ranks, files and diagonals. **Diagonals** are the one people forget.':
      'Reihen, Linien und Diagonalen. Die **Diagonalen** vergessen die meisten.',
    'Piece Values': 'Figurenwerte',
    'How many points is the **queen** worth?': 'Wie viele Punkte ist die **Dame** wert?',
    'Right. The **most powerful piece** on the board.': 'Richtig. Die **stärkste Figur** auf dem Brett.',
    'The queen is worth **9 points**.': 'Die Dame ist **9 Punkte** wert.',
    'How many points is the **knight** worth?': 'Wie viele Punkte ist der **Springer** wert?',
    'Right. Same as the **bishop**.': 'Richtig. Genauso viel wie der **Läufer**.',
    'The knight is worth **3 points**.': 'Der Springer ist **3 Punkte** wert.',
    'How many points is the **rook** worth?': 'Wie viele Punkte ist der **Turm** wert?',
    'Right. Worth more than a **minor piece**, less than the queen.':
      'Richtig. Mehr wert als eine **Leichtfigur**, weniger als die Dame.',
    'The rook is worth **5 points**.': 'Der Turm ist **5 Punkte** wert.',
    'How many points is a **pawn** worth?': 'Wie viele Punkte ist ein **Bauer** wert?',
    'Right. The smallest value, **never worthless**.': 'Richtig. Der kleinste Wert, aber **nie wertlos**.',
    'A pawn is worth **1 point**.': 'Ein Bauer ist **1 Punkt** wert.',
    'Checkmate or Stalemate?': 'Schachmatt oder Patt?',
    'Look at this position. **Black to move.** Checkmate, or stalemate?':
      'Schau dir diese Stellung an. **Schwarz am Zug.** Schachmatt oder Patt?',
    Checkmate: 'Schachmatt',
    Stalemate: 'Patt',
    "Right. The king's in check, and there's **no way out**.":
      'Richtig. Der König steht im Schach, und es gibt **keinen Ausweg**.',
    'This is **checkmate**. The king is in check, with nowhere to go and nothing to block or capture with.':
      'Das ist **Schachmatt**. Der König steht im Schach, kann nirgendwohin und hat nichts zum Dazwischenstellen oder Schlagen.',
    'Same question, different position. **Black to move.** Checkmate, or stalemate?':
      'Gleiche Frage, andere Stellung. **Schwarz am Zug.** Schachmatt oder Patt?',
    "Right. No legal moves, but no check either. **That's a draw.**":
      'Richtig. Keine legalen Züge, aber auch kein Schach. **Das ist Remis.**',
    "This is **stalemate**. The king has no legal moves and isn't in check. That makes it a **draw**, not a loss.":
      'Das ist **Patt**. Der König hat keine legalen Züge und steht nicht im Schach. Damit ist es ein **Remis**, keine Niederlage.',
    'Test 1 passed': 'Test 1 bestanden',
    'Every piece, every rule, right on the board. **One more test between you and graduation.**':
      'Jede Figur, jede Regel, direkt auf dem Brett. **Nur noch ein Test bis zum Abschluss.**',
    'Start Test 2': 'Test 2 starten',
    'Not quite there': 'Noch nicht ganz',
    'You need **60%** to move on. Go back through whatever tripped you up and try again.':
      'Du brauchst **60 %**, um weiterzukommen. Schau dir an, woran es gehakt hat, und versuch es nochmal.',
  },

  // Lessons Day 31 - druga zavrsna provera
  'l1-d31-graduation-test-2': {
    'Graduation Test 2 (Final)': 'Abschlussprüfung: Test 2 (der letzte)',
    'Graduation Test 2': 'Abschlussprüfung 2',
    '**Last one.** Sixteen more questions, mixed board play and quick-fire quiz. Get **60%** and you graduate.':
      '**Der letzte.** Noch sechzehn Fragen, gemischt aus Zügen am Brett und Schnellfragen. Schaff **60 %** und du hast die Stufe abgeschlossen.',
    'Start test': 'Test starten',
    'Queen + King vs King': 'Dame + König gegen König',
    'In a king and queen versus king endgame, which piece do you need on the board with your **queen** to deliver checkmate?':
      'Im Endspiel König und Dame gegen König: Welche Figur brauchst du neben deiner **Dame** auf dem Brett, um mattzusetzen?',
    'Queen alone': 'Nur die Dame',
    'Your king': 'Deinen König',
    'Right. The queen can trap the enemy king. She always needs **her own king close by** to finish the mate.':
      'Richtig. Die Dame kann den gegnerischen König einsperren. Für das Matt braucht sie aber immer **ihren eigenen König in der Nähe**.',
    'The queen alone can never force checkmate. She needs **support from her own king**.':
      'Die Dame allein kann nie mattsetzen. Sie braucht **die Unterstützung ihres eigenen Königs**.',
    'Opening Principles': 'Eröffnungsprinzipien',
    'The opening is the start of the game. Which **two** of these actually matter? Pick both.':
      'Die Eröffnung ist der Anfang der Partie. Welche **zwei** davon sind wirklich wichtig? Wähle beide.',
    'Put your pieces in the corner': 'Die Figuren in die Ecke stellen',
    'Control the center': 'Das Zentrum kontrollieren',
    'Bring your queen out early': 'Die Dame früh rausholen',
    'Develop your pieces': 'Die Figuren entwickeln',
    'Right. **Center and development.** Everything else in the opening serves those two.':
      'Richtig. **Zentrum und Entwicklung.** Alles andere in der Eröffnung dient diesen beiden.',
    'The two that matter: **control the center** and **develop your pieces**.':
      'Die zwei wichtigen: **das Zentrum kontrollieren** und **die Figuren entwickeln**.',
    'Castling Rights': 'Das Rochaderecht',
    "Look at this position. White's king has already moved once. Which **two** of these make you lose castling rights? Pick both.":
      'Schau dir diese Stellung an. Der weiße König hat schon einmal gezogen. Durch welche **zwei** davon verlierst du das Rochaderecht? Wähle beide.',
    'Your bishop has moved': 'Dein Läufer hat gezogen',
    'Your king has moved': 'Dein König hat gezogen',
    'You traded your knights': 'Du hast deine Springer getauscht',
    "That side's rook has moved": 'Der Turm auf dieser Seite hat gezogen',
    'Right. Move your king and castling is **gone for good**. Move a rook and you lose it **only on that side**.':
      'Richtig. Ziehst du den König, ist die Rochade **für immer weg**. Ziehst du einen Turm, verlierst du sie **nur auf dieser Seite**.',
    'You lose castling when **your king moves**, or when that specific rook moves.':
      'Du verlierst die Rochade, wenn **dein König zieht** oder wenn genau dieser Turm zieht.',
    'What Is a Puzzle?': 'Was ist eine Aufgabe?',
    "What is a **puzzle** in chess? Pick the one that's true.":
      'Was ist eine **Aufgabe** im Schach? Wähle die richtige Antwort.',
    'A type of chess opening': 'Eine Art Schacheröffnung',
    'A position where you have to find the best move or sequence of moves':
      'Eine Stellung, in der du den besten Zug oder die beste Zugfolge finden musst',
    'A position where any legal move works fine': 'Eine Stellung, in der jeder legale Zug passt',
    "Right. A puzzle gives you a position and asks for the **best move**. It's practice, not a live game.":
      'Richtig. Eine Aufgabe gibt dir eine Stellung und fragt nach dem **besten Zug**. Das ist Training, keine Live-Partie.',
    "A puzzle is a position where you find the **best move**. It's practice, not a real game.":
      'Eine Aufgabe ist eine Stellung, in der du den **besten Zug** findest. Das ist Training, keine echte Partie.',
    'One Move to Mate': 'Ein Zug bis zum Matt',
    'One move to **checkmate**. Find it.': 'Ein Zug bis zum **Schachmatt**. Finde ihn.',
    'Not mate yet. Look at the **back rank**. Your king already covers the squares next to it.':
      'Noch kein Matt. Schau dir die **Grundreihe** an. Dein König deckt die Felder daneben schon.',
    "That's mate. The queen controls the **whole back rank**, and your king cuts off every escape.":
      'Das ist Matt. Die Dame kontrolliert die **ganze Grundreihe**, und dein König schneidet jede Flucht ab.',
    'Promote the Pawn': 'Wandle den Bauern um',
    'Promote this pawn. Which piece should it **become**?': 'Wandle diesen Bauern um. Was soll er **werden**?',
    'Remember the piece values. Which one is **strongest**?': 'Denk an die Figurenwerte. Welche ist **am stärksten**?',
    'Right. The queen is the strongest piece, almost always your **best promotion**.':
      'Richtig. Die Dame ist die stärkste Figur, fast immer deine **beste Umwandlung**.',
    'King Standoff': 'Könige im Duell',
    'What does this **standoff between the two kings** show?': 'Was zeigt dieses **Duell der beiden Könige**?',
    Castling: 'Rochade',
    Opposition: 'Opposition',
    Zugzwang: 'Zugzwang',
    'Right. This is **opposition**. Whoever is forced to move first has to give ground.':
      'Richtig. Das ist die **Opposition**. Wer zuerst ziehen muss, muss Boden preisgeben.',
    'This is **opposition**. The kings face off, and whoever has to move first is at a disadvantage.':
      'Das ist die **Opposition**. Die Könige stehen sich gegenüber, und wer zuerst ziehen muss, ist im Nachteil.',
    'Material Count': 'Material zählen',
    'Who has the **material advantage** here?': 'Wer hat hier den **Materialvorteil**?',
    White: 'Weiß',
    Black: 'Schwarz',
    Equal: 'Ausgeglichen',
    'Right. **White** is ahead.': 'Richtig. **Weiß** liegt vorn.',
    'White is ahead here. Count again: **bishop and three pawns** against knight and two pawns.':
      'Hier liegt Weiß vorn. Zähl nochmal: **Läufer und drei Bauern** gegen Springer und zwei Bauern.',
    'By **how many points** is White ahead?': 'Mit **wie vielen Punkten** liegt Weiß vorn?',
    'Right. **One point.** The bishop and extra pawn edge out the knight.':
      'Richtig. **Ein Punkt.** Läufer und Mehrbauer sind knapp mehr wert als der Springer.',
    'White is ahead by exactly **1 point**. Bishop plus three pawns is 6, knight plus two pawns is 5.':
      'Weiß liegt genau **1 Punkt** vorn. Läufer plus drei Bauern sind 6, Springer plus zwei Bauern sind 5.',
    'New position. Who has the **material advantage** here, White or Black?':
      'Neue Stellung. Wer hat hier den **Materialvorteil**, Weiß oder Schwarz?',
    'Right. Black is ahead. The **queen** is worth more than White\'s rook.':
      'Richtig. Schwarz liegt vorn. Die **Dame** ist mehr wert als der weiße Turm.',
    'Black is ahead here. Compare **the queen to the rook**.':
      'Hier liegt Schwarz vorn. Vergleich **die Dame mit dem Turm**.',
    'By **how many points**?': 'Mit **wie vielen Punkten**?',
    'Right. **4 points.** A queen is worth 9, a rook 5, and the pawns are even.':
      'Richtig. **4 Punkte.** Eine Dame ist 9 wert, ein Turm 5, und die Bauern sind gleich.',
    'Black is ahead by **4 points**. Queen plus six pawns is 15, rook plus six pawns is 11.':
      'Schwarz liegt **4 Punkte** vorn. Dame plus sechs Bauern sind 15, Turm plus sechs Bauern sind 11.',
    'Perpetual Check': 'Dauerschach',
    'What is **perpetual check**?': 'Was ist **Dauerschach**?',
    'When a king is checkmated multiple times in the same game':
      'Wenn ein König in derselben Partie mehrmals mattgesetzt wird',
    'When one side keeps checking the king over and over, and the game ends in a draw by repetition':
      'Wenn eine Seite dem König immer wieder Schach gibt und die Partie durch Zugwiederholung remis endet',
    'Right. Neither side can escape it, so the game ends in a **draw**.':
      'Richtig. Keine Seite kann dem entkommen, also endet die Partie **remis**.',
    'Perpetual check is one side **giving check over and over**. It never stops, so the game ends in a draw by repetition.':
      'Dauerschach heißt, eine Seite **gibt immer wieder Schach**. Es hört nie auf, also endet die Partie durch Zugwiederholung remis.',
    'Find the Square': 'Finde das Feld',
    'Find and click on **e4**.': 'Finde **e4** und klicke darauf.',
    'Not e4. Count the files from the left (a-h) and the ranks from the bottom (1-8). See where they cross.':
      'Nicht e4. Zähl die Linien von links (a-h) und die Reihen von unten (1-8). Schau, wo sie sich kreuzen.',
    "That's **e4**.": 'Das ist **e4**.',
    'Name the Square': 'Nenne das Feld',
    'Which square is **highlighted**?': 'Welches Feld ist **markiert**?',
    'Right. **g5.**': 'Richtig. **g5.**',
    "It's **g5**. Letter below, number beside. Where they cross is your square.":
      'Es ist **g5**. Buchstabe unten, Zahl daneben. Wo sie sich kreuzen, ist dein Feld.',
    'Your Opening (White)': 'Deine Eröffnung (Weiß)',
    'Which opening have you started learning to play with **White**, just the first few moves so far?':
      'Welche Eröffnung hast du mit **Weiß** angefangen zu lernen, bisher nur die ersten Züge?',
    'Italian Game': 'Italienische Partie',
    'London System': 'Londoner System',
    "Queen's Gambit": 'Damengambit',
    'Right. The **London System**. Just the opening moves so far. That\'s the start.':
      'Richtig. Das **Londoner System**. Bisher nur die ersten Züge. Das ist der Anfang.',
    "You've been learning the **London System** with White, just the first few moves so far.":
      'Du hast mit Weiß das **Londoner System** gelernt, bisher nur die ersten Züge.',
    'Your Opening (Black)': 'Deine Eröffnung (Schwarz)',
    'And which opening have you started learning to play with **Black**, again, just the first few moves?':
      'Und welche Eröffnung hast du mit **Schwarz** angefangen zu lernen, ebenfalls nur die ersten Züge?',
    'Sicilian Defense': 'Sizilianische Verteidigung',
    'French Defense': 'Französische Verteidigung',
    'Caro-Kann': 'Caro-Kann',
    'Right. The **Caro-Kann**. A solid start for Black.': 'Richtig. Die **Caro-Kann**. Ein solider Start für Schwarz.',
    "You've been learning the **Caro-Kann** with Black, just the first few moves so far.":
      'Du hast mit Schwarz die **Caro-Kann** gelernt, bisher nur die ersten Züge.',
    'Test 2 passed': 'Test 2 bestanden',
    'Score locked in. **Make sure Test 1 is done too.** Both are needed to graduate.':
      'Ergebnis gespeichert. **Achte darauf, dass auch Test 1 erledigt ist.** Für den Abschluss brauchst du beide.',
    'Not quite there': 'Noch nicht ganz',
    'You need **60%** to move on. Go back through whatever tripped you up and try again.':
      'Du brauchst **60 %**, um weiterzukommen. Schau dir an, woran es gehakt hat, und versuch es nochmal.',
    'Level 1 Graduate': 'Stufe 1 abgeschlossen',
    "Every piece, every rule, both tests. **You're not a beginner anymore.**":
      'Jede Figur, jede Regel, beide Tests. **Die Anfängerstufe hast du hinter dir.**',
  },

  // Lessons 2 Day 1
  'l2-d1-pin': {
    Pin: 'Die Fesselung',
    "That's the pin.": 'Das ist die Fesselung.',
    "A piece that can't move, or shouldn't, is a piece you can **build an attack around**. You'll be finding these every game from now on.":
      'Eine Figur, die nicht ziehen kann oder sollte, ist eine Figur, um die du **einen Angriff aufbauen** kannst. Ab jetzt findest du die in jeder Partie.',
    "A pinned piece **can't move without exposing something bigger** behind it. Sometimes that something is the king. Then it's **illegal to move at all**.":
      'Eine gefesselte Figur **kann nicht ziehen, ohne etwas Wertvolleres dahinter freizulegen**. Manchmal ist das der König. Dann ist es **überhaupt nicht erlaubt**, sie zu ziehen.',
    "Your piece attacks along a line. An enemy piece stands in front of a **more valuable one**. If that's the **king**, the pinned piece **can't legally move**. Anything else, it can. It **shouldn't**.":
      'Deine Figur greift entlang einer Linie an. Eine gegnerische Figur steht vor einer **wertvolleren**. Ist das der **König**, **darf die gefesselte Figur nicht ziehen**. Bei allem anderen darf sie. Sie **sollte es aber nicht**.',
    'Find the pin!': 'Finde die Fesselung!',
    PINNED: 'GEFESSELT',
    'Bishop pins knight to king': 'Läufer fesselt Springer an den König',
    'Play the move that **pins the knight to the king**.': 'Spiel den Zug, der **den Springer an den König fesselt**.',
    "That knight isn't going anywhere. It's **pinned to the king**. Moving it would be illegal.":
      'Dieser Springer geht nirgendwohin. Er ist **an den König gefesselt**. Ihn zu ziehen wäre illegal.',
    'Hold on. Line your bishop up with the **knight and the king**, all on the same diagonal.':
      'Moment. Bring deinen Läufer mit **Springer und König** auf eine Linie, alle auf derselben Diagonale.',
    'Rook pins knight to king': 'Turm fesselt Springer an den König',
    'Now with the rook. **Find the pin.**': 'Jetzt mit dem Turm. **Finde die Fesselung.**',
    'Same idea, different piece. The rook pins in **straight lines**: files and ranks.':
      'Gleiche Idee, andere Figur. Der Turm fesselt auf **geraden Linien**: Linien und Reihen.',
    'Hold on. Find the file with the **knight and the king** on it. Put your rook there.':
      'Moment. Finde die Linie, auf der **Springer und König** stehen. Stell deinen Turm dorthin.',
    'Bishop pins knight to queen': 'Läufer fesselt Springer an die Dame',
    "This one's different. The knight isn't pinned to the king this time. **Find the pin anyway.**":
      'Diese ist anders. Diesmal ist der Springer nicht an den König gefesselt. **Finde die Fesselung trotzdem.**',
    "This knight **could** legally move. If it does, the **queen behind it falls**. That's a relative pin. Still very good for you.":
      'Dieser Springer **dürfte** ziehen. Tut er es, **fällt die Dame dahinter**. Das ist eine relative Fesselung. Trotzdem sehr gut für dich.',
    "Hold on. The king isn't on this diagonal. **Something else valuable** is. Find it.":
      'Moment. Der König steht nicht auf dieser Diagonale. **Etwas anderes Wertvolles** schon. Finde es.',
    'Queen pins knight to king': 'Dame fesselt Springer an den König',
    'The queen pins too. She can do **everything the rook and bishop can**.':
      'Auch die Dame fesselt. Sie kann **alles, was Turm und Läufer können**.',
    "Pinned. The knight can't leave this diagonal without **walking the king into check**.":
      'Gefesselt. Der Springer kann diese Diagonale nicht verlassen, ohne **seinen König ins Schach zu stellen**.',
    'Hold on. Find the diagonal with the **knight and the king** both on it.':
      'Moment. Finde die Diagonale, auf der **Springer und König** stehen.',
    'Queen pins rook to king': 'Dame fesselt Turm an den König',
    "Last one. This time it's a **rook** in the way.": 'Die letzte. Diesmal steht ein **Turm** im Weg.',
    'Pinned along the diagonal. Five pins, three pieces. Now you **see them before your opponent does**.':
      'Auf der Diagonale gefesselt. Fünf Fesselungen, drei Figuren. Jetzt **siehst du sie vor deinem Gegenüber**.',
    'Hold on. Find the diagonal with both the **rook and the king** on it.':
      'Moment. Finde die Diagonale, auf der **Turm und König** stehen.',
    'Real game: use the pin': 'Echte Partie: Nutz die Fesselung',
    'Pins from real games': 'Fesselungen aus echten Partien',
    'Clean drills are done. Now **two real games**. Messier boards. Same weapon.':
      'Die sauberen Übungen sind vorbei. Jetzt **zwei echte Partien**. Vollere Bretter. Gleiche Waffe.',
    "Let's go!": 'Los geht’s!',
    "You're Black. **Use the power of the pin.**": 'Du spielst Schwarz. **Nutz die Kraft der Fesselung.**',
    "Checkmate. The g2 pawn **can't take**. It's pinned to the king by your bishop.":
      'Schachmatt. Der Bauer auf g2 **kann nicht schlagen**. Er ist von deinem Läufer an den König gefesselt.',
    'Hold on. Look at the **g2 pawn**. Can it really move? Then hit what it guards.':
      'Moment. Schau dir den **Bauern auf g2** an. Kann er wirklich ziehen? Dann greif an, was er deckt.',
    '**Use the power of the pin.** Win something big.': '**Nutz die Kraft der Fesselung.** Gewinne etwas Großes.',
    "Queen won. g7 couldn't take the knight. It's **pinned to the king** by your queen.":
      'Dame gewonnen. g7 konnte den Springer nicht schlagen. Er ist von deiner Dame **an den König gefesselt**.',
    'Hold on. Your queen pins the **g7 pawn**. Which square can it no longer guard?':
      'Moment. Deine Dame fesselt den **Bauern auf g7**. Welches Feld kann er nicht mehr decken?',
    'The king ran. **Now take what the knight attacks.**':
      'Der König ist geflohen. **Jetzt schlag, was der Springer angreift.**',
    'You mastered the pin today. Come back tomorrow for the next lesson!':
      'Heute hast du die Fesselung gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 2
  'l2-d2-back-rank-mate': {
    'Back Rank Mate': 'Das Grundreihenmatt',
    "That's the back rank mate.": 'Das ist das Grundreihenmatt.',
    'One of the most common ways games end, for you or against you. Give your own king **a little room to breathe**, and this never happens to you.':
      'Eine der häufigsten Arten, wie Partien enden, für dich oder gegen dich. Gib deinem eigenen König **ein bisschen Luft zum Atmen**, dann passiert dir das nie.',
    'Back rank mate': 'Grundreihenmatt',
    "A king **trapped behind its own pawns**, with nowhere to run on its own back rank. One rook or queen sliding all the way in, and **it's over**.":
      'Ein König, **gefangen hinter seinen eigenen Bauern**, ohne Fluchtfeld auf seiner Grundreihe. Ein Turm oder eine Dame gleitet ganz hinein, und **es ist vorbei**.',
    'A king **trapped behind its own pawns**. Nothing guards its row. One rook or queen slides all the way in. **Checkmate.**':
      'Ein König, **gefangen hinter seinen eigenen Bauern**. Nichts deckt seine Reihe. Ein Turm oder eine Dame gleitet ganz hinein. **Schachmatt.**',
    'Find the mate!': 'Finde das Matt!',
    MATE: 'MATT',
    'Rook mates on the back rank': 'Der Turm setzt auf der Grundreihe matt',
    '**Find the mate.**': '**Finde das Matt.**',
    "Nowhere to go. **That's the back rank mate.**": 'Kein Ausweg. **Das ist das Grundreihenmatt.**',
    'Hold on. **His own pawns** are his problem. Put your rook all the way down his row.':
      'Moment. **Seine eigenen Bauern** sind sein Problem. Zieh deinen Turm ganz hinunter auf seine Reihe.',
    "You're Black: check first, then mate": 'Du spielst Schwarz: erst Schach, dann Matt',
    "You're Black. White's king is stuck behind **its own pawns**. **Find the mate.**":
      'Du spielst Schwarz. Der weiße König steckt hinter **seinen eigenen Bauern** fest. **Finde das Matt.**',
    'Check, block, take. The blocker was **the only guard** of that row.':
      'Schach, Dazwischenziehen, Schlagen. Die dazwischengezogene Figur war **die einzige Wache** dieser Reihe.',
    "Hold on. Get your queen to **White's back rank** with check.":
      'Moment. Bring deine Dame mit Schach auf die **weiße Grundreihe**.',
    'He blocked with the queen. **Take it. Mate.**': 'Er hat die Dame dazwischengestellt. **Schlag sie. Matt.**',
    "You're Black: take with check": 'Du spielst Schwarz: Schlag mit Schach',
    'Black again. Your rook stares down **the d-file**. **Find the mate.**':
      'Wieder Schwarz. Dein Turm blickt die **d-Linie** hinunter. **Finde das Matt.**',
    "His queen fell with check. The rook block didn't help. **Same row, same trap.**":
      'Seine Dame fiel mit Schach. Der Turm dazwischen half nicht. **Gleiche Reihe, gleiche Falle.**',
    'Hold on. What sits at the **end of your d-file**? Take it.':
      'Moment. Was steht am **Ende deiner d-Linie**? Schlag es.',
    'He blocked with the rook. **Take it. Mate.**': 'Er hat den Turm dazwischengestellt. **Schlag ihn. Matt.**',
    "You're Black: check, trade, mate": 'Du spielst Schwarz: Schach, Tausch, Matt',
    "White's king sits in **the corner**. Pawns on a2 and b2 lock it in. **Find the mate.**":
      'Der weiße König steht in **der Ecke**. Die Bauern auf a2 und b2 sperren ihn ein. **Finde das Matt.**',
    'Queens off, rook in. **The corner king had no air.**':
      'Damen getauscht, Turm rein. **Der König in der Ecke hatte keine Luft.**',
    'He blocked with the queen. **Take it, with check.**':
      'Er hat die Dame dazwischengestellt. **Schlag sie, mit Schach.**',
    'His rook took back. **Now yours finishes it.**': 'Sein Turm hat zurückgeschlagen. **Jetzt macht deiner es fertig.**',
    "You're Black: queen mates on the back rank": 'Du spielst Schwarz: Die Dame setzt auf der Grundreihe matt',
    "Quick one. White's king has **the exact same problem**. Finish it.":
      'Eine schnelle. Der weiße König hat **genau dasselbe Problem**. Mach es fertig.',
    "Same pattern, either color. That's the point. **It'll happen to you too** if you're not careful.":
      'Gleiches Muster, egal welche Farbe. Genau darum geht es. **Dir passiert es auch**, wenn du nicht aufpasst.',
    "Hold on. Look at **White's back rank**. Slide your queen all the way down.":
      'Moment. Schau dir die **weiße Grundreihe** an. Schieb deine Dame ganz hinunter.',
    "You're Black: take the defended rook": 'Du spielst Schwarz: Schlag den gedeckten Turm',
    "Looks complex. It isn't. White's king has **the same problem**. Capture and finish it!":
      'Sieht kompliziert aus. Ist es nicht. Der weiße König hat **dasselbe Problem**. Schlag und mach es fertig!',
    'He has to take back. **Now finish it.**': 'Er muss zurückschlagen. **Jetzt mach es fertig.**',
    "Two rooks on one file beat one defender. **It'll happen to you too** if you're not careful.":
      'Zwei Türme auf einer Linie schlagen einen Verteidiger. **Dir passiert es auch**, wenn du nicht aufpasst.',
    'Hold on. Your rooks are **stacked on the d-file**. Start by taking on d1.':
      'Moment. Deine Türme sind auf der **d-Linie verdoppelt**. Fang an, indem du auf d1 schlägst.',
    'Real game: back rank mate': 'Echte Partie: Grundreihenmatt',
    'Back rank mates from real games': 'Grundreihenmatts aus echten Partien',
    'Easy ones done. Now **two real games**. Longer lines. **Play them to mate.**':
      'Die leichten sind erledigt. Jetzt **zwei echte Partien**. Längere Varianten. **Spiel sie bis zum Matt.**',
    "Let's go!": 'Los geht’s!',
    "You're Black. **Find the mate.** It takes three moves.":
      'Du spielst Schwarz. **Finde das Matt.** Es dauert drei Züge.',
    'Queen sacrifice, then the rook walks in. **His back rank had one guard.** You removed it.':
      'Damenopfer, dann marschiert der Turm hinein. **Seine Grundreihe hatte eine Wache.** Du hast sie beseitigt.',
    'Hold on. Start with **check**. Look at f2.': 'Moment. Fang mit **Schach** an. Schau dir f2 an.',
    'King in the corner. Now **give up the queen** on his back rank.':
      'König in der Ecke. Jetzt **opfere die Dame** auf seiner Grundreihe.',
    'His rook took. **Finish it.**': 'Sein Turm hat geschlagen. **Mach es fertig.**',
    "Last one. You're Black. **Find the mate.** Three moves again.":
      'Die letzte. Du spielst Schwarz. **Finde das Matt.** Wieder drei Züge.',
    'Same trick, other side of the board. **Sacrifice, recapture, mate.**':
      'Gleicher Trick, andere Seite des Bretts. **Opfer, Zurückschlagen, Matt.**',
    'Hold on. Your rook is on the **c-file**. Bring the queen there with check.':
      'Moment. Dein Turm steht auf der **c-Linie**. Bring die Dame mit Schach dorthin.',
    'King in the corner. **Give up the queen** on his back rank.':
      'König in der Ecke. **Opfere die Dame** auf seiner Grundreihe.',
    'You mastered the back rank mate today. Come back tomorrow for the next lesson!':
      'Heute hast du das Grundreihenmatt gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 3
  'l2-d3-rule-of-the-square': {
    'Rule of the Square': 'Die Quadratregel',
    "That's the rule of the square.": 'Das ist die Quadratregel.',
    'No calculating required. Just **the box, and whose move it is**. Especially that last part.':
      'Kein Rechnen nötig. Nur **das Quadrat, und wer am Zug ist**. Vor allem Letzteres.',
    "**Don't calculate every move.** Draw a diagonal from the pawn to the edge, drop a line to the pawn's rank, and form a square. If the king's inside it (or can step in), **it catches the pawn**. If not, **the pawn queens**.":
      '**Rechne nicht jeden Zug durch.** Zieh eine Diagonale vom Bauern bis zum Rand, dann eine Linie hinunter zur Reihe des Bauern, und bilde ein Quadrat. Steht der König darin (oder kann hineinziehen), **holt er den Bauern ein**. Wenn nicht, **wird der Bauer zur Dame**.',
    "**Don't calculate every move.** Draw the pawn's square to the edge. King inside it, or stepping in: **he catches the pawn**. Outside: **the pawn queens**.":
      '**Rechne nicht jeden Zug durch.** Zeichne das Quadrat des Bauern bis zum Rand. König drin oder zieht hinein: **Er holt den Bauern ein**. Draußen: **Der Bauer wird zur Dame**.',
    'Quiz me': 'Frag mich ab',
    'Black to move': 'Schwarz am Zug',
    'Black to move. Does the king **catch this pawn**, or does it **queen**?':
      'Schwarz am Zug. **Holt der König diesen Bauern ein**, oder **wird er zur Dame**?',
    'King catches it': 'Der König holt ihn ein',
    'Pawn queens': 'Der Bauer wird zur Dame',
    "Right. That king's **nowhere close**. The pawn walks home.":
      'Richtig. Dieser König ist **viel zu weit weg**. Der Bauer läuft durch.',
    "Draw the square from **h5 to h8** (e8 and e5). The king on a8 isn't anywhere near it, even moving first. **The pawn queens.**":
      'Zeichne das Quadrat von **h5 bis h8** (e8 und e5). Der König auf a8 ist nicht annähernd in der Nähe, selbst wenn er zuerst zieht. **Der Bauer wird zur Dame.**',
    'Next one.': 'Die nächste.',
    'White to move': 'Weiß am Zug',
    "**White to move** this time. Does Black's king catch the pawn?":
      'Diesmal ist **Weiß am Zug**. Holt der schwarze König den Bauern ein?',
    "Right. Even with White pushing first, that king's **close enough** to walk into the square and catch it.":
      'Richtig. Selbst wenn Weiß zuerst zieht, ist dieser König **nah genug**, um ins Quadrat zu gehen und ihn einzuholen.',
    'The king on f8 is **well inside the square** from c4 to c8. It catches the pawn even though White moves first.':
      'Der König auf f8 steht **mitten im Quadrat** von c4 bis c8. Er holt den Bauern ein, obwohl Weiß zuerst zieht.',
    'Unmoved pawn': 'Ungezogener Bauer',
    "This pawn hasn't moved yet. It can **push two squares** on its first move. That changes where you draw the square from. Does the king catch it?":
      'Dieser Bauer hat noch nicht gezogen. Beim ersten Zug kann er **zwei Felder ziehen**. Das ändert, von wo aus du das Quadrat zeichnest. Holt der König ihn ein?',
    'Right. The king is **close enough**.': 'Richtig. Der König ist **nah genug**.',
    'An unmoved pawn can push two squares at once, so its square starts **one rank ahead**. Count from **e3, not e2**. This king is close enough to reach it.':
      'Ein ungezogener Bauer kann auf einmal zwei Felder ziehen, also beginnt sein Quadrat **eine Reihe weiter vorn**. Zähl ab **e3, nicht e2**. Dieser König ist nah genug, um ihn zu erreichen.',
    'Black to move. Same rule as last time. **Is the king in the square?**':
      'Schwarz am Zug. Gleiche Regel wie eben. **Steht der König im Quadrat?**',
    "Right. This king **can't make it in time**. He's not inside the square.":
      'Richtig. Dieser König **schafft es nicht rechtzeitig**. Er steht nicht im Quadrat.',
    "Remember: if the king **isn't in the square** and can't step in, there's no way to catch it.":
      'Denk dran: Wenn der König **nicht im Quadrat steht** und nicht hineinziehen kann, holt er den Bauern nie ein.',
    'Look closely. **How about now?**': 'Schau genau hin. **Und jetzt?**',
    "It does. One **two-square jump** isn't enough. The king gets into the square.":
      'Doch. Ein **Doppelschritt** reicht nicht. Der König kommt ins Quadrat.',
    "The pawn isn't fast enough. Count from **a3**: the king is **already inside** the square.":
      'Der Bauer ist nicht schnell genug. Zähl ab **a3**: Der König ist **schon im Quadrat**.',
    'No calculating required. Just **the box, and whose move it is**.':
      'Kein Rechnen nötig. Nur **das Quadrat, und wer am Zug ist**.',
    'You mastered the rule of the square today. Come back tomorrow for the next lesson!':
      'Heute hast du die Quadratregel gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 4
  'l2-d4-center-control': {
    'Center Control': 'Die Zentrumskontrolle',
    "That's center control.": 'Das ist Zentrumskontrolle.',
    'Occupy it, or attack it from the side. Either counts. From now on, ask **what a move does for the center** before you play it.':
      'Besetz es oder greif es von der Seite an. Beides zählt. Frag dich ab jetzt vor jedem Zug, **was er fürs Zentrum tut**.',
    'Center control': 'Zentrumskontrolle',
    'Four squares matter more than the rest of the board combined: **d4, d5, e4, e5**. Every good opening move is fighting for **at least one of them**.':
      'Vier Felder sind wichtiger als der ganze Rest des Bretts zusammen: **d4, d5, e4, e5**. Jeder gute Eröffnungszug kämpft um **mindestens eines davon**.',
    'Four squares matter most: **d4, d5, e4, e5**. Every good opening move **fights for at least one of them**.':
      'Vier Felder zählen am meisten: **d4, d5, e4, e5**. Jeder gute Eröffnungszug **kämpft um mindestens eines davon**.',
    'Quiz me': 'Frag mich ab',
    'Fight for the center': 'Kämpf ums Zentrum',
    'Which of these **fights for the center**? Tap it, or play it on the board.':
      'Welcher dieser Züge **kämpft ums Zentrum**? Tippe ihn an oder spiel ihn auf dem Brett.',
    'Right. e4 or d4 **plants a pawn on a central square** and opens lines for your bishop and queen. a3 does nothing for the center at all.':
      'Richtig. e4 oder d4 **stellt einen Bauern auf ein Zentrumsfeld** und öffnet Linien für Läufer und Dame. a3 tut gar nichts fürs Zentrum.',
    "e4 or d4 puts a pawn **directly on a central square**. a3 doesn't touch the center in any way.":
      'e4 oder d4 stellt einen Bauern **direkt auf ein Zentrumsfeld**. a3 berührt das Zentrum überhaupt nicht.',
    'Next one.': 'Die nächste.',
    'Same idea, **next pawn**.': 'Gleiche Idee, **nächster Bauer**.',
    "Right. d4 **takes a central square**. h4 grabs space on the edge of the board. Doesn't fight for the center.":
      'Richtig. d4 **besetzt ein Zentrumsfeld**. h4 gewinnt Raum am Rand des Bretts. Kämpft nicht ums Zentrum.',
    "d4 **occupies a central square** directly. h4 is all the way on the edge. It isn't part of this fight.":
      'd4 **besetzt direkt ein Zentrumsfeld**. h4 steht ganz am Rand. Er ist nicht Teil dieses Kampfes.',
    'Knights fight from the side': 'Springer kämpfen von der Seite',
    "Knights don't have to land **on** a center square to fight for it. They just need to **attack one**. Which knight move does that?":
      'Springer müssen nicht **auf** einem Zentrumsfeld landen, um darum zu kämpfen. Es reicht, **eines anzugreifen**. Welcher Springerzug tut das?',
    'Right. Nf3 **eyes d4 and e5** from the side. Nh3 stares at the edge of the board.':
      'Richtig. Nf3 **nimmt d4 und e5 ins Visier**, von der Seite. Nh3 starrt auf den Rand des Bretts.',
    "Nf3 **attacks d4 and e5** without even moving there. Nh3 doesn't touch the center, and it's usually just a bad square for the knight.":
      'Nf3 **greift d4 und e5 an**, ohne dorthin zu ziehen. Nh3 berührt das Zentrum nicht und ist meist einfach ein schlechtes Feld für den Springer.',
    'One more **knight pair**.': 'Noch ein **Springerpaar**.',
    'Right. Nc3 **covers d5 and e4**. Real central pressure. Na3 does nothing useful and sits stuck on the edge.':
      'Richtig. Nc3 **deckt d5 und e4**. Echter Druck aufs Zentrum. Na3 bringt nichts und steckt am Rand fest.',
    'Nc3 **covers d5 and e4** from a good square. Na3 is a textbook example of a knight going nowhere.':
      'Nc3 **deckt d5 und e4** von einem guten Feld aus. Na3 ist das Lehrbuchbeispiel für einen Springer, der nirgendwo hinführt.',
    'Bishops fight from afar': 'Läufer kämpfen aus der Ferne',
    'This pair **looks similar** at first glance.': 'Dieses Paar **sieht auf den ersten Blick ähnlich aus**.',
    "Right. Bc4 **hits d5** from afar. That's why it's a real opening: **the Italian**. Be2 doesn't touch a single central square.":
      'Richtig. Bc4 **greift d5** aus der Ferne an. Deshalb ist das eine echte Eröffnung: **die Italienische Partie**. Be2 berührt kein einziges Zentrumsfeld.',
    'Bc4 **hits the center** through d5. This bishop is the active one.':
      'Bc4 **greift das Zentrum** über d5 an. Dieser Läufer ist der aktive.',
    'Occupy it, or attack it from the side. Either counts.': 'Besetz es oder greif es von der Seite an. Beides zählt.',
    'In a game: grab the center': 'In der Partie: Schnapp dir das Zentrum',
    'Now in a real game. Black played **g6** and left the center alone. **Grab it.**':
      'Jetzt in einer echten Partie. Schwarz hat **g6** gespielt und das Zentrum in Ruhe gelassen. **Schnapp es dir.**',
    '**d4.** Two pawns side by side. Whenever the opponent lets you, **take the center with both pawns**.':
      '**d4.** Zwei Bauern nebeneinander. Wann immer der Gegner es zulässt, **besetz das Zentrum mit beiden Bauern**.',
    'Hold on. You already have e4. **Put the second pawn next to it.**':
      'Moment. Du hast schon e4. **Stell den zweiten Bauern daneben.**',
    'You played **c3** for a reason. **Grab the center.**': 'Du hast **c3** nicht ohne Grund gespielt. **Schnapp dir das Zentrum.**',
    '**d4.** c3 was there to support it. Now if Black takes, **c3 takes back** and you keep two pawns in the middle.':
      '**d4.** c3 war da, um ihn zu stützen. Schlägt Schwarz jetzt, **schlägt c3 zurück** und du behältst zwei Bauern in der Mitte.',
    'Hold on. Your c3 pawn guards **one central square**. Put a pawn there.':
      'Moment. Dein Bauer auf c3 deckt **ein Zentrumsfeld**. Stell einen Bauern dorthin.',
    "You're Black: fight back": 'Du spielst Schwarz: Wehr dich',
    "Switch sides. You're Black now. White owns **two central pawns**. **How do you fight for the center?**":
      'Seitenwechsel. Jetzt spielst du Schwarz. Weiß hat **zwei Zentrumsbauern**. **Wie kämpfst du ums Zentrum?**',
    "**d5.** Hit the center with a pawn of your own. **Don't hand it over for free.**":
      '**d5.** Greif das Zentrum mit einem eigenen Bauern an. **Überlass es nicht kampflos.**',
    'Hold on. Your e6 pawn already supports **one central square**. Strike at e4 from there.':
      'Moment. Dein Bauer auf e6 stützt schon **ein Zentrumsfeld**. Greif von dort aus e4 an.',
    'You mastered the center today. Come back tomorrow for the next lesson!':
      'Heute hast du das Zentrum gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 5
  'l2-d5-opening-mistakes': {
    'Common Opening Mistakes': 'Typische Eröffnungsfehler',
    "That's how you punish a slow opening.": 'So bestraft man eine langsame Eröffnung.',
    "A move that doesn't develop, defend, or attack something real is a move **you get to use against your opponent**. Now you know what to look for, from both sides of the board.":
      'Ein Zug, der nicht entwickelt, nicht verteidigt und nichts Echtes angreift, ist ein Zug, **den du gegen dein Gegenüber nutzen kannst**. Jetzt weißt du, worauf du achten musst, von beiden Seiten des Bretts.',
    'Opening Mistakes': 'Eröffnungsfehler',
    'Common opening mistakes': 'Typische Eröffnungsfehler',
    "Two habits quietly lose more opening games than any trap does: **bringing the queen out too soon**, and **spending moves on a piece you've already developed** instead of a new one. Learn to spot them. Then punish them.":
      'Zwei Gewohnheiten kosten in der Eröffnung leise mehr Partien als jede Falle: **die Dame zu früh rausholen** und **Züge mit einer schon entwickelten Figur verschwenden** statt eine neue zu bringen. Lerne, sie zu erkennen. Dann bestrafe sie.',
    'Show me': 'Zeig’s mir',
    'The early queen': 'Die frühe Dame',
    "1.e4 e5 2.Qh5. White's queen looks aggressive, **attacking e5** along the rank. 2...Nc6 defends it. 3.Bc4, going for **a quick attack on f7**. Black has one move that does two jobs. Play it.":
      '1.e4 e5 2.Qh5. Die weiße Dame wirkt aggressiv und **greift e5** entlang der Reihe an. 2...Nc6 deckt ihn. 3.Bc4, auf **einen schnellen Angriff auf f7** aus. Schwarz hat einen Zug, der zwei Aufgaben erfüllt. Spiel ihn.',
    "3...g6! **Attacks the queen** AND blocks the diagonal she was using to eye f7. 4.Qf3, and she's on f7 again: Qxf7 would be mate. So Black plays Nf6, **developing and blocking** in one move. White's queen keeps moving. Black keeps developing. **That's the tempo** you're about to learn to take.":
      '3...g6! **Greift die Dame an** UND sperrt die Diagonale, über die sie auf f7 zielte. 4.Qf3, und sie zielt wieder auf f7: Qxf7 wäre matt. Also spielt Schwarz Nf6, **entwickelt und blockiert** in einem Zug. Die weiße Dame zieht und zieht. Schwarz entwickelt sich weiter. **Das ist das Tempo**, das du gleich gewinnen lernst.',
    'Your turn.': 'Du bist dran.',
    'Quiz me': 'Frag mich ab',
    'Punish the early queen': 'Bestraf die frühe Dame',
    "White's queen came out early and **isn't doing much**. What's Black's best response? Tap it, or play it on the board.":
      'Die weiße Dame kam früh raus und **tut nicht viel**. Was ist die beste Antwort von Schwarz? Tippe sie an oder spiel sie auf dem Brett.',
    "Right. Nf6 **attacks the queen** directly. She has to move again next turn, and you didn't spend a single extra move to make that happen.":
      'Richtig. Nf6 **greift die Dame direkt an**. Sie muss im nächsten Zug wieder ziehen, und du hast dafür keinen einzigen Extrazug gebraucht.',
    "b6 is a fine move in general. It ignores **a free shot at the queen**. Nf6 attacks her and forces her to move again. That's a tempo (extra move) you get for nothing.":
      'b6 ist an sich ein ordentlicher Zug. Aber er lässt **einen Gratis-Angriff auf die Dame** liegen. Nf6 greift sie an und zwingt sie, wieder zu ziehen. Das ist ein Tempo (ein Extrazug), das du geschenkt bekommst.',
    'Next one.': 'Die nächste.',
    "Same idea, different setup. Which move **punishes White's queen**?":
      'Gleiche Idee, andere Stellung. Welcher Zug **bestraft die weiße Dame**?',
    'Right. Bf5 **develops a piece AND attacks the queen** on d3 at the same time. The g6 pawn guards the bishop, so Qxf5 just loses her. She has to move again.':
      'Richtig. Bf5 **entwickelt eine Figur UND greift die Dame** auf d3 gleichzeitig an. Der Bauer auf g6 deckt den Läufer, also verliert Qxf5 einfach die Dame. Sie muss wieder ziehen.',
    "c6 doesn't do anything about the queen on d3. Bf5 **develops and attacks** in one move. Always look for that combination first.":
      'c6 tut nichts gegen die Dame auf d3. Bf5 **entwickelt und greift an** in einem Zug. Such immer zuerst nach dieser Kombination.',
    'Theory check': 'Theorie-Check',
    'Quick theory check. Why is bringing the queen out early **usually a mistake**, even when nothing gets captured?':
      'Kurzer Theorie-Check. Warum ist es **meistens ein Fehler**, die Dame früh rauszuholen, auch wenn nichts geschlagen wird?',
    'Moving the queen before move 10 is illegal': 'Die Dame vor dem 10. Zug zu ziehen ist verboten',
    'The opponent develops a piece while attacking it, gaining a free move':
      'Der Gegner entwickelt eine Figur, während er sie angreift, und gewinnt einen Gratiszug',
    'The queen is too weak to move safely in the opening':
      'Die Dame ist in der Eröffnung zu schwach, um sicher zu ziehen',
    "Exactly. It's not about danger to the queen itself. It's about **handing your opponent a free developing move**, like you just did twice.":
      'Genau. Es geht nicht um die Gefahr für die Dame selbst. Es geht darum, **dem Gegenüber einen Gratis-Entwicklungszug zu schenken**, so wie du es gerade zweimal ausgenutzt hast.',
    'The real problem is **tempo** (a free move): your opponent develops a piece AND attacks your queen in the same move, so you fall behind in development for nothing.':
      'Das eigentliche Problem ist das **Tempo** (ein Gratiszug): Dein Gegenüber entwickelt eine Figur UND greift im selben Zug deine Dame an, und du fällst in der Entwicklung umsonst zurück.',
    "White's last move": 'Der letzte Zug von Weiß',
    "Look at White's last move: the knight went **from f3 back to g1**. Good move or bad move?":
      'Schau dir den letzten Zug von Weiß an: Der Springer ging **von f3 zurück nach g1**. Guter oder schlechter Zug?',
    'Bad move': 'Schlechter Zug',
    'Good move': 'Guter Zug',
    "Bad, for three reasons at once: it **wastes a whole move**, it breaks the \"don't move the same piece twice early\" rule, and it **undoes the one piece of progress** White had made. The knight is back exactly where it started.":
      'Schlecht, aus drei Gründen gleichzeitig: Er **verschenkt einen ganzen Zug**, er bricht die Regel „nicht früh zweimal mit derselben Figur ziehen“, und er **macht den einzigen Fortschritt rückgängig**, den Weiß hatte. Der Springer steht genau wieder da, wo er angefangen hat.',
    'This is as bad as opening moves get. The knight already reached a good square on f3, and this move **throws that away**. No capture, no threat, no development. Just backwards.':
      'Schlechter geht ein Eröffnungszug kaum. Der Springer stand schon auf einem guten Feld auf f3, und dieser Zug **wirft das weg**. Kein Schlagen, keine Drohung, keine Entwicklung. Nur zurück.',
    'Develop and attack': 'Entwickeln und angreifen',
    'Qh5, **attacking the central pawn** on d5. Which move for Black completely neutralizes this queen move?':
      'Qh5, **greift den Zentrumsbauern** auf d5 an. Welcher Zug von Schwarz macht diesen Damenzug völlig wirkungslos?',
    'Right. You **attacked the queen while defending the pawn**. Her move now makes no sense.':
      'Richtig. Du hast **die Dame angegriffen und dabei den Bauern gedeckt**. Ihr Zug ergibt jetzt keinen Sinn mehr.',
    'Be6 defends d5. It also blocks your e-pawn and **ignores the queen**. Nf6 defends the pawn AND attacks her.':
      'Be6 deckt d5. Aber er blockiert auch deinen e-Bauern und **ignoriert die Dame**. Nf6 deckt den Bauern UND greift sie an.',
    'Develop, defend, attack. One move, three jobs.': 'Entwickeln, verteidigen, angreifen. Ein Zug, drei Aufgaben.',
    "Black's last move": 'Der letzte Zug von Schwarz',
    "Last one. Look at Black's last move: the knight went **from c6 to a5**. Good move or bad move?":
      'Die letzte. Schau dir den letzten Zug von Schwarz an: Der Springer ging **von c6 nach a5**. Guter oder schlechter Zug?',
    'Right. Bad. The knight runs **to the edge**. And it moves **twice** in the opening. **Two principles broken** in one move.':
      'Richtig. Schlecht. Der Springer läuft **an den Rand**. Und er zieht in der Eröffnung **zweimal**. **Zwei Prinzipien gebrochen** in einem Zug.',
    "It's bad. The knight runs **to the edge**, where it does little. And it moves **twice** while other pieces sit at home. **Two principles broken.**":
      'Er ist schlecht. Der Springer läuft **an den Rand**, wo er wenig bewirkt. Und er zieht **zweimal**, während andere Figuren noch zu Hause stehen. **Zwei Prinzipien gebrochen.**',
    'Edge knight, same piece twice. **Spot it, then punish it.**':
      'Springer am Rand, zweimal dieselbe Figur. **Erkenne es, dann bestrafe es.**',
    'You mastered the opening mistakes today. Come back tomorrow for the next lesson!':
      'Heute hast du die Eröffnungsfehler gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 6
  'l2-d6-fork': {
    Fork: 'Die Gabel',
    "That's the fork.": 'Das ist die Gabel.',
    "Two targets, one move, **opponent picks which one to lose**. You'll be looking for this every single game now.":
      'Zwei Ziele, ein Zug, und **der Gegner sucht sich aus, was er verliert**. Ab jetzt hältst du in jeder Partie danach Ausschau.',
    "**One piece, two targets, one move.** If a single piece attacks two things at once and the opponent can only save one, that's a fork.":
      '**Eine Figur, zwei Ziele, ein Zug.** Wenn eine einzige Figur zwei Dinge gleichzeitig angreift und der Gegner nur eines retten kann, ist das eine Gabel.',
    '**One piece, two targets, one move.** Your opponent saves one. **You take the other.**':
      '**Eine Figur, zwei Ziele, ein Zug.** Dein Gegenüber rettet eines. **Du nimmst das andere.**',
    "Let's fork!": 'Auf zur Gabel!',
    FORK: 'GABEL',
    'Knight forks two rooks': 'Springergabel auf zwei Türme',
    'Find the move that **hits both rooks** at once.': 'Finde den Zug, der **beide Türme** gleichzeitig angreift.',
    "**Both rooks, one knight.** Black saved one. You ate the other. That's the fork.":
      '**Zwei Türme, ein Springer.** Schwarz hat einen gerettet. Du hast den anderen gefressen. Das ist die Gabel.',
    'Hold on. A fork is **one piece attacking two targets** at the same time. This move hits one thing, or nothing. Find the knight jump that lands on a square attacking both rooks.':
      'Moment. Eine Gabel ist **eine Figur, die zwei Ziele** gleichzeitig angreift. Dieser Zug greift eine Sache an oder gar nichts. Finde den Springersprung auf ein Feld, von dem aus er beide Türme angreift.',
    'Black saved the f-rook. **Take the other one.**': 'Schwarz hat den Turm auf der f-Linie gerettet. **Schlag den anderen.**',
    'Pawn forks two pieces': 'Bauerngabel auf zwei Figuren',
    'Even a pawn can fork. Find the push that **attacks both pieces**.':
      'Sogar ein Bauer kann gabeln. Finde den Bauernzug, der **beide Figuren angreift**.',
    'A pawn forked **a knight and a bishop**, then took the bishop. Small piece, same idea: two targets, one move.':
      'Ein Bauer hat **Springer und Läufer** gegabelt und dann den Läufer geschlagen. Kleine Figur, gleiche Idee: zwei Ziele, ein Zug.',
    'Hold on. A fork is **one piece hitting two targets** at once. A pawn attacks diagonally. Find the square where both of its diagonal attacks land on an enemy piece.':
      'Moment. Eine Gabel ist **eine Figur, die zwei Ziele** gleichzeitig trifft. Ein Bauer greift schräg an. Finde das Feld, von dem aus beide schrägen Angriffe eine gegnerische Figur treffen.',
    'The knight ran. **Take the bishop.**': 'Der Springer ist geflohen. **Schlag den Läufer.**',
    'Knight forks king and rook': 'Springergabel auf König und Turm',
    'This one **gives check** too. Find the fork.': 'Diese **gibt auch Schach**. Finde die Gabel.',
    'Check first, rook next. When a fork includes **the king**, the other piece is already lost. The king **has to move first**.':
      'Erst Schach, dann der Turm. Wenn eine Gabel **den König** einschließt, ist die andere Figur schon verloren. Der König **muss zuerst ziehen**.',
    "Hold on. A fork hits **two targets at once**. Find a knight move that gives check AND attacks something else valuable. That's what makes it a fork, not just a check.":
      'Moment. Eine Gabel trifft **zwei Ziele gleichzeitig**. Finde einen Springerzug, der Schach gibt UND noch etwas Wertvolles angreift. Erst das macht ihn zur Gabel statt zu einem bloßen Schach.',
    'The king moved. **Now take the rook.**': 'Der König hat gezogen. **Jetzt schlag den Turm.**',
    'Bishop forks rook and knight': 'Läufergabel auf Turm und Springer',
    'Bishops fork too. Along diagonals instead of knight jumps. **Find it.**':
      'Läufer gabeln auch. Auf Diagonalen statt mit Springersprüngen. **Finde sie.**',
    'One bishop, two diagonals: **the knight on b7 and the rook on g2**. The rook ran. The knight paid. Same fork, different shape.':
      'Ein Läufer, zwei Diagonalen: **der Springer auf b7 und der Turm auf g2**. Der Turm ist geflohen. Der Springer hat bezahlt. Gleiche Gabel, andere Form.',
    'Hold on. A fork is **one piece, two targets**. Find the square where your bishop sits on one diagonal to an enemy piece AND on a different diagonal to another.':
      'Moment. Eine Gabel ist **eine Figur, zwei Ziele**. Finde das Feld, von dem aus dein Läufer auf einer Diagonale eine gegnerische Figur trifft UND auf einer anderen Diagonale eine zweite.',
    'The rook ran. **Take the knight.**': 'Der Turm ist geflohen. **Schlag den Springer.**',
    'Knight forks queen and rook': 'Springergabel auf Dame und Turm',
    'This fork **wins the most material** of the set.': 'Diese Gabel **gewinnt das meiste Material** der ganzen Reihe.',
    "**The queen on d8 and the rook on h8**, both hit by one knight. The king couldn't take it: your bishop on b3 guards f7. Black saved the queen. **The rook is yours.**":
      '**Die Dame auf d8 und der Turm auf h8**, beide von einem Springer angegriffen. Der König konnte ihn nicht schlagen: Dein Läufer auf b3 deckt f7. Schwarz hat die Dame gerettet. **Der Turm gehört dir.**',
    "Hold on. A fork is **one piece attacking two targets** the opponent can't both save. Find the knight move that hits two pieces, and one of them is worth going out of your way for.":
      'Moment. Eine Gabel ist **eine Figur, die zwei Ziele angreift**, die der Gegner nicht beide retten kann. Finde den Springerzug, der zwei Figuren trifft, und eine davon ist den Umweg wirklich wert.',
    'The queen escaped. **Take the rook.**': 'Die Dame ist entkommen. **Schlag den Turm.**',
    'Real problem: find the fork': 'Echte Aufgabe: Finde die Gabel',
    'Time to shine': 'Zeit zu glänzen',
    '**Three real problems.** No labels, no hand-holding. Solve all three and you can call yourself a **fork master**.':
      '**Drei echte Aufgaben.** Keine Hinweise, keine Hilfe. Löse alle drei und **die Gabel hast du drauf**.',
    "Let's go!": 'Los geht’s!',
    '**Find the fork.** Then collect.': '**Finde die Gabel.** Dann kassier ab.',
    'Check plus a hanging bishop. **The king moves, the bishop falls.**':
      'Schach plus ein hängender Läufer. **Der König zieht, der Läufer fällt.**',
    'Hold on. Look for a knight jump that **checks the king** and hits something else.':
      'Moment. Such einen Springersprung, der **dem König Schach gibt** und noch etwas anderes trifft.',
    'The king moved. **Take the bishop.**': 'Der König hat gezogen. **Schlag den Läufer.**',
    'Busy board. **Find the fork** anyway.': 'Volles Brett. **Finde die Gabel** trotzdem.',
    "Check and the b7 bishop in one jump. Bxd6 wasn't an option: **your g5 bishop takes the queen**.":
      'Schach und der Läufer auf b7 mit einem Sprung. Bxd6 ging nicht: **Dein Läufer auf g5 schlägt die Dame**.',
    'Hold on. Which knight jump **checks the king**? Look what else it hits.':
      'Moment. Welcher Springersprung **gibt dem König Schach**? Schau, was er sonst noch trifft.',
    'The king stepped aside. **Take the bishop.**': 'Der König ist ausgewichen. **Schlag den Läufer.**',
    'Last one. The biggest prize of the day. **Find the fork.**': 'Die letzte. Der größte Preis des Tages. **Finde die Gabel.**',
    "Check, queen, bishop. **Three targets.** h7 couldn't take: it's **pinned by your queen**. That's a fork master.":
      'Schach, Dame, Läufer. **Drei Ziele.** h7 konnte nicht schlagen: Er ist **von deiner Dame gefesselt**. So sieht Gabel-Können aus.',
    'Hold on. Your knight can take a pawn **with check**. Can the h7 pawn really take back?':
      'Moment. Dein Springer kann einen Bauern **mit Schach** schlagen. Kann der Bauer auf h7 wirklich zurückschlagen?',
    'The king ran. **Take the queen.**': 'Der König ist geflohen. **Schlag die Dame.**',
    'You mastered the fork today. Come back tomorrow for the next lesson!':
      'Heute hast du die Gabel gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 7 - partija protiv Mie
  'l2-pawny-4-game': {
    'Game vs Mia': 'Partie gegen Mia',
    'Game over vs. Mia ({rating})': 'Partie gegen Mia beendet ({rating})',
    'Rated 700–950': 'Elo 700–950',
    'Meet Mia': 'Das ist Mia',
    "**Mia plays fast and loves tactics.** Leave one piece loose and she'll find it. Today's rating: **{rating}**. Full game, no hints.":
      '**Mia spielt schnell und liebt Taktik.** Lass eine Figur ungedeckt, und sie findet sie. Heutiges Elo: **{rating}**. Ganze Partie, keine Tipps.',
    Ready: 'Los geht’s!',
    Tactician: 'Taktikerin',
    "Make your first move **whenever you're ready**.": 'Mach deinen ersten Zug, **wann immer du willst**.',
    "Another real game down. **No puzzles, no hints, just you.** That's the part that counts.":
      'Wieder eine echte Partie gespielt. **Keine Aufgaben, keine Tipps, nur du.** Genau das zählt.',
    'I like sharp positions. Hope you do too.': 'Ich mag scharfe Stellungen. Hoffentlich du auch.',
    'Careful. I see forks before I see anything else.': 'Vorsicht. Gabeln sehe ich vor allem anderen.',
    'Your move took a while. Thinking hard or hoping?': 'Dein Zug hat gedauert. Gründlich nachgedacht oder nur gehofft?',
    "I'd take that pawn. Then again, I take everything.": 'Ich würde den Bauern nehmen. Aber ich nehme ja alles.',
    "Fast is fine. Accurate is better. I'm working on it.": 'Schnell ist gut. Genau ist besser. Ich arbeite dran.',
    "Nice. I didn't see that one coming.": 'Nett. Das habe ich nicht kommen sehen.',
    'One loose piece is all I need.': 'Eine ungedeckte Figur ist alles, was ich brauche.',
    'I learned what a pin is. I plan to use it on you.':
      'Ich weiß jetzt, was eine Fesselung ist. Ich habe vor, sie bei dir einzusetzen.',
    "You're making me think. I don't love it.": 'Du bringst mich zum Nachdenken. Das gefällt mir nicht so.',
    'Good game so far. I mean that.': 'Gute Partie bisher. Ehrlich.',
    'You mastered the mia today. Come back tomorrow for the next lesson!':
      'Heute hast du gegen Mia gespielt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 8
  'l2-d7-ladder-mate': {
    'Ladder Mate': 'Das Treppenmatt',
    "That's the ladder mate.": 'Das ist das Treppenmatt.',
    'Two rooks, no other pieces needed, no calculation required. **Just the pattern**, repeated until the king runs out of board.':
      'Zwei Türme, keine anderen Figuren nötig, kein Rechnen nötig. **Nur das Muster**, wiederholt, bis dem König das Brett ausgeht.',
    'Ladder mate': 'Treppenmatt',
    "Two rooks, taking turns. One **checks along the king's row** while the other **guards the row behind**, so the king only has one direction to go. Walk him to the edge, and the last check is mate.":
      'Zwei Türme, abwechselnd. Einer **gibt auf der Reihe des Königs Schach**, während der andere **die Reihe dahinter bewacht**, sodass der König nur in eine Richtung kann. Treib ihn an den Rand, und das letzte Schach ist Matt.',
    "Two rooks take turns. One **checks along the king's row**. The other **guards the row behind**. Walk him to the edge. **The last check is mate.**":
      'Zwei Türme wechseln sich ab. Einer **gibt auf der Reihe des Königs Schach**. Der andere **bewacht die Reihe dahinter**. Treib ihn an den Rand. **Das letzte Schach ist Matt.**',
    "Let's go": 'Los geht’s',
    MATE: 'MATT',
    'Ladder mate: 2 checks, then mate': 'Treppenmatt: 2 Schachs, dann Matt',
    "White to move. Check with the rook that's **aligned with the king's row**.":
      'Weiß am Zug. Gib Schach mit dem Turm, der **die Reihe des Königs erreicht**.',
    'One row closer to the edge. Same idea again: **the other rook takes its turn**.':
      'Eine Reihe näher am Rand. Wieder die gleiche Idee: **Jetzt ist der andere Turm dran**.',
    "He's **out of rows**. One more check and there's nowhere left.":
      'Ihm **gehen die Reihen aus**. Noch ein Schach, und er kann nirgendwo mehr hin.',
    WALL: 'MAUER',
    CHECK: 'SCHACH',
    "**That's the ladder.** Two rooks, taking turns, and the king runs out of board.":
      '**Das ist die Treppe.** Zwei Türme abwechselnd, und dem König geht das Brett aus.',
    "Hold on. Check with the rook that's **already lined up** with the king's row. The other rook's job right now is just to **guard the row behind him**.":
      'Moment. Gib Schach mit dem Turm, der **schon auf die Reihe des Königs zielt**. Die Aufgabe des anderen Turms ist gerade nur, **die Reihe hinter ihm zu bewachen**.',
    'Ladder mate: 3 checks, then mate': 'Treppenmatt: 3 Schachs, dann Matt',
    'One row further this time. Same pattern. **Find the checking rook.**':
      'Diesmal eine Reihe weiter. Gleiches Muster. **Finde den Turm, der Schach gibt.**',
    "Up one row. **Other rook's turn.**": 'Eine Reihe höher. **Der andere Turm ist dran.**',
    "Same ladder, **one extra rung**. You'll barely need the hints by the next one.":
      'Gleiche Treppe, **eine Stufe mehr**. Bei der nächsten brauchst du die Tipps kaum noch.',
    "Hold on. Same rule as before: **the rook that's already on the king's row** is the one that checks. The other one just watches the row behind.":
      'Moment. Gleiche Regel wie vorhin: **Der Turm, der schon auf der Reihe des Königs steht**, gibt Schach. Der andere bewacht nur die Reihe dahinter.',
    'Ladder mate: 4 checks, then mate': 'Treppenmatt: 4 Schachs, dann Matt',
    'Longest version. Your rooks start **below the king**. Check, he steps up, **other rook checks**. All the way to mate.':
      'Die längste Version. Deine Türme starten **unterhalb des Königs**. Schach, er steigt hoch, **der andere Turm gibt Schach**. Bis zum Matt.',
    "Four checks, one pattern, repeated. **That's the whole technique.** You can do this with any two rooks, anywhere on the board.":
      'Vier Schachs, ein Muster, wiederholt. **Das ist die ganze Technik.** Das geht mit zwei beliebigen Türmen, überall auf dem Brett.',
    "Hold on. The rook on the row **right below the king** is your guard. It stays put. **The other rook checks** on the king's row.":
      'Moment. Der Turm auf der Reihe **direkt unter dem König** ist deine Wache. Er bleibt stehen. **Der andere Turm gibt Schach** auf der Reihe des Königs.',
    'What if Black plays tricky?': 'Und wenn Schwarz trickst?',
    'Same position as before. This time **Black defends better**. Start the ladder.':
      'Gleiche Stellung wie vorhin. Diesmal **verteidigt Schwarz besser**. Fang mit der Treppe an.',
    'The king steps **toward your rook**. Keep going.': 'Der König geht **auf deinen Turm zu**. Mach weiter.',
    'Aha! The king **guards h7** now. Check there and he takes your rook. What now?':
      'Aha! Der König **deckt jetzt h7**. Gibst du dort Schach, schlägt er deinen Turm. Was jetzt?',
    "Now the rook is **far enough**. The king is slow, it can't catch it. Back to the ladder.":
      'Jetzt ist der Turm **weit genug weg**. Der König ist langsam und holt ihn nicht ein. Zurück zur Treppe.',
    'One more.': 'Noch einer.',
    GUARDED: 'GEDECKT',
    'MOVE ME': 'ZIEH MICH',
    "Move the rook **along the same rank, as far as possible**, without sharing a file with the other rook. That's the solution!":
      'Zieh den Turm **auf derselben Reihe, so weit wie möglich**, ohne auf dieselbe Linie wie der andere Turm zu kommen. Das ist die Lösung!',
    'Hold on. A check on h7 just hangs the rook. Move it **along its rank, as far away as possible**, without sharing a file with the other rook.':
      'Moment. Ein Schach auf h7 lässt nur den Turm hängen. Zieh ihn **auf seiner Reihe, so weit wie möglich weg**, ohne auf dieselbe Linie wie der andere Turm zu kommen.',
    'FAR AWAY': 'WEIT WEG',
    'CHECK HERE': 'HIER SCHACH',
    "Well done! You made it even though **Black played the best defense possible**. When the king blocks your check, move the rook **as far away as possible**. Just don't bump into your other rook!":
      'Gut gemacht! Du hast es geschafft, obwohl **Schwarz die bestmögliche Verteidigung gespielt hat**. Wenn der König dein Schach blockiert, zieh den Turm **so weit wie möglich weg**. Nur nicht in deinen anderen Turm reinlaufen!',
    'You mastered the ladder mate today. Come back tomorrow for the next lesson!':
      'Heute hast du das Treppenmatt gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 9
  'l2-d8-opposition-2': {
    'Opposition 2.0: Winning': 'Opposition 2.0: Gewinnen',
    "That's applied opposition.": 'Das ist Opposition in der Praxis.',
    'King in front of the pawn, **take the opposition**, and the defender has to step aside. Get your king to the 6th rank and **the win is yours**.':
      'König vor dem Bauern, **nimm die Opposition**, und der Verteidiger muss ausweichen. Bring deinen König auf die 6. Reihe, und **der Sieg gehört dir**.',
    "You already know what opposition is. Now let's **use it to win** a king and pawn endgame: push the defending king aside and walk your pawn home.":
      'Du weißt schon, was Opposition ist. Jetzt **gewinnen wir damit** ein Bauernendspiel: Drück den verteidigenden König zur Seite und bring deinen Bauern ins Ziel.',
    'Kings face off with **one square between them**. The side to move has to step aside. **Take the opposition**, and your king walks your pawn home.':
      'Die Könige stehen sich mit **einem Feld dazwischen** gegenüber. Wer am Zug ist, muss ausweichen. **Nimm die Opposition**, und dein König bringt deinen Bauern ins Ziel.',
    'Quiz me': 'Frag mich ab',
    OPPOSITION: 'OPPOSITION',
    'White to move': 'Weiß am Zug',
    "White to move. White's king **controls the pawn's path** to the promotion square. Black's king isn't anywhere near the action. Winning or drawing?":
      'Weiß am Zug. Der weiße König **kontrolliert den Weg des Bauern** zum Umwandlungsfeld. Der schwarze König ist weit weg vom Geschehen. Gewinn oder Remis?',
    'White wins': 'Weiß gewinnt',
    Draw: 'Remis',
    "Right. When the defending king is this far away, **it doesn't matter who has the move**. White walks the pawn home.":
      'Richtig. Wenn der verteidigende König so weit weg ist, **ist es egal, wer am Zug ist**. Weiß bringt den Bauern ins Ziel.',
    "Black's king is **completely out of the picture**. This one wins itself. The real skill comes in the next few questions.":
      'Der schwarze König ist **komplett aus dem Spiel**. Die hier gewinnt sich von selbst. Das echte Können kommt in den nächsten Fragen.',
    'Next one.': 'Die nächste.',
    'Now you play it': 'Jetzt spielst du',
    'Now you play it. **King first**: grab the promotion square.':
      'Jetzt spielst du. **Zuerst der König**: Schnapp dir das Umwandlungsfeld.',
    '**Kd7.** Your king **guards e8**. He can never get in front of the pawn now.':
      '**Kd7.** Dein König **deckt e8**. Jetzt kommt er nie mehr vor den Bauern.',
    'The pawn walks. **The road is clear.**': 'Der Bauer läuft. **Der Weg ist frei.**',
    GUARDED: 'GEDECKT',
    PATH: 'WEG',
    '**Queen.** King first, pawn second. Every time.': '**Dame.** Zuerst der König, dann der Bauer. Jedes Mal.',
    "That's legal. The **Queen** is always the strongest choice. **Promote to a Queen.**":
      'Das ist legal. Die **Dame** ist immer die stärkste Wahl. **Wandle in eine Dame um.**',
    'Hold on. Follow the plan: **opposition first**, then **guard the promotion square**, then push.':
      'Moment. Folge dem Plan: **zuerst die Opposition**, dann **das Umwandlungsfeld decken**, dann vorziehen.',
    'The 6th rank': 'Die 6. Reihe',
    "**Look at the diagram.** Whenever your king reaches **the 6th rank in front of your pawn** (the 3rd if you're Black), **you win**. Doesn't matter who's to move. Works for every pawn except the a- and h-pawns.":
      '**Schau dir das Diagramm an.** Sobald dein König **die 6. Reihe vor deinem Bauern** erreicht (die 3., wenn du Schwarz spielst), **gewinnst du**. Egal, wer am Zug ist. Das gilt für jeden Bauern außer dem a- und h-Bauern.',
    "Black's king **sits on the promotion square**. Use the opposition to kick it off, then take that square with your own king. Winning or drawing?":
      'Der schwarze König **steht auf dem Umwandlungsfeld**. Nutz die Opposition, um ihn zu vertreiben, und nimm dieses Feld dann mit deinem eigenen König ein. Gewinn oder Remis?',
    'Right. Kc6 takes the opposition, the king **has to step off c8**, and Kb7 takes the square for good. Game over.':
      'Richtig. Kc6 nimmt die Opposition, der König **muss c8 verlassen**, und Kb7 nimmt das Feld endgültig ein. Partie vorbei.',
    'Use the opposition to **force the king off the promotion square**. Kc6, the king steps aside, Kb7. The pawn walks in.':
      'Nutz die Opposition, um **den König vom Umwandlungsfeld zu vertreiben**. Kc6, der König weicht aus, Kb7. Der Bauer läuft durch.',
    'Now you play it. **Take the opposition** first.': 'Jetzt spielst du. **Nimm zuerst die Opposition**.',
    '**Opposition.** He has to step off c8.': '**Opposition.** Er muss c8 verlassen.',
    '**Kb7.** The promotion square **belongs to you**. Now the pawn runs.':
      '**Kb7.** Das Umwandlungsfeld **gehört dir**. Jetzt läuft der Bauer.',
    '**Queen.** Opposition first, then the square, then the pawn.':
      '**Dame.** Zuerst die Opposition, dann das Feld, dann der Bauer.',
    'Same position as the demo. **White to move.** Can your king get to the 6th rank? Winning or drawing?':
      'Gleiche Stellung wie in der Demo. **Weiß am Zug.** Kommt dein König auf die 6. Reihe? Gewinn oder Remis?',
    'Right. **Ke6 takes the opposition**, the black king steps aside, and White fights for the promotion square. Just as we learned.':
      'Richtig. **Ke6 nimmt die Opposition**, der schwarze König weicht aus, und Weiß kämpft um das Umwandlungsfeld. Genau wie gelernt.',
    'White moving first is **good news** here. Ke6 takes the opposition. A king on the 6th rank in front of its pawn wins.':
      'Dass Weiß zuerst zieht, ist hier **eine gute Nachricht**. Ke6 nimmt die Opposition. Ein König auf der 6. Reihe vor seinem Bauern gewinnt.',
    'Now you play it. **King first.** Take the opposition.':
      'Jetzt spielst du. **Zuerst der König.** Nimm die Opposition.',
    '**Ke6. Opposition**, and your king is on **the 6th rank**. Winning position.':
      '**Ke6. Opposition**, und dein König steht auf **der 6. Reihe**. Gewinnstellung.',
    '**Kd7.** Your king **guards e8** and the whole road.': '**Kd7.** Dein König **deckt e8** und den ganzen Weg.',
    'Now the pawn moves. **The king leads, the pawn follows.**':
      'Jetzt zieht der Bauer. **Der König führt, der Bauer folgt.**',
    '**Queen.** One opposition move decided all of it.': '**Dame.** Ein Oppositionszug hat alles entschieden.',
    "Last one. The king isn't coming straight down the file this time. **It's coming from the side.** Winning or drawing?":
      'Die letzte. Diesmal kommt der König nicht gerade die Linie herunter. **Er kommt von der Seite.** Gewinn oder Remis?',
    "That's right! Just as we learned: **use the opposition to push the king away** and support your pawn to promotion.":
      'Genau! Wie gelernt: **Nutz die Opposition, um den König wegzudrängen**, und begleite deinen Bauern zur Umwandlung.',
    "Take the opposition whenever you can. That's how you **force the king away** from the pawn's promotion square.":
      'Nimm die Opposition, wann immer du kannst. So **vertreibst du den König** vom Umwandlungsfeld des Bauern.',
    'King in front, **opposition taken**, pawn walks home.':
      'König vorn, **Opposition genommen**, der Bauer läuft ins Ziel.',
    'Now you play it. **Opposition from the side.**': 'Jetzt spielst du. **Opposition von der Seite.**',
    '**Ke6. Opposition**, from the side this time.': '**Ke6. Opposition**, diesmal von der Seite.',
    '**Kf7.** Your king **guards e8**. The pawn just keeps marching.':
      '**Kf7.** Dein König **deckt e8**. Der Bauer marschiert einfach weiter.',
    '**Queen.** Same idea, different direction.': '**Dame.** Gleiche Idee, andere Richtung.',
    'King or pawn first?': 'Erst König oder Bauer?',
    'King first, pawn second': 'Erst der König, dann der Bauer',
    'Push the pawn first and it runs ahead **alone**. His king steps in front of it. **Draw.** Your king goes first and clears the road. **The pawn follows.**':
      'Ziehst du zuerst den Bauern, läuft er **allein** voraus. Sein König stellt sich davor. **Remis.** Dein König geht vor und macht den Weg frei. **Der Bauer folgt.**',
    ALONE: 'ALLEIN',
    BLOCKED: 'BLOCKIERT',
    'TOO FAR': 'ZU WEIT',
    'Which move **wins**? Tap it, or play it on the board.':
      'Welcher Zug **gewinnt**? Tippe ihn an oder spiel ihn auf dem Brett.',
    'e4 (pawn first)': 'e4 (erst der Bauer)',
    'Kd2 (king first)': 'Kd2 (erst der König)',
    'Right. **King first.** Kd2, Ke3, Ke4: your king walks in front of the pawn. Push e4 first and his king blocks it. **Draw.**':
      'Richtig. **Erst der König.** Kd2, Ke3, Ke4: Dein König geht vor dem Bauern her. Ziehst du zuerst e4, blockiert sein König ihn. **Remis.**',
    'Not that one. **King first.** Push the pawn early and his king plants itself in front of it. **Draw.** Kd2 wins.':
      'Der nicht. **Erst der König.** Ziehst du den Bauern früh, pflanzt sich sein König davor. **Remis.** Kd2 gewinnt.',
    'Win it': 'Gewinn es',
    'Part 2: Win it': 'Teil 2: Gewinn es',
    "Now you play. **Win this endgame** against a defender that doesn't make mistakes. Queen the pawn and he can't take it: that's the win.":
      'Jetzt spielst du. **Gewinn dieses Endspiel** gegen einen Verteidiger, der keine Fehler macht. Mach eine Dame, die er nicht schlagen kann: Das ist der Sieg.',
    '**King first** into action.': '**Zuerst der König** ins Spiel.',
    '**Take the opposition** whenever you can.': '**Nimm die Opposition**, wann immer du kannst.',
    '**Take squares.** Reach the 6th rank in front of the pawn.':
      '**Erobere Felder.** Erreiche die 6. Reihe vor dem Bauern.',
    'Stuck? **Hint** shows the move and why.': 'Kommst du nicht weiter? Der **Tipp** zeigt den Zug und warum.',
    'White to move. The defender plays **the best defense there is**. Lead with the king, not the pawn.':
      'Weiß am Zug. Der Verteidiger spielt **die bestmögliche Verteidigung**. Führ mit dem König, nicht mit dem Bauern.',
    '**Winning position!** King on the 6th, in front of the pawn. Now walk it home.':
      '**Gewinnstellung!** König auf der 6., vor dem Bauern. Jetzt bring ihn ins Ziel.',
    '**King first.** The pawn waits. Your king leads the way.':
      '**Zuerst der König.** Der Bauer wartet. Dein König geht voran.',
    '**King into action.** Push the pawn early and his king blocks it.':
      '**König ins Spiel.** Ziehst du den Bauern früh, blockiert sein König ihn.',
    'Pawn forward. **Your king already cleared the road.**': 'Bauer vor. **Dein König hat den Weg schon freigemacht.**',
    '**Good.** The king leads, the pawn follows.': '**Gut.** Der König führt, der Bauer folgt.',
    "**Take squares.** Every step forward is ground he can't have.":
      '**Erobere Felder.** Jeder Schritt nach vorn ist Boden, den er nicht bekommt.',
    '**Gain ground.** Aim for the 6th rank in front of the pawn.':
      '**Gewinn Boden.** Ziel auf die 6. Reihe vor dem Bauern.',
    '**Keep walking.** Your king in front, his king pushed back.':
      '**Geh weiter.** Dein König vorn, seiner zurückgedrängt.',
    '**Look for the opposition.** Kings face to face, one square apart, his move.':
      '**Such die Opposition.** Könige gegenüber, ein Feld dazwischen, er ist am Zug.',
    '**Opposition first.** Make his king give way.': '**Zuerst die Opposition.** Zwing seinen König zum Ausweichen.',
    '**Opposition.** His king has to step aside now.': '**Opposition.** Sein König muss jetzt ausweichen.',
    "**You've got the opposition.** Now he's the one who has to give way.":
      '**Du hast die Opposition.** Jetzt muss er ausweichen.',
    "**Kings face to face, his move.** That's exactly where you want them.":
      '**Könige gegenüber, er ist am Zug.** Genau so willst du es.',
    "That's a draw. **The opposition slipped away.** Back to the start. Lead with the king this time.":
      'Das ist Remis. **Die Opposition ist dir entglitten.** Zurück zum Anfang. Führ diesmal mit dem König.',
    "**Queen.** You won it against the best defense. That's applied opposition.":
      '**Dame.** Du hast gegen die beste Verteidigung gewonnen. Das ist Opposition in der Praxis.',
    'You mastered the opposition today. Come back tomorrow for the next lesson!':
      'Heute hast du die Opposition gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 10
  'l2-d9-development': {
    'Piece Development': 'Die Figurenentwicklung',
    "That's the development order.": 'Das ist die Reihenfolge der Entwicklung.',
    "Knights toward the center, bishops where they're aimed, **king safe**, then rooks and queen join **a game that's already set up in your favor**.":
      'Springer Richtung Zentrum, Läufer dorthin, wo sie hinzielen, **König in Sicherheit**, dann steigen Türme und Dame in **eine Partie ein, die schon zu deinen Gunsten steht**.',
    'Piece development': 'Figurenentwicklung',
    "Five habits that decide **who's ready to fight first**: knights toward the center, light pieces (bishops/knights) before heavy (rooks/queen) ones, the queen staying home a little longer, and rooks that end up **exactly where they're most useful**.":
      'Fünf Gewohnheiten entscheiden, **wer zuerst kampfbereit ist**: Springer Richtung Zentrum, Leichtfiguren (Läufer/Springer) vor Schwerfiguren (Türme/Dame), die Dame bleibt etwas länger zu Hause, und die Türme landen **genau dort, wo sie am nützlichsten sind**.',
    '**Knights out first**, toward the center. **Bishops next. Castle.** Then rooks to open files. The queen joins **only with a real reason**.':
      '**Zuerst die Springer**, Richtung Zentrum. **Dann die Läufer. Rochade.** Danach die Türme auf offene Linien. Die Dame kommt **nur mit echtem Grund** dazu.',
    "Let's go": 'Los geht’s',
    'Develop the knight': 'Entwickle den Springer',
    'Develop the knight: **toward the center, not the edge**.': 'Entwickle den Springer: **Richtung Zentrum, nicht zum Rand**.',
    "**c3 is a central square too.** Start with the other knight this time. You'll see why in a second.":
      '**c3 ist auch ein Zentrumsfeld.** Fang diesmal mit dem anderen Springer an. Gleich siehst du, warum.',
    "Right. **f3 hits e5 and d4**, and it's one step closer to castling. A knight on the rim is dim: h3 or a3 barely do anything.":
      'Richtig. **f3 greift e5 und d4 an**, und du bist der Rochade einen Schritt näher. Springer am Rand bringt Kummer und Schand: h3 oder a3 bringen kaum etwas.',
    'Hold on. **Knights want central squares**: f3 and c3 for White, f6 and c6 for Black. The edge of the board is the last place a knight wants to be.':
      'Moment. **Springer wollen Zentrumsfelder**: f3 und c3 für Weiß, f6 und c6 für Schwarz. Der Rand des Bretts ist der letzte Ort, an dem ein Springer stehen will.',
    'Quick check': 'Kurzer Check',
    'Quick check. Why do most players develop their **KINGSIDE knight** (f3 for White, f6 for Black) before almost anything else?':
      'Kurzer Check. Warum entwickeln die meisten ihren **Springer am KÖNIGSFLÜGEL** (f3 für Weiß, f6 für Schwarz) vor fast allem anderen?',
    "Because it's usually the strongest piece on the board": 'Weil er meistens die stärkste Figur auf dem Brett ist',
    'Because it clears the way to castle quickly': 'Weil er den Weg für eine schnelle Rochade frei macht',
    'Because the rules require it to move first': 'Weil die Regeln verlangen, dass er zuerst zieht',
    "Exactly. Once that knight's off g1 (or g8), **only the bishop stands between your king and castling**. Getting your king safe early is one of the biggest priorities in the opening.":
      'Genau. Sobald dieser Springer g1 (oder g8) verlassen hat, **steht nur noch der Läufer zwischen deinem König und der Rochade**. Den König früh in Sicherheit zu bringen, ist eine der größten Prioritäten in der Eröffnung.',
    "The real reason is **castling**. With the knight off its home square, you're one bishop move away from getting your king safe.":
      'Der wahre Grund ist die **Rochade**. Ist der Springer von seinem Ausgangsfeld weg, bist du nur einen Läuferzug davon entfernt, deinen König in Sicherheit zu bringen.',
    'Next one.': 'Die nächste.',
    Bishops: 'Läufer',
    "Bishops are different from knights. There's **no single \"best square\"**, because it depends on your pawn structure and what opening you're playing. What's usually true: **the KING'S bishop tends to come out first**, because, like the knight, it's also standing between your king and castling.":
      'Läufer sind anders als Springer. Es gibt **kein einzelnes „bestes Feld“**, denn das hängt von deiner Bauernstruktur und deiner Eröffnung ab. Meistens gilt: **Der Läufer des KÖNIGS kommt eher zuerst raus**, weil er, genau wie der Springer, zwischen deinem König und der Rochade steht.',
    'See an example.': 'Hier ein Beispiel.',
    'See example': 'Beispiel ansehen',
    'The Italian Game': 'Die Italienische Partie',
    '**The Italian Game**, 1.e4 e5 2.Nf3 Nc6 3.Bc4: the bishop **aims straight at f7**, and castling is one move away.':
      '**Die Italienische Partie**, 1.e4 e5 2.Nf3 Nc6 3.Bc4: Der Läufer **zielt direkt auf f7**, und die Rochade ist nur einen Zug entfernt.',
    'Next example.': 'Nächstes Beispiel.',
    'Next example': 'Nächstes Beispiel',
    'The Ruy Lopez': 'Die Spanische Partie',
    '**The Ruy Lopez.** White plays 3.Bb5 instead, **pinning the knight on c6**. Different diagonal, same idea: the king\'s bishop leads, and it goes **where it does the most damage in THAT specific position**, not a fixed square you memorize. Both are fine.':
      '**Die Spanische Partie (Ruy Lopez).** Hier spielt Weiß stattdessen 3.Bb5 und **fesselt den Springer auf c6**. Andere Diagonale, gleiche Idee: Der Königsläufer geht voran, und zwar dorthin, **wo er IN GENAU DIESER Stellung den meisten Schaden anrichtet**, nicht auf ein festes Feld, das du auswendig lernst. Beides ist gut.',
    'White to move': 'Weiß am Zug',
    "Almost everything is developed. Castling or the bishop first? Let's stick with **what we know is solid for sure**, and we can choose the best square for the bishop later!":
      'Fast alles ist entwickelt. Erst Rochade oder erst der Läufer? Bleiben wir bei dem, **was auf jeden Fall solide ist**, und das beste Feld für den Läufer suchen wir später aus!',
    'Right. Castling is a move **we know is bound to happen**. A safe king is what matters most! We can pick a square for the bishop later.':
      'Richtig. Die Rochade ist ein Zug, **der sowieso kommt**. Ein sicherer König ist das Wichtigste! Ein Feld für den Läufer suchen wir später aus.',
    "Rb1 doesn't accomplish anything here. **Think about the safety of your king.**":
      'Rb1 bringt hier nichts. **Denk an die Sicherheit deines Königs.**',
    'Black to move': 'Schwarz am Zug',
    'Black to move. Which is **the better move** here?': 'Schwarz am Zug. Welcher ist hier **der bessere Zug**?',
    "Right. Nf6 **develops a piece toward the center**. Qe7 gets the queen out for no reason, and it **blocks Black's own bishop on f8** from getting out through e7.":
      'Richtig. Nf6 **entwickelt eine Figur Richtung Zentrum**. Qe7 holt die Dame ohne Grund raus und **blockiert den eigenen schwarzen Läufer auf f8**, der nicht mehr über e7 rauskommt.',
    "Qe7 doesn't threaten anything and **blocks your own bishop's diagonal**. Nf6 is a normal developing move that does real work.":
      'Qe7 droht nichts und **blockiert die Diagonale deines eigenen Läufers**. Nf6 ist ein normaler Entwicklungszug, der echte Arbeit leistet.',
    'Last one.': 'Die letzte.',
    'Finish your development': 'Schließ deine Entwicklung ab',
    'Both sides are castled. **One light piece is still at home.** Develop it with purpose.':
      'Beide Seiten haben rochiert. **Eine Leichtfigur steht noch zu Hause.** Entwickle sie mit Plan.',
    '**Good move.** Rook to the open file. One **light piece is still at home**. Find it and develop it first.':
      '**Guter Zug.** Turm auf die offene Linie. Eine **Leichtfigur steht noch zu Hause**. Finde sie und entwickle sie zuerst.',
    '**Bg5.** Your last light piece is out, and it **pins the f6 knight** to the queen. Now every minor piece is working.':
      '**Bg5.** Deine letzte Leichtfigur ist draußen und **fesselt den Springer auf f6** an die Dame. Jetzt arbeiten alle Leichtfiguren.',
    'Hold on. Look at your back rank. **One bishop never moved.** Give it a good square.':
      'Moment. Schau auf deine Grundreihe. **Ein Läufer hat nie gezogen.** Gib ihm ein gutes Feld.',
    'You mastered the development today. Come back tomorrow for the next lesson!':
      'Heute hast du die Entwicklung gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 11
  'l2-d10-opening-names': {
    'Basic Openings & Names': 'Grundlegende Eröffnungen und ihre Namen',
    'Five openings, five names.': 'Fünf Eröffnungen, fünf Namen.',
    "You'll see these constantly once you start looking: **the bishop's square, the extra pawn move, the knight count**. Small details, instant recognition.":
      'Sobald du darauf achtest, siehst du sie ständig: **das Feld des Läufers, der zusätzliche Bauernzug, die Zahl der Springer**. Kleine Details, sofortiges Erkennen.',
    'Basic openings & names': 'Grundlegende Eröffnungen und Namen',
    'Five setups **every serious player recognizes on sight**. Learn to name them first. Then we test you.':
      'Fünf Aufbauten, **die jeder ernsthafte Spieler auf Anhieb erkennt**. Lerne zuerst ihre Namen. Dann testen wir dich.',
    'Same first moves, **very different games**. Five setups every serious player **recognizes on sight**. Learn the names. Then we test you.':
      'Gleiche erste Züge, **ganz verschiedene Partien**. Fünf Aufbauten, die jeder ernsthafte Spieler **auf Anhieb erkennt**. Lerne die Namen. Dann testen wir dich.',
    'Show me': 'Zeig’s mir',
    'Italian Game': 'Italienische Partie',
    "This is **the Italian Game**. The bishop goes to **c4**, aiming straight at f7, the weakest square in Black's camp. Every serious player knows this setup on sight.":
      'Das ist **die Italienische Partie**. Der Läufer geht nach **c4** und zielt direkt auf f7, das schwächste Feld im schwarzen Lager. Jeder ernsthafte Spieler erkennt diesen Aufbau auf Anhieb.',
    'Ruy Lopez': 'Spanische Partie',
    "This is **the Ruy Lopez**, or the Spanish. Same first moves. This time the bishop goes to **b5**, attacking the knight that's defending e5. Quieter-looking than the Italian, and **the most respected e4 opening there is**.":
      'Das ist **die Spanische Partie**, auch Ruy Lopez genannt. Gleiche erste Züge. Diesmal geht der Läufer nach **b5** und greift den Springer an, der e5 deckt. Ruhiger als die Italienische und **die angesehenste e4-Eröffnung überhaupt**.',
    'Scotch Game': 'Schottische Partie',
    'This is **the Scotch Game**. Instead of developing a bishop, White **strikes the center immediately with d4**, usually trading pawns right away and opening the position fast.':
      'Das ist **die Schottische Partie**. Statt einen Läufer zu entwickeln, **greift Weiß das Zentrum sofort mit d4 an**, tauscht meist gleich die Bauern und öffnet die Stellung schnell.',
    'Four Knights Game': 'Vierspringerspiel',
    "This is **the Four Knights Game**, named for exactly what you'd guess. Both sides develop **both knights** before either bishop comes out. Simple, solid, symmetrical.":
      'Das ist **das Vierspringerspiel**, und der Name sagt genau, was du vermutest. Beide Seiten entwickeln **beide Springer**, bevor ein Läufer rauskommt. Einfach, solide, symmetrisch.',
    "King's Gambit": 'Königsgambit',
    "This is **the King's Gambit**. White **offers a pawn on move two** for faster development and an early attack. The boldest of the five. Rare at the top level now. Every player should still recognize it.":
      'Das ist **das Königsgambit**. Weiß **bietet im zweiten Zug einen Bauern an**, für schnellere Entwicklung und einen frühen Angriff. Die mutigste der fünf. Auf höchstem Niveau heute selten, aber jeder sollte es erkennen.',
    Quiz: 'Quiz',
    "Five openings, five names, five setups. **Now let's see if they stuck.**":
      'Fünf Eröffnungen, fünf Namen, fünf Aufbauten. **Jetzt schauen wir, ob sie hängen geblieben sind.**',
    'Quiz me': 'Frag mich ab',
    'Name the opening': 'Nenne die Eröffnung',
    "What's this opening called?": 'Wie heißt diese Eröffnung?',
    'Right, **the Ruy Lopez**. Bishop to b5, attacking the defender of e5.':
      'Richtig, **die Spanische Partie**. Läufer nach b5, greift den Verteidiger von e5 an.',
    "This is **the Ruy Lopez**. The giveaway is **the bishop on b5**, not c4. It's attacking Black's knight, not aiming at f7.":
      'Das ist **die Spanische Partie**. Das Erkennungszeichen ist **der Läufer auf b5**, nicht auf c4. Er greift den schwarzen Springer an, statt auf f7 zu zielen.',
    'Next one.': 'Die nächste.',
    'And this one?': 'Und diese?',
    'Right, **the Italian Game**. Bishop on c4, eyeing f7.': 'Richtig, **die Italienische Partie**. Läufer auf c4, zielt auf f7.',
    "This is **the Italian Game**. **The bishop on c4** aiming at f7 is the signature. Compare it to the Ruy Lopez's bishop on b5.":
      'Das ist **die Italienische Partie**. **Der Läufer auf c4**, der auf f7 zielt, ist ihr Markenzeichen. Vergleich ihn mit dem Läufer auf b5 in der Spanischen.',
    'This one looks different from the rest. What is it?': 'Diese sieht anders aus als die anderen. Was ist es?',
    "Right, **the King's Gambit**. A pawn offered on move two for speed and attack.":
      'Richtig, **das Königsgambit**. Ein Bauer, im zweiten Zug angeboten, für Tempo und Angriff.',
    "This is **the King's Gambit**. No knight has even moved yet. White's second move is **f4, offering a pawn**.":
      'Das ist **das Königsgambit**. Noch hat kein Springer gezogen. Der zweite Zug von Weiß ist **f4 und bietet einen Bauern an**.',
    "What's this setup called?": 'Wie heißt dieser Aufbau?',
    'Right, **the Four Knights Game**. Count them: all four are already out.':
      'Richtig, **das Vierspringerspiel**. Zähl sie: Alle vier sind schon draußen.',
    'This is **the Four Knights Game**. The name is literal: **count the knights** on the board.':
      'Das ist **das Vierspringerspiel**. Der Name ist wörtlich gemeint: **Zähl die Springer** auf dem Brett.',
    'Last one.': 'Die letzte.',
    'Last one. What is this?': 'Die letzte. Was ist das?',
    'Right, **the Scotch Game**. White strikes the center with d4 instead of developing a bishop first.':
      'Richtig, **die Schottische Partie**. Weiß greift das Zentrum mit d4 an, statt zuerst einen Läufer zu entwickeln.',
    'This is **the Scotch Game**. No bishop has moved. White goes **straight for the center with d4**.':
      'Das ist **die Schottische Partie**. Kein Läufer hat gezogen. Weiß geht **mit d4 direkt aufs Zentrum los**.',
    'Five for five on the names.': 'Fünf von fünf bei den Namen.',
    'Learn it: the Scotch Game': 'Lerne sie: die Schottische Partie',
    'Play the Scotch': 'Spiel die Schottische',
    'You know the names. Now learn **one opening for real**: the first **six moves of the Scotch Game**, and why each one is played. Then you play it **from memory**.':
      'Die Namen kennst du. Jetzt lernst du **eine Eröffnung richtig**: die ersten **sechs Züge der Schottischen Partie** und warum jeder gespielt wird. Dann spielst du sie **aus dem Gedächtnis**.',
    "Let's play": 'Spielen wir',
    "**One move at a time.** Follow the arrow. I'll play Black.":
      '**Ein Zug nach dem anderen.** Folge dem Pfeil. Ich spiele Schwarz.',
    'Not quite. Follow **the Scotch** plan. The arrow shows the move.':
      'Nicht ganz. Folge dem Plan der **Schottischen**. Der Pfeil zeigt den Zug.',
    "That's an **illegal move**. Follow the Scotch line. Stuck? Tap **Hint**.":
      'Das ist ein **illegaler Zug**. Folge der Variante der Schottischen. Kommst du nicht weiter? Tippe auf **Tipp**.',
    '**e4** takes a central square and opens lines for the queen and bishop. Black answers **e5**.':
      '**e4** besetzt ein Zentrumsfeld und öffnet Linien für Dame und Läufer. Schwarz antwortet **e5**.',
    '**Nf3** develops and attacks e5. Black defends it with **Nc6**.':
      '**Nf3** entwickelt und greift e5 an. Schwarz deckt ihn mit **Nc6**.',
    "**d4.** That's the Scotch: White hits the center **right away**. Black takes: **exd4**.":
      '**d4.** Das ist die Schottische: Weiß greift das Zentrum **sofort** an. Schwarz schlägt: **exd4**.',
    '**Nxd4** takes back with a piece, now **in the center**. Black brings the bishop to **c5**, aiming at your knight.':
      '**Nxd4** schlägt mit einer Figur zurück, jetzt **im Zentrum**. Schwarz bringt den Läufer nach **c5** und zielt auf deinen Springer.',
    '**Nb3** steps away from the attack and **hits the bishop**. Black keeps it safe on **b6**.':
      '**Nb3** weicht dem Angriff aus und **greift den Läufer an**. Schwarz bringt ihn auf **b6** in Sicherheit.',
    '**Nc3** develops and guards e4. Black develops too: **Nf6** hits e4.':
      '**Nc3** entwickelt und deckt e4. Schwarz entwickelt sich auch: **Nf6** greift e4 an.',
    'Six moves of a real opening. **Center first, pieces out, nothing wasted.**':
      'Sechs Züge einer echten Eröffnung. **Zuerst das Zentrum, Figuren raus, nichts verschwendet.**',
    "Now let's see if it stuck. Same line, **from memory**.":
      'Jetzt schauen wir, ob es hängen geblieben ist. Gleiche Variante, **aus dem Gedächtnis**.',
    'Test yourself: the Scotch Game': 'Teste dich: die Schottische Partie',
    "Same six moves, **from memory**. No arrows. I'll play Black.":
      'Die gleichen sechs Züge, **aus dem Gedächtnis**. Keine Pfeile. Ich spiele Schwarz.',
    'Think back to **the line you just played**.': 'Denk an **die Variante, die du gerade gespielt hast**.',
    '**The Scotch is yours.** Six moves, every one with a reason.':
      '**Die Schottische gehört dir.** Sechs Züge, jeder mit einem Grund.',
    'You mastered the openings today. Come back tomorrow for the next lesson!':
      'Heute hast du die Eröffnungen gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 12
  'l2-d11-skewer': {
    Skewer: 'Der Spieß',
    "That's the skewer.": 'Das ist der Spieß.',
    "**Force the big piece to move, take what's behind it.** Same family as the pin, just pointed the other way.":
      '**Zwing die große Figur zum Ziehen, schlag, was dahinter steht.** Aus derselben Familie wie die Fesselung, nur umgekehrt.',
    "**The opposite of a pin.** A pin traps the weaker piece in front. A skewer forces **the stronger piece in front to move**. Whatever's standing behind it is next.":
      '**Das Gegenteil einer Fesselung.** Die Fesselung hält die schwächere Figur vorn fest. Der Spieß zwingt **die stärkere Figur vorn zum Ziehen**. Was dahinter steht, ist als Nächstes dran.',
    '**The opposite of a pin.** You attack **the stronger piece in front**. It has to move. **Whatever stands behind it falls.**':
      '**Das Gegenteil einer Fesselung.** Du greifst **die stärkere Figur vorn** an. Sie muss ziehen. **Was dahinter steht, fällt.**',
    "Let's skewer!": 'Auf zum Spieß!',
    CHECK: 'SCHACH',
    NEXT: 'DANACH',
    'Rook skewers king and rook': 'Turmspieß auf König und Turm',
    "His **king** and his **rook** stand on the same file. Check the king. Then see **what's standing behind it**.":
      'Sein **König** und sein **Turm** stehen auf derselben Linie. Gib dem König Schach. Dann schau, **was dahinter steht**.',
    KING: 'KÖNIG',
    ROOK: 'TURM',
    BEHIND: 'DAHINTER',
    SKEWER: 'SPIESS',
    'TAKE IT': 'SCHLAG ZU',
    WON: 'GEWONNEN',
    '**Check.** The king has to leave the a-file. Now look: **his rook was hiding behind him**, and nothing defends it.':
      '**Schach.** Der König muss die a-Linie verlassen. Jetzt schau: **Sein Turm hat sich hinter ihm versteckt**, und nichts deckt ihn.',
    'The king stepped aside. **Take the rook behind him.**': 'Der König ist ausgewichen. **Schlag den Turm hinter ihm.**',
    "Check first, rook second. **That's a skewer**: the big piece in front has to move, the piece behind it falls.":
      'Erst Schach, dann der Turm. **Das ist ein Spieß**: Die große Figur vorn muss ziehen, die Figur dahinter fällt.',
    "Hold on. Line your rook up with **his king on the a-file**. Check him, and see what's behind.":
      'Moment. Bring deinen Turm auf eine Linie mit **seinem König auf der a-Linie**. Gib ihm Schach und schau, was dahinter steht.',
    'Rook skewers king and queen': 'Turmspieß auf König und Dame',
    "Check again. Look **what's behind the king** this time.": 'Wieder Schach. Schau, **was diesmal hinter dem König steht**.',
    "Check. His king moved off the rank, and **his queen, his QUEEN**, was sitting right behind it. Now she's yours. **That's about as good as a skewer gets.**":
      'Schach. Sein König hat die Reihe verlassen, und **seine Dame, seine DAME**, stand direkt dahinter. Jetzt gehört sie dir. **Besser wird ein Spieß kaum.**',
    "Hold on. Same idea as Puzzle 1. Look carefully at **what's lined up behind his king** this time before you decide where to check from.":
      'Moment. Gleiche Idee wie in Aufgabe 1. Schau diesmal genau, **was hinter seinem König aufgereiht ist**, bevor du entscheidest, von wo du Schach gibst.',
    'The king moved. **Take the queen behind him.**': 'Der König hat gezogen. **Schlag die Dame hinter ihm.**',
    'Bishop skewers queen and rook': 'Läuferspieß auf Dame und Turm',
    "Skewers don't only happen in straight lines. Find this one **on the diagonal**.":
      'Spieße gibt es nicht nur auf geraden Linien. Finde diesen **auf der Diagonale**.',
    'Same principle, **different geometry**. His queen was attacked on the diagonal and had to move. **His rook on a8** was right behind her. Rook for bishop: **you win the exchange**.':
      'Gleiches Prinzip, **andere Geometrie**. Seine Dame wurde auf der Diagonale angegriffen und musste ziehen. **Sein Turm auf a8** stand direkt dahinter. Turm gegen Läufer: **Du gewinnst die Qualität**.',
    "Hold on. This one's **on a diagonal**, not a file or rank. A bishop skewer works exactly the same way, just along the bishop's own lines. Find the square that **lines up his queen and his rook**.":
      'Moment. Dieser hier ist **auf einer Diagonale**, nicht auf einer Linie oder Reihe. Ein Läuferspieß funktioniert genauso, nur auf den Linien des Läufers. Finde das Feld, das **seine Dame und seinen Turm aufreiht**.',
    'The queen ran to defend. **Take the rook anyway.**': 'Die Dame ist zur Verteidigung geflohen. **Schlag den Turm trotzdem.**',
    'Bishop skewer, once again': 'Läuferspieß, noch einmal',
    'It looks complicated. **The bishop can land an awesome skewer** on the queen and rook. Try to find it!':
      'Sieht kompliziert aus. **Der Läufer kann einen tollen Spieß** auf Dame und Turm setzen. Versuch, ihn zu finden!',
    'Bravo! The bishop **attacked the queen** with **the rook right behind her**. The queen ran. **The rook is yours.**':
      'Bravo! Der Läufer **hat die Dame angegriffen**, mit **dem Turm direkt dahinter**. Die Dame ist geflohen. **Der Turm gehört dir.**',
    "Wait. Look at the whole board and **the c1 bishop's diagonal**. Can it attack something valuable?":
      'Warte. Schau dir das ganze Brett und **die Diagonale des Läufers auf c1** an. Kann er etwas Wertvolles angreifen?',
    'The queen stepped away. **Take the rook behind her.**': 'Die Dame ist ausgewichen. **Schlag den Turm hinter ihr.**',
    'Queen skewer': 'Damenspieß',
    'The queen can also be **powerful in a skewer**!': 'Auch die Dame kann **im Spieß richtig stark** sein!',
    "That's it! The queen made **a long journey**: check on the back rank, the king steps aside, **the g8 rook falls**.":
      'Genau! Die Dame hat **eine lange Reise** gemacht: Schach auf der Grundreihe, der König weicht aus, **der Turm auf g8 fällt**.',
    "Not quite. I know it's a long way. Try to spot **the queen's longest diagonal**.":
      'Nicht ganz. Ich weiß, es ist weit. Versuch, **die längste Diagonale der Dame** zu entdecken.',
    'The king moved. **Take the rook behind him.**': 'Der König hat gezogen. **Schlag den Turm hinter ihm.**',
    'Harder one: find the skewer': 'Schwieriger: Finde den Spieß',
    'Let me see you': 'Zeig, was du kannst',
    '**Two harder ones.** Busy boards, same idea: hit the big piece, **take what stands behind it**.':
      '**Zwei schwierigere.** Volle Bretter, gleiche Idee: Triff die große Figur und **schlag, was dahinter steht**.',
    "Let's go!": 'Los geht’s!',
    '**Find the skewer.** Then collect.': '**Finde den Spieß.** Dann kassier ab.',
    'The queen ran. **The bishop behind her fell.** Same line, two targets.':
      'Die Dame ist geflohen. **Der Läufer dahinter ist gefallen.** Gleiche Linie, zwei Ziele.',
    'Hold on. Look at the **diagonal through f6**. What sits behind the queen?':
      'Moment. Schau dir die **Diagonale durch f6** an. Was steht hinter der Dame?',
    'The queen stepped away. **Take what was behind her.**': 'Die Dame ist ausgewichen. **Schlag, was dahinter stand.**',
    'Last one. **Check first.** Then see what was hiding.':
      'Die letzte. **Zuerst Schach.** Dann schau, was sich versteckt hat.',
    "Check on the 4th rank, the king steps aside, **the knight is yours**. That's a skewer with check.":
      'Schach auf der 4. Reihe, der König weicht aus, **der Springer gehört dir**. Das ist ein Spieß mit Schach.',
    'Hold on. Which rook check puts the king **in front of another piece**?':
      'Moment. Welches Turmschach stellt den König **vor eine andere Figur**?',
    'The king moved. **Take the knight behind it.**': 'Der König hat gezogen. **Schlag den Springer dahinter.**',
    'You mastered the skewer today. Come back tomorrow for the next lesson!':
      'Heute hast du den Spieß gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 13
  'l2-d12-smothered-mate': {
    'Smothered Mate': 'Das erstickte Matt',
    'You smothered him.': 'Du hast ihn erstickt.',
    "Two mates you just had to spot, **five you had to build yourself**. Same knight, same idea: **box the king in with its own pieces**, then strike from the one square it can't touch.":
      'Zwei Matts musstest du nur sehen, **fünf musstest du selbst aufbauen**. Gleicher Springer, gleiche Idee: **Sperr den König mit seinen eigenen Figuren ein**, dann schlag von dem einen Feld aus zu, das er nicht erreichen kann.',
    'Smothered mate': 'Ersticktes Matt',
    "The king is **trapped by its own pieces**: no square to run to. A knight delivers the final blow from a square the king can't touch. Watch **how the pattern gets set up**, not just how it ends.":
      'Der König ist **von seinen eigenen Figuren eingesperrt**: kein Feld zur Flucht. Ein Springer setzt den letzten Schlag von einem Feld aus, das der König nicht erreichen kann. Achte darauf, **wie das Muster aufgebaut wird**, nicht nur, wie es endet.',
    'Find the Mate!': 'Finde das Matt!',
    'Smothered mate in one': 'Ersticktes Matt in einem Zug',
    'His king is **boxed in by his own pieces**. Find the knight move that mates.':
      'Sein König ist **von seinen eigenen Figuren eingesperrt**. Finde den Springerzug, der mattsetzt.',
    'Rook and pawns box him in. **Knight closes it.** Mate.':
      'Turm und Bauern sperren ihn ein. **Der Springer macht zu.** Matt.',
    "Not that one. **Only a knight check** works here: he can't block it and has nowhere to run.":
      'Der nicht. **Nur ein Springerschach** funktioniert hier: Er kann nichts dazwischenstellen und nirgendwohin fliehen.',
    'Rook, both pawns, **no escape square left**. Your knight just needs the right square.':
      'Turm, beide Bauern, **kein Fluchtfeld mehr**. Dein Springer braucht nur das richtige Feld.',
    'Other corner. **Same trap.** Find the mate.': 'Andere Ecke. **Gleiche Falle.** Finde das Matt.',
    '**No square in the corner.** Mate.': '**Kein Feld in der Ecke.** Matt.',
    "Not that one. Look for **the knight check** from a square he can't take.":
      'Der nicht. Such **das Springerschach** von einem Feld aus, auf dem er nicht schlagen kann.',
    'Same trap, other corner. **His knight and pawns** already did the work.':
      'Gleiche Falle, andere Ecke. **Sein Springer und seine Bauern** haben die Arbeit schon erledigt.',
    "Philidor's Legacy": 'Philidors Vermächtnis',
    "**Philidor's Legacy.** His king isn't smothered yet. **Make it happen**, then mate.":
      '**Philidors Vermächtnis.** Sein König ist noch nicht erstickt. **Sorg dafür**, dann setz matt.',
    '**His own rook just sealed the exit.**': '**Sein eigener Turm hat gerade den Ausgang versperrt.**',
    "The queen walks into the rook's capture **on purpose**. Look for a check the king can't take because **your knight's watching that square**.":
      'Die Dame stellt sich **absichtlich** vor den Turm. Such ein Schach, das der König nicht schlagen kann, weil **dein Springer dieses Feld bewacht**.',
    "Not yet. A quiet move gives him time. **Start with a check** he can't answer by taking with the king.":
      'Noch nicht. Ein ruhiger Zug gibt ihm Zeit. **Fang mit einem Schach an**, auf das er nicht mit dem König schlagen kann.',
    'The rook you forced there is **now in the way**. Same knight move as before.':
      'Der Turm, den du dorthin gezwungen hast, **steht jetzt im Weg**. Gleicher Springerzug wie vorher.',
    'Not that one. **His rook now blocks g8.** Finish it with the knight.':
      'Der nicht. **Sein Turm blockiert jetzt g8.** Mach es mit dem Springer fertig.',
    "The queen sac wasn't a blunder. **It was the setup.** Mate.":
      'Das Damenopfer war kein Patzer. **Es war die Vorbereitung.** Matt.',
    "Philidor's Legacy, mirrored": 'Philidors Vermächtnis, gespiegelt',
    'Same combination, **other side of the board**. Build the smother, then mate.':
      'Gleiche Kombination, **andere Seite des Bretts**. Bau das Ersticken auf, dann setz matt.',
    'Same trick, same result: **his rook boxed him in.**':
      'Gleicher Trick, gleiches Ergebnis: **Sein Turm hat ihn eingesperrt.**',
    'Same idea as last time, other side of the board. **Which check can the king not take?**':
      'Gleiche Idee wie letztes Mal, andere Seite des Bretts. **Welches Schach kann der König nicht schlagen?**',
    "Not yet. **Start with a check** he can't answer by taking with the king.":
      'Noch nicht. **Fang mit einem Schach an**, auf das er nicht mit dem König schlagen kann.',
    'The knight that **guarded the queen** now delivers the mate.':
      'Der Springer, der **die Dame gedeckt hat**, setzt jetzt matt.',
    'Not that one. **His rook now blocks b8.** Finish it with the knight.':
      'Der nicht. **Sein Turm blockiert jetzt b8.** Mach es mit dem Springer fertig.',
    "Twice in a row. **That's the pattern, not a coincidence.** Mate.":
      'Zweimal hintereinander. **Das ist das Muster, kein Zufall.** Matt.',
    'Smothered mate in two': 'Ersticktes Matt in zwei Zügen',
    'Part 2: Real games': 'Teil 2: Echte Partien',
    'Now for **positions from real games**. Find the mate. **Play like a real chess player.**':
      'Jetzt kommen **Stellungen aus echten Partien**. Finde das Matt. **Spiel wie ein echter Schachspieler.**',
    "Let's go": 'Los geht’s',
    "White to move. His king's **almost smothered already**. Find the sacrifice that finishes the job.":
      'Weiß am Zug. Sein König ist **schon fast erstickt**. Finde das Opfer, das die Sache zu Ende bringt.',
    '**His queen took the bait** and now blocks h7. His own pieces fill every square around him.':
      '**Seine Dame hat den Köder geschluckt** und blockiert jetzt h7. Seine eigenen Figuren besetzen jedes Feld um ihn herum.',
    "Your knight on g5 **guards h7**. A check there can't be answered by the king.":
      'Dein Springer auf g5 **deckt h7**. Auf ein Schach dort kann der König nicht antworten.',
    "Not yet. **Start with a check.** Look at h7: who's guarding it?":
      'Noch nicht. **Fang mit einem Schach an.** Schau dir h7 an: Wer deckt das Feld?',
    'Same target square as **the very first example**.': 'Gleiches Zielfeld wie **im allerersten Beispiel**.',
    'Not that one. **Every square around his king is full.** One knight check finishes it.':
      'Der nicht. **Jedes Feld um seinen König ist besetzt.** Ein Springerschach beendet es.',
    'Queen sac, queen recapture, **smothered**. Mate.':
      'Damenopfer, die Dame schlägt zurück, **erstickt**. Matt.',
    'Smothered mate in two, as Black': 'Ersticktes Matt in zwei Zügen, mit Schwarz',
    "This time **you're Black**. White's king is tucked in the corner behind his own pawns. Find the mate.":
      'Diesmal **spielst du Schwarz**. Der weiße König steckt in der Ecke hinter seinen eigenen Bauern. Finde das Matt.',
    '**His rook had to take.** Now it blocks g1.': '**Sein Turm musste schlagen.** Jetzt blockiert er g1.',
    'Your knight on h3 covers a key square next to his king. **Check him there with the queen.**':
      'Dein Springer auf h3 deckt ein Schlüsselfeld neben seinem König. **Gib ihm dort Schach mit der Dame.**',
    "Not yet. **Start with a check** his king can't answer by taking.":
      'Noch nicht. **Fang mit einem Schach an**, auf das sein König nicht mit Schlagen antworten kann.',
    'Rook, pawns, no exits left. **One knight check.**':
      'Turm, Bauern, kein Ausgang mehr. **Ein Springerschach.**',
    'Not that one. **Every square around his king is full.** Check with the knight.':
      'Der nicht. **Jedes Feld um seinen König ist besetzt.** Gib Schach mit dem Springer.',
    "Philidor's Legacy, **from Black's side**. Mate.": 'Philidors Vermächtnis, **von der schwarzen Seite**. Matt.',
    'Smothered mate with a rook sac': 'Ersticktes Matt mit Turmopfer',
    'Black to move. No queen this time. **A rook does the sacrificing.**':
      'Schwarz am Zug. Diesmal keine Dame. **Ein Turm wird geopfert.**',
    "**His knight had to take.** Now it's plugging h2, his king's last exit.":
      '**Sein Springer musste schlagen.** Jetzt verstopft er h2, den letzten Ausgang seines Königs.',
    "Your bishop on b8 **covers h2** from across the board. Check there, and the king can't take.":
      'Dein Läufer auf b8 **deckt h2** quer über das ganze Brett. Gib dort Schach, und der König kann nicht schlagen.',
    'Not yet. Look at h2. **Your bishop on b8 is watching it.**':
      'Noch nicht. Schau dir h2 an. **Dein Läufer auf b8 bewacht das Feld.**',
    'Rook on g1, pawn on g2, knight on h2. **Find the knight check.**':
      'Turm auf g1, Bauer auf g2, Springer auf h2. **Finde das Springerschach.**',
    "Not that one. **Find the knight check** he can't capture.":
      'Der nicht. **Finde das Springerschach**, das er nicht schlagen kann.',
    "That's check, and his bishop on e3 takes it. **Find the knight check he can't capture.**":
      'Das ist Schach, aber sein Läufer auf e3 schlägt. **Finde das Springerschach, das er nicht schlagen kann.**',
    '**A rook sac and a long bishop** set it up. Knight finishes. Mate.':
      '**Ein Turmopfer und ein weitreichender Läufer** haben es vorbereitet. Der Springer vollendet. Matt.',
    'You mastered the smothered mate today. Come back tomorrow for the next lesson!':
      'Heute hast du das erstickte Matt gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 14 - partija protiv Alexa
  'l2-pawny-5-game': {
    'Game vs Alex': 'Partie gegen Alex',
    'Game over vs. Alex ({rating})': 'Partie gegen Alex beendet ({rating})',
    'Rated 950–1150': 'Elo 950–1150',
    'Meet Alex': 'Das ist Alex',
    "**Alex plays solid and waits for your mistakes.** No cheap tricks. Today's rating: **{rating}**. Full game, no hints. Use everything you've learned since.":
      '**Alex spielt solide und wartet auf deine Fehler.** Keine billigen Tricks. Heutiges Elo: **{rating}**. Ganze Partie, keine Tipps. Nutze alles, was du seitdem gelernt hast.',
    Ready: 'Los geht’s!',
    Positional: 'Positionsspiel',
    "Make your first move **whenever you're ready**.": 'Mach deinen ersten Zug, **wann immer du willst**.',
    "Another real game down. **No puzzles, no hints, just you.** That's the part that counts.":
      'Wieder eine echte Partie gespielt. **Keine Aufgaben, keine Tipps, nur du.** Genau das zählt.',
    "No rush. I'll wait for your mistake.": 'Keine Eile. Ich warte auf deinen Fehler.',
    "Solid position. Let's see who blinks first.": 'Solide Stellung. Mal sehen, wer zuerst blinzelt.',
    'Every pawn counts in my games.': 'In meinen Partien zählt jeder Bauer.',
    "I'd rather be slow than sorry.": 'Lieber langsam als hinterher traurig.',
    'You attacked. I defended. Your turn again.': 'Du hast angegriffen. Ich habe verteidigt. Wieder du.',
    'Endgames are where I win. Just saying.': 'Im Endspiel gewinne ich. Nur so als Hinweis.',
    "That move made sense. I'm almost annoyed.": 'Der Zug war sinnvoll. Das ärgert mich fast.',
    'I counted the material twice. Still close.': 'Ich habe das Material zweimal gezählt. Immer noch knapp.',
    'Patience wins more games than brilliance.': 'Geduld gewinnt mehr Partien als Genialität.',
    'Good game. Keep it clean.': 'Gute Partie. Bleib sauber.',
    'You mastered the alex today. Come back tomorrow for the next lesson!':
      'Heute hast du gegen Alex gespielt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 15
  'l2-d13-decoy': {
    'Decoy: The Outside Passed Pawn': 'Der Köder: der entfernte Freibauer',
    "You don't need a bigger army.": 'Du brauchst keine größere Armee.',
    'Five positions, same idea every time: **a pawn far from home is a job for the enemy king**, not yours. Send it, and **go get what it leaves behind**.':
      'Fünf Stellungen, jedes Mal die gleiche Idee: **Ein Bauer weit weg ist Arbeit für den gegnerischen König**, nicht für deinen. Schick ihn los und **hol dir, was der König zurücklässt**.',
    'Decoy!': 'Köder!',
    "A pawn far from the action, with nothing left to stop it, is **worth more than it looks**. It doesn't win by promoting. **It wins by pulling the enemy king away** from everything else. Watch what happens while he's gone.":
      'Ein Bauer weit weg vom Geschehen, den nichts mehr aufhält, ist **mehr wert, als er aussieht**. Er gewinnt nicht durch die Umwandlung. **Er gewinnt, indem er den gegnerischen König weglockt**, weg von allem anderen. Schau, was passiert, während der König weg ist.',
    Start: 'Start',
    'Win or draw?': 'Gewinn oder Remis?',
    'Black to move. What do you think? **Win or draw?**': 'Schwarz am Zug. Was meinst du? **Gewinn oder Remis?**',
    Win: 'Gewinn',
    Draw: 'Remis',
    'Look at **the a-pawn**. Nobody can stop it except the black king.':
      'Schau dir **den a-Bauern** an. Niemand kann ihn aufhalten außer dem schwarzen König.',
    DECOY: 'KÖDER',
    PRIZE: 'BEUTE',
    "True. The black king can catch it. Here we're learning what **a decoy** really means: even after he catches it, **we still have a prize on the other side** that secures the win!":
      'Stimmt, der schwarze König kann ihn einholen. Hier lernen wir, was **ein Köder** wirklich bedeutet: Auch wenn er ihn einholt, **haben wir noch Beute auf der anderen Seite**, die den Sieg sichert!',
    "Even if he catches the pawn, it's not a draw. **That's the magic of a decoy!** It acts as bait, sacrificed for a much bigger win!":
      'Auch wenn er den Bauern einholt, ist es kein Remis. **Das ist der Zauber des Köders!** Er wird geopfert, für einen viel größeren Gewinn!',
    'Your move': 'Du bist dran',
    '1...Kd6. **The king has to chase the pawn**, or it will promote to a queen. Your move.':
      '1...Kd6. **Der König muss dem Bauern hinterherlaufen**, sonst wird daraus eine Dame. Du bist dran.',
    '**Decoy!** It lures the king in and acts like a magnet, giving your king **a clear and easy path**.':
      '**Köder!** Er lockt den König an wie ein Magnet und gibt deinem König **einen freien, leichten Weg**.',
    'His king is busy on the queenside. **Yours heads the other way.**':
      'Sein König ist am Damenflügel beschäftigt. **Deiner geht in die andere Richtung.**',
    'Every step he takes toward the a-pawn is **a step away from g5**.':
      'Jeder Schritt zum a-Bauern ist **ein Schritt weg von g5**.',
    'Go get the prize.': 'Hol dir die Beute.',
    "The decoy pawn **sacrificed itself** for the greater good! Now the pawn on the kingside falls, and with the king's support, **it's smooth sailing toward promotion**.":
      'Der Köderbauer **hat sich geopfert**, für die gute Sache! Jetzt fällt der Bauer am Königsflügel, und mit Unterstützung des Königs **läuft alles glatt in Richtung Umwandlung**.',
    "Let's play it out **all the way to the queen**.": 'Spielen wir es **bis zur Dame** durch.',
    '**Queen.** The decoy pawn did its job.': '**Dame.** Der Köderbauer hat seinen Job erledigt.',
    'Do you see **a decoy pawn** anywhere now? It looks like everything on the kingside is completely locked up. What do you think about this position?':
      'Siehst du jetzt irgendwo **einen Köderbauern**? Es sieht so aus, als wäre am Königsflügel alles komplett blockiert. Was hältst du von dieser Stellung?',
    'Look for a pawn **far from everything else**. Is there one?':
      'Such einen Bauern, **der weit weg von allem anderen steht**. Gibt es einen?',
    "That's right! You can try various tricks. Even if you lose the pawn, **you'll hold the draw using the opposition**.":
      'Richtig! Du kannst verschiedene Tricks versuchen. Selbst wenn du den Bauern verlierst, **hältst du mit der Opposition das Remis**.',
    "No, nobody can break through here, and **we don't have a decoy pawn** to drag the king to the other side so we can capture this pawn.":
      'Nein, hier kann niemand durchbrechen, und **wir haben keinen Köderbauern**, der den König auf die andere Seite zieht, damit wir diesen Bauern schlagen können.',
    'Who wins?': 'Wer gewinnt?',
    'Who do you think wins? **White, or is it a draw?**': 'Was meinst du, wer gewinnt? **Weiß, oder ist es Remis?**',
    'White wins': 'Weiß gewinnt',
    'Which pawn is **far from everything else**?': 'Welcher Bauer steht **weit weg von allem anderen**?',
    "Yes, **there's a decoy**, and White will win the game! Just like we saw earlier.":
      'Ja, **es gibt einen Köder**, und Weiß gewinnt die Partie! Genau wie vorhin.',
    "Nope, this is a winning position! It's won by **luring the Black king toward the decoy pawn**, allowing us to pick up the prize on the other side.":
      'Nein, das ist eine Gewinnstellung! Man gewinnt, indem man **den schwarzen König zum Köderbauern lockt** und auf der anderen Seite die Beute einsammelt.',
    "Let's prove it.": 'Beweisen wir es.',
    "**Opposition** and control of key central squares! Black's king must keep an eye on the h-pawn, otherwise it will promote to a queen.":
      '**Opposition** und Kontrolle der wichtigen Zentrumsfelder! Der schwarze König muss den h-Bauern im Auge behalten, sonst wird daraus eine Dame.',
    'Head for the prize.': 'Auf zur Beute.',
    'White gets closer to the prize while **Black stays stretched thin**.':
      'Weiß kommt der Beute näher, während **Schwarz überlastet ist**.',
    'Take it.': 'Schlag ihn.',
    "...and from here, **it's a smooth path to promoting a queen**!":
      '...und von hier an **ist der Weg zur Dame frei**!',
    '**Queen.** He ate the bait. You got the queen.': '**Dame.** Er hat den Köder geschluckt. Du hast die Dame.',
    'What kind of position is this?': 'Was für eine Stellung ist das?',
    '**The a-pawn** has no black pawn anywhere near it.': '**Der a-Bauer** hat keinen schwarzen Bauern in seiner Nähe.',
    "That's right! You've already mastered the decoy: **you spot the bait and know you're winning**. Bravo!":
      'Richtig! Den Köder beherrschst du schon: **Du erkennst ihn und weißt, dass du gewinnst**. Bravo!',
    "You have a decoy. **Use it to win the game**, just like in the previous examples. It's the exact same principle!":
      'Du hast einen Köder. **Nutze ihn, um die Partie zu gewinnen**, genau wie in den Beispielen davor. Es ist genau dasselbe Prinzip!',
    "Let's prove it. King first.": 'Beweisen wir es. Zuerst der König.',
    "Don't forget: it's crucial to **put your king on the best possible square first**! You can always push the decoy pawn later.":
      'Vergiss nicht: Es ist entscheidend, **deinen König zuerst auf das bestmögliche Feld zu stellen**! Den Köderbauern kannst du immer noch später ziehen.',
    'Keep walking.': 'Lauf weiter.',
    'Your king **stays one step ahead** of his.': 'Dein König **bleibt seinem einen Schritt voraus**.',
    'One more king move.': 'Noch ein Königszug.',
    "Now that the king is on the ideal square, **it's time to think about the decoy!**":
      'Jetzt, wo der König auf dem idealen Feld steht, **ist es Zeit für den Köder!**',
    'Now the pawn.': 'Jetzt der Bauer.',
    'The decoy **starts its march**.': 'Der Köder **setzt sich in Bewegung**.',
    'Keep pushing.': 'Zieh weiter.',
    '**And here it is: the decoy in action!**': '**Und da ist er: der Köder in Aktion!**',
    'His king went after the pawn. **Your king goes after everything else.**':
      'Sein König ist dem Bauern nachgelaufen. **Dein König holt sich alles andere.**',
    'Thanks to the decoy pawn, **we gained crucial space**. Now we capture the key pawns, promote to a queen, and secure the victory!':
      'Dank des Köderbauern **haben wir entscheidenden Raum gewonnen**. Jetzt schlagen wir die wichtigen Bauern, machen eine Dame und sichern den Sieg!',
    '**Queen.** One pawn sacrificed, one queen made.': '**Dame.** Ein Bauer geopfert, eine Dame gemacht.',
    'White to play': 'Weiß am Zug',
    "One final example. You've got the hang of this. White to play: **draw, or White wins?**":
      'Ein letztes Beispiel. Du hast den Dreh raus. Weiß am Zug: **Remis, oder gewinnt Weiß?**',
    'Four pawns against three. **Which pawn has no opponent on its side of the board?**':
      'Vier Bauern gegen drei. **Welcher Bauer hat auf seiner Seite des Bretts keinen Gegner?**',
    "That's right! White wins, and **it's all thanks to the decoy pawn**. The Black king is forced to chase it, leaving **all the kingside pawns wide open** for taking!":
      'Richtig! Weiß gewinnt, und **das alles dank des Köderbauern**. Der schwarze König muss ihm hinterherlaufen und lässt **alle Bauern am Königsflügel schutzlos** zurück!',
    'Remember, the decoy is the one that gets sacrificed to decide the game, leaving **your king completely free** to sweep up all the pawns on the kingside!':
      'Denk dran: Der Köder ist der Bauer, der geopfert wird, um die Partie zu entscheiden. So ist **dein König völlig frei**, alle Bauern am Königsflügel einzusammeln!',
    'You mastered the decoy today. Come back tomorrow for the next lesson!':
      'Heute hast du den Köder gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 16
  'l2-d14-hangs': {
    'Hangs or Safe?': 'Hängt oder sicher?',
    'The habit is the win.': 'Die Gewohnheit bringt den Sieg.',
    'Five moves, one question every time: **what does this actually leave behind?** Ask it before you play, not after.':
      'Fünf Züge, jedes Mal eine Frage: **Was lässt dieser Zug eigentlich zurück?** Stell sie vor dem Zug, nicht danach.',
    'Hangs / Safe': 'Hängt / Sicher',
    "Does this move hang anything? Let's play Hangs / Safe!":
      'Lässt dieser Zug etwas hängen? Spielen wir „Hängt / Sicher“!',
    "Before you play a move, ask one question: **what am I attacking, and what am I leaving behind?** Five positions, five candidate moves. Some are fine, some aren't. **Find out which is which** before your opponent does.":
      'Bevor du ziehst, stell dir eine Frage: **Was greife ich an, und was lasse ich zurück?** Fünf Stellungen, fünf Kandidatenzüge. Manche sind gut, manche nicht. **Finde heraus, welche welche sind**, bevor dein Gegenüber es tut.',
    Start: 'Start',
    'Candidate move: Nd5': 'Kandidatenzug: Nd5',
    '**Nd5.** Before you play it: **does it hang anything?**':
      '**Nd5.** Bevor du ihn spielst: **Lässt er etwas hängen?**',
    Hangs: 'Hängt',
    Safe: 'Sicher',
    'What was the knight on c3 **doing before it moved**?': 'Was hat der Springer auf c3 **gemacht, bevor er gezogen hat**?',
    'Right. **Hangs.** The knight on c3 was **the only thing defending e4**. Now Black just takes it: Nxe4.':
      'Richtig. **Hängt.** Der Springer auf c3 war **der einzige Verteidiger von e4**. Jetzt schlägt Schwarz einfach: Nxe4.',
    "It's not safe. That knight was **the only defender of the pawn on e4**. Try to spot it on the board and **mark the undefended piece**. Everything gets much clearer once you see it.":
      'Das ist nicht sicher. Dieser Springer war **der einzige Verteidiger des Bauern auf e4**. Versuch, ihn auf dem Brett zu finden, und **markiere die ungedeckte Figur**. Sobald du es siehst, wird alles viel klarer.',
    'Find what hangs': 'Finde, was hängt',
    "**Mark the piece** that's left hanging. **Right-click** it on desktop or tap it on mobile.":
      '**Markiere die Figur**, die hängen bleibt. Am Computer mit **Rechtsklick**, am Handy durch Antippen.',
    'Which of your pieces did the knight **stop protecting**?':
      'Welche deiner Figuren **deckt der Springer nicht mehr**?',
    "That's it. **One pawn, gone for nothing.**": 'Genau. **Ein Bauer, für nichts verloren.**',
    "When we move the knight, **the pawn is left undefended**. That's the whole philosophy!":
      'Wenn wir den Springer ziehen, **bleibt der Bauer ungedeckt**. Das ist die ganze Philosophie!',
    'Candidate move: Ne4': 'Kandidatenzug: Ne4',
    '**Ne4.** Before you play it: **does it hang anything?**':
      '**Ne4.** Bevor du ihn spielst: **Lässt er etwas hängen?**',
    'The knight on d2 was covering **one square that matters a lot** right now. Which one?':
      'Der Springer auf d2 hat **ein Feld gedeckt, das gerade sehr wichtig ist**. Welches?',
    "Right. **Hangs.** That knight was **the only defender of your bishop on c4**. Bxc4 next and it's just gone.":
      'Richtig. **Hängt.** Dieser Springer war **der einzige Verteidiger deines Läufers auf c4**. Als Nächstes Bxc4, und er ist einfach weg.',
    'Nope! Try to locate the hanging piece and mark it. P.S. **The knight is the only defender of your bishop!**':
      'Nein! Versuch, die hängende Figur zu finden, und markiere sie. P.S. **Der Springer ist der einzige Verteidiger deines Läufers!**',
    'Which piece **lost its only defender**?': 'Welche Figur **hat ihren einzigen Verteidiger verloren**?',
    "**A whole bishop**, for a knight hop that didn't even threaten anything.":
      '**Ein ganzer Läufer**, für einen Springersprung, der nicht einmal etwas bedroht hat.',
    "Moving the knight leaves **the bishop totally undefended**. That's the whole story!":
      'Der Springerzug lässt **den Läufer völlig ungedeckt**. Das ist die ganze Geschichte!',
    'Candidate move: Bc4': 'Kandidatenzug: Bc4',
    '**Bc4.** Before you play it: **does it hang anything?**':
      '**Bc4.** Bevor du ihn spielst: **Lässt er etwas hängen?**',
    '**Count.** How many black pieces attack c4? How many white pieces defend it?':
      '**Zähl.** Wie viele schwarze Figuren greifen c4 an? Wie viele weiße Figuren decken das Feld?',
    "Right. **Safe.** One attacker (the knight), one defender (your b3 pawn). If he takes, you recapture and **it's an even trade**. That's not a blunder, that's just chess.":
      'Richtig. **Sicher.** Ein Angreifer (der Springer), ein Verteidiger (dein Bauer auf b3). Wenn er schlägt, schlägst du zurück, und **es ist ein gleichwertiger Tausch**. Das ist kein Patzer, das ist einfach Schach.',
    "No, the piece isn't hanging. **Look at what's defending it!** It's right next to it, so it's practically a trade.":
      'Nein, die Figur hängt nicht. **Schau, was sie deckt!** Es steht direkt daneben, also ist es praktisch ein Tausch.',
    'Your move!': 'Du bist dran!',
    'He takes on c4. **Take back.**': 'Er schlägt auf c4. **Schlag zurück.**',
    '**Bravo!** Even trade, nothing hangs.': '**Bravo!** Gleichwertiger Tausch, nichts hängt.',
    'Not that one. **Recapture on c4.** That keeps the trade even.':
      'Der nicht. **Schlag auf c4 zurück.** So bleibt der Tausch ausgeglichen.',
    'Candidate move: Qh3': 'Kandidatenzug: Qh3',
    '**Qh3.** Before you play it: **does it hang anything?**':
      '**Qh3.** Bevor du ihn spielst: **Lässt er etwas hängen?**',
    "Your queen was **the only thing covering the back rank**. What's sitting on the d-file, aimed right at your king?":
      'Deine Dame war **das Einzige, was die Grundreihe gedeckt hat**. Was steht auf der d-Linie und zielt direkt auf deinen König?',
    "Right. **Hangs**, and it's the worst kind: **Rd1 is mate.** Your own pawns on f2, g2 and h2 box your king in, and nothing's left to block or capture on the back rank.":
      'Richtig. **Hängt**, und zwar auf die schlimmste Art: **Rd1 ist matt.** Deine eigenen Bauern auf f2, g2 und h2 sperren deinen König ein, und auf der Grundreihe kann nichts mehr dazwischenziehen oder schlagen.',
    "Oh, not safe at all. In fact, **you're done in one move!** That's a back-rank mate.":
      'Oh, gar nicht sicher. Genau genommen **ist es nach einem Zug vorbei!** Das ist ein Grundreihenmatt.',
    "**Mark what's in danger**: your king, or the mate square. **Right-click** on desktop, tap on mobile. Or just **play Black's move**.":
      '**Markiere, was in Gefahr ist**: deinen König oder das Mattfeld. Am Computer mit **Rechtsklick**, am Handy durch Antippen. Oder **spiel einfach den Zug von Schwarz**.',
    "It's not a pawn or a piece this time. **What's the most valuable thing on the board?**":
      'Diesmal ist es weder ein Bauer noch eine Figur. **Was ist das Wertvollste auf dem Brett?**',
    "That's the one habit that matters more than any other: **check the back rank before every quiet move.**":
      'Das ist die eine Gewohnheit, die wichtiger ist als jede andere: **Prüf vor jedem ruhigen Zug die Grundreihe.**',
    "Nope. **Your king** is the one in danger. Rd1 and it's mate.":
      'Nein. **Dein König** ist in Gefahr. Rd1, und es ist matt.',
    'Candidate move: Rbe8': 'Kandidatenzug: Rbe8',
    '**Rbe8.** Before you play it: **does it hang anything?**':
      '**Rbe8.** Bevor du ihn spielst: **Lässt er etwas hängen?**',
    "**Never leave your pieces undefended**, just like that key pawn that's about to be left alone.":
      '**Lass deine Figuren nie ungedeckt**, so wie diesen wichtigen Bauern, der gleich allein dastehen wird.',
    'Right. If Black moves the rook, **that important b7 pawn is lost**. Always stay alert to threats!':
      'Richtig. Wenn Schwarz den Turm zieht, **geht der wichtige Bauer auf b7 verloren**. Achte immer auf Drohungen!',
    "Not safe. The rook on b8 was **the only defender of b7**, and White's queen is already looking at it.":
      'Nicht sicher. Der Turm auf b8 war **der einzige Verteidiger von b7**, und die weiße Dame hat ihn schon im Visier.',
    "Follow **White's queen** along the diagonal.": 'Folge **der weißen Dame** entlang der Diagonale.',
    '**Free pawns** are the ones worth checking twice. You got this!':
      '**Geschenkte Bauern** sollte man immer zweimal prüfen. Du schaffst das!',
    "Take a look at what **White's queen** is attacking diagonally, and it'll be much easier to see. Try again.":
      'Schau, was **die weiße Dame** auf der Diagonale angreift, dann siehst du es viel leichter. Versuch es nochmal.',
    'You mastered the hang check today. Come back tomorrow for the next lesson!':
      'Heute hast du den Hängt-Check gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 17
  'l2-d15-opening-traps': {
    'Opening Trap Checkmates': 'Mattfallen in der Eröffnung',
    'Now you know the trap.': 'Jetzt kennst du die Falle.',
    "Three games, three quick mates, and every one came from **a move that looked completely normal**. That's the lesson: **normal isn't always safe.**":
      'Drei Partien, drei schnelle Matts, und jedes kam von **einem Zug, der völlig normal aussah**. Das ist die Lektion: **Normal ist nicht immer sicher.**',
    "Three famous games, three quick checkmates. Each one grew out of **a trap in the opening**. Watch how it happens, move by move. Then, right before the finish, **it's your move**.":
      'Drei berühmte Partien, drei schnelle Schachmatts. Jedes entstand aus **einer Falle in der Eröffnung**. Schau zu, wie es passiert, Zug für Zug. Und kurz vor dem Ende **bist du am Zug**.',
    'Watch & Solve': 'Zuschauen und lösen',
    '**Game 1 of 3: the Caro-Kann trap.** Center pawn. It opens lines for the bishop and queen. A standard, strong start.':
      '**Partie 1 von 3: die Caro-Kann-Falle.** Zentrumsbauer. Er öffnet Linien für Läufer und Dame. Ein klassischer, starker Start.',
    'Next move': 'Nächster Zug',
    '**The Caro-Kann.** Solid. It prepares ...d5 without boxing in the light-squared bishop.':
      '**Die Caro-Kann-Verteidigung.** Solide. Sie bereitet ...d5 vor, ohne den weißfeldrigen Läufer einzusperren.',
    'White claims **the full center**.': 'Weiß nimmt sich **das ganze Zentrum**.',
    'Black challenges it right away. **Main line.**': 'Schwarz stellt es sofort infrage. **Hauptvariante.**',
    'Defends e4 and develops a piece. Natural.': 'Deckt e4 und entwickelt eine Figur. Natürlich.',
    'A trade in the center. **Completely normal** Caro-Kann.':
      'Ein Tausch im Zentrum. **Völlig normale** Caro-Kann.',
    'Recaptures. The knight lands **in the middle of the board**.':
      'Schlägt zurück. Der Springer landet **mitten auf dem Brett**.',
    'Looks like ordinary development. It quietly takes **d7, a square the king will need later**.':
      'Sieht nach normaler Entwicklung aus. Doch er besetzt still **d7, ein Feld, das der König später braucht**.',
    "Quiet-looking. This is the real threat: once the knight leaves e4, **the queen stares straight down the e-file** at Black's king. Black won't see it coming.":
      'Sieht ruhig aus. Das ist die echte Drohung: Sobald der Springer e4 verlässt, **zielt die Dame die e-Linie hinunter direkt** auf den schwarzen König. Schwarz sieht es nicht kommen.',
    '**The blunder.** Developing the other knight looks completely natural. It does nothing about the threat: **d7 is still blocked**, so the king has no square to run to.':
      '**Der Patzer.** Den anderen Springer zu entwickeln, sieht völlig natürlich aus. Gegen die Drohung tut es nichts: **d7 ist immer noch blockiert**, also hat der König kein Fluchtfeld.',
    'Your move': 'Du bist dran',
    'Caro-Kann Smothered Mate Trap': 'Die Falle mit ersticktem Matt in der Caro-Kann',
    '**Can you find the mate?**': '**Findest du das Matt?**',
    "**Smothered.** The king can't move, the e7 pawn can't take because **your queen pins it**, nothing can block. That's the whole trap: two normal-looking knight moves and Black boxed in his own king.":
      '**Erstickt.** Der König kann nicht ziehen, der Bauer auf e7 kann nicht schlagen, weil **deine Dame ihn fesselt**, und nichts kann dazwischenziehen. Das ist die ganze Falle: zwei normal aussehende Springerzüge, und Schwarz hat den eigenen König eingesperrt.',
    'There it is. **Nd6#.** Smothered mate.': 'Da ist es. **Nd6#.** Ersticktes Matt.',
    "Not mate yet. Look for **the move that doesn't let his king move at all**.":
      'Noch kein Matt. Such **den Zug, nach dem sein König gar nicht mehr ziehen kann**.',
    'Still looking? **Same knight, different square.**': 'Suchst du noch? **Gleicher Springer, anderes Feld.**',
    "**Game 2 of 3: Légal's Mate.** Center pawn.": '**Partie 2 von 3: das Seekadettenmatt.** Zentrumsbauer.',
    'Mirrors it. **An open game.**': 'Spiegelt ihn. **Eine offene Partie.**',
    'Attacks e5 and develops.': 'Greift e5 an und entwickelt.',
    'Defends e5 passively. Playable, and already **a small concession**.':
      'Deckt e5 passiv. Spielbar, aber schon **ein kleines Zugeständnis**.',
    "Eyes **f7, the weakest square** in Black's camp from the very first moves.":
      'Zielt auf **f7, das schwächste Feld** im schwarzen Lager, gleich ab den ersten Zügen.',
    "Pins the knight to the queen. Looks strong. **It's about to backfire.**":
      'Fesselt den Springer an die Dame. Sieht stark aus. **Gleich geht es nach hinten los.**',
    "Develops and ignores the pin. **The king isn't behind that knight**, only the queen. So the knight is still free to move.":
      'Entwickelt und ignoriert die Fesselung. **Hinter dem Springer steht nicht der König**, nur die Dame. Also darf der Springer weiterhin ziehen.',
    "A slow move that does nothing about what's coming. **This is the losing move.**":
      'Ein langsamer Zug, der nichts gegen das Kommende tut. **Das ist der Verlustzug.**',
    'The point. **White gives up the queen** for a pawn, because that "pinned" knight was never really pinned.':
      'Die Pointe. **Weiß gibt die Dame** für einen Bauern her, weil der „gefesselte“ Springer nie wirklich gefesselt war.',
    'Black grabs the queen and **walks straight into it**.':
      'Schwarz schnappt sich die Dame und **läuft direkt in die Falle**.',
    'Check. It **drags the king into the open**.': 'Schach. Es **zerrt den König ins Freie**.',
    'Forced. **The only legal move.**': 'Erzwungen. **Der einzige legale Zug.**',
    "Légal's Mate": 'Das Seekadettenmatt',
    "Two knights and a bishop finish it with the king stuck in the middle of the board. **The queen sac wasn't a blunder. It was the whole plan.**":
      'Zwei Springer und ein Läufer beenden es, während der König mitten auf dem Brett feststeckt. **Das Damenopfer war kein Patzer. Es war der ganze Plan.**',
    '**Nd5#.** Checkmate. Everything since move 5 led here.':
      '**Nd5#.** Schachmatt. Alles seit dem 5. Zug hat hierher geführt.',
    'You need **the move that leaves him with nowhere to go at all**.':
      'Du brauchst **den Zug, nach dem er überhaupt nirgendwohin mehr kann**.',
    'That knight has **exactly one square** that ends this.':
      'Dieser Springer hat **genau ein Feld**, das die Sache beendet.',
    "**Game 3 of 3: Scholar's Mate.** Center pawn.": '**Partie 3 von 3: das Schäfermatt.** Zentrumsbauer.',
    'Symmetric reply.': 'Symmetrische Antwort.',
    "An early queen move. Not textbook development. It's **a direct threat on f7 and e5**, and Black has to notice.":
      'Ein früher Damenzug. Keine Entwicklung wie im Lehrbuch. Es ist **eine direkte Drohung gegen f7 und e5**, und Schwarz muss sie bemerken.',
    'A natural developing move. It defends e5 and **ignores what the queen is actually doing**.':
      'Ein natürlicher Entwicklungszug. Er deckt e5 und **ignoriert, was die Dame eigentlich vorhat**.',
    '**Second attacker on f7.** Two pieces now aim at a square only the king defends.':
      '**Zweiter Angreifer auf f7.** Jetzt zielen zwei Figuren auf ein Feld, das nur der König deckt.',
    "Develops and even attacks the queen. Looks active. **It doesn't defend f7, and it's already too late.**":
      'Entwickelt und greift sogar die Dame an. Sieht aktiv aus. **Es deckt f7 nicht, und es ist schon zu spät.**',
    "Scholar's Mate": 'Das Schäfermatt',
    'f7 was only ever defended once, by the king. **Two attackers beat one defender**, and the king has nowhere to run. The most famous quick mate in chess, and now you know exactly why it works.':
      'f7 war immer nur einmal gedeckt, vom König. **Zwei Angreifer schlagen einen Verteidiger**, und der König kann nirgendwohin. Das berühmteste schnelle Matt im Schach, und jetzt weißt du genau, warum es funktioniert.',
    '**Qxf7#.** Checkmate.': '**Qxf7#.** Schachmatt.',
    'Nope. **Find the piece that actually ends it.**': 'Nein. **Finde die Figur, die es wirklich beendet.**',
    "She's been sitting there the whole game, **waiting for this**.":
      'Sie stand die ganze Partie dort und **hat genau darauf gewartet**.',
    'Come back tomorrow for the next one. One lesson at a time.':
      'Komm morgen für die nächste wieder. Eine Lektion nach der anderen.',
    'You mastered the opening traps today. Come back tomorrow for the next lesson!':
      'Heute hast du die Eröffnungsfallen gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 18
  'l2-d16-discovered-attack': {
    'Discovered Attack': 'Der Abzugsangriff',
    'The real threat was never the piece that moved.': 'Die echte Drohung war nie die Figur, die gezogen hat.',
    'Every time, the trick was the same: **something was hiding behind a piece of your own**. Move it, and the ambush was already loaded.':
      'Jedes Mal war der Trick derselbe: **Hinter einer deiner eigenen Figuren hat sich etwas versteckt**. Du ziehst sie weg, und der Hinterhalt war schon geladen.',
    'Discovered attack': 'Abzugsangriff',
    "Move one piece, and **a completely different piece suddenly opens fire**. That's the trick: the danger was never the piece that moved. **It's the one hiding behind it.**":
      'Du ziehst eine Figur, und **eine ganz andere Figur eröffnet plötzlich das Feuer**. Das ist der Trick: Die Gefahr war nie die Figur, die gezogen hat. **Es ist die, die sich dahinter versteckt.**',
    'Start Discovering': 'Los geht’s',
    'How it works': 'So funktioniert es',
    'Your **bishop blocks your own rook** on the d-file. Behind it: **his queen**. Move the bishop **with a threat of its own**.':
      'Dein **Läufer blockiert deinen eigenen Turm** auf der d-Linie. Dahinter: **seine Dame**. Zieh den Läufer **mit einer eigenen Drohung** weg.',
    ROOK: 'TURM',
    BLOCKER: 'BLOCKADE',
    QUEEN: 'DAME',
    CHECK: 'SCHACH',
    ATTACKED: 'ANGEGRIFFEN',
    'TAKE IT': 'SCHLAG ZU',
    WON: 'GEWONNEN',
    '**Two attacks in one move.** The bishop gives check, and the rook behind it **now sees the queen**. Black has to answer the check first.':
      '**Zwei Angriffe mit einem Zug.** Der Läufer gibt Schach, und der Turm dahinter **sieht jetzt die Dame**. Schwarz muss zuerst auf das Schach reagieren.',
    'He took the bishop. **Now the rook takes the queen.**':
      'Er hat den Läufer geschlagen. **Jetzt schlägt der Turm die Dame.**',
    "Bishop for a queen. That's a **discovered attack**: the piece that moves makes one threat, **the piece behind it makes the other**.":
      'Ein Läufer für eine Dame. Das ist ein **Abzugsangriff**: Die ziehende Figur macht eine Drohung, **die Figur dahinter macht die andere**.',
    'Hold on. Move the **bishop off the d-file**, and do it **with check**. Then look at your rook.':
      'Moment. Zieh den **Läufer von der d-Linie weg**, und zwar **mit Schach**. Dann schau auf deinen Turm.',
    'The mechanism': 'Der Mechanismus',
    'Something of yours is **hiding behind your own piece**. Find the move that lets it out.':
      'Etwas von dir **versteckt sich hinter deiner eigenen Figur**. Finde den Zug, der es freilässt.',
    "Your knight is standing **right in your own bishop's way**. What happens the moment it steps aside?":
      'Dein Springer steht **deinem eigenen Läufer direkt im Weg**. Was passiert, sobald er zur Seite geht?',
    'Not that one. **What is your knight blocking?**': 'Der nicht. **Was blockiert dein Springer?**',
    "**Knight takes on c6.** That clears the bishop's line.":
      '**Springer schlägt auf c6.** Das macht die Linie des Läufers frei.',
    "He had to run. **Now look at your knight on c6.** What's it hitting that nothing defends?":
      'Er musste fliehen. **Schau jetzt auf deinen Springer auf c6.** Was greift er an, das nichts deckt?',
    'Your knight on c6 is **hitting something nothing defends**.':
      'Dein Springer auf c6 **greift etwas an, das nichts deckt**.',
    'Not that. **What is your knight on c6 attacking?**': 'Das nicht. **Was greift dein Springer auf c6 an?**',
    '**Knight takes on a7.**': '**Springer schlägt auf a7.**',
    "Right. The knight didn't attack anything itself. **It just got out of the bishop's way**, and the bishop was already aimed at something undefended. Free pawn, and now look what your bishop's staring at.":
      'Richtig. Der Springer selbst hat nichts angegriffen. **Er ist dem Läufer nur aus dem Weg gegangen**, und der Läufer zielte schon auf etwas Ungedecktes. Freier Bauer, und jetzt schau, worauf dein Läufer zielt.',
    "**A whole rook, for free.** The knight opened the bishop's line, then cashed in on its own.":
      '**Ein ganzer Turm, umsonst.** Der Springer hat die Linie des Läufers geöffnet und dann selbst kassiert.',
    'Check first, then the queen': 'Erst Schach, dann die Dame',
    '**Win the queen.** One move does two jobs here.': '**Gewinne die Dame.** Hier erledigt ein Zug zwei Aufgaben.',
    'Your own knight is standing **between your queen and his**. What happens if you move it, with check?':
      'Dein eigener Springer steht **zwischen deiner Dame und seiner**. Was passiert, wenn du ihn mit Schach wegziehst?',
    "That's not check, so he doesn't have to deal with anything first. **Find the check that also opens the e-file.**":
      'Das ist kein Schach, also muss er sich um nichts zuerst kümmern. **Finde das Schach, das auch die e-Linie öffnet.**',
    "**Knight check.** The one that gets out of your queen's way.":
      '**Springerschach.** Das, bei dem er deiner Dame aus dem Weg geht.',
    'Your queen is **staring straight down the e-file**.': 'Deine Dame **zielt die e-Linie hinunter**.',
    'Not that. **Look down the e-file.**': 'Das nicht. **Schau die e-Linie hinunter.**',
    '**Take his queen.**': '**Schlag seine Dame.**',
    'Right. **Nf6+ is check**, and it clears your own knight out of the way at the same time. Whatever he plays now has to deal with the king first.':
      'Richtig. **Nf6+ ist Schach** und räumt gleichzeitig deinen eigenen Springer aus dem Weg. Was er jetzt auch spielt, zuerst muss er sich um den König kümmern.',
    "Didn't matter which one he picked. **Your queen was already staring straight down the e-file** the second your knight got out of the way.":
      'Egal, was er gewählt hat. **Deine Dame zielte schon die e-Linie hinunter**, sobald dein Springer aus dem Weg war.',
    "That's not check. **Find the check that also opens the e-file.**":
      'Das ist kein Schach. **Finde das Schach, das auch die e-Linie öffnet.**',
    'The knight jumps, the queen opens fire': 'Der Springer springt, die Dame eröffnet das Feuer',
    "You're Black. **Win the queen.**": 'Du spielst Schwarz. **Gewinne die Dame.**',
    'Again, your own knight is sitting **right on the diagonal between your queen and his**. What happens if you move it, with check?':
      'Wieder steht dein eigener Springer **direkt auf der Diagonale zwischen deiner Dame und seiner**. Was passiert, wenn du ihn mit Schach wegziehst?',
    "That's not check, so he gets a free move to save his queen. You're giving up the one thing that would've forced him. **Look at what your knight is blocking.**":
      'Das ist kein Schach, also hat er einen freien Zug, um seine Dame zu retten. Du gibst das Einzige auf, was ihn gezwungen hätte. **Schau, was dein Springer blockiert.**',
    '**Knight check** from the square that clears the d8 to g5 diagonal.':
      '**Springerschach** von dem Feld aus, das die Diagonale d8–g5 freimacht.',
    'Your queen and his are **on the same diagonal now**.':
      'Deine Dame und seine stehen **jetzt auf derselben Diagonale**.',
    'Not that. **His queen is right there.**': 'Das nicht. **Seine Dame steht genau da.**',
    '**Queen takes queen.**': '**Dame schlägt Dame.**',
    'Right. **Ng4+ is check**, and it clears your own knight off the d8 to g5 diagonal at the same moment. Whatever he plays now, your queen is already staring straight at his.':
      'Richtig. **Ng4+ ist Schach** und räumt im selben Moment deinen eigenen Springer von der Diagonale d8–g5. Was er jetzt auch spielt, deine Dame zielt schon direkt auf seine.',
    'However he took the knight, your queen was already lined up on his. **A full queen for a knight.**':
      'Wie auch immer er den Springer geschlagen hat, deine Dame stand schon auf einer Linie mit seiner. **Eine ganze Dame für einen Springer.**',
    "That's not check. **Look at what your knight is blocking.**":
      'Das ist kein Schach. **Schau, was dein Springer blockiert.**',
    'The knight that was in the way': 'Der Springer, der im Weg stand',
    "You're Black. **Two knights can take on d4.** Pick the right one.":
      'Du spielst Schwarz. **Zwei Springer können auf d4 schlagen.** Wähle den richtigen.',
    "Two of your knights can take on d4. **Only one of them is standing on your queen's diagonal.**":
      'Zwei deiner Springer können auf d4 schlagen. **Nur einer von ihnen steht auf der Diagonale deiner Dame.**',
    "Wrong one. **That piece wasn't blocking anything.** The rook's still safe.":
      'Der falsche. **Diese Figur hat nichts blockiert.** Der Turm ist immer noch sicher.',
    'Not that one. **Which of your pieces is blocking your queen?**':
      'Der nicht. **Welche deiner Figuren blockiert deine Dame?**',
    "**The c2 knight takes on d4.** That opens your queen's diagonal.":
      '**Der Springer von c2 schlägt auf d4.** Das öffnet die Diagonale deiner Dame.',
    "Right. **That knight was sitting on your queen's diagonal** the whole time. Rook's hanging now.":
      'Richtig. **Dieser Springer stand die ganze Zeit auf der Diagonale deiner Dame**. Jetzt hängt der Turm.',
    'Rook had to run. **Free pawn**, and your knight on d4 is untouchable: e6 backs it up.':
      'Der Turm musste fliehen. **Freier Bauer**, und dein Springer auf d4 ist unantastbar: e6 deckt ihn.',
    'You mastered the discovered attack today. Come back tomorrow for the next lesson!':
      'Heute hast du den Abzugsangriff gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 19
  'l2-d17-anastasia-mate': {
    "Anastasia's Mate": 'Anastasias Matt',
    'Shut the doors. Then knock.': 'Erst die Türen schließen. Dann anklopfen.',
    'Every mate today started the same way: **his escape squares were already gone**. After that, one check was enough.':
      'Jedes Matt heute begann gleich: **Seine Fluchtfelder waren schon weg**. Danach reichte ein Schach.',
    "A knight and a rook, working as a pair. The knight parks right beside a cornered king and **shuts down both of his escape squares**. Then the rook checks him along the file or rank he can never leave. Once the knight's in place, the king is already dead. **He just doesn't know it yet.**":
      'Ein Springer und ein Turm als Team. Der Springer stellt sich direkt neben einen in die Enge getriebenen König und **schneidet ihm beide Fluchtfelder ab**. Dann gibt der Turm Schach auf der Linie oder Reihe, die er nie verlassen kann. Sobald der Springer steht, ist der König schon verloren. **Er weiß es nur noch nicht.**',
    'Deliver mate': 'Setz matt',
    'Spot the pattern': 'Erkenne das Muster',
    "You're Black. **Your knight on e2 is already doing its job.** It covers **g1 and g3**, the only squares his king could run to. He's stuck on the **h-file**. Finish it.":
      'Du spielst Schwarz. **Dein Springer auf e2 erledigt schon seinen Job.** Er deckt **g1 und g3**, die einzigen Felder, auf die sein König fliehen könnte. Er steckt auf der **h-Linie** fest. Mach es fertig.',
    "Your knight already took **g1 and g3**. His king can't leave the **h-file**. Which of your pieces can check him there?":
      'Dein Springer hat **g1 und g3** schon besetzt. Sein König kann die **h-Linie** nicht verlassen. Welche deiner Figuren kann ihm dort Schach geben?',
    "That doesn't force anything. His king's stuck on an open file with nowhere to go. **Is there a check that uses that?**":
      'Das erzwingt nichts. Sein König steckt auf einer offenen Linie fest und kann nirgendwohin. **Gibt es ein Schach, das das ausnutzt?**',
    'Only one piece could even get in the way.': 'Nur eine Figur konnte sich überhaupt dazwischenstellen.',
    'Not that. **His bishop just stepped onto your file.**': 'Das nicht. **Sein Läufer ist gerade auf deine Linie gezogen.**',
    '**Take the bishop.**': '**Schlag den Läufer.**',
    "Right. **Rh8+.** Open file, and your knight already owns g1 and g3. He's got exactly one way to survive this check.":
      'Richtig. **Rh8+.** Offene Linie, und dein Springer beherrscht schon g1 und g3. Er hat genau einen Weg, dieses Schach zu überleben.',
    'He had to block with the bishop, and taking it is mate. **Your knight never let him near g1 or g3.**':
      'Er musste mit dem Läufer blocken, und ihn zu schlagen ist matt. **Dein Springer hat ihn nie an g1 oder g3 herangelassen.**',
    "That doesn't force anything. **Look at the h-file.**": 'Das erzwingt nichts. **Schau dir die h-Linie an.**',
    'Same pattern, straight to mate': 'Gleiches Muster, direkt zum Matt',
    "You're Black. **Mate in one.**": 'Du spielst Schwarz. **Matt in einem Zug.**',
    "Your knight's already locking down g1 again. **What check lands on his king right now?**":
      'Dein Springer sperrt wieder schon g1. **Welches Schach trifft seinen König sofort?**',
    "Not that. It doesn't need to be complicated. **Look at the h-file.**":
      'Das nicht. Es muss nicht kompliziert sein. **Schau dir die h-Linie an.**',
    'Right. **Rh4#.** No second move needed this time. Your knight owns g1, his own pawn blocks g2, and the rook takes care of the rest.':
      'Richtig. **Rh4#.** Diesmal braucht es keinen zweiten Zug. Dein Springer beherrscht g1, sein eigener Bauer blockiert g2, und der Turm erledigt den Rest.',
    'Not that. **Look at the h-file.**': 'Das nicht. **Schau dir die h-Linie an.**',
    'Mate in two: force the recapture first': 'Matt in zwei Zügen: Erzwinge zuerst das Zurückschlagen',
    '**Mate in two.** Make him take first.': '**Matt in zwei Zügen.** Lass ihn zuerst schlagen.',
    "There's a capture that gives check and leaves him **only one legal reply**. Find it, and the mate is already set up.":
      'Es gibt einen Schlagzug, der Schach gibt und ihm **nur eine legale Antwort** lässt. Finde ihn, und das Matt ist schon vorbereitet.',
    "That doesn't force his hand. He's got options. **You need a move that gives check AND takes away his choices.**":
      'Das zwingt ihn zu nichts. Er hat Möglichkeiten. **Du brauchst einen Zug, der Schach gibt UND ihm die Wahl nimmt.**',
    "He had to take. **Now his king's standing right where you want it.**":
      'Er musste schlagen. **Jetzt steht sein König genau da, wo du ihn haben willst.**',
    'Your knight on e7 already covers g8 and g6. **Bring the queen.**':
      'Dein Springer auf e7 deckt schon g8 und g6. **Hol die Dame.**',
    'Not that. **Your queen has a straight road to his king.**':
      'Das nicht. **Deine Dame hat einen geraden Weg zu seinem König.**',
    '**Queen to h5.**': '**Dame nach h5.**',
    '**Right. Rxh7+.** He has to recapture with the king. Nothing else is legal.':
      '**Richtig. Rxh7+.** Er muss mit dem König zurückschlagen. Nichts anderes ist legal.',
    "That's why the rook sac worked. **His king had nowhere else to be.**":
      'Deshalb hat das Turmopfer funktioniert. **Sein König konnte nirgendwo anders stehen.**',
    "That doesn't force his hand. **Find the check that takes away his choices.**":
      'Das zwingt ihn zu nichts. **Finde das Schach, das ihm die Wahl nimmt.**',
    'The pawn sets it up this time': 'Diesmal bereitet der Bauer es vor',
    '**Mate in two.** Forget the pieces for a second.': '**Matt in zwei Zügen.** Vergiss die Figuren für einen Moment.',
    'Forget the pieces for a second. **What can your g-pawn do to his king right now?**':
      'Vergiss die Figuren für einen Moment. **Was kann dein g-Bauer seinem König jetzt antun?**',
    "Not yet. There's a much more direct way to shove his king toward the rim first. **Move the pawn and open the rank for your rook.**":
      'Noch nicht. Es gibt einen viel direkteren Weg, seinen König zuerst an den Rand zu drängen. **Zieh den Bauern und öffne die Reihe für deinen Turm.**',
    "He picked one. **Doesn't matter which.** Watch what your rook does now.":
      'Er hat sich eins ausgesucht. **Egal welches.** Schau, was dein Turm jetzt macht.',
    'Not that. **The third rank is open now.**': 'Das nicht. **Die dritte Reihe ist jetzt offen.**',
    '**Rook to h3.**': '**Turm nach h3.**',
    "Right. **g4+.** Doesn't matter which way he goes, you've got him either way. **The rank is open for the rook.**":
      'Richtig. **g4+.** Egal, wohin er geht, du hast ihn so oder so. **Die Reihe ist offen für den Turm.**',
    "Same mate either way. **The pawn just decided which square he'd die on.**":
      'So oder so das gleiche Matt. **Der Bauer hat nur entschieden, auf welchem Feld er fällt.**',
    'Not yet. **Move the pawn and open the rank for your rook.**':
      'Noch nicht. **Zieh den Bauern und öffne die Reihe für deinen Turm.**',
    'Hardest: the queen decoys the king': 'Am schwersten: Die Dame lockt den König',
    "**Mate in two.** It's going to cost you something.": '**Matt in zwei Zügen.** Es wird dich etwas kosten.',
    'Your queen has a check that **sacrifices itself**. However he answers, you mate next move. Find it.':
      'Deine Dame hat ein Schach, bei dem **sie sich opfert**. Wie er auch antwortet, du setzt im nächsten Zug matt. Finde es.',
    "That doesn't force anything yet. You need a check he can't just ignore. **One that costs you material but decides the game.**":
      'Das erzwingt noch nichts. Du brauchst ein Schach, das er nicht einfach ignorieren kann. **Eines, das dich Material kostet, aber die Partie entscheidet.**',
    "**Find a square where your queen can sacrifice itself** and drag the king into an Anastasia's mate.":
      '**Finde ein Feld, auf dem sich deine Dame opfern kann**, und zieh den König in Anastasias Matt.',
    'Not that. **Your knight already covers e7 and g7.**': 'Das nicht. **Dein Springer deckt schon e7 und g7.**',
    '**Rook to d8.**': '**Turm nach d8.**',
    "Right. **Qf8+.** He's got two ways to answer, and both of them lose.":
      'Richtig. **Qf8+.** Er hat zwei Antworten, und beide verlieren.',
    "That's the move. **Queen for a checkmate.**": 'Das ist der Zug. **Die Dame für ein Schachmatt.**',
    "That doesn't force anything yet. **Find a check he can't ignore.**":
      'Das erzwingt noch nichts. **Finde ein Schach, das er nicht ignorieren kann.**',
    "You mastered the Anastasia's mate today. Come back tomorrow for the next lesson!":
      'Heute hast du Anastasias Matt gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 20
  'l2-d18-passed-pawn': {
    'Passed Pawn': 'Der Freibauer',
    'Nothing in front. Nothing stopping it.': 'Nichts davor. Nichts hält ihn auf.',
    'You now know **what makes a pawn passed**, how to spot one at a glance, and two ways to push one home: **a check for tempo**, or **a decoy to clear its path**.':
      'Jetzt weißt du, **was einen Bauern zum Freibauern macht**, wie du ihn auf einen Blick erkennst, und zwei Wege, ihn durchzubringen: **ein Schach mit Tempogewinn** oder **ein Köder, der ihm den Weg freimacht**.',
    'Passed pawn': 'Freibauer',
    "A passed pawn has **no enemy pawn in front of it**, on its own file or on either neighboring file. No enemy pawn can block it or capture it on the way. That makes it one of the most dangerous pieces on the board: **if it can't be stopped, it becomes a queen.**":
      'Ein Freibauer hat **keinen gegnerischen Bauern vor sich**, weder auf seiner eigenen Linie noch auf den Nachbarlinien. Kein gegnerischer Bauer kann ihn unterwegs blockieren oder schlagen. Das macht ihn zu einer der gefährlichsten Figuren auf dem Brett: **Wenn ihn niemand aufhält, wird er zur Dame.**',
    'Start now': 'Jetzt starten',
    'What a passed pawn looks like': 'So sieht ein Freibauer aus',
    "Look at the **e5-pawn**. Check the d, e and f files: **no black pawn ahead of it** that could block or capture it. That's what makes it passed. Every other pawn on this board still has an enemy pawn in its way. **This one doesn't.**":
      'Schau dir den **Bauern auf e5** an. Prüf die d-, e- und f-Linie: **kein schwarzer Bauer vor ihm**, der ihn blockieren oder schlagen könnte. Das macht ihn zum Freibauern. Jeder andere Bauer auf dem Brett hat noch einen gegnerischen Bauern im Weg. **Dieser nicht.**',
    'Spot the passed pawn': 'Finde den Freibauern',
    '**Click the passed pawn.**': '**Klick auf den Freibauern.**',
    "Not that one. **Check its file and the files next to it** for enemy pawns. If one's still ahead of it, it isn't passed.":
      'Der nicht. **Prüf seine Linie und die Linien daneben** auf gegnerische Bauern. Wenn noch einer vor ihm steht, ist er kein Freibauer.',
    'Exactly. **d6.** Nothing on the c, d or e files stands in its way anymore. One step from the 7th rank.':
      'Genau. **d6.** Auf der c-, d- und e-Linie steht ihm nichts mehr im Weg. Einen Schritt von der 7. Reihe entfernt.',
    'Good start. **Four more to go.**': 'Guter Anfang. **Noch vier.**',
    "Not quite. **Check that file and the two next to it** for enemy pawns. If any of them can still block or capture it, it isn't passed yet.":
      'Nicht ganz. **Prüf diese Linie und die beiden daneben** auf gegnerische Bauern. Wenn einer ihn noch blockieren oder schlagen kann, ist er noch kein Freibauer.',
    'Exactly. **h7.** No black pawns on the g or h files to stop it.':
      'Genau. **h7.** Keine schwarzen Bauern auf der g- oder h-Linie, die ihn aufhalten.',
    'Nice. **Over halfway.**': 'Schön. **Mehr als die Hälfte.**',
    "Look again. Most of these pawns have an enemy pawn **on their file or a neighboring file**, ready to block or trade. One doesn't.":
      'Schau nochmal. Die meisten dieser Bauern haben einen gegnerischen Bauern **auf ihrer Linie oder einer Nachbarlinie**, bereit zu blockieren oder zu tauschen. Einer nicht.',
    "That's it. **a2.** Nothing on the a or b files can stop it. This one's dangerous, and **you'll get to push it home in a minute.**":
      'Genau. **a2.** Nichts auf der a- oder b-Linie kann ihn aufhalten. Der ist gefährlich, und **gleich bringst du ihn selbst durch.**',
    "Two left, and **the next one's got a trick to it.**": 'Noch zwei, und **beim nächsten gibt es einen Trick.**',
    "Not that one. **Trace its file and both neighbors** for enemy pawns. If you find one ahead of it, it's not passed.":
      'Der nicht. **Geh seine Linie und beide Nachbarlinien** nach gegnerischen Bauern ab. Wenn du einen vor ihm findest, ist er kein Freibauer.',
    "Correct. **c2.** The White knight can annoy it. **No pawn can block or take it.** This one comes back later, and you'll push it all the way.":
      'Richtig. **c2.** Der weiße Springer kann ihn ärgern. **Kein Bauer kann ihn blockieren oder schlagen.** Der kommt später wieder, und du bringst ihn ganz durch.',
    "One left. **It's the tricky one.**": 'Noch einer. **Der knifflige.**',
    'This one has **two passed pawns, one for each side.** Click both.':
      'Hier gibt es **zwei Freibauern, einen für jede Seite.** Klick beide an.',
    'Not that one. **Passed pawns can belong to either player.** Check both sides of the board.':
      'Der nicht. **Freibauern kann jeder der beiden Spieler haben.** Prüf beide Seiten des Bretts.',
    "Both. White's c7-pawn is one square from queening, and Black's a5-pawn is just as free: **no enemy pawn ahead of either one.** When both sides have a passed pawn, **the race is on.**":
      'Beide. Der weiße Bauer auf c7 ist ein Feld von der Umwandlung entfernt, und der schwarze Bauer auf a5 ist genauso frei: **Vor keinem von beiden steht ein gegnerischer Bauer.** Wenn beide Seiten einen Freibauern haben, **beginnt das Rennen.**',
    "Recognition done. **Now let's actually push one of these home.**":
      'Erkennen erledigt. **Jetzt bringen wir einen davon wirklich durch.**',
    "You've found one. **There's a second.** Check the other side of the board too.":
      'Einen hast du gefunden. **Es gibt noch einen.** Prüf auch die andere Seite des Bretts.',
    'Push with tempo': 'Mit Tempo vorrücken',
    'You already spotted this pawn: **a2**. Now push it home. Tip: **look for a move that gives check first.** That way your rook backs up the promotion.':
      'Diesen Bauern hast du schon gefunden: **a2**. Jetzt bring ihn durch. Tipp: **Such zuerst einen Zug, der Schach gibt.** So unterstützt dein Turm die Umwandlung.',
    '**Check first.** A move that forces the king to react buys the pawn the time it needs to queen safely.':
      '**Zuerst Schach.** Ein Zug, auf den der König reagieren muss, verschafft dem Bauern die Zeit, die er für eine sichere Umwandlung braucht.',
    "That doesn't give check. White's king or rook gets time to deal with the a-pawn. **Check first**, so the king has to react.":
      'Das ist kein Schach. Der weiße König oder Turm bekommt Zeit, sich um den a-Bauern zu kümmern. **Zuerst Schach**, damit der König reagieren muss.',
    '**Rook to b1, with check.**': '**Turm nach b1, mit Schach.**',
    'Your rook covers a1 now. **Push the pawn.**': 'Dein Turm deckt jetzt a1. **Zieh den Bauern vor.**',
    'Not that. **Your rook already covers a1.** Push the pawn.':
      'Das nicht. **Dein Turm deckt schon a1.** Zieh den Bauern vor.',
    '**Pawn to a1, make a queen.**': '**Bauer nach a1, mach eine Dame.**',
    'Not that. **His rook just took your queen.**': 'Das nicht. **Sein Turm hat gerade deine Dame geschlagen.**',
    '**Rook takes on a1.**': '**Turm schlägt auf a1.**',
    '**Check.** The king has to move.': '**Schach.** Der König muss ziehen.',
    'He had to take the queen. **Now take back.**': 'Er musste die Dame schlagen. **Jetzt schlag zurück.**',
    "And the rook takes back. **You're up a full rook.**":
      'Und der Turm schlägt zurück. **Du hast einen ganzen Turm mehr.**',
    "That doesn't give check. **Check first.**": 'Das ist kein Schach. **Zuerst Schach.**',
    '**One more push to go.**': '**Noch ein Schritt.**',
    'Push with a decoy': 'Mit einem Köder vorrücken',
    "This one's trickier. **The White knight is guarding the queening square.** Find a bishop move that covers c1 too.":
      'Der ist kniffliger. **Der weiße Springer bewacht das Umwandlungsfeld.** Finde einen Läuferzug, der ebenfalls c1 deckt.',
    '**Put your bishop where it covers c1** and the knight can take it. Force the knight to make a decision.':
      '**Stell deinen Läufer dorthin, wo er c1 deckt** und der Springer ihn schlagen kann. Zwing den Springer zu einer Entscheidung.',
    "The knight's still covering c1. **This lets White keep control of the queening square.**":
      'Der Springer deckt immer noch c1. **So behält Weiß die Kontrolle über das Umwandlungsfeld.**',
    '**Bishop to b2.** It covers c1 and dares the knight to take it.':
      '**Läufer nach b2.** Er deckt c1 und fordert den Springer heraus, ihn zu schlagen.',
    'It took the bait. **Now queen, with check.**': 'Er hat den Köder geschluckt. **Jetzt mach eine Dame, mit Schach.**',
    'Not that. **Nothing guards c1 anymore.**': 'Das nicht. **Nichts bewacht mehr c1.**',
    '**Pawn to c1, make a queen.**': '**Bauer nach c1, mach eine Dame.**',
    'Great idea. **The knight had to choose**: take the bishop, or watch the c-pawn become a queen.':
      'Starke Idee. **Der Springer musste sich entscheiden**: den Läufer schlagen oder zusehen, wie der c-Bauer zur Dame wird.',
    'You won material by **forcing the piece that guarded your pawn to give it up.**':
      'Du hast Material gewonnen, indem du **die Figur, die deinen Bauern bewacht hat, gezwungen hast, loszulassen.**',
    "The knight's still covering c1. **Give it something to take.**":
      'Der Springer deckt immer noch c1. **Gib ihm etwas zum Schlagen.**',
    'You mastered the passed pawn today. Come back tomorrow for the next lesson!':
      'Heute hast du den Freibauern gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 21
  'l2-d19-pawn-islands': {
    'Pawn Islands': 'Bauerninseln',
    'Count files. Not pawns.': 'Zähl Linien. Nicht Bauern.',
    'Pawn islands are counted by **files**, not by touching pawns. **The fewer islands you have, the stronger and easier to defend your structure is.** Keep it in mind every time you push a pawn or make a trade.':
      'Bauerninseln zählt man nach **Linien**, nicht danach, ob sich Bauern berühren. **Je weniger Inseln du hast, desto stärker und leichter zu verteidigen ist deine Struktur.** Denk daran, jedes Mal, wenn du einen Bauern ziehst oder tauschst.',
    'Pawn islands': 'Bauerninseln',
    "A pawn island is a group of your pawns on **consecutive files**, not consecutive squares. No completely empty file between two pawns, same island, no matter what rank they're on. **Fewer islands, stronger structure**: your pawns defend each other and your pieces have fewer weak points to babysit. **More islands, weaker structure**: every island is a separate target, and one-pawn islands are the easiest things to pick off in the endgame.":
      'Eine Bauerninsel ist eine Gruppe deiner Bauern auf **benachbarten Linien**, nicht auf benachbarten Feldern. Liegt keine völlig leere Linie zwischen zwei Bauern, gehören sie zur selben Insel, egal auf welcher Reihe sie stehen. **Weniger Inseln, stärkere Struktur**: Deine Bauern decken sich gegenseitig, und deine Figuren müssen weniger Schwächen hüten. **Mehr Inseln, schwächere Struktur**: Jede Insel ist ein eigenes Ziel, und Inseln aus einem einzigen Bauern sind im Endspiel am leichtesten abzuholen.',
    'Start counting': 'Fang an zu zählen',
    'One island': 'Eine Insel',
    "Look at White's pawns: b2, c2, d2, e2. **Four files in a row, no gap.** That's one pawn island. Doesn't matter that there are four of them. As long as the files are unbroken, **they count as a single group.**":
      'Schau dir die weißen Bauern an: b2, c2, d2, e2. **Vier Linien hintereinander, keine Lücke.** Das ist eine Bauerninsel. Egal, dass es vier sind. Solange die Linien lückenlos sind, **zählen sie als eine einzige Gruppe.**',
    'Two islands': 'Zwei Inseln',
    'Pawns on a2, b2, f2, g2, h2. The a and b pawns are neighbors: one island. Then a gap, **no pawns on c, d or e.** Then f, g, h pick back up as a second group. **Two islands.** Count the gaps in the files, not the pawns.':
      'Bauern auf a2, b2, f2, g2, h2. Der a- und der b-Bauer sind Nachbarn: eine Insel. Dann eine Lücke, **keine Bauern auf c, d oder e.** Dann bilden f, g, h eine zweite Gruppe. **Zwei Inseln.** Zähl die Lücken zwischen den Linien, nicht die Bauern.',
    'Files, not squares': 'Linien, nicht Felder',
    "**This is the part people get wrong.** White has two pawns, b2 and c6, nowhere near each other on the board. Look at the files: **b and c are neighbors.** One pawn way up, one way down, doesn't matter. Islands are about unbroken files, not pawns touching. **Still one island.**":
      '**Hier liegen die meisten falsch.** Weiß hat zwei Bauern, b2 und c6, weit voneinander entfernt auf dem Brett. Schau auf die Linien: **b und c sind Nachbarn.** Ein Bauer weit oben, einer weit unten, egal. Bei Inseln geht es um lückenlose Linien, nicht darum, ob sich Bauern berühren. **Immer noch eine Insel.**',
    'Three islands': 'Drei Inseln',
    'Pawns on a2, c2, d2, f2. **a2 is alone**, no pawn on b, so it is its own island. **c2 and d2 are neighbors**, one island together. **f2 is alone again**, with a gap on e. Three groups, **three islands.**':
      'Bauern auf a2, c2, d2, f2. **a2 steht allein**, kein Bauer auf b, also ist er eine eigene Insel. **c2 und d2 sind Nachbarn**, zusammen eine Insel. **f2 steht wieder allein**, mit einer Lücke auf e. Drei Gruppen, **drei Inseln.**',
    'Four islands': 'Vier Inseln',
    'Every other file has a pawn, and every pawn is cut off by an empty file. a2, c2, e2, g2: **four pawns, four islands.** About as weak as a pawn structure gets. **Four separate targets, none of them able to protect each other.**':
      'Auf jeder zweiten Linie steht ein Bauer, und jeder Bauer ist durch eine leere Linie abgeschnitten. a2, c2, e2, g2: **vier Bauern, vier Inseln.** Schwächer kann eine Bauernstruktur kaum sein. **Vier getrennte Ziele, keines kann ein anderes schützen.**',
    'Count the islands': 'Zähl die Inseln',
    'How many pawn islands does **White** have?': 'Wie viele Bauerninseln hat **Weiß**?',
    'Recount the files with at least one White pawn, and look for the gaps. **There are two separate groups here.**':
      'Zähl nochmal die Linien mit mindestens einem weißen Bauern und such die Lücken. **Hier gibt es zwei getrennte Gruppen.**',
    'Right. **Two.** a2 and b2 are connected, then a gap on c and d, then e2, f2, g2. **Two islands.**':
      'Richtig. **Zwei.** a2 und b2 hängen zusammen, dann eine Lücke auf c und d, dann e2, f2, g2. **Zwei Inseln.**',
    'How many pawn islands does **Black** have?': 'Wie viele Bauerninseln hat **Schwarz**?',
    "Look for **every gap** in Black's files. There are more breaks here than it looks like at first glance.":
      'Such **jede Lücke** in den schwarzen Linien. Es gibt hier mehr Unterbrechungen, als es auf den ersten Blick aussieht.',
    "Exactly. **Four.** a7 alone, c7 alone, e7 and f7 together, h7 alone. **Black's structure is a lot more scattered than White's.**":
      'Genau. **Vier.** a7 allein, c7 allein, e7 und f7 zusammen, h7 allein. **Die schwarze Struktur ist viel zerstreuter als die weiße.**',
    'Every White pawn here is separated from the others by an empty file. **Check each one on its own.**':
      'Jeder weiße Bauer ist hier durch eine leere Linie von den anderen getrennt. **Prüf jeden einzeln.**',
    'Correct. **Three.** a2, c2 and e2 are all cut off from each other. **Three separate islands.**':
      'Richtig. **Drei.** a2, c2 und e2 sind alle voneinander abgeschnitten. **Drei getrennte Inseln.**',
    "Black's pawns bunch up more than White's. **Find the one gap.**":
      'Die schwarzen Bauern stehen enger zusammen als die weißen. **Finde die eine Lücke.**',
    'Right. **Two.** b7, c7, d7 are one block, f7 and g7 a second, **split by the gap on e.**':
      'Richtig. **Zwei.** b7, c7, d7 sind ein Block, f7 und g7 ein zweiter, **getrennt durch die Lücke auf e.**',
    'Files, not ranks': 'Linien, nicht Reihen',
    "Don't be fooled by the pawn on c4 sitting one rank ahead. **Check the files, not the ranks.**":
      'Lass dich nicht vom Bauern auf c4 täuschen, der eine Reihe weiter vorn steht. **Prüf die Linien, nicht die Reihen.**',
    "Exactly. **One.** b3, c4 and d3 cover three unbroken files. **c4 being a rank further up doesn't split the island.**":
      'Genau. **Eine.** b3, c4 und d3 besetzen drei lückenlose Linien. **Dass c4 eine Reihe weiter vorn steht, teilt die Insel nicht.**',
    "Two of Black's pawns share a file. **That doesn't make an extra island**, it just means the file is doubled. Count files, not pawns.":
      'Zwei schwarze Bauern stehen auf derselben Linie. **Das ergibt keine zusätzliche Insel**, es heißt nur, dass es ein Doppelbauer ist. Zähl Linien, nicht Bauern.',
    'Right. **Two.** The b-file, with two pawns on it, is one island. g7 and h7 are the second, **with a gap in between.**':
      'Richtig. **Zwei.** Die b-Linie mit ihren zwei Bauern ist eine Insel. g7 und h7 sind die zweite, **mit einer Lücke dazwischen.**',
    'White has two solid blocks with **one big gap in the middle.** How many blocks do you count?':
      'Weiß hat zwei feste Blöcke mit **einer großen Lücke in der Mitte.** Wie viele Blöcke zählst du?',
    'Correct. **Two.** a2, b2, c2 is one island, f2, g2, h2 the other, **split by the empty d and e files.**':
      'Richtig. **Zwei.** a2, b2, c2 sind eine Insel, f2, g2, h2 die andere, **getrennt durch die leere d- und e-Linie.**',
    "Find **every empty file** between Black's pawns. There's more than one gap.":
      'Finde **jede leere Linie** zwischen den schwarzen Bauern. Es gibt mehr als eine Lücke.',
    'Right. **Three.** a7 and b7 together, d7 and e7 together, h7 on its own. **Three islands.**':
      'Richtig. **Drei.** a7 und b7 zusammen, d7 und e7 zusammen, h7 allein. **Drei Inseln.**',
    'Worst case, both sides': 'Der schlimmste Fall, auf beiden Seiten',
    'Check every single White pawn. **Is there a neighbor on the very next file** for any of them?':
      'Prüf jeden einzelnen weißen Bauern. **Hat einer von ihnen einen Nachbarn auf der direkt angrenzenden Linie**?',
    'Right. **Four.** Every White pawn is cut off from every other one. **Worst-case structure: four one-pawn islands.**':
      'Richtig. **Vier.** Jeder weiße Bauer ist von allen anderen abgeschnitten. **Die schlechteste Struktur: vier Inseln aus je einem Bauern.**',
    "Same idea for Black. **Check each pawn's neighboring files.**":
      'Gleiche Idee für Schwarz. **Prüf die Nachbarlinien jedes Bauern.**',
    "Exactly. **Four.** Black's pawns are just as scattered. **Whoever has to defend all four of these in an endgame is in serious trouble.**":
      'Genau. **Vier.** Die schwarzen Bauern sind genauso zerstreut. **Wer alle vier im Endspiel verteidigen muss, steckt in ernsten Schwierigkeiten.**',
    'The hardest one': 'Die schwierigste',
    "Look at e2 and f4. **They're not directly connected, the fact that they can connect makes them one island.** Count the files, not the gaps between pawns.":
      'Schau dir e2 und f4 an. **Sie hängen nicht direkt zusammen, aber weil sie sich verbinden können, sind sie eine Insel.** Zähl die Linien, nicht den Abstand zwischen den Bauern.',
    "Right. **Two.** a2, b3, c4 on a, b, c, and e2, f4, g5 on e, f, g. e2 doesn't touch f4. **Unbroken files mean they can connect, and that makes them one island.** The empty d-file splits the two.":
      'Richtig. **Zwei.** a2, b3, c4 auf a, b, c, und e2, f4, g5 auf e, f, g. e2 berührt f4 nicht. **Lückenlose Linien heißen, dass sie sich verbinden können, und das macht sie zu einer Insel.** Die leere d-Linie trennt die beiden.',
    "Same trick for Black. Look at c7, far from b5. **They're not directly connected, the fact that they can connect makes them one island.** Check the files.":
      'Gleicher Trick für Schwarz. Schau dir c7 an, weit weg von b5. **Sie hängen nicht direkt zusammen, aber weil sie sich verbinden können, sind sie eine Insel.** Prüf die Linien.',
    'Exactly. **Two.** a6, b5, c7 on a, b, c, and f7, g6, h7 on f, g, h. c7 is nowhere near b5. **Scattered across the ranks, still two islands.** The empty d and e files split them.':
      'Genau. **Zwei.** a6, b5, c7 auf a, b, c, und f7, g6, h7 auf f, g, h. c7 ist weit weg von b5. **Über die Reihen verstreut, trotzdem zwei Inseln.** Die leere d- und e-Linie trennen sie.',
    'You mastered the pawn islands today. Come back tomorrow for the next lesson!':
      'Heute hast du die Bauerninseln gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 22 - partija protiv Lea
  'l2-pawny-6-game': {
    'Game vs Leo': 'Partie gegen Leo',
    'Game over vs. Leo ({rating})': 'Partie gegen Leo beendet ({rating})',
    'Rated 1100–1300': 'Elo 1100–1300',
    'Meet Leo': 'Das ist Leo',
    "**One more game before your two graduation tests.** Leo is the strongest yet: today's rating **{rating}**. Full game, no hints.":
      '**Noch eine Partie vor deinen zwei Abschlussprüfungen.** Leo ist der bisher stärkste Gegner: heutiges Elo **{rating}**. Ganze Partie, keine Tipps.',
    Ready: 'Los geht’s!',
    'Endgame grinder': 'Endspielspezialist',
    "Make your first move **whenever you're ready**.": 'Mach deinen ersten Zug, **wann immer du willst**.',
    'Last game before Graduation, done. **No puzzles, no hints, just you.** Next up: the tests.':
      'Letzte Partie vor der Abschlussprüfung, erledigt. **Keine Aufgaben, keine Tipps, nur du.** Als Nächstes: die Prüfungen.',
    "Last stop before graduation. I don't hand out passes.":
      'Letzte Station vor der Abschlussprüfung. Bei mir gibt es nichts geschenkt.',
    "I've seen this opening a thousand times.": 'Diese Eröffnung habe ich schon tausendmal gesehen.',
    'Every piece of mine has a job. Does yours?': 'Jede meiner Figuren hat eine Aufgabe. Deine auch?',
    'Nice idea. Wrong move order.': 'Gute Idee. Falsche Zugreihenfolge.',
    'Pressure is a privilege. Enjoy it.': 'Druck ist ein Privileg. Genieß ihn.',
    'Show me what you learned. All of it.': 'Zeig mir, was du gelernt hast. Alles.',
    "I respect that move. I'll punish the next one.": 'Respekt für diesen Zug. Den nächsten bestrafe ich.',
    'One slow move and the endgame is mine.': 'Ein langsamer Zug, und das Endspiel gehört mir.',
    "You've gotten sharper. So have I.": 'Du bist schärfer geworden. Ich auch.',
    "Good game so far. Don't relax.": 'Gute Partie bisher. Lass nicht nach.',
    'You mastered the leo today. Come back tomorrow for the next lesson!':
      'Heute hast du gegen Leo gespielt. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 23
  'l2-d23-discovered-check': {
    'Discovered Check + Double Check': 'Abzugsschach + Doppelschach',
    'No blocks. No captures. The king moves.': 'Kein Dazwischenziehen. Kein Schlagen. Der König zieht.',
    'A discovered check lets **one piece move freely while another gives the check**. A double check does both on the same move, and **the only way out is a king move**. Every time.':
      'Beim Abzugsschach **zieht eine Figur frei, während eine andere Schach gibt**. Ein Doppelschach macht beides mit demselben Zug, und **der einzige Ausweg ist ein Königszug**. Jedes Mal.',
    'Discovered Check': 'Abzugsschach',
    'Discovered check': 'Abzugsschach',
    "One piece moves, and **the piece behind it gives check**. That's a discovered check. If the moving piece checks too, it's a **double check**. **Then the king has to move.**":
      'Eine Figur zieht, und **die Figur dahinter gibt Schach**. Das ist ein Abzugsschach. Gibt die ziehende Figur auch Schach, ist es ein **Doppelschach**. **Dann muss der König ziehen.**',
    "One piece moves, and **the piece behind it gives check**: a discovered check. If the moving piece checks too, it's a **double check**. No block, no capture: **the king has to move.**":
      'Eine Figur zieht, und **die Figur dahinter gibt Schach**: ein Abzugsschach. Gibt die ziehende Figur auch Schach, ist es ein **Doppelschach**. Kein Dazwischenziehen, kein Schlagen: **Der König muss ziehen.**',
    Start: 'Start',
    'Your **knight blocks your own rook** on the e-file. Behind it: **his king**. Move the knight, and **grab something on the way**.':
      'Dein **Springer blockiert deinen eigenen Turm** auf der e-Linie. Dahinter: **sein König**. Zieh den Springer weg und **schnapp dir dabei etwas**.',
    ROOK: 'TURM',
    BLOCKER: 'BLOCKADE',
    KING: 'KÖNIG',
    PRIZE: 'BEUTE',
    CHECK: 'SCHACH',
    WON: 'GEWONNEN',
    'Your knight on e5 is **standing between your rook and his king**. What happens to the e-file if it moves?':
      'Dein Springer auf e5 **steht zwischen deinem Turm und seinem König**. Was passiert mit der e-Linie, wenn er zieht?',
    "Not that. **Look at your knight on e5.** It's standing between your rook and his king.":
      'Das nicht. **Schau auf deinen Springer auf e5.** Er steht zwischen deinem Turm und seinem König.',
    '**Knight takes on c6.** That opens the e-file.': '**Springer schlägt auf c6.** Das öffnet die e-Linie.',
    "**Nxc6+.** The knight grabs the bishop, and leaving e5 opens the e-file. **Your rook was aimed at his king the whole time.** That's a discovered check, and you're a whole piece up.":
      '**Nxc6+.** Der Springer schnappt sich den Läufer, und weil er e5 verlässt, öffnet sich die e-Linie. **Dein Turm hat die ganze Zeit auf seinen König gezielt.** Das ist ein Abzugsschach, und du hast eine ganze Figur mehr.',
    'Discovered check, winning a piece': 'Abzugsschach mit Figurengewinn',
    "**Find White's best move.** Find a discovered check.":
      '**Finde den besten Zug für Weiß.** Finde ein Abzugsschach.',
    'Your bishop on a2 has been **aimed at his king the whole time**. What is in its way?':
      'Dein Läufer auf a2 **zielt die ganze Zeit auf seinen König**. Was steht ihm im Weg?',
    'Not that. **Look at the a2 to g8 diagonal.** Your own knight is blocking it.':
      'Das nicht. **Schau dir die Diagonale a2–g8 an.** Dein eigener Springer blockiert sie.',
    '**Knight takes on b6.**': '**Springer schlägt auf b6.**',
    "**Nxb6+.** The knight wins his knight, and your bishop checks down the a2 to g8 diagonal. One move, two jobs. Notice one thing: **this check can be blocked.** Bd5 gets in the way, and then Bxd5+ takes that bishop too. **The next three can't be blocked at all.**":
      '**Nxb6+.** Der Springer gewinnt seinen Springer, und dein Läufer gibt Schach auf der Diagonale a2–g8. Ein Zug, zwei Aufgaben. Beachte eins: **Dieses Schach kann man blocken.** Bd5 stellt sich dazwischen, und dann schlägt Bxd5+ auch diesen Läufer. **Die nächsten drei kann man überhaupt nicht blocken.**',
    'Double check': 'Doppelschach',
    "**Find White's best move.**": '**Finde den besten Zug für Weiß.**',
    'Your knight on e4 is **blocking your own rook**. It can also jump to a square that checks the king by itself. **Find the square that does both.**':
      'Dein Springer auf e4 **blockiert deinen eigenen Turm**. Er kann auch auf ein Feld springen, von dem er selbst Schach gibt. **Finde das Feld, das beides schafft.**',
    'Not that. **Your knight on e4 is blocking your rook.** Where can it go and check him too?':
      'Das nicht. **Dein Springer auf e4 blockiert deinen Turm.** Wohin kann er ziehen und dabei auch Schach geben?',
    '**Knight takes on f6.**': '**Springer schlägt auf f6.**',
    '**Nxf6+.** The knight takes the bishop and checks from f6. Leaving e4 also opens your rook on the e-file. **Two checkers at once: double check.** No block, no capture. His king just has to run.':
      '**Nxf6+.** Der Springer schlägt den Läufer und gibt von f6 aus Schach. Weil er e4 verlässt, wird auch dein Turm auf der e-Linie frei. **Zwei Figuren geben gleichzeitig Schach: Doppelschach.** Kein Dazwischenziehen, kein Schlagen. Sein König muss einfach fliehen.',
    'Double check, then the queen': 'Doppelschach, dann die Dame',
    'Same idea. Your knight on g4 **blocks your rook on the g-file**. Find the square where it checks the king too.':
      'Gleiche Idee. Dein Springer auf g4 **blockiert deinen Turm auf der g-Linie**. Finde das Feld, von dem er auch dem König Schach gibt.',
    'Not that. **Your knight is blocking the g-file.** Which jump checks him too?':
      'Das nicht. **Dein Springer blockiert die g-Linie.** Welcher Sprung gibt auch Schach?',
    '**Knight to f6.**': '**Springer nach f6.**',
    'Kf8. **Kh8 was worse: Rg8 is mate there.** Now look at where your knight landed.':
      'Kf8. **Kh8 war schlimmer: Dort ist Rg8 matt.** Schau jetzt, wo dein Springer gelandet ist.',
    'Your knight on f6 is **hitting something nothing defends**.':
      'Dein Springer auf f6 **greift etwas an, das nichts deckt**.',
    'Not that. **What is your knight on f6 attacking?**': 'Das nicht. **Was greift dein Springer auf f6 an?**',
    '**Knight takes the queen.**': '**Springer schlägt die Dame.**',
    '**Nf6+.** Double check again: the knight hits g8, the rook hits down the g-file. **Only two squares left for his king.**':
      '**Nf6+.** Wieder Doppelschach: Der Springer trifft g8, der Turm die g-Linie hinunter. **Seinem König bleiben nur zwei Felder.**',
    '**A whole queen.** The double check forced the king to move, and the same knight was already sitting on his queen.':
      '**Eine ganze Dame.** Das Doppelschach hat den König zum Ziehen gezwungen, und derselbe Springer griff schon seine Dame an.',
    'Hardest: one legal reply': 'Am schwersten: eine einzige legale Antwort',
    "You're Black. **Find your best move.**": 'Du spielst Schwarz. **Finde deinen besten Zug.**',
    'Your bishop on a5 is **standing between your queen and his king** on the a-file. Where can it jump and check him too?':
      'Dein Läufer auf a5 **steht zwischen deiner Dame und seinem König** auf der a-Linie. Wohin kann er ziehen und dabei auch Schach geben?',
    'Not that. **Your bishop is blocking your queen on the a-file.** Find the diagonal check.':
      'Das nicht. **Dein Läufer blockiert deine Dame auf der a-Linie.** Finde das Schach auf der Diagonale.',
    '**Bishop to c3.**': '**Läufer nach c3.**',
    'Kb1, forced. **Now finish it.**': 'Kb1, erzwungen. **Jetzt mach es fertig.**',
    'Your bishop on c3 **already covers a1**.': 'Dein Läufer auf c3 **deckt schon a1**.',
    'Not that. **Your queen still owns the a-file.**': 'Das nicht. **Deine Dame beherrscht immer noch die a-Linie.**',
    '**Queen to a1.**': '**Dame nach a1.**',
    '**Bc3+.** The bishop checks on the long diagonal, and leaving a5 opens the a-file for your queen. Double check. **He has exactly one legal move.**':
      '**Bc3+.** Der Läufer gibt Schach auf der langen Diagonale, und weil er a5 verlässt, wird die a-Linie für deine Dame frei. Doppelschach. **Er hat genau einen legalen Zug.**',
    '**Qa1#.** The double check left him one square, and your bishop was already guarding the mating square.':
      '**Qa1#.** Das Doppelschach hat ihm ein Feld gelassen, und dein Läufer hat das Mattfeld schon gedeckt.',
    'Now deliver mate': 'Jetzt setz matt',
    'Same weapon, bigger prize. **Use a discovered or double check to mate the king.** Two moves each.':
      'Gleiche Waffe, größere Beute. **Setz den König mit Abzugs- oder Doppelschach matt.** Jeweils zwei Züge.',
    "Let's go!": 'Los geht’s!',
    "**Mate in two.** Your knight is **blocking your queen's diagonal** to his king.":
      '**Matt in zwei Zügen.** Dein Springer **blockiert die Diagonale deiner Dame** zu seinem König.',
    '**Double check.** The knight and the queen both hit the king. **He has to move.**':
      '**Doppelschach.** Springer und Dame treffen beide den König. **Er muss ziehen.**',
    'Put your queen **right next to his king**. Your knight protects that square.':
      'Stell deine Dame **direkt neben seinen König**. Dein Springer deckt dieses Feld.',
    '**Qg7#.** The double check forced the king to move, and the queen walked in. **The knight guards her.**':
      '**Qg7#.** Das Doppelschach hat den König zum Ziehen gezwungen, und die Dame ist eingedrungen. **Der Springer deckt sie.**',
    'Hold on. Move the knight **with check**, and open the **e5 to g7 diagonal** at the same time.':
      'Moment. Zieh den Springer **mit Schach** weg und öffne gleichzeitig die **Diagonale e5–g7**.',
    'Mate with the rook behind': 'Matt mit dem Turm dahinter',
    '**Mate in two.** Your bishop is **blocking your rook** on the h-file.':
      '**Matt in zwei Zügen.** Dein Läufer **blockiert deinen Turm** auf der h-Linie.',
    '**Double check.** Bishop on the diagonal, rook on the h-file. **Only g8 is left.**':
      '**Doppelschach.** Läufer auf der Diagonale, Turm auf der h-Linie. **Nur g8 bleibt übrig.**',
    'Move the bishop again **with check**. Your rook still keeps the h-file shut.':
      'Zieh den Läufer nochmal **mit Schach**. Dein Turm hält die h-Linie weiter geschlossen.',
    '**Be6#.** The bishop checks, the rook keeps the h-file closed. **Nowhere to go.**':
      '**Be6#.** Der Läufer gibt Schach, der Turm hält die h-Linie zu. **Kein Ausweg.**',
    'Hold on. Move the bishop **with check**. The rook behind it checks too.':
      'Moment. Zieh den Läufer **mit Schach**. Der Turm dahinter gibt auch Schach.',
    'You mastered the discovered check today. Come back tomorrow for the next lesson!':
      'Heute hast du das Abzugsschach gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 24
  'l2-d24-mate-in-two': {
    'Mate in Two': 'Matt in zwei Zügen',
    'Same patterns. One move further.': 'Gleiche Muster. Einen Zug weiter.',
    'Back rank, a piece cutting off a square, a protected queen next to the king. **The patterns never changed.** You just had to **check every reply** before you played.':
      'Grundreihe, eine Figur, die ein Feld abschneidet, eine gedeckte Dame neben dem König. **Die Muster haben sich nie geändert.** Du musstest nur **jede Antwort prüfen**, bevor du gezogen hast.',
    'Mate in two': 'Matt in zwei Zügen',
    'Mate in one is spotting a pattern. Mate in two is **calculation**: your move, every reply he has, then your mate. **Check every reply, not just the one you expect.**':
      'Matt in einem Zug heißt, ein Muster zu erkennen. Matt in zwei Zügen ist **Berechnung**: dein Zug, jede seiner Antworten, dann dein Matt. **Prüf jede Antwort, nicht nur die, die du erwartest.**',
    'Start calculating': 'Fang an zu rechnen',
    '**Find mate in two.**': '**Finde das Matt in zwei Zügen.**',
    'Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?':
      'Dein Springer auf g5 **zielt schon auf h7**. Was, wenn deine Dame diesen Bauern auch schlägt?',
    'Not that. Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?':
      'Das nicht. Dein Springer auf g5 **zielt schon auf h7**. Was, wenn deine Dame diesen Bauern auch schlägt?',
    '**Queen takes on h7.**': '**Dame schlägt auf h7.**',
    'His own rook and pawns **box the king in on f8**. Where does your queen mate?':
      'Sein eigener Turm und seine Bauern **sperren den König auf f8 ein**. Wo setzt deine Dame matt?',
    'Not that. The king ran to f8, and **his own pieces box him in**. Where does your queen mate?':
      'Das nicht. Der König ist nach f8 geflohen, und **seine eigenen Figuren sperren ihn ein**. Wo setzt deine Dame matt?',
    '**Queen to h8.**': '**Dame nach h8.**',
    '**Qxh7+.** The knight protects her. **Only one square for the king.**':
      '**Qxh7+.** Der Springer deckt sie. **Nur ein Feld für den König.**',
    "**Qh8#.** That's your **Back Rank Mate**, just two moves deeper this time.":
      '**Qh8#.** Das ist dein **Grundreihenmatt**, diesmal nur zwei Züge tiefer.',
    'Name the pattern': 'Nenne das Muster',
    "You've seen this one before. **What's it called?**": 'Das hast du schon gesehen. **Wie heißt es?**',
    'Back Rank Mate': 'Grundreihenmatt',
    'Smothered Mate': 'Ersticktes Matt',
    'No. Smothered Mate is a **knight** mating a king buried in his own pieces. Here the **queen** checks along the back rank.':
      'Nein. Beim erstickten Matt setzt ein **Springer** einen König matt, der unter seinen eigenen Figuren begraben ist. Hier gibt die **Dame** Schach entlang der Grundreihe.',
    '**Back Rank Mate.** King stuck on the last rank, his own pieces block the way out, and **the queen checks along that rank**.':
      '**Grundreihenmatt.** Der König steckt auf der letzten Reihe fest, seine eigenen Figuren versperren den Ausgang, und **die Dame gibt Schach entlang dieser Reihe**.',
    '**Qe8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**':
      '**Qe8#.** Grundreihe, und dein Läufer deckt weiter g8. **Qg8# geht auch.**',
    '**Qf8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**':
      '**Qf8#.** Grundreihe, und dein Läufer deckt weiter g8. **Qg8# geht auch.**',
    'Queen and bishop': 'Dame und Läufer',
    'Your bishop on c4 is **already aimed at g8**. What is in the way on f7?':
      'Dein Läufer auf c4 **zielt schon auf g8**. Was steht auf f7 im Weg?',
    'Not that. Your bishop on c4 is **already aimed at g8**. What is in the way on f7?':
      'Das nicht. Dein Läufer auf c4 **zielt schon auf g8**. Was steht auf f7 im Weg?',
    '**Queen takes on f7.**': '**Dame schlägt auf f7.**',
    'His own pawns box him in. **Where does your queen land, protected by the bishop?**':
      'Seine eigenen Bauern sperren ihn ein. **Wo landet deine Dame, gedeckt vom Läufer?**',
    'Not that. His own pawns box him in. **Where does your queen land, protected by the bishop?**':
      'Das nicht. Seine eigenen Bauern sperren ihn ein. **Wo landet deine Dame, gedeckt vom Läufer?**',
    '**Queen to g8.**': '**Dame nach g8.**',
    '**Qxf7+.** Clears the diagonal and checks at the same time. **One legal reply.**':
      '**Qxf7+.** Macht die Diagonale frei und gibt gleichzeitig Schach. **Eine legale Antwort.**',
    "**Qg8#.** The bishop on c4 guards your queen, so **the king can't take her**.":
      '**Qg8#.** Der Läufer auf c4 deckt deine Dame, also **kann der König sie nicht schlagen**.',
    'Knight check, queen on the edge': 'Springerschach, Dame am Rand',
    'Your knight can **check him and take away his escape squares** in one jump. Which square does that?':
      'Dein Springer kann **ihm Schach geben und seine Fluchtfelder nehmen**, mit einem einzigen Sprung. Welches Feld schafft das?',
    'Not that. Your knight can **check him and take away his escape squares** in one jump.':
      'Das nicht. Dein Springer kann **ihm Schach geben und seine Fluchtfelder nehmen**, mit einem einzigen Sprung.',
    '**Knight to e7.**': '**Springer nach e7.**',
    'Kh7. **Kh8 loses the same way.**': 'Kh7. **Kh8 verliert genauso.**',
    'His own pawns trap him on the edge. **The h-file is wide open.**':
      'Seine eigenen Bauern halten ihn am Rand gefangen. **Die h-Linie ist weit offen.**',
    'Not that. His own pawns trap him on the edge. **The h-file is wide open.**':
      'Das nicht. Seine eigenen Bauern halten ihn am Rand gefangen. **Die h-Linie ist weit offen.**',
    '**Queen to h1.**': '**Dame nach h1.**',
    '**Ne7+.** He gets pushed to the edge. **Two squares, both losing.**':
      '**Ne7+.** Er wird an den Rand gedrängt. **Zwei Felder, beide verlieren.**',
    '**Qh1#.** Your knight holds g6 and g8, his own pawn blocks g7, and **the h-file is completely open**.':
      '**Qh1#.** Dein Springer hält g6 und g8, sein eigener Bauer blockiert g7, und **die h-Linie ist komplett offen**.',
    "Anastasia's Mate": 'Anastasias Matt',
    'No. In a Smothered Mate the **knight gives the check**. Here the knight only shuts the doors, and **the queen mates on the file**.':
      'Nein. Beim erstickten Matt **gibt der Springer das Schach**. Hier schließt der Springer nur die Türen, und **die Dame setzt auf der Linie matt**.',
    "**Anastasia's Mate.** The knight shuts the escape squares, his own pawn blocks the rest, and **the queen mates down the h-file**.":
      '**Anastasias Matt.** Der Springer schließt die Fluchtfelder, sein eigener Bauer blockiert den Rest, und **die Dame setzt auf der h-Linie matt**.',
    'The quiet check': 'Das unauffällige Schach',
    'This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**':
      'Dieser Zug schlägt nichts. Er gibt Schach und **nimmt ihm sein Fluchtfeld**. **Schau auf deinen Läufer.**',
    'Not that. This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**':
      'Das nicht. Dieser Zug schlägt nichts. Er gibt Schach und **nimmt ihm sein Fluchtfeld**. **Schau auf deinen Läufer.**',
    '**Bishop to f6.**': '**Läufer nach f6.**',
    'He went to g8. **Your rook on h2 owns the whole h-file.**':
      'Er ist nach g8 gegangen. **Dein Turm auf h2 beherrscht die ganze h-Linie.**',
    'Not that. **Your rook on h2 owns the whole h-file.**':
      'Das nicht. **Dein Turm auf h2 beherrscht die ganze h-Linie.**',
    '**Rook to h8.**': '**Turm nach h8.**',
    '**Bf6+.** Quiet-looking check. Your rook on f4 protects the bishop, and **from f6 it keeps watching g7**. One square left for the king.':
      '**Bf6+.** Ein unauffällig wirkendes Schach. Dein Turm auf f4 deckt den Läufer, und **von f6 aus bewacht er weiter g7**. Dem König bleibt ein Feld.',
    '**Rh8#.** The bishop holds g7, the rook mates on the file.':
      '**Rh8#.** Der Läufer hält g7, der Turm setzt auf der Linie matt.',
    'Hardest: give up the queen': 'Am schwersten: Gib die Dame her',
    "You're Black. **Find mate in two.**": 'Du spielst Schwarz. **Finde das Matt in zwei Zügen.**',
    "Hardest one. **It starts with giving up your queen.** Find the check he's forced to take.":
      'Die schwierigste. **Es beginnt damit, dass du deine Dame hergibst.** Finde das Schach, bei dem er schlagen muss.',
    "Not that. **It starts with giving up your queen.** Find the check he's forced to take.":
      'Das nicht. **Es beginnt damit, dass du deine Dame hergibst.** Finde das Schach, bei dem er schlagen muss.',
    '**Queen to b2.**': '**Dame nach b2.**',
    'His queen took yours. **Look what still hits b2.**':
      'Seine Dame hat deine geschlagen. **Schau, was noch b2 angreift.**',
    'Not that. **Look what still hits b2.**': 'Das nicht. **Schau, was noch b2 angreift.**',
    '**Pawn takes on b2.**': '**Bauer schlägt auf b2.**',
    "**Qb2+.** His king can't take, your c3 pawn guards b2. **He has to take with the queen.**":
      '**Qb2+.** Sein König kann nicht schlagen, dein Bauer auf c3 deckt b2. **Er muss mit der Dame schlagen.**',
    '**cxb2#.** A pawn mates. Your knight covers b1, his own pawn blocks a2, and **your bishop on g7 guards the pawn**.':
      '**cxb2#.** Ein Bauer setzt matt. Dein Springer deckt b1, sein eigener Bauer blockiert a2, und **dein Läufer auf g7 deckt den Bauern**.',
    'You mastered the mate in two today. Come back tomorrow for the next lesson!':
      'Heute hast du das Matt in zwei Zügen gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 25
  'l2-d25-pawn-races': {
    'Pawn Races': 'Bauernrennen',
    'Count it. Then look again.': 'Zähl nach. Dann schau nochmal hin.',
    "A race is calculation, not instinct. **Count the moves, see who queens first**, then check the position with both queens on the board. And sometimes the fastest way to win is to **give up a pawn on purpose. That's a breakthrough.**":
      'Ein Rennen ist Berechnung, kein Bauchgefühl. **Zähl die Züge, schau, wer zuerst eine Dame macht**, dann prüf die Stellung mit beiden Damen auf dem Brett. Und manchmal ist der schnellste Weg zum Sieg, **absichtlich einen Bauern herzugeben. Das ist ein Durchbruch.**',
    'Pawn races': 'Bauernrennen',
    'Both sides push, and the kings are too far away to help. **Count the moves each pawn needs.** The side to move often wins. Then check one more thing: **what happens once both queens are on the board.**':
      'Beide Seiten ziehen ihre Bauern vor, und die Könige sind zu weit weg, um zu helfen. **Zähl die Züge, die jeder Bauer braucht.** Wer am Zug ist, gewinnt oft. Dann prüf noch eins: **was passiert, sobald beide Damen auf dem Brett stehen.**',
    'Start racing': 'Rennen starten',
    'Predict the race': 'Sag das Rennen voraus',
    'Both sides just push. White to move. **Who wins?**': 'Beide Seiten ziehen nur die Bauern. Weiß am Zug. **Wer gewinnt?**',
    White: 'Weiß',
    Black: 'Schwarz',
    Draw: 'Remis',
    'Count it out. White needs **5 moves** with the double step, and so does Black. **Who moves first?**':
      'Zähl es durch. Weiß braucht mit dem Doppelschritt **5 Züge**, Schwarz auch. **Wer zieht zuerst?**',
    '**White.** Same number of moves, and White moves first, so **White queens one tempo sooner**.':
      '**Weiß.** Gleich viele Züge, und Weiß zieht zuerst, also **macht Weiß ein Tempo früher eine Dame**.',
    'Legal, and maybe not even bad. **Always take the strongest piece: the Queen.**':
      'Legal und vielleicht nicht mal schlecht. **Nimm immer die stärkste Figur: die Dame.**',
    'Simple count': 'Einfaches Zählen',
    '**Now play it out.**': '**Jetzt spiel es durch.**',
    'Use the **double step**. Every tempo counts.': 'Nutze den **Doppelschritt**. Jedes Tempo zählt.',
    'Not that. **Push the a-pawn two squares.** Every tempo counts.':
      'Das nicht. **Zieh den a-Bauern zwei Felder vor.** Jedes Tempo zählt.',
    'Not that. **Keep pushing the a-pawn.**': 'Das nicht. **Zieh den a-Bauern weiter vor.**',
    '**Push the a-pawn.**': '**Zieh den a-Bauern vor.**',
    '**a8=Q+.** You queen first, with check. He has to deal with the check, and **your queen already covers h1**.':
      '**a8=Q+.** Du machst zuerst eine Dame, mit Schach. Er muss sich um das Schach kümmern, und **deine Dame deckt schon h1**.',
    "You're Black, and it's your move. Count the moves. **Who wins?**":
      'Du spielst Schwarz und bist am Zug. Zähl die Züge. **Wer gewinnt?**',
    'Black needs **4 moves**, White needs **4 too**. Black moves first and queens one move sooner. **Does that actually win?**':
      'Schwarz braucht **4 Züge**, Weiß **auch 4**. Schwarz zieht zuerst und macht einen Zug früher eine Dame. **Gewinnt das wirklich?**',
    '**Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything. **Counting tells you who queens first. Not who wins.**':
      '**Remis.** Schwarz macht zuerst eine Dame, und Weiß **gleich danach**. Mit beiden Damen auf dem Brett kann niemand etwas erzwingen. **Zählen sagt dir, wer zuerst eine Dame macht. Nicht, wer gewinnt.**',
    'The trap': 'Die Falle',
    "You're Black. **Now play it out.**": 'Du spielst Schwarz. **Jetzt spiel es durch.**',
    'Push the g-pawn. **Every tempo counts.**': 'Zieh den g-Bauern vor. **Jedes Tempo zählt.**',
    'Not that. **Push the g-pawn.**': 'Das nicht. **Zieh den g-Bauern vor.**',
    'Not that. **Keep pushing the g-pawn.**': 'Das nicht. **Zieh den g-Bauern weiter vor.**',
    '**Push the g-pawn.**': '**Zieh den g-Bauern vor.**',
    "Both queens are on. **Equal material, nothing to force.** That's the trap: you queened first and still only got a draw.":
      'Beide Damen stehen. **Gleiches Material, nichts zu erzwingen.** Das ist die Falle: Du hast zuerst eine Dame gemacht und trotzdem nur ein Remis bekommen.',
    'This one starts with a trade. White to move. **Who wins?**':
      'Dieses beginnt mit einem Tausch. Weiß am Zug. **Wer gewinnt?**',
    "White trades on a5 first. Then **White's a-pawn races Black's g-pawn**. Count from there, and don't stop at who queens first.":
      'Weiß tauscht zuerst auf a5. Dann **liefert sich der weiße a-Bauer ein Rennen mit dem schwarzen g-Bauern**. Zähl von dort, und hör nicht bei der Frage auf, wer zuerst eine Dame macht.',
    "**Draw again.** After the trade, both sides queen almost together. **Same trap as before:** finishing the count isn't the same as knowing who wins.":
      '**Wieder Remis.** Nach dem Tausch machen beide Seiten fast gleichzeitig eine Dame. **Gleiche Falle wie vorher:** Zu Ende zählen heißt noch nicht zu wissen, wer gewinnt.',
    'Trade first, then race': 'Erst tauschen, dann rennen',
    'Start with the **trade on a5**.': 'Fang mit dem **Tausch auf a5** an.',
    'Not that. **Start with the trade: a5.**': 'Das nicht. **Fang mit dem Tausch an: a5.**',
    '**Take back on a5.**': '**Schlag auf a5 zurück.**',
    'Not that. **Take back on a5.**': 'Das nicht. **Schlag auf a5 zurück.**',
    '**b-pawn takes on a5.**': '**b-Bauer schlägt auf a5.**',
    "That draws too. **This one's about the race.** Push the a-pawn.":
      'Das ist auch Remis. **Hier geht es ums Rennen.** Zieh den a-Bauern vor.',
    'That draws too. **Queen first.**': 'Das ist auch Remis. **Zuerst die Dame.**',
    'Both queens are on, and his came **with check**. Still nothing to force. **Dead equal.**':
      'Beide Damen stehen, und seine kam **mit Schach**. Trotzdem nichts zu erzwingen. **Völlig ausgeglichen.**',
    'White is about to **give up a pawn on purpose**. White to move. **Who wins?**':
      'Weiß wird gleich **absichtlich einen Bauern hergeben**. Weiß am Zug. **Wer gewinnt?**',
    "White has **only one pawn move** here. It looks like it just loses a pawn. **It doesn't.**":
      'Weiß hat hier **nur einen Bauernzug**. Es sieht aus, als verliere er einfach einen Bauern. **Tut er nicht.**',
    "**White wins.** That's a **pawn breakthrough**: c5 gives up a pawn to open the road for **b6**. Nothing stops the b-pawn after that.":
      '**Weiß gewinnt.** Das ist ein **Bauerndurchbruch**: c5 gibt einen Bauern her, um den Weg für **b6** zu öffnen. Danach hält nichts mehr den b-Bauern auf.',
    Breakthrough: 'Durchbruch',
    'Your only pawn move is the one. **Give it up.**': 'Dein einziger Bauernzug ist der richtige. **Gib ihn her.**',
    'Not that. **Sacrifice a pawn to open the way.**': 'Das nicht. **Opfere einen Bauern, um den Weg zu öffnen.**',
    'His b-pawn is gone. **Nothing guards b6 now.**': 'Sein b-Bauer ist weg. **Nichts bewacht jetzt b6.**',
    'Not that. **Push to b6.**': 'Das nicht. **Zieh nach b6.**',
    "**c5.** He took. Now look: **his pawns on a5 and c5 can't touch b6.**":
      '**c5.** Er hat geschlagen. Jetzt schau: **Seine Bauern auf a5 und c5 kommen nicht an b6 heran.**',
    'That still wins, slower. **Find the breakthrough.**':
      'Das gewinnt auch, nur langsamer. **Finde den Durchbruch.**',
    'Not that. **Keep pushing the b-pawn.**': 'Das nicht. **Zieh den b-Bauern weiter vor.**',
    '**Push the b-pawn.**': '**Zieh den b-Bauern vor.**',
    "**b8=Q+.** One pawn given up, one queen made. **That's a breakthrough.**":
      '**b8=Q+.** Ein Bauer hergegeben, eine Dame gemacht. **Das ist ein Durchbruch.**',
    "You're Black, **three pawns against two** on the kingside. Black to move. **Who wins?**":
      'Du spielst Schwarz, **drei Bauern gegen zwei** am Königsflügel. Schwarz am Zug. **Wer gewinnt?**',
    "Black has a push that **gives up a pawn on purpose**, to drag White's g-pawn off g3. **Look again.**":
      'Schwarz hat einen Bauernzug, der **absichtlich einen Bauern hergibt**, um den weißen g-Bauern von g3 wegzulocken. **Schau nochmal.**',
    '**Black wins.** Another **breakthrough**: h4 lures the g3 pawn away, and **your g-pawn gets a clear road**.':
      '**Schwarz gewinnt.** Wieder ein **Durchbruch**: h4 lockt den Bauern von g3 weg, und **dein g-Bauer hat freie Bahn**.',
    'Hardest: breakthrough for Black': 'Am schwersten: Durchbruch für Schwarz',
    'Give up a pawn to **drag his g-pawn off g3**.': 'Gib einen Bauern her, um **seinen g-Bauern von g3 wegzulocken**.',
    'Not that. **Which push drags his g-pawn away?**': 'Das nicht. **Welcher Bauernzug lockt seinen g-Bauern weg?**',
    '**g3 is empty.** Nothing stands in front of your g-pawn.':
      '**g3 ist leer.** Nichts steht mehr vor deinem g-Bauern.',
    '**h4.** He took. **g3 is empty now.**': '**h4.** Er hat geschlagen. **g3 ist jetzt leer.**',
    "**g1=Q.** You gave up a pawn, and **his king was never close enough**. Breakthrough, from Black's side this time.":
      '**g1=Q.** Du hast einen Bauern hergegeben, und **sein König war nie nah genug**. Ein Durchbruch, diesmal von der schwarzen Seite.',
    'You mastered the pawn races today. Come back tomorrow for the next lesson!':
      'Heute hast du die Bauernrennen gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 26
  'l2-d26-deflection': {
    Deflection: 'Die Ablenkung',
    'Find the only defender. Then move it.': 'Finde den einzigen Verteidiger. Dann lock ihn weg.',
    'Every time, one piece was **the only thing holding something together**. A check, a pawn push, a sacrifice: **make it leave, then take what it guarded.**':
      'Jedes Mal war eine Figur **das Einzige, was etwas zusammenhielt**. Ein Schach, ein Bauernzug, ein Opfer: **Zwing sie weg und schlag dann, was sie bewacht hat.**',
    '**Force a defender away from its post**, usually with a check, then take what it was guarding. Ask one question: **what is this piece the only defender of?**':
      '**Zwing einen Verteidiger von seinem Posten weg**, meist mit einem Schach, und schlag dann, was er bewacht hat. Stell eine Frage: **Was verteidigt diese Figur als Einzige?**',
    Start: 'Start',
    'Worked example': 'Durchgespieltes Beispiel',
    "Let's walk through this one together. **Find the defender first.** His knight on c6 guards two squares: **a7 and d8**. Your bishop wants a7. Follow the arrow.":
      'Gehen wir dieses gemeinsam durch. **Finde zuerst den Verteidiger.** Sein Springer auf c6 bewacht zwei Felder: **a7 und d8**. Dein Läufer will nach a7. Folge dem Pfeil.',
    'Check him on **d8**. The knight is the only piece that can take.':
      'Gib ihm Schach auf **d8**. Der Springer ist die einzige Figur, die schlagen kann.',
    'Not that. **Follow the arrow: Rd8+.**': 'Das nicht. **Folge dem Pfeil: Rd8+.**',
    'He took with the knight. **Look what the knight just left behind: a7.**':
      'Er hat mit dem Springer geschlagen. **Schau, was der Springer gerade zurückgelassen hat: a7.**',
    'Your bishop can reach a7 now. **Nobody guards it.**':
      'Dein Läufer kann jetzt a7 erreichen. **Niemand bewacht das Feld.**',
    'Not that. **Follow the arrow: bishop to a7.**': 'Das nicht. **Folge dem Pfeil: Läufer nach a7.**',
    '**Rd8+.** Your rook checks on the back rank. Blocking with Rc8 runs straight into bxc8=Q mate. **Taking with the knight is his only real try.**':
      '**Rd8+.** Dein Turm gibt Schach auf der Grundreihe. Dazwischenziehen mit Rc8 läuft direkt in bxc8=Q matt. **Mit dem Springer zu schlagen, ist sein einziger echter Versuch.**',
    '**Ba7#.** The knight guarded a7, your check dragged it to d8, and the bishop walked in. Your king and b7 pawn cover the rest. **Now you find them.**':
      '**Ba7#.** Der Springer hat a7 bewacht, dein Schach hat ihn nach d8 gezerrt, und der Läufer ist eingedrungen. Dein König und der Bauer auf b7 decken den Rest. **Jetzt findest du sie selbst.**',
    'Drag the king away': 'Lock den König weg',
    "**Find White's best move.**": '**Finde den besten Zug für Weiß.**',
    'Your passed pawn can **check the king twice in a row**. Keep checking until he has to let go of f8.':
      'Dein Freibauer kann **dem König zweimal hintereinander Schach geben**. Gib so lange Schach, bis er f8 loslassen muss.',
    "Not that. **Your d-pawn can check the king.** What's he defending?":
      'Das nicht. **Dein d-Bauer kann dem König Schach geben.** Was verteidigt er?',
    'Ke8. **Still guarding f8.** Check him again.': 'Ke8. **Bewacht immer noch f8.** Gib ihm nochmal Schach.',
    '**Push again, with check.**': '**Zieh nochmal vor, mit Schach.**',
    'Not that. **One more pawn check.**': 'Das nicht. **Noch ein Bauernschach.**',
    '**f8 has no defender.**': '**f8 hat keinen Verteidiger.**',
    'Not that. **Nobody guards f8 anymore.**': 'Das nicht. **Niemand bewacht mehr f8.**',
    '**Rook takes on f8.**': '**Turm schlägt auf f8.**',
    '**d6+.** He has to answer the check first.': '**d6+.** Er muss zuerst auf das Schach reagieren.',
    '**d7+.** He took the pawn, and **f8 is on its own now**.':
      '**d7+.** Er hat den Bauern geschlagen, und **f8 steht jetzt allein da**.',
    '**A whole rook for a pawn.** The checks dragged his king off f8. Any square he picked after d6+ loses the same way.':
      '**Ein ganzer Turm für einen Bauern.** Die Schachs haben seinen König von f8 weggezerrt. Jedes Feld, das er nach d6+ wählt, verliert genauso.',
    'A knight defender': 'Ein Springer als Verteidiger',
    'Your queen wants c3, and **a knight guards it**. Can you force that knight to move?':
      'Deine Dame will nach c3, und **ein Springer bewacht das Feld**. Kannst du diesen Springer zum Ziehen zwingen?',
    'Not that. **The knight on d5 guards c3.** Make it move first.':
      'Das nicht. **Der Springer auf d5 bewacht c3.** Zwing ihn zuerst zum Ziehen.',
    '**c3 is wide open now.**': '**c3 ist jetzt weit offen.**',
    'Not that. **Nothing guards his queen now.**': 'Das nicht. **Nichts deckt jetzt seine Dame.**',
    '**Queen takes on c3.**': '**Dame schlägt auf c3.**',
    '**Re7+.** Only the knight could deal with this check. **It had to take.**':
      '**Re7+.** Nur der Springer konnte etwas gegen dieses Schach tun. **Er musste schlagen.**',
    '**His queen falls.** The knight was the only defender, and your check pulled it away.':
      '**Seine Dame fällt.** Der Springer war der einzige Verteidiger, und dein Schach hat ihn weggezogen.',
    'Check the defender away': 'Schach den Verteidiger weg',
    "You're Black. **Find your best move.**": 'Du spielst Schwarz. **Finde deinen besten Zug.**',
    'Your queen is staring at d4. **Something defends it.** Find the check that removes it.':
      'Deine Dame zielt auf d4. **Etwas deckt das Feld.** Finde das Schach, das es wegräumt.',
    'Not that. **The rook on d1 guards his queen.** Check it away.':
      'Das nicht. **Der Turm auf d1 deckt seine Dame.** Lock ihn mit Schach weg.',
    '**d4 has no defender now.**': '**d4 hat jetzt keinen Verteidiger.**',
    '**Queen takes on d4.**': '**Dame schlägt auf d4.**',
    "**Re1+.** His rook had to take. Blocking with the queen on g1 loses her too: **you'd just take it with check.**":
      '**Re1+.** Sein Turm musste schlagen. Mit der Dame auf g1 dazwischenzuziehen, verliert sie auch: **Du würdest sie einfach mit Schach schlagen.**',
    '**Queen for a rook.** The d1 rook was the only defender, and one check pulled it off the file.':
      '**Dame für einen Turm.** Der Turm auf d1 war der einzige Verteidiger, und ein Schach hat ihn von der Linie gezogen.',
    'Sacrifice the rook': 'Opfere den Turm',
    'His king is **the only defender of his queen**. What if you gave up your rook to move it?':
      'Sein König ist **der einzige Verteidiger seiner Dame**. Was, wenn du deinen Turm hergibst, um ihn wegzulocken?',
    'Not that. **His king is the only thing guarding c7.**': 'Das nicht. **Nur sein König bewacht c7.**',
    '**His king left c7 behind.**': '**Sein König hat c7 im Stich gelassen.**',
    '**Queen takes on c7.**': '**Dame schlägt auf c7.**',
    "**Ra8+.** A real sacrifice. He took. If he'd run to b7 instead, **Ra7+ does the same job again**.":
      '**Ra8+.** Ein echtes Opfer. Er hat geschlagen. Wäre er stattdessen nach b7 geflohen, **erledigt Ra7+ denselben Job nochmal**.',
    '**Rook for a queen.** You gave up the rook on purpose, and the king had to leave his queen.':
      '**Turm für eine Dame.** Du hast den Turm absichtlich hergegeben, und der König musste seine Dame verlassen.',
    'Hardest: two rooks, one defender': 'Am schwersten: zwei Türme, ein Verteidiger',
    'Two rooks on the back rank, **only one of them can move**. Which one guards b2?':
      'Zwei Türme auf der Grundreihe, **nur einer von ihnen kann ziehen**. Welcher bewacht b2?',
    'Not that. **Which rook really guards b2?** Make it leave.':
      'Das nicht. **Welcher Turm bewacht wirklich b2?** Zwing ihn weg.',
    '**b2 has no defender now.**': '**b2 hat jetzt keinen Verteidiger.**',
    '**Queen takes on b2.**': '**Dame schlägt auf b2.**',
    '**Rc8+.** The a8 rook is stuck behind b8, so **only b8 could answer**. It took, and left b2 behind.':
      '**Rc8+.** Der Turm auf a8 steckt hinter b8 fest, also **konnte nur b8 antworten**. Er hat geschlagen und b2 im Stich gelassen.',
    '**His queen falls.** Two rooks looked like two defenders. **Only one could move, and you pulled it away.**':
      '**Seine Dame fällt.** Zwei Türme sahen aus wie zwei Verteidiger. **Nur einer konnte ziehen, und du hast ihn weggelockt.**',
    'You mastered the deflection today. Come back tomorrow for the next lesson!':
      'Heute hast du die Ablenkung gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 27
  'l2-d27-decoy-pawn': {
    'Decoy Pawn': 'Der Köderbauer',
    'Bait on one side. Win on the other.': 'Köder auf der einen Seite. Sieg auf der anderen.',
    'Ask one question: **is this pawn doing anything right now, or is it just bait?** When it is bait, let it go. **The real win is happening on the other side of the board.**':
      'Stell eine Frage: **Macht dieser Bauer gerade etwas, oder ist er nur Köder?** Wenn er Köder ist, lass ihn ziehen. **Der echte Sieg passiert auf der anderen Seite des Bretts.**',
    Decoy: 'Köder',
    "A decoy is **a pawn you let go on purpose**. While he's busy collecting it, **you win somewhere else**. Ask yourself: is this pawn doing anything for me, or is it just bait?":
      'Ein Köder ist **ein Bauer, den du absichtlich hergibst**. Während dein Gegenüber damit beschäftigt ist, ihn einzusammeln, **gewinnst du woanders**. Frag dich: Tut dieser Bauer etwas für mich, oder ist er nur Köder?',
    'Start!': 'Los!',
    'Watch the decoy': 'Schau dir den Köder an',
    'Just watch this one. **White lets the h-pawn go on purpose.** Click **Show me** to start.':
      'Hier schaust du nur zu. **Weiß gibt den h-Bauern absichtlich her.** Klick auf **Zeig’s mir**, um zu starten.',
    'Show me': 'Zeig’s mir',
    'Watch both sides.': 'Behalte beide Seiten im Blick.',
    DECOY: 'KÖDER',
    RUNNER: 'RENNER',
    '**a5.** White pushes the a-pawn and ignores the h-pawn. **That h-pawn is the decoy.**':
      '**a5.** Weiß zieht den a-Bauern vor und ignoriert den h-Bauern. **Dieser h-Bauer ist der Köder.**',
    "**Kf5.** Black's king heads for h5. A free pawn is hard to ignore.":
      '**Kf5.** Der schwarze König macht sich auf nach h5. Einen freien Bauern kann man schwer ignorieren.',
    "**a6.** White keeps marching. **The plan doesn't change.**":
      '**a6.** Weiß marschiert weiter. **Der Plan ändert sich nicht.**',
    '**Kg5.** One square closer to the bait.': '**Kg5.** Ein Feld näher am Köder.',
    '**a7.** One step from queening. Black is about to spend a whole move on one pawn.':
      '**a7.** Einen Schritt vor der Umwandlung. Schwarz ist dabei, einen ganzen Zug für einen Bauern zu verbrauchen.',
    "**Kxh5.** He took the bait. It feels like winning a pawn. **It's the losing move: it did nothing to stop the real one.**":
      '**Kxh5.** Er hat den Köder geschluckt. Fühlt sich an wie ein gewonnener Bauer. **Es ist der Verlustzug: Gegen den echten Bauern hat er nichts getan.**',
    'BAIT TAKEN': 'KÖDER GESCHLUCKT',
    '**a8=Q.** While his king took a detour for one pawn, **this one walked in for free.**':
      '**a8=Q.** Während sein König für einen Bauern einen Umweg gemacht hat, **ist dieser hier umsonst durchgelaufen.**',
    QUEEN: 'DAME',
    "That's a decoy. **Now you try it.**": 'Das ist ein Köder. **Jetzt versuchst du es.**',
    "Don't rescue the bait": 'Rette den Köder nicht',
    'Your turn. **Find the best move, then win it.** He plays the best defense there is. Ask yourself: **does your a-pawn need help right now?**':
      'Du bist dran. **Finde den besten Zug, dann gewinn die Partie.** Er spielt die bestmögliche Verteidigung. Frag dich: **Braucht dein a-Bauer gerade Hilfe?**',
    "**a6** looks natural. **bxa6** just takes it, and your extra pawn is gone. That's a draw. The a-pawn isn't in danger: **leave it alone.**":
      '**a6** sieht natürlich aus. **bxa6** schlägt ihn einfach, und dein Mehrbauer ist weg. Das ist Remis. Der a-Bauer ist nicht in Gefahr: **Lass ihn in Ruhe.**',
    "That lets the win slip. **It's not winning anymore.** Try another move.":
      'Damit verspielst du den Sieg. **Es gewinnt nicht mehr.** Versuch einen anderen Zug.',
    "That's a draw. Back to the start. **Leave the a-pawn alone and use your king.**":
      'Das ist Remis. Zurück zum Anfang. **Lass den a-Bauern in Ruhe und nutze deinen König.**',
    '**Queen.** You left the bait alone and won it against the best defense.':
      '**Dame.** Du hast den Köder in Ruhe gelassen und gegen die beste Verteidigung gewonnen.',
    'Hardest: the decoy only works right now': 'Am schwersten: Der Köder funktioniert nur jetzt',
    "Hardest one. **Find White's best move, and don't waste a tempo.**":
      'Die schwierigste. **Finde den besten Zug für Weiß und verschenk kein Tempo.**',
    "Too slow. **That's only a draw:** his b-pawn and king get organized in time. The decoy has to go **now**.":
      'Zu langsam. **Das ist nur Remis:** Sein b-Bauer und sein König organisieren sich rechtzeitig. Der Köder muss **jetzt** los.',
    "That's a draw. Back to the start. **The decoy has to go right away.**":
      'Das ist Remis. Zurück zum Anfang. **Der Köder muss sofort los.**',
    "**Queen.** You sent the decoy right on time, and **his king couldn't cover both sides**.":
      '**Dame.** Du hast den Köder genau rechtzeitig losgeschickt, und **sein König konnte nicht beide Seiten abdecken**.',
    'You mastered the decoy pawn today. Come back tomorrow for the next lesson!':
      'Heute hast du den Köderbauern gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 28
  'l2-d28-double-attack': {
    'Double Attack': 'Der Doppelangriff',
    'One move. Two threats.': 'Ein Zug. Zwei Drohungen.',
    'He only gets to answer one. Watch for **knight forks, rooks on open lines, queens on two diagonals**. And sometimes a double attack is **the first move of a mate**.':
      'Er kann nur auf eine antworten. Achte auf **Springergabeln, Türme auf offenen Linien, Damen auf zwei Diagonalen**. Und manchmal ist ein Doppelangriff **der erste Zug eines Matts**.',
    'Double attack': 'Doppelangriff',
    'A double attack is **one move, two threats**. He can only answer one. Knights do it best, any piece can. **A double attack with check is the hardest to escape.**':
      'Ein Doppelangriff ist **ein Zug, zwei Drohungen**. Er kann nur auf eine antworten. Springer können das am besten, aber jede Figur kann es. **Einem Doppelangriff mit Schach entkommt man am schwersten.**',
    Start: 'Start',
    'Knight fork with check': 'Springergabel mit Schach',
    "**Find White's best move.**": '**Finde den besten Zug für Weiß.**',
    'Your knight on e4 can **check the king on a6** and hit something else from the same square.':
      'Dein Springer auf e4 kann **dem König auf a6 Schach geben** und vom selben Feld aus noch etwas anderes angreifen.',
    'Not that. **Which knight jump checks a6 and hits e6?**':
      'Das nicht. **Welcher Springersprung gibt Schach auf a6 und greift e6 an?**',
    'He had to move the king. **Now cash in.**': 'Er musste den König ziehen. **Jetzt kassier ab.**',
    'Your knight on c5 is **still hitting the rook**.': 'Dein Springer auf c5 **greift immer noch den Turm an**.',
    'Not that. **Take the rook.**': 'Das nicht. **Schlag den Turm.**',
    '**Knight takes on e6.**': '**Springer schlägt auf e6.**',
    '**Nc5+.** Check on the king, and the same knight **hits the rook on e6**. He has to answer the check first.':
      '**Nc5+.** Schach dem König, und derselbe Springer **greift den Turm auf e6 an**. Er muss zuerst auf das Schach reagieren.',
    '**A whole rook.** The check came first, so he never had time to save it.':
      '**Ein ganzer Turm.** Das Schach kam zuerst, also hatte er nie Zeit, ihn zu retten.',
    'Same fork, from Black': 'Gleiche Gabel, mit Schwarz',
    "You're Black. **Find your best move.**": 'Du spielst Schwarz. **Finde deinen besten Zug.**',
    'Your knight on g4 can **check the king on g2** and hit his bishop on c4 at the same time.':
      'Dein Springer auf g4 kann **dem König auf g2 Schach geben** und gleichzeitig seinen Läufer auf c4 angreifen.',
    'Not that. **Which knight jump checks g2 and hits c4?**':
      'Das nicht. **Welcher Springersprung gibt Schach auf g2 und greift c4 an?**',
    'His king moved. **The bishop is still hanging.**': 'Sein König hat gezogen. **Der Läufer hängt immer noch.**',
    'Your knight on e3 is **hitting the bishop on c4**.': 'Dein Springer auf e3 **greift den Läufer auf c4 an**.',
    'Not that. **Take the bishop.**': 'Das nicht. **Schlag den Läufer.**',
    '**Knight takes on c4.**': '**Springer schlägt auf c4.**',
    '**Ne3+.** Check first, and the knight **already hits c4**. Same idea as before, from the other side.':
      '**Ne3+.** Erst Schach, und der Springer **greift schon c4 an**. Gleiche Idee wie vorher, von der anderen Seite.',
    '**A free bishop.** Wherever his king went, nothing was guarding c4.':
      '**Ein freier Läufer.** Wohin sein König auch ging, nichts hat c4 bewacht.',
    'Fork without check': 'Gabel ohne Schach',
    '**Nxa5?** Greedy. **Rxc1+** and your rook is gone. Look for a check first.':
      '**Nxa5?** Zu gierig. **Rxc1+**, und dein Turm ist weg. Such zuerst ein Schach.',
    'No check this time. Find the square where your knight **hits two pieces that cannot protect each other**.':
      'Diesmal kein Schach. Finde das Feld, von dem dein Springer **zwei Figuren angreift, die sich nicht gegenseitig decken können**.',
    'Not that. **Which knight jump hits both b8 and a5?**':
      'Das nicht. **Welcher Springersprung greift b8 und a5 gleichzeitig an?**',
    'He moved the rook to c8. **Careful:** look at that rook before you grab anything.':
      'Er hat den Turm nach c8 gezogen. **Vorsicht:** Schau dir diesen Turm an, bevor du etwas schlägst.',
    'Your knight can **check the king and hit the rook on c8** in one jump.':
      'Dein Springer kann mit einem Sprung **dem König Schach geben und den Turm auf c8 angreifen**.',
    'Not that. **Find the knight check.**': 'Das nicht. **Finde das Springerschach.**',
    '**The rook on c8 is hanging.**': '**Der Turm auf c8 hängt.**',
    'Not that. **The rook on c8 is hanging.**': 'Das nicht. **Der Turm auf c8 hängt.**',
    '**Take on c8.**': '**Schlag auf c8.**',
    '**Nc6!** The knight hits **the rook and the bishop** at once.':
      '**Nc6!** Der Springer greift **Turm und Läufer** gleichzeitig an.',
    '**Ne7+!** Check, and the knight **hits the rook on c8**. A second fork.':
      '**Ne7+!** Schach, und der Springer **greift den Turm auf c8 an**. Eine zweite Gabel.',
    '**A whole rook.** Two forks in a row: rook and bishop, then king and rook. His best try was **Bd2** right after Nc6, hitting your rook. Even then you stand better.':
      '**Ein ganzer Turm.** Zwei Gabeln hintereinander: Turm und Läufer, dann König und Turm. Sein bester Versuch war **Bd2** direkt nach Nc6, mit Angriff auf deinen Turm. Selbst dann stehst du besser.',
    'Rook fork, win it back': 'Turmgabel, hol es dir zurück',
    "**Find White's best move.** You're **down a piece** here. Win it back.":
      '**Finde den besten Zug für Weiß.** Hier hast du **eine Figur weniger**. Hol sie dir zurück.',
    'The **f-file is wide open**. Where does your rook land with check and line up with something on the same rank?':
      'Die **f-Linie ist weit offen**. Wo landet dein Turm mit Schach und steht gleichzeitig auf einer Reihe mit etwas anderem?',
    'Not that. **Use the open f-file.**': 'Das nicht. **Nutze die offene f-Linie.**',
    'He dealt with the check. **The 7th rank is still yours.**':
      'Er hat auf das Schach reagiert. **Die 7. Reihe gehört immer noch dir.**',
    'Your rook on f7 is **looking straight down the 7th rank**.':
      'Dein Turm auf f7 **blickt die 7. Reihe entlang**.',
    '**Rook takes on b7.**': '**Turm schlägt auf b7.**',
    '**Rf7+.** Check on the king, and the rook **lines up with the bishop on b7**.':
      '**Rf7+.** Schach dem König, und der Turm **steht auf einer Reihe mit dem Läufer auf b7**.',
    '**Piece back.** You started a piece down. **The fork is what won it back.**':
      '**Figur zurück.** Du hast mit einer Figur weniger angefangen. **Die Gabel hat sie zurückgeholt.**',
    'Queen on two diagonals': 'Dame auf zwei Diagonalen',
    'Your queen can **check along one diagonal** and sit on another one pointing at his rook.':
      'Deine Dame kann **auf einer Diagonale Schach geben** und gleichzeitig auf einer anderen stehen, die auf seinen Turm zielt.',
    'Not that. **Find the queen check that also looks at a8.**':
      'Das nicht. **Finde das Damenschach, das auch auf a8 zielt.**',
    '**The a8 rook is still on your diagonal.**': '**Der Turm auf a8 steht immer noch auf deiner Diagonale.**',
    '**Queen takes on a8.**': '**Dame schlägt auf a8.**',
    '**Qc6+.** His only legal move is to block with the queen. **Your queen is still looking at a8.**':
      '**Qc6+.** Sein einziger legaler Zug ist, mit der Dame dazwischenzuziehen. **Deine Dame zielt immer noch auf a8.**',
    '**Qxa8+.** A whole rook, **with check again**. He never got a move to save it.':
      '**Qxa8+.** Ein ganzer Turm, **wieder mit Schach**. Er hatte nie einen Zug, um ihn zu retten.',
    'Hardest: double attack into mate': 'Am schwersten: Doppelangriff bis zum Matt',
    "Hardest one. **Find White's best move.** It's forced mate if you find the idea.":
      'Die schwierigste. **Finde den besten Zug für Weiß.** Wenn du die Idee findest, ist es ein erzwungenes Matt.',
    "That's also mate in five. **This lesson starts with the queen.** Find the queen check.":
      'Das ist auch Matt in fünf Zügen. **Diese Lektion beginnt mit der Dame.** Finde das Damenschach.',
    'Your queen on h3 is **lined up with his king on h7**. What if you take the pawn in the way, with check?':
      'Deine Dame auf h3 **steht auf einer Linie mit seinem König auf h7**. Was, wenn du den Bauern dazwischen mit Schach schlägst?',
    'Not that. **Open the h-file, with check.**': 'Das nicht. **Öffne die h-Linie, mit Schach.**',
    '**Queen takes on h5.**': '**Dame schlägt auf h5.**',
    'He blocked with the knight. **Now tear it open.**':
      'Er hat mit dem Springer geblockt. **Jetzt reiß alles auf.**',
    'Give the queen back. **Take on h6, with check.**': 'Gib die Dame zurück. **Schlag auf h6, mit Schach.**',
    'Not that. **Sacrifice the queen on h6.**': 'Das nicht. **Opfere die Dame auf h6.**',
    '**Queen takes on h6.**': '**Dame schlägt auf h6.**',
    'His king had to take. **Now bring a rook to the h-file.**':
      'Sein König musste schlagen. **Jetzt bring einen Turm auf die h-Linie.**',
    'Your d1 rook can **reach the h-file in two moves**. Start with d2.':
      'Dein Turm auf d1 kann **die h-Linie in zwei Zügen erreichen**. Fang mit d2 an.',
    'Not that. **Get a rook to the h-file.**': 'Das nicht. **Bring einen Turm auf die h-Linie.**',
    '**Rook to d2.**': '**Turm nach d2.**',
    'Nothing stops it. **Check him on the h-file.**': 'Nichts hält ihn auf. **Gib ihm Schach auf der h-Linie.**',
    '**Rook to h2, with check.**': '**Turm nach h2, mit Schach.**',
    'Not that. **Check on the h-file.**': 'Das nicht. **Schach auf der h-Linie.**',
    'He blocked with the queen. **Finish it.**': 'Er hat mit der Dame geblockt. **Mach es fertig.**',
    '**Take the queen on h4.** That is mate.': '**Schlag die Dame auf h4.** Das ist matt.',
    'Not that. **Take on h4.**': 'Das nicht. **Schlag auf h4.**',
    '**Qxh5+.** Check, and the **h-file is open now**.': '**Qxh5+.** Schach, und die **h-Linie ist jetzt offen**.',
    '**Qxh6+.** The queen goes, and his king is **dragged out to h6**.':
      '**Qxh6+.** Die Dame ist weg, und sein König wird **nach h6 herausgezerrt**.',
    '**Rd2.** Quiet, and **every answer loses**. The rook is coming to h2.':
      '**Rd2.** Ruhig, und **jede Antwort verliert**. Der Turm kommt nach h2.',
    '**Rh2+.** Only a block is left.': '**Rh2+.** Nur noch Dazwischenziehen bleibt.',
    '**Rxh4#.** One check opened the file, one sacrifice pulled the king out, and the rook did the rest.':
      '**Rxh4#.** Ein Schach hat die Linie geöffnet, ein Opfer hat den König herausgezogen, und der Turm hat den Rest erledigt.',
    'You mastered the double attack today. Come back tomorrow for the next lesson!':
      'Heute hast du den Doppelangriff gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 29
  'l2-d29-box-method': {
    'The One-Rook Mate': 'Das Matt mit einem Turm',
    'Box closed.': 'Kasten zu.',
    "Four pictures, every time: **the L approach, the face-off, the rook switching sides** when it's attacked, and **handing over the move** when you can't advance. That's the whole technique. Next lesson, you run it yourself.":
      'Jedes Mal vier Bilder: **die L-Annäherung, das Duell, der Turm wechselt die Seite**, wenn er angegriffen wird, und **den Zug abgeben**, wenn du nicht vorankommst. Das ist die ganze Technik. In der nächsten Lektion führst du sie selbst aus.',
    "King and rook against a lone king always wins. **Your rook cuts off a rank or a file. Your king walks in to shrink the space.** Four pictures do all the work here: the knight's-move approach, the face-off, the rook switching sides when it's attacked, and handing over the move when you can't advance. Watch for all four. You'll see each one more than once.":
      'König und Turm gegen einen einzelnen König gewinnen immer. **Dein Turm schneidet eine Reihe oder Linie ab. Dein König rückt heran und macht den Raum kleiner.** Vier Bilder erledigen hier die ganze Arbeit: die Annäherung im Springerabstand, das Duell, der Turm wechselt die Seite, wenn er angegriffen wird, und den Zug abgeben, wenn du nicht vorankommst. Achte auf alle vier. Jedes wirst du mehr als einmal sehen.',
    'Start!': 'Los!',
    'Play each move as it shows up. **Drag it, or tap it below.**':
      'Spiel jeden Zug, sobald er erscheint. **Zieh ihn oder tippe unten darauf.**',
    "Might not be a bad move. **We're drilling one exact method right now.** Play the highlighted move.":
      'Vielleicht kein schlechter Zug. **Wir üben gerade eine ganz bestimmte Methode.** Spiel den markierten Zug.',
    'Build the box': 'Bau den Kasten',
    "**Ra5.** The rook seals off the whole 5th rank. The king can't cross it. **That's the box.**":
      '**Ra5.** Der Turm sperrt die ganze 5. Reihe ab. Der König kann sie nicht überqueren. **Das ist der Kasten.**',
    '**Kd3.** Now the king walks in.': '**Kd3.** Jetzt rückt der König heran.',
    "**Kd4.** See the shape between the kings? **A knight's jump. An L.**":
      '**Kd4.** Siehst du die Form zwischen den Königen? **Ein Springersprung. Ein L.**',
    'Kd6. **Nowhere to go except deeper into the box.**':
      'Kd6. **Nirgendwohin außer tiefer in den Kasten.**',
    "Ke6. Won't retreat. **Retreat and the rook shrinks the box another row.**":
      'Ke6. Will nicht zurückweichen. **Weicht er zurück, macht der Turm den Kasten eine Reihe kleiner.**',
    'CUT OFF': 'SPERRE',
    "Kf6. Running from the face-off. **It knows what's coming if it stays.**":
      'Kf6. Flieht vor dem Duell. **Er weiß, was kommt, wenn er bleibt.**',
    'Keep making **the L**.': 'Mach weiter **das L**.',
    "I 'L' you": 'L wie Liebe',
    "I 'L' you with my King": 'L wie Liebe, mit meinem König',
    "See the shape between the two kings? **That's a knight's jump. An L.** Keep making that shape, one step at a time, until the kings end up face to face. **That face-off is the next picture you need to remember.**":
      'Siehst du die Form zwischen den beiden Königen? **Das ist ein Springersprung. Ein L.** Bilde diese Form immer wieder, Schritt für Schritt, bis die Könige Auge in Auge stehen. **Dieses Duell ist das nächste Bild, das du dir merken musst.**',
    'Got it!': 'Verstanden!',
    '**Ke4.** Same shape, new square.': '**Ke4.** Gleiche Form, neues Feld.',
    'Kg6. Still running.': 'Kg6. Flieht immer noch.',
    "Kh6. **Corner's getting close.**": 'Kh6. **Die Ecke kommt näher.**',
    'FACE-OFF': 'DUELL',
    'Kg6. Out of room. **This is the face-off.**': 'Kg6. Kein Platz mehr. **Das ist das Duell.**',
    'Face-off on the board. **Time for the side check.**':
      'Duell auf dem Brett. **Zeit für das Seitenschach.**',
    'Face to face': 'Auge in Auge',
    "Kings lined up, one square apart, same file or rank. **Whenever you see this picture, it's time for a side check.** It pushes the king down another row.":
      'Die Könige stehen sich gegenüber, ein Feld dazwischen, auf derselben Linie oder Reihe. **Wann immer du dieses Bild siehst, ist es Zeit für ein Seitenschach.** Es drängt den König eine Reihe weiter zurück.',
    '**Ra6+.** Side check. **Down you go.**': '**Ra6+.** Seitenschach. **Ab nach hinten.**',
    '**Kg5.** Here we go again.': '**Kg5.** Und wieder von vorn.',
    'Kf7. Forced back a row. **The box just got smaller.**':
      'Kf7. Eine Reihe zurückgedrängt. **Der Kasten ist gerade kleiner geworden.**',
    CHECK: 'SCHACH',
    ATTACKED: 'ANGEGRIFFEN',
    "Kb7. Not running anymore. **It's going after your rook.**":
      'Kb7. Flieht nicht mehr. **Er geht auf deinen Turm los.**',
    '**Your rook is attacked.** Switch sides.': '**Dein Turm wird angegriffen.** Wechsle die Seite.',
    'Rook switches sides': 'Der Turm wechselt die Seite',
    'Rook under attack? **It just slides to the far end of the same line it is already holding.** Same cutoff. Zero risk.':
      'Turm angegriffen? **Er gleitet einfach ans andere Ende derselben Linie, die er schon hält.** Gleiche Sperre. Null Risiko.',
    "**Rh6!** Rook's safe. **The box didn't move an inch.**":
      '**Rh6!** Der Turm ist sicher. **Der Kasten hat sich keinen Millimeter bewegt.**',
    "Kc7. Smart. **Making sure you can't play the L move this time.**":
      'Kc7. Schlau. **Er sorgt dafür, dass du diesmal keinen L-Zug spielen kannst.**',
    '**No L move available.** Hand over the move.': '**Kein L-Zug möglich.** Gib den Zug ab.',
    MATE: 'MATT',
    'Hand over the move': 'Gib den Zug ab',
    "No L move on the board? **Shift the rook one square along the same line instead.** You're not gaining ground, you're passing the move, so the king has to walk into the face-off on its own next turn.":
      'Kein L-Zug auf dem Brett? **Verschieb stattdessen den Turm um ein Feld auf derselben Linie.** Du gewinnst keinen Boden, du gibst den Zug ab, also muss der König im nächsten Zug von selbst ins Duell laufen.',
    PASS: 'WARTEZUG',
    "**Rg6!** That's the pass. **Watch what it walks into.**":
      '**Rg6!** Das ist der Wartezug. **Schau, wo er hineinläuft.**',
    "**Kc5.** L move's back on.": '**Kc5.** Der L-Zug ist wieder da.',
    '**Rg7+.** You know this picture by now.': '**Rg7+.** Dieses Bild kennst du inzwischen.',
    'Kb7. Had to move somewhere. **Right back into range.**':
      'Kb7. Musste irgendwohin ziehen. **Direkt wieder in Reichweite.**',
    "Kb7. Last row's getting close. **Nowhere left to hide.**":
      'Kb7. Die letzte Reihe kommt näher. **Kein Versteck mehr.**',
    'Kb8. One row from the edge.': 'Kb8. Eine Reihe vom Rand entfernt.',
    'Kb8. **Only square left.**': 'Kb8. **Das einzige Feld, das bleibt.**',
    "**Rg8#.** That's the technique. **Start to finish.**":
      '**Rg8#.** Das ist die Technik. **Von Anfang bis Ende.**',
    'You mastered the box method today. Come back tomorrow for the next lesson!':
      'Heute hast du die Kastenmethode gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 30
  'l2-d30-rook-mate-practice': {
    'Rook Mate: Try It Yourself': 'Turmmatt: Probier es selbst',
    'Congrats!': 'Glückwunsch!',
    'You just delivered a checkmate!': 'Du hast gerade mattgesetzt!',
    'Try it yourself': 'Probier es selbst',
    'Same position as last lesson. **Same method, this time you play it.** Box, L, face-off, switch sides, hand over the move. Stuck? **Hint 1** shows the piece, **Hint 2** shows the move.':
      'Gleiche Stellung wie in der letzten Lektion. **Gleiche Methode, diesmal spielst du.** Kasten, L, Duell, Seite wechseln, Zug abgeben. Kommst du nicht weiter? **Tipp 1** zeigt die Figur, **Tipp 2** zeigt den Zug.',
    "Let's Start": 'Los geht’s',
    'Deliver the mate': 'Setz matt',
    'Your rook and king against the lone king. **Cut it off, box it in, finish it.**':
      'Dein Turm und dein König gegen den einzelnen König. **Abschneiden, einsperren, fertigmachen.**',
    "That's OK. **You're still winning.** We're learning one exact technique here. **Follow the method.**":
      'Kein Problem. **Du gewinnst immer noch.** Hier lernen wir eine ganz bestimmte Technik. **Folge der Methode.**',
    'That hangs the rook. **No rook, no mate.** Try another move.':
      'Damit hängt der Turm. **Kein Turm, kein Matt.** Versuch einen anderen Zug.',
    "That's **stalemate**. No check, and no legal move left. **A draw, not a win.** Try another move.":
      'Das ist **Patt**. Kein Schach und kein legaler Zug mehr. **Ein Remis, kein Sieg.** Versuch einen anderen Zug.',
    'CUT OFF': 'SPERRE',
    MATE: 'MATT',
    CHECK: 'SCHACH',
    PASS: 'WARTEZUG',
    "**Cut off.** The 5th rank is sealed. **That's the box.**":
      '**Abgeschnitten.** Die 5. Reihe ist gesperrt. **Das ist der Kasten.**',
    '**Kd3.** King walks in.': '**Kd3.** Der König rückt heran.',
    "**I 'L' you.** Knight's jump between the kings.": '**L wie Liebe.** Ein Springersprung zwischen den Königen.',
    '**L** again.': 'Wieder das **L**.',
    '**Side check.** Down a row.': '**Seitenschach.** Eine Reihe zurück.',
    '**Rook switches sides.** Same box, zero risk.': '**Der Turm wechselt die Seite.** Gleicher Kasten, null Risiko.',
    '**Hand over the move.** He has to walk into it.': '**Gib den Zug ab.** Er muss selbst hineinlaufen.',
    "**L** move's back on.": 'Der **L**-Zug ist wieder da.',
    '**Side check.** One row left.': '**Seitenschach.** Noch eine Reihe.',
    '**Cut it off first.** Which rank can your rook seal?':
      '**Schneide ihn zuerst ab.** Welche Reihe kann dein Turm sperren?',
    '**Bring your king in.** Toward the box.': '**Hol deinen König heran.** Richtung Kasten.',
    "**Make the L.** A knight's jump from his king.": '**Mach das L.** Einen Springersprung von seinem König entfernt.',
    'Kg6. **Face-off. Opposition.** You know what comes next.':
      'Kg6. **Duell. Opposition.** Du weißt, was als Nächstes kommt.',
    'FACE-OFF': 'DUELL',
    '**Kings face to face.** Time for the side check.':
      '**Die Könige Auge in Auge.** Zeit für das Seitenschach.',
    "Kb7. **Your rook's attacked.**": 'Kb7. **Dein Turm wird angegriffen.**',
    ATTACKED: 'ANGEGRIFFEN',
    "**Rook's attacked.** Slide it along the same line, far away.":
      '**Der Turm wird angegriffen.** Lass ihn auf derselben Linie weit weggleiten.',
    "Kc7. **He's making the L now.** No L move for you.":
      'Kc7. **Jetzt macht er das L.** Kein L-Zug für dich.',
    '**No L move.** Shift the rook one square. Hand over the move.':
      '**Kein L-Zug.** Verschieb den Turm um ein Feld. Gib den Zug ab.',
    'Kb7. **Face-off. Opposition.**': 'Kb7. **Duell. Opposition.**',
    'Kb8. **Face-off.** Last row.': 'Kb8. **Duell.** Letzte Reihe.',
    '**Finish it.** Side check on the last row.': '**Mach es fertig.** Seitenschach auf der letzten Reihe.',
    '**Rg8#.** No script on the board. **Your technique.**':
      '**Rg8#.** Kein Drehbuch auf dem Brett. **Deine eigene Technik.**',
    'Repeat Lesson': 'Lektion wiederholen',
    'You mastered the rook mate today. Come back tomorrow for the next lesson!':
      'Heute hast du das Turmmatt gemeistert. Komm morgen zur nächsten Lektion wieder!',
  },

  // Lessons 2 Day 31 - prva zavrsna provera
  'l2-d31-graduation-test-1': {
    'Graduation 2.0: Test 1': 'Abschlussprüfung 2.0: Test 1',
    'Graduation 2.0 · Test 1': 'Abschlussprüfung 2.0 · Test 1',
    'Graduation Test 1 of 2': 'Abschlussprüfung: Test 1 von 2',
    'Everything from Course 2 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.':
      'Alles aus Kurs 2 bisher, in einem Test. **Fünfzehn Fragen**, gemischt aus Zügen auf dem Brett und Quiz. Erreiche **60 %**, um zum letzten Test weiterzukommen.',
    'Start test': 'Test starten',
    'Smothered mate': 'Ersticktes Matt',
    'What actually makes a mate **smothered**?': 'Was macht ein Matt eigentlich **erstickt**?',
    'Two rooks mate the king': 'Zwei Türme setzen den König matt',
    'Its own pieces block every escape': 'Seine eigenen Figuren versperren jede Flucht',
    "The king hasn't moved yet": 'Der König hat noch nicht gezogen',
    "Right. **Its own pieces box it in.** That's why a knight can mate from a square the king can't even touch.":
      'Richtig. **Seine eigenen Figuren sperren ihn ein.** Deshalb kann ein Springer von einem Feld aus mattsetzen, das der König nicht einmal erreichen kann.',
    "Smothered mate means **the king's own pieces trap it** with no legal escape square. Then a knight mates from right next to it.":
      'Ersticktes Matt heißt: **Die eigenen Figuren des Königs halten ihn gefangen**, ohne legales Fluchtfeld. Dann setzt ein Springer direkt daneben matt.',
    "The king's already smothered by its own pieces. **Find mate in one.**":
      'Der König ist schon von seinen eigenen Figuren erstickt. **Finde das Matt in einem Zug.**',
    'Not mate yet. **The rook and both pawns already block every escape square.** Your knight just needs the right square.':
      'Noch kein Matt. **Der Turm und beide Bauern versperren schon jedes Fluchtfeld.** Dein Springer braucht nur das richtige Feld.',
    "**Nf7#.** No square to run, nothing to block with. **That's smothered mate.**":
      '**Nf7#.** Kein Fluchtfeld, nichts zum Dazwischenziehen. **Das ist ersticktes Matt.**',
    'Outside passed pawn': 'Entfernter Freibauer',
    "White's a-pawn has nothing left in front of it. **Win or Draw?**":
      'Vor dem weißen a-Bauern steht nichts mehr. **Gewinn oder Remis?**',
    Win: 'Gewinn',
    Draw: 'Remis',
    "Right. **Win.** That a-pawn has nobody left to stop it, and **chasing it costs Black's king everything.**":
      'Richtig. **Gewinn.** Diesen a-Bauern kann niemand mehr aufhalten, und **ihm hinterherzulaufen, kostet den schwarzen König alles.**',
    "This is a **Win**. Count Black's king's round trip to stop the a-pawn. **By the time it gets back, White's king has already cleaned up.**":
      'Das ist ein **Gewinn**. Zähl den Hin- und Rückweg des schwarzen Königs, um den a-Bauern aufzuhalten. **Bis er zurück ist, hat der weiße König schon aufgeräumt.**',
    'Same shape as the last position. **Win or Draw?**': 'Gleiche Form wie die letzte Stellung. **Gewinn oder Remis?**',
    'Right. **Draw.** Both pawns are stuck facing each other. **No outside passed pawn** to pull a king away.':
      'Richtig. **Remis.** Beide Bauern blockieren sich gegenseitig. **Kein entfernter Freibauer**, der einen König weglocken könnte.',
    "This is a **Draw**. Neither pawn is passed, so **there's nothing to decoy either king with.**":
      'Das ist **Remis**. Keiner der beiden Bauern ist ein Freibauer, also **gibt es nichts, womit man einen der Könige weglocken könnte.**',
    'Pawn race': 'Bauernrennen',
    '**Black to move.** Count the moves to promotion for both pawns. Who wins the race?':
      '**Schwarz am Zug.** Zähl für beide Bauern die Züge bis zur Umwandlung. Wer gewinnt das Rennen?',
    White: 'Weiß',
    Black: 'Schwarz',
    'Right. **Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything.':
      'Richtig. **Remis.** Schwarz macht zuerst eine Dame, und Weiß **gleich danach**. Mit beiden Damen auf dem Brett kann niemand etwas erzwingen.',
    "It's a **Draw**. Black does queen first. **Counting tells you who queens first. Not who wins.** White queens right after.":
      'Es ist **Remis**. Schwarz macht zwar zuerst eine Dame. **Zählen sagt dir, wer zuerst eine Dame macht. Nicht, wer gewinnt.** Weiß macht gleich danach eine Dame.',
    'Passed pawn': 'Freibauer',
    'A pawn is **passed** when...': 'Ein Bauer ist ein **Freibauer**, wenn...',
    "It's on the 6th rank": 'er auf der 6. Reihe steht',
    "It's defended by a pawn": 'er von einem Bauern gedeckt wird',
    'No enemy pawn ahead on its file or the files next to it':
      'kein gegnerischer Bauer vor ihm auf seiner Linie oder den Nachbarlinien steht',
    'Right. **Check its own file and both neighbors.** Nothing there, nothing stops it.':
      'Richtig. **Prüf seine eigene Linie und beide Nachbarlinien.** Steht da nichts, hält ihn nichts auf.',
    "A pawn is passed when **no enemy pawn on its file or either neighboring file** can block or capture it. Rank and support don't matter.":
      'Ein Bauer ist ein Freibauer, wenn **kein gegnerischer Bauer auf seiner Linie oder den Nachbarlinien** ihn blockieren oder schlagen kann. Reihe und Deckung spielen keine Rolle.',
    '**Black to move.** You know this pawn is passed. Now push it home. Tip: **look for a move that gives check first.**':
      '**Schwarz am Zug.** Du weißt, dass dieser Bauer ein Freibauer ist. Jetzt bring ihn durch. Tipp: **Such zuerst einen Zug, der Schach gibt.**',
    "That doesn't give check. **White gets time to deal with the a-pawn.** A move that forces the king to react buys the pawn its tempo.":
      'Das ist kein Schach. **Weiß bekommt Zeit, sich um den a-Bauern zu kümmern.** Ein Zug, auf den der König reagieren muss, verschafft dem Bauern sein Tempo.',
    "**Rxa1.** The pawn cost White its rook. **That's the tempo paying off.**":
      '**Rxa1.** Der Bauer hat Weiß den Turm gekostet. **So zahlt sich das Tempo aus.**',
    "**Rb1+.** Check first. **White's king has to answer you.**":
      '**Rb1+.** Zuerst Schach. **Der weiße König muss dir antworten.**',
    '**Push the pawn.** Your rook already covers a1.': '**Zieh den Bauern vor.** Dein Turm deckt schon a1.',
    '**Take back on a1.**': '**Schlag auf a1 zurück.**',
    'Pawn islands': 'Bauerninseln',
    'How many **pawn islands** does White have?': 'Wie viele **Bauerninseln** hat Weiß?',
    'Right. **3.** a2, c2 and e2, each cut off by an empty file.':
      'Richtig. **3.** a2, c2 und e2, jeder durch eine leere Linie abgeschnitten.',
    "It's **3**. Every White pawn here is cut off from the others by a gap. **Check each one.**":
      'Es sind **3**. Jeder weiße Bauer ist hier durch eine Lücke von den anderen abgeschnitten. **Prüf jeden einzeln.**',
    "Same idea, Black's side this time. How many **pawn islands** does Black have?":
      'Gleiche Idee, diesmal für Schwarz. Wie viele **Bauerninseln** hat Schwarz?',
    'Right. **3.** a7-b7, d7-e7, and h7 on its own.': 'Richtig. **3.** a7–b7, d7–e7 und h7 allein.',
    "It's **3**. Find every empty file between Black's pawns. **There's more than one gap.**":
      'Es sind **3**. Finde jede leere Linie zwischen den schwarzen Bauern. **Es gibt mehr als eine Lücke.**',
    'Discovered attack': 'Abzugsangriff',
    'In a discovered attack, **the piece that moves...**': 'Bei einem Abzugsangriff **kann die ziehende Figur...**',
    'Must give check': 'muss Schach geben',
    'Can do anything it wants': 'kann tun, was sie will',
    'Must capture something': 'muss etwas schlagen',
    'Right. **The moving piece is free to do its own thing.** The danger is the piece that was waiting behind it.':
      'Richtig. **Die ziehende Figur kann tun, was sie will.** Die Gefahr ist die Figur, die dahinter gewartet hat.',
    'The piece that moves **can do anything at all**. The real attack comes from the piece it was blocking.':
      'Die ziehende Figur **kann überhaupt alles tun**. Der echte Angriff kommt von der Figur, die sie blockiert hat.',
    "Your knight is standing right in your own bishop's way. **Find White's best move.**":
      'Dein Springer steht deinem eigenen Läufer direkt im Weg. **Finde den besten Zug für Weiß.**',
    "Look at the knight on d4. **It's blocking your own bishop's diagonal.** What happens when it steps aside and grabs something on the way?":
      'Schau dir den Springer auf d4 an. **Er blockiert die Diagonale deines eigenen Läufers.** Was passiert, wenn er zur Seite geht und dabei etwas schlägt?',
    '**Nxa7.** Two rooks attacked, one saved. **The other one is yours.**':
      '**Nxa7.** Zwei Türme angegriffen, einer gerettet. **Der andere gehört dir.**',
    '**Nxc6.** The bishop hits the rook on e5, and **the knight hits a7.**':
      '**Nxc6.** Der Läufer greift den Turm auf e5 an, und **der Springer greift a7 an.**',
    'The rook on e5 got away. **Which rook is still hanging?**':
      'Der Turm auf e5 ist entkommen. **Welcher Turm hängt noch?**',
    'Discovered check': 'Abzugsschach',
    "Your knight is sitting between your rook and the black king. **Find White's best move.**":
      'Dein Springer steht zwischen deinem Turm und dem schwarzen König. **Finde den besten Zug für Weiß.**',
    "The knight on e5 is **in your own rook's way** on the e-file. What happens when it steps off, picking something up too?":
      'Der Springer auf e5 **steht deinem eigenen Turm im Weg** auf der e-Linie. Was passiert, wenn er wegzieht und dabei auch etwas mitnimmt?',
    '**Knight safe from the b7 pawn.** Discovered check, **a whole piece up.**':
      '**Springer sicher vor dem Bauern auf b7.** Abzugsschach, **eine ganze Figur mehr.**',
    '**Nxc6+.** Bishop gone, and **the rook checks down the open e-file.**':
      '**Nxc6+.** Läufer weg, und **der Turm gibt Schach auf der offenen e-Linie.**',
    'Your knight on c6 is attacked by the b7 pawn. **Get it to a safe square.**':
      'Dein Springer auf c6 wird vom Bauern auf b7 angegriffen. **Bring ihn auf ein sicheres Feld.**',
    'Double check': 'Doppelschach',
    'Why can a double check **never be blocked or captured away**?':
      'Warum kann man ein Doppelschach **nie durch Dazwischenziehen oder Schlagen abwehren**?',
    'Two checkers. One move stops only one': 'Zwei Figuren geben Schach. Ein Zug stoppt nur eine',
    "The king's on the back rank": 'Der König steht auf der Grundreihe',
    'Only a queen and knight can do it': 'Nur Dame und Springer können das',
    'Right. **One move blocks one line, or captures one piece.** Never both. The king has to move.':
      'Richtig. **Ein Zug blockiert eine Linie oder schlägt eine Figur.** Nie beides. Der König muss ziehen.',
    '**Two separate pieces attack at once.** Block or capture one, and the other checker is still there.':
      '**Zwei verschiedene Figuren greifen gleichzeitig an.** Blockst oder schlägst du eine, gibt die andere weiter Schach.',
    'Your knight on e4 blocks your own rook. **It can also jump somewhere that attacks the king directly.** Find the move.':
      'Dein Springer auf e4 blockiert deinen eigenen Turm. **Er kann auch auf ein Feld springen, von dem er den König direkt angreift.** Finde den Zug.',
    'This needs a square that does two things at once: **attacks the king itself, and clears the e-file** for your rook.':
      'Du brauchst ein Feld, das zwei Dinge gleichzeitig schafft: **selbst den König angreifen und die e-Linie** für deinen Turm freimachen.',
    "**Nxh5.** Bishop and rook back for one knight. **That's what a double check buys.**":
      '**Nxh5.** Läufer und Turm für einen Springer. **Das bringt ein Doppelschach ein.**',
    '**Nxf6+.** Double check. **The king has to move.**': '**Nxf6+.** Doppelschach. **Der König muss ziehen.**',
    'The king moved. **What can your knight grab now?**':
      'Der König hat gezogen. **Was kann sich dein Springer jetzt schnappen?**',
    'Attackers vs defenders': 'Angreifer gegen Verteidiger',
    'White plays **Nxd5**. Count the attackers and defenders on d5. **Good move or bad?**':
      'Weiß spielt **Nxd5**. Zähl die Angreifer und Verteidiger auf d5. **Guter oder schlechter Zug?**',
    Good: 'Gut',
    Bad: 'Schlecht',
    'Right. **3 attackers** on d5 (Nc3, the c4 pawn, Qd1) against **2 defenders** (Nf6, Qd8). One extra attacker wins the pawn.':
      'Richtig. **3 Angreifer** auf d5 (Nc3, der Bauer auf c4, Qd1) gegen **2 Verteidiger** (Nf6, Qd8). Ein Angreifer mehr gewinnt den Bauern.',
    "It's **good**. Count again: **3 attackers** on d5, only **2 defenders**. More attackers than defenders wins material.":
      'Er ist **gut**. Zähl nochmal: **3 Angreifer** auf d5, nur **2 Verteidiger**. Mehr Angreifer als Verteidiger gewinnt Material.',
    'Test 1 passed': 'Test 1 bestanden',
    'On to the final one.': 'Weiter zum letzten.',
    'Start Test 2': 'Test 2 starten',
    'Not quite': 'Noch nicht ganz',
    'You need **60%** to move on. **Give it another run.**':
      'Du brauchst **60 %**, um weiterzukommen. **Versuch es nochmal.**',
  },

  // Lessons 2 Day 32 - druga zavrsna provera
  'l2-d32-graduation-test-2': {
    'Graduation 2.0: Test 2 (Final)': 'Abschlussprüfung 2.0: Test 2 (der letzte)',
    'Graduation 2.0 · Final': 'Abschlussprüfung 2.0 · Finale',
    'Graduation Test 2 of 2: Final': 'Abschlussprüfung: Test 2 von 2, der letzte',
    '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 2.':
      '**Der letzte.** Noch fünfzehn Fragen, gemischt aus Zügen auf dem Brett und Quiz. Schaffst du **60 %**, hast du Kurs 2 abgeschlossen.',
    'Start test': 'Test starten',
    'Double attack': 'Doppelangriff',
    'A **double attack** is...': 'Ein **Doppelangriff** ist...',
    'Two checks in a row': 'zwei Schachs hintereinander',
    'One move, two threats': 'ein Zug, zwei Drohungen',
    'Two pieces hitting one square': 'zwei Figuren, die ein Feld angreifen',
    'Right. **One move, two threats.** The defender only saves one.':
      'Richtig. **Ein Zug, zwei Drohungen.** Der Verteidiger rettet nur eine.',
    "It's **one move that creates two threats** at once. The defender can only answer one.":
      'Es ist **ein Zug, der zwei Drohungen** gleichzeitig schafft. Der Verteidiger kann nur auf eine antworten.',
    'Your knight on e4 can **check the king and attack something valuable** from the same square. Find the move.':
      'Dein Springer auf e4 kann vom selben Feld aus **dem König Schach geben und etwas Wertvolles angreifen**. Finde den Zug.',
    'Look for a knight move that **checks the king on a6** and, from that same square, **hits the rook on e6**.':
      'Such einen Springerzug, der **dem König auf a6 Schach gibt** und vom selben Feld aus **den Turm auf e6 angreift**.',
    "**Nxe6.** The rook falls. **That's a double attack.**": '**Nxe6.** Der Turm fällt. **Das ist ein Doppelangriff.**',
    '**Nc5+.** Check first. **The king has to move.**': '**Nc5+.** Zuerst Schach. **Der König muss ziehen.**',
    'The king moved. **Now take what you were attacking.**':
      'Der König hat gezogen. **Jetzt schlag, was du angegriffen hast.**',
    'Mate in two': 'Matt in zwei Zügen',
    "Find **mate in 2**. What's White's first move?": 'Finde das **Matt in 2**. Was ist der erste Zug von Weiß?',
    'Your knight on g5 already eyes h7. **What if your queen takes that pawn too?**':
      'Dein Springer auf g5 zielt schon auf h7. **Was, wenn deine Dame diesen Bauern auch schlägt?**',
    '**Qh8#.** Mate in two.': '**Qh8#.** Matt in zwei Zügen.',
    '**Qxh7+.** One square for the king.': '**Qxh7+.** Ein Feld für den König.',
    'The king went to f8. **Your queen mates next move.**':
      'Der König ist nach f8 gegangen. **Deine Dame setzt im nächsten Zug matt.**',
    'Look for a knight move that **checks the king and takes away its best escape square**.':
      'Such einen Springerzug, der **dem König Schach gibt und ihm sein bestes Fluchtfeld nimmt**.',
    '**Qh1#.** Mate in two.': '**Qh1#.** Matt in zwei Zügen.',
    '**Ne7+.** The king is pushed to the edge.': '**Ne7+.** Der König wird an den Rand gedrängt.',
    'The king is on the h-file. **Your queen mates next move.**':
      'Der König steht auf der h-Linie. **Deine Dame setzt im nächsten Zug matt.**',
    Deflection: 'Ablenkung',
    '**Deflection** means...': '**Ablenkung** bedeutet...',
    'Luring the king with a pawn': 'den König mit einem Bauern weglocken',
    'Attacking through a blocker': 'durch eine blockierende Figur hindurch angreifen',
    'Forcing a defender off its post': 'einen Verteidiger von seinem Posten zwingen',
    'Right. **Force the defender off its post**, then take what it was guarding.':
      'Richtig. **Zwing den Verteidiger von seinem Posten weg**, dann schlag, was er bewacht hat.',
    'Deflection **forces a defender away** from what it guards, usually with a check. Pawn bait is decoy. Through a blocker is x-ray.':
      'Ablenkung **zwingt einen Verteidiger weg** von dem, was er bewacht, meist mit einem Schach. Ein Bauer als Köder ist der Köder. Durch eine blockierende Figur hindurch ist der Röntgenangriff.',
    "**Black to move.** Your queen stares at White's queen on d4, and **something guards d4**. Find the move.":
      '**Schwarz am Zug.** Deine Dame zielt auf die weiße Dame auf d4, und **etwas deckt d4**. Finde den Zug.',
    "Find the check that **pulls away the one piece guarding d4**. It's a rook.":
      'Finde das Schach, das **die eine Figur weglockt, die d4 deckt**. Es ist ein Turm.',
    '**Qxd4.** d4 lost its only guard. **The queen falls.**':
      '**Qxd4.** d4 hat seinen einzigen Wächter verloren. **Die Dame fällt.**',
    '**Re1+.** The rook on d1 has to take.': '**Re1+.** Der Turm auf d1 muss schlagen.',
    'The d1 rook is gone from d4. **Take the queen.**': 'Der Turm von d1 deckt d4 nicht mehr. **Schlag die Dame.**',
    Decoy: 'Köder',
    'A **decoy** move...': 'Ein **Köderzug**...',
    'Offers bait while the real win happens elsewhere':
      'bietet einen Köder an, während der echte Sieg woanders passiert',
    'Checks a defender off its square': 'schacht einen Verteidiger von seinem Feld weg',
    'Counts attackers and defenders': 'zählt Angreifer und Verteidiger',
    "Right. **Let them take the bait.** That's the point, not a mistake.":
      'Richtig. **Lass sie den Köder schlucken.** Das ist der Sinn, kein Fehler.',
    'A decoy **offers something tempting on purpose**. The real win happens elsewhere while they collect it.':
      'Ein Köder **bietet absichtlich etwas Verlockendes an**. Der echte Sieg passiert woanders, während der Gegner ihn einsammelt.',
    'Decoy pawn': 'Köderbauer',
    'Which White move **only draws** instead of winning? **Tap it, or play it on the board.**':
      'Welcher Zug von Weiß **führt nur zum Remis** statt zum Sieg? **Tipp ihn an oder spiel ihn auf dem Brett.**',
    'Right. **a6.** bxa6 just trades your extra pawn away. **That pawn was never in danger.**':
      'Richtig. **a6.** bxa6 tauscht einfach deinen Mehrbauern weg. **Dieser Bauer war nie in Gefahr.**',
    "It's **a6**. bxa6 trades the a-pawn off for nothing. **Leave it alone** and almost anything else wins.":
      'Es ist **a6**. bxa6 tauscht den a-Bauern für nichts ab. **Lass ihn in Ruhe**, und fast alles andere gewinnt.',
    'X-ray attack': 'Röntgenangriff',
    'An **x-ray attack** means...': 'Ein **Röntgenangriff** bedeutet...',
    'Check from far away': 'Schach aus großer Entfernung',
    'Rooks defending each other': 'Türme, die sich gegenseitig decken',
    'Right. **The attack was already there, just blocked.** Force the blocker onto that square.':
      'Richtig. **Der Angriff war schon da, nur blockiert.** Zwing die blockierende Figur auf dieses Feld.',
    'X-ray is an attack **already lined up behind a blocker**. A forcing move clears the way.':
      'Ein Röntgenangriff ist ein Angriff, **der schon hinter einer blockierenden Figur aufgereiht ist**. Ein erzwingender Zug macht den Weg frei.',
    "Your rook on b8 aims down the 8th rank, **blocked only by Black's rook**. Find White's best move.":
      'Dein Turm auf b8 zielt die 8. Reihe entlang, **nur vom schwarzen Turm blockiert**. Finde den besten Zug für Weiß.',
    "Find a check that **forces Black's rook onto the square** your rook is already aiming at.":
      'Finde ein Schach, das **den schwarzen Turm auf das Feld zwingt**, auf das dein Turm schon zielt.',
    "**Rxe8#.** Black's rook stepped right into your rook's line. **Mate.**":
      '**Rxe8#.** Der schwarze Turm ist direkt in die Linie deines Turms gezogen. **Matt.**',
    '**Qe8+.** Black has one answer.': '**Qe8+.** Schwarz hat nur eine Antwort.',
    'The rook took on e8. **Your rook on b8 is aiming right at it.**':
      'Der Turm hat auf e8 geschlagen. **Dein Turm auf b8 zielt direkt auf ihn.**',
    'Rook mate': 'Turmmatt',
    'Rook mate technique: **kings face to face**, one square apart. What do you do?':
      'Technik des Turmmatts: **Die Könige stehen Auge in Auge**, ein Feld dazwischen. Was machst du?',
    'Side check with the rook': 'Seitenschach mit dem Turm',
    'Step your king back': 'Den König zurückziehen',
    'Trade the rook off': 'Den Turm abtauschen',
    'Right. **The side check is what makes progress.** It pushes the king down a row.':
      'Richtig. **Das Seitenschach bringt den Fortschritt.** Es drängt den König eine Reihe zurück.',
    "Kings face to face means **side check**. That's what pushes the king down a row.":
      'Könige Auge in Auge heißt **Seitenschach**. Das drängt den König eine Reihe zurück.',
    "The enemy king **attacks your rook** while it's cutting off a line. What now?":
      'Der gegnerische König **greift deinen Turm an**, während er eine Linie absperrt. Was jetzt?',
    'Move it to another file': 'Ihn auf eine andere Linie ziehen',
    'Trade it off': 'Ihn abtauschen',
    'Slide it to the far end of its line': 'Ihn ans andere Ende seiner Linie ziehen',
    "Right. **Same cut-off, zero risk.** The box doesn't move an inch.":
      'Richtig. **Gleiche Sperre, null Risiko.** Der Kasten bewegt sich keinen Millimeter.',
    'Slide it to the **far end of the same line**. Same cut-off, and the king never catches it.':
      'Zieh ihn ans **andere Ende derselben Linie**. Gleiche Sperre, und der König holt ihn nie ein.',
    Stalemate: 'Patt',
    'True or false: the lone king on the edge, **zero legal moves, not in check**, is a win.':
      'Wahr oder falsch: Der einzelne König am Rand, **kein legaler Zug, nicht im Schach**, ist ein Sieg.',
    "True. That's checkmate": 'Wahr. Das ist Schachmatt',
    "False. That's stalemate": 'Falsch. Das ist Patt',
    'Right. **No check plus no moves is stalemate.** Leave the king a move until the mating one.':
      'Richtig. **Kein Schach und kein Zug ist Patt.** Lass dem König einen Zug bis zum Mattzug.',
    "It's **false**. Zero moves without check is **stalemate, a draw**. A won position, thrown away.":
      'Das ist **falsch**. Kein Zug ohne Schach ist **Patt, also Remis**. Eine gewonnene Stellung, verschenkt.',
    'Deliver the mate': 'Setz matt',
    'Your king on b6, rook on g7, his king **boxed in on b8**. **Finish it.**':
      'Dein König auf b6, Turm auf g7, sein König **auf b8 eingesperrt**. **Mach es fertig.**',
    "The king's already boxed in on the back rank. **Your rook just needs to get onto that rank.**":
      'Der König ist schon auf der Grundreihe eingesperrt. **Dein Turm muss nur auf diese Reihe.**',
    "**Rg8#.** Check along the back rank, and your king covers the rest. **That's the technique.**":
      '**Rg8#.** Schach entlang der Grundreihe, und dein König deckt den Rest. **Das ist die Technik.**',
    'Name the tactic': 'Nenne die Taktik',
    "A forcing move makes a defender step **onto the exact square** another of your pieces was already attacking. What's it called?":
      'Ein erzwingender Zug lässt einen Verteidiger **genau auf das Feld** ziehen, das eine andere deiner Figuren schon angegriffen hat. Wie heißt das?',
    'Right. **X-ray.** The attack was already there, hidden behind the blocker.':
      'Richtig. **Röntgenangriff.** Der Angriff war schon da, versteckt hinter der blockierenden Figur.',
    "It's **x-ray**. Your piece was **already lined up behind the blocker** the whole time.":
      'Das ist der **Röntgenangriff**. Deine Figur stand die ganze Zeit **schon hinter der blockierenden Figur bereit**.',
    'Test 2 passed': 'Test 2 bestanden',
    '**Go finish Test 1** to graduate.': '**Mach Test 1 fertig**, um den Kurs abzuschließen.',
    'Not quite': 'Noch nicht ganz',
    'You need **60%** to pass. **Run it back.**': 'Du brauchst **60 %** zum Bestehen. **Nochmal von vorn.**',
    'Level 2 Graduate': 'Stufe 2 abgeschlossen',
    '**Course 2 complete.** Tactics, endgames, the rook mate. All of it, on the board.':
      '**Kurs 2 abgeschlossen.** Taktik, Endspiele, das Turmmatt. Alles direkt auf dem Brett.',
  },
  'l3-d1-removing-the-defender': {
    'Removing the Defender': 'Den Verteidiger ausschalten',
    'Lesson complete.': 'Lektion geschafft.',
    'The piece defending the prize is rarely safe itself. **Deal with it first.**':
      'Die Figur, die die Beute verteidigt, ist selten selbst sicher. **Kümmere dich zuerst um sie.**',
    'Removing the defender': 'Den Verteidiger ausschalten',
    "Before you grab the prize, check **who's guarding it**. Deal with the defender first. **The prize isn't going anywhere.**":
      'Bevor du dir die Beute schnappst, schau, **wer sie deckt**. Kümmere dich zuerst um den Verteidiger. **Die Beute läuft dir nicht weg.**',
    Start: 'Start',
    '**Bb5+.** Check on the diagonal. **Whatever answers it stops guarding something.**':
      '**Bb5+.** Schach auf der Diagonale. **Was auch immer es abwehrt, deckt danach etwas nicht mehr.**',
    'He answered the check. **Now find what is loose.**':
      'Er hat das Schach abgewehrt. **Jetzt finde, was ungedeckt ist.**',
    '**Something is loose now.** Take it.':
      '**Jetzt ist etwas ungedeckt.** Schlag es.',
    'Not that. **Find the piece with no guard.**':
      'Nicht das. **Finde die Figur ohne Deckung.**',
    '**Take what blocked the check.**':
      '**Schlag, was das Schach abgeblockt hat.**',
    '**That works too.** The check forced White to give up a guard, and **the material fell.**':
      '**Das geht auch.** Das Schach hat Weiß gezwungen, einen Verteidiger aufzugeben, und **das Material ist gefallen.**',
    'Worked example': 'Durchgespieltes Beispiel',
    "Watch this one first. **White's king is the only defender of the rook on e1.** Hit the king with check, and **the rook loses its guard.** Follow the arrow.":
      'Schau dir zuerst dieses an. **Der weiße König ist der einzige Verteidiger des Turms auf e1.** Gib dem König Schach, und **der Turm verliert seine Deckung.** Folge dem Pfeil.',
    DEFENDER: 'VERTEIDIGER',
    PRIZE: 'BEUTE',
    ATTACKER: 'ANGREIFER',
    CHECK: 'SCHACH',
    '**Rxe1+ Kxe1** just trades rooks. **Hit the defender instead**, and the rook falls with nothing traded.':
      '**Rxe1+ Kxe1** tauscht nur die Türme. **Greif stattdessen den Verteidiger an**, und der Turm fällt, ohne dass etwas getauscht wird.',
    "Look at what defends White's rook on e1. **Then look at what you can throw at it.**":
      'Schau, was den weißen Turm auf e1 verteidigt. **Dann schau, was du darauf werfen kannst.**',
    'Not that. **Follow the arrow: Bxg2+.**':
      'Nicht das. **Folge dem Pfeil: Bxg2+.**',
    '**Bxg2+.**': '**Bxg2+.**',
    'The king took the bishop. **e1 has no guard now.**':
      'Der König hat den Läufer geschlagen. **e1 ist jetzt ungedeckt.**',
    '**Nothing guards e1.** Take it.': '**Nichts deckt e1.** Schlag ihn.',
    'Not that. **Take the rook.**': 'Das nicht. **Schlag den Turm.**',
    '**Rook takes on e1.**': '**Der Turm schlägt auf e1.**',
    'PRIZE!': 'BEUTE!',
    '**Bxg2+.** The king is the only thing guarding the rook on e1. **Now it has to move.**':
      '**Bxg2+.** Der König ist das Einzige, was den Turm auf e1 deckt. **Jetzt muss er ziehen.**',
    "**A whole rook.** The king was the rook's only defender. **Chase the defender away, then take the prize.** Your turn from here.":
      '**Ein ganzer Turm.** Der König war der einzige Verteidiger des Turms. **Vertreib den Verteidiger, dann nimm die Beute.** Ab hier bist du dran.',
    'Pull the first thread': 'Zieh am ersten Faden',
    '**White to move.** Win material.': '**Weiß am Zug.** Gewinne Material.',
    'One knight guards the bishop. **The other knight guards that knight.** Pull the first thread.':
      'Ein Springer deckt den Läufer. **Der andere Springer deckt diesen Springer.** Zieh am ersten Faden.',
    'Not that. **A chain of defenders on the queenside.** Pull the first thread.':
      'Nicht das. **Eine Kette von Verteidigern am Damenflügel.** Zieh am ersten Faden.',
    '**Nxb4.**': '**Nxb4.**',
    'He took back with the c6 knight. **Look at what it stopped guarding.**':
      'Er hat mit dem c6-Springer zurückgeschlagen. **Schau, was er jetzt nicht mehr deckt.**',
    '**Nothing guards e7 now.**': '**Jetzt deckt nichts mehr e7.**',
    'Not that. **The knight on e7 is loose.**':
      'Nicht das. **Der Springer auf e7 ist ungedeckt.**',
    '**Rook takes on e7.**': '**Der Turm schlägt auf e7.**',
    '**Nxb4.** If the c6 knight takes back, **it stops guarding e7.**':
      '**Nxb4.** Wenn der c6-Springer zurückschlägt, **deckt er e7 nicht mehr.**',
    "**Bishop and knight for one knight.** If he hadn't taken back, **you'd still have the bishop for free.**":
      '**Läufer und Springer für einen Springer.** Hätte er nicht zurückgeschlagen, **hättest du den Läufer trotzdem umsonst.**',
    'Not that. **One knight guards the bishop, the other guards that knight.** Pull the first thread.':
      'Nicht das. **Ein Springer deckt den Läufer, der andere deckt diesen Springer.** Zieh am ersten Faden.',
    'Win the queen': 'Gewinne die Dame',
    '**White to move.** Win the queen.': '**Weiß am Zug.** Gewinne die Dame.',
    '**Qxf8+ is a straight queen trade.** Nothing extra. Find what guards f8 and move that first.':
      '**Qxf8+ ist ein bloßer Damentausch.** Nichts extra. Finde, was f8 deckt, und zieh das zuerst weg.',
    "Something guards Black's queen right now. **Move that something, not your queen.**":
      'Gerade deckt etwas die schwarze Dame. **Zieh dieses Etwas, nicht deine Dame.**',
    "Not that. **Something guards Black's queen.** Move that, not your queen.":
      'Nicht das. **Etwas deckt die schwarze Dame.** Zieh das, nicht deine Dame.',
    '**Bh7+.**': '**Bh7+.**',
    'The king moved. **f8 has no guard.**':
      'Der König hat gezogen. **f8 ist ungedeckt.**',
    '**Nothing guards f8 now.**': '**Jetzt deckt nichts mehr f8.**',
    'Not that. **Take the queen.**': 'Nicht das. **Schlag die Dame.**',
    '**Queen takes on f8.**': '**Die Dame schlägt auf f8.**',
    '**Bh7+.** The king was the only guard on f8. **Takes the bishop or steps aside, f8 is left alone.**':
      '**Bh7+.** Der König war der einzige Wächter von f8. **Ob er den Läufer schlägt oder ausweicht, f8 bleibt allein.**',
    '**A free queen.** One check pulled the guard off its post.':
      '**Eine Dame umsonst.** Ein Schach hat den Verteidiger von seinem Posten gerissen.',
    "Not that. **Something guards Black's queen right now.** Move that something, not your queen.":
      'Nicht das. **Gerade deckt etwas die schwarze Dame.** Zieh dieses Etwas, nicht deine Dame.',
    'Give something first': 'Gib zuerst etwas her',
    "**White to move.** Win the queen. **You'll have to give something up first.**":
      '**Weiß am Zug.** Gewinne die Dame. **Du musst zuerst etwas hergeben.**',
    '**Qxd5 Rxd5** is just a queen trade, and Black stays 2 pawns up. **The rook on d8 is the only defender.** Remove it first.':
      '**Qxd5 Rxd5** ist nur ein Damentausch, und Schwarz bleibt 2 Bauern vorn. **Der Turm auf d8 ist der einzige Verteidiger.** Schalte ihn zuerst aus.',
    "The rook on d8 is the queen's only defender. **Make it leave, even at a cost.**":
      'Der Turm auf d8 ist der einzige Verteidiger der Dame. **Zwing ihn weg, auch wenn es etwas kostet.**',
    "Not that. **The rook on d8 is the queen's only defender.** Remove it first.":
      'Nicht das. **Der Turm auf d8 ist der einzige Verteidiger der Dame.** Schalte ihn zuerst aus.',
    '**Rc8+.**': '**Rc8+.**',
    'He took with the rook. **d5 has no defender now.**':
      'Er hat mit dem Turm geschlagen. **d5 hat jetzt keinen Verteidiger mehr.**',
    '**Nothing guards d5 now.**': '**Jetzt deckt nichts mehr d5.**',
    '**Queen takes on d5.**': '**Die Dame schlägt auf d5.**',
    "**Rc8+.** You offer the rook. **The only piece that can take it is the queen's defender.**":
      '**Rc8+.** Du bietest den Turm an. **Die einzige Figur, die ihn schlagen kann, ist der Verteidiger der Dame.**',
    '**Rook for a queen.** Ka7 instead drops the d8 rook to Rxd8. **Either way, the defender pays.**':
      '**Turm gegen Dame.** Ka7 stattdessen verliert den d8-Turm durch Rxd8. **So oder so zahlt der Verteidiger.**',
    "Not that. **The rook on d8 is the queen's only defender.** Remove it first, even at a cost.":
      'Nicht das. **Der Turm auf d8 ist der einzige Verteidiger der Dame.** Schalte ihn zuerst aus, auch wenn es etwas kostet.',
    'The forced win': 'Der erzwungene Gewinn',
    '**White to move.** Find the forced win.':
      '**Weiß am Zug.** Finde den erzwungenen Gewinn.',
    "Queen trade again. **Same mistake as before, different position.** Your rook can do something the queen can't.":
      'Schon wieder ein Damentausch. **Derselbe Fehler wie vorhin, andere Stellung.** Dein Turm kann etwas, das die Dame nicht kann.',
    "**Something only the rook can do here.** The queen can't.":
      '**Etwas, das hier nur der Turm kann.** Die Dame nicht.',
    'NO ESCAPE': 'KEIN AUSWEG',
    "Not that. **Something only the rook can do here.** The queen can't.":
      'Nicht das. **Etwas, das hier nur der Turm kann.** Die Dame nicht.',
    '**Rh8+.**': '**Rh8+.**',
    'He had to take. **The king just left f8 alone.**':
      'Er musste schlagen. **Der König hat f8 gerade allein gelassen.**',
    '**Take the queen, with check.**': '**Schlag die Dame, mit Schach.**',
    '**Rh8+.** No escape square, nothing to block. **Kxh8 is forced.**':
      '**Rh8+.** Kein Fluchtfeld, nichts zum Dazwischenziehen. **Kxh8 ist erzwungen.**',
    '**Qxf8+, and White is winning.** Same idea as the third puzzle. **This time Black had no choice at all.**':
      '**Qxf8+, und Weiß steht auf Gewinn.** Dieselbe Idee wie in der dritten Aufgabe. **Diesmal hatte Schwarz überhaupt keine Wahl.**',
    'Real example 1': 'Echtes Beispiel 1',
    'Now the real ones': 'Jetzt die echten',
    'Real positions now. **No labels, no arrows.** Find the defender yourself, then take the prize.':
      'Jetzt echte Stellungen. **Keine Beschriftungen, keine Pfeile.** Finde den Verteidiger selbst, dann nimm die Beute.',
    "Let's go": 'Los geht’s',
    '**Rxb4 Bxb4** and your rook is gone. **The bishop guards b4.** Deal with it first.':
      '**Rxb4 Bxb4** und dein Turm ist weg. **Der Läufer deckt b4.** Kümmere dich zuerst um ihn.',
    'The knight on b4 has one guard: **the bishop on e7.**':
      'Der Springer auf b4 hat einen Wächter: **den Läufer auf e7.**',
    'Not that. **What guards the knight on b4?**':
      'Nicht das. **Was deckt den Springer auf b4?**',
    '**Rxe7.**': '**Rxe7.**',
    'He took back. **b4 has no guard now.**':
      'Er hat zurückgeschlagen. **b4 ist jetzt ungedeckt.**',
    '**Nothing guards b4 now.**': '**Jetzt deckt nichts mehr b4.**',
    'Not that. **Take the knight.**': 'Nicht das. **Schlag den Springer.**',
    '**Rook takes on b4.**': '**Der Turm schlägt auf b4.**',
    '**Rxe7.** You give a rook for the bishop. **The knight on b4 just lost its only guard.**':
      '**Rxe7.** Du gibst einen Turm für den Läufer. **Der Springer auf b4 hat gerade seinen einzigen Wächter verloren.**',
    '**Bishop and knight for one rook.** Removing the defender cost you something. **You still came out ahead.**':
      '**Läufer und Springer für einen Turm.** Den Verteidiger auszuschalten hat dich etwas gekostet. **Du stehst trotzdem besser da.**',
    'Real example 2': 'Echtes Beispiel 2',
    '**Nxa7+** wins too. Here, look at **what guards the rook on f7.**':
      '**Nxa7+** gewinnt auch. Schau hier, **was den Turm auf f7 deckt.**',
    'The rook on f7 has one guard: **the knight on d6.**':
      'Der Turm auf f7 hat einen Wächter: **den Springer auf d6.**',
    'Not that. **What guards the rook on f7?**':
      'Nicht das. **Was deckt den Turm auf f7?**',
    '**Rxd6.**': '**Rxd6.**',
    'He took back. **Nothing guards f7 now.**':
      'Er hat zurückgeschlagen. **Jetzt deckt nichts mehr f7.**',
    '**Nothing guards f7 now.** Take it.':
      '**Jetzt deckt nichts mehr f7.** Schlag ihn.',
    'Not that. **Take the rook on f7.**':
      'Nicht das. **Schlag den Turm auf f7.**',
    '**Qxf7.**': '**Qxf7.**',
    '**Rxd6.** The knight was the only guard of f7.':
      '**Rxd6.** Der Springer war der einzige Wächter von f7.',
    '**Knight and rook for your rook.** Remove the guard, then **take what it guarded.**':
      '**Springer und Turm für deinen Turm.** Schalte den Wächter aus, dann **schlag, was er gedeckt hat.**',
  },
  'l3-d2-bodens-mate': {
    "Boden's Mate": 'Bodens Matt',
    'Lesson complete.': 'Lektion geschafft.',
    'Two bishops on crossing diagonals can trap a king completely. **Sometimes they need a sacrifice to clear the last square first.**':
      'Zwei Läufer auf sich kreuzenden Diagonalen können einen König komplett einsperren. **Manchmal brauchen sie vorher ein Opfer, um das letzte Feld freizumachen.**',
    "Boden's mate": 'Bodens Matt',
    'Two bishops on crossing diagonals can box a king in. **Its own pieces block the rest.** Spot the box, then find the move that closes it.':
      'Zwei Läufer auf sich kreuzenden Diagonalen können einen König einsperren. **Seine eigenen Figuren blockieren den Rest.** Erkenne den Kasten, dann finde den Zug, der ihn schließt.',
    Start: 'Start',
    'Worked example': 'Durchgespieltes Beispiel',
    "Watch this one first. **The bishop on d3 covers b1 and c2.** White's own knight and rook block d1 and d2. Check from a3 with the other bishop, and **the king has nowhere to go.** Follow the arrow.":
      'Schau dir zuerst dieses an. **Der Läufer auf d3 deckt b1 und c2.** Der eigene Springer und Turm von Weiß blockieren d1 und d2. Gib mit dem anderen Läufer Schach von a3, und **der König kann nirgendwohin.** Folge dem Pfeil.',
    KING: 'KÖNIG',
    BOX: 'KASTEN',
    COVERED: 'GEDECKT',
    BLOCKED: 'BLOCKIERT',
    ATTACKER: 'ANGREIFER',
    'Follow the arrow: **bishop to a3.**':
      'Folge dem Pfeil: **Läufer nach a3.**',
    'Not that. **Follow the arrow: Ba3#.**':
      'Nicht das. **Folge dem Pfeil: Ba3#.**',
    '**Ba3#.**': '**Ba3#.**',
    "**Ba3#.** One bishop seals the escape squares, the other gives check. **That's Boden's mate.** Your turn from here.":
      '**Ba3#.** Ein Läufer verschließt die Fluchtfelder, der andere gibt Schach. **Das ist Bodens Matt.** Ab hier bist du dran.',
    'Mate in 1': 'Matt in 1',
    '**Black to move.** Find mate in 1.':
      '**Schwarz am Zug.** Finde das Matt in 1.',
    '**Bxd2+** is check, not mate. **Kxd2** gets out.':
      '**Bxd2+** ist Schach, nicht Matt. **Kxd2** entkommt.',
    'Your bishops already box the king in. **The finishing piece does not have to be a bishop.**':
      'Deine Läufer sperren den König schon ein. **Die Figur, die abschließt, muss kein Läufer sein.**',
    'Not mate. **The bishops do the boxing.** Something else can give the check.':
      'Kein Matt. **Die Läufer bauen den Kasten.** Eine andere Figur kann das Schach geben.',
    '**Qxa3#.**': '**Qxa3#.**',
    '**Qxa3#.** The f5 bishop covers b1 and c2. **The queen just delivers the check.** Same box, different finisher.':
      '**Qxa3#.** Der f5-Läufer deckt b1 und c2. **Die Dame gibt nur das Schach.** Derselbe Kasten, eine andere Figur schließt ab.',
    'Not mate. **Your bishops already cover the escape squares.** Something else can give the check.':
      'Kein Matt. **Deine Läufer decken die Fluchtfelder schon.** Eine andere Figur kann das Schach geben.',
    'Mate in 2': 'Matt in 2',
    '**White to move.** Find mate in 2.':
      '**Weiß am Zug.** Finde das Matt in 2.',
    'Your f1 bishop wants **a6**. The b7 pawn guards it. **Remove the guard, even at a cost.**':
      'Dein f1-Läufer will nach **a6**. Der Bauer auf b7 deckt das Feld. **Schalte den Wächter aus, auch wenn es etwas kostet.**',
    GUARD: 'WÄCHTER',
    PRIZE: 'BEUTE',
    'No mate there. **The b7 pawn is the only thing stopping mate.**':
      'Da ist kein Matt. **Der b7-Bauer ist das Einzige, was das Matt verhindert.**',
    '**Rxc6+.**': '**Rxc6+.**',
    'Forced. **a6 is open now.**': 'Erzwungen. **a6 ist jetzt frei.**',
    '**Your f1 bishop can reach a6.**': '**Dein f1-Läufer kann a6 erreichen.**',
    'Not that. **Bishop to a6.**': 'Nicht das. **Läufer nach a6.**',
    '**Ba6#.**': '**Ba6#.**',
    '**Rxc6+.** bxc6 is the only legal reply. **That pulls the pawn off b7.**':
      '**Rxc6+.** bxc6 ist die einzige legale Antwort. **Das zieht den Bauern von b7 weg.**',
    '**Ba6#.** The g3 bishop covers c7 and b8, the a6 bishop gives check. **A rook for mate.**':
      '**Ba6#.** Der g3-Läufer deckt c7 und b8, der a6-Läufer gibt Schach. **Ein Turm für das Matt.**',
    'No mate there. **Something guards the square your bishop needs.**':
      'Da ist kein Matt. **Etwas deckt das Feld, das dein Läufer braucht.**',
    'Same square as before: **a6**, guarded by b7. **This time the queen opens it.**':
      'Dasselbe Feld wie vorhin: **a6**, gedeckt von b7. **Diesmal öffnet es die Dame.**',
    'No mate there. **Your queen can force open the square your bishop needs.**':
      'Da ist kein Matt. **Deine Dame kann das Feld, das dein Läufer braucht, gewaltsam öffnen.**',
    '**Qxc6+.**': '**Qxc6+.**',
    'Forced again. **a6 is open.**': 'Wieder erzwungen. **a6 ist frei.**',
    '**Your e2 bishop can reach a6.**': '**Dein e2-Läufer kann a6 erreichen.**',
    '**Qxc6+.** The queen goes. bxc6 is forced.':
      '**Qxc6+.** Die Dame geht. bxc6 ist erzwungen.',
    "**Ba6#.** The f4 bishop covers c7 and b8. **That's the textbook Boden's mate, queen sacrifice and all.**":
      '**Ba6#.** Der f4-Läufer deckt c7 und b8. **Das ist das Lehrbuch-Matt von Boden, samt Damenopfer.**',
    '**Black to move.** Find mate in 2.':
      '**Schwarz am Zug.** Finde das Matt in 2.',
    'The first puzzle, with one change: **a pawn on b2.** Get it off that square.':
      'Die erste Aufgabe, mit einer Änderung: **ein Bauer auf b2.** Hol ihn von diesem Feld weg.',
    'IN THE WAY': 'IM WEG',
    'No mate yet. **Same idea as the first puzzle.** The b2 pawn is in the way.':
      'Noch kein Matt. **Dieselbe Idee wie in der ersten Aufgabe.** Der b2-Bauer steht im Weg.',
    '**Rxc3+.**': '**Rxc3+.**',
    'Forced. **b2 is empty now.**': 'Erzwungen. **b2 ist jetzt leer.**',
    '**Same finish as the first puzzle.**':
      '**Derselbe Abschluss wie in der ersten Aufgabe.**',
    'Not that. **Bishop to a3.**': 'Nicht das. **Läufer nach a3.**',
    '**Rxc3+.** bxc3 is the only reply. **The pawn leaves b2.**':
      '**Rxc3+.** bxc3 ist die einzige Antwort. **Der Bauer verlässt b2.**',
    '**Ba3#.** Same finish as the first puzzle. **You just had to pay a rook to get there.**':
      '**Ba3#.** Derselbe Abschluss wie in der ersten Aufgabe. **Du musstest nur einen Turm bezahlen, um dorthin zu kommen.**',
    'No mate yet. **Same idea as the first puzzle.** Something is in the way.':
      'Noch kein Matt. **Dieselbe Idee wie in der ersten Aufgabe.** Etwas steht im Weg.',
    'Bonus: forced mate': 'Bonus: erzwungenes Matt',
    "**White to move.** Find the forced mate. **Fair warning: this one's long.**":
      '**Weiß am Zug.** Finde das erzwungene Matt. **Vorwarnung: Diese hier ist lang.**',
    'Bonus round': 'Bonusrunde',
    'One more, for the strongest players. **Optional, and long.** It does not count toward the lesson.':
      'Noch eine, für die Stärksten. **Freiwillig, und lang.** Sie zählt nicht für die Lektion.',
    "I'm in": 'Ich bin dabei',
    'Your rook can **force the position open.** Start with a check.':
      'Dein Turm kann **die Stellung gewaltsam öffnen.** Fang mit einem Schach an.',
    'Not the start. **Find the check that forces it open.**':
      'Nicht der Anfang. **Finde das Schach, das sie gewaltsam öffnet.**',
    '**Rxe6+.**': '**Rxe6+.**',
    'He took the rook. **Now the light squares around his king are open.**':
      'Er hat den Turm geschlagen. **Jetzt sind die hellen Felder um seinen König offen.**',
    '**Check from h5.**': '**Schach von h5.**',
    'Not that. **Queen check.**': 'Nicht das. **Damenschach.**',
    '**Qh5+.**': '**Qh5+.**',
    'g6. **His only move.**': 'g6. **Sein einziger Zug.**',
    '**Take on g6, with check.**':
      '**Schlag auf g6, mit Schach.**',
    'Not that. **Take on g6.**':
      'Nicht das. **Schlag auf g6.**',
    '**Bxg6+.**': '**Bxg6+.**',
    'hxg6. **Forced again.**': 'hxg6. **Wieder erzwungen.**',
    '**Mate on g6.**': '**Matt auf g6.**',
    'Not that. **Take back on g6.**':
      'Nicht das. **Schlag zurück auf g6.**',
    '**Qxg6#.**': '**Qxg6#.**',
    '**Rxe6+.** Every reply loses by force.':
      '**Rxe6+.** Jede Antwort verliert zwangsläufig.',
    '**Sacrifice on g6, with check.** The king loses its last cover.':
      '**Opfer auf g6, mit Schach.** Der König verliert seinen letzten Schutz.',
    '**Qxg6#.** Rook, then bishop, given up to open the king. **Every Black move was forced.**':
      '**Qxg6#.** Erst der Turm, dann der Läufer, geopfert, um den König aufzureißen. **Jeder schwarze Zug war erzwungen.**',
    '**Your other piece aimed at g6 takes it. Mate.**':
      '**Deine andere Figur, die auf g6 zielt, schlägt. Matt.**',
    '**Bxg6#.** Rook, then queen, given up to open the king. **Every Black move was forced.**':
      '**Bxg6#.** Erst der Turm, dann die Dame, geopfert, um den König aufzureißen. **Jeder schwarze Zug war erzwungen.**',
  },
  'l3-d3-lucena': {
    'Lucena Position': 'Die Lucena-Stellung',
    'Lesson complete.': 'Lektion geschafft.',
    'When your king needs to step aside for the pawn, **build the bridge first.** Your rook on the 4th rank blocks every check the defense has left.':
      'Wenn dein König dem Bauern Platz machen muss, **bau zuerst die Brücke.** Dein Turm auf der 4. Reihe blockt jedes Schach, das der Verteidigung noch bleibt.',
    'Building the Bridge': 'Die Brücke bauen',
    'Lucena position': 'Lucena-Stellung',
    "When your king steps aside for the pawn, the other rook checks you the whole way. **The fix: put your rook on the 4th rank first, so it blocks every check.** That's building the bridge.":
      'Wenn dein König dem Bauern Platz macht, gibt dir der andere Turm den ganzen Weg über Schach. **Die Lösung: Stell deinen Turm vorher auf die 4. Reihe, damit er jedes Schach blockt.** Das ist der Brückenbau.',
    Start: 'Start',
    'Learn it: the textbook line': 'Lerne sie: die Lehrbuchvariante',
    "Your king already reached the queening square. **Now it has to get out of the pawn's way.** Play each move on the board or tap it here.":
      'Dein König hat das Umwandlungsfeld schon erreicht. **Jetzt muss er dem Bauern aus dem Weg gehen.** Spiel jeden Zug auf dem Brett oder tippe ihn hier an.',
    CHECK: 'SCHACH',
    BRIDGE: 'BRÜCKE',
    QUEEN: 'DAME',
    'Follow the arrow: **Rd1+.**': 'Folge dem Pfeil: **Rd1+.**',
    'Ke7. **The king steps away from the wall.**':
      'Ke7. **Der König entfernt sich von der Wand.**',
    'Follow the arrow: **Rd4.**': 'Folge dem Pfeil: **Rd4.**',
    "Ra1. **Black's rook gets ready to check from behind.**":
      'Ra1. **Der schwarze Turm macht sich bereit, von hinten Schach zu geben.**',
    'Follow the arrow: **Kc7.**': 'Folge dem Pfeil: **Kc7.**',
    'Rc1+. **The king is on the c-file, so the rook checks from there.**':
      'Rc1+. **Der König steht auf der c-Linie, also gibt der Turm von dort Schach.**',
    'Follow the arrow: **Kb6.**': 'Folge dem Pfeil: **Kb6.**',
    'Rb1+. **Same trick:** the rook switches to whatever file the king stands on.':
      'Rb1+. **Derselbe Trick:** Der Turm wechselt auf die Linie, auf der der König gerade steht.',
    'Follow the arrow: **Kc6.**': 'Folge dem Pfeil: **Kc6.**',
    'Rc1+. Check again.': 'Rc1+. Wieder Schach.',
    'Follow the arrow: **Kb5.**': 'Folge dem Pfeil: **Kb5.**',
    "Rb1+. **Every time the king comes close, the rook checks from behind.** That's what the bridge is for.":
      'Rb1+. **Jedes Mal, wenn der König näher kommt, gibt der Turm von hinten Schach.** Genau dafür ist die Brücke da.',
    'Follow the arrow: **Rb4.**': 'Folge dem Pfeil: **Rb4.**',
    'Rg1. **No check left to give.** Whatever Black tries here changes nothing.':
      'Rg1. **Kein Schach mehr übrig.** Was Schwarz hier auch versucht, es ändert nichts.',
    'Follow the arrow: **b8=Q.**': 'Folge dem Pfeil: **b8=Q.**',
    '**Rd1+.** The rook takes the d-file. **That whole file is a wall** the king cannot stand on.':
      '**Rd1+.** Der Turm besetzt die d-Linie. **Die ganze Linie ist eine Wand**, auf der der König nicht stehen darf.',
    '**Rd4.** The key regroup. **The rook heads for the 4th rank**, where the bridge gets built later.':
      '**Rd4.** Die entscheidende Umgruppierung. **Der Turm geht auf die 4. Reihe**, wo später die Brücke gebaut wird.',
    "**Kc7.** The king steps out beside the pawn, **onto a file Black's rook can reach.**":
      '**Kc7.** Der König tritt neben den Bauern, **auf eine Linie, die der schwarze Turm erreichen kann.**',
    '**Kb6.** Out of check, still close to the pawn.':
      '**Kb6.** Raus aus dem Schach, immer noch nah am Bauern.',
    '**Kc6.** Still working toward the pawn.':
      '**Kc6.** Weiter auf den Bauern zu.',
    '**Kb5.** One more step.': '**Kb5.** Noch ein Schritt.',
    '**Rb4.** The bridge. **Your rook stands between his rook and your king**, so the checks are over.':
      '**Rb4.** Die Brücke. **Dein Turm steht zwischen seinem Turm und deinem König**, also sind die Schachs vorbei.',
    '**b8=Q.** The pawn promotes and White is winning. **Rook to the 4th rank, king steps out, every check runs into the bridge.**':
      '**b8=Q.** Der Bauer wandelt um und Weiß steht auf Gewinn. **Turm auf die 4. Reihe, König tritt heraus, jedes Schach prallt an der Brücke ab.**',
    "We're learning this exact technique first. **Follow it through once**, then you try it yourself.":
      'Wir lernen zuerst genau diese Technik. **Geh sie einmal komplett durch**, dann probierst du es selbst.',
    'Now you try it': 'Jetzt du',
    '**Same position. You play the whole line.** Stuck? Hit **Hint**.':
      '**Dieselbe Stellung. Du spielst die ganze Variante.** Kommst du nicht weiter? Tippe auf **Tipp**.',
    'Your turn': 'Du bist dran',
    'Same position, the whole line, **on your own.** Black answers the same way. **Stuck? Hit Hint.**':
      'Dieselbe Stellung, die ganze Variante, **ganz allein.** Schwarz antwortet genauso. **Kommst du nicht weiter? Tippe auf Tipp.**',
    "Let's go": 'Los geht’s',
    '**Check from the d-file.** Cut the king off.':
      '**Schach über die d-Linie.** Schneide den König ab.',
    NEXT: 'DANACH',
    '**Rook to the 4th rank.** The bridge gets built there later.':
      '**Turm auf die 4. Reihe.** Dort wird später die Brücke gebaut.',
    '**The king steps out beside the pawn.**':
      '**Der König tritt neben den Bauern.**',
    '**Out of check, staying close to the pawn.**':
      '**Raus aus dem Schach, nah am Bauern bleiben.**',
    '**Out of check again.**': '**Wieder raus aus dem Schach.**',
    '**One more step, toward your rook.**':
      '**Noch ein Schritt, auf deinen Turm zu.**',
    '**Build the bridge.** Block the check with the rook.':
      '**Bau die Brücke.** Blocke das Schach mit dem Turm.',
    '**Promote.**': '**Wandle um.**',
    '**Rb4.** The bridge. **No more checks.**':
      '**Rb4.** Die Brücke. **Keine Schachs mehr.**',
    '**b8=Q.** The whole Lucena, on your own. **Rook to the 4th rank, king steps out, the bridge stops the checks.**':
      '**b8=Q.** Die ganze Lucena, ganz allein. **Turm auf die 4. Reihe, König tritt heraus, die Brücke stoppt die Schachs.**',
    'Not this line. **Think back to the moves you just played.**':
      'Nicht diese Variante. **Denk an die Züge, die du gerade gespielt hast.**',
  },
  'l3-d4-good-bad-bishop': {
    'Good Bishop vs. Bad Bishop': 'Guter Läufer gegen schlechten Läufer',
    'Lesson complete.': 'Lektion geschafft.',
    'A bishop is only as good as the diagonal its own pawns leave open. **Count the squares, not just the piece.**':
      'Ein Läufer ist nur so gut wie die Diagonale, die ihm seine eigenen Bauern offen lassen. **Zähl die Felder, nicht nur die Figur.**',
    'Good vs. Bad Bishop': 'Guter gegen schlechten Läufer',
    'Good bishop, bad bishop': 'Guter Läufer, schlechter Läufer',
    "A bishop's value isn't fixed. **It depends on whether its own pawns block its diagonals or leave them open.**":
      'Der Wert eines Läufers ist nicht fest. **Er hängt davon ab, ob seine eigenen Bauern seine Diagonalen blockieren oder offen lassen.**',
    Start: 'Start',
    "Same color bishops, different jobs. **White's bishop on c1 is stuck behind its own pawns: one square, d2.** Black's on d6 sits outside its pawns, **9 squares, including h2 next to White's king.** It's never about the bishop. **It's about whether its own pawns let it work.**":
      'Gleichfarbige Läufer, unterschiedliche Aufgaben. **Der weiße Läufer auf c1 steckt hinter seinen eigenen Bauern fest: ein Feld, d2.** Der schwarze auf d6 steht außerhalb seiner Bauern, **9 Felder, darunter h2 neben dem weißen König.** Es geht nie um den Läufer. **Es geht darum, ob seine eigenen Bauern ihn arbeiten lassen.**',
    GOOD: 'GUT',
    BAD: 'SCHLECHT',
    BLOCKS: 'BLOCKIERT',
    'Which bishop is better?': 'Welcher Läufer ist besser?',
    "Two bishops, two diagonals. **Which one's actually earning its keep:** White's on d3, or Black's still at home on c8?":
      'Zwei Läufer, zwei Diagonalen. **Welcher verdient sich wirklich seinen Platz:** der weiße auf d3 oder der schwarze, noch zu Hause auf c8?',
    "White's bishop": 'Der weiße Läufer',
    "Black's bishop": 'Der schwarze Läufer',
    "Right. **White's bishop reaches 10 squares, all the way to h7 next to Black's king.** Black's is boxed in on c8 by its own pawns on b7 and e6: **one square.**":
      'Richtig. **Der weiße Läufer erreicht 10 Felder, bis nach h7 neben dem schwarzen König.** Der schwarze ist auf c8 von seinen eigenen Bauern auf b7 und e6 eingesperrt: **ein Feld.**',
    "Not this one. **Count how far each diagonal really goes.** White's bishop reaches 10 squares, up to h7 next to Black's king. Black's reaches one, d7, boxed in by its own pawns on b7 and e6.":
      'Nicht dieser. **Zähl, wie weit jede Diagonale wirklich reicht.** Der weiße Läufer erreicht 10 Felder, bis h7 neben dem schwarzen König. Der schwarze erreicht eins, d7, eingesperrt von seinen eigenen Bauern auf b7 und e6.',
    "Same question, different position. These bishops run on different colors, so **judge each one by its own pawns.** Which one is working: White's on d2, or Black's on f5?":
      'Dieselbe Frage, andere Stellung. Diese Läufer laufen auf verschiedenen Farben, also **beurteile jeden nach seinen eigenen Bauern.** Welcher arbeitet: der weiße auf d2 oder der schwarze auf f5?',
    "Right. **Black's bishop sits outside its pawns and reaches 7 squares**, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: **two squares, both useless.**":
      'Richtig. **Der schwarze Läufer steht außerhalb seiner Bauern und erreicht 7 Felder**, über die lange Diagonale bis b1. Der weiße wird von seinem eigenen König auf e3 und dem Bauern auf c3 eingeengt: **zwei Felder, beide nutzlos.**',
    "Not this time. **Count the squares, don't assume.** Black's bishop reaches 7, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: two squares.":
      'Diesmal nicht. **Zähl die Felder, verlass dich nicht auf den Eindruck.** Der schwarze Läufer erreicht 7, über die lange Diagonale bis b1. Der weiße wird von seinem eigenen König auf e3 und dem Bauern auf c3 eingeengt: zwei Felder.',
    'Fix the bad bishop': 'Repariere den schlechten Läufer',
    '**Black to move.** The bishop on c8 is doing nothing. **Find the 3-move plan that makes it a good bishop.**':
      '**Schwarz am Zug.** Der Läufer auf c8 tut nichts. **Finde den 3-Züge-Plan, der ihn zu einem guten Läufer macht.**',
    'Now fix it': 'Jetzt repariere ihn',
    "You can spot a bad bishop. **Now's the time to fix one and find the plan.** Two positions, both count.":
      'Einen schlechten Läufer erkennst du schon. **Jetzt ist es Zeit, einen zu reparieren und den Plan zu finden.** Zwei Stellungen, beide zählen.',
    "Let's go": 'Los geht’s',
    'First stop: **d7.**': 'Erster Halt: **d7.**',
    'NEXT STOP': 'NÄCHSTER HALT',
    'Not part of the plan. **First stop: d7.**':
      'Das gehört nicht zum Plan. **Erster Halt: d7.**',
    '**Bd7.**': '**Bd7.**',
    'Next stop: **e8.**': 'Nächster Halt: **e8.**',
    'Not part of the plan. **Next stop: e8.**':
      'Das gehört nicht zum Plan. **Nächster Halt: e8.**',
    '**Be8.**': '**Be8.**',
    'Last stop: **g6.**': 'Letzter Halt: **g6.**',
    'Not part of the plan. **Last stop: g6.**':
      'Das gehört nicht zum Plan. **Letzter Halt: g6.**',
    '**Bg6.**': '**Bg6.**',
    '**Bd7.** Step one. Off c8, out from behind the pawns.':
      '**Bd7.** Schritt eins. Weg von c8, raus hinter den Bauern.',
    '**Be8.** Step two. Looks strange. **It clears the way to swing out to the kingside.**':
      '**Be8.** Schritt zwei. Sieht seltsam aus. **Er macht den Weg frei, um zum Königsflügel zu schwenken.**',
    '**Bg6.** From here the bishop finally has a real diagonal, all the way to b1. **Same piece, different job.**':
      '**Bg6.** Von hier hat der Läufer endlich eine echte Diagonale, bis nach b1. **Dieselbe Figur, eine andere Aufgabe.**',
    'Not part of the plan. **The bishop needs three moves to reach a good diagonal.**':
      'Das gehört nicht zum Plan. **Der Läufer braucht drei Züge, um eine gute Diagonale zu erreichen.**',
    'Make it dangerous': 'Mach ihn gefährlich',
    '**White to move.** Your bishop on b3 only bites into its own pawn chain. **Find the move that makes it dangerous.**':
      '**Weiß am Zug.** Dein Läufer auf b3 beißt nur in seine eigene Bauernkette. **Finde den Zug, der ihn gefährlich macht.**',
    'The diagonal to **h7** opens the moment your queen leaves d3.':
      'Die Diagonale nach **h7** öffnet sich, sobald deine Dame d3 verlässt.',
    TARGET: 'ZIEL',
    "That doesn't change what the bishop's doing. **It needs the diagonal your queen is standing on.**":
      'Das ändert nichts an dem, was der Läufer tut. **Er braucht die Diagonale, auf der deine Dame steht.**',
    '**Bc2.**': '**Bc2.**',
    'Qh7#?': 'Qh7#?',
    '**Bc2.** Quiet, and dangerous. **The threat is Qh7#**: the queen leaves d3, the diagonal opens, and the king cannot take on h7. Black has to answer with f5 or f6.':
      '**Bc2.** Leise, und gefährlich. **Die Drohung ist Qh7#**: Die Dame verlässt d3, die Diagonale öffnet sich, und der König kann auf h7 nicht schlagen. Schwarz muss mit f5 oder f6 antworten.',
  },
  'l3-d5-sicilian-dragon': {
    'Sicilian Defense: Dragon': 'Sizilianische Verteidigung: Drachen',
    'Lesson complete.': 'Lektion geschafft.',
    "The Sicilian is Black's most popular answer to 1.e4, and the Dragon is one of its sharpest forms. **Opposite-side castling means both kings are racing, not hiding.**":
      'Sizilianisch ist die beliebteste Antwort von Schwarz auf 1.e4, und der Drachen ist eine seiner schärfsten Formen. **Bei entgegengesetzten Rochaden liefern sich beide Könige ein Rennen, statt sich zu verstecken.**',
    'Sicilian Dragon': 'Sizilianischer Drachen',
    'Sicilian Defense': 'Sizilianische Verteidigung',
    'The Sicilian is the most popular answer to 1.e4, at every level up to the very top. Today you play one real, standard line: **the Dragon.** Watch for two things: **the kings castle on opposite sides**, and that turns the game into a race.':
      'Sizilianisch ist die beliebteste Antwort auf 1.e4, auf jedem Niveau bis ganz nach oben. Heute spielst du eine echte Standardvariante: **den Drachen.** Achte auf zwei Dinge: **Die Könige rochieren auf entgegengesetzte Seiten**, und das macht die Partie zu einem Rennen.',
    Start: 'Start',
    'Learn it: the Dragon': 'Lerne ihn: den Drachen',
    "You're Black. **White opens 1.e4**, the most popular first move in chess, grabbing the center with the king's pawn. Play each move on the board or tap it here.":
      'Du hast Schwarz. **Weiß eröffnet mit 1.e4**, dem beliebtesten ersten Zug im Schach, und besetzt mit dem Königsbauern das Zentrum. Spiel jeden Zug auf dem Brett oder tippe ihn hier an.',
    TARGET: 'ZIEL',
    DRAGON: 'DRACHEN',
    PRESSURE: 'DRUCK',
    KING: 'KÖNIG',
    '**c5. This is the Sicilian Defense**, the most popular reply to 1.e4. Instead of mirroring White in the center, **Black strikes from the side.**':
      '**c5. Das ist die Sizilianische Verteidigung**, die beliebteste Antwort auf 1.e4. Statt Weiß im Zentrum zu spiegeln, **schlägt Schwarz von der Seite zu.**',
    '**d6.** A quiet support move. It holds e5 and opens a path for the dark-squared bishop later.':
      '**d6.** Ein ruhiger Stützzug. Er hält e5 und öffnet später dem schwarzfeldrigen Läufer den Weg.',
    "**cxd4.** The point of c5: **trade a wing pawn for one of White's central pawns.**":
      '**cxd4.** Der Sinn von c5: **einen Flügelbauern gegen einen der weißen Zentrumsbauern tauschen.**',
    '**Nf6.** Development, and **it hits e4 right away.** White has to deal with that.':
      '**Nf6.** Entwicklung, und **er greift sofort e4 an.** Weiß muss sich darum kümmern.',
    "**g6. This is the move that names the line.** The bishop goes to g7 next. The pawns on f7, g6, h7 are said to look like a **dragon's back.**":
      '**g6. Das ist der Zug, der der Variante ihren Namen gibt.** Der Läufer geht als Nächstes nach g7. Die Bauern auf f7, g6 und h7 sollen aussehen wie der **Rücken eines Drachen.**',
    "**Bg7.** The fianchetto is done. **This bishop aims down the long diagonal**, one of Black's main weapons in the Dragon.":
      '**Bg7.** Das Fianchetto ist fertig. **Dieser Läufer zielt über die lange Diagonale**, eine der Hauptwaffen von Schwarz im Drachen.',
    '**O-O.** Black castles kingside. The king looks safe, for now.':
      '**O-O.** Schwarz rochiert kurz. Der König wirkt sicher, vorerst.',
    "**Nc6.** Development, and **a second attacker on White's knight on d4.**":
      '**Nc6.** Entwicklung, und **ein zweiter Angreifer auf den weißen Springer auf d4.**',
    '**Bd7.** The last minor piece out, keeping options open.':
      '**Bd7.** Die letzte Leichtfigur kommt heraus und hält sich alle Optionen offen.',
    "**Rc8.** Black's side of the race: **the rook takes the c-file, pointed at White's king.** Both sides now attack where the other castled. That's the Dragon.":
      '**Rc8.** Die schwarze Seite des Rennens: **Der Turm besetzt die c-Linie, gerichtet auf den weißen König.** Beide Seiten greifen jetzt dort an, wo der andere rochiert hat. Das ist der Drachen.',
    'Follow the arrow: **c5.**': 'Folge dem Pfeil: **c5.**',
    'Nf3. White develops toward the center, **eyeing d4 and e5.**':
      'Nf3. Weiß entwickelt zum Zentrum hin, **mit Blick auf d4 und e5.**',
    'Follow the arrow: **d6.**': 'Folge dem Pfeil: **d6.**',
    'd4. White offers a trade **right in the center.**':
      'd4. Weiß bietet einen Tausch an, **mitten im Zentrum.**',
    TRADE: 'TAUSCH',
    'Follow the arrow: **cxd4.**': 'Folge dem Pfeil: **cxd4.**',
    'Nxd4. The knight lands in the center. **This is the Open Sicilian**, the sharpest version of this opening.':
      'Nxd4. Der Springer landet im Zentrum. **Das ist der Offene Sizilianer**, die schärfste Version dieser Eröffnung.',
    'Follow the arrow: **Nf6.**': 'Folge dem Pfeil: **Nf6.**',
    'Nc3. **Defends e4**, standard in this whole family of Sicilians.':
      'Nc3. **Deckt e4**, Standard in dieser ganzen Sizilianisch-Familie.',
    DEFENDED: 'GEDECKT',
    'Follow the arrow: **g6.**': 'Folge dem Pfeil: **g6.**',
    'Be3. Supports the knight on d4 and **clears d2 for the queen.**':
      'Be3. Stützt den Springer auf d4 und **macht d2 für die Dame frei.**',
    'Follow the arrow: **Bg7.**': 'Folge dem Pfeil: **Bg7.**',
    "f3. Quiet-looking. **It's the first sign of White's plan:** a pawn storm on the kingside, right where Black's king is going.":
      'f3. Sieht ruhig aus. **Es ist das erste Zeichen des weißen Plans:** ein Bauernsturm am Königsflügel, genau dort, wohin der schwarze König geht.',
    'Follow the arrow: **castle kingside.**':
      'Folge dem Pfeil: **kurze Rochade.**',
    "Qd2. **This is the real signal.** The queen steps aside so White's king can go queenside next.":
      'Qd2. **Das ist das eigentliche Signal.** Die Dame macht Platz, damit der weiße König als Nächstes zum Damenflügel gehen kann.',
    'KING NEXT': 'GLEICH DER KÖNIG',
    'Follow the arrow: **Nc6.**': 'Folge dem Pfeil: **Nc6.**',
    "O-O-O. **There it is: opposite-side castling.** White's king goes queenside, Black's is kingside. **Both sides can throw pawns at the other king** without weakening their own. That's why the Sicilian turns into a race.":
      'O-O-O. **Da ist es: entgegengesetzte Rochaden.** Der weiße König geht zum Damenflügel, der schwarze steht am Königsflügel. **Beide Seiten können ihre Bauern gegen den anderen König werfen**, ohne den eigenen zu schwächen. Deshalb wird Sizilianisch zu einem Rennen.',
    'Follow the arrow: **Bd7.**': 'Folge dem Pfeil: **Bd7.**',
    "Kb1. A safety move: **White's king steps off the c-file** before the real fight starts.":
      'Kb1. Ein Sicherheitszug: **Der weiße König verlässt die c-Linie**, bevor der eigentliche Kampf beginnt.',
    SAFE: 'SICHER',
    'Follow the arrow: **Rc8.**': 'Folge dem Pfeil: **Rc8.**',
    "**That's the Dragon.** Popular, sharp, opposite-side castling. **Now play it yourself.**":
      '**Das ist der Drachen.** Beliebt, scharf, entgegengesetzte Rochaden. **Jetzt spiel ihn selbst.**',
    "We're learning this exact line first. **Follow it through once**, then branch out later.":
      'Wir lernen zuerst genau diese Variante. **Geh sie einmal komplett durch**, später kannst du andere ausprobieren.',
    'Now you try it': 'Jetzt du',
    "Same line, the Dragon. **This time you find Black's moves.**":
      'Dieselbe Variante, der Drachen. **Diesmal findest du die schwarzen Züge.**',
    'Your turn': 'Du bist dran',
    "Same line, no explanations. **You find Black's moves.** Hints are there if you get stuck.":
      'Dieselbe Variante, ohne Erklärungen. **Du findest die schwarzen Züge.** Tipps gibt es, wenn du nicht weiterkommst.',
    "Let's go": 'Los geht’s',
    '**The move that makes it a Sicilian.**':
      '**Der Zug, der daraus Sizilianisch macht.**',
    SICILIAN: 'SIZILIANISCH',
    '**Support a central square, free a bishop later.**':
      '**Stütze ein Zentrumsfeld, befreie später einen Läufer.**',
    '**These two pawns can trade.**':
      '**Diese beiden Bauern können getauscht werden.**',
    "**Develop a piece that hits White's last central pawn.**":
      '**Entwickle eine Figur, die den letzten weißen Zentrumsbauern angreift.**',
    '**The move that names the whole variation.**':
      '**Der Zug, der der ganzen Variante ihren Namen gibt.**',
    '**Finish the fianchetto.**': '**Vollende das Fianchetto.**',
    '**Get the king safe, kingside.**':
      '**Bring den König in Sicherheit, am Königsflügel.**',
    "**A second piece on White's knight.**":
      '**Eine zweite Figur gegen den weißen Springer.**',
    KNIGHT: 'SPRINGER',
    '**Last minor piece out.**': '**Die letzte Leichtfigur kommt heraus.**',
    "**Point a rook down the c-file, at White's king.**":
      '**Richte einen Turm über die c-Linie auf den weißen König.**',
    '**The whole Dragon, from memory.** Opposite-side castling, and both sides already aiming at the other king.':
      '**Der ganze Drachen, aus dem Gedächtnis.** Entgegengesetzte Rochaden, und beide Seiten zielen schon auf den anderen König.',
    'Not this line. **Think back to the moves you just played.**':
      'Nicht diese Variante. **Denk an die Züge, die du gerade gespielt hast.**',
  },
  'l3-d6-trapped-piece': {
    'Trapped Piece': 'Die gefangene Figur',
    'Lesson complete.': 'Lektion geschafft.',
    "A piece doesn't need to be attacked to be lost. **Check if it has anywhere left to run.**":
      'Eine Figur muss nicht angegriffen sein, um verloren zu gehen. **Prüfe, ob sie noch irgendwohin fliehen kann.**',
    'Trapped piece': 'Gefangene Figur',
    "A piece can be lost before it's even attacked. **If it has nowhere safe left to go, it's already trapped.**":
      'Eine Figur kann verloren sein, bevor sie überhaupt angegriffen wird. **Wenn sie kein sicheres Feld mehr hat, ist sie schon gefangen.**',
    Start: 'Start',
    'Worked example': 'Durchgespieltes Beispiel',
    "Watch this one first. **Black's knight on a5 has four squares, and you cover all of them**: b3 and c4 with pawns, b7 and c6 with your bishop. It's trapped. **Now aim a rook at it.** Follow the arrow.":
      'Schau dir zuerst dieses an. **Der schwarze Springer auf a5 hat vier Felder, und du deckst alle**: b3 und c4 mit Bauern, b7 und c6 mit deinem Läufer. Er ist gefangen. **Jetzt richte einen Turm auf ihn.** Folge dem Pfeil.',
    TRAPPED: 'GEFANGEN',
    COVERED: 'GEDECKT',
    'Follow the arrow: **Ra1.**': 'Folge dem Pfeil: **Ra1.**',
    'Not that. **Follow the arrow: Ra1.**':
      'Nicht das. **Folge dem Pfeil: Ra1.**',
    '**Ra1.**': '**Ra1.**',
    'Rb8. **The knight still has nowhere to go.**':
      'Rb8. **Der Springer kann immer noch nirgendwohin.**',
    '**Take the knight.**': '**Schlag den Springer.**',
    PRIZE: 'BEUTE',
    'Not that. **Take the knight.**': 'Nicht das. **Schlag den Springer.**',
    '**Rxa5.**': '**Rxa5.**',
    'PRIZE!': 'BEUTE!',
    '**Ra1.** The rook sees straight down to a5. **Whatever Black plays, the knight falls.**':
      '**Ra1.** Der Turm sieht direkt bis a5. **Was Schwarz auch spielt, der Springer fällt.**',
    "**Rxa5.** The knight wasn't attacked at first. **It just had nowhere to run.** Your turn from here.":
      '**Rxa5.** Am Anfang war der Springer gar nicht angegriffen. **Er konnte nur nirgendwohin fliehen.** Ab hier bist du dran.',
    'Trap it': 'Fang sie ein',
    "**White to move.** Black's queen on c7 is about to get trapped.":
      '**Weiß am Zug.** Die schwarze Dame auf c7 wird gleich gefangen.',
    '**Attack the queen along the 7th rank.**':
      '**Greif die Dame über die 7. Reihe an.**',
    QUEEN: 'DAME',
    "The queen's still safe. **You haven't attacked it yet.**":
      'Die Dame ist noch sicher. **Du hast sie noch nicht angegriffen.**',
    '**Ra7.**': '**Ra7.**',
    'Qxa7. She had to.': 'Qxa7. Sie musste.',
    '**Take the queen back.**': '**Schlag die Dame zurück.**',
    'Not that. **Take it.**': 'Nicht das. **Schlag sie.**',
    '**Ra7.** The queen has no good square. **Taking the rook is her best try.**':
      '**Ra7.** Die Dame hat kein gutes Feld. **Den Turm zu schlagen ist ihr bester Versuch.**',
    '**Qxa7.** Rook for a queen. **She had nowhere else to go.**':
      '**Qxa7.** Turm gegen Dame. **Sie konnte nirgendwo anders hin.**',
    "**White to move.** Black's rook on h4 is boxed in by its own pawns, and yours. **Bring the king.**":
      '**Weiß am Zug.** Der schwarze Turm auf h4 ist von seinen eigenen Bauern und deinen eingesperrt. **Hol den König.**',
    '**The rook has no safe square.** Your king closes the box.':
      '**Der Turm hat kein sicheres Feld.** Dein König schließt den Kasten.',
    'The rook can still hold on. **It needs your king to close in.**':
      'Der Turm kann sich noch halten. **Dein König muss herankommen.**',
    '**Kg3.**': '**Kg3.**',
    'Kg6. Nothing saves it.': 'Kg6. Nichts rettet ihn.',
    '**Take the rook.**': '**Schlag den Turm.**',
    '**Kg3.** Now the rook has no safe square. **It is lost, whatever Black tries.**':
      '**Kg3.** Jetzt hat der Turm kein sicheres Feld. **Er ist verloren, was Schwarz auch versucht.**',
    '**Kxh4.** Your king did the trapping and the taking.':
      '**Kxh4.** Dein König hat ihn eingefangen und geschlagen.',
    "**White to move.** Black's own pieces box in their queen. **Find the move that finishes it.**":
      '**Weiß am Zug.** Die eigenen schwarzen Figuren sperren ihre Dame ein. **Finde den Zug, der es zu Ende bringt.**',
    '**Attack the queen on her one open diagonal.**':
      '**Greif die Dame auf ihrer einzigen offenen Diagonale an.**',
    "The queen's still breathing. **Attack it on its one open diagonal.**":
      'Die Dame atmet noch. **Greif sie auf ihrer einzigen offenen Diagonale an.**',
    '**Bc7.**': '**Bc7.**',
    'Qxc7. Forced.': 'Qxc7. Erzwungen.',
    '**Take the queen.**': '**Schlag die Dame.**',
    '**Bc7.** Her own pieces block every other square. **Qxc7 is her only move.**':
      '**Bc7.** Ihre eigenen Figuren blockieren jedes andere Feld. **Qxc7 ist ihr einziger Zug.**',
    '**Qxc7.** Bishop for a queen. **Her own pieces did the trapping.**':
      '**Qxc7.** Läufer gegen Dame. **Ihre eigenen Figuren haben sie eingesperrt.**',
    "**Black to move.** White's queen grabbed a pawn on h7 and **now it's stuck.**":
      '**Schwarz am Zug.** Die weiße Dame hat einen Bauern auf h7 geschnappt und **steckt jetzt fest.**',
    '**Attack the queen directly.**': '**Greif die Dame direkt an.**',
    'The queen can still get away. **Attack it directly first.**':
      'Die Dame kann noch entkommen. **Greif sie zuerst direkt an.**',
    '**Rh8.**': '**Rh8.**',
    'Qxh8+. She had to.': 'Qxh8+. Sie musste.',
    '**Rh8.** The queen has no square. **Taking the rook is her best try.**':
      '**Rh8.** Die Dame hat kein Feld. **Den Turm zu schlagen ist ihr bester Versuch.**',
    '**Bxh8.** Rook for a queen. **Greedy queens get trapped.**':
      '**Bxh8.** Turm gegen Dame. **Gierige Damen werden gefangen.**',
    "**White to move.** Black's queen looks safe on a5. **It isn't.** Find the pawn move that traps it.":
      '**Weiß am Zug.** Die schwarze Dame wirkt auf a5 sicher. **Ist sie nicht.** Finde den Bauernzug, der sie einfängt.',
    '**Attack the queen with a pawn.**':
      '**Greif die Dame mit einem Bauern an.**',
    "The queen's not under pressure yet. **Attack it with the pawn.**":
      'Die Dame steht noch nicht unter Druck. **Greif sie mit dem Bauern an.**',
    '**b4.**': '**b4.**',
    'Qxb4. She had to.': 'Qxb4. Sie musste.',
    '**Take the queen with your pawn.**':
      '**Schlag die Dame mit deinem Bauern.**',
    '**b4.** The queen has no good square. **Taking the pawn is her best try.**':
      '**b4.** Die Dame hat kein gutes Feld. **Den Bauern zu schlagen ist ihr bester Versuch.**',
    '**axb4.** A pawn for a queen. **She had nowhere good to go.**':
      '**axb4.** Ein Bauer gegen eine Dame. **Sie hatte kein gutes Feld zum Ausweichen.**',
    "**Black to move.** White's queen sits deep on b7. **Attack it, and there's no good square left.**":
      '**Schwarz am Zug.** Die weiße Dame steht tief auf b7. **Greif sie an, und es bleibt kein gutes Feld übrig.**',
    '**Attack the queen with the bishop.**':
      '**Greif die Dame mit dem Läufer an.**',
    "The queen's still comfortable. **Attack it with the bishop.**":
      'Die Dame fühlt sich noch wohl. **Greif sie mit dem Läufer an.**',
    '**Bd5.**': '**Bd5.**',
    'The rook to d1 hits your queen back. **Take first.**':
      'Der Turm nach d1 greift deine Dame zurück an. **Schlag zuerst.**',
    '**Bd5.** Every square the queen tries still loses material.':
      '**Bd5.** Jedes Feld, das die Dame versucht, verliert trotzdem Material.',
    '**Bxb7.** The queen went too deep. **No way back.**':
      '**Bxb7.** Die Dame ist zu tief hineingelaufen. **Kein Weg zurück.**',
  },
  'l3-d7-game-vs-ben': {
    'Game vs Ben': 'Partie gegen Ben',
    'Game over vs. Ben ({rating})': 'Partie gegen Ben beendet ({rating})',
    'Ben ({rating})': 'Ben ({rating})',
    'Rated 1150–1350': 'Elo 1150–1350',
    'Meet Ben': 'Das ist Ben',
    "**Your first game at the 1200-1600 level.** Ben knows his openings and checks every line. Today's rating: **{rating}**. Full game, no hints.":
      '**Deine erste Partie auf dem Niveau 1200-1600.** Ben kennt seine Eröffnungen und prüft jede Variante. Heutige Wertung: **{rating}**. Ganze Partie, keine Tipps.',
    Ready: 'Los geht’s!',
    Theorist: 'Theoretiker',
    "Make your first move **whenever you're ready**.":
      'Mach deinen ersten Zug, **wann immer du willst**.',
    'First game at this level, done. **No puzzles, no hints, just you.**':
      'Erste Partie auf diesem Niveau, geschafft. **Keine Aufgaben, keine Tipps, nur du.**',
    "First game at this level. Let's see where you're at.":
      'Erste Partie auf diesem Niveau. Mal sehen, wo du stehst.',
    'I know this opening. Do you?': 'Ich kenne diese Eröffnung. Du auch?',
    "That's a book move. I've read the book.":
      'Das ist ein Buchzug. Ich habe das Buch gelesen.',
    'Every tempo counts at this level.': 'Auf diesem Niveau zählt jedes Tempo.',
    'Interesting. Not what the engine would play.':
      'Interessant. Nicht das, was die Engine spielen würde.',
    "You're thinking longer. Good. Me too.":
      'Du denkst länger nach. Gut. Ich auch.',
    "Loose pieces don't last long here.":
      'Ungedeckte Figuren halten hier nicht lange.',
    "Fine move. I'll find the reply.": 'Guter Zug. Ich finde die Antwort.',
    'The theory runs out in the middlegame. Welcome.':
      'Im Mittelspiel ist die Theorie zu Ende. Willkommen.',
    'Still level. For now.': 'Immer noch ausgeglichen. Noch.',
  },
  'l3-d8-what-rooks-love': {
    'What Rooks Love': 'Was Türme lieben',
    'Lesson complete.': 'Lektion geschafft.',
    'A rook wants **an open file, a partner, the rank behind the enemy pawns, or a lift into the attack.** Give it one of those and it stops being a back-rank piece.':
      'Ein Turm will **eine offene Linie, einen Partner, die Reihe hinter den gegnerischen Bauern oder einen Lift in den Angriff.** Gib ihm eins davon, und er ist keine Grundreihenfigur mehr.',
    'What rooks love': 'Was Türme lieben',
    'A rook is only as good as the line in front of it. **Open file, doubled up, deep in the enemy camp, or lifted into the attack.** That is what a rook is always looking for.':
      'Ein Turm ist nur so gut wie die Linie vor ihm. **Offene Linie, verdoppelt, tief im gegnerischen Lager oder in den Angriff geliftet.** Danach sucht ein Turm immer.',
    Start: 'Start',
    'The open file': 'Die offene Linie',
    "**Rc1.** No pawns on the c-file for anyone. **This rook sees all the way down the board.** That's an open file: nothing in the way.":
      '**Rc1.** Auf der c-Linie steht für niemanden ein Bauer. **Dieser Turm sieht über das ganze Brett.** Das ist eine offene Linie: nichts im Weg.',
    'OPEN FILE': 'OFFENE LINIE',
    'Doubling up': 'Verdoppeln',
    '**Rfa8.** Two rooks, one file. **Whatever happens on the a-file, they back each other up.** A rook gets much stronger when its partner joins it.':
      '**Rfa8.** Zwei Türme, eine Linie. **Was auch auf der a-Linie passiert, sie decken sich gegenseitig.** Ein Turm wird viel stärker, wenn sein Partner dazukommt.',
    DOUBLED: 'VERDOPPELT',
    'Behind the pawns': 'Hinter den Bauern',
    "**Rd7.** This rank sits right behind Black's pawns. **The rook hits them from the side**, where they can't fight back. A rook loves getting there.":
      '**Rd7.** Diese Reihe liegt direkt hinter den schwarzen Bauern. **Der Turm greift sie von der Seite an**, wo sie sich nicht wehren können. Ein Turm kommt liebend gern dorthin.',
    DEEP: 'TIEF',
    'Doubled on that rank': 'Verdoppelt auf dieser Reihe',
    "**Rdd2.** Same idea as doubling on a file, on that dangerous rank instead. **Two rooks deep in White's camp, side by side.** That's about as dangerous as a rook pair gets.":
      '**Rdd2.** Dieselbe Idee wie das Verdoppeln auf einer Linie, nur auf dieser gefährlichen Reihe. **Zwei Türme tief im weißen Lager, Seite an Seite.** Gefährlicher wird ein Turmpaar kaum.',
    'The lift': 'Der Lift',
    "**Ra4.** First the rook climbs off the back rank. **It isn't attacking yet**, it just gets to a rank where it can swing sideways.":
      '**Ra4.** Zuerst steigt der Turm von der Grundreihe auf. **Er greift noch nicht an**, er erreicht nur eine Reihe, von der er zur Seite schwenken kann.',
    LIFT: 'LIFT',
    'The swing': 'Der Schwenk',
    "**Rxh4+.** That's the point of the lift. **One move up, one move sideways**, and the rook from a1 gives check next to the king.":
      '**Rxh4+.** Das ist der Sinn des Lifts. **Ein Zug nach oben, ein Zug zur Seite**, und der Turm von a1 gibt neben dem König Schach.',
    SWING: 'SCHWENK',
    CHECK: 'SCHACH',
    'Find the rook move': 'Finde den Turmzug',
    "**Black to move.** Double your rooks on White's 2nd rank.":
      '**Schwarz am Zug.** Verdopple deine Türme auf der 2. Reihe von Weiß.',
    'Your rook is already on **c2**. Put the other one next to it.':
      'Dein Turm steht schon auf **c2**. Stell den anderen daneben.',
    ROOK: 'TURM',
    "That doesn't put your rooks together. **Where's the other rook already sitting?**":
      'Das bringt deine Türme nicht zusammen. **Wo steht der andere Turm schon?**',
    "**Rdd2.** Both rooks, same rank, right in White's camp.":
      '**Rdd2.** Beide Türme, dieselbe Reihe, mitten im weißen Lager.',
    'Now you find it': 'Jetzt findest du ihn',
    'Same five ideas, one move earlier, in a new order. **Find the rook move.** Hints are there if you need them.':
      'Dieselben fünf Ideen, einen Zug früher, in neuer Reihenfolge. **Finde den Turmzug.** Tipps gibt es, wenn du sie brauchst.',
    "Let's go": 'Los geht’s',
    '**White to move.** Put your rook on the file that is completely open.':
      '**Weiß am Zug.** Stell deinen Turm auf die Linie, die komplett offen ist.',
    '**The c-file** has no pawns on it.':
      '**Auf der c-Linie** steht kein Bauer.',
    "That rook's still on the side. **Which file has no pawns on it at all?**":
      'Dieser Turm steht immer noch an der Seite. **Auf welcher Linie steht überhaupt kein Bauer?**',
    '**Rc1.** Straight onto the one file nothing blocks.':
      '**Rc1.** Direkt auf die einzige Linie, die nichts blockiert.',
    '**White to move.** Lift the rook off the back rank. **It is about to swing into the attack.**':
      '**Weiß am Zug.** Hol den Turm von der Grundreihe. **Er schwenkt gleich in den Angriff.**',
    '**Climb up the a-file first.**': '**Steig zuerst die a-Linie hinauf.**',
    "That rook's still stuck on the back rank. **Climb it up the file first.**":
      'Dieser Turm steckt noch auf der Grundreihe fest. **Bring ihn zuerst die Linie hinauf.**',
    'Kh7. **Now swing.**': 'Kh7. **Jetzt schwenk.**',
    '**The 4th rank is open all the way to h4.**':
      '**Die 4. Reihe ist bis h4 offen.**',
    KING: 'KÖNIG',
    "The rook's in position. **Swing it all the way across the open rank.**":
      'Der Turm steht bereit. **Schwenk ihn ganz über die offene Reihe.**',
    '**Ra4.** Up off the back rank. Now it can go sideways.':
      '**Ra4.** Weg von der Grundreihe. Jetzt kann er zur Seite.',
    '**Rxh4+.** One lift, one swing, check next to the king.':
      '**Rxh4+.** Ein Lift, ein Schwenk, Schach neben dem König.',
    '**Black to move.** Bring the other rook to join the one on the a-file.':
      '**Schwarz am Zug.** Bring den anderen Turm zu dem auf der a-Linie.',
    'Your rook on **a6** owns the a-file. Join it.':
      'Dein Turm auf **a6** beherrscht die a-Linie. Schließ dich ihm an.',
    "That doesn't connect your rooks. **Where's your other rook headed?**":
      'Das verbindet deine Türme nicht. **Wo will dein anderer Turm hin?**',
    '**Rfa8.** Both rooks, one file, backing each other up.':
      '**Rfa8.** Beide Türme, eine Linie, sie decken sich gegenseitig.',
    "**White to move.** Get a rook onto the rank right behind Black's pawns.":
      '**Weiß am Zug.** Bring einen Turm auf die Reihe direkt hinter den schwarzen Bauern.',
    "**The 7th rank**, right behind Black's pawns.":
      '**Die 7. Reihe**, direkt hinter den schwarzen Bauern.',
    "That rook's still on the back rank. **One rank deeper, and it's in Black's camp.**":
      'Dieser Turm steht noch auf der Grundreihe. **Eine Reihe tiefer, und er ist im schwarzen Lager.**',
    '**Rd7.** Right behind the pawns, attacking from the side.':
      '**Rd7.** Direkt hinter den Bauern, Angriff von der Seite.',
  },
  'l3-d9-philidor': {
    'The Philidor Position': 'Die Philidor-Stellung',
    'Lesson complete.': 'Lektion geschafft.',
    'Rook vs. rook and pawn: **rook on the rank between king and pawn**, hold it as long as you can, **then check from behind.** A draw you can hold with your eyes closed.':
      'Turm gegen Turm und Bauer: **Turm auf die Reihe zwischen König und Bauer**, halte sie so lange wie möglich, **dann Schach von hinten.** Ein Remis, das du mit geschlossenen Augen hältst.',
    'Philidor Draw': 'Philidor-Remis',
    'The Philidor drawing position': 'Die Philidor-Remisstellung',
    'Rook and pawn vs. rook is one of the most common endgames there is. **Down the pawn, you can still hold the draw.** It starts with one move: **your rook on the rank between their king and their pawn.** Watch what that one move does.':
      'Turm und Bauer gegen Turm ist eines der häufigsten Endspiele überhaupt. **Mit einem Bauern weniger kannst du das Remis trotzdem halten.** Alles beginnt mit einem Zug: **dein Turm auf die Reihe zwischen ihrem König und ihrem Bauern.** Schau, was dieser eine Zug bewirkt.',
    Start: 'Start',
    'Key moment 1 of 3': 'Schlüsselmoment 1 von 3',
    "**Ra3! This is the core of the whole defense.** Your rook takes the 3rd rank, and **Black's king must never step onto it.** (Defending with Black, it's the 6th rank.) Hold that rank and the king can never get in front of its pawn.":
      '**Ra3! Das ist der Kern der ganzen Verteidigung.** Dein Turm besetzt die 3. Reihe, und **der schwarze König darf sie nie betreten.** (Verteidigst du mit Schwarz, ist es die 6. Reihe.) Halte diese Reihe, und der König kommt nie vor seinen Bauern.',
    KEY: 'SCHLÜSSEL',
    'NO ENTRY': 'KEIN ZUTRITT',
    'Black tries something': 'Schwarz probiert etwas',
    "**Rh2.** Black's rook moves around. **It doesn't touch the real problem:** the king still can't set foot on the 3rd rank.":
      '**Rh2.** Der schwarze Turm zieht umher. **Er rührt das eigentliche Problem nicht an:** Der König kann die 3. Reihe immer noch nicht betreten.',
    'White waits': 'Weiß wartet',
    '**Kd1.** Nothing urgent to do. **While the rook holds the 3rd rank, White just waits.** Black has no way to make progress.':
      '**Kd1.** Nichts Dringendes zu tun. **Solange der Turm die 3. Reihe hält, wartet Weiß einfach.** Schwarz hat keinen Weg, voranzukommen.',
    'The king creeps closer': 'Der König schleicht heran',
    '**Kf4.** The king creeps closer. **f3 and g3 are still on the guarded rank**, still off-limits.':
      '**Kf4.** Der König schleicht näher. **f3 und g3 liegen noch auf der bewachten Reihe**, immer noch tabu.',
    'Still waiting': 'Weiter warten',
    '**Ke1.** Still no need to commit. **The rook alone does all the defending.**':
      '**Ke1.** Immer noch kein Grund, sich festzulegen. **Der Turm allein erledigt die ganze Verteidigung.**',
    'The pawn steps onto the rank': 'Der Bauer betritt die Reihe',
    '**e3.** This changes everything. **The pawn just stepped onto the rank your rook was guarding.** Something has to give.':
      '**e3.** Das ändert alles. **Der Bauer hat gerade die Reihe betreten, die dein Turm bewacht hat.** Irgendetwas muss nachgeben.',
    PAWN: 'BAUER',
    'Key moment 2 of 3': 'Schlüsselmoment 2 von 3',
    "**Ra8! Remember this picture too.** The moment the pawn steps onto that rank, **don't stay and don't grab it. Swing the rook behind the pawn.** Pawn steps onto the rank, rook goes behind it.":
      '**Ra8! Merk dir auch dieses Bild.** Sobald der Bauer diese Reihe betritt, **bleib nicht stehen und schlag ihn nicht. Schwenk den Turm hinter den Bauern.** Bauer betritt die Reihe, Turm geht dahinter.',
    TRIGGER: 'AUSLÖSER',
    BEHIND: 'DAHINTER',
    'The king joins the pawn': 'Der König geht zum Bauern',
    "**Kf3.** The rank is clear, so the king joins the pawn. **It doesn't matter. The checks are coming.**":
      '**Kf3.** Die Reihe ist frei, also geht der König zum Bauern. **Egal. Die Schachs kommen.**',
    'The first check': 'Das erste Schach',
    '**Rf8+.** Check from behind. **The king has to move**, and it never gets comfortable enough to push the pawn.':
      '**Rf8+.** Schach von hinten. **Der König muss ziehen**, und er kommt nie zur Ruhe, um den Bauern vorzuschieben.',
    CHECK: 'SCHACH',
    'Key moment 3 of 3': 'Schlüsselmoment 3 von 3',
    "**Re8+, Rf8+, Re8+. Remember this picture.** The rook follows the king and keeps checking. **The king never gets close enough to chase it, and can't leave its pawn to try.** That's a draw.":
      '**Re8+, Rf8+, Re8+. Merk dir dieses Bild.** Der Turm folgt dem König und gibt immer weiter Schach. **Der König kommt nie nah genug heran, um ihn zu verjagen, und kann seinen Bauern nicht verlassen, um es zu versuchen.** Das ist Remis.',
    'TOO FAR': 'ZU WEIT',
    ALONE: 'ALLEIN',
    'Now you hold the draw': 'Jetzt hältst du das Remis',
    '**Same position, you play White.** Black answers the same way. Stuck? Hit **Hint**.':
      '**Dieselbe Stellung, du spielst Weiß.** Schwarz antwortet genauso. Kommst du nicht weiter? Tippe auf **Tipp**.',
    'Three pictures': 'Drei Bilder',
    '**Remember these three, and this endgame is always a draw:**':
      '**Merk dir diese drei, und dieses Endspiel ist immer Remis:**',
    'Rook on the 3rd rank (the 6th if you defend with Black). **The enemy king must never step onto it.**':
      'Turm auf der 3. Reihe (der 6., wenn du mit Schwarz verteidigst). **Der gegnerische König darf sie nie betreten.**',
    'The moment the pawn steps onto that rank, rook goes behind it.':
      'Sobald der Bauer diese Reihe betritt, geht der Turm hinter ihn.',
    'Then check forever. The king can never get close enough to stop it.':
      'Dann Schach für immer. Der König kommt nie nah genug heran, um es zu stoppen.',
    "Let's go": 'Los geht’s',
    "**Rxe3?? Kxe3** and your rook is gone. **Don't grab it. Swing behind the pawn.**":
      '**Rxe3?? Kxe3** und dein Turm ist weg. **Schlag ihn nicht. Geh hinter den Bauern.**',
    '**The rank between the king and the pawn.**':
      '**Die Reihe zwischen König und Bauer.**',
    "That doesn't block anything yet. **Which rank is between Black's king and pawn?**":
      'Das blockiert noch nichts. **Welche Reihe liegt zwischen dem schwarzen König und seinem Bauern?**',
    "**Don't touch the rook.** Just move your king.":
      '**Lass den Turm in Ruhe.** Zieh nur deinen König.',
    "Don't move the rook off the 3rd rank. **Move the king instead.**":
      'Zieh den Turm nicht von der 3. Reihe weg. **Zieh stattdessen den König.**',
    '**Still nothing to do.** Another quiet king move.':
      '**Immer noch nichts zu tun.** Noch ein ruhiger Königszug.',
    'The rook stays on the 3rd rank until the pawn forces it. **Move the king.**':
      'Der Turm bleibt auf der 3. Reihe, bis der Bauer ihn dazu zwingt. **Zieh den König.**',
    '**The pawn stepped onto your rank.** Get behind it.':
      '**Der Bauer hat deine Reihe betreten.** Geh hinter ihn.',
    "Don't grab it, don't stay. **Get your rook behind the pawn.**":
      'Nicht schlagen, nicht stehen bleiben. **Bring deinen Turm hinter den Bauern.**',
    '**Check from behind.**': '**Schach von hinten.**',
    "You're lined up behind the pawn. **Check the king from the back rank.**":
      'Du stehst hinter dem Bauern. **Gib dem König Schach von der Grundreihe.**',
    '**Follow the king. Check again.**': '**Folge dem König. Wieder Schach.**',
    '**Follow the king and check it again.**':
      '**Folge dem König und gib wieder Schach.**',
    '**Keep checking.**': '**Weiter Schach geben.**',
    '**Keep checking from behind.**': '**Weiter Schach von hinten geben.**',
    '**One more check. This is the draw.**':
      '**Noch ein Schach. Das ist das Remis.**',
    '**One more check from behind.**': '**Noch ein Schach von hinten.**',
    '**Ra3.** Key moment 1, the core: **the king must never step onto the 3rd rank.**':
      '**Ra3.** Schlüsselmoment 1, der Kern: **Der König darf die 3. Reihe nie betreten.**',
    '**Ra8.** Key moment 2. Pawn on the rank, rook behind it.':
      '**Ra8.** Schlüsselmoment 2. Bauer auf der Reihe, Turm dahinter.',
    "**Re8+. Draw held.** Key moment 3: the king can't escape the checks and can't leave its pawn. **Rank, behind, check forever.**":
      '**Re8+. Remis gehalten.** Schlüsselmoment 3: Der König entkommt den Schachs nicht und kann seinen Bauern nicht verlassen. **Reihe, dahinter, Schach für immer.**',
    'Not this line. **Think back to the three pictures.**':
      'Nicht diese Variante. **Denk an die drei Bilder.**',
  },
  'l3-d10-overloading': {
    Overloading: 'Die Überlastung',
    'Lesson complete.': 'Lektion geschafft.',
    'A piece defending two things at once can only save one. **Attack the first, and the second one is yours.**':
      'Eine Figur, die zwei Dinge gleichzeitig verteidigt, kann nur eins retten. **Greif das erste an, und das zweite gehört dir.**',
    'A piece defending two things at once is one hit away from failing at both. **Take the first thing. The trade drags the defender away from the second, and that one is free.**':
      'Eine Figur, die zwei Dinge gleichzeitig verteidigt, ist einen Schlag davon entfernt, bei beiden zu versagen. **Schlag das erste. Der Tausch zieht den Verteidiger vom zweiten weg, und das ist dann umsonst.**',
    Start: 'Start',
    'Worked example': 'Durchgespieltes Beispiel',
    "Watch this one first. **Black's rook on d5 guards two things: the rook on d8 and the knight on h5.** Take on d8 with check. When it recaptures, h5 is left alone. Follow the arrow.":
      'Schau dir zuerst dieses an. **Der schwarze Turm auf d5 deckt zwei Dinge: den Turm auf d8 und den Springer auf h5.** Schlag auf d8 mit Schach. Wenn er zurückschlägt, steht h5 allein. Folge dem Pfeil.',
    OVERLOADED: 'ÜBERLASTET',
    'JOB 1': 'AUFGABE 1',
    'JOB 2': 'AUFGABE 2',
    'Follow the arrow: **Rxd8+.**': 'Folge dem Pfeil: **Rxd8+.**',
    'Not that. **Follow the arrow: Rxd8+.**':
      'Nicht das. **Folge dem Pfeil: Rxd8+.**',
    'Rxd8, his only move. **The rook just left h5 alone.**':
      'Rxd8, sein einziger Zug. **Der Turm hat h5 gerade allein gelassen.**',
    '**Take the knight.**': '**Schlag den Springer.**',
    PRIZE: 'BEUTE',
    'Not that. **Take the knight on h5.**':
      'Nicht das. **Schlag den Springer auf h5.**',
    'PRIZE!': 'BEUTE!',
    '**Rxd8+.** Check. **Black has exactly one reply.**':
      '**Rxd8+.** Schach. **Schwarz hat genau eine Antwort.**',
    "**Bxh5.** An even trade, then a free knight. **The rook couldn't be in two places at once.** Your turn from here.":
      '**Bxh5.** Ein gleicher Tausch, dann ein Springer umsonst. **Der Turm konnte nicht an zwei Orten gleichzeitig sein.** Ab hier bist du dran.',
    'Overload it': 'Überlaste ihn',
    "**White to move.** Black's e6 pawn guards two pieces at once. **Trade the first one off.**":
      '**Weiß am Zug.** Der schwarze e6-Bauer deckt zwei Figuren gleichzeitig. **Tausch die erste ab.**',
    '**The e6 pawn guards d5 and f5.** Take one of them.':
      '**Der e6-Bauer deckt d5 und f5.** Schlag eine davon.',
    'Not yet. **Take one of the pieces that pawn guards.**':
      'Noch nicht. **Schlag eine der Figuren, die dieser Bauer deckt.**',
    'exd5. **The pawn left e6.**': 'exd5. **Der Bauer hat e6 verlassen.**',
    '**Nothing guards f5 now.**': '**Jetzt deckt nichts mehr f5.**',
    'Not that. **Take the bishop on f5.**':
      'Nicht das. **Schlag den Läufer auf f5.**',
    '**Bxd5.** An even trade. If the pawn takes back, **it stops guarding f5.**':
      '**Bxd5.** Ein gleicher Tausch. Wenn der Bauer zurückschlägt, **deckt er f5 nicht mehr.**',
    '**Nxf5.** One pawn, two jobs. **It could only keep one.**':
      '**Nxf5.** Ein Bauer, zwei Aufgaben. **Er konnte nur eine erfüllen.**',
    "**White to move.** Black's queen on e8 guards two things: **the knight on e7 and the rook on a8.** Start unraveling it.":
      '**Weiß am Zug.** Die schwarze Dame auf e8 deckt zwei Dinge: **den Springer auf e7 und den Turm auf a8.** Fang an, das aufzudröseln.',
    '**The queen guards e7 and a8.** Take the knight first.':
      '**Die Dame deckt e7 und a8.** Schlag zuerst den Springer.',
    'Not yet. **Take the piece the queen guards on the e-file.**':
      'Noch nicht. **Schlag die Figur, die die Dame auf der e-Linie deckt.**',
    'Qxe7. **The queen left the 8th rank.**':
      'Qxe7. **Die Dame hat die 8. Reihe verlassen.**',
    '**Nothing guards a8 now.** Take it, with check.':
      '**Jetzt deckt nichts mehr a8.** Schlag ihn, mit Schach.',
    'Not that. **Take the rook on a8.**':
      'Nicht das. **Schlag den Turm auf a8.**',
    'Qf8, the only block that is not mate. **Look what it walked into.**':
      'Qf8, das einzige Dazwischenziehen, das kein Matt ist. **Schau, wo sie hineingelaufen ist.**',
    '**Take the queen.**': '**Schlag die Dame.**',
    'Not that. **Take the queen on f8.**':
      'Nicht das. **Schlag die Dame auf f8.**',
    "**Rxe7.** Looks like a rook for a knight. **It isn't.**":
      '**Rxe7.** Sieht aus wie ein Turm für einen Springer. **Ist es nicht.**',
    '**Qxa8+.** The rook falls with check.':
      '**Qxa8+.** Der Turm fällt mit Schach.',
    '**Qxf8+.** Rook, then queen. **The queen could guard the knight or the rook, never both.**':
      '**Qxf8+.** Erst der Turm, dann die Dame. **Die Dame konnte den Springer oder den Turm decken, nie beide.**',
    "**White to move.** Black's queen on a8 does two jobs: **guards the bishop on d5 and blocks your a-pawn.** Attack the bishop.":
      '**Weiß am Zug.** Die schwarze Dame auf a8 hat zwei Aufgaben: **den Läufer auf d5 decken und deinen a-Bauern blockieren.** Greif den Läufer an.',
    '**The queen guards d5 and blocks a8.** Take the bishop.':
      '**Die Dame deckt d5 und blockiert a8.** Schlag den Läufer.',
    'Not yet. **Attack what the queen guards on the long diagonal.**':
      'Noch nicht. **Greif an, was die Dame auf der langen Diagonale deckt.**',
    'Qxd5. **The queen left a8.**': 'Qxd5. **Die Dame hat a8 verlassen.**',
    '**Promote.**': '**Wandle um.**',
    'Not that. **Push the pawn and promote.**':
      'Nicht das. **Schieb den Bauern vor und wandle um.**',
    '**Nxd5.** If the queen takes back, **a8 is free.**':
      '**Nxd5.** Wenn die Dame zurückschlägt, **ist a8 frei.**',
    '**a8=Q.** A brand new queen. **One queen, two jobs, and she could only keep one.**':
      '**a8=Q.** Eine brandneue Dame. **Eine Dame, zwei Aufgaben, und sie konnte nur eine erfüllen.**',
    'From a real game': 'Aus einer echten Partie',
    "**White to move.** Black's queen on d8 has two jobs. **Find them, then hit the first one.**":
      '**Weiß am Zug.** Die schwarze Dame auf d8 hat zwei Aufgaben. **Finde sie, dann triff die erste.**',
    'From real games': 'Aus echten Partien',
    'Now two positions from real games. **Same idea: one defender, two jobs.** Both count.':
      'Jetzt zwei Stellungen aus echten Partien. **Dieselbe Idee: ein Verteidiger, zwei Aufgaben.** Beide zählen.',
    "Let's go": 'Los geht’s',
    '**The queen guards the bishop on e7 and the back rank.**':
      '**Die Dame deckt den Läufer auf e7 und die Grundreihe.**',
    'Not yet. **Take the piece the queen guards.**':
      'Noch nicht. **Schlag die Figur, die die Dame deckt.**',
    'Qxe7. **The queen left the back rank.**':
      'Qxe7. **Die Dame hat die Grundreihe verlassen.**',
    '**The back rank has no guard now.**':
      '**Die Grundreihe ist jetzt ungedeckt.**',
    'Not that. **Check on the back rank.**':
      'Nicht das. **Schach auf der Grundreihe.**',
    'Qd8, the only block.': 'Qd8, das einzige Dazwischenziehen.',
    '**Take the queen. It is mate.**': '**Schlag die Dame. Es ist Matt.**',
    'Not that. **Take on d8.**': 'Nicht das. **Schlag auf d8.**',
    '**Rxe7!** If the queen takes back, **the back rank is empty.**':
      '**Rxe7!** Wenn die Dame zurückschlägt, **ist die Grundreihe leer.**',
    '**Qc8+.** Check on the rank the queen just left.':
      '**Qc8+.** Schach auf der Reihe, die die Dame gerade verlassen hat.',
    '**Qxd8#.** The queen guarded the bishop and the back rank. **She could only keep one.**':
      '**Qxd8#.** Die Dame deckte den Läufer und die Grundreihe. **Sie konnte nur eine Aufgabe erfüllen.**',
    '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**':
      '**Weiß am Zug.** Ein schwarzer Bauer deckt zwei Figuren. **Finde ihn, dann schlag die erste Figur.**',
    '**The c6 pawn guards the knight on b5 and the bishop on d5.**':
      '**Der c6-Bauer deckt den Springer auf b5 und den Läufer auf d5.**',
    'cxb5. **The pawn left c6.**': 'cxb5. **Der Bauer hat c6 verlassen.**',
    '**Nothing guards d5 now.**': '**Jetzt deckt nichts mehr d5.**',
    'Not that. **Take the bishop on d5.**':
      'Nicht das. **Schlag den Läufer auf d5.**',
    '**Rxb5!** If the pawn takes back, **it stops guarding d5.**':
      '**Rxb5!** Wenn der Bauer zurückschlägt, **deckt er d5 nicht mehr.**',
    '**Qxd5+.** The bishop falls with check. **One pawn, two pieces to guard. It could only keep one.**':
      '**Qxd5+.** Der Läufer fällt mit Schach. **Ein Bauer, zwei Figuren zu decken. Er konnte nur eine halten.**',
  },
  'l3-d11-opposition-draw': {
    'King vs. Pawn: Opposition Draw':
      'König gegen Bauer: Remis durch Opposition',
    'Lesson complete.': 'Lektion geschafft.',
    "A lone king holds king and pawn: **never let the enemy king get ahead of its pawn**, take the opposition when it's offered, **use the waiting move when it isn't.** Every move exact, and it's a draw.":
      'Ein einzelner König hält König und Bauer: **Lass den gegnerischen König nie vor seinen Bauern kommen**, nimm die Opposition, wenn sie sich bietet, **und spiel den Wartezug, wenn nicht.** Jeder Zug genau, und es ist Remis.',
    'Opposition Draw': 'Remis durch Opposition',
    'The opposition draw': 'Das Remis durch Opposition',
    "Never let the enemy king get in front of its pawn. **Push it back with opposition**, and the pawn has to advance to get anywhere. **That's a draw, only if you play it exactly right.** One wrong move can turn it into a loss.":
      'Lass den gegnerischen König nie vor seinen Bauern kommen. **Dräng ihn mit der Opposition zurück**, und der Bauer muss vorrücken, um irgendwohin zu kommen. **Das ist Remis, aber nur, wenn du es genau richtig spielst.** Ein falscher Zug kann es in eine Niederlage verwandeln.',
    'Learn the draw': 'Lerne das Remis',
    Opposition: 'Opposition',
    "**Ke6. Opposition!** Don't let the king get ahead of its pawn. **Face it, two squares apart on the same file.** Hold this and White can't make progress.":
      '**Ke6. Opposition!** Lass den König nicht vor seinen Bauern. **Stell dich ihm gegenüber, zwei Felder entfernt auf derselben Linie.** Halte das, und Weiß kommt nicht voran.',
    OPPOSITION: 'OPPOSITION',
    'White tests you': 'Weiß testet dich',
    'Kd3. White steps back instead of pushing. **Still a draw.**':
      'Kd3. Weiß geht zurück, statt vorzurücken. **Immer noch Remis.**',
    "**Kd5.** Same idea, new file. **Kings facing each other with White to move: you're fine.**":
      '**Kd5.** Dieselbe Idee, neue Linie. **Könige gegenüber und Weiß am Zug: Du stehst gut.**',
    'Kc3. White tries the other side.': 'Kc3. Weiß probiert die andere Seite.',
    'The waiting move': 'Der Wartezug',
    "**Kd6! Remember this one: the waiting move.** Don't chase the king sideways. **Step back onto the pawn's file and wait.** Wherever White goes next, you meet it with opposition.":
      '**Kd6! Merk dir diesen: den Wartezug.** Jag den König nicht seitlich. **Geh zurück auf die Linie des Bauern und warte.** Wohin Weiß auch geht, du antwortest mit der Opposition.',
    'WAITING MOVE': 'WARTEZUG',
    'Kd2. White tests whether you know this.':
      'Kd2. Weiß testet, ob du das kennst.',
    "**Kd5!** Back into opposition. **Take it every time it's offered.**":
      '**Kd5!** Zurück in die Opposition. **Nimm sie jedes Mal, wenn sie sich bietet.**',
    'Kd3. Same test, different square.': 'Kd3. Derselbe Test, anderes Feld.',
    '**Kd6! The waiting move again.** Whichever side White tries, you have the same answer.':
      '**Kd6! Wieder der Wartezug.** Welche Seite Weiß auch versucht, du hast dieselbe Antwort.',
    'Ke4. White finally picks a side.':
      'Ke4. Weiß entscheidet sich endlich für eine Seite.',
    '**Ke6. Opposition, right on time.** The waiting move set it up.':
      '**Ke6. Opposition, genau zur rechten Zeit.** Der Wartezug hat sie vorbereitet.',
    'The pawn pushes': 'Der Bauer rückt vor',
    '**d5+.** White has no useful king moves left, so **the pawn has to push.** Every push, you meet it again one rank closer.':
      '**d5+.** Weiß hat keine nützlichen Königszüge mehr, also **muss der Bauer vorrücken.** Bei jedem Vorstoß stellst du dich ihm eine Reihe näher wieder entgegen.',
    PUSH: 'VORSTOSS',
    'Hold the line': 'Halte die Linie',
    '**Kd6.** Same setup, one rank closer to the queening square.':
      '**Kd6.** Derselbe Aufbau, eine Reihe näher am Umwandlungsfeld.',
    'Kd4.': 'Kd4.',
    '**Kd7! The waiting move.** Closer to the edge, same technique.':
      '**Kd7! Der Wartezug.** Näher am Rand, dieselbe Technik.',
    'Kc5.': 'Kc5.',
    '**Kc7. Opposition!** Every flank try gets the same answer.':
      '**Kc7. Opposition!** Jeder Versuch über die Seite bekommt dieselbe Antwort.',
    '**d6+.** Forced again. You know what to do.':
      '**d6+.** Wieder erzwungen. Du weißt, was zu tun ist.',
    'Kd7.': 'Kd7.',
    'Kd5.': 'Kd5.',
    '**Kd8! The waiting move**, on the back rank. **The technique holds all the way to the edge.**':
      '**Kd8! Der Wartezug**, auf der Grundreihe. **Die Technik hält bis zum Rand.**',
    'Ke6.': 'Ke6.',
    '**Ke8. Opposition!** Last rank, same idea.':
      '**Ke8. Opposition!** Letzte Reihe, dieselbe Idee.',
    "**d7+.** One square from queening, and **it still doesn't matter.**":
      '**d7+.** Ein Feld vor der Umwandlung, und **es spielt immer noch keine Rolle.**',
    '**Kd8! The waiting move, one last time.** Right in front of the pawn, blocking the queening square.':
      '**Kd8! Der Wartezug, ein letztes Mal.** Direkt vor dem Bauern, er blockiert das Umwandlungsfeld.',
    Stalemate: 'Patt',
    "Kd6. **Stalemate. Draw!** Black's king has no legal move and isn't in check. **Play it exactly like this.** One wrong move anywhere can turn it into a loss.":
      'Kd6. **Patt. Remis!** Der schwarze König hat keinen legalen Zug und steht nicht im Schach. **Spiel es genau so.** Ein falscher Zug irgendwo kann es in eine Niederlage verwandeln.',
    STALEMATE: 'PATT',
    '**Opposition!** Kings face to face, and Black has to give way.':
      '**Opposition!** Könige Auge in Auge, und Schwarz muss weichen.',
    '**Opposition.** That is the move.': '**Opposition.** Das ist der Zug.',
    "**Opposition!** Black's king can't get past.":
      '**Opposition!** Der schwarze König kommt nicht vorbei.',
    "**The waiting move.** Back on the pawn's file. Now meet whatever comes.":
      '**Der Wartezug.** Zurück auf die Linie des Bauern. Jetzt reagiere auf das, was kommt.',
    '**Waiting move.** Stay in front of the pawn and let Black commit.':
      '**Wartezug.** Bleib vor dem Bauern und lass Schwarz sich festlegen.',
    "That lets Black's king get ahead of the pawn. **Stay in its path:** opposition when it's offered, the waiting move when it isn't.":
      'Damit kommt der schwarze König vor den Bauern. **Bleib ihm im Weg:** Opposition, wenn sie sich bietet, den Wartezug, wenn nicht.',
    'Now you hold the draw': 'Jetzt hältst du das Remis',
    "**You're White now, the lone king.** Same technique, mirrored. Hold the draw until the game ends.":
      '**Du spielst jetzt Weiß, den einzelnen König.** Dieselbe Technik, gespiegelt. Halte das Remis bis zum Ende der Partie.',
    'Your turn': 'Du bist dran',
    "Same idea, mirrored. **You're White now, the lone king.** A move that loses gets taken back. Stuck? Hit **Hint**. Hold it until the draw.":
      'Dieselbe Idee, gespiegelt. **Du spielst jetzt Weiß, den einzelnen König.** Ein Zug, der verliert, wird zurückgenommen. Kommst du nicht weiter? Tippe auf **Tipp**. Halte bis zum Remis.',
    "Let's go": 'Los geht’s',
    "**Draw held.** Opposition when it's offered, the waiting move when it isn't.":
      '**Remis gehalten.** Opposition, wenn sie sich bietet, den Wartezug, wenn nicht.',
  },
  'l3-d12-queens-gambit': {
    "Queen's Gambit": 'Damengambit',
    'Lesson complete.': 'Lektion geschafft.',
    "The Queen's Gambit isn't about keeping the pawn. **It's about trading on d5 and using the open files that trade leaves behind.** 15 moves deep, both times.":
      'Beim Damengambit geht es nicht darum, den Bauern zu behalten. **Es geht darum, auf d5 zu tauschen und die offenen Linien zu nutzen, die dieser Tausch hinterlässt.** 15 Züge tief, beide Male.',
    'One of the most played, most respected ways to open as White. **Despite the name, you almost never give the pawn away for good.** Today: the first 15 moves of the main line. Watch the plan: **trade on d5, then pile rooks and queen onto the open files.**':
      'Eine der meistgespielten und angesehensten Arten, mit Weiß zu eröffnen. **Trotz des Namens gibst du den Bauern fast nie endgültig her.** Heute: die ersten 15 Züge der Hauptvariante. Achte auf den Plan: **auf d5 tauschen, dann Türme und Dame auf den offenen Linien sammeln.**',
    Start: 'Start',
    "Learn it: the Queen's Gambit": 'Lerne es: das Damengambit',
    "You're White. **Play each move on the board or tap it here.** Black answers with the main line.":
      'Du hast Weiß. **Spiel jeden Zug auf dem Brett oder tippe ihn hier an.** Schwarz antwortet mit der Hauptvariante.',
    GAMBIT: 'GAMBIT',
    PINNED: 'GEFESSELT',
    'STILL PINNED': 'IMMER NOCH GEFESSELT',
    'THE TRADE': 'DER TAUSCH',
    'OPEN FILE': 'OFFENE LINIE',
    "**d4.** The queen's pawn takes the center. It opens the door for the whole plan.":
      '**d4.** Der Damenbauer besetzt das Zentrum. Er öffnet die Tür für den ganzen Plan.',
    "**c4. This is the Queen's Gambit.** You offer the c-pawn. **It almost always comes back**, so the name is a bit of a lie.":
      '**c4. Das ist das Damengambit.** Du bietest den c-Bauern an. **Er kommt fast immer zurück**, also lügt der Name ein bisschen.',
    '**Nc3.** Development, and **more pressure on d5.**':
      '**Nc3.** Entwicklung, und **mehr Druck auf d5.**',
    '**Bg5.** The move that names the line. **It pins the knight to the queen on d8.**':
      '**Bg5.** Der Zug, der der Variante ihren Namen gibt. **Er fesselt den Springer an die Dame auf d8.**',
    '**e3.** Supports d4 and **opens a path for your other bishop.**':
      '**e3.** Stützt d4 und **öffnet deinem anderen Läufer den Weg.**',
    '**Nf3.** A second defender for d4.':
      '**Nf3.** Ein zweiter Verteidiger für d4.',
    '**Bh4.** You keep the bishop and **keep the pin alive.**':
      '**Bh4.** Du behältst den Läufer und **hältst die Fesselung aufrecht.**',
    '**cxd5.** The gambit pawn does its job. **You resolve the center on your terms.**':
      '**cxd5.** Der Gambitbauer erfüllt seinen Zweck. **Du klärst das Zentrum zu deinen Bedingungen.**',
    '**Bxe7.** The bishop cashes in the pin it held since move 4.':
      '**Bxe7.** Der Läufer kassiert die Fesselung, die er seit dem 4. Zug gehalten hat.',
    '**Nxd5! The key moment.** A second trade right on d5. **This is what the opening was building toward.**':
      '**Nxd5! Der Schlüsselmoment.** Ein zweiter Tausch, genau auf d5. **Darauf hat die Eröffnung hingearbeitet.**',
    '**Rc1! The plan pays off.** The trades opened the c-file, and **your rook takes it first.**':
      '**Rc1! Der Plan geht auf.** Die Tausche haben die c-Linie geöffnet, und **dein Turm besetzt sie zuerst.**',
    "**Bd3.** The last bishop comes out, **aiming at Black's kingside** and watching d5.":
      '**Bd3.** Der letzte Läufer kommt heraus, **zielt auf den schwarzen Königsflügel** und beobachtet d5.',
    "**O-O.** Development done, king safe. **Now it's all about the open files.**":
      '**O-O.** Entwicklung fertig, König sicher. **Jetzt dreht sich alles um die offenen Linien.**',
    '**Qb3.** The queen hits **two weaknesses at once: d5 and b6.**':
      '**Qb3.** Die Dame trifft **zwei Schwächen auf einmal: d5 und b6.**',
    "**Rfd1.** Both rooks on the two open files, the queen on two weaknesses. **That's the Queen's Gambit Declined in one picture.**":
      '**Rfd1.** Beide Türme auf den beiden offenen Linien, die Dame auf zwei Schwächen. **Das ist das Abgelehnte Damengambit in einem Bild.**',
    'd5. Black meets the center head on. **Now White has an idea ready.**':
      'd5. Schwarz stellt sich dem Zentrum direkt entgegen. **Jetzt hat Weiß schon eine Idee parat.**',
    "e6. **This is the Declined part.** Black doesn't take, just supports d5 and opens a path for the bishop.":
      'e6. **Das ist der abgelehnte Teil.** Schwarz schlägt nicht, sondern stützt d5 und öffnet dem Läufer den Weg.',
    'Nf6. Black develops and **adds a defender to d5.**':
      'Nf6. Schwarz entwickelt und **stellt d5 einen weiteren Verteidiger zur Seite.**',
    'Be7. Black takes the sting out of the pin and **gets ready to castle.**':
      'Be7. Schwarz nimmt der Fesselung den Stachel und **bereitet die Rochade vor.**',
    'O-O. Black tucks the king away kingside.':
      'O-O. Schwarz bringt den König am Königsflügel in Sicherheit.',
    'h6. **A direct question to your bishop:** trade, or step back?':
      'h6. **Eine direkte Frage an deinen Läufer:** tauschen oder zurückgehen?',
    'b6. Black prepares Bb7, **aiming down the long diagonal.**':
      'b6. Schwarz bereitet Bb7 vor **und zielt über die lange Diagonale.**',
    'Nxd5. Black takes back with the knight, back in the center.':
      'Nxd5. Schwarz schlägt mit dem Springer zurück, wieder im Zentrum.',
    'Qxe7. Black takes back with the queen.':
      'Qxe7. Schwarz schlägt mit der Dame zurück.',
    'exd5. **This is the structure for the rest of the game:** a lonely pawn on d5, **open c- and d-files on both sides of it.**':
      'exd5. **Das ist die Struktur für den Rest der Partie:** ein einsamer Bauer auf d5, **offene c- und d-Linien auf beiden Seiten davon.**',
    TARGET: 'ZIEL',
    'Bb7. Black finally develops the last bishop, following through on b6.':
      'Bb7. Schwarz entwickelt endlich den letzten Läufer und vollendet die Idee von b6.',
    "Nd7. Black's last piece comes out, ready to fight for the open files.":
      'Nd7. Die letzte schwarze Figur kommt heraus, bereit, um die offenen Linien zu kämpfen.',
    'Rac8. **Black contests the c-file** instead of handing it over.':
      'Rac8. **Schwarz kämpft um die c-Linie**, statt sie herzugeben.',
    'a5. Holds b6 in place and **gains a little queenside space.**':
      'a5. Hält b6 an seinem Platz und **gewinnt etwas Raum am Damenflügel.**',
    'Qd6. **Black adds a direct defender to d5.** The position is balanced, and **White has the easier plan.**':
      'Qd6. **Schwarz stellt d5 einen direkten Verteidiger zur Seite.** Die Stellung ist ausgeglichen, und **Weiß hat den einfacheren Plan.**',
    "**That's the Queen's Gambit Declined.** Trade on d5, take the open files. **Now play it yourself.**":
      '**Das ist das Abgelehnte Damengambit.** Auf d5 tauschen, die offenen Linien besetzen. **Jetzt spiel es selbst.**',
    "We're learning this exact line first. **Follow it through once**, then branch out later.":
      'Wir lernen zuerst genau diese Variante. **Geh sie einmal komplett durch**, später kannst du andere ausprobieren.',
    'Opening test': 'Eröffnungstest',
    "Same line, the Queen's Gambit Declined. **This time you find White's moves.**":
      'Dieselbe Variante, das Abgelehnte Damengambit. **Diesmal findest du die weißen Züge.**',
    "Same line, no explanations. **You find White's moves.** Hints are there if you get stuck.":
      'Dieselbe Variante, ohne Erklärungen. **Du findest die weißen Züge.** Tipps gibt es, wenn du nicht weiterkommst.',
    "Let's go": 'Los geht’s',
    '**One of the two most popular first moves.**':
      '**Einer der zwei beliebtesten ersten Züge.**',
    "**The move that makes it the Queen's Gambit.**":
      '**Der Zug, der daraus das Damengambit macht.**',
    "**Develop, and add pressure on Black's center pawn.**":
      '**Entwickle und erhöhe den Druck auf den schwarzen Zentrumsbauern.**',
    '**Pin the knight to the queen.**': '**Fessle den Springer an die Dame.**',
    '**Support d4 and free the other bishop.**':
      '**Stütze d4 und befreie den anderen Läufer.**',
    '**A second defender for the center.**':
      '**Ein zweiter Verteidiger für das Zentrum.**',
    '**Keep the pin alive.**': '**Halte die Fesselung aufrecht.**',
    '**The gambit pawn finally does its job.**':
      '**Der Gambitbauer erfüllt endlich seinen Zweck.**',
    '**Cash in the pin from move 4.**':
      '**Kassiere die Fesselung aus dem 4. Zug.**',
    '**The key central trade.**': '**Der entscheidende Zentrumstausch.**',
    '**The c-file is wide open. Claim it first.**':
      '**Die c-Linie ist weit offen. Besetz sie zuerst.**',
    '**The last bishop, aiming at the kingside.**':
      '**Der letzte Läufer, mit Ziel Königsflügel.**',
    '**Development done. Get the king safe.**':
      '**Entwicklung fertig. Bring den König in Sicherheit.**',
    '**Hit d5 and b6 at the same time.**': '**Triff d5 und b6 gleichzeitig.**',
    '**The second open file. Double up on it.**':
      '**Die zweite offene Linie. Verdopple darauf.**',
    '**The whole line, from memory.** Trade on d5, take the c- and d-files, hit d5 and b6.':
      '**Die ganze Variante, aus dem Gedächtnis.** Auf d5 tauschen, die c- und d-Linie besetzen, d5 und b6 angreifen.',
    'Not this line. **Think back to the moves you just played.**':
      'Nicht diese Variante. **Denk an die Züge, die du gerade gespielt hast.**',
  },
  'l3-d13-outposts': {
    Outposts: 'Vorposten',
    'Lesson complete.': 'Lektion geschafft.',
    'An outpost is a square the enemy pawns can never reach, guarded by one of yours. **Remove the guard before you land, use the holes their pawns leave, and check every route.**':
      'Ein Vorposten ist ein Feld, das die gegnerischen Bauern nie erreichen können, gedeckt von einem deiner Bauern. **Schalte den Wächter aus, bevor du landest, nutze die Löcher, die ihre Bauern lassen, und prüfe jeden Weg.**',
    "Rooks want open files. Bishops want open diagonals. **A knight wants an outpost:** a square on the enemy side that their pawns can never attack, guarded by one of yours. **Park a knight there and it's a monster for the rest of the game.**":
      'Türme wollen offene Linien. Läufer wollen offene Diagonalen. **Ein Springer will einen Vorposten:** ein Feld auf der gegnerischen Seite, das ihre Bauern nie angreifen können, gedeckt von einem deiner Bauern. **Stell dort einen Springer hin, und er ist für den Rest der Partie ein Monster.**',
    Start: 'Start',
    'What counts as an outpost': 'Was als Vorposten zählt',
    "**c5 and e6 are outposts for White.** No black pawn can ever attack them, and a white pawn already guards each one: d4 guards c5, f5 guards e6. **e4 is an outpost for Black**, guarded by d5. Two things, every time: **their pawns can't touch it, and one of yours defends it.**":
      '**c5 und e6 sind Vorposten für Weiß.** Kein schwarzer Bauer kann sie je angreifen, und ein weißer Bauer deckt bereits jedes davon: d4 deckt c5, f5 deckt e6. **e4 ist ein Vorposten für Schwarz**, gedeckt von d5. Zwei Dinge, jedes Mal: **Ihre Bauern kommen nicht heran, und einer deiner Bauern deckt ihn.**',
    OUTPOST: 'VORPOSTEN',
    'BLACK OUTPOST': 'SCHWARZER VORPOSTEN',
    "Don't land too early": 'Lande nicht zu früh',
    '**d5 is a great outpost for your knight.** Jump there now, though, and Black just trades it off: **Nxd5, exd5, and your knight is gone from it.** The guard has to go first.':
      '**d5 ist ein toller Vorposten für deinen Springer.** Springst du aber jetzt dorthin, tauscht Schwarz ihn einfach ab: **Nxd5, exd5, und dein Springer ist weg.** Zuerst muss der Wächter weg.',
    GUARD: 'WÄCHTER',
    'Remove the guard': 'Schalte den Wächter aus',
    '**Bxf6!** Trade off the piece that guards the outpost, **not the piece you want sitting there.**':
      '**Bxf6!** Tausch die Figur ab, die den Vorposten deckt, **nicht die Figur, die du dort hinstellen willst.**',
    'Bxf6. Black takes back. **Now nothing can ever challenge d5.**':
      'Bxf6. Schwarz schlägt zurück. **Jetzt kann nichts mehr d5 streitig machen.**',
    'Now land': 'Jetzt lande',
    '**Nd5!** Guarded by e4, untouchable by any black pawn, nothing left to trade it off. **Same square as before, and this time the knight stays.**':
      '**Nd5!** Gedeckt von e4, unantastbar für jeden schwarzen Bauern, nichts mehr da, um ihn abzutauschen. **Dasselbe Feld wie vorhin, und diesmal bleibt der Springer.**',
    'OUTPOST!': 'VORPOSTEN!',
    'Doubled pawns leave a hole': 'Doppelbauern hinterlassen ein Loch',
    "**White's doubled f-pawns leave a hole on f4.** Neither can ever cover it, and White has no e- or g-pawn to do it either. **That square will never be contested by a pawn.**":
      '**Die weißen f-Doppelbauern hinterlassen ein Loch auf f4.** Keiner von beiden kann es je decken, und Weiß hat keinen e- oder g-Bauern dafür. **Um dieses Feld wird nie ein Bauer kämpfen.**',
    DOUBLED: 'VERDOPPELT',
    HOLE: 'LOCH',
    'Head for the hole': 'Ab zum Loch',
    '**Nh5.** The knight heads for the hole: **f6, h5, f4. Two jumps.**':
      '**Nh5.** Der Springer steuert das Loch an: **f6, h5, f4. Zwei Sprünge.**',
    'Land on it': 'Lande darauf',
    "**Nf4!** The outpost, guarded by your e5 pawn, right in the middle of White's camp. **A doubled pawn isn't abstract. It's a square with your name on it.**":
      '**Nf4!** Der Vorposten, gedeckt von deinem e5-Bauern, mitten im weißen Lager. **Ein Doppelbauer ist nichts Abstraktes. Er ist ein Feld mit deinem Namen darauf.**',
    'Two routes': 'Zwei Wege',
    '**e5 is your outpost:** Black has no f-pawn, so no black pawn can ever attack it, and d4 guards it. The knight on f2 can get there **through d3 or through g4.** Check both first.':
      '**e5 ist dein Vorposten:** Schwarz hat keinen f-Bauern, also kann ihn kein schwarzer Bauer je angreifen, und d4 deckt ihn. Der Springer auf f2 kommt **über d3 oder über g4** dorthin. Prüf zuerst beide.',
    'One road is closed': 'Ein Weg ist versperrt',
    "**Black's bishop on a6 covers d3.** Play Nd3 and the bishop just takes it. **One road is closed.**":
      '**Der schwarze Läufer auf a6 deckt d3.** Spielst du Nd3, schlägt der Läufer einfach. **Ein Weg ist versperrt.**',
    COVERED: 'GEDECKT',
    'Take the other road': 'Nimm den anderen Weg',
    "**Ng4!** This route doesn't cross the bishop's diagonal at all.":
      '**Ng4!** Dieser Weg kreuzt die Diagonale des Läufers überhaupt nicht.',
    'Safe on the outpost': 'Sicher auf dem Vorposten',
    '**Ne5!** Safe on the outpost. **Check both routes before you commit.** If they can only block one, the other is yours.':
      '**Ne5!** Sicher auf dem Vorposten. **Prüf beide Wege, bevor du dich festlegst.** Wenn sie nur einen sperren können, gehört dir der andere.',
    'Find the outpost move': 'Finde den Vorpostenzug',
    "**White to move.** d5 is the outpost. **Don't jump there yet.** Deal with its guard first.":
      '**Weiß am Zug.** d5 ist der Vorposten. **Spring noch nicht hin.** Kümmere dich zuerst um seinen Wächter.',
    'Now you play it': 'Jetzt spielst du',
    'The same three ideas, plus one new position. **No explanations. Find the moves.** Hints are there if you need them.':
      'Dieselben drei Ideen, plus eine neue Stellung. **Keine Erklärungen. Finde die Züge.** Tipps gibt es, wenn du sie brauchst.',
    "Let's go": 'Los geht’s',
    'Not yet. **Nxd5 exd5** and your knight is traded off the outpost. **Remove the guard first.**':
      'Noch nicht. **Nxd5 exd5**, und dein Springer wird auf dem Vorposten abgetauscht. **Schalte zuerst den Wächter aus.**',
    '**The knight on f6 is the only piece that can ever take on d5.**':
      '**Der Springer auf f6 ist die einzige Figur, die je auf d5 schlagen kann.**',
    'Not yet. **Trade off the piece guarding d5 first.**':
      'Noch nicht. **Tausch zuerst die Figur ab, die d5 deckt.**',
    '**Now land on the outpost.**': '**Jetzt lande auf dem Vorposten.**',
    'Not that. **The knight goes to d5.**':
      'Nicht das. **Der Springer geht nach d5.**',
    '**Nd5.** Trade the guard, then land. **The knight stays for good.**':
      '**Nd5.** Den Wächter abtauschen, dann landen. **Der Springer bleibt für immer.**',
    "**Black to move.** White's doubled f-pawns left a hole. **Find your knight's path to it.**":
      '**Schwarz am Zug.** Die weißen f-Doppelbauern haben ein Loch hinterlassen. **Finde den Weg deines Springers dorthin.**',
    '**f4: no white pawn can ever cover it.**':
      '**f4: Kein weißer Bauer kann es je decken.**',
    "Not the right direction. **Where's the square White's pawns can never cover?**":
      'Nicht die richtige Richtung. **Welches Feld können die weißen Bauern nie decken?**',
    '**Land in the hole.**': '**Lande im Loch.**',
    'Not that. **The knight goes to f4.**':
      'Nicht das. **Der Springer geht nach f4.**',
    '**Nf4.** Parked in the hole, guarded by your e5 pawn.':
      '**Nf4.** Im Loch geparkt, gedeckt von deinem e5-Bauern.',
    '**White to move.** e5 is the outpost. **There are two ways there, and one is closed.** Find the other.':
      '**Weiß am Zug.** e5 ist der Vorposten. **Es gibt zwei Wege dorthin, und einer ist versperrt.** Finde den anderen.',
    "That hangs the knight. **Black's bishop on a6 covers d3.** Use the other route.":
      'Damit hängt der Springer. **Der schwarze Läufer auf a6 deckt d3.** Nimm den anderen Weg.',
    "**The a6 bishop's diagonal runs through d3.**":
      '**Die Diagonale des a6-Läufers verläuft über d3.**',
    'Not this path. **The knight has two routes to e5, and one is blocked.**':
      'Nicht dieser Weg. **Der Springer hat zwei Wege nach e5, und einer ist blockiert.**',
    '**Land on the outpost.**': '**Lande auf dem Vorposten.**',
    'Not that. **The knight goes to e5.**':
      'Nicht das. **Der Springer geht nach e5.**',
    '**Ne5.** Safe on the outpost, through the road that stayed open.':
      '**Ne5.** Sicher auf dem Vorposten, über den Weg, der offen geblieben ist.',
    'New position': 'Neue Stellung',
    '**White to move.** No hint about the square this time. **Find the best outpost for your knight, then the path there.**':
      '**Weiß am Zug.** Diesmal kein Hinweis auf das Feld. **Finde den besten Vorposten für deinen Springer, dann den Weg dorthin.**',
    '**d5: no black pawn can ever attack it, and your e4 pawn guards it.**':
      '**d5: Kein schwarzer Bauer kann es je angreifen, und dein e4-Bauer deckt es.**',
    "Not yet. **Find a square Black's pawns can never attack that one of yours guards.** Then the path.":
      'Noch nicht. **Finde ein Feld, das die schwarzen Bauern nie angreifen können und das einer deiner Bauern deckt.** Dann den Weg.',
    '**Nd5.** You found the square and the road. **Nothing can ever touch it there.**':
      '**Nd5.** Du hast das Feld und den Weg gefunden. **Dort kann ihn nichts mehr erreichen.**',
  },
  'l3-d14-game-vs-lara': {
    'Game vs Lara': 'Partie gegen Lara',
    'Game over vs. Lara ({rating})': 'Partie gegen Lara beendet ({rating})',
    'Lara ({rating})': 'Lara ({rating})',
    'Rated 1300–1500': 'Elo 1300–1500',
    'Meet Lara': 'Das ist Lara',
    "**A step up from Ben.** Lara attacks first and asks questions later. Today's rating: **{rating}**. Full game, no hints.":
      '**Eine Stufe über Ben.** Lara greift zuerst an und stellt erst danach Fragen. Heutige Wertung: **{rating}**. Ganze Partie, keine Tipps.',
    Ready: 'Los geht’s!',
    Attacker: 'Angreiferin',
    "Make your first move **whenever you're ready**.":
      'Mach deinen ersten Zug, **wann immer du willst**.',
    'Second game at this level, done. **No puzzles, no hints, just you.**':
      'Zweite Partie auf diesem Niveau, geschafft. **Keine Aufgaben, keine Tipps, nur du.**',
    'This one bites back a little harder. Stay sharp.':
      'Diese hier beißt ein bisschen härter zurück. Bleib wachsam.',
    "I don't hang pieces. Let's see if you do.":
      'Ich lasse keine Figuren hängen. Mal sehen, ob du es tust.',
    'Every loose square is a target.': 'Jedes schwache Feld ist ein Ziel.',
    'Nice. I had that one prepared too.':
      'Schön. Die hatte ich auch vorbereitet.',
    'You think, I calculate. Fair fight.':
      'Du denkst, ich rechne. Fairer Kampf.',
    "I like this position. You shouldn't.":
      'Mir gefällt diese Stellung. Dir sollte sie nicht gefallen.',
    'Tempo matters more than material. Remember that.':
      'Tempo zählt mehr als Material. Merk dir das.',
    'Still standing. Good.': 'Immer noch auf den Beinen. Gut.',
    "That move has a hole in it. I'm looking.":
      'Dieser Zug hat ein Loch. Ich suche danach.',
    "You've improved since Ben. So have I.":
      'Du bist besser geworden seit Ben. Ich auch.',
  },
  'l3-d15-hook-mate': {
    'Hook Mate': 'Das Hakenmatt',
    'Lesson complete.': 'Lektion geschafft.',
    "Hook mate: **box the king with its own pawns, let the knight cover what's left, then bring the rook in.** Six real puzzles down. The pattern is yours.":
      'Hakenmatt: **Sperr den König mit seinen eigenen Bauern ein, lass den Springer den Rest decken, dann hol den Turm dazu.** Sechs echte Aufgaben gelöst. Das Muster gehört dir.',
    'Hook mate': 'Hakenmatt',
    "A king boxed in by its own pawns, **a knight covering the escape squares**, and a rook finishing it from a distance. **The knight's L-shaped reach is the hook** that closes the last way out.":
      'Ein König, eingesperrt von seinen eigenen Bauern, **ein Springer, der die Fluchtfelder deckt**, und ein Turm, der aus der Ferne abschließt. **Die L-förmige Reichweite des Springers ist der Haken**, der den letzten Ausweg schließt.',
    Start: 'Start',
    'The box': 'Der Kasten',
    "**Look at the king first.** g7 is its own pawn. **The knight on f6 reaches both g8 and h7 at once.** That's the hook: one knight, two escape squares.":
      '**Schau zuerst auf den König.** g7 ist sein eigener Bauer. **Der Springer auf f6 erreicht g8 und h7 gleichzeitig.** Das ist der Haken: ein Springer, zwei Fluchtfelder.',
    KING: 'KÖNIG',
    'OWN PAWN': 'EIGENER BAUER',
    HOOK: 'HAKEN',
    'The rook finishes': 'Der Turm schließt ab',
    '**Ra8#.** The rook checks from across the board, and every square around the king is already covered. **The knight does the quiet work, the rook just shows up.**':
      '**Ra8#.** Der Turm gibt quer über das Brett Schach, und jedes Feld um den König ist schon gedeckt. **Der Springer erledigt die leise Arbeit, der Turm muss nur auftauchen.**',
    'The other corner': 'Die andere Ecke',
    '**a7 and b7 are its own pawns.** The knight on c6 reaches **b8, the only square left.** Boxed in, same as before.':
      '**a7 und b7 sind seine eigenen Bauern.** Der Springer auf c6 erreicht **b8, das einzige verbliebene Feld.** Eingesperrt, wie vorhin.',
    '**Rd8#.** Two boards, two corners, one mechanism: **pawns box the king, the knight covers the rest, the rook comes in from far away.**':
      '**Rd8#.** Zwei Bretter, zwei Ecken, ein Mechanismus: **Die Bauern sperren den König ein, der Springer deckt den Rest, der Turm kommt von weit her.**',
    'Mate in 2': 'Matt in 2',
    "**Black to move. Mate in 2.** White's king is short on room. **Find the check that drives it to a worse square.**":
      '**Schwarz am Zug. Matt in 2.** Der weiße König hat wenig Platz. **Finde das Schach, das ihn auf ein schlechteres Feld treibt.**',
    'Now you find it': 'Jetzt findest du ihn',
    'Six real Hook mates. **Each one ends only when the mate lands.** Hints are there if you need them.':
      'Sechs echte Hakenmatts. **Jedes endet erst, wenn das Matt sitzt.** Tipps gibt es, wenn du sie brauchst.',
    "Let's go": 'Los geht’s',
    '**The first rank is open.** Check along it.':
      '**Die erste Reihe ist offen.** Gib dort Schach.',
    "Not forcing enough. **Check along the back rank, where the king can't block or take.**":
      'Nicht zwingend genug. **Gib Schach über die Grundreihe, wo der König weder dazwischenziehen noch schlagen kann.**',
    'Kg2. **The king stepped onto the g-file.**':
      'Kg2. **Der König hat die g-Linie betreten.**',
    '**Use the g-file.**': '**Nutze die g-Linie.**',
    'The king just stepped onto the g-file. **Use it.**':
      'Der König hat gerade die g-Linie betreten. **Nutze sie.**',
    '**Rd1+.** Check along the first rank. The king has to move.':
      '**Rd1+.** Schach über die erste Reihe. Der König muss ziehen.',
    '**Rg1#.** Your knight on f3 covers the squares next to the king, and **the rook finishes it.**':
      '**Rg1#.** Dein Springer auf f3 deckt die Felder neben dem König, und **der Turm schließt ab.**',
    '**Black to move. Mate in 2.** The king is boxed in by its own pawns. **Find the check that leaves it one square.**':
      '**Schwarz am Zug. Matt in 2.** Der König ist von seinen eigenen Bauern eingesperrt. **Finde das Schach, das ihm nur ein Feld lässt.**',
    "**A knight check the king can't walk away from.**":
      '**Ein Springerschach, dem der König nicht ausweichen kann.**',
    'ONLY SQUARE': 'EINZIGES FELD',
    "Not quite. **Look for a knight check the king can't just walk away from.**":
      'Nicht ganz. **Such ein Springerschach, dem der König nicht einfach ausweichen kann.**',
    'Kg4, his only move.': 'Kg4, sein einziger Zug.',
    '**Take the pawn right next to the king.**':
      '**Schlag den Bauern direkt neben dem König.**',
    'The king is cornered. **One of your pieces can capture right next to it.**':
      'Der König ist in die Ecke gedrängt. **Eine deiner Figuren kann direkt neben ihm schlagen.**',
    '**Nf5+.** Check, and **the king has exactly one square.**':
      '**Nf5+.** Schach, und **der König hat genau ein Feld.**',
    "**Rxg3#.** The rook takes the king's last cover, and **the knight on f5 seals the rest.**":
      '**Rxg3#.** Der Turm nimmt dem König die letzte Deckung, und **der Springer auf f5 versiegelt den Rest.**',
    "**White to move. Mate in 2.** Black's king is still in the center. **Find the knight check that drives it where your rook already aims.**":
      '**Weiß am Zug. Matt in 2.** Der schwarze König steht noch im Zentrum. **Finde das Springerschach, das ihn dorthin treibt, wo dein Turm schon hinzielt.**',
    '**Your rook already looks down the f-file.**':
      '**Dein Turm blickt schon die f-Linie hinunter.**',
    'Not this one. **Look for a knight check.** Then look at the f-file.':
      'Nicht dieses. **Such ein Springerschach.** Dann schau auf die f-Linie.',
    'Kf8.': 'Kf8.',
    '**Look at what your rook on f1 already sees.**':
      '**Schau, was dein Turm auf f1 schon sieht.**',
    '**Nd6+.** Check, and **the f-file is about to matter.**':
      '**Nd6+.** Schach, und **gleich zählt die f-Linie.**',
    '**Rxf7#.** The knight on d6 and the pawn on e5 cover everything else. **The rook just had to arrive.** Ke7 instead ends the same way.':
      '**Rxf7#.** Der Springer auf d6 und der Bauer auf e5 decken alles andere. **Der Turm musste nur ankommen.** Ke7 stattdessen endet genauso.',
    'Mate in 3': 'Matt in 3',
    '**Black to move. Mate in 3**, the longest one here. **Start with a knight check and keep the pressure on.**':
      '**Schwarz am Zug. Matt in 3**, das längste hier. **Fang mit einem Springerschach an und halte den Druck aufrecht.**',
    '**A knight check that also opens the first rank for your rook.**':
      '**Ein Springerschach, das auch die erste Reihe für deinen Turm öffnet.**',
    'Not forcing. **Find a knight check that also opens a line for your rook.**':
      'Nicht zwingend. **Finde ein Springerschach, das auch eine Linie für deinen Turm öffnet.**',
    'Kh1.': 'Kh1.',
    '**Move the same knight again, with check.**':
      '**Zieh denselben Springer noch einmal, mit Schach.**',
    'Keep going. **Move the same knight again.**':
      'Weiter. **Zieh denselben Springer noch einmal.**',
    'Kh2, forced.': 'Kh2, erzwungen.',
    '**Bring the rook to the file the king just landed on.**':
      '**Bring den Turm auf die Linie, auf der der König gerade gelandet ist.**',
    'One more. **Bring the rook down to the king.**':
      'Noch einer. **Bring den Turm hinunter zum König.**',
    '**Nf1+.** Check, and **the rook on a1 now sees down the first rank.**':
      '**Nf1+.** Schach, und **der Turm auf a1 sieht jetzt die ganze erste Reihe entlang.**',
    '**Ng3+.** The knight keeps checking and **covers the escape squares.**':
      '**Ng3+.** Der Springer gibt weiter Schach und **deckt die Fluchtfelder.**',
    '**Rh1#.** One knight doing all the forcing, the rook finishing from across the board. **Same hook, one extra step.**':
      '**Rh1#.** Ein Springer erzwingt alles, der Turm schließt quer über das Brett ab. **Derselbe Haken, ein Schritt mehr.**',
    '**White to move. Mate in 3.** Your knight on f6 is already in place. **Clear the back rank for your rook.**':
      '**Weiß am Zug. Matt in 3.** Dein Springer auf f6 steht schon richtig. **Mach die Grundreihe für deinen Turm frei.**',
    '**The back rank is the road.** Start with a capture that gives check.':
      '**Die Grundreihe ist der Weg.** Fang mit einem Schlagzug mit Schach an.',
    'Not forcing. **Start with a rook capture that gives check.**':
      'Nicht zwingend. **Fang mit einem Turmschlag mit Schach an.**',
    'Bf8, the only block.': 'Bf8, das einzige Dazwischenziehen.',
    '**Take the blocker, with check again.**':
      '**Schlag die Figur, die dazwischensteht, wieder mit Schach.**',
    '**Take the bishop on f8.**': '**Schlag den Läufer auf f8.**',
    'Kg7, forced.': 'Kg7, erzwungen.',
    '**The knight guards g8.** Put the rook there.':
      '**Der Springer deckt g8.** Stell den Turm dorthin.',
    'One more. **The knight on f6 protects the mating square.**':
      'Noch einer. **Der Springer auf f6 deckt das Mattfeld.**',
    '**Rxd8+!** Check along the back rank.':
      '**Rxd8+!** Schach über die Grundreihe.',
    '**Rxf8+.** The blocker is gone. **The king has to step out.**':
      '**Rxf8+.** Die Figur dazwischen ist weg. **Der König muss heraus.**',
    "**Rg8#.** The knight guards the rook and h7, the g5 pawn covers f6 and h6, and f7 and g6 are the king's own pawns. **The hook, closed.**":
      '**Rg8#.** Der Springer deckt den Turm und h7, der g5-Bauer deckt f6 und h6, und f7 und g6 sind eigene Bauern des Königs. **Der Haken, geschlossen.**',
    "**White to move. Mate in 3.** Black's king is out on f5, **and your knight on g4 already guards squares around it.**":
      '**Weiß am Zug. Matt in 3.** Der schwarze König steht draußen auf f5, **und dein Springer auf g4 deckt schon Felder um ihn herum.**',
    '**Check the king along its own rank.**':
      '**Gib dem König Schach auf seiner eigenen Reihe.**',
    'Not forcing. **Check the king along the 5th rank.**':
      'Nicht zwingend. **Gib dem König Schach über die 5. Reihe.**',
    'Rc5. **Black blocks with the rook.**':
      'Rc5. **Schwarz zieht mit dem Turm dazwischen.**',
    '**Take the blocker, with check.**':
      '**Schlag die Figur, die dazwischensteht, mit Schach.**',
    '**Take the rook on c5.**': '**Schlag den Turm auf c5.**',
    'e5, the only block left.': 'e5, das einzige verbliebene Dazwischenziehen.',
    '**Take on e5. The knight guards it.**':
      '**Schlag auf e5. Der Springer deckt das Feld.**',
    'One more. **Take the pawn that just blocked.**':
      'Noch einer. **Schlag den Bauern, der gerade dazwischengezogen ist.**',
    '**Rb5+!** Check along the 5th rank.':
      '**Rb5+!** Schach über die 5. Reihe.',
    '**Rxc5+.** One blocker gone. **Black has one left.**':
      '**Rxc5+.** Eine Figur dazwischen weniger. **Schwarz hat noch eine.**',
    '**Rxe5#.** The knight on g4 guards the rook and f6, your h-pawn takes g5 and your king takes f4. **Hook mate, in the middle of the board.**':
      '**Rxe5#.** Der Springer auf g4 deckt den Turm und f6, dein h-Bauer deckt g5 und dein König f4. **Hakenmatt, mitten auf dem Brett.**',
  },
  'l3-d16-zugzwang': {
    Zugzwang: 'Zugzwang',
    'Lesson complete.': 'Lektion geschafft.',
    "Zugzwang: every move they have makes things worse, and chess never lets them pass. **Spot it, then don't rush.** Put every piece on its best square first.":
      'Zugzwang: Jeder Zug, den sie haben, macht es schlimmer, und Schach lässt sie nie passen. **Erkenne ihn, dann hab keine Eile.** Stell zuerst jede Figur auf ihr bestes Feld.',
    'Every move hurts': 'Jeder Zug tut weh',
    "In chess you always have to move. **You can never pass.** Zugzwang is when every move you have makes things worse. Spot it, and **don't rush:** get every piece to its best square first, because the opponent is stuck either way.":
      'Im Schach musst du immer ziehen. **Du kannst nie passen.** Zugzwang ist, wenn jeder Zug, den du hast, es schlimmer macht. Erkenne ihn und **hab keine Eile:** Bring zuerst jede Figur auf ihr bestes Feld, denn der Gegner steckt sowieso fest.',
    Start: 'Start',
    'You have to move': 'Du musst ziehen',
    "**You're White, and it's your move. That's the problem.** The king can't take the pawn: Black's king guards it. **Your only legal move is a bad one.** You're in zugzwang: you have to move, and every move hurts.":
      '**Du hast Weiß, und du bist am Zug. Genau das ist das Problem.** Der König kann den Bauern nicht schlagen: Der schwarze König deckt ihn. **Dein einziger legaler Zug ist schlecht.** Du bist im Zugzwang: Du musst ziehen, und jeder Zug tut weh.',
    ZUGZWANG: 'ZUGZWANG',
    GUARDED: 'GEDECKT',
    'The only move': 'Der einzige Zug',
    "**Play it.** Follow the arrow. **It's the only legal move you have.**":
      '**Spiel ihn.** Folge dem Pfeil. **Es ist der einzige legale Zug, den du hast.**',
    'ONLY MOVE': 'EINZIGER ZUG',
    'Follow the arrow: **Kd2.**': 'Folge dem Pfeil: **Kd2.**',
    '**Kd2** is the only legal move.': '**Kd2** ist der einzige legale Zug.',
    "Kf2. **Now e1 is covered, and nothing can stop the pawn.** It's queening.":
      'Kf2. **Jetzt ist e1 gedeckt, und nichts kann den Bauern aufhalten.** Er wird zur Dame.',
    QUEENS: 'WIRD DAME',
    SUPPORT: 'STÜTZE',
    "**Kf2.** Now e1 is covered and nothing can stop the pawn. **It's queening, and Black wins**, only because you had to move. If you could pass, it's a draw. **That's zugzwang.**":
      '**Kf2.** Jetzt ist e1 gedeckt, und nichts kann den Bauern aufhalten. **Er wird zur Dame, und Schwarz gewinnt**, nur weil du ziehen musstest. Könntest du passen, wäre es Remis. **Das ist Zugzwang.**',
    'Your task': 'Deine Aufgabe',
    "**Your job: drive Black's king into the corner.** The moment it's there, you can put Black in zugzwang and win the game. **Look for a brilliant sacrifice.** Stuck? Tap **Hint**.":
      '**Deine Aufgabe: Treib den schwarzen König in die Ecke.** Sobald er dort steht, kannst du Schwarz in Zugzwang bringen und die Partie gewinnen. **Such nach einem brillanten Opfer.** Kommst du nicht weiter? Tippe auf **Tipp**.',
    'BOXED IN': 'EINGESPERRT',
    CORNER: 'ECKE',
    STUCK: 'FEST',
    "Kc1 boxes the king in too. **Black's g-pawn queens on g1 later, and on the first rank that's check.** On c2 your king is safe from it. **Play Kc2.**":
      'Kc1 sperrt den König auch ein. **Der schwarze g-Bauer wandelt später auf g1 um, und auf der ersten Reihe ist das Schach.** Auf c2 ist dein König davor sicher. **Spiel Kc2.**',
    '**Give up the rook.** Drag the king into the corner.':
      '**Gib den Turm her.** Lock den König in die Ecke.',
    'Not that. **A rook sacrifice drags the king into the corner.**':
      'Nicht das. **Ein Turmopfer lockt den König in die Ecke.**',
    "Kxa1. **Black's king lands on a1**, the worst square on the board for it.":
      'Kxa1. **Der schwarze König landet auf a1**, dem schlechtesten Feld des Bretts für ihn.',
    '**Kc2.** Take away b1 and b2, and keep your king off the first rank.':
      '**Kc2.** Nimm ihm b1 und b2, und halte deinen König von der ersten Reihe fern.',
    'Not that. **Kc2** takes away b1 and b2, and keeps your king off the first rank.':
      'Nicht das. **Kc2** nimmt ihm b1 und b2 und hält deinen König von der ersten Reihe fern.',
    "h5. **The only legal move Black has, and it helps you.** That's zugzwang.":
      'h5. **Der einzige legale Zug von Schwarz, und er hilft dir.** Das ist Zugzwang.',
    '**Take on h5.** Your pawn runs from there.':
      '**Schlag auf h5.** Von dort läuft dein Bauer.',
    '**Take the pawn on h5.**': '**Schlag den Bauern auf h5.**',
    'g4. Black has nothing else.': 'g4. Schwarz hat nichts anderes.',
    '**Push the h-pawn.**': '**Schieb den h-Bauern vor.**',
    '**Keep pushing the h-pawn.**': '**Schieb den h-Bauern weiter vor.**',
    'g3.': 'g3.',
    '**One more step.**': '**Noch ein Schritt.**',
    '**Push it to h7.**': '**Schieb ihn bis h7.**',
    'g2. Too slow.': 'g2. Zu langsam.',
    "**Promote to a queen. It's mate.**":
      '**Wandle in eine Dame um. Es ist Matt.**',
    '**h8=Q#.**': '**h8=Q#.**',
    '**Ra1!!** A rook sacrifice, and **the only move that wins.**':
      '**Ra1!!** Ein Turmopfer, und **der einzige Zug, der gewinnt.**',
    "**Kc2! This is zugzwang.** Black's king can't move, and Black still has to play something. **Every move it has works against it.** Kc2, not Kc1: when Black's g-pawn queens on g1, a king on the first rank is in check. **On c2 it's safe.**":
      '**Kc2! Das ist Zugzwang.** Der schwarze König kann nicht ziehen, und Schwarz muss trotzdem etwas spielen. **Jeder Zug, den Schwarz hat, schadet Schwarz selbst.** Kc2, nicht Kc1: Wenn der schwarze g-Bauer auf g1 umwandelt, steht ein König auf der ersten Reihe im Schach. **Auf c2 ist er sicher.**',
    '**h8=Q#.** After Kc2, Black never got one useful move. **No flashy attack. The other side just ran out of moves.**':
      '**h8=Q#.** Nach Kc2 hatte Schwarz keinen einzigen nützlichen Zug mehr. **Kein spektakulärer Angriff. Der anderen Seite sind einfach die Züge ausgegangen.**',
    'Quick check': 'Kurzer Check',
    'In your own words: **what is zugzwang?**':
      'In deinen eigenen Worten: **Was ist Zugzwang?**',
    'Every legal move makes your position worse, and you still have to move':
      'Jeder legale Zug verschlechtert deine Stellung, und du musst trotzdem ziehen',
    'You have no legal moves at all, and it is a draw':
      'Du hast überhaupt keinen legalen Zug, und es ist Remis',
    "A forced checkmate that can't be avoided":
      'Ein erzwungenes Schachmatt, das sich nicht vermeiden lässt',
    "Right. **Zugzwang isn't about having no moves.** It's about every move you do have being bad, and chess never lets you pass.":
      'Richtig. **Bei Zugzwang geht es nicht darum, keine Züge zu haben.** Es geht darum, dass jeder Zug, den du hast, schlecht ist, und Schach lässt dich nie passen.',
    'Not quite. **No legal moves at all is stalemate.** Zugzwang is when you must move and every option makes things worse.':
      'Nicht ganz. **Überhaupt keinen legalen Zug zu haben, ist Patt.** Zugzwang ist, wenn du ziehen musst und jede Option es schlimmer macht.',
    "Your opponent is already in zugzwang, and you haven't struck yet. **What's the smart move first?**":
      'Dein Gegner steckt schon im Zugzwang, und du hast noch nicht zugeschlagen. **Was ist zuerst der kluge Zug?**',
    'Take your time and put every piece on its best square':
      'Dir Zeit lassen und jede Figur auf ihr bestes Feld stellen',
    'Attack right away with the most forcing move':
      'Sofort mit dem zwingendsten Zug angreifen',
    'Trade pieces as fast as possible':
      'So schnell wie möglich Figuren tauschen',
    "Right. **There's no rush.** They're stuck whatever they play, so use the free moves to make your position as strong as it gets.":
      'Richtig. **Es gibt keine Eile.** Sie stecken fest, egal was sie spielen, also nutze die freien Züge, um deine Stellung so stark wie möglich zu machen.',
    "Not the idea. **When they're in zugzwang, time is on your side.** Spend a few moves making your pieces as strong as possible first.":
      'Nicht die Idee. **Wenn sie im Zugzwang sind, arbeitet die Zeit für dich.** Nutze zuerst ein paar Züge, um deine Figuren so stark wie möglich zu machen.',
    'Total zugzwang': 'Totaler Zugzwang',
    "**White to move.** Black's king is stuck between its own pieces. **Find the rook move that leaves Black no useful move anywhere.**":
      '**Weiß am Zug.** Der schwarze König steckt zwischen seinen eigenen Figuren fest. **Finde den Turmzug, der Schwarz nirgends einen nützlichen Zug lässt.**',
    'Now you find it': 'Jetzt findest du ihn',
    'Two positions. **Spot the zugzwang, then finish it.** Each one ends only when the mate lands.':
      'Zwei Stellungen. **Erkenne den Zugzwang, dann bring es zu Ende.** Jede endet erst, wenn das Matt sitzt.',
    "Let's go": 'Los geht’s',
    "**The king can't move at all.** Take away every other piece's safe option too.":
      '**Der König kann überhaupt nicht ziehen.** Nimm auch jeder anderen Figur ihre sichere Option.',
    "CAN'T MOVE": 'KANN NICHT ZIEHEN',
    "Not forcing enough. **Find a rook move that takes away the bishop's and the pawn's safe options too.**":
      'Nicht zwingend genug. **Finde einen Turmzug, der auch dem Läufer und dem Bauern ihre sicheren Optionen nimmt.**',
    '**Every move Black has loses.** Find the mate.':
      '**Jeder Zug von Schwarz verliert.** Finde das Matt.',
    '**Mate in one.** Look at what Black just gave up.':
      '**Matt in einem.** Schau, was Schwarz gerade aufgegeben hat.',
    'Not mate. **Look at what Black just gave up.**':
      'Kein Matt. **Schau, was Schwarz gerade aufgegeben hat.**',
    '**Ra6! Zugzwang.** Any bishop move allows Rxa7#, and bxa6 allows b7#.':
      '**Ra6! Zugzwang.** Jeder Läuferzug erlaubt Rxa7#, und bxa6 erlaubt b7#.',
    "**Mate.** It didn't matter what Black played. **Every move lost the same way.**":
      '**Matt.** Es war egal, was Schwarz spielte. **Jeder Zug verlor auf dieselbe Weise.**',
    'Squeeze to mate': 'Bis zum Matt einschnüren',
    "**White to move.** This one's tricky. **Try it yourself first.** Stuck? Hit **Hint** any time.":
      '**Weiß am Zug.** Diese hier ist knifflig. **Versuch es zuerst selbst.** Kommst du nicht weiter? Tippe jederzeit auf **Tipp**.',
    '**The pawn on g7 is one square from queening.** What if you promote it, even as a sacrifice?':
      '**Der Bauer auf g7 ist ein Feld vor der Umwandlung.** Was, wenn du ihn umwandelst, sogar als Opfer?',
    PROMOTE: 'UMWANDELN',
    'Not yet. **The g7 pawn can promote right now, with check.**':
      'Noch nicht. **Der g7-Bauer kann sofort umwandeln, mit Schach.**',
    'Kxg8, forced.': 'Kxg8, erzwungen.',
    '**Walk your king toward the corner.**':
      '**Führ deinen König Richtung Ecke.**',
    "Keep squeezing. **Bring your king in. There's nowhere to hide.**":
      'Weiter einschnüren. **Hol deinen König heran. Es gibt kein Versteck.**',
    'Kh8, the only square left.': 'Kh8, das einzige verbliebene Feld.',
    '**One more step. Close the net.**':
      '**Noch ein Schritt. Zieh das Netz zu.**',
    'One more step. **Close the net completely.**':
      'Noch ein Schritt. **Zieh das Netz ganz zu.**',
    "**Zugzwang.** The king can't move, only the e-pawn can.":
      '**Zugzwang.** Der König kann nicht ziehen, nur der e-Bauer.',
    '**The bishop covers the last square.**':
      '**Der Läufer deckt das letzte Feld.**',
    'Finish it. **Bring the bishop to the square that covers every escape.**':
      'Bring es zu Ende. **Stell den Läufer auf das Feld, das jede Flucht deckt.**',
    '**g8=Q+!** A queen sacrifice. **Black has to take.**':
      '**g8=Q+!** Ein Damenopfer. **Schwarz muss schlagen.**',
    '**Ke6.** The king is pushed toward the corner.':
      '**Ke6.** Der König wird Richtung Ecke gedrängt.',
    "**Kf7! Pure zugzwang.** Black's king is boxed into the corner.":
      '**Kf7! Reiner Zugzwang.** Der schwarze König ist in der Ecke eingesperrt.',
    "**Bg7#.** You gave up a queen to drag the king into the corner. **Zugzwang doesn't care about material**, only whether the other side has a move that doesn't hurt.":
      '**Bg7#.** Du hast eine Dame gegeben, um den König in die Ecke zu locken. **Zugzwang ist Material egal**, es zählt nur, ob die andere Seite einen Zug hat, der nicht wehtut.',
  },
  'l3-d17-pawn-structures': {
    'Pawn Structures: Basics': 'Bauernstrukturen: Grundlagen',
    'Lesson complete.': 'Lektion geschafft.',
    'Center, chain, isolated, doubled, double-isolated, tripled, passed, protected passed, decoy, hanging, backward. **You can name them on sight now.** Next comes what to do with each one.':
      'Zentrum, Kette, isoliert, verdoppelt, doppelt isoliert, verdreifacht, frei, gedeckt frei, Köder, hängend, rückständig. **Du erkennst sie jetzt auf einen Blick.** Als Nächstes kommt, was man mit jeder macht.',
    'Pawn Structure Types': 'Arten von Bauernstrukturen',
    'The shape your pawns make **decides what your pieces can do** for the rest of the game. Today: 11 structures, one at a time, then a short quiz.':
      'Die Form deiner Bauern **entscheidet, was deine Figuren tun können**, für den Rest der Partie. Heute: 11 Strukturen, eine nach der anderen, dann ein kurzes Quiz.',
    Start: 'Start',
    'Pawn center': 'Bauernzentrum',
    '**Two pawns side by side in the middle**, here d4 and e4. Together they **control c5, d5, e5 and f5.** That is the strongest center you can build. Fewer good squares for the opponent, more for you.':
      '**Zwei Bauern nebeneinander in der Mitte**, hier d4 und e4. Zusammen **kontrollieren sie c5, d5, e5 und f5.** Das ist das stärkste Zentrum, das du bauen kannst. Weniger gute Felder für den Gegner, mehr für dich.',
    CENTER: 'ZENTRUM',
    'Pawn chain': 'Bauernkette',
    '**Pawns on a diagonal, each one protecting the pawn in front.** f2 guards e3, e3 guards d4, d4 guards c5. Very hard to break through the middle. **The weak link is the base, f2:** nobody protects it. Attacking a chain? **Aim at the base.**':
      '**Bauern auf einer Diagonale, jeder deckt den vor ihm.** f2 deckt e3, e3 deckt d4, d4 deckt c5. Sehr schwer, in der Mitte durchzubrechen. **Das schwache Glied ist die Basis, f2:** Niemand deckt sie. Du greifst eine Kette an? **Ziel auf die Basis.**',
    BASE: 'BASIS',
    'Isolated pawn': 'Isolierter Bauer',
    "**No friendly pawn on either neighboring file.** Nothing on c, nothing on e, so **no pawn can ever protect d4.** Only pieces can, and pieces hate babysitting. Not fatal. **A long-term weakness you'll be watching all game.**":
      '**Kein eigener Bauer auf einer der Nachbarlinien.** Nichts auf c, nichts auf e, also **kann kein Bauer je d4 decken.** Nur Figuren können das, und Figuren hassen es, Babysitter zu spielen. Nicht tödlich. **Eine langfristige Schwäche, die du die ganze Partie im Blick behältst.**',
    Understood: 'Verstanden',
    ISOLATED: 'ISOLIERT',
    'Doubled pawns': 'Doppelbauern',
    "**Two pawns of the same color on one file**, here c4 and c3. Could go either way. They can cover extra squares. **They're also slow, can't protect each other, and make easy targets.** Don't create them for no reason. Don't panic when you get them.":
      '**Zwei Bauern derselben Farbe auf einer Linie**, hier c4 und c3. Kann gut oder schlecht ausgehen. Sie können zusätzliche Felder decken. **Sie sind aber auch langsam, können sich nicht gegenseitig decken und sind leichte Ziele.** Schaff sie nicht ohne Grund. Gerate nicht in Panik, wenn du welche bekommst.',
    Onward: 'Weiter',
    DOUBLED: 'VERDOPPELT',
    'Double-isolated pawns': 'Doppelt isolierte Bauern',
    '**Doubled and isolated at once.** d4 and d3, with nothing on c or e to help. Slow, easy to hit, and **they can never form a chain.** As pawn weaknesses go, this is close to the worst.':
      '**Verdoppelt und isoliert zugleich.** d4 und d3, nichts auf c oder e, das hilft. Langsam, leicht anzugreifen, und **sie können nie eine Kette bilden.** Unter den Bauernschwächen ist das fast die schlimmste.',
    'Tripled pawns': 'Tripelbauern',
    '**Three pawns on one file.** Same problem as doubled pawns, only bigger. **Three pawns that could cover three files, stuck fighting over one.** You will rarely see it. When you do, **that file is a target for the rest of the game.**':
      '**Drei Bauern auf einer Linie.** Dasselbe Problem wie bei Doppelbauern, nur größer. **Drei Bauern, die drei Linien decken könnten, kämpfen alle um eine.** Du wirst das selten sehen. Wenn doch, **ist diese Linie für den Rest der Partie ein Ziel.**',
    Noted: 'Notiert',
    TRIPLED: 'TRIPEL',
    'Passed pawn': 'Freibauer',
    "**No enemy pawn ahead of it, on its own file or the files next to it.** Only the king or pieces can stop it. **Black's a6 and White's g3 are both passed.** c3 and d3 are not: d6 blocks d3 and covers c5. **The closer a passed pawn gets to queening, the more it's worth.**":
      '**Kein gegnerischer Bauer vor ihm, weder auf seiner Linie noch auf den Nachbarlinien.** Nur der König oder Figuren können ihn aufhalten. **Der schwarze a6 und der weiße g3 sind beide Freibauern.** c3 und d3 nicht: d6 blockiert d3 und deckt c5. **Je näher ein Freibauer der Umwandlung kommt, desto mehr ist er wert.**',
    PASSED: 'FREI',
    'Protected passed pawn': 'Gedeckter Freibauer',
    '**The strongest pawn there is.** d5 is passed: nothing stops it on the way to d1. **And c6 protects it.** A free road plus a bodyguard. **It does its job just standing there.** Push it when the moment is right, not before.':
      '**Der stärkste Bauer, den es gibt.** d5 ist frei: Nichts hält ihn auf dem Weg nach d1 auf. **Und c6 deckt ihn.** Freie Bahn plus Leibwächter. **Er erledigt seine Arbeit schon, indem er dort steht.** Schieb ihn vor, wenn der Moment richtig ist, nicht vorher.',
    Clear: 'Klar',
    PROTECTED: 'GEDECKT',
    'Decoy pawn': 'Köderbauer',
    "**A passed pawn far away from the other pawns**, like a3 here. The opponent can't ignore it, or it queens. **So their king has to go chase it**, far from where the real fight is. Often the pawn falls anyway. **The win is what their king left behind.**":
      '**Ein Freibauer weit weg von den anderen Bauern**, wie hier a3. Der Gegner kann ihn nicht ignorieren, sonst wird er zur Dame. **Also muss sein König ihn jagen gehen**, weit weg vom eigentlichen Kampf. Oft fällt der Bauer trotzdem. **Der Gewinn liegt in dem, was der König zurückgelassen hat.**',
    DECOY: 'KÖDER',
    'Hanging pawns': 'Hängende Bauern',
    '**Two pawns side by side, no friendly pawns on the files next to them.** c4 and d4, nothing on b or e. **They can be a strength or a weakness.** They grab central space and can push together. They can also become two fixed targets. **For now, just recognize them.** When they are good and when they are bad comes in a later lesson.':
      '**Zwei Bauern nebeneinander, ohne eigene Bauern auf den Nachbarlinien.** c4 und d4, nichts auf b oder e. **Sie können eine Stärke oder eine Schwäche sein.** Sie erobern Raum im Zentrum und können gemeinsam vorrücken. Sie können aber auch zu zwei festen Zielen werden. **Erkenne sie vorerst nur.** Wann sie gut und wann schlecht sind, kommt in einer späteren Lektion.',
    HANGING: 'HÄNGEND',
    'Backward pawn': 'Rückständiger Bauer',
    "**A pawn left behind by its neighbor.** d4 is behind c5, and no pawn can protect it anymore. **The square in front, d5, is covered by Black's c6 pawn**, so pushing just loses it. **A fixed target that can't move forward.**":
      '**Ein Bauer, den sein Nachbar zurückgelassen hat.** d4 steht hinter c5, und kein Bauer kann ihn mehr decken. **Das Feld davor, d5, wird vom schwarzen c6-Bauern gedeckt**, also verliert ihn ein Vorrücken nur. **Ein festes Ziel, das nicht vorankommt.**',
    "Let's go": 'Los geht’s',
    BACKWARD: 'RÜCKSTÄNDIG',
    'NO GO': 'TABU',
    'Name it': 'Benenne sie',
    '**Name this structure.** Pick the most precise name.':
      '**Benenne diese Struktur.** Wähle den genauesten Namen.',
    '**Pawn center.** Two pawns side by side in the middle, controlling four central squares.':
      '**Bauernzentrum.** Zwei Bauern nebeneinander in der Mitte, die vier Zentrumsfelder kontrollieren.',
    "That's a **pawn center.** Giveaway: **two pawns side by side** on d4 and e4, not on a diagonal.":
      'Das ist ein **Bauernzentrum.** Woran man es erkennt: **zwei Bauern nebeneinander** auf d4 und e4, nicht auf einer Diagonale.',
    '**Pawn chain.** A diagonal of pawns, each protecting the one in front. The base is the weak link.':
      '**Bauernkette.** Eine Diagonale aus Bauern, jeder deckt den vor ihm. Die Basis ist das schwache Glied.',
    "That's a **pawn chain.** Giveaway: **one diagonal line**, each pawn protecting the next.":
      'Das ist eine **Bauernkette.** Woran man es erkennt: **eine einzige Diagonale**, jeder Bauer deckt den nächsten.',
    '**Isolated pawn.** No friendly pawn on either neighboring file, so only pieces can defend it.':
      '**Isolierter Bauer.** Kein eigener Bauer auf den Nachbarlinien, also können ihn nur Figuren verteidigen.',
    "That's an **isolated pawn.** Giveaway: **the c-file and e-file are empty**, so no pawn can ever protect d4.":
      'Das ist ein **isolierter Bauer.** Woran man es erkennt: **Die c- und die e-Linie sind leer**, also kann kein Bauer je d4 decken.',
    '**Doubled pawns.** Two pawns of the same color on one file.':
      '**Doppelbauern.** Zwei Bauern derselben Farbe auf einer Linie.',
    "That's **doubled pawns.** Giveaway: **two pawns on the c-file**, and b2 next to them, so they're not isolated.":
      'Das sind **Doppelbauern.** Woran man es erkennt: **zwei Bauern auf der c-Linie**, und b2 daneben, also nicht isoliert.',
    '**Double-isolated pawns.** Doubled, with no friendly pawns on the files next to them.':
      '**Doppelt isolierte Bauern.** Verdoppelt, ohne eigene Bauern auf den Nachbarlinien.',
    "That's **double-isolated pawns.** Giveaway: **two pawns on the d-file and nothing on c or e.** Doubled and isolated at once.":
      'Das sind **doppelt isolierte Bauern.** Woran man es erkennt: **zwei Bauern auf der d-Linie und nichts auf c oder e.** Verdoppelt und isoliert zugleich.',
    '**Tripled pawns.** Three pawns of the same color on one file.':
      '**Tripelbauern.** Drei Bauern derselben Farbe auf einer Linie.',
    "That's **tripled pawns.** Giveaway: **count them. Three pawns on the d-file**, not two.":
      'Das sind **Tripelbauern.** Woran man es erkennt: **Zähl sie. Drei Bauern auf der d-Linie**, nicht zwei.',
    '**Passed pawns.** a6 and g3 have no enemy pawn ahead of them on their own file or the files next to it.':
      '**Freibauern.** a6 und g3 haben keinen gegnerischen Bauern vor sich, weder auf ihrer Linie noch auf den Nachbarlinien.',
    "That's **passed pawns.** Giveaway: **a6 and g3 have a free road**, and no pawn protects either of them.":
      'Das sind **Freibauern.** Woran man es erkennt: **a6 und g3 haben freie Bahn**, und kein Bauer deckt einen von beiden.',
    '**Protected passed pawn.** d5 has a free road to d1, and c6 guards it.':
      '**Gedeckter Freibauer.** d5 hat freie Bahn bis d1, und c6 deckt ihn.',
    "That's a **protected passed pawn.** Giveaway: d5 is passed **and c6 protects it.** That makes it more than just passed.":
      'Das ist ein **gedeckter Freibauer.** Woran man es erkennt: d5 ist frei, **und c6 deckt ihn.** Das macht ihn zu mehr als nur einem Freibauern.',
    '**Decoy pawn.** A passed pawn far from the rest, there to drag the enemy king away.':
      '**Köderbauer.** Ein Freibauer weit weg von den anderen, der den gegnerischen König weglocken soll.',
    "That's a **decoy pawn.** Giveaway: **a3 is alone on the other wing**, far from every other pawn, with nothing protecting it.":
      'Das ist ein **Köderbauer.** Woran man es erkennt: **a3 steht allein auf dem anderen Flügel**, weit weg von allen anderen Bauern, ohne Deckung.',
    '**Hanging pawns.** Two pawns side by side with no friendly pawns on the files next to them.':
      '**Hängende Bauern.** Zwei Bauern nebeneinander, ohne eigene Bauern auf den Nachbarlinien.',
    "That's **hanging pawns.** Giveaway: **c4 and d4 side by side, nothing on b or e** to support them.":
      'Das sind **hängende Bauern.** Woran man es erkennt: **c4 und d4 nebeneinander, nichts auf b oder e**, das sie stützt.',
    '**Backward pawn.** Left behind by its neighbor, with the square in front covered by an enemy pawn.':
      '**Rückständiger Bauer.** Vom Nachbarn zurückgelassen, das Feld davor von einem gegnerischen Bauern gedeckt.',
    "That's a **backward pawn**, not isolated. Giveaway: **c5 is right next to it**, already past it, and Black's c6 covers d5.":
      'Das ist ein **rückständiger Bauer**, kein isolierter. Woran man es erkennt: **c5 steht direkt neben ihm**, schon an ihm vorbei, und der schwarze c6 deckt d5.',
  },
  'l3-d18-opening-principles': {
    'Opening Principles': 'Eröffnungsprinzipien',
    'Lesson complete.': 'Lektion geschafft.',
    "Develop with purpose, fight for the center, get your king safe, **and don't move the same piece twice without a reason, especially the queen.** Break those rules and nobody needs a trick to punish you. **The position does it.**":
      'Entwickle mit Ziel, kämpf um das Zentrum, bring deinen König in Sicherheit, **und zieh dieselbe Figur nicht ohne Grund zweimal, vor allem nicht die Dame.** Brich diese Regeln, und niemand braucht einen Trick, um dich zu bestrafen. **Das erledigt die Stellung.**',
    'The four rules': 'Die vier Regeln',
    'No new opening today. **Two games: one side follows the rules, the other breaks them.** Every move gets a verdict.':
      'Heute keine neue Eröffnung. **Zwei Partien: Eine Seite hält sich an die Regeln, die andere bricht sie.** Jeder Zug bekommt ein Urteil.',
    'Control the center': 'Das Zentrum kontrollieren',
    'Develop your pieces fast': 'Entwickle deine Figuren schnell',
    'Get your king safe': 'Bring deinen König in Sicherheit',
    "Don't waste moves": 'Verschwende keine Züge',
    Start: 'Start',
    '1.e4': '1.e4',
    '**Good.** Grabs a central square on move one and **opens lines for the bishop and the queen.** The most principled first move there is.':
      '**Gut.** Besetzt im ersten Zug ein Zentrumsfeld und **öffnet Linien für Läufer und Dame.** Der prinzipientreueste erste Zug, den es gibt.',
    GOOD: 'GUT',
    '1...e5': '1...e5',
    '**Good.** Black claims the center right back. **Equal and balanced.**':
      '**Gut.** Schwarz beansprucht das Zentrum sofort zurück. **Gleich und ausgeglichen.**',
    '2.Nf3': '2.Nf3',
    '**Good.** A piece comes out **with a threat:** e5 is attacked. Develop with purpose.':
      '**Gut.** Eine Figur kommt heraus, **mit Drohung:** e5 ist angegriffen. Entwickle mit Ziel.',
    '2...d6': '2...d6',
    '**Mistake.** It defends e5 **with a pawn instead of a piece.** Nc6 or Nf6 do the same job and develop. **Still zero black pieces out.**':
      '**Fehler.** Deckt e5 **mit einem Bauern statt mit einer Figur.** Nc6 oder Nf6 erledigen dasselbe und entwickeln. **Immer noch keine schwarze Figur draußen.**',
    MISTAKE: 'FEHLER',
    '3.Bc4': '3.Bc4',
    '**Good.** Second piece out, on its best diagonal, **aimed at f7.** Right now only the king defends that square.':
      '**Gut.** Zweite Figur draußen, auf ihrer besten Diagonale, **mit Ziel f7.** Gerade deckt nur der König dieses Feld.',
    WEAK: 'SCHWACH',
    '3...Be7': '3...Be7',
    "**Passive.** A piece is out, finally. **On a square that attacks nothing.** Black is already a tempo behind, and this doesn't close the gap.":
      '**Passiv.** Endlich kommt eine Figur heraus. **Auf ein Feld, das nichts angreift.** Schwarz liegt schon ein Tempo zurück, und das holt nichts auf.',
    PASSIVE: 'PASSIV',
    '4.O-O': '4.O-O',
    '**Good.** King safe, **castled before the center opens.**':
      '**Gut.** König sicher, **rochiert, bevor sich das Zentrum öffnet.**',
    '4...h6': '4...h6',
    '**Mistake.** It stops Ng5. **The e7 bishop already covers g5.** Both knights still at home, king still in the center. **Second wasted pawn move.**':
      '**Fehler.** Verhindert Ng5. **Der e7-Läufer deckt g5 schon.** Beide Springer noch zu Hause, der König noch im Zentrum. **Zweiter verschwendeter Bauernzug.**',
    '5.d4': '5.d4',
    "**Good.** Ahead in development, **White opens the center now**, while Black's pieces are still at home.":
      '**Gut.** Mit Entwicklungsvorsprung **öffnet Weiß jetzt das Zentrum**, während die schwarzen Figuren noch zu Hause stehen.',
    '5...a6': '5...a6',
    '**Mistake, the clearest one yet.** Nothing is aimed at b5. **Three pawn moves: d6, h6, a6.** Zero knights out, king still on e8.':
      '**Fehler, der deutlichste bisher.** Nichts zielt auf b5. **Drei Bauernzüge: d6, h6, a6.** Kein Springer draußen, der König noch auf e8.',
    '6.dxe5': '6.dxe5',
    '**Good.** The center opens **exactly when the lead in development hurts most.**':
      '**Gut.** Das Zentrum öffnet sich **genau dann, wenn der Entwicklungsvorsprung am meisten wehtut.**',
    '6...dxe5': '6...dxe5',
    "**Forced.** The natural recapture. **The center is wide open now**, and Black's king is still on e8.":
      '**Erzwungen.** Das natürliche Zurückschlagen. **Das Zentrum ist jetzt weit offen**, und der schwarze König steht noch auf e8.',
    FORCED: 'ERZWUNGEN',
    '7.Qxd8+': '7.Qxd8+',
    '**Good.** Queens come off with check. **Black has to recapture on d8**, and after that nothing defends e5.':
      '**Gut.** Die Damen gehen mit Schach vom Brett. **Schwarz muss auf d8 zurückschlagen**, und danach deckt nichts mehr e5.',
    '7...Kxd8': '7...Kxd8',
    '**Mistake.** Bxd8 was there, and it kept castling rights. **Kxd8 gives them up for good.** The king is stuck in the middle of an open board.':
      '**Fehler.** Bxd8 war möglich und hätte das Rochaderecht behalten. **Kxd8 gibt es für immer auf.** Der König steckt mitten auf einem offenen Brett fest.',
    'Your move': 'Du bist dran',
    '**Your move.** Good play from you, bad play from Black. **Now grab your gift.** Stuck? Tap **Hint**.':
      '**Du bist am Zug.** Gutes Spiel von dir, schlechtes von Schwarz. **Jetzt hol dir dein Geschenk.** Kommst du nicht weiter? Tippe auf **Tipp**.',
    '**e5 has no defender left.** Take it.':
      '**e5 hat keinen Verteidiger mehr.** Schlag ihn.',
    'Not that. **e5 has no defender left.**':
      'Nicht das. **e5 hat keinen Verteidiger mehr.**',
    '+1 PAWN': '+1 BAUER',
    '**Nxe5.** A free pawn. **And Nxf7+ is coming next**, forking king and rook.':
      '**Nxe5.** Ein Bauer umsonst. **Und als Nächstes kommt Nxf7+**, eine Gabel auf König und Turm.',
    Verdict: 'Urteil',
    '**White was winning before move 10.** No trick, just the rules: **pieces out with purpose** (Nf3 with a threat, Bc4 on its best diagonal), **the center opened at the right moment** (d4, dxe5), **the king safe early** (O-O). Black spent three moves on pawns (d6, h6, a6) and paid: **a pawn down, no castling, king stuck in the center.**':
      '**Weiß stand vor dem 10. Zug auf Gewinn.** Kein Trick, nur die Regeln: **Figuren mit Ziel entwickelt** (Nf3 mit Drohung, Bc4 auf seiner besten Diagonale), **das Zentrum im richtigen Moment geöffnet** (d4, dxe5), **den König früh in Sicherheit gebracht** (O-O). Schwarz hat drei Züge für Bauern ausgegeben (d6, h6, a6) und dafür bezahlt: **ein Bauer weniger, keine Rochade, König im Zentrum gefangen.**',
    'NO CASTLING': 'KEINE ROCHADE',
    '1.d4': '1.d4',
    '**Good.** Center control, and **the c1 bishop gets a line.**':
      '**Gut.** Kontrolle über das Zentrum, und **der c1-Läufer bekommt eine Linie.**',
    'Now the colors flip': 'Jetzt werden die Farben getauscht',
    'This time **Black plays by the rules.** White wastes moves on pawns and the queen. **Watch who pays for it.**':
      'Diesmal **hält sich Schwarz an die Regeln.** Weiß verschwendet Züge mit Bauern und der Dame. **Schau, wer dafür bezahlt.**',
    "Let's go": 'Los geht’s',
    '1...d5': '1...d5',
    '**Good.** Black meets the center head-on. **Balanced.**':
      '**Gut.** Schwarz stellt sich dem Zentrum direkt entgegen. **Ausgeglichen.**',
    '2.f3': '2.f3',
    "**Mistake.** No piece out, no fight for the center, **and it takes f3, the knight's best square.** It also loosens the squares around White's king.":
      '**Fehler.** Keine Figur draußen, kein Kampf ums Zentrum, **und er nimmt f3, das beste Feld des Springers.** Außerdem schwächt er die Felder um den weißen König.',
    '2...Nf6': '2...Nf6',
    '**Good.** A knight toward the center on move 2. **Black is already playing the better chess.**':
      '**Gut.** Ein Springer Richtung Zentrum im 2. Zug. **Schwarz spielt schon das bessere Schach.**',
    '3.Bg5': '3.Bg5',
    '**Okay.** The bishop develops. Not bad.':
      '**Okay.** Der Läufer entwickelt sich. Nicht schlecht.',
    '3...e6': '3...e6',
    '**Good.** A solid center **and a way out for the f8 bishop.** The knight is pinned now, and Be7 can break that any time.':
      '**Gut.** Ein solides Zentrum **und ein Ausweg für den f8-Läufer.** Der Springer ist jetzt gefesselt, und Be7 kann das jederzeit auflösen.',
    '4.Bh4': '4.Bh4',
    "**Passive.** The pin stays. **Same bishop, second move**, while the g1 knight and the king haven't moved.":
      '**Passiv.** Die Fesselung bleibt. **Derselbe Läufer, zweiter Zug**, während der g1-Springer und der König noch nicht gezogen haben.',
    '4...c5': '4...c5',
    "**Good, and sharp.** Black hits White's center **instead of developing quietly.**":
      '**Gut, und scharf.** Schwarz greift das weiße Zentrum an, **statt sich ruhig zu entwickeln.**',
    '5.c3': '5.c3',
    '**OK.** It connects the pawns: c3 supports d4.':
      '**OK.** Verbindet die Bauern: c3 stützt d4.',
    '5...Nc6': '5...Nc6',
    '**Good.** Second knight out, **more pressure on d4.** Black has two pieces out, White has one.':
      '**Gut.** Zweiter Springer draußen, **mehr Druck auf d4.** Schwarz hat zwei Figuren draußen, Weiß eine.',
    '6.Qa4': '6.Qa4',
    '**Mistake, a classic one.** The queen comes out with one minor piece developed and the king in the center. **Every hit on the queen is a free tempo for Black.**':
      '**Fehler, ein Klassiker.** Die Dame kommt heraus, mit nur einer entwickelten Leichtfigur und dem König im Zentrum. **Jeder Angriff auf die Dame ist ein Gratistempo für Schwarz.**',
    '6...cxd4': '6...cxd4',
    '**Good.** Black settles the center on its own terms **and opens the c-file** for a rook later.':
      '**Gut.** Schwarz klärt das Zentrum zu eigenen Bedingungen **und öffnet die c-Linie** für einen späteren Turm.',
    '7.cxd4': '7.cxd4',
    '**Forced.** The natural recapture. **d4 is loose now**, and White still has one piece out.':
      '**Erzwungen.** Das natürliche Zurückschlagen. **d4 ist jetzt ungedeckt**, und Weiß hat immer noch nur eine Figur draußen.',
    '7...Qb6': '7...Qb6',
    '**Excellent.** Develop with a threat, in its purest form: **the queen hits b2 and d4 at once.**':
      '**Ausgezeichnet.** Entwicklung mit Drohung in ihrer reinsten Form: **Die Dame trifft b2 und d4 zugleich.**',
    'DOUBLE ATTACK': 'DOPPELANGRIFF',
    '8.Qc2': '8.Qc2',
    "**Mistake.** The queen's second move. It covers b2. **d4 is still loose**, and the g1 knight, the f1 bishop and the king haven't moved.":
      '**Fehler.** Der zweite Damenzug. Sie deckt b2. **d4 ist immer noch ungedeckt**, und der g1-Springer, der f1-Läufer und der König haben noch nicht gezogen.',
    "**Your move.** White's queen just walked away from d4. **Take what's loose.** Stuck? Tap **Hint**.":
      '**Du bist am Zug.** Die weiße Dame ist gerade von d4 weggegangen. **Schlag, was ungedeckt ist.** Kommst du nicht weiter? Tippe auf **Tipp**.',
    '**d4 is loose.** Take it with a piece that also hits the queen.':
      '**d4 ist ungedeckt.** Schlag mit einer Figur, die zugleich die Dame angreift.',
    'Not that. **d4 is loose.** Take it.':
      'Nicht das. **d4 ist ungedeckt.** Schlag ihn.',
    "Qxd4 wins the pawn too. **Nxd4 is stronger: the knight also hits White's queen.**":
      'Qxd4 gewinnt den Bauern auch. **Nxd4 ist stärker: Der Springer greift zusätzlich die weiße Dame an.**',
    '**Nxd4. Black cashes in.** A pawn up, **the knight hits the queen**, and nothing White has attacks d4.':
      '**Nxd4. Schwarz kassiert ab.** Ein Bauer mehr, **der Springer greift die Dame an**, und nichts von Weiß greift d4 an.',
    '9.Qc1': '9.Qc1',
    "**Mistake.** The queen's third move, **almost back where it started.** Still no castling, one minor piece out, a pawn down.":
      '**Fehler.** Der dritte Damenzug, **fast wieder da, wo sie angefangen hat.** Immer noch keine Rochade, eine Leichtfigur draußen, ein Bauer weniger.',
    '9...Bc5': '9...Bc5',
    '**Good.** The last bishop comes out **and backs up the knight on d4.** More pressure while White is still untangling.':
      '**Gut.** Der letzte Läufer kommt heraus **und stützt den Springer auf d4.** Mehr Druck, während Weiß noch mit dem Entwirren beschäftigt ist.',
    '10.Nc3': '10.Nc3',
    'A second piece out, **on move 10.** No castling, a pawn down, and the knight on d4 still untouched.':
      'Eine zweite Figur draußen, **im 10. Zug.** Keine Rochade, ein Bauer weniger, und der Springer auf d4 ist immer noch unangetastet.',
    '10...Bd7': '10...Bd7',
    '**Good.** Development done. **Black can castle on either side** whenever it wants. Not one wasted move.':
      '**Gut.** Entwicklung fertig. **Schwarz kann nach beiden Seiten rochieren**, wann immer es will. Kein einziger verschwendeter Zug.',
    '**Same story, colors flipped.** Black played every move with a purpose: **hit the center** (c5), **develop with threats** (Qb6 on two pawns), **never move a piece twice for nothing.** White wasted a move on f3 and three on the queen (Qa4, Qc2, Qc1). **Result: a pawn down, king still in the center, and a black knight on d4 that nothing attacks.**':
      '**Dieselbe Geschichte, Farben getauscht.** Schwarz hat jeden Zug mit Ziel gespielt: **das Zentrum angegriffen** (c5), **mit Drohungen entwickelt** (Qb6 gegen zwei Bauern), **nie eine Figur grundlos zweimal gezogen.** Weiß hat einen Zug mit f3 verschwendet und drei mit der Dame (Qa4, Qc2, Qc1). **Ergebnis: ein Bauer weniger, der König noch im Zentrum und ein schwarzer Springer auf d4, den nichts angreift.**',
    Finish: 'Fertig',
    '3 QUEEN MOVES': '3 DAMENZÜGE',
  },
  'l3-d19-intermezzo': {
    Intermezzo: 'Der Zwischenzug',
    'Lesson complete.': 'Lektion geschafft.',
    "Before the obvious move, a recapture, a trade, a hanging piece, **ask if there's a forcing move first.** They have to answer it. **By the time they do, there's more on the board for you.**":
      'Vor dem offensichtlichen Zug, einem Zurückschlagen, einem Tausch, einer hängenden Figur, **frag dich, ob es zuerst einen zwingenden Zug gibt.** Sie müssen darauf antworten. **Bis sie das getan haben, liegt mehr für dich auf dem Brett.**',
    'The in-between move': 'Der Zwischenzug',
    "There's always a move that looks obvious: a recapture, a trade, a hanging piece. **Before you play it, ask if there's a stronger move right now**, one your opponent has to answer first. That's the **intermezzo**, the in-between move. Check is the most common one. **Any big enough threat works.** Play that first. Collect the rest after.":
      'Es gibt immer einen Zug, der offensichtlich aussieht: ein Zurückschlagen, ein Tausch, eine hängende Figur. **Bevor du ihn spielst, frag dich, ob es gerade einen stärkeren Zug gibt**, einen, auf den der Gegner zuerst antworten muss. Das ist der **Zwischenzug**. Schach ist der häufigste. **Jede ausreichend große Drohung funktioniert.** Spiel das zuerst. Kassier den Rest danach.',
    "There's always an **obvious move**. A recapture. A trade. A hanging piece.":
      'Es gibt immer einen **offensichtlichen Zug**. Ein Zurückschlagen. Ein Tausch. Eine hängende Figur.',
    '**Before you play it, look for a stronger move.** One they have to answer first.':
      '**Bevor du ihn spielst, such einen stärkeren Zug.** Einen, auf den sie zuerst antworten müssen.',
    "That's the **intermezzo**. Usually a check. **Play it first. Collect the rest after.**":
      'Das ist der **Zwischenzug**. Meistens ein Schach. **Spiel ihn zuerst. Kassier den Rest danach.**',
    'Go!': 'Los!',
    'Worked example': 'Durchgespieltes Beispiel',
    'Watch this one first. **The rooks on d8 and f8 face each other.** Rxd8 is right there. **Before you take it, look for a check:** Nxf3+ takes a rook with check. Follow the arrow.':
      'Schau dir zuerst dieses an. **Die Türme auf d8 und f8 stehen sich gegenüber.** Rxd8 liegt auf der Hand. **Bevor du schlägst, such ein Schach:** Nxf3+ schlägt einen Turm mit Schach. Folge dem Pfeil.',
    PRIZE: 'BEUTE',
    LATER: 'SPÄTER',
    'Follow the arrow: **Nxf3+.**': 'Folge dem Pfeil: **Nxf3+.**',
    "Not yet. **The rook trade isn't going anywhere.** Check first: **Nxf3+.**":
      'Noch nicht. **Der Turmtausch läuft dir nicht weg.** Zuerst Schach: **Nxf3+.**',
    '**White has to answer the check.** Nothing else matters to them right now.':
      '**Weiß muss auf das Schach antworten.** Alles andere ist für Weiß gerade egal.',
    '**Now take the rook on d8.**': '**Jetzt schlag den Turm auf d8.**',
    '**Rxd8.** The second rook is still there.':
      '**Rxd8.** Der zweite Turm steht immer noch da.',
    'That wins one rook. **Check first and you get both.** Follow the arrow: **Nxf3+.**':
      'Das gewinnt einen Turm. **Erst Schach, und du bekommst beide.** Folge dem Pfeil: **Nxf3+.**',
    CHECK: 'SCHACH',
    'PRIZE!': 'BEUTE!',
    '**Nxf3+!** A whole rook, **with check.**':
      '**Nxf3+!** Ein ganzer Turm, **mit Schach.**',
    '**Rxd8.** Two rooks instead of one. **Rxd8 right away wins one rook. Check first got you both.** Your turn from here.':
      '**Rxd8.** Zwei Türme statt einem. **Sofort Rxd8 gewinnt einen Turm. Erst das Schach hat dir beide gebracht.** Ab hier bist du dran.',
    'The queen can wait': 'Die Dame kann warten',
    "**Black to move.** White's queen on d7 is hanging. **Tempting. Don't grab it yet.** There's something better first.":
      '**Schwarz am Zug.** Die weiße Dame auf d7 hängt. **Verlockend. Schlag sie noch nicht.** Zuerst gibt es etwas Besseres.',
    '**A check hides here. The queen can wait.**':
      '**Hier versteckt sich ein Schach. Die Dame kann warten.**',
    '**Look for a check first.** It wins material on its own.':
      '**Such zuerst ein Schach.** Es gewinnt schon allein Material.',
    '**White has to answer the check.** No time to save the queen.':
      '**Weiß muss auf das Schach antworten.** Keine Zeit, die Dame zu retten.',
    '**Now the queen.**': '**Jetzt die Dame.**',
    '**Take the queen now.**': '**Schlag jetzt die Dame.**',
    'That wins the queen. **Check first: White never gets a move to save her**, and you take a rook on the way.':
      'Das gewinnt die Dame. **Erst Schach: Weiß bekommt nie einen Zug, um sie zu retten**, und du nimmst unterwegs einen Turm mit.',
    '**Nxf3+!** A free rook, **with check.**':
      '**Nxf3+!** Ein Turm umsonst, **mit Schach.**',
    '**Nxd7.** A rook and a queen. **Grab the queen first and you only get the queen.**':
      '**Nxd7.** Ein Turm und eine Dame. **Schnapp dir zuerst die Dame, und du bekommst nur die Dame.**',
    'Bigger than a capture': 'Größer als ein Schlagzug',
    "**Black to move.** dxe5 takes White's queen right now. **Make sure it's the best move.** Is there something that wins more?":
      '**Schwarz am Zug.** dxe5 schlägt sofort die weiße Dame. **Stell sicher, dass es der beste Zug ist.** Gibt es etwas, das mehr gewinnt?',
    '**Not a capture. A mate threat.** Look at g2.':
      '**Kein Schlagzug. Eine Mattdrohung.** Schau auf g2.',
    'MATE?': 'MATT?',
    'Not that. **Find a move that threatens mate.**':
      'Nicht das. **Finde einen Zug, der Matt droht.**',
    "**Qxf4.** White's best try: grab the knight before **Qxg2#** lands.":
      '**Qxf4.** Der beste Versuch von Weiß: den Springer schnappen, bevor **Qxg2#** kommt.',
    "**White's queen just walked into your queen's path.**":
      '**Die weiße Dame ist gerade in die Bahn deiner Dame gelaufen.**',
    '**Take the queen.**': '**Schlag die Dame.**',
    'Careful. **dxe5 opens the d-file onto your own queen**, and Rxd7 takes her right back. **Find a mate threat first.**':
      'Vorsicht. **dxe5 öffnet die d-Linie auf deine eigene Dame**, und Rxd7 schlägt sie sofort zurück. **Finde zuerst eine Mattdrohung.**',
    '**Qg4!** Threatens **Qxg2#.**': '**Qg4!** Droht **Qxg2#.**',
    '**Qxf4.** A queen for a knight. **dxe5 looked like it won a queen. It only traded one.**':
      '**Qxf4.** Eine Dame gegen einen Springer. **dxe5 sah aus, als würde es eine Dame gewinnen. Es hat nur eine getauscht.**',
    'Remove the defender': 'Schalte den Verteidiger aus',
    "**White to move.** Your rook on c3 and Black's rook on c4 attack each other. **Something quietly defends Black's rook.** Deal with that first.":
      '**Weiß am Zug.** Dein Turm auf c3 und der schwarze Turm auf c4 greifen sich gegenseitig an. **Etwas deckt den schwarzen Turm ganz leise.** Kümmere dich zuerst darum.',
    '**This knight is the only thing defending c4.**':
      '**Dieser Springer ist das Einzige, was c4 deckt.**',
    DEFENDER: 'VERTEIDIGER',
    '**Attack the defender, not the rook.**':
      '**Greif den Verteidiger an, nicht den Turm.**',
    "Rxc3. **Black takes your rook.** Don't recapture on autopilot.":
      'Rxc3. **Schwarz schlägt deinen Turm.** Schlag nicht im Autopilot zurück.',
    '**Your rook on d6 hangs to the c7 pawn.** Get it out, with check.':
      '**Dein Turm auf d6 hängt gegen den c7-Bauern.** Bring ihn weg, mit Schach.',
    HANGING: 'HÄNGEND',
    '**Save the d6 rook first, with check.**':
      '**Rette zuerst den d6-Turm, mit Schach.**',
    'Kg7, forced.': 'Kg7, erzwungen.',
    '**Now take the rook back.**': '**Jetzt schlag den Turm zurück.**',
    '**Recapture on c3.**': '**Schlag auf c3 zurück.**',
    "That's an even trade. **Nxc4 takes back and nothing's gained.** Hit the defender, not the rook.":
      'Das ist ein gleicher Tausch. **Nxc4 schlägt zurück, und nichts ist gewonnen.** Greif den Verteidiger an, nicht den Turm.',
    '**Then cxd6 takes your other rook.** Another in-between move first: **save the d6 rook with check.**':
      '**Dann schlägt cxd6 deinen anderen Turm.** Zuerst noch ein Zwischenzug: **Rette den d6-Turm mit Schach.**',
    '**Rxd6!** The defender goes first.':
      '**Rxd6!** Der Verteidiger geht zuerst.',
    '**Rd8+!** A second intermezzo. **The rook escapes with check.**':
      '**Rd8+!** Ein zweiter Zwischenzug. **Der Turm entkommt mit Schach.**',
    '**bxc3.** A knight up. **Two in-between moves in one combination.** Trading on c4 right away wins nothing.':
      '**bxc3.** Ein Springer mehr. **Zwei Zwischenzüge in einer Kombination.** Sofort auf c4 zu tauschen gewinnt nichts.',
    'Check your own pieces': 'Prüfe deine eigenen Figuren',
    "**White to move.** Black's knight on a5 hangs to your bishop. **Before you take it, check what happens to your own queen.**":
      '**Weiß am Zug.** Der schwarze Springer auf a5 hängt gegen deinen Läufer. **Bevor du ihn schlägst, prüf, was mit deiner eigenen Dame passiert.**',
    '**Your bishop on c3 is shielding your queen.** Move it and Bxa1 follows.':
      '**Dein Läufer auf c3 schirmt deine Dame ab.** Zieh ihn weg, und Bxa1 folgt.',
    'IN DANGER': 'IN GEFAHR',
    '**Get your queen off that diagonal, with check.**':
      '**Bring deine Dame von dieser Diagonale weg, mit Schach.**',
    'Qf7. **Black blocks and offers a trade.**':
      'Qf7. **Schwarz zieht dazwischen und bietet einen Tausch an.**',
    '**Trade queens.**': '**Tausch die Damen.**',
    '**Take the queen on f7.**': '**Schlag die Dame auf f7.**',
    'Kxf7.': 'Kxf7.',
    '**Now the knight is free.**': '**Jetzt ist der Springer umsonst.**',
    '**Take the knight now.**': '**Schlag jetzt den Springer.**',
    'Careful. **Bxa5 opens the long diagonal and Bxa1 takes your queen.** Get the queen out first, with check.':
      'Vorsicht. **Bxa5 öffnet die lange Diagonale, und Bxa1 schlägt deine Dame.** Bring zuerst die Dame weg, mit Schach.',
    '**Qf1+!** The queen leaves the diagonal, **with check.**':
      '**Qf1+!** Die Dame verlässt die Diagonale, **mit Schach.**',
    "**Bxa5.** Now it's free. **The knight hung all along. Your queen hung the moment you took it.** Check your own pieces before you cash in.":
      '**Bxa5.** Jetzt ist er umsonst. **Der Springer hing die ganze Zeit. Deine Dame hing in dem Moment, in dem du ihn geschlagen hättest.** Prüf deine eigenen Figuren, bevor du abkassierst.',
  },
  'l3-d20-epaulette-mate': {
    'Epaulette Mate': 'Das Epaulettenmatt',
    'Lesson complete.': 'Lektion geschafft.',
    "Epaulette mate: **the king's own pieces sit on both sides of it on the back rank**, and they block its way out. **Check from the front, cover what's left, it's over.**":
      'Epaulettenmatt: **Die eigenen Figuren des Königs stehen auf der Grundreihe zu beiden Seiten neben ihm** und versperren ihm den Ausweg. **Schach von vorn, den Rest decken, aus.**',
    'Epaulette mate': 'Epaulettenmatt',
    "You know a king trapped by its own pawns. **Now meet one trapped by its own rooks.** A king on the back rank with a rook on each side is wearing **epaulettes**, and it can't step sideways onto either one.":
      'Einen König, der von seinen eigenen Bauern eingesperrt ist, kennst du. **Jetzt lernst du einen kennen, der von seinen eigenen Türmen eingesperrt ist.** Ein König auf der Grundreihe mit einem Turm auf jeder Seite trägt **Epauletten**, und er kann auf keine der beiden Seiten ausweichen.',
    Start: 'Start',
    'What it looks like': 'So sieht es aus',
    "**Look at the king's own rooks first.** f8 and h8 aren't protecting it. **They box it in, like epaulettes on its shoulders.** The rook on e7 covers f7, g7 and h7. So the check from g6 leaves nowhere to go. **That's an Epaulette mate.**":
      '**Schau zuerst auf die eigenen Türme des Königs.** f8 und h8 schützen ihn nicht. **Sie sperren ihn ein, wie Epauletten auf seinen Schultern.** Der Turm auf e7 deckt f7, g7 und h7. Also lässt das Schach von g6 keinen Ausweg. **Das ist ein Epaulettenmatt.**',
    KING: 'KÖNIG',
    EPAULETTE: 'EPAULETTE',
    COVERED: 'GEDECKT',
    'Mate in 2': 'Matt in 2',
    '**White to move. Mate in 2.** The king is already boxed in by its own rooks on f8 and h8. **Find the queen move that forces its hand.**':
      '**Weiß am Zug. Matt in 2.** Der König ist schon von seinen eigenen Türmen auf f8 und h8 eingesperrt. **Finde den Damenzug, der ihn zwingt.**',
    'Now you find it': 'Jetzt findest du ihn',
    'Five real Epaulette mates, all mate in 2. **Each one ends only when the mate lands.** Hints are there if you need them.':
      'Fünf echte Epaulettenmatts, alle Matt in 2. **Jedes endet erst, wenn das Matt sitzt.** Tipps gibt es, wenn du sie brauchst.',
    "Let's go": 'Los geht’s',
    '**No sideways escape.** Look for a capture with check on the g-file.':
      '**Keine Flucht zur Seite.** Such einen Schlagzug mit Schach auf der g-Linie.',
    'OWN ROOK': 'EIGENER TURM',
    'Not forcing enough. **Look for a queen capture with check on the g-file.**':
      'Nicht zwingend genug. **Such einen Damenschlag mit Schach auf der g-Linie.**',
    'hxg6, the only legal move.': 'hxg6, der einzige legale Zug.',
    '**Something else is lined up on the g-file.**':
      '**Auf der g-Linie steht noch etwas anderes bereit.**',
    '**One more capture on g6 finishes it.**':
      '**Ein weiterer Schlag auf g6 beendet es.**',
    '**Qxg6+!** A queen sacrifice. **Black has exactly one legal reply.**':
      '**Qxg6+!** Ein Damenopfer. **Schwarz hat genau eine legale Antwort.**',
    "**Rxg6#.** Check up the g-file, and the king's own rooks seal both sides. **Classic Epaulette mate.**":
      '**Rxg6#.** Schach die g-Linie hinauf, und die eigenen Türme des Königs versiegeln beide Seiten. **Klassisches Epaulettenmatt.**',
    '**White to move. Mate in 2.** The king on c8 has its own rooks on b8 and d8. **Find the queen move that forces the only recapture.**':
      '**Weiß am Zug. Matt in 2.** Der König auf c8 hat seine eigenen Türme auf b8 und d8. **Finde den Damenzug, der das einzige Zurückschlagen erzwingt.**',
    '**Same shape, other side of the board.** A queen capture with check on the c-file.':
      '**Dieselbe Form, auf der anderen Brettseite.** Ein Damenschlag mit Schach auf der c-Linie.',
    "Not quite. **A queen capture with check on the king's file.**":
      'Nicht ganz. **Ein Damenschlag mit Schach auf der Linie des Königs.**',
    'Bxc6, the only legal move.': 'Bxc6, der einzige legale Zug.',
    '**The rook on c1 reaches the same square.**':
      '**Der Turm auf c1 erreicht dasselbe Feld.**',
    '**Recapture on c6 with the rook.**':
      '**Schlag mit dem Turm auf c6 zurück.**',
    '**Qxc6+!** Only the bishop can take back.':
      '**Qxc6+!** Nur der Läufer kann zurückschlagen.',
    '**Rxc6#.** Up the c-file, and the rooks on b8 and d8 seal both sides. **Same pattern, mirrored.**':
      '**Rxc6#.** Die c-Linie hinauf, und die Türme auf b8 und d8 versiegeln beide Seiten. **Dasselbe Muster, gespiegelt.**',
    '**White to move. Mate in 2.** This time the king is boxed in by **its own queen on f8 and rook on h8.** Find the bishop check, then finish it however Black answers.':
      '**Weiß am Zug. Matt in 2.** Diesmal ist der König von **seiner eigenen Dame auf f8 und dem Turm auf h8** eingesperrt. Finde das Läuferschach, dann schließ ab, egal wie Schwarz antwortet.',
    '**Check with the bishop.** It takes a pawn on the way.':
      '**Gib Schach mit dem Läufer.** Unterwegs schlägt er einen Bauern.',
    'OWN QUEEN': 'EIGENE DAME',
    '**Look for a bishop check.** It takes a pawn on the way.':
      '**Such ein Läuferschach.** Unterwegs schlägt er einen Bauern.',
    '**Black has two answers. Both lose.**':
      '**Schwarz hat zwei Antworten. Beide verlieren.**',
    '**Mate in one.** Blocked with the rook? Take it. Lost the bishop? **The queen on a6 finishes.**':
      '**Matt in einem.** Mit dem Turm dazwischengezogen? Schlag ihn. Den Läufer verloren? **Die Dame auf a6 schließt ab.**',
    '**Mate in one.** Look at your bishop and the queen on a6.':
      '**Matt in einem.** Schau auf deinen Läufer und die Dame auf a6.',
    "**Bxd5+!** Check, and the king can't move.":
      '**Bxd5+!** Schach, und der König kann nicht ziehen.',
    "**Mate.** The king's own queen and rook boxed it in. **Any two of its own pieces make the epaulettes.**":
      '**Matt.** Die eigene Dame und der eigene Turm des Königs haben ihn eingesperrt. **Zwei beliebige eigene Figuren können die Epauletten sein.**',
    "**Black to move. Mate in 2.** You're on the other side now. **White's king on g1 has its own rooks on f1 and h1.**":
      '**Schwarz am Zug. Matt in 2.** Jetzt bist du auf der anderen Seite. **Der weiße König auf g1 hat seine eigenen Türme auf f1 und h1.**',
    '**A rook capture with check on the g-file.**':
      '**Ein Turmschlag mit Schach auf der g-Linie.**',
    'Look for a **rook capture with check on the g-file.**':
      'Such einen **Turmschlag mit Schach auf der g-Linie.**',
    "hxg3. **f2 can't take: your bishop on c5 pins it.**":
      'hxg3. **f2 kann nicht schlagen: Dein Läufer auf c5 fesselt ihn.**',
    '**Your queen reaches the same square.**':
      '**Deine Dame erreicht dasselbe Feld.**',
    '**Recapture on g3 with the queen.**':
      '**Schlag mit der Dame auf g3 zurück.**',
    '**Rxg3+!** Only the h-pawn can take back.':
      '**Rxg3+!** Nur der h-Bauer kann zurückschlagen.',
    "**Qxg3#.** Up the g-file, and the king's own rooks on f1 and h1 seal both exits. **Same shape, other side of the board.**":
      '**Qxg3#.** Die g-Linie hinauf, und die eigenen Türme des Königs auf f1 und h1 versiegeln beide Ausgänge. **Dieselbe Form, auf der anderen Brettseite.**',
    "**Black to move. Mate in 2.** White's king on e1 has a rook on f1 and a knight on d1. **Find the check that puts a second rook next to the king.**":
      '**Schwarz am Zug. Matt in 2.** Der weiße König auf e1 hat einen Turm auf f1 und einen Springer auf d1. **Finde das Schach, das einen zweiten Turm neben den König bringt.**',
    '**A rook capture with check, right next to the king.**':
      '**Ein Turmschlag mit Schach, direkt neben dem König.**',
    'Look for a **rook capture with check next to the king.**':
      'Such einen **Turmschlag mit Schach neben dem König.**',
    'Rxd1, the only legal move. **Now the king has a rook on each side.**':
      'Rxd1, der einzige legale Zug. **Jetzt hat der König auf jeder Seite einen Turm.**',
    '**Your queen has been watching e3 from the start.**':
      '**Deine Dame beobachtet e3 von Anfang an.**',
    '**Look down the e-file at e3.**': '**Schau die e-Linie hinunter bis e3.**',
    '**Rxd1+!** White has to take back with the rook.':
      '**Rxd1+!** Weiß muss mit dem Turm zurückschlagen.',
    "**Qxe3#.** Up the e-file, rooks on d1 and f1, and **f2 can't take: your bishop on h4 pins it.** The hardest one, same idea underneath.":
      '**Qxe3#.** Die e-Linie hinauf, Türme auf d1 und f1, und **f2 kann nicht schlagen: Dein Läufer auf h4 fesselt ihn.** Das schwierigste, mit derselben Idee darunter.',
  },
  'l3-d21-wrong-bishop': {
    'Wrong Bishop, Right Bishop': 'Falscher Läufer, richtiger Läufer',
    'Lesson complete.': 'Lektion geschafft.',
    "Same king, bishop and pawn, opposite result. **Does the bishop's color match the queening square?** Wrong bishop: the defender builds a fortress in the corner. **Right bishop: there's no fortress at all.**":
      'Derselbe König, Läufer und Bauer, entgegengesetztes Ergebnis. **Passt die Farbe des Läufers zum Umwandlungsfeld?** Falscher Läufer: Der Verteidiger baut eine Festung in der Ecke. **Richtiger Läufer: überhaupt keine Festung.**',
    'Wrong bishop, right bishop': 'Falscher Läufer, richtiger Läufer',
    '**King, bishop and pawn against a lone king** in both positions coming up. Draw or win depends on one thing: **does the bishop control the square the pawn promotes on.**':
      '**König, Läufer und Bauer gegen einen einzelnen König** in beiden kommenden Stellungen. Remis oder Gewinn hängt von einer Sache ab: **ob der Läufer das Feld kontrolliert, auf dem der Bauer umwandelt.**',
    Start: 'Start',
    'How are you doing?': 'Wie stehst du?',
    "**You're Black.** Down a bishop and a pawn, no pieces at all. **How are you doing here?**":
      '**Du hast Schwarz.** Einen Läufer und einen Bauern weniger, gar keine Figuren. **Wie stehst du hier?**',
    "You're losing. White's a bishop and a pawn up.":
      'Du verlierst. Weiß hat einen Läufer und einen Bauern mehr.',
    "It's a draw, whatever White tries.":
      'Es ist Remis, egal was Weiß versucht.',
    "You're winning somehow.": 'Du gewinnst irgendwie.',
    'DARK SQUARE': 'DUNKLES FELD',
    'LIGHT BISHOP': 'WEISSFELDRIGER LÄUFER',
    '**Dead draw.** The bishop on g6 runs on light squares. The pawn promotes on **h8, a dark square.** The bishop can never check you there or take it away, so **your king sits in the corner forever.**':
      '**Totremis.** Der Läufer auf g6 läuft auf hellen Feldern. Der Bauer wandelt auf **h8 um, einem dunklen Feld.** Der Läufer kann dir dort nie Schach geben oder es dir nehmen, also **bleibt dein König für immer in der Ecke.**',
    "**It's a draw.** The pawn promotes on **h8, a dark square**, and White's bishop only covers light ones. It can never drive your king out of that corner. **Wrong-colored bishop, no win.**":
      '**Es ist Remis.** Der Bauer wandelt auf **h8 um, einem dunklen Feld**, und der weiße Läufer deckt nur helle Felder. Er kann deinen König nie aus dieser Ecke vertreiben. **Läufer der falschen Farbe, kein Gewinn.**',
    'Hold the draw': 'Halte das Remis',
    '**Now prove it.** Hold the draw for **10 moves** against the engine. **Keep your king in the corner.**':
      '**Jetzt beweise es.** Halte das Remis **10 Züge** lang gegen die Engine. **Behalte deinen König in der Ecke.**',
    'That walks out of the corner. **Once the king leaves, the fortress is gone.** Stay on g8, h8, g7 or h7.':
      'Das verlässt die Ecke. **Sobald der König geht, ist die Festung weg.** Bleib auf g8, h8, g7 oder h7.',
    '**Still a fortress.** Nothing White does changes it while you stay put.':
      '**Immer noch eine Festung.** Nichts, was Weiß tut, ändert daran etwas, solange du stehen bleibst.',
    "**Corner held.** The bishop can't touch h8.":
      '**Ecke gehalten.** Der Läufer kommt nicht an h8 heran.',
    "**Keep shuffling.** That's all a fortress needs.":
      '**Pendle weiter.** Mehr braucht eine Festung nicht.',
    "**Draw held.** A bishop and a pawn up, and White still can't win. **That's the wrong bishop.**":
      '**Remis gehalten.** Einen Läufer und einen Bauern mehr, und Weiß kann trotzdem nicht gewinnen. **Das ist der falsche Läufer.**',
    'And this one?': 'Und diese?',
    'Part 2: The right bishop': 'Teil 2: Der richtige Läufer',
    'Same shape, other side. **This time you have the bishop and the pawn.** Win it.':
      'Dieselbe Form, andere Seite. **Diesmal hast du den Läufer und den Bauern.** Gewinne.',
    "Let's go": 'Los geht’s',
    '**New position, same shape.** King, bishop and pawn against a lone king. **Look at the bishop. How are you doing as White?**':
      '**Neue Stellung, dieselbe Form.** König, Läufer und Bauer gegen einen einzelnen König. **Schau auf den Läufer. Wie stehst du als Weiß?**',
    'Losing.': 'Verloren.',
    'Drawn, same as the last one.': 'Remis, wie die letzte.',
    'Winning, completely.': 'Klar gewonnen.',
    'LIGHT SQUARE': 'HELLES FELD',
    '**Winning.** The pawn promotes on **a8, a light square**, and the bishop on d3 is light-squared too. **It controls the corner**, so Black has no fortress to hide in.':
      '**Gewonnen.** Der Bauer wandelt auf **a8 um, einem hellen Feld**, und der Läufer auf d3 ist ebenfalls weißfeldrig. **Er kontrolliert die Ecke**, also hat Schwarz keine Festung, in der es sich verstecken kann.',
    "**This one's a win.** The pawn promotes on **a8, a light square**, same color as your bishop. **Right bishop: the corner is yours.** That's the only difference from Part 1.":
      '**Diese ist gewonnen.** Der Bauer wandelt auf **a8 um, einem hellen Feld**, in der Farbe deines Läufers. **Richtiger Läufer: Die Ecke gehört dir.** Das ist der einzige Unterschied zu Teil 1.',
    'a4!': 'a4!',
    "**a4!** First job: put the pawn where the bishop can protect it, **before your king is anywhere near.** Kb6: Black's king heads for the pawn.":
      '**a4!** Erste Aufgabe: Stell den Bauern dorthin, wo der Läufer ihn decken kann, **bevor dein König auch nur in der Nähe ist.** Kb6: Der schwarze König geht auf den Bauern los.',
    "**Bb5.** The bishop guards the pawn, and the pawn guards the bishop. **Black's king can't take either one.** Kc5.":
      '**Bb5.** Der Läufer deckt den Bauern, und der Bauer deckt den Läufer. **Der schwarze König kann keinen von beiden schlagen.** Kc5.',
    'Bring it home': 'Bring ihn nach Hause',
    '**Your turn.** Walk your king over to the queenside, then push the pawn home with king and bishop behind it. **Promote, or mate the king if it blocks the corner.**':
      '**Du bist am Zug.** Führ deinen König zum Damenflügel, dann schieb den Bauern mit König und Läufer dahinter bis ganz nach vorn. **Wandle um, oder setz den König matt, wenn er die Ecke blockiert.**',
    "Careful. **That lets Black's king back into the game.** Keep the pawn protected and walk your king over.":
      'Vorsicht. **Damit kommt der schwarze König zurück ins Spiel.** Halte den Bauern gedeckt und führ deinen König hinüber.',
    '**Every step closer helps.** Keep the king walking.':
      '**Jeder Schritt näher hilft.** Lass den König weiterlaufen.',
    '**Still winning cleanly.** Same plan.':
      '**Immer noch sauber auf Gewinn.** Derselbe Plan.',
    '**King and bishop escort, the pawn walks.** That is the method.':
      '**König und Läufer eskortieren, der Bauer läuft.** Das ist die Methode.',
    "That threw the win away. **Let's reset and try again.**":
      'Damit ist der Gewinn weg. **Setzen wir zurück und versuchen es nochmal.**',
    '**Done.** Right bishop, no fortress. **The corner was yours the whole time.**':
      '**Geschafft.** Richtiger Läufer, keine Festung. **Die Ecke gehörte die ganze Zeit dir.**',
  },
  'l3-d22-mate-in-three': {
    'Mate in Three': 'Matt in drei',
    'Lesson complete.': 'Lektion geschafft.',
    "Mate in 3 is mate in 2, one layer deeper. **Find the forcing move, check every reply, keep going until it's mate.** The defender's best try only changes the path.":
      'Matt in 3 ist Matt in 2, eine Ebene tiefer. **Finde den zwingenden Zug, prüf jede Antwort, mach weiter, bis es Matt ist.** Der beste Versuch der Verteidigung ändert nur den Weg.',
    'Three moves deep': 'Drei Züge tief',
    'Mate in 2 was two moves deep. **Now go one further.**':
      'Matt in 2 war zwei Züge tief. **Jetzt geh einen weiter.**',
    "Find the forcing move. **Check every reply.** Don't stop until it's mate.":
      'Finde den zwingenden Zug. **Prüf jede Antwort.** Hör nicht auf, bis es Matt ist.',
    'Go!': 'Los!',
    'Worked example': 'Durchgespieltes Beispiel',
    'Watch this one first. **Every move is a check, and Black never gets a choice.** Follow the arrows.':
      'Schau dir zuerst dieses an. **Jeder Zug ist ein Schach, und Schwarz hat nie eine Wahl.** Folge den Pfeilen.',
    KING: 'KÖNIG',
    PRIZE: 'BEUTE',
    NEXT: 'DANACH',
    'Follow the arrow: **Qxb8+.**': 'Folge dem Pfeil: **Qxb8+.**',
    'Not forcing. **Follow the arrow: Qxb8+.**':
      'Nicht zwingend. **Folge dem Pfeil: Qxb8+.**',
    'Kxb8, the only legal move.': 'Kxb8, der einzige legale Zug.',
    'Follow the arrow: **Rd8+.**': 'Folge dem Pfeil: **Rd8+.**',
    '**Rd8+.** Check from the back rank.':
      '**Rd8+.** Schach von der Grundreihe.',
    'Kb7, the only square left.': 'Kb7, das einzige verbliebene Feld.',
    'Follow the arrow: **Rb8#.**': 'Folge dem Pfeil: **Rb8#.**',
    '**Rb8#.** The rook is already on the back rank.':
      '**Rb8#.** Der Turm steht schon auf der Grundreihe.',
    '**Qxb8+!** A queen sacrifice. **Black has one legal reply.**':
      '**Qxb8+!** Ein Damenopfer. **Schwarz hat eine legale Antwort.**',
    '**Rd8+.** Check again, and again only one square.':
      '**Rd8+.** Wieder Schach, und wieder nur ein Feld.',
    '**Rb8#.** Your bishop on g3 guards the rook, the b5 pawn takes a6 and c6. **Three forcing moves, zero choices for Black.** Your turn from here.':
      '**Rb8#.** Dein Läufer auf g3 deckt den Turm, der b5-Bauer deckt a6 und c6. **Drei zwingende Züge, null Wahl für Schwarz.** Ab hier bist du dran.',
    'Mate in 3': 'Matt in 3',
    '**Black to move. Mate in 3.** It starts with a sacrifice.':
      '**Schwarz am Zug. Matt in 3.** Es beginnt mit einem Opfer.',
    '**A knight check that forces the bishop to take.**':
      '**Ein Springerschach, das den Läufer zum Schlagen zwingt.**',
    'Not forcing. **A knight check comes first.**':
      'Nicht zwingend. **Zuerst kommt ein Springerschach.**',
    'Bxf2, the only legal move.': 'Bxf2, der einzige legale Zug.',
    '**Check the king with your queen.** Only the bishop can block.':
      '**Gib dem König Schach mit deiner Dame.** Nur der Läufer kann dazwischenziehen.',
    '**Queen check, now.**': '**Damenschach, jetzt.**',
    'Bg1, the only block.': 'Bg1, das einzige Dazwischenziehen.',
    '**One more queen move, on the long diagonal.**':
      '**Noch ein Damenzug, auf der langen Diagonale.**',
    '**Finish it on the long diagonal.**':
      '**Schließ auf der langen Diagonale ab.**',
    '**Nf2+!** A knight sacrifice. **The bishop has to take.**':
      '**Nf2+!** Ein Springeropfer. **Der Läufer muss schlagen.**',
    '**Qf1+.** Check, and the bishop goes back to block.':
      '**Qf1+.** Schach, und der Läufer geht zurück, um dazwischenzuziehen.',
    "**Qf3#.** The king's own bishop and pawn box it in, and your queen covers g2. **The sacrifice pulled the bishop away and back.**":
      '**Qf3#.** Der eigene Läufer und Bauer des Königs sperren ihn ein, und deine Dame deckt g2. **Das Opfer hat den Läufer weggelockt und wieder zurückgeholt.**',
    '**White to move. Mate in 3.** It starts with a queen offer.':
      '**Weiß am Zug. Matt in 3.** Es beginnt mit einem Damenangebot.',
    '**A queen check next to the king.** It also hits g8.':
      '**Ein Damenschach neben dem König.** Es greift auch g8 an.',
    'Not forcing. **Check with the queen first.**':
      'Nicht zwingend. **Gib zuerst Schach mit der Dame.**',
    'Rxg6. **Black takes the queen.**': 'Rxg6. **Schwarz schlägt die Dame.**',
    '**Take back on g6, with check.**': '**Schlag auf g6 zurück, mit Schach.**',
    '**Recapture on g6 with the pawn.**':
      '**Schlag mit dem Bauern auf g6 zurück.**',
    'Kh8, the only square.': 'Kh8, das einzige Feld.',
    '**Your knight on e5 is one jump from mate.**':
      '**Dein Springer auf e5 ist einen Sprung vom Matt entfernt.**',
    '**The knight jump from e5.**': '**Der Springersprung von e5.**',
    '**Qg6+!** A queen offer, with check.':
      '**Qg6+!** Ein Damenangebot, mit Schach.',
    '**hxg6+.** The pawn takes back with check.':
      '**hxg6+.** Der Bauer schlägt mit Schach zurück.',
    "**Nf7#.** The king's own rook on g8 and pawn on g7 box it in, and the g6 pawn covers h7. **The queen was a gift that paid off.**":
      '**Nf7#.** Der eigene Turm des Königs auf g8 und der Bauer auf g7 sperren ihn ein, und der g6-Bauer deckt h7. **Die Dame war ein Geschenk, das sich ausgezahlt hat.**',
    '**White to move. Mate in 3.** Two different defenses, **two different finishes.**':
      '**Weiß am Zug. Matt in 3.** Zwei verschiedene Verteidigungen, **zwei verschiedene Abschlüsse.**',
    '**A rook check right next to the king.**':
      '**Ein Turmschach direkt neben dem König.**',
    'Not forcing. **A rook check next to the king.**':
      'Nicht zwingend. **Ein Turmschach neben dem König.**',
    '**Black has two answers.** Both lose.':
      '**Schwarz hat zwei Antworten.** Beide verlieren.',
    '**Rg8+!** A rook sacrifice, with check.':
      '**Rg8+!** Ein Turmopfer, mit Schach.',
    '**Your other rook swings to the g-file, with check.**':
      '**Dein anderer Turm schwenkt auf die g-Linie, mit Schach.**',
    '**Check with the rook on d1.**': '**Gib Schach mit dem Turm auf d1.**',
    '**The bishop has the long diagonal.**':
      '**Der Läufer hat die lange Diagonale.**',
    '**Bishop check on the long diagonal.**':
      '**Läuferschach auf der langen Diagonale.**',
    "**Bf6#.** The rook on g1 covers g8 and g7, and h7 is the king's own pawn.":
      '**Bf6#.** Der Turm auf g1 deckt g8 und g7, und h7 ist ein eigener Bauer des Königs.',
    '**Bishop check. Only the rook can block.**':
      '**Läuferschach. Nur der Turm kann dazwischenziehen.**',
    '**Check with the bishop.**': '**Gib Schach mit dem Läufer.**',
    'Rg7, the only block.': 'Rg7, das einzige Dazwischenziehen.',
    '**The back rank is empty now.**': '**Die Grundreihe ist jetzt leer.**',
    '**Your d1 rook to the back rank.**':
      '**Dein d1-Turm auf die Grundreihe.**',
    '**Rd8#.** The rook on g7 blocks its own king, h7 is a pawn. **Back rank, no way out.**':
      '**Rd8#.** Der Turm auf g7 blockiert seinen eigenen König, h7 ist ein Bauer. **Grundreihe, kein Ausweg.**',
    '**Mate.**': '**Matt.**',
    "**White to move. Mate in 3.** The hardest one. **It starts with a move that doesn't capture anything.**":
      '**Weiß am Zug. Matt in 3.** Das schwierigste. **Es beginnt mit einem Zug, der nichts schlägt.**',
    '**A quiet knight check.** Watch what it takes away.':
      '**Ein leises Springerschach.** Schau, was es dem König wegnimmt.',
    'Not that. **Your knight on b8 has a check.**':
      'Nicht das. **Dein Springer auf b8 hat ein Schach.**',
    '**Black has three answers.** All of them lose.':
      '**Schwarz hat drei Antworten.** Alle verlieren.',
    '**Na6+!** A quiet knight check.': '**Na6+!** Ein leises Springerschach.',
    '**Queen check. Only one piece can take it.**':
      '**Damenschach. Nur eine Figur kann sie schlagen.**',
    '**Queen check on b8.**': '**Damenschach auf b8.**',
    'Rxb8, forced.': 'Rxb8, erzwungen.',
    '**The knight finishes it.**': '**Der Springer schließt ab.**',
    '**A knight jump from a6.**': '**Ein Springersprung von a6.**',
    "**Nc7#.** The king's own rook, pawn and bishop box it in. **The longest line, and it still ends in mate.**":
      '**Nc7#.** Der eigene Turm, Bauer und Läufer des Königs sperren ihn ein. **Die längste Variante, und sie endet trotzdem im Matt.**',
    "**Your queen has a check the bishop can't stop.**":
      '**Deine Dame hat ein Schach, das der Läufer nicht aufhalten kann.**',
    '**Queen to b8.**': '**Dame nach b8.**',
    '**Qb8#.** The knight on a6 guards the queen. **The bishop blocked the wrong square.**':
      '**Qb8#.** Der Springer auf a6 deckt die Dame. **Der Läufer hat das falsche Feld blockiert.**',
    "**Your queen has a check the knight can't stop.**":
      '**Deine Dame hat ein Schach, das der Springer nicht aufhalten kann.**',
    '**Qb8#.** Same finish. **The knight blocked the wrong square too.**':
      '**Qb8#.** Derselbe Abschluss. **Auch der Springer hat das falsche Feld blockiert.**',
  },
  'l3-d23-minority-attack': {
    'Minority Attack': 'Der Minoritätsangriff',
    'Lesson complete.': 'Lektion geschafft.',
    'A minority attack trades fewer pawns for more on purpose. **Not to win material: to leave a pawn no other pawn can ever defend.** Then the plan is simple. Never stop attacking it.':
      'Ein Minoritätsangriff tauscht absichtlich weniger Bauern gegen mehr. **Nicht um Material zu gewinnen: sondern um einen Bauern zu hinterlassen, den kein anderer Bauer je verteidigen kann.** Dann ist der Plan einfach. Hör nie auf, ihn anzugreifen.',
    '2 against 3': '2 gegen 3',
    "Fewer pawns attacking more pawns. That's called a **minority attack**.":
      'Weniger Bauern greifen mehr Bauern an. Das nennt man **Minoritätsangriff**.',
    'MINORITY (2)': 'MINDERHEIT (2)',
    'MAJORITY (3)': 'MEHRHEIT (3)',
    "It's one of the most reliable plans in chess. **Watch 2 pawns go after 3.**":
      'Es ist einer der zuverlässigsten Pläne im Schach. **Schau zu, wie 2 Bauern auf 3 losgehen.**',
    'Go!': 'Los!',
    'Fewer pawns': 'Weniger Bauern',
    "**White has 2 pawns on the queenside, Black has 3.** Fewer pawns attacking more: that's the **minority attack.** Sounds like a disadvantage. It isn't.":
      '**Weiß hat 2 Bauern am Damenflügel, Schwarz hat 3.** Weniger Bauern greifen mehr an: Das ist der **Minoritätsangriff.** Klingt nach einem Nachteil. Ist es nicht.',
    'b4!': 'b4!',
    '**b4!** First step. The pawn heads for b5, **where it hits c6.**':
      '**b4!** Erster Schritt. Der Bauer steuert b5 an, **wo er c6 angreift.**',
    "**Ng6.** Black regroups. **It doesn't stop what's coming.**":
      '**Ng6.** Schwarz gruppiert um. **Das hält nicht auf, was kommt.**',
    'b5!': 'b5!',
    '**b5!** The strike. c6 is attacked, and **every way Black handles it leaves a weak pawn behind.**':
      '**b5!** Der Schlag. c6 ist angegriffen, und **wie auch immer Schwarz damit umgeht, ein schwacher Bauer bleibt zurück.**',
    TARGET: 'ZIEL',
    "**Rb8.** Black lines up on the b-file. **It doesn't change the outcome.**":
      '**Rb8.** Schwarz stellt sich auf der b-Linie auf. **Das ändert nichts am Ergebnis.**',
    'bxc6 bxc6': 'bxc6 bxc6',
    "**bxc6, bxc6.** The trade happens. **The b-pawn that guarded c6 is gone**, and d5 can't defend backward. c6 is weak for good.":
      '**bxc6, bxc6.** Der Tausch passiert. **Der b-Bauer, der c6 gedeckt hat, ist weg**, und d5 kann nicht nach hinten verteidigen. c6 ist für immer schwach.',
    WEAK: 'SCHWACH',
    'The plan': 'Der Plan',
    "**Now there's one plan: attack c6.** A rook on the open c-file. A knight on **c5**, where no black pawn can ever kick it. Pile up until c6 falls, or until defending it breaks something else. **Create the weakness first, then never let go.**":
      '**Jetzt gibt es nur einen Plan: c6 angreifen.** Ein Turm auf der offenen c-Linie. Ein Springer auf **c5**, wo ihn kein schwarzer Bauer je vertreiben kann. Häuf Druck an, bis c6 fällt oder seine Verteidigung etwas anderes zerbricht. **Schaff zuerst die Schwäche, dann lass nie wieder los.**',
    OUTPOST: 'VORPOSTEN',
    'Now you play it': 'Jetzt spielst du',
    'Same structure, new board. **You play every White move.** Follow the arrows.':
      'Dieselbe Struktur, neues Brett. **Du spielst jeden weißen Zug.** Folge den Pfeilen.',
    "Let's go": 'Los geht’s',
    '**White to move.** Same plan as the demo. **Start the minority attack.**':
      '**Weiß am Zug.** Derselbe Plan wie in der Vorführung. **Starte den Minoritätsangriff.**',
    'Follow the arrow: **b4.**': 'Folge dem Pfeil: **b4.**',
    'a6. Black tries to keep the structure solid.':
      'a6. Schwarz versucht, die Struktur stabil zu halten.',
    'Follow the arrow: **a4.**': 'Folge dem Pfeil: **a4.**',
    "Nd7. Black regroups. **It doesn't change what's coming.**":
      'Nd7. Schwarz gruppiert um. **Das ändert nichts an dem, was kommt.**',
    'Follow the arrow: **b5.**': 'Folge dem Pfeil: **b5.**',
    'axb5. Black releases the tension.': 'axb5. Schwarz löst die Spannung auf.',
    'Follow the arrow: **axb5.**': 'Folge dem Pfeil: **axb5.**',
    'Qc8. The queen regroups. **The queenside problem is still there.**':
      'Qc8. Die Dame gruppiert um. **Das Problem am Damenflügel bleibt.**',
    'Follow the arrow: **bxc6.**': 'Folge dem Pfeil: **bxc6.**',
    '**b4!** Same idea you just watched.':
      '**b4!** Dieselbe Idee, die du gerade gesehen hast.',
    "**a4!** Support the push. **The b-pawn doesn't go alone.**":
      '**a4!** Unterstütze den Vorstoß. **Der b-Bauer geht nicht allein.**',
    '**b5!** The minority strike.': '**b5!** Der Schlag der Minderheit.',
    "**axb5.** Material is even. **Watch Black's structure.**":
      '**axb5.** Das Material ist ausgeglichen. **Achte auf die schwarze Struktur.**',
    '**bxc6!** The trade that creates the weakness.':
      '**bxc6!** Der Tausch, der die Schwäche schafft.',
    '**bxc6.** Black takes back.': '**bxc6.** Schwarz schlägt zurück.',
    'Follow the arrow.': 'Folge dem Pfeil.',
    'We learned this': 'Das haben wir gelernt',
    '**We learned this.** What do you call the pawn on c6?':
      '**Das haben wir gelernt.** Wie nennt man den Bauern auf c6?',
    'Isolated pawn': 'Isolierter Bauer',
    'Backward pawn': 'Rückständiger Bauer',
    'Doubled pawns': 'Doppelbauern',
    "Right. **A backward pawn.** The b-pawn is gone and d5 can't come back to defend it.":
      'Richtig. **Ein rückständiger Bauer.** Der b-Bauer ist weg, und d5 kann nicht zurück, um ihn zu decken.',
    "It's a **backward pawn.** It still has a neighbor on d5, but that pawn is ahead of it and **can never come back to defend c6.**":
      'Es ist ein **rückständiger Bauer.** Er hat noch einen Nachbarn auf d5, aber dieser Bauer steht vor ihm und **kann nie zurück, um c6 zu decken.**',
    'Activate the rook': 'Aktiviere den Turm',
    "**The weakness is on c6 now.** Time to activate a rook. **What's the right move?**":
      '**Die Schwäche ist jetzt auf c6.** Zeit, einen Turm zu aktivieren. **Was ist der richtige Zug?**',
    ROOK: 'TURM',
    'Rbc1 works too. **Use the f1 rook** and keep the b1 rook on the open b-file.':
      'Rbc1 geht auch. **Nimm den f1-Turm** und lass den b1-Turm auf der offenen b-Linie.',
    '**Which file has the weak pawn on it?** Put a rook there.':
      '**Auf welcher Linie steht der schwache Bauer?** Stell einen Turm dorthin.',
    '**Look at the c-file.** Bring a rook to it.':
      '**Schau auf die c-Linie.** Bring einen Turm dorthin.',
    '**Rfc1!** The rook lines up on the c-file, **straight at the weak pawn on c6.**':
      '**Rfc1!** Der Turm stellt sich auf der c-Linie auf, **direkt gegen den schwachen Bauern auf c6.**',
    'The result': 'Das Ergebnis',
    '**Look what you did.** Same structure as the demo: **c6 can never be defended by a pawn again.** Now the plan is simple: attack it until it falls.':
      '**Schau, was du geschafft hast.** Dieselbe Struktur wie in der Vorführung: **c6 kann nie wieder von einem Bauern gedeckt werden.** Jetzt ist der Plan einfach: angreifen, bis er fällt.',
    Finish: 'Fertig',
  },
  'l3-d24-game-vs-zakinho': {
    'Game vs Zakinho': 'Partie gegen Zakinho',
    'Game over vs. Zakinho ({rating})':
      'Partie gegen Zakinho beendet ({rating})',
    'Zakinho ({rating})': 'Zakinho ({rating})',
    'Rated 1450–1650': 'Elo 1450–1650',
    'Meet Zakinho': 'Das ist Zakinho',
    "**The last game before graduation.** Zakinho is patient, solid and stronger than anyone you've played here. Today's rating: **{rating}**. Full game, no hints.":
      '**Die letzte Partie vor der Abschlussprüfung.** Zakinho ist geduldig, solide und stärker als alle, gegen die du hier gespielt hast. Heutige Wertung: **{rating}**. Ganze Partie, keine Tipps.',
    Ready: 'Los geht’s!',
    'Final boss': 'Endgegner',
    "Make your first move **whenever you're ready**.":
      'Mach deinen ersten Zug, **wann immer du willst**.',
    'Last game of the course, done. **Everything you learned, one board.**':
      'Letzte Partie des Kurses, geschafft. **Alles, was du gelernt hast, auf einem Brett.**',
    'Last game before graduation. Make it count.':
      'Letzte Partie vor der Abschlussprüfung. Mach sie zählen.',
    'Ben and Lara warned you about me, right?':
      'Ben und Lara haben dich vor mir gewarnt, oder?',
    "Slow cooking. I'm in no hurry.": 'Langsam gegart. Ich habe keine Eile.',
    'Every piece has a job. Some of yours look unemployed.':
      'Jede Figur hat einen Job. Ein paar von deinen sehen arbeitslos aus.',
    'Good move. I saw it too.': 'Guter Zug. Den habe ich auch gesehen.',
    'One loose pawn is all I need.':
      'Ein ungedeckter Bauer ist alles, was ich brauche.',
    "You're still here. Respect.": 'Du bist immer noch da. Respekt.',
    "I've tasted that plan before.": 'Diesen Plan habe ich schon mal probiert.',
    "Patience. That's the whole recipe.": 'Geduld. Das ist das ganze Rezept.',
    'Show me what this course taught you.':
      'Zeig mir, was dir dieser Kurs beigebracht hat.',
  },
  'l3-d25-backward-pawn': {
    'The Backward Pawn': 'Der rückständige Bauer',
    'Lesson complete.': 'Lektion geschafft.',
    "A backward pawn can only be defended by pieces, and pieces get traded or outnumbered. **Attack it, or sit on the square in front of it.** And if it's yours, get rid of it before it's permanent.":
      'Ein rückständiger Bauer kann nur von Figuren verteidigt werden, und Figuren werden getauscht oder überzählt. **Greif ihn an, oder setz dich auf das Feld davor.** Und wenn es deiner ist, werd ihn los, bevor er für immer bleibt.',
    'The weakest pawn': 'Der schwächste Bauer',
    'The backward pawn is the weakest pawn in any structure. **It fell behind its neighbors, and no pawn can ever defend it again.** You created one in the last lesson. Your pieces now have two jobs:':
      'Der rückständige Bauer ist der schwächste Bauer in jeder Struktur. **Er ist hinter seinen Nachbarn zurückgeblieben, und kein Bauer kann ihn je wieder decken.** In der letzten Lektion hast du einen geschaffen. Deine Figuren haben jetzt zwei Aufgaben:',
    'The backward pawn **fell behind its neighbors.** No pawn can ever come back to defend it.':
      'Der rückständige Bauer **ist hinter seinen Nachbarn zurückgeblieben.** Kein Bauer kann je zurückkommen, um ihn zu decken.',
    'Your pieces get two jobs: **sit on the square in front of it**, or **attack the pawn itself.**':
      'Deine Figuren bekommen zwei Aufgaben: **sich auf das Feld davor setzen** oder **den Bauern selbst angreifen.**',
    'Got one yourself? **Get rid of it before it sticks.**':
      'Hast du selbst einen? **Werd ihn los, bevor er sich festsetzt.**',
    'Go!': 'Los!',
    'Remember me?': 'Erinnerst du dich an mich?',
    "**This is where the minority attack left off.** The pawn on c6 can never be defended by another pawn again. **That's a backward pawn.** Now put it to work.":
      '**Hier hat der Minoritätsangriff aufgehört.** Der Bauer auf c6 kann nie wieder von einem anderen Bauern gedeckt werden. **Das ist ein rückständiger Bauer.** Jetzt nutz ihn aus.',
    'BACKWARD PAWN': 'RÜCKSTÄNDIGER BAUER',
    'Aim at it': 'Ziel auf ihn',
    '**Point your pieces at the weakness.** Find the move.':
      '**Richte deine Figuren auf die Schwäche.** Finde den Zug.',
    '**Which file has the weak pawn on it?** Put a rook there.':
      '**Auf welcher Linie steht der schwache Bauer?** Stell einen Turm dorthin.',
    '**Look at the c-file.** Which piece belongs there, aimed at the weak pawn?':
      '**Schau auf die c-Linie.** Welche Figur gehört dorthin, gerichtet auf den schwachen Bauern?',
    '**Rc1.** The rook joins the c-file and c6 is under pressure. **Job one against a backward pawn: attack it directly.** Either rook works.':
      '**Rc1.** Der Turm kommt auf die c-Linie, und c6 steht unter Druck. **Erste Aufgabe gegen einen rückständigen Bauern: ihn direkt angreifen.** Jeder der beiden Türme geht.',
    'Find it': 'Finde ihn',
    "**Tap Black's backward pawn.** The one no other pawn can ever defend.":
      '**Tippe auf den rückständigen schwarzen Bauern.** Den, den kein anderer Bauer je decken kann.',
    'Not that one. **Which black pawn has no pawn beside it that could come back to defend it?**':
      'Nicht dieser. **Welcher schwarze Bauer hat keinen Bauern neben sich, der zurückkommen und ihn decken könnte?**',
    "It's **d6**.": 'Es ist **d6**.',
    "**d6.** There's no c-pawn, and the e-pawn already went past it to e5. **Backward pawn.**":
      '**d6.** Es gibt keinen c-Bauern, und der e-Bauer ist schon an ihm vorbei nach e5 gezogen. **Rückständiger Bauer.**',
    'Hit it': 'Triff ihn',
    "**Only pieces can guard d6 now.** Black's bishop on e7 does the job. **Find the move that hits d6.**":
      '**Jetzt können nur noch Figuren d6 decken.** Der schwarze Läufer auf e7 übernimmt das. **Finde den Zug, der d6 angreift.**',
    DEFENDER: 'VERTEIDIGER',
    '**Your dark-squared bishop on c1.** Which diagonal runs through d6 and e7?':
      '**Dein schwarzfeldriger Läufer auf c1.** Welche Diagonale läuft durch d6 und e7?',
    '**Think diagonals.** Which piece can line up on d6 and the bishop behind it?':
      '**Denk in Diagonalen.** Welche Figur kann sich mit d6 und dem Läufer dahinter in eine Linie stellen?',
    '**Ba3!** Now d6 is attacked, and **only the bishop on e7 holds it.** Trade that bishop off and the pawn falls.':
      '**Ba3!** Jetzt ist d6 angegriffen, und **nur der Läufer auf e7 hält ihn.** Tausch diesen Läufer ab, und der Bauer fällt.',
    'Create one': 'Schaff einen',
    '**Capture on c5, and leave Black with a backward pawn.**':
      '**Schlag auf c5 und hinterlass Schwarz einen rückständigen Bauern.**',
    BACKWARD: 'RÜCKSTÄNDIG',
    "dxc5? **That lets Black off the hook.** Black doesn't have to take back, and your d4 pawn is gone. **Take with the rook.**":
      'dxc5? **Damit lässt du Schwarz vom Haken.** Schwarz muss nicht zurückschlagen, und dein d4-Bauer ist weg. **Schlag mit dem Turm.**',
    '**Capture on c5 with the rook.**': '**Schlag mit dem Turm auf c5.**',
    '**Capture on c5.** Which piece should take?':
      '**Schlag auf c5.** Welche Figur soll schlagen?',
    "**Rxc5!** A pawn up. Black answers Qc7, since Qxc5 dxc5 would cost the queen. **And c6 is backward:** no b-pawn, and the d5 pawn can't come back to defend it.":
      '**Rxc5!** Ein Bauer mehr. Schwarz antwortet Qc7, denn Qxc5 dxc5 würde die Dame kosten. **Und c6 ist rückständig:** kein b-Bauer, und der d5-Bauer kann nicht zurück, um ihn zu decken.',
    "**Now you're Black.** Tap your own pawn that's about to become a problem.":
      '**Jetzt hast du Schwarz.** Tippe auf deinen eigenen Bauern, der gleich zum Problem wird.',
    '**Look at your own pawns.** Which one has no pawn beside it that could ever defend it?':
      '**Schau auf deine eigenen Bauern.** Welcher hat keinen Bauern neben sich, der ihn je decken könnte?',
    'YOUR BACKWARD PAWN': 'DEIN RÜCKSTÄNDIGER BAUER',
    "**d6.** No c-pawn, your knight is on c6, and e5 already went past it. **Unless you act now, it's weak for good.**":
      '**d6.** Kein c-Bauer, dein Springer steht auf c6, und e5 ist schon an ihm vorbei. **Wenn du jetzt nicht handelst, ist er für immer schwach.**',
    'Fix it': 'Repariere es',
    "**You move first.** A backward pawn you still control doesn't have to stay backward. **Get rid of the weakness.**":
      '**Du ziehst zuerst.** Ein rückständiger Bauer, den du noch kontrollierst, muss nicht rückständig bleiben. **Werd die Schwäche los.**',
    '**The pawn on d6 can still move.** Can it just go forward?':
      '**Der Bauer auf d6 kann noch ziehen.** Kann er einfach vorrücken?',
    '**The pawn itself can still move.** Push it.':
      '**Der Bauer selbst kann noch ziehen.** Schieb ihn vor.',
    "**d5!** It isn't backward anymore. **It traded its weakness for activity**, while it still had the chance. One more move and White could have clamped down on d6.":
      '**d5!** Er ist nicht mehr rückständig. **Er hat seine Schwäche gegen Aktivität getauscht**, solange er noch die Chance hatte. Ein Zug mehr, und Weiß hätte d6 festlegen können.',
    Capture: 'Schlag',
    "**Black's knight sits deep in your position on d4.** Take it.":
      '**Der schwarze Springer steht tief in deiner Stellung auf d4.** Schlag ihn.',
    '**A pawn can take on d4.**': '**Ein Bauer kann auf d4 schlagen.**',
    '**Something of Black’s sits on d4. What can take it?**':
      '**Auf d4 steht etwas von Schwarz. Was kann es schlagen?**',
    "h6. A waiting move. **It doesn't change what just happened on the queenside.**":
      'h6. Ein Wartezug. **Das ändert nichts an dem, was gerade am Damenflügel passiert ist.**',
    '**cxd4.** And the c-file just opened for your rook.':
      '**cxd4.** Und die c-Linie hat sich gerade für deinen Turm geöffnet.',
    "**Which of Black's pawns is backward now?** Tap it.":
      '**Welcher schwarze Bauer ist jetzt rückständig?** Tippe auf ihn.',
    '**Check the b-file and the d-file.** Which black pawn has both neighbors ahead of it?':
      '**Prüf die b-Linie und die d-Linie.** Welcher schwarze Bauer hat beide Nachbarn vor sich?',
    "It's **c7**.": 'Es ist **c7**.',
    '**c7.** The b-pawn is already on b5 and the d-pawn on d5, both ahead of it. **No pawn can ever defend c7.**':
      '**c7.** Der b-Bauer steht schon auf b5 und der d-Bauer auf d5, beide vor ihm. **Kein Bauer kann je c7 decken.**',
    'Double up': 'Verdopple',
    '**You already have a rook on the open c-file.** Now double up.':
      '**Du hast schon einen Turm auf der offenen c-Linie.** Jetzt verdopple.',
    "That's the rook already on the file. **Bring the e3 rook over and double up.**":
      'Das ist der Turm, der schon auf der Linie steht. **Hol den e3-Turm dazu und verdopple.**',
    '**Your e3 rook can reach the c-file too.**':
      '**Dein e3-Turm kann die c-Linie auch erreichen.**',
    '**A second rook on the c-file.** Which rook gets there, and where?':
      '**Ein zweiter Turm auf der c-Linie.** Welcher Turm kommt hin, und wohin?',
    '**Rec3!** Two rooks on the open file, both aimed at c7. **Job two: pile on until it falls.**':
      '**Rec3!** Zwei Türme auf der offenen Linie, beide auf c7 gerichtet. **Zweite Aufgabe: Druck aufbauen, bis er fällt.**',
  },
  'l3-d26-interference': {
    Interference: 'Die Verstellung',
    'Lesson complete.': 'Lektion geschafft.',
    'A defender only works while its line is open. **Drop anything onto that line, even a piece you expect to lose, and the defense is gone.** Sometimes it wins material. Sometimes the game.':
      'Ein Verteidiger funktioniert nur, solange seine Linie offen ist. **Stell irgendetwas auf diese Linie, sogar eine Figur, die du verlieren wirst, und die Verteidigung ist weg.** Manchmal gewinnt das Material. Manchmal die Partie.',
    'Block the line': 'Verstell die Linie',
    'A defender only works while **its line stays open**.':
      'Ein Verteidiger funktioniert nur, solange **seine Linie offen bleibt**.',
    'A defender only works while **its line stays open**. A file, a rank, a diagonal.':
      'Ein Verteidiger funktioniert nur, solange **seine Linie offen bleibt**. Eine Linie, eine Reihe, eine Diagonale.',
    "**Drop any piece onto that line**, even one you'll lose, and the defense is gone.":
      '**Stell irgendeine Figur auf diese Linie**, sogar eine, die du verlieren wirst, und die Verteidigung ist weg.',
    'Go!': 'Los!',
    'Jakovenko vs Nepomniachtchi, 2011': 'Jakovenko vs Nepomniachtchi, 2011',
    "**White's queen eyes g8.** It only needs support there to mate. And look at Black's bishop on e7: **only the queen on e5 defends it, along the e-file.**":
      '**Die weiße Dame hat g8 im Blick.** Sie braucht dort nur Unterstützung, um mattzusetzen. Und schau auf den schwarzen Läufer auf e7: **Nur die Dame auf e5 verteidigt ihn, über die e-Linie.**',
    'MATE SQUARE': 'MATTFELD',
    PRIZE: 'BEUTE',
    'Be6!!': 'Be6!!',
    '**Be6!!** Two jobs at once. **It supports Qg8#**, and it lands on the e-file, **cutting the queen off from the bishop on e7.**':
      '**Be6!!** Zwei Aufgaben auf einmal. **Er unterstützt Qg8#**, und er landet auf der e-Linie und **schneidet die Dame vom Läufer auf e7 ab.**',
    'BLOCKS THE E-FILE': 'VERSTELLT DIE E-LINIE',
    'If the bishop runs': 'Wenn der Läufer flieht',
    'Move the e7 bishop to any square, **and Qg8# lands anyway.** Black needs something that stops the mate itself.':
      'Zieh den e7-Läufer auf ein beliebiges Feld, **und Qg8# kommt trotzdem.** Schwarz braucht etwas, das das Matt selbst verhindert.',
    MATE: 'MATT',
    'Qxe6 Qxe6': 'Qxe6 Qxe6',
    "**Qxe6, Qxe6.** Taking the bishop doesn't help: White's queen was watching e6 too, and **the bishop on e7 still hangs.** Black's best try, Qg7, loses as well.":
      '**Qxe6, Qxe6.** Den Läufer zu schlagen hilft nicht: Die weiße Dame hatte auch e6 im Blick, und **der Läufer auf e7 hängt immer noch.** Der beste Versuch von Schwarz, Qg7, verliert ebenfalls.',
    'Fink vs Alekhine, 1932': 'Fink vs Alekhine, 1932',
    'Now you find it': 'Jetzt findest du ihn',
    'Real games. **Find the move that blocks the line.** Hints are there if you need them.':
      'Echte Partien. **Finde den Zug, der die Linie verstellt.** Tipps gibt es, wenn du sie brauchst.',
    "Let's go": 'Los geht’s',
    "**Black to move.** White's queen on a6 defends something far away. **Cut that line.**":
      '**Schwarz am Zug.** Die weiße Dame auf a6 verteidigt etwas weit weg. **Schneide diese Linie ab.**',
    '**The queen on a6 guards e2 along one diagonal.** Put a piece in the middle of it.':
      '**Die Dame auf a6 deckt e2 über eine Diagonale.** Stell eine Figur mitten hinein.',
    '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?':
      '**Schau auf die Diagonale a6-e2.** Was kannst du mitten darauf stellen?',
    'Qxb5. White takes the bishop.': 'Qxb5. Weiß schlägt den Läufer.',
    '**Take back on b5 with the rook.**':
      '**Schlag mit dem Turm auf b5 zurück.**',
    '**Recapture on b5.**': '**Schlag auf b5 zurück.**',
    'axb5. White takes back too.': 'axb5. Weiß schlägt auch zurück.',
    '**e2 has no defender now.**': '**e2 hat jetzt keinen Verteidiger mehr.**',
    '**Your queen sees e2.**': '**Deine Dame sieht e2.**',
    "**Bb5!!** Right onto the a6-e2 diagonal. **The queen can't see e2 anymore.**":
      '**Bb5!!** Genau auf die Diagonale a6-e2. **Die Dame sieht e2 nicht mehr.**',
    '**Rxb5.** One piece for another so far.':
      '**Rxb5.** Bisher eine Figur gegen eine andere.',
    "**Qxe2#.** And Qa5 instead of Qxb5 gets mated the same way. **White's only way out was giving up the queen**, so White resigned.":
      '**Qxe2#.** Und Qa5 statt Qxb5 wird genauso mattgesetzt. **Der einzige Ausweg für Weiß war, die Dame herzugeben**, also hat Weiß aufgegeben.',
    'Maroczy vs Vidmar, 1922': 'Maroczy vs Vidmar, 1922',
    '**White to move.** Three black pieces guard e7. **Find the move that blocks their defense of f7.**':
      '**Weiß am Zug.** Drei schwarze Figuren decken e7. **Finde den Zug, der ihre Verteidigung von f7 verstellt.**',
    '**Put a rook on e7 anyway.** Whatever takes it blocks the defense of f7.':
      '**Stell trotzdem einen Turm auf e7.** Was ihn schlägt, verstellt die Verteidigung von f7.',
    'TRIPLE DEFENDED': 'DREIFACH GEDECKT',
    '**Look at e7.** Three pieces guard it. What happens if one of them has to take there?':
      '**Schau auf e7.** Drei Figuren decken es. Was passiert, wenn eine von ihnen dort schlagen muss?',
    'Qxe7. **The queen takes, and now she blocks her own defense of f7.**':
      'Qxe7. **Die Dame schlägt und verstellt jetzt ihre eigene Verteidigung von f7.**',
    '**Queen check on the diagonal to the king.**':
      '**Damenschach auf der Diagonale zum König.**',
    '**Check the king with your queen.**':
      '**Gib dem König Schach mit deiner Dame.**',
    'Qf7, the only block.': 'Qf7, das einzige Dazwischenziehen.',
    '**Take on f7.**': '**Schlag auf f7.**',
    '**One more capture finishes it.**': '**Ein weiterer Schlag beendet es.**',
    '**Re7!!** Right into three defenders.':
      '**Re7!!** Mitten zwischen drei Verteidiger.',
    '**Qd5+.** Check, and the queen has to come back to block.':
      '**Qd5+.** Schach, und die Dame muss zurück, um dazwischenzuziehen.',
    "**Qxf7#.** Whatever takes on e7 blocks Black's own defense: **Bxe7 or Nxe7 allow Qf7# at once.** Only Ne5 avoided mate, and Rxd7 still won the queen.":
      '**Qxf7#.** Was auch auf e7 schlägt, verstellt die eigene schwarze Verteidigung: **Bxe7 oder Nxe7 erlauben sofort Qf7#.** Nur Ne5 vermied das Matt, und Rxd7 gewann trotzdem die Dame.',
    'The hardest one': 'Die schwierigste',
    "**White to move.** Black's queen on c5 looks safe: **the rook on c7 guards it down the c-file.** Fix that.":
      '**Weiß am Zug.** Die schwarze Dame auf c5 sieht sicher aus: **Der Turm auf c7 deckt sie über die c-Linie.** Ändere das.',
    '**A check that lands on the c-file.** Between the rook and the queen.':
      '**Ein Schach, das auf der c-Linie landet.** Zwischen Turm und Dame.',
    '**The queen is guarded only along the c-file.** What can land on c6, with check?':
      '**Die Dame ist nur über die c-Linie gedeckt.** Was kann auf c6 landen, mit Schach?',
    "bxc6. **Black's own pawn now blocks the rook's view of c5.**":
      'bxc6. **Der eigene schwarze Bauer verstellt jetzt dem Turm die Sicht auf c5.**',
    'BLOCKS THE C-FILE': 'VERSTELLT DIE C-LINIE',
    '**The queen on c5 has no defender now.**':
      '**Die Dame auf c5 hat jetzt keinen Verteidiger mehr.**',
    '**Take the queen.**': '**Schlag die Dame.**',
    '**Nc6+!** Check, and the knight sits right on the c-file.':
      '**Nc6+!** Schach, und der Springer steht genau auf der c-Linie.',
    "**Qxc5.** A knight for a queen. **Black's own recapture blocked its own defense.** A king move instead loses the queen the same way.":
      '**Qxc5.** Ein Springer gegen eine Dame. **Das eigene Zurückschlagen von Schwarz hat die eigene Verteidigung verstellt.** Ein Königszug stattdessen verliert die Dame genauso.',
    'Two more': 'Noch zwei',
    '**Two more positions.** Same idea: find the square that cuts the line.':
      '**Noch zwei Stellungen.** Dieselbe Idee: Finde das Feld, das die Linie abschneidet.',
    "**White to move.** Black's rook on a8 guards the queen on d8 along the back rank. **Cut that line.**":
      '**Weiß am Zug.** Der schwarze Turm auf a8 deckt die Dame auf d8 über die Grundreihe. **Schneide diese Linie ab.**',
    '**Drop a piece between a8 and d8.** Your bishop can get there.':
      '**Stell eine Figur zwischen a8 und d8.** Dein Läufer kommt dorthin.',
    '**Look at the back rank.** What guards the queen on d8, and how can you block it?':
      '**Schau auf die Grundreihe.** Was deckt die Dame auf d8, und wie kannst du das verstellen?',
    'Rxb8. The rook takes the bishop.': 'Rxb8. Der Turm schlägt den Läufer.',
    '**Take back on b8 with the queen.**':
      '**Schlag mit der Dame auf b8 zurück.**',
    '**Recapture on b8.**': '**Schlag auf b8 zurück.**',
    '**Bb8!** Right between the rook and the queen.':
      '**Bb8!** Genau zwischen Turm und Dame.',
    '**Qxb8.** A bishop for a rook, and **your queen now hits d8.** Black loses more material.':
      '**Qxb8.** Ein Läufer gegen einen Turm, und **deine Dame greift jetzt d8 an.** Schwarz verliert weiteres Material.',
    'The last one': 'Die letzte',
    "**Black to move.** White's queen on h5 guards the rook on d1 along one diagonal. **Cut it, with check.**":
      '**Schwarz am Zug.** Die weiße Dame auf h5 deckt den Turm auf d1 über eine Diagonale. **Schneide sie ab, mit Schach.**',
    '**A knight check that lands on the h5-d1 diagonal.**':
      '**Ein Springerschach, das auf der Diagonale h5-d1 landet.**',
    '**Look at the h5-d1 diagonal.** What can you drop on it, with check?':
      '**Schau auf die Diagonale h5-d1.** Was kannst du darauf stellen, mit Schach?',
    'Qxf3. White takes with the queen. **gxf3 runs into Qxd1+.**':
      'Qxf3. Weiß schlägt mit der Dame. **gxf3 läuft in Qxd1+.**',
    '**Your rook sees f3.**': '**Dein Turm sieht f3.**',
    '**Nf3+!** Check, and the knight sits right on the diagonal.':
      '**Nf3+!** Schach, und der Springer steht genau auf der Diagonale.',
    '**Rxf3.** A knight for a queen. And if White had taken with the pawn, **Qxd1+ and the d-pawn queens.**':
      '**Rxf3.** Ein Springer gegen eine Dame. Und hätte Weiß mit dem Bauern geschlagen, **Qxd1+, und der d-Bauer wird zur Dame.**',
  },
  'l3-d27-greco-mate': {
    "Greco's Mate": 'Grecos Matt',
    'Lesson complete.': 'Lektion geschafft.',
    "Greco's mate: **a king behind its own pawns is only as safe as the squares they leave open.** Own the diagonal, open the file, and the king's own pawns do the rest.":
      'Grecos Matt: **Ein König hinter seinen eigenen Bauern ist nur so sicher wie die Felder, die sie offen lassen.** Besetz die Diagonale, öffne die Linie, und die eigenen Bauern des Königs erledigen den Rest.',
    'The pawn shelter trap': 'Die Falle der Bauernburg',
    'Castled kings feel safe behind their pawns. **Until the pawns become the trap.**':
      'Rochierte Könige fühlen sich hinter ihren Bauern sicher. **Bis die Bauern zur Falle werden.**',
    'The bishop already owns the diagonal to g8. **The rook swings to the open h-file: Rh3+.**':
      'Der Läufer beherrscht schon die Diagonale nach g8. **Der Turm schwenkt auf die offene h-Linie: Rh3+.**',
    "**Qh4** is the only block. **Rxh4#.** The king's own g7 pawn leaves it nowhere to go.":
      '**Qh4** ist das einzige Dazwischenziehen. **Rxh4#.** Der eigene g7-Bauer des Königs lässt ihm keinen Ausweg.',
    Start: 'Start',
    MATE: 'MATT',
    'The pattern': 'Das Muster',
    "**The bishop covers g8. The h-file is open.** One move ends it: **Rxh5#.** g8 is covered, g7 is the king's own pawn, and the rook covers h7.":
      '**Der Läufer deckt g8. Die h-Linie ist offen.** Ein Zug beendet es: **Rxh5#.** g8 ist gedeckt, g7 ist ein eigener Bauer des Königs, und der Turm deckt h7.',
    COVERED: 'GEDECKT',
    'OWN PAWN': 'EIGENER BAUER',
    'Mate in 2': 'Matt in 2',
    'Now you find it': 'Jetzt findest du ihn',
    '**Each one ends only when the mate lands.** Hints are there if you need them.':
      '**Jede endet erst, wenn das Matt sitzt.** Tipps gibt es, wenn du sie brauchst.',
    "Let's go": 'Los geht’s',
    "**White to move. Mate in 2.** The king's own pawns are the trap. **Drag the king out first.**":
      '**Weiß am Zug. Matt in 2.** Die eigenen Bauern des Königs sind die Falle. **Zerr den König zuerst heraus.**',
    '**A queen check right next to the king.** The king has to take.':
      '**Ein Damenschach direkt neben dem König.** Der König muss schlagen.',
    'Not forcing. **Find a queen check next to the king.**':
      'Nicht zwingend. **Finde ein Damenschach neben dem König.**',
    'Kxh7, the only legal move.': 'Kxh7, der einzige legale Zug.',
    '**Move the bishop off h5 and the rook on h1 gives check.** Where does the bishop go?':
      '**Zieh den Läufer von h5 weg, und der Turm auf h1 gibt Schach.** Wohin geht der Läufer?',
    '**Move the bishop. Open the h-file for the rook.**':
      '**Zieh den Läufer. Öffne die h-Linie für den Turm.**',
    '**Qh7+!** A queen sacrifice. **The king has to take.**':
      '**Qh7+!** Ein Damenopfer. **Der König muss schlagen.**',
    '**Bxf7#.** The bishop steps off the h-file, **the rook on h1 gives check**, and the bishop on f7 covers g6 and g8.':
      '**Bxf7#.** Der Läufer verlässt die h-Linie, **der Turm auf h1 gibt Schach**, und der Läufer auf f7 deckt g6 und g8.',
    'Mate in 3': 'Matt in 3',
    '**Black to move.** Your queen does more given away than kept. **Take on g3.**':
      '**Schwarz am Zug.** Deine Dame leistet mehr, wenn du sie hergibst, als wenn du sie behältst. **Schlag auf g3.**',
    "**Take the rook on g3.** It's defended. Take it anyway.":
      '**Schlag den Turm auf g3.** Er ist gedeckt. Schlag ihn trotzdem.',
    '**Look at what your queen can take on the g-file.**':
      '**Schau, was deine Dame auf der g-Linie schlagen kann.**',
    'fxg3. White takes the queen.': 'fxg3. Weiß schlägt die Dame.',
    '**Your bishop on h6 has a check.**':
      '**Dein Läufer auf h6 hat ein Schach.**',
    '**Check the king with your bishop.**':
      '**Gib dem König Schach mit deinem Läufer.**',
    '**The king has two squares.** Both lose.':
      '**Der König hat zwei Felder.** Beide verlieren.',
    '**The rook on d6 swings to the h-file.**':
      '**Der Turm auf d6 schwenkt auf die h-Linie.**',
    '**Bring the d6 rook to the h-file.**':
      '**Bring den d6-Turm auf die h-Linie.**',
    '**Qxg3!** The queen for a rook. **There is more coming.**':
      '**Qxg3!** Die Dame für einen Turm. **Da kommt noch mehr.**',
    '**Be3+!** Check, and the bishop covers g1.':
      '**Be3+!** Schach, und der Läufer deckt g1.',
    "**Rh6#.** The rook comes down the h-file, your bishop covers the escape square, **and White's own g-pawns block the rest.**":
      '**Rh6#.** Der Turm kommt die h-Linie herunter, dein Läufer deckt das Fluchtfeld, **und die eigenen weißen g-Bauern blockieren den Rest.**',
    'The quiet move': 'Der leise Zug',
    '**Black to move.** Not a one-shot mate. **A knight check, then a quiet move that makes the mate unstoppable.**':
      '**Schwarz am Zug.** Kein Matt in einem Zug. **Ein Springerschach, dann ein leiser Zug, der das Matt unaufhaltsam macht.**',
    '**A knight check first.** White has only one answer.':
      '**Zuerst ein Springerschach.** Weiß hat nur eine Antwort.',
    KING: 'KÖNIG',
    '**Look for a knight check first.**': '**Such zuerst ein Springerschach.**',
    'axb3, the only legal move.': 'axb3, der einzige legale Zug.',
    '**No check, no capture.** A quiet pawn move that clears the 6th rank for your rook.':
      '**Kein Schach, kein Schlagzug.** Ein leiser Bauernzug, der die 6. Reihe für deinen Turm freimacht.',
    "**This one isn't a check.** Clear the 6th rank for your rook.":
      '**Dieser ist kein Schach.** Mach die 6. Reihe für deinen Turm frei.',
    '**White can play anything.** Ra6 is coming no matter what.':
      '**Weiß kann spielen, was es will.** Ra6 kommt so oder so.',
    '**The rook all the way across the 6th rank.**':
      '**Der Turm quer über die ganze 6. Reihe.**',
    '**Bring the rook to the a-file.**': '**Bring den Turm auf die a-Linie.**',
    '**Nb3+!** Check, and the a-pawn has to take.':
      '**Nb3+!** Schach, und der a-Bauer muss schlagen.',
    '**b5!** Quiet. **No check, no capture**, and nothing White does stops Ra6.':
      '**b5!** Leise. **Kein Schach, kein Schlagzug**, und nichts, was Weiß tut, verhindert Ra6.',
    "**Ra6#.** The same shape on the other side: **White's own pawn on b2 boxes the king in**, and your bishop on f5 covers b1.":
      '**Ra6#.** Dieselbe Form auf der anderen Seite: **Der eigene weiße Bauer auf b2 sperrt den König ein**, und dein Läufer auf f5 deckt b1.',
    'Mate in 4': 'Matt in 4',
    '**White to move. Mate in 4.** The pieces are almost there. **The queen has to go first.**':
      '**Weiß am Zug. Matt in 4.** Die Figuren sind fast da. **Die Dame muss zuerst gehen.**',
    "**A queen sacrifice with check, on the king's back rank.**":
      '**Ein Damenopfer mit Schach, auf der Grundreihe des Königs.**',
    '**Look for a queen sacrifice with check.**':
      '**Such ein Damenopfer mit Schach.**',
    'Kxg8, the only legal move.': 'Kxg8, der einzige legale Zug.',
    '**Your bishop checks on the diagonal the queen just opened.**':
      '**Dein Läufer gibt Schach auf der Diagonale, die die Dame gerade geöffnet hat.**',
    '**Bishop check on the long diagonal.**':
      '**Läuferschach auf der langen Diagonale.**',
    '**Swing the rook to the open h-file.**':
      '**Schwenk den Turm auf die offene h-Linie.**',
    '**Rook to the h-file, with check.**':
      '**Turm auf die h-Linie, mit Schach.**',
    'Qh4, the only block.': 'Qh4, das einzige Dazwischenziehen.',
    '**Take the blocker.**': '**Schlag die Figur, die dazwischensteht.**',
    '**One more capture on h4.**': '**Noch ein Schlag auf h4.**',
    '**Qg8+!!** The whole queen. **The king has to take.**':
      '**Qg8+!!** Die ganze Dame. **Der König muss schlagen.**',
    '**Bd5+!** Now the bishop owns the diagonal to g8.':
      '**Bd5+!** Jetzt beherrscht der Läufer die Diagonale nach g8.',
    '**Rh3+!** Down the h-file.': '**Rh3+!** Die h-Linie hinunter.',
    '**Rxh4#.** The bishop on d5 still covers g8. **The same mate as the intro**, two moves later.':
      '**Rxh4#.** Der Läufer auf d5 deckt immer noch g8. **Dasselbe Matt wie in der Einführung**, zwei Züge später.',
  },
  'l3-d28-isolated-queen-pawn': {
    'Isolated Queen Pawn': 'Der isolierte Damenbauer',
    'Lesson complete.': 'Lektion geschafft.',
    "The isolated pawn does two different jobs. **Fuel for an attack while the board is full, a target once it's empty.** Know which game you're in, and play it that way.":
      'Der isolierte Bauer hat zwei verschiedene Aufgaben. **Treibstoff für einen Angriff, solange das Brett voll ist, ein Ziel, sobald es leer ist.** Wisse, in welcher Partie du bist, und spiel sie entsprechend.',
    'Weapon or weakness': 'Waffe oder Schwäche',
    'An isolated pawn has **no pawn beside it.**':
      'Ein isolierter Bauer hat **keinen Bauern neben sich.**',
    'An isolated pawn has **no pawn beside it.** No pawn can ever come to defend it.':
      'Ein isolierter Bauer hat **keinen Bauern neben sich.** Kein Bauer kann je kommen, um ihn zu decken.',
    'Weapon or weakness? **It depends on what else is still on the board.**':
      'Waffe oder Schwäche? **Das hängt davon ab, was sonst noch auf dem Brett steht.**',
    'Go!': 'Los!',
    'Spot it': 'Finde ihn',
    "**Look at White's pawns.** Nothing on the c-file, nothing on the e-file. **d4 stands alone**, and no pawn can ever come to defend it. **That's an isolated pawn.**":
      '**Schau auf die weißen Bauern.** Nichts auf der c-Linie, nichts auf der e-Linie. **d4 steht allein**, und kein Bauer kann je kommen, um ihn zu decken. **Das ist ein isolierter Bauer.**',
    'ISOLATED PAWN': 'ISOLIERTER BAUER',
    'Two faces': 'Zwei Gesichter',
    "**Remember this: it cuts both ways.** Sometimes it's an advantage, sometimes a weakness. **The rest of this lesson is telling the two apart.**":
      '**Merk dir das: Es schneidet in beide Richtungen.** Manchmal ist es ein Vorteil, manchmal eine Schwäche. **Im Rest dieser Lektion geht es darum, beides zu unterscheiden.**',
    'The advantage case': 'Der Fall Vorteil',
    '**The board is still full of pieces**, and the space behind d4 fuels a real attack. Black plays a6, a quiet move. **Find the winning strike.**':
      '**Das Brett ist noch voller Figuren**, und der Raum hinter d4 befeuert einen echten Angriff. Schwarz spielt a6, einen ruhigen Zug. **Finde den Gewinnschlag.**',
    '**One black piece guards h7 alone.** Remove it.':
      '**Eine einzige schwarze Figur deckt h7.** Schalte sie aus.',
    DEFENDER: 'VERTEIDIGER',
    "**What's guarding h7?** Remove it.": '**Was deckt h7?** Schalte es aus.',
    'gxf6. Taking back opens the king even more.':
      'gxf6. Das Zurückschlagen öffnet den König noch mehr.',
    '**Your queen has a clear diagonal to h7.**':
      '**Deine Dame hat eine freie Diagonale bis h7.**',
    '**h7 just lost its guard.**': '**h7 hat gerade seinen Wächter verloren.**',
    '**Bxf6!** The knight was the only guard on h7.':
      '**Bxf6!** Der Springer war der einzige Wächter von h7.',
    "**Qxh7#.** Lots of pieces and a target: **the isolated pawn gave you the space to set this up.** Black's best try was g6, and it still loses.":
      '**Qxh7#.** Viele Figuren und ein Ziel: **Der isolierte Bauer hat dir den Raum gegeben, das aufzubauen.** Der beste Versuch von Schwarz war g6, und auch das verliert.',
    'Quick check': 'Kurzer Check',
    '**With this many pieces on the board**, what should the side with the isolated pawn do?':
      '**Mit so vielen Figuren auf dem Brett**: Was sollte die Seite mit dem isolierten Bauern tun?',
    'Keep the pieces on and attack': 'Die Figuren behalten und angreifen',
    'Trade pieces as fast as possible':
      'So schnell wie möglich Figuren tauschen',
    "**Don't trade, attack.** More pieces, more ways to use the space the pawn gives you.":
      '**Nicht tauschen, angreifen.** Mehr Figuren, mehr Möglichkeiten, den Raum zu nutzen, den dir der Bauer gibt.',
    '**Other way around.** With this many pieces on, trading just hands the advantage away. **Keep them and come forward.**':
      '**Genau andersherum.** Mit so vielen Figuren auf dem Brett verschenkt Tauschen nur den Vorteil. **Behalt sie und geh nach vorn.**',
    'The weakness case': 'Der Fall Schwäche',
    '**Now the other face.** Most pieces are gone. **No attack left**, and d4 is just a target the opponent can lean on, with no counterplay to worry about.':
      '**Jetzt das andere Gesicht.** Die meisten Figuren sind weg. **Kein Angriff mehr übrig**, und d4 ist nur ein Ziel, auf das der Gegner drücken kann, ohne sich um Gegenspiel sorgen zu müssen.',
    "ALL THAT'S LEFT": 'MEHR IST NICHT ÜBRIG',
    TARGET: 'ZIEL',
    '**Nd5.** The knight parks right in front of the isolated pawn, **on a square no white pawn can ever attack.** From here Black leans on d4 and waits.':
      '**Nd5.** Der Springer parkt direkt vor dem isolierten Bauern, **auf einem Feld, das kein weißer Bauer je angreifen kann.** Von hier drückt Schwarz auf d4 und wartet.',
    BLOCKADE: 'BLOCKADE',
    '**So when does the isolated pawn become a real weakness?**':
      '**Wann wird der isolierte Bauer also zu einer echten Schwäche?**',
    'In a simple position, most pieces traded':
      'In einer einfachen Stellung, in der die meisten Figuren getauscht sind',
    'In a complex position, full of pieces':
      'In einer komplexen Stellung voller Figuren',
    "**Right: simple positions.** No attack to make up for the weakness. **Lots of pieces: keep them and attack. Pieces gone: it's a target.**":
      '**Richtig: in einfachen Stellungen.** Kein Angriff, der die Schwäche ausgleicht. **Viele Figuren: behalten und angreifen. Figuren weg: Er ist ein Ziel.**',
    "**The other way around.** Full of pieces, the isolated pawn's side is the dangerous one. **Simplified, it's just a target.**":
      '**Genau andersherum.** Mit vollem Brett ist die Seite mit dem isolierten Bauern die gefährliche. **Vereinfacht ist er nur ein Ziel.**',
    'Your turn': 'Du bist dran',
    'One more test': 'Noch ein Test',
    "**You've seen this attacking idea once already.** Now find it yourself.":
      '**Diese Angriffsidee hast du schon einmal gesehen.** Jetzt finde sie selbst.',
    "Let's go": 'Los geht’s',
    '**White to move.** Find the move that sets up the attack on h7.':
      '**Weiß am Zug.** Finde den Zug, der den Angriff auf h7 vorbereitet.',
    '**Pin the knight on f6.** It is the only guard of h7.':
      '**Fessle den Springer auf f6.** Er ist der einzige Wächter von h7.',
    '**Not that one.** Which bishop move puts pressure on the f6 knight, the guard of h7?':
      '**Nicht dieser.** Welcher Läuferzug setzt den f6-Springer unter Druck, den Wächter von h7?',
    'h6. Black asks the bishop what it wants.':
      'h6. Schwarz fragt den Läufer, was er will.',
    '**Remove the defender of h7.**': '**Schalte den Verteidiger von h7 aus.**',
    '**Take the piece that guards h7.**': '**Schlag die Figur, die h7 deckt.**',
    'Bxf6. Black takes back.': 'Bxf6. Schwarz schlägt zurück.',
    '**h7 has no guard left.**': '**h7 hat keinen Wächter mehr.**',
    '**Bg5!** Same idea as before: pin the knight and aim at h7.':
      '**Bg5!** Dieselbe Idee wie vorhin: Fessle den Springer und ziel auf h7.',
    '**Bxf6!** The guard of h7 is gone.':
      '**Bxf6!** Der Wächter von h7 ist weg.',
    '**Qh7#. Well found.** Same pattern as the lesson: **remove the guard of h7, then mate.**':
      '**Qh7#. Gut gefunden.** Dasselbe Muster wie in der Lektion: **Schalte den Wächter von h7 aus, dann setz matt.**',
  },
  'l3-d29-two-bishops-mate': {
    'Two Bishops Mate': 'Matt mit zwei Läufern',
    'Lesson complete.': 'Lektion geschafft.',
    'Two bishops mate every time, **but only with your king doing real work**, and only in a corner, never just the edge. **Build the fence, bring the king up, finish it there.**':
      'Zwei Läufer setzen jedes Mal matt, **aber nur, wenn dein König echte Arbeit leistet**, und nur in einer Ecke, nie einfach am Rand. **Bau den Zaun, bring den König heran, schließ dort ab.**',
    'Into the corner': 'In die Ecke',
    'Two bishops vs. a lone king': 'Zwei Läufer gegen einen einzelnen König',
    "Two bishops always mate a lone king. **They can't do it alone.** Watch for three pictures:":
      'Zwei Läufer setzen einen einzelnen König immer matt. **Allein schaffen sie es nicht.** Achte auf drei Bilder:',
    '**Your king joins the fight.**': '**Dein König mischt mit.**',
    "**The bishops build a fence** the king can't cross.":
      '**Die Läufer bauen einen Zaun**, den der König nicht überqueren kann.',
    '**Only a corner finishes it.** Not just any edge.':
      '**Nur eine Ecke bringt es zu Ende.** Nicht irgendein Rand.',
    'Start!': 'Los!',
    'Play each move as it shows up. **Drag it, or tap it below.**':
      'Spiel jeden Zug, sobald er erscheint. **Zieh ihn oder tippe unten darauf.**',
    "We're learning this exact mate right now. **Follow along**, and once you've got the pattern, add your own flair.":
      'Wir lernen genau dieses Matt jetzt. **Geh mit**, und sobald du das Muster hast, bring deinen eigenen Stil hinein.',
    'Two bishops': 'Zwei Läufer',
    '**Bf2.** A small repositioning move. This bishop is getting ready to join the fence.':
      '**Bf2.** Ein kleiner Umgruppierungszug. Dieser Läufer macht sich bereit, Teil des Zauns zu werden.',
    'Kd7. The lone king has one job: **stay central and free as long as it can.**':
      'Kd7. Der einzelne König hat eine Aufgabe: **so lange wie möglich zentral und frei bleiben.**',
    '**Bring your king forward.**': '**Bring deinen König nach vorn.**',
    'The king joins the fight': 'Der König mischt mit',
    'Two bishops alone **can never** force mate. **Your own king has to walk forward** and do real work: cover squares, cut off escapes, stand next to the enemy king at the finish.':
      'Zwei Läufer allein können das Matt **nie** erzwingen. **Dein eigener König muss nach vorn gehen** und echte Arbeit leisten: Felder decken, Fluchtwege abschneiden, am Ende neben dem gegnerischen König stehen.',
    'Got it!': 'Verstanden!',
    '**Kd5.** The king comes forward. **From here on it works as hard as the bishops.**':
      '**Kd5.** Der König kommt nach vorn. **Ab jetzt arbeitet er genauso hart wie die Läufer.**',
    '**Kd6.** Keep marching.': '**Kd6.** Weiter marschieren.',
    'Kd8. Still looking for room.': 'Kd8. Er sucht noch Platz.',
    "Ke8. **It's running out of central squares.**":
      'Ke8. **Ihm gehen die zentralen Felder aus.**',
    '**Build the fence**, then walk the king up behind it.':
      '**Bau den Zaun**, dann führ den König dahinter heran.',
    'The bishop fence': 'Der Läuferzaun',
    "One bishop on light squares, one on dark, side by side: **together they build a wall the king can't step through.** Push that wall forward one step at a time and the king's space keeps shrinking.":
      'Ein Läufer auf hellen Feldern, einer auf dunklen, Seite an Seite: **Zusammen bauen sie eine Mauer, durch die der König nicht kommt.** Schieb diese Mauer Schritt für Schritt vor, und der Raum des Königs wird immer kleiner.',
    FENCE: 'ZAUN',
    '**Bh4.** Both bishops now cut off the kingside. **That is where this king gets trapped.**':
      '**Bh4.** Beide Läufer schneiden jetzt den Königsflügel ab. **Dort wird dieser König gefangen.**',
    '**Ke5.** The king closes the distance.':
      '**Ke5.** Der König verkürzt den Abstand.',
    '**Kf6.** Right behind the fence.': '**Kf6.** Direkt hinter dem Zaun.',
    '**Kg6.** Close enough to help finish it.':
      '**Kg6.** Nah genug, um beim Abschluss zu helfen.',
    'Kf7. Trying for the center. **The fence already closes it off.**':
      'Kf7. Er versucht es Richtung Zentrum. **Der Zaun hat es schon abgeriegelt.**',
    'Kg8. Pushed toward the corner.': 'Kg8. In Richtung Ecke gedrängt.',
    'Kf8. Shuffling along the back rank.':
      'Kf8. Er pendelt auf der Grundreihe.',
    'Kg8. **Stuck on the back rank, one corner away.**':
      'Kg8. **Auf der Grundreihe gefangen, eine Ecke entfernt.**',
    '**Steer the king into h8**, then finish it.':
      '**Lenk den König nach h8**, dann schließ ab.',
    'Only a corner finishes it': 'Nur eine Ecke bringt es zu Ende',
    'With a rook you can mate on any edge square. **With two bishops, only in a corner.** It takes a light and a dark diagonal covering the escape squares at once, and **only a corner gives that geometry.**':
      'Mit einem Turm kannst du auf jedem Randfeld mattsetzen. **Mit zwei Läufern nur in einer Ecke.** Es braucht eine helle und eine dunkle Diagonale, die die Fluchtfelder gleichzeitig decken, und **nur eine Ecke bietet diese Geometrie.**',
    CORNER: 'ECKE',
    '**Be7.** f8 is cut off. **Only the h8 corner is left.**':
      '**Be7.** f8 ist abgeschnitten. **Nur die Ecke h8 bleibt.**',
    '**Bg4.** The second bishop heads for the mating diagonal.':
      '**Bg4.** Der zweite Läufer steuert die Mattdiagonale an.',
    '**Be6+!** Check, and one square left.':
      '**Be6+!** Schach, und ein Feld bleibt.',
    'Kh8. **Exactly where this has been heading.**':
      'Kh8. **Genau dahin lief das alles.**',
    'Kg8, the only legal square.': 'Kg8, das einzige legale Feld.',
    'Kh8. Forced. **The net is set.**':
      'Kh8. Erzwungen. **Das Netz ist gespannt.**',
    '**Bf6#.** Your king covers g7 and h7, the f6 bishop gives check, **the e6 bishop covers g8.** King in, fence built, corner reached.':
      '**Bf6#.** Dein König deckt g7 und h7, der f6-Läufer gibt Schach, **der e6-Läufer deckt g8.** König drin, Zaun gebaut, Ecke erreicht.',
  },
  'l3-d30-graduation-test-1': {
    'Graduation 3.0: Test 1': 'Abschlussprüfung 3.0: Test 1',
    'Graduation 3.0 · Test 1': 'Abschlussprüfung 3.0 · Test 1',
    'Graduation Test 1 of 2': 'Abschlussprüfung: Test 1 von 2',
    'Everything from Course 3 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.':
      'Alles aus Kurs 3 bis hierher, in einem Test. **Fünfzehn Fragen**, gemischt aus Spiel am Brett und Quiz. Schaff **60 %**, um zum Abschlusstest zu kommen.',
    'Start test': 'Test starten',
    'Removing the defender': 'Den Verteidiger ausschalten',
    "**Black to move.** White's king is the only defender of the rook on e1. **Win material.**":
      '**Schwarz am Zug.** Der weiße König ist der einzige Verteidiger des Turms auf e1. **Gewinne Material.**',
    'Not the strongest shot. **Look at what defends the e1 rook**, then at what you can throw at it.':
      'Nicht der stärkste Schlag. **Schau, was den e1-Turm verteidigt**, dann, was du darauf werfen kannst.',
    '**Rxe1.** Bxg2+ dragged the king away from e1. **The rook was left with no defender.**':
      '**Rxe1.** Bxg2+ hat den König von e1 weggezogen. **Der Turm stand ohne Verteidiger da.**',
    "Boden's mate": 'Bodens Matt',
    "**Black to move.** Two bishops already aim at the squares around White's king. **Mate in 1.**":
      '**Schwarz am Zug.** Zwei Läufer zielen schon auf die Felder um den weißen König. **Matt in 1.**',
    'Not mate. **Count every square around the king.** One bishop already covers b1.':
      'Kein Matt. **Zähl jedes Feld um den König.** Ein Läufer deckt schon b1.',
    "**Ba3#.** The d3 bishop covers b1, Ba3 checks from the other side. **That's Boden's mate.**":
      '**Ba3#.** Der d3-Läufer deckt b1, Ba3 gibt von der anderen Seite Schach. **Das ist Bodens Matt.**',
    'The Lucena bridge': 'Die Lucena-Brücke',
    "**White to move. You're in check.** Escape it and win.":
      '**Weiß am Zug. Du stehst im Schach.** Entkomme und gewinne.',
    'That gets you out of check. **Look at what happens to the pawn** once the king steps away.':
      'Damit kommst du aus dem Schach. **Schau, was mit dem Bauern passiert**, sobald der König zur Seite geht.',
    '**Rb4!** Blocks the check and builds the bridge. **Nothing stops b8=Q now.**':
      '**Rb4!** Blockt das Schach und baut die Brücke. **Jetzt hält nichts mehr b8=Q auf.**',
    'Good vs bad bishop': 'Guter gegen schlechten Läufer',
    "Two bishops. **Which one is earning its keep:** White's on d3 or Black's on c8?":
      'Zwei Läufer. **Welcher verdient sich seinen Platz:** der weiße auf d3 oder der schwarze auf c8?',
    "White's bishop": 'Der weiße Läufer',
    "Black's bishop": 'Der schwarze Läufer',
    "Right. **White's bishop has an open road to h7.** Black's is boxed in on c8 behind its own pawns.":
      'Richtig. **Der weiße Läufer hat freie Bahn bis h7.** Der schwarze ist auf c8 hinter seinen eigenen Bauern eingesperrt.',
    "It's **White's bishop.** Its diagonal runs all the way to h7. **Black's barely has a square to go to.**":
      'Es ist der **weiße Läufer.** Seine Diagonale reicht bis h7. **Der schwarze hat kaum ein Feld, wohin er gehen kann.**',
    BISHOP: 'LÄUFER',
    'Trapped piece': 'Gefangene Figur',
    "**White to move.** Black's rook on h4 is boxed in by pawns. **Bring the king.**":
      '**Weiß am Zug.** Der schwarze Turm auf h4 ist von Bauern eingesperrt. **Hol den König.**',
    '**The rook can still hold on.** Your king has to close in.':
      '**Der Turm kann sich noch halten.** Dein König muss herankommen.',
    '**Kxh4.** The rook had no safe square anywhere. **It was lost the moment your king came.**':
      '**Kxh4.** Der Turm hatte nirgends ein sicheres Feld. **Er war verloren, sobald dein König kam.**',
    'The Philidor position': 'Die Philidor-Stellung',
    "**White to move.** Put your rook on the rank between Black's king and pawn.":
      '**Weiß am Zug.** Stell deinen Turm auf die Reihe zwischen dem schwarzen König und seinem Bauern.',
    "That doesn't block anything yet. **Which rank is between the king and the pawn?**":
      'Das blockiert noch nichts. **Welche Reihe liegt zwischen König und Bauer?**',
    "**Ra3!** The king can't cross that rank. **One move sets up the whole Philidor defense.**":
      '**Ra3!** Der König kann diese Reihe nicht überqueren. **Ein Zug baut die ganze Philidor-Verteidigung auf.**',
    Outposts: 'Vorposten',
    'A square is a real **outpost** for your knight when...':
      'Ein Feld ist ein echter **Vorposten** für deinen Springer, wenn...',
    'Enemy pawns can never attack it, and your own pawn guards it':
      'Gegnerische Bauern es nie angreifen können und einer deiner Bauern es deckt',
    "It's on the opponent's half of the board":
      'Es in der Bretthälfte des Gegners liegt',
    "It's defended by two of your pieces":
      'Es von zwei deiner Figuren gedeckt wird',
    'Right. **Both have to be true:** no enemy pawn can reach it, and one of yours guards it.':
      'Richtig. **Beides muss stimmen:** Kein gegnerischer Bauer kommt heran, und einer deiner Bauern deckt es.',
    'An outpost needs **both**: enemy pawns can never attack it, **and one of your own pawns guards it.** Being far up the board is not enough.':
      'Ein Vorposten braucht **beides**: Gegnerische Bauern können ihn nie angreifen, **und einer deiner eigenen Bauern deckt ihn.** Weit vorne auf dem Brett zu stehen reicht nicht.',
    OUTPOST: 'VORPOSTEN',
    'Hook mate': 'Hakenmatt',
    "**Black to move. Mate in 2.** White's king is boxed in by its own pawns. **Find the check that leaves it one square.**":
      '**Schwarz am Zug. Matt in 2.** Der weiße König ist von seinen eigenen Bauern eingesperrt. **Finde das Schach, das ihm nur ein Feld lässt.**',
    "Not quite. **Look for a knight check the king can't walk away from.**":
      'Nicht ganz. **Such ein Springerschach, dem der König nicht ausweichen kann.**',
    '**Rxg3#.** Nf5+ left the king one square, and **the rook took the last pawn guarding it.**':
      '**Rxg3#.** Nf5+ ließ dem König ein Feld, und **der Turm hat den letzten Bauern geschlagen, der ihn geschützt hat.**',
    'Pawn structures': 'Bauernstrukturen',
    'What **pawn structure** is this?': 'Welche **Bauernstruktur** ist das?',
    'Doubled pawns': 'Doppelbauern',
    'Tripled pawns': 'Tripelbauern',
    'Double-isolated pawns': 'Doppelt isolierte Bauern',
    'Hanging pawns': 'Hängende Bauern',
    'Right. **Tripled pawns.** Three pawns stuck on the d-file.':
      'Richtig. **Tripelbauern.** Drei Bauern stecken auf der d-Linie fest.',
    "It's **tripled pawns.** Count the pawns on the d-file: **three, not two.**":
      'Es sind **Tripelbauern.** Zähl die Bauern auf der d-Linie: **drei, nicht zwei.**',
    'Opening principles': 'Eröffnungsprinzipien',
    "White's queen moved **three times** before White developed. The queen was never lost. **What was the real problem?**":
      'Die weiße Dame hat **dreimal** gezogen, bevor Weiß sich entwickelt hat. Verloren ging die Dame nie. **Was war das eigentliche Problem?**',
    'Every queen move was a tempo that should have gone to development and king safety':
      'Jeder Damenzug war ein Tempo, das in Entwicklung und Königssicherheit hätte gehen sollen',
    "You can't move the queen more than once before move 10":
      'Vor dem 10. Zug darf man die Dame nicht mehr als einmal ziehen',
    'A queen that moves twice always gets trapped':
      'Eine Dame, die zweimal zieht, wird immer gefangen',
    "Right. **The problem was time.** Every extra queen move is a move another piece didn't get.":
      'Richtig. **Das Problem war die Zeit.** Jeder zusätzliche Damenzug ist ein Zug, den eine andere Figur nicht bekommen hat.',
    'The cost was **tempo, not safety.** Three queen moves meant three moves that did nothing for development or the king.':
      'Der Preis war **Zeit, nicht Sicherheit.** Drei Damenzüge waren drei Züge, die nichts für Entwicklung oder König getan haben.',
    QUEEN: 'DAME',
    HOME: 'ZUHAUSE',
    Intermezzo: 'Der Zwischenzug',
    '**Black to move.** The rooks on d8 and f8 face each other. **Before you trade, look for a check.**':
      '**Schwarz am Zug.** Die Türme auf d8 und f8 stehen sich gegenüber. **Bevor du tauschst, such ein Schach.**',
    "Not yet. **The rook trade isn't going anywhere.** Check first, it wins something extra.":
      'Noch nicht. **Der Turmtausch läuft dir nicht weg.** Zuerst Schach, das gewinnt etwas extra.',
    '**Rxd8.** Nxf3+ took a rook with check. **Two rooks instead of one.**':
      '**Rxd8.** Nxf3+ hat einen Turm mit Schach geschlagen. **Zwei Türme statt einem.**',
    'Epaulette mate': 'Epaulettenmatt',
    "**White to move. Mate in 2.** Black's own rooks box the king in. **Find the queen move that forces its hand.**":
      '**Weiß am Zug. Matt in 2.** Die eigenen schwarzen Türme sperren den König ein. **Finde den Damenzug, der ihn zwingt.**',
    'Not forcing enough. **A queen capture with check the king cannot ignore.**':
      'Nicht zwingend genug. **Ein Damenschlag mit Schach, den der König nicht ignorieren kann.**',
    "**Rxg6#.** Qxg6+ forced hxg6, then the rook mated. **The king's own rooks sealed both sides.**":
      '**Rxg6#.** Qxg6+ erzwang hxg6, dann setzte der Turm matt. **Die eigenen Türme des Königs haben beide Seiten versiegelt.**',
    'The wrong bishop': 'Der falsche Läufer',
    'Black has only a king, down a bishop and a pawn. **How is Black doing?**':
      'Schwarz hat nur noch den König, einen Läufer und einen Bauern weniger. **Wie steht Schwarz?**',
    Losing: 'Verloren',
    'Draw, whatever White tries': 'Remis, egal was Weiß versucht',
    Winning: 'Gewonnen',
    'Right. **Dead draw.** The light-squared bishop can never control h8, a dark square.':
      'Richtig. **Totremis.** Der weißfeldrige Läufer kann h8, ein dunkles Feld, nie kontrollieren.',
    "It's a **draw.** The pawn queens on h8, a dark square, and **the bishop only covers light ones.**":
      'Es ist **Remis.** Der Bauer wird auf h8 zur Dame, einem dunklen Feld, und **der Läufer deckt nur helle Felder.**',
    DARK: 'DUNKEL',
    'Minority attack': 'Minoritätsangriff',
    'In a minority attack you trade off your own queenside pawns on purpose. **What is the goal?**':
      'Bei einem Minoritätsangriff tauschst du absichtlich deine eigenen Damenflügelbauern. **Was ist das Ziel?**',
    'Win material from the pawn trade':
      'Durch den Bauerntausch Material gewinnen',
    'Leave a pawn that no other pawn can ever defend':
      'Einen Bauern hinterlassen, den kein anderer Bauer je verteidigen kann',
    'Open your own king for an attack':
      'Den eigenen König für einen Angriff öffnen',
    'Right. **The trade is even.** The prize is the pawn it leaves behind, weak for good.':
      'Richtig. **Der Tausch ist ausgeglichen.** Der Preis ist der Bauer, den er zurücklässt, für immer schwach.',
    "It's about **a permanent weakness**, not material. The prize is the pawn left behind that **no other pawn can ever defend.**":
      'Es geht um **eine dauerhafte Schwäche**, nicht um Material. Der Preis ist der zurückgelassene Bauer, den **kein anderer Bauer je verteidigen kann.**',
    WEAK: 'SCHWACH',
    Interference: 'Die Verstellung',
    "**Black to move.** White's queen on a6 guards something far away, along one diagonal. **Cut that line.**":
      '**Schwarz am Zug.** Die weiße Dame auf a6 deckt etwas weit weg, über eine Diagonale. **Schneide diese Linie ab.**',
    '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?':
      '**Schau auf die Diagonale a6-e2.** Was kannst du mitten darauf stellen?',
    "**Bb5!** Right onto the a6-e2 diagonal. **The queen can't guard e2 anymore**, and White has to give her up to avoid mate there.":
      '**Bb5!** Genau auf die Diagonale a6-e2. **Die Dame kann e2 nicht mehr decken**, und Weiß muss sie hergeben, um dort das Matt zu verhindern.',
    'Test 1 passed': 'Test 1 bestanden',
    'On to the final one.': 'Weiter zum letzten.',
    'Start Test 2': 'Test 2 starten',
    'Not quite': 'Noch nicht ganz',
    'You need **60%** to move on. **Give it another run.**':
      'Du brauchst **60 %**, um weiterzukommen. **Versuch es nochmal.**',
  },
  'l3-d31-graduation-test-2': {
    'Graduation 3.0: Test 2 (Final)':
      'Abschlussprüfung 3.0: Test 2 (der letzte)',
    'Graduation 3.0 · Final': 'Abschlussprüfung 3.0 · Finale',
    'Graduation Test 2 of 2: Final':
      'Abschlussprüfung: Test 2 von 2, der letzte',
    '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 3.':
      '**Der letzte.** Noch fünfzehn Fragen, gemischt aus Spiel am Brett und Quiz. Besteh ihn mit **60 %**, und du schließt Kurs 3 ab.',
    'Start test': 'Test starten',
    "Greco's mate": 'Grecos Matt',
    '**White to move.** The bishop covers g8, the h-file is open. **One move ends it.**':
      '**Weiß am Zug.** Der Läufer deckt g8, die h-Linie ist offen. **Ein Zug beendet es.**',
    'Not mate yet. **Look at what the c4 bishop covers**, and at what stands on the h-file.':
      'Noch kein Matt. **Schau, was der c4-Läufer deckt**, und was auf der h-Linie steht.',
    "**Rxh5#.** g8 is covered, g7 is the king's own pawn, the rook covers h7. **Greco's mate.**":
      '**Rxh5#.** g8 ist gedeckt, g7 ist ein eigener Bauer des Königs, der Turm deckt h7. **Grecos Matt.**',
    'The quiet move': 'Der leise Zug',
    "**Black to move. Mate in 2.** No check, no capture. **Find the quiet move that sets up Greco's mate.**":
      '**Schwarz am Zug. Matt in 2.** Kein Schach, kein Schlagzug. **Finde den leisen Zug, der Grecos Matt vorbereitet.**',
    '**Your own b6 pawn blocks the 6th rank.** Clear it for the rook.':
      '**Dein eigener b6-Bauer blockiert die 6. Reihe.** Mach sie für den Turm frei.',
    "**Ra6#.** b5 cleared the 6th rank. **The b2 pawn boxes the king in, your f5 bishop covers b1.** Greco's mate.":
      '**Ra6#.** b5 hat die 6. Reihe freigemacht. **Der b2-Bauer sperrt den König ein, dein f5-Läufer deckt b1.** Grecos Matt.',
    'Mate in three': 'Matt in drei',
    '**Black to move. Mate in 3.** It starts with a sacrifice.':
      '**Schwarz am Zug. Matt in 3.** Es beginnt mit einem Opfer.',
    'Not forcing. **A knight check that forces the bishop to take.**':
      'Nicht zwingend. **Ein Springerschach, das den Läufer zum Schlagen zwingt.**',
    '**Qf3#.** The knight sacrifice pulled the bishop away, and the queen check sent it back. **Three forcing moves.**':
      '**Qf3#.** Das Springeropfer hat den Läufer weggelockt, und das Damenschach hat ihn zurückgeschickt. **Drei zwingende Züge.**',
    'The backward pawn': 'Der rückständige Bauer',
    "**You're Black.** Your d6 pawn is about to become backward for good. **Get rid of the weakness.**":
      '**Du hast Schwarz.** Dein d6-Bauer wird gleich für immer rückständig. **Werd die Schwäche los.**',
    '**The d6 pawn can still move.** What if it just goes forward?':
      '**Der d6-Bauer kann noch ziehen.** Was, wenn er einfach vorrückt?',
    "**d5!** It isn't backward anymore. **Fix your own weakness while you still can.**":
      '**d5!** Er ist nicht mehr rückständig. **Repariere deine eigene Schwäche, solange du noch kannst.**',
    'Isolated pawn': 'Isolierter Bauer',
    "Look at White's pawn on d4. **What makes it isolated?**":
      'Schau auf den weißen Bauern auf d4. **Was macht ihn isoliert?**',
    'No white pawn on the c-file or the e-file':
      'Kein weißer Bauer auf der c-Linie oder der e-Linie',
    "It's on the 4th rank": 'Er steht auf der 4. Reihe',
    "It's the only central pawn on the board":
      'Er ist der einzige Zentrumsbauer auf dem Brett',
    'Right. **Nothing on c or e**, so no pawn can ever defend it.':
      'Richtig. **Nichts auf c oder e**, also kann kein Bauer ihn je verteidigen.',
    "It's isolated because **there's no white pawn on the c-file or the e-file.** The neighboring files decide it, not the rank.":
      'Er ist isoliert, weil **es keinen weißen Bauern auf der c-Linie oder der e-Linie gibt.** Die Nachbarlinien entscheiden, nicht die Reihe.',
    'THIS PAWN': 'DIESER BAUER',
    'Isolated pawn: attack': 'Isolierter Bauer: Angriff',
    '**White to move.** Your pieces are aimed at the king. **Find the winning strike.**':
      '**Weiß am Zug.** Deine Figuren zielen auf den König. **Finde den Gewinnschlag.**',
    "**What's guarding h7?** Remove it.": '**Was deckt h7?** Schalte es aus.',
    '**Qxh7#.** Bxf6 removed the only guard of h7. **The isolated pawn gave you the space for this.**':
      '**Qxh7#.** Bxf6 hat den einzigen Wächter von h7 ausgeschaltet. **Der isolierte Bauer hat dir den Raum dafür gegeben.**',
    'The Dragon': 'Der Drachen',
    "**You're Black.** 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3. **Play the move that names the Dragon.**":
      '**Du hast Schwarz.** 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3. **Spiel den Zug, der dem Drachen seinen Namen gibt.**',
    '**The bishop wants the long diagonal.** Make room for it on g7.':
      '**Der Läufer will die lange Diagonale.** Mach ihm auf g7 Platz.',
    "**g6!** The bishop goes to g7 next. **That's the Dragon.**":
      '**g6!** Der Läufer geht als Nächstes nach g7. **Das ist der Drachen.**',
    "Queen's Gambit": 'Damengambit',
    "**White to move.** Queen's Gambit Declined, move 4. **Pin the f6 knight to the queen.**":
      '**Weiß am Zug.** Abgelehntes Damengambit, 4. Zug. **Fessle den f6-Springer an die Dame.**',
    "**The f6 knight stands in front of Black's queen.** Which bishop move pins it?":
      '**Der f6-Springer steht vor der schwarzen Dame.** Welcher Läuferzug fesselt ihn?',
    "**Bg5!** The knight can't move without losing the queen. **The main line of the Queen's Gambit.**":
      '**Bg5!** Der Springer kann nicht ziehen, ohne die Dame zu verlieren. **Die Hauptvariante des Damengambits.**',
    'The opposition': 'Die Opposition',
    "**Black to move.** Only one move holds the draw. **Don't let the white king get ahead of its pawn.**":
      '**Schwarz am Zug.** Nur ein Zug hält das Remis. **Lass den weißen König nicht vor seinen Bauern kommen.**',
    '**That one loses.** Face the white king on the same file, two squares apart.':
      '**Der verliert.** Stell dich dem weißen König auf derselben Linie gegenüber, zwei Felder entfernt.',
    '**Ke6. Opposition.** Every other move lets the king through and loses.':
      '**Ke6. Opposition.** Jeder andere Zug lässt den König durch und verliert.',
    Zugzwang: 'Zugzwang',
    "**White to move.** Black's king can't move. **Find the rook move that leaves Black no safe move anywhere.**":
      '**Weiß am Zug.** Der schwarze König kann nicht ziehen. **Finde den Turmzug, der Schwarz nirgends einen sicheren Zug lässt.**',
    "Not forcing enough. **Take away the bishop's and the pawn's safe moves too.**":
      'Nicht zwingend genug. **Nimm auch dem Läufer und dem Bauern ihre sicheren Züge.**',
    '**Mate.** After Ra6 every Black move lost. **That is zugzwang.**':
      '**Matt.** Nach Ra6 verlor jeder schwarze Zug. **Das ist Zugzwang.**',
    Interference: 'Die Verstellung',
    "**White to move.** Black's queen on d8 guards the a8 rook. **Cut the line.**":
      '**Weiß am Zug.** Die schwarze Dame auf d8 deckt den a8-Turm. **Schneide die Linie ab.**',
    '**Drop a piece between the d8 queen and the a8 rook.**':
      '**Stell eine Figur zwischen die d8-Dame und den a8-Turm.**',
    "**Qxb8.** Bb8 cut the queen off from a8. **The rook couldn't be guarded anymore.**":
      '**Qxb8.** Bb8 hat die Dame von a8 abgeschnitten. **Der Turm konnte nicht mehr gedeckt werden.**',
    Overloading: 'Die Überlastung',
    '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**':
      '**Weiß am Zug.** Ein schwarzer Bauer deckt zwei Figuren. **Finde ihn, dann schlag die erste Figur.**',
    '**Which black pawn is doing two jobs?** Make it choose.':
      '**Welcher schwarze Bauer hat zwei Aufgaben?** Zwing ihn, sich zu entscheiden.',
    '**Qxd5+.** The c6 pawn could only guard one piece. **Overloaded.**':
      '**Qxd5+.** Der c6-Bauer konnte nur eine Figur decken. **Überlastet.**',
    'What rooks love': 'Was Türme lieben',
    'Where does a rook do its best work?':
      'Wo leistet ein Turm seine beste Arbeit?',
    'On open files and the 7th rank': 'Auf offenen Linien und der 7. Reihe',
    'Behind its own pawns, guarding them':
      'Hinter seinen eigenen Bauern, um sie zu decken',
    'In the corner, next to the king': 'In der Ecke, neben dem König',
    "Right. **Open files and the 7th rank.** That's where a rook has room to attack.":
      'Richtig. **Offene Linien und die 7. Reihe.** Dort hat ein Turm Platz zum Angreifen.',
    'Rooks love **open files and the 7th rank.** Behind pawns or in the corner, they do nothing.':
      'Türme lieben **offene Linien und die 7. Reihe.** Hinter Bauern oder in der Ecke tun sie nichts.',
    ROOK: 'TURM',
    'Finish it': 'Bring es zu Ende',
    '**White to move.** The net is set. **Finish it.**':
      '**Weiß am Zug.** Das Netz ist gespannt. **Bring es zu Ende.**',
    '**Your king already covers g7 and h7.** Which bishop can check along the long diagonal?':
      '**Dein König deckt schon g7 und h7.** Welcher Läufer kann über die lange Diagonale Schach geben?',
    '**Bf6#.** King covers g7 and h7, the f6 bishop checks, the e6 bishop covers g8. **The whole technique.**':
      '**Bf6#.** Der König deckt g7 und h7, der f6-Läufer gibt Schach, der e6-Läufer deckt g8. **Die ganze Technik.**',
    'Minority attack': 'Minoritätsangriff',
    '**White to move.** b4 and a4 are in. **Play the move that strikes the minority attack.**':
      '**Weiß am Zug.** b4 und a4 sind schon gespielt. **Spiel den Zug, mit dem der Minoritätsangriff zuschlägt.**',
    '**Your b-pawn has one more step.** Aim it at c6.':
      '**Dein b-Bauer hat noch einen Schritt.** Ziel auf c6.',
    '**b5!** It hits c6. **Every way Black answers leaves a weak pawn behind.**':
      '**b5!** Er greift c6 an. **Wie Schwarz auch antwortet, ein schwacher Bauer bleibt zurück.**',
    'MINORITY (2)': 'MINDERHEIT (2)',
    TARGET: 'ZIEL',
    'Test 2 passed': 'Test 2 bestanden',
    '**Go finish Test 1** to graduate.':
      '**Mach Test 1 fertig**, um den Kurs abzuschließen.',
    'Not quite': 'Noch nicht ganz',
    'You need **60%** to pass. **Run it back.**':
      'Du brauchst **60 %** zum Bestehen. **Nochmal von vorn.**',
    'Level 3 Graduate': 'Stufe 3 abgeschlossen',
    '**Course 3 complete.** Tactics, mate patterns, endgames, strategy. All of it, on the board.':
      '**Kurs 3 abgeschlossen.** Taktik, Mattmuster, Endspiele, Strategie. Alles davon, auf dem Brett.',
  },
};

// Ime figure i rod (true = zenski) za poruku o nelegalnom potezu.
const PIECE_NAMES_DE: Record<string, [string, boolean]> = {
  p: ['Bauer', false],
  n: ['Springer', false],
  b: ['Läufer', false],
  r: ['Turm', false],
  q: ['Dame', true],
  k: ['König', false],
};

function illegalMoveMessageDe(
  reason: IllegalMoveReason,
  pieceType: string,
  to: string,
  hasLegalTargets: boolean
): string {
  const [name, fem] = PIECE_NAMES_DE[pieceType] ?? ['Figur', true];
  const text: Record<IllegalMoveReason, string> = {
    ownPiece: `Auf ${to} steht schon eine deiner Figuren. Eigene Figuren kannst du nicht schlagen.`,
    castling:
      'Hier kannst du nicht rochieren. König und Turm dürfen noch nicht gezogen haben, die Felder dazwischen müssen frei sein, und der König darf kein angegriffenes Feld überqueren.',
    inCheck:
      'Dein König steht im Schach. Kümmere dich zuerst darum: Zieh den König, stell eine Figur dazwischen oder schlag die angreifende Figur.',
    kingIntoCheck: `${to} wird angegriffen. Dein König darf sich nicht ins Schach stellen.`,
    pinned: `${fem ? 'Diese' : 'Dieser'} ${name} ist gefesselt. Wenn du ${
      fem ? 'sie' : 'ihn'
    } ziehst, steht dein König ungeschützt.`,
    blocked: `Da steht etwas im Weg. ${fem ? 'Die' : 'Der'} ${name} kann nicht springen. Das kann nur der Springer.`,
    pawnCaptureEmpty: `Der Bauer zieht nur zum Schlagen schräg. Das Feld ${to} ist leer.`,
    pawnBlocked: `Der Bauer schlägt nicht geradeaus. Der Weg nach ${to} ist versperrt.`,
    pawnDoubleStep: 'Der Bauer darf nur bei seinem ersten Zug 2 Felder ziehen.',
    pawnBackward: 'Der Bauer zieht nur vorwärts. Zurück geht nicht.',
    pieceShape:
      {
        p: 'Der Bauer zieht 1 Feld vorwärts. Beim ersten Zug auch 2.',
        n: 'Der Springer zieht im L: 2 Felder in eine Richtung, dann 1 zur Seite.',
        b: 'Der Läufer zieht schräg auf den Diagonalen. Nie geradeaus.',
        r: 'Der Turm zieht geradeaus. Nach oben, unten, zur Seite. Nie schräg.',
        q: 'Die Dame zieht geradeaus oder schräg. Das L gehört dem Springer.',
        k: 'Der König zieht immer 1 Feld. In jede Richtung.',
      }[pieceType] ?? 'So zieht diese Figur nicht.',
  };
  const dots = hasLegalTargets ? ' Die Punkte zeigen die möglichen Felder.' : '';
  return `${text[reason]}${dots}`;
}

export const DE: LangPack = {
  ui: UI_DE,
  lessons: LESSONS_DE,
  coachLine:
    'The app is in German: the buttons are labeled Tipp (Hint), Wiederholen (Repeat) and Weiter (Next). When you reply in German, use German from Germany (address the user informally as "du") and German chess terms (Schach, Schachmatt, Patt, Remis, Läufer, Springer, Rochade, Feld).',
  illegalMove: illegalMoveMessageDe,
};
