import type { IllegalMoveReason } from './lessonEngine';
import type { LangPack } from './lessonI18n';

// Spanski (Spanija): kljuc je engleski tekst iz lessonDatabase.ts, vrednost prevod.
// Kad se engleski tekst promeni, njegov prevod se vise ne nalazi i prikazuje se engleski.
// Ucitava se tek kad je izabran spanski (vidi lessonI18n.ts).

// Fraze iz koda (dugmad, sistemske poruke), zajednicke za sve prevedene lekcije.
const UI_ES: Record<string, string> = {
  Hint: 'Pista',
  'Thinking...': 'Pensando...',
  Next: 'Siguiente',
  Play: 'Jugar',
  Repeat: 'Repetir',
  Done: 'Terminar',
  Day: 'Día',
  'Restart the whole lesson': 'Reiniciar toda la lección',
  'Ask your coach...': 'Pregunta a tu entrenador...',
  'Voice input': 'Entrada de voz',
  'Stop listening': 'Dejar de escuchar',
  'Play a move, make magic✨': 'Haz una jugada, haz magia✨',
  'Not quite right.': 'No es eso.',
  "Didn't catch that. Pick an answer above. **Right or wrong**, I'll explain it.":
    'No te he entendido. Elige una respuesta arriba. **Bien o mal**, te lo explico.',
  "Didn't catch that. Stuck? Tap **Hint** below.":
    'No te he entendido. ¿Te has atascado? Pulsa **Pista** abajo.',
  'Play the move above, or tap it in the chat.':
    'Juega la jugada de arriba o púlsala en el chat.',
  'Solve the quiz above first — the board comes right after! 👆':
    'Primero resuelve el quiz de arriba. ¡El tablero viene justo después! 👆',
  'Lesson complete! 🎉': '¡Lección completada! 🎉',
  "Let's start": 'Empecemos',
  hint: 'pista',
  hints: 'pistas',
  error: 'error',
  errors: 'errores',
  'How stars work':
    'Cómo funcionan las estrellas',
  'No hints, no mistakes.':
    'Sin pistas, sin errores.',
  'Done with hints or mistakes.':
    'Completada con pistas o errores.',
  'Done after a restart.':
    'Completada tras empezar de nuevo.',
  'Replay the lesson to raise your stars. Your best run counts.':
    'Repite la lección para subir tus estrellas. Cuenta tu mejor intento.',
  "Didn't catch that. **Right-click** the squares you think are right (long-press on mobile). Stuck? Tap **Hint**.":
    'No te he entendido. Haz **clic derecho** en las casillas que creas correctas (en el móvil, mantén pulsado). ¿Te has atascado? Pulsa **Pista**.',
  'Got it': 'Entendido',
  'Next Lesson': 'Siguiente lección',
  'Play again': 'Jugar otra vez',
  'Game Review': 'Análisis de la partida',
  'Coming soon': 'Próximamente',
  'More lessons coming soon': 'Más lecciones próximamente',
  Skip: 'Saltar',
  'Your opponent': 'Tu rival',
  'Meet Pawny': 'Conoce a Pawny',
  correct: 'correctas',
  pts: 'pts',
  'Pass mark': 'Nota mínima',
  'First try': 'A la primera',
  'Missed or retried': 'Fallada o repetida',
  'Draw?': '¿Tablas?',
  'Undo?': '¿Deshacer?',
  'Resign?': '¿Abandonar?',
  'Take Back': 'Deshacer jugada',
  'Outposty has more to say': 'Outposty tiene más que decir',
  'Unlock unlimited chat with your AI coach':
    'Desbloquea el chat ilimitado con tu entrenador de IA',

  // Opste poruke trenera (util.ts)
  'Nice — keep going!': '¡Bien, adelante!',
  'Good move!': '¡Buena jugada!',
  "That's it!": '¡Eso es!',
  'Keep it up!': '¡Sigue así!',
  'Well played!': '¡Bien jugado!',
  'Sharp!': '¡Preciso!',
  'Not quite — try again.': 'Todavía no. Inténtalo otra vez.',
  "Close, but that's not it.": 'Cerca, pero no es eso.',
  'Give it another shot.': 'Prueba otra vez.',
  'Not this time — look again.': 'Esta vez no. Mira otra vez.',
  "Almost — that's not the square.": 'Casi. No es esa casilla.',
  "Here's some help — take a look at the board!": 'Una ayudita: ¡mira el tablero!',
  "I've marked the move for you — check the board!":
    'Te he marcado la jugada. ¡Mira el tablero!',
  'Look at the board, I highlighted it for you.':
    'Mira el tablero, te lo he resaltado.',
  'Here you go — follow the arrow!': 'Aquí tienes: ¡sigue la flecha!',
  "Take a peek — I've shown you the way.":
    'Echa un vistazo. Te he mostrado el camino.',

  // Poruke iz DailyLessonActivity
  'Try again!': '¡Inténtalo otra vez!',
  "That's a draw. Let's reset and try again.":
    'Eso son tablas. Empecemos de nuevo y volvamos a intentarlo.',
  "That's not checkmate yet - try a different move.":
    'Todavía no es jaque mate. Prueba otra jugada.',
  'Promote to a **Queen**.': 'Corona **dama**.',
  "Sure, let's call it a draw.": 'Vale, lo dejamos en tablas.',
  "That's the king. You can't capture it, not even here.":
    'Ese es el rey. No puedes capturarlo, ni siquiera aquí.',
  "That works, but you've got a stronger piece waiting. Promote to a queen instead.":
    'Eso vale, pero tienes una pieza más fuerte esperando. Corona dama.',
  "That's not the fastest start. From the starting square, you can push two. Get to a queen as fast as you can.":
    'Ese no es el comienzo más rápido. Desde la casilla inicial puedes avanzar dos. Llega a dama lo antes posible.',
  'Just watch this one. Click **{option}** to start.':
    'Esta solo mírala. Pulsa **{option}** para empezar.',
  'Just watch for now.': 'De momento, solo mira.',
  'Nothing to play here, just look at the board.':
    'Aquí no hay nada que jugar, solo mira el tablero.',
  '{lead} Click **{next}** to keep going.': '{lead} Pulsa **{next}** para continuar.',
  'Nothing to play here. Click **{next}** to keep going.':
    'Aquí no hay nada que jugar. Pulsa **{next}** para continuar.',
  'Time!': '¡Es la hora!',
  'Play one of the two moves above, or tap it in the chat.':
    'Juega una de las dos jugadas de arriba o púlsala en el chat.',
  'This is a static example — just look at the board and read the text, no need to play. Click Got it and let’s keep learning.':
    'Este es un ejemplo estático: solo mira el tablero y lee el texto, no hace falta jugar. Pulsa Entendido y sigamos aprendiendo.',
  'The right answer: {answer}.': 'La respuesta correcta: {answer}.',
  "To mark a square: right-click it with your mouse on desktop — or tap it if you're on mobile. Give that a try!":
    'Para marcar una casilla: haz clic derecho con el ratón en el ordenador, o tócala si estás en el móvil. ¡Pruébalo!',
  'To mark a square: right-click it on desktop, or tap it on mobile.':
    'Para marcar una casilla: clic derecho en el ordenador o tócala en el móvil.',
  "Couldn't reach the engine just now. Try Hint again in a moment.":
    'Ahora mismo no he podido conectar con el motor. Prueba la Pista de nuevo en un momento.',
  'Try {san}. It boxes the king in further before your own king comes up.':
    'Prueba {san}. Encierra todavía más al rey antes de que suba tu propio rey.',
  "Try {san}. The king's boxed in now - bring your own king up to help.":
    'Prueba {san}. El rey ya está encerrado. Trae tu rey para ayudar.',
  "Try {san}. That's checkmate.": 'Prueba {san}. Es jaque mate.',
  'Try {san}. Keep your king in front of the pawn and take the opposition.':
    'Prueba {san}. Mantén tu rey delante del peón y toma la oposición.',
  "{fallback} I'm out of live explanations for today.":
    '{fallback} Por hoy se me han acabado las explicaciones en directo.',
  "You've used **both hints** for this move. Look at the board, you'll spot it.":
    'Ya has usado **las dos pistas** en esta jugada. Mira el tablero, lo vas a ver.',
};

// Tekst lekcija po id-ju; lekcija koje nema ovde ostaje na engleskom.
const LESSONS_ES: Record<string, Record<string, string>> = {
  // Lessons Day 1
  'l1-d1-rook': {
    'Rook: How the Rook Moves': 'Torre: cómo se mueve la torre',
    'The rook moves in **straight lines**: left, right, up and down. As far as it likes. It can **never jump** over another piece.':
      'La torre se mueve en **línea recta**: a la izquierda, a la derecha, hacia arriba y hacia abajo. Tantas casillas como quiera. **Nunca puede saltar** por encima de otra pieza.',
    'Capture all three pawns': 'Captura los tres peones',
    'Your rook is on a4. Slide it **sideways** and capture every pawn on the row.':
      'Tu torre está en a4. Deslízala **hacia un lado** y captura todos los peones de la fila.',
    'Good. **Keep going.**': 'Bien. **Sigue.**',
    'All pawns gone. The rook owns the **whole row**.':
      'No queda ningún peón. La torre domina **toda la fila**.',
    'The rook moves **straight only**: left, right, up or down.':
      'La torre se mueve **solo en línea recta**: a la izquierda, a la derecha, hacia arriba o hacia abajo.',
    'Now capture going up the board': 'Ahora captura subiendo por el tablero',
    'Same rook, new direction. Climb the **d-file** and take both pawns.':
      'La misma torre, otra dirección. Sube por la **columna d** y captura los dos peones.',
    "That's it. **One more.**": 'Eso es. **Uno más.**',
    'The rook goes **up and down** too.': 'La torre también va **hacia arriba y hacia abajo**.',
    "The rook can't jump. Take the **closest pawn** first.":
      'La torre no puede saltar. Captura primero el **peón más cercano**.',
    'Mix it up: sideways, up and down': 'Combínalo: de lado, arriba y abajo',
    'Four pawns this time. Use **both directions** to collect them all.':
      'Esta vez son cuatro peones. Usa **las dos direcciones** para cogerlos todos.',
    'Good. **Next pawn.**': 'Bien. **Siguiente peón.**',
    'Four for four. You move the rook in **every direction** now.':
      'Cuatro de cuatro. Ya mueves la torre en **todas las direcciones**.',
    "Straight lines only. Find a pawn on the rook's **row or column**.":
      'Solo líneas rectas. Busca un peón en la **fila o columna** de la torre.',
    "One move. It's checkmate. Find it.": 'Una jugada. Es jaque mate. Encuéntrala.',
    'The black king is trapped behind **its own pawns**. One rook move ends the game.':
      'El rey negro está atrapado detrás de **sus propios peones**. Una jugada de torre acaba la partida.',
    "Checkmate. 🎉 You know how the rook moves. That's a **real start**.":
      'Jaque mate. 🎉 Ya sabes cómo se mueve la torre. Es un **comienzo de verdad**.',
    "The king can't breathe behind its own pawns. Take the **back rank**.":
      'El rey no puede respirar detrás de sus propios peones. Toma la **última fila**.',
    'White to play: mate in 1': 'Juegan blancas: mate en 1',
    'Same idea as before. The **back rank** is wide open.':
      'La misma idea que antes. La **última fila** está totalmente abierta.',
    'Checkmate. **One down.**': 'Jaque mate. **Uno menos.**',
    'Look at the open **d-file** and the black back rank.':
      'Mira la **columna d** abierta y la última fila de las negras.',
    'White to play: mate in 2': 'Juegan blancas: mate en 2',
    'You have two rooks on the d-file. **Give the first one away** to open the door.':
      'Tienes dos torres en la columna d. **Entrega la primera** para abrir la puerta.',
    'Now **finish it**.': 'Ahora **remata**.',
    'A **rook sacrifice** into mate. Clean.': 'Un **sacrificio de torre** que acaba en mate. Limpio.',
    'Sacrifice on **d8** first. The second rook delivers mate.':
      'Primero sacrifica en **d8**. La segunda torre da el mate.',
    'Black to play: win a piece': 'Juegan negras: gana una pieza',
    'You are Black now. Both your rooks look down the e-file. **Count the attackers.**':
      'Ahora juegas con negras. Tus dos torres miran por la columna e. **Cuenta los atacantes.**',
    'Good. Now **take it back**.': 'Bien. Ahora **recaptura**.',
    'A **whole knight** up.': 'Un **caballo entero** de ventaja.',
    'Stack your rooks on the e-file and take on **e2** twice.':
      'Dobla tus torres en la columna e y captura en **e2** dos veces.',
    'Black to play: mate in 2': 'Juegan negras: mate en 2',
    'The white king is stuck on the **back rank** and your pawn on h3 covers g2.':
      'El rey blanco está atrapado en la **última fila** y tu peón de h3 controla g2.',
    'He blocked. Now **take it**.': 'Ha tapado. Ahora **captura**.',
    'Checkmate. The **back rank** strikes again.':
      'Jaque mate. El **mate del pasillo** ataca otra vez.',
    'Bring your rook to the **first rank** with check.':
      'Lleva tu torre a la **primera fila** con jaque.',
    'Two rooks, no king needed. Push the black king up **one rank at a time**.':
      'Dos torres, sin necesidad del rey. Empuja al rey negro hacia arriba, **fila a fila**.',
    'Now the **other rook** finishes it.': 'Ahora la **otra torre** remata.',
    'That is a **ladder mate**. Five puzzles, five solved. The rook is yours.':
      'Eso es un **mate de la escalera**. Cinco problemas, cinco resueltos. La torre es tuya.',
    'Check with one rook to push the king up, then **mate with the other**.':
      'Da jaque con una torre para empujar al rey hacia arriba y luego **da mate con la otra**.',
    'You mastered the rook today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la torre. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 2
  'l1-d2-bishop': {
    'Bishop: How the Bishop Moves': 'Alfil: cómo se mueve el alfil',
    'The bishop moves **diagonally**, in all four corner directions. As far as it likes. It can **never jump** over another piece.':
      'El alfil se mueve **en diagonal**, en las cuatro direcciones de las esquinas. Tantas casillas como quiera. **Nunca puede saltar** por encima de otra pieza.',
    'Capture all three pawns': 'Captura los tres peones',
    'Your bishop is on a1. Slide it along the **diagonal** and capture every pawn in its path.':
      'Tu alfil está en a1. Deslízalo por la **diagonal** y captura todos los peones que encuentre.',
    'Good. **Keep going.**': 'Bien. **Sigue.**',
    'All pawns gone. One **diagonal**, three captures.':
      'No queda ningún peón. Una **diagonal**, tres capturas.',
    'The bishop moves **diagonally only**, like a slanted line.':
      'El alfil se mueve **solo en diagonal**, como una línea inclinada.',
    'Now capture along the other diagonal': 'Ahora captura por la otra diagonal',
    'Same bishop, opposite corner. Climb the diagonal from **h1** and take both pawns.':
      'El mismo alfil, la esquina contraria. Sube por la diagonal desde **h1** y captura los dos peones.',
    "That's it. **One more.**": 'Eso es. **Uno más.**',
    'The bishop goes diagonally in **every direction**.':
      'El alfil va en diagonal en **todas las direcciones**.',
    "The bishop can't jump. Take the **closest pawn** first.":
      'El alfil no puede saltar. Captura primero el **peón más cercano**.',
    'Mix it up: zigzag across the diagonals': 'Combínalo: zigzag por las diagonales',
    'Three pawns, different directions. **Zigzag** across the board to collect them all.':
      'Tres peones, direcciones distintas. Haz **zigzag** por el tablero para cogerlos todos.',
    'Good. **Next pawn.**': 'Bien. **Siguiente peón.**',
    'Three for three. You move the bishop in **every direction** now.':
      'Tres de tres. Ya mueves el alfil en **todas las direcciones**.',
    'Diagonals only. Find a pawn on one of the **four diagonals**.':
      'Solo diagonales. Busca un peón en una de las **cuatro diagonales**.',
    "One move. It's checkmate. Find it.": 'Una jugada. Es jaque mate. Encuéntrala.',
    'The black king is trapped in the corner by **its own pawns**. Your king cuts off the escape. One bishop move ends it.':
      'El rey negro está atrapado en la esquina por **sus propios peones**. Tu rey le corta la huida. Una jugada de alfil lo termina.',
    "Checkmate. 🎉 You know how the bishop moves. That's a **real start**.":
      'Jaque mate. 🎉 Ya sabes cómo se mueve el alfil. Es un **comienzo de verdad**.',
    "The king can't breathe in the corner. **Take the pawn.**":
      'El rey no puede respirar en la esquina. **Captura el peón.**',
    'White to play: mate in 1': 'Juegan blancas: mate en 1',
    'Same idea as before. Find the **diagonal** into the knight.':
      'La misma idea que antes. Encuentra la **diagonal** hasta el caballo.',
    'Checkmate. **One down.**': 'Jaque mate. **Uno menos.**',
    'Look at both bishops. One of them reaches **d4** with mate.':
      'Mira los dos alfiles. Uno de ellos llega a **d4** con mate.',
    'Two bishops, one king with **nowhere to go**.': 'Dos alfiles, un rey **sin adónde ir**.',
    'Checkmate. **Two down.**': 'Jaque mate. **Dos menos.**',
    'The king on g8 is boxed in. Find the **check that ends it**.':
      'El rey de g8 está encerrado. Encuentra el **jaque que lo termina**.',
    'The bishop has a **long, clear diagonal** into the black camp.':
      'El alfil tiene una **diagonal larga y libre** hasta el campo negro.',
    'Checkmate. Three puzzles, three solved. The **bishop** is yours.':
      'Jaque mate. Tres problemas, tres resueltos. El **alfil** es tuyo.',
    'Follow the long diagonal all the way to **f6**.': 'Sigue la diagonal larga hasta **f6**.',
    'You mastered the bishop today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el alfil. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 3
  'l1-d3-king': {
    'King: How the King Moves': 'Rey: cómo se mueve el rey',
    'The King moves **one square** at a time, in any direction. Up, down, left, right or diagonal. It can **never move into danger**.':
      'El rey se mueve **una casilla** cada vez, en cualquier dirección. Arriba, abajo, a la izquierda, a la derecha o en diagonal. **Nunca puede meterse en peligro**.',
    'Collect the pawns': 'Recoge los peones',
    'Your King is on d4. Step **one square at a time** to capture the pawns to the right.':
      'Tu rey está en d4. Avanza **casilla a casilla** para capturar los peones de la derecha.',
    'Good. **Keep going.**': 'Bien. **Sigue.**',
    'All pawns gone, **one step at a time**.': 'No queda ningún peón, **paso a paso**.',
    'The King moves only **one square** at a time. Follow the arrows.':
      'El rey solo se mueve **una casilla** cada vez. Sigue las flechas.',
    'Up and sideways': 'Hacia arriba y de lado',
    'Same King, new directions. Step **forward**, then **sideways**. Either pawn first.':
      'El mismo rey, nuevas direcciones. Avanza **hacia delante** y luego **de lado**. Empieza por el peón que quieras.',
    'The King walks forward and sideways. **One square, any direction.**':
      'El rey anda hacia delante y de lado. **Una casilla, cualquier dirección.**',
    'Mix: all 8 directions': 'Combínalo: las 8 direcciones',
    'Now mix it up: diagonal, sideways and straight. Find the **fastest route** to all three pawns.':
      'Ahora combínalo: diagonal, de lado y recto. Encuentra el **camino más rápido** hasta los tres peones.',
    'Good. **Next pawn.**': 'Bien. **Siguiente peón.**',
    'Three directions, three captures. The King goes **anywhere**, one step at a time.':
      'Tres direcciones, tres capturas. El rey va **a cualquier sitio**, paso a paso.',
    'Stop the pawn': 'Detén el peón',
    'That pawn is about to promote. **Stop it with your King.** Two moves.':
      'Ese peón está a punto de coronar. **Detenlo con tu rey.** Dos jugadas.',
    'Your King **catches the pawn**.': 'Tu rey **alcanza el peón**.',
    'Chase the pawn. Move your King **one square closer**.':
      'Persigue el peón. Acerca tu rey **una casilla más**.',
    'Castle king-side': 'Enroque corto',
    'Small castling is a special king move 👑. The king moves **2 squares toward the rook**, then the rook jumps next to the king.':
      'El enroque corto es una jugada especial del rey 👑. El rey se mueve **2 casillas hacia la torre** y luego la torre salta al lado del rey.',
    'That is **king-side castling**, or small castling. It keeps the king safe and brings the rook into the game faster.':
      'Eso es el **enroque corto**, en el flanco de rey. Pone al rey a salvo y mete la torre en juego más rápido.',
    "Move your King **two squares** toward the rook. That's castling.":
      'Mueve tu rey **dos casillas** hacia la torre. Eso es el enroque.',
    "Let's learn castling": 'Aprendamos el enroque',
    "Time to learn **castling**, the king's favorite move.":
      'Hora de aprender el **enroque**, la jugada favorita del rey.',
    'Castling helps keep your **king safe**': 'El enroque ayuda a mantener tu **rey a salvo**',
    'It **connects your rooks** and improves your position':
      '**Conecta tus torres** y mejora tu posición',
    'It is one of the **most important moves** in chess opening strategy':
      'Es una de las **jugadas más importantes** de la estrategia de apertura',
    "Let's go!": '¡Vamos!',
    'Castle queen-side': 'Enroque largo',
    'Big castling works the same way, on the other side of the board. Grab the king and move it **two squares toward the rook**. King e1 to **c1**, rook a1 to **d1**. This is queen-side castling, or big castling.':
      'El enroque largo funciona igual, en el otro lado del tablero. Coge el rey y muévelo **dos casillas hacia la torre**. Rey de e1 a **c1**, torre de a1 a **d1**. Esto es el enroque largo, en el flanco de dama.',
    'Both castles done. **King lesson complete.** See you tomorrow.':
      'Los dos enroques hechos. **Lección del rey completada.** Hasta mañana.',
    'Move your King **two squares** toward the a1 rook.':
      'Mueve tu rey **dos casillas** hacia la torre de a1.',
    "Let's learn queen-side castling": 'Aprendamos el enroque largo',
    'This is **big castling**. Same idea, other side of the board.':
      'Este es el **enroque largo**. La misma idea, en el otro lado del tablero.',
    'The king still moves just **two squares**': 'El rey sigue moviéndose solo **dos casillas**',
    'This time it moves toward the **a1 rook**': 'Esta vez va hacia la **torre de a1**',
    'The rook lands right next to the king, on **d1**':
      'La torre se coloca justo al lado del rey, en **d1**',
    'You mastered the king today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el rey. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 4
  'l1-d4-knight': {
    'Knight: How the Knight Moves': 'Caballo: cómo se mueve el caballo',
    "The Knight moves in an **L-shape**: 2 squares in one direction, then 1 to the side. It's the **only piece that can jump** over other pieces.":
      'El caballo se mueve **en L**: 2 casillas en una dirección y luego 1 hacia un lado. Es la **única pieza que puede saltar** por encima de las demás.',
    'Collect the pawns': 'Recoge los peones',
    'Your Knight is on d4. Jump to each pawn. The L-shape can face **any of 8 directions**.':
      'Tu caballo está en d4. Salta a cada peón. La L puede apuntar a **cualquiera de las 8 direcciones**.',
    "That's it. **Two squares, then one** to the side.":
      'Eso es. **Dos casillas y luego una** hacia un lado.',
    "Same **L-shape** every time. Two squares, then one. That's the Knight's signature.":
      'Siempre la misma **L**. Dos casillas y luego una. Es la firma del caballo.',
    'The Knight moves in an **L-shape**: two squares, then one to the side. Follow the arrows.':
      'El caballo se mueve **en L**: dos casillas y luego una hacia un lado. Sigue las flechas.',
    'Find the safe square': 'Encuentra la casilla segura',
    'Every square around the Knight looks blocked. Find the **safe square** anyway.':
      'Todas las casillas alrededor del caballo parecen bloqueadas. Encuentra la **casilla segura** de todos modos.',
    'The Knight ignores traffic. It **jumps over everything**. No other piece can.':
      'Al caballo no le importa el tráfico. **Salta por encima de todo**. Ninguna otra pieza puede.',
    'Zigzag across the board': 'Zigzag por el tablero',
    'Now the Knight zigzags. Every capture faces a **different direction**.':
      'Ahora el caballo hace zigzag. Cada captura va en una **dirección distinta**.',
    "That's it. A **new direction** every jump.": 'Eso es. Una **dirección nueva** en cada salto.',
    'The Knight zigzags like no other piece. The L-shape works in **8 directions**.':
      'El caballo hace zigzag como ninguna otra pieza. La L funciona en **8 direcciones**.',
    "The Knight's march": 'La marcha del caballo',
    'The Knight starts in the corner. Guide it **across the board**. Four captures.':
      'El caballo empieza en la esquina. Guíalo **por el tablero**. Cuatro capturas.',
    'The Knight **keeps marching**.': 'El caballo **sigue avanzando**.',
    "Corner to corner. 🐴 You've got the **L-shape** down.":
      'De esquina a esquina. 🐴 Ya dominas la **L**.',
    'Follow the L: two squares then one, or **one then two**. Follow the arrows.':
      'Sigue la L: dos casillas y luego una, o **una y luego dos**. Sigue las flechas.',
    'Single capture: warm up': 'Una captura: calentamiento',
    'Test time. **Take the pawn** with the Knight.':
      'Hora de la prueba. **Captura el peón** con el caballo.',
    'Got it. **Warm-up done.**': 'Hecho. **Calentamiento terminado.**',
    "That's not an **L-shape**. Follow the arrows to where the Knight can land.":
      'Eso no es una **L**. Sigue las flechas hasta donde puede caer el caballo.',
    'Two captures in sequence': 'Dos capturas seguidas',
    'Two pawns this time. **Plan your route.**': 'Esta vez son dos peones. **Planea tu camino.**',
    'Good. **One more.**': 'Bien. **Uno más.**',
    'Both pawns. **Route planned right.**': 'Los dos peones. **Camino bien planeado.**',
    'Find the fork': 'Encuentra la horquilla',
    'One move. Find the **Knight fork**: one jump, two targets.':
      'Una jugada. Encuentra la **horquilla de caballo**: un salto, dos objetivos.',
    "King and Rook, both attacked. That's a **fork**. 🐴 Knight lesson done, see you tomorrow.":
      'Rey y torre, los dos atacados. Eso es una **horquilla**. 🐴 Lección del caballo terminada, hasta mañana.',
    'You mastered the knight today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el caballo. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 5
  'l1-d5-queen': {
    'Queen: How the Queen Moves': 'Dama: cómo se mueve la dama',
    "The Queen is the **most powerful piece** on the board. She moves straight and diagonally, in all 8 directions, as far as she likes. She's the **Rook and Bishop combined**.":
      'La dama es la **pieza más poderosa** del tablero. Se mueve en línea recta y en diagonal, en las 8 direcciones, tantas casillas como quiera. Es la **torre y el alfil juntos**.',
    'Wrong pawn. Capture them in an order that lets you take **every pawn in a row**, all the way to the end. Think again ;)':
      'Peón equivocado. Captúralos en un orden que te permita coger **todos los peones seguidos**, hasta el final. Piénsalo otra vez ;)',
    'Collect the pawns': 'Recoge los peones',
    'Every move must **capture a pawn**. Plan the route ahead.':
      'Cada jugada tiene que **capturar un peón**. Planea el camino antes.',
    'Straight line. **Good.**': 'Línea recta. **Bien.**',
    "The Queen moves straight: left, right, up, down. **Like a Rook**, and that's only half of her.":
      'La dama se mueve en línea recta: izquierda, derecha, arriba, abajo. **Como una torre**, y eso es solo la mitad de lo que hace.',
    'The Queen moves **straight or diagonally**. Every move must capture a pawn, so plan ahead.':
      'La dama se mueve **en línea recta o en diagonal**. Cada jugada tiene que capturar un peón, así que planea antes.',
    'Collect the pawns diagonally': 'Recoge los peones en diagonal',
    'Good. **Diagonal** power.': 'Bien. Poder en **diagonal**.',
    'The Queen also moves diagonally, **like a Bishop**. Queen = Rook + Bishop.':
      'La dama también se mueve en diagonal, **como un alfil**. Dama = torre + alfil.',
    'The Queen moves **straight or diagonally**. Check the highlighted squares.':
      'La dama se mueve **en línea recta o en diagonal**. Mira las casillas resaltadas.',
    'Mix: every direction': 'Combínalo: todas las direcciones',
    "Any direction. **That's the Queen.**": 'Cualquier dirección. **Así es la dama.**',
    'Straight and diagonal, **every direction**. No piece does more.':
      'Recta y diagonal, **todas las direcciones**. Ninguna pieza hace más.',
    "The Queen's reign": 'El reinado de la dama',
    'The Queen starts in the corner. Guide her **across the board**. Every move must capture a pawn.':
      'La dama empieza en la esquina. Guíala **por el tablero**. Cada jugada tiene que capturar un peón.',
    'Onward, **Your Majesty**.': 'Adelante, **Majestad**.',
    "Up, down, sideways, diagonal. 👑 You've got the **most powerful piece** down.":
      'Arriba, abajo, de lado, en diagonal. 👑 Ya dominas la **pieza más poderosa**.',
    'The Queen moves **straight or diagonally**. Follow the arrows.':
      'La dama se mueve **en línea recta o en diagonal**. Sigue las flechas.',
    'Checkmate in one': 'Jaque mate en una',
    'Test time, real game. White to play and **checkmate in one**.':
      'Hora de la prueba, partida real. Juegan blancas y **dan jaque mate en una**.',
    'Checkmate. **Well spotted.**': 'Jaque mate. **Bien visto.**',
    "That's not a **Queen move**. Follow the arrows to where she can go.":
      'Esa no es una **jugada de dama**. Sigue las flechas hasta donde puede ir.',
    'Find the checkmate': 'Encuentra el jaque mate',
    'Black to move. Find **mate in one** with the Queen.':
      'Juegan negras. Encuentra el **mate en una** con la dama.',
    'Checkmate. The **Queen delivers**.': 'Jaque mate. La **dama cumple**.',
    "The Queen's triumph": 'El triunfo de la dama',
    'This is a real game. White to play, **checkmate in one**. Yes, really.':
      'Esta es una partida real. Juegan blancas, **jaque mate en una**. Sí, de verdad.',
    'Checkmate. 👑 **Queen lesson done.** See you tomorrow.':
      'Jaque mate. 👑 **Lección de la dama terminada.** Hasta mañana.',
    'You mastered the queen today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la dama. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 6
  'l1-d6-pawn': {
    'Pawn: Small but Mighty': 'Peón: pequeño pero poderoso',
    'The Pawn is the **only piece that can never move backward**. It also has a few **secret rules**. Here they are.':
      'El peón es la **única pieza que nunca puede retroceder**. Además tiene algunas **reglas secretas**. Aquí están.',
    'Move the pawn forward': 'Avanza el peón',
    "This pawn isn't on its starting square. Move it **forward**.":
      'Este peón no está en su casilla inicial. Muévelo **hacia delante**.',
    "Right. **One square forward** is the pawn's everyday move.":
      'Eso es. **Una casilla hacia delante** es la jugada de siempre del peón.',
    'Only **one square**. This pawn left its starting square, so the two-square bonus is gone.':
      'Solo **una casilla**. Este peón ya salió de su casilla inicial, así que el avance doble ya no vale.',
    'Pawn Movement': 'Cómo se mueve el peón',
    "The Pawn moves **straight ahead**. There's a twist, depending on where it stands.":
      'El peón avanza **recto hacia delante**. Hay un detalle, según dónde esté.',
    'Normally, it moves just **one square** forward': 'Normalmente avanza solo **una casilla**',
    'From its **starting square**, it gets a bonus: **one or two squares**, just this once':
      'Desde su **casilla inicial** tiene un extra: **una o dos casillas**, solo esa vez',
    "After that first move, it's **always one square** forever":
      'Después de esa primera jugada, **siempre una casilla**, para siempre',
    "Got it, let's go!": '¡Entendido, vamos!',
    'Use the bonus: jump two': 'Usa el extra: avanza dos',
    "This pawn hasn't moved yet. Jump it forward **two squares**.":
      'Este peón todavía no se ha movido. Avánzalo **dos casillas**.',
    'Two squares at once. That bonus works **only once**.':
      'Dos casillas de golpe. Ese extra funciona **solo una vez**.',
    'Jump **two squares**. This pawn is still on its starting square.':
      'Avanza **dos casillas**. Este peón sigue en su casilla inicial.',
    'Find the pawn that can move': 'Encuentra el peón que se puede mover',
    "Three pawns are stuck and can't move. Find the **free pawn** and move it.":
      'Tres peones están bloqueados y no se pueden mover. Encuentra el **peón libre** y muévelo.',
    'One square or two, both work. You found the **free pawn**.':
      'Una casilla o dos, las dos valen. Has encontrado el **peón libre**.',
    'This pawn is **blocked**: an enemy piece stands right in front of it. Try another pawn.':
      'Este peón está **bloqueado**: hay una pieza rival justo delante. Prueba con otro peón.',
    'Capture both pawns': 'Captura los dos peones',
    'Capture **diagonally** right, then diagonally left.':
      'Captura **en diagonal** a la derecha y luego en diagonal a la izquierda.',
    'Good. Now capture diagonally to the **other side**.':
      'Bien. Ahora captura en diagonal hacia el **otro lado**.',
    "Left and right, diagonally. That's the pawn's **only way to attack**.":
      'Izquierda y derecha, en diagonal. Es la **única forma de atacar** del peón.',
    "The Pawn can't capture straight ahead. It captures **diagonally**. Check the highlighted squares.":
      'El peón no captura hacia delante. Captura **en diagonal**. Mira las casillas resaltadas.',
    'How the Pawn Captures': 'Cómo captura el peón',
    'The Pawn moves straight, but **captures diagonally**.':
      'El peón avanza recto, pero **captura en diagonal**.',
    'It can capture **one square diagonally forward**, left or right':
      'Puede capturar **una casilla en diagonal hacia delante**, a la izquierda o a la derecha',
    'It can **never** capture straight ahead': '**Nunca** puede capturar hacia delante',
    'No target, no diagonal move. It steps diagonally **only onto an enemy piece**':
      'Sin objetivo, no hay jugada en diagonal. Solo va en diagonal **para capturar una pieza rival**',
    'Show me!': '¡Enséñamelo!',
    'Find the en passant capture': 'Encuentra la captura al paso',
    'A black pawn just jumped from h7 to h5. **Now or never**: only one of your pawns can capture it en passant. Which one?':
      'Un peón negro acaba de saltar de h7 a h5. **Ahora o nunca**: solo uno de tus peones puede capturarlo al paso. ¿Cuál?',
    "g5×h6. The pawn on h5 is gone and yours lands on h6. That's **en passant**, the strangest move in chess.":
      'g5×h6. El peón de h5 desaparece y el tuyo cae en h6. Eso es la **captura al paso**, la jugada más rara del ajedrez.',
    'This pawn is blocked. En passant only works for the pawn **right beside** the black pawn that just jumped.':
      'Este peón está bloqueado. La captura al paso solo vale para el peón que está **justo al lado** del peón negro que acaba de saltar.',
    'En Passant: the Secret Capture': 'Al paso: la captura secreta',
    "The pawn's strangest rule: a **capture nobody expects**.":
      'La regla más rara del peón: una **captura que nadie espera**.',
    'If an enemy pawn jumps **two squares** and lands right beside yours, you can capture it **as if it only moved one**':
      'Si un peón rival avanza **dos casillas** y cae justo al lado del tuyo, puedes capturarlo **como si solo hubiera avanzado una**',
    'You can only do this **immediately**, on your very next move':
      'Solo puedes hacerlo **de inmediato**, en tu siguiente jugada',
    'Wait even one move and the chance is **gone forever**':
      'Si esperas aunque sea una jugada, la oportunidad **desaparece para siempre**',
    'Got it!': '¡Entendido!',
    'Promote to a Queen': 'Corona dama',
    'The pawn is one step from transforming. Move it to the **last rank** and choose a Queen.':
      'El peón está a un paso de transformarse. Llévalo a la **última fila** y elige la dama.',
    'Pawn to Queen. ♟️→♛ From the **weakest piece to the strongest** in one move.':
      'De peón a dama. ♟️→♛ De la **pieza más débil a la más fuerte** en una sola jugada.',
    "Good, that's a legal move. Still, the **Queen** is always the strongest choice. Promote to a Queen.":
      'Bien, es una jugada legal. Aun así, la **dama** es siempre la opción más fuerte. Corona dama.',
    'The Pawn only moves forward. Get it to the **last rank**.':
      'El peón solo avanza. Llévalo a la **última fila**.',
    "Promotion: The Pawn's Transformation": 'Coronación: la transformación del peón',
    'When a pawn reaches the last rank, it **transforms** into a new piece.':
      'Cuando un peón llega a la última fila, se **transforma** en una pieza nueva.',
    'You can choose: **Queen**, Rook, Bishop, or Knight':
      'Puedes elegir: **dama**, torre, alfil o caballo',
    "⭐ Almost always choose the **Queen**. She's the most powerful":
      '⭐ Casi siempre elige la **dama**. Es la más poderosa',
    'This is how the weakest piece becomes the strongest, in a single move':
      'Así es como la pieza más débil se convierte en la más fuerte, en una sola jugada',
    "Let's try it!": '¡Vamos a probarlo!',
    'How far can it go?': '¿Hasta dónde puede llegar?',
    "Test time. Each puzzle checks one rule. This pawn isn't on e2. **How far** can it go?":
      'Hora de la prueba. Cada problema comprueba una regla. Este peón no está en e2. **¿Hasta dónde** puede llegar?',
    'Right. **One square.**': 'Eso es. **Una casilla.**',
    'This pawn is not on its starting square. The bonus only works from **e2 or e7**. From here, one square.':
      'Este peón no está en su casilla inicial. El extra solo vale desde **e2 o e7**. Desde aquí, una casilla.',
    'Find the capture': 'Encuentra la captura',
    'This pawn is blocked straight ahead. It can still **capture diagonally**.':
      'Este peón está bloqueado por delante. Aun así puede **capturar en diagonal**.',
    'Diagonal capture. The **only way** a pawn attacks.':
      'Captura en diagonal. La **única forma** en que ataca un peón.',
    "The Pawn can't capture straight ahead. Capturing is **always diagonal**.":
      'El peón no captura hacia delante. La captura es **siempre en diagonal**.',
    'En passant: now or never': 'Al paso: ahora o nunca',
    'The black pawn just jumped from e7 to e5. Your pawn on d5 is blocked. **En passant** is the only option.':
      'El peón negro acaba de saltar de e7 a e5. Tu peón de d5 está bloqueado. La **captura al paso** es la única opción.',
    'd5×e6. The black pawn disappears and yours lands behind it. **En passant**, caught in the act.':
      'd5×e6. El peón negro desaparece y el tuyo cae detrás de él. **Al paso**, pillado en el acto.',
    'd6 is blocked. Look at the black pawn on **e5**. It just jumped two squares.':
      'd6 está bloqueada. Mira el peón negro de **e5**. Acaba de avanzar dos casillas.',
    'One step from transformation': 'A un paso de la transformación',
    'The pawn is on d7, **one step** from becoming a Queen.':
      'El peón está en d7, a **un paso** de convertirse en dama.',
    'Promoted. ♟️ **Pawn lesson done.** See you tomorrow.':
      'Coronado. ♟️ **Lección del peón terminada.** Hasta mañana.',
    'The Pawn only moves forward. Get it to the **last rank** and choose your piece.':
      'El peón solo avanza. Llévalo a la **última fila** y elige tu pieza.',
    'You mastered the pawn today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el peón. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 7
  'l1-d7-history': {
    'The History of Chess': 'La historia del ajedrez',
    'Chess History Time': 'Hora de historia del ajedrez',
    'Meet the game itself. A few **facts from history**, then a quick **board challenge**.':
      'Conoce el propio juego. Algunos **datos de la historia** y luego un **reto rápido en el tablero**.',
    'Question 1: Origin of Chess': 'Pregunta 1: el origen del ajedrez',
    'Where did chess **originate**?': '¿Dónde **nació** el ajedrez?',
    China: 'China',
    Persia: 'Persia',
    India: 'India',
    Egypt: 'Egipto',
    'Chess traces back to **India**, where a game called **Chaturanga** appeared around the 6th century, during the Gupta Empire. From India it spread to Persia, then to the Arab world and Europe.':
      'El ajedrez viene de la **India**, donde un juego llamado **Chaturanga** apareció hacia el siglo VI, durante el Imperio Gupta. Desde la India se extendió a Persia, luego al mundo árabe y a Europa.',
    'Chess traces back to **India**, around the 6th century, as a game called Chaturanga.':
      'El ajedrez viene de la **India**, hacia el siglo VI, como un juego llamado Chaturanga.',
    'Question 2: Original Name': 'Pregunta 2: el nombre original',
    'What was chess **originally called**?': '¿Cómo se **llamaba originalmente** el ajedrez?',
    Chaturanga: 'Chaturanga',
    Vizier: 'Visir',
    Sultania: 'Sultania',
    Shahinshah: 'Shahinshah',
    'In Sanskrit, "chaturanga" means **"four divisions of the army"**: infantry, cavalry, elephants and chariots. Those were the first four types of pieces. Through Persia it reached the Arabs as **"shatranj"**, because Arabic has no "ch" or "ng" sounds.':
      'En sánscrito, "chaturanga" significa **"cuatro divisiones del ejército"**: infantería, caballería, elefantes y carros de guerra. Esos fueron los cuatro primeros tipos de piezas. A través de Persia llegó a los árabes como **"shatranj"**, porque el árabe no tiene los sonidos "ch" ni "ng".',
    '"Chaturanga" means **"four divisions of the army"** in Sanskrit.':
      '"Chaturanga" significa **"cuatro divisiones del ejército"** en sánscrito.',
    'Question 3: What Checkmate Really Means':
      'Pregunta 3: qué significa realmente jaque mate',
    'What does **"checkmate"** actually mean?': '¿Qué significa realmente **"jaque mate"**?',
    '"The king has escaped"': '"El rey ha escapado"',
    '"The king is trapped / has no way out"': '"El rey está atrapado / no tiene salida"',
    '"The king is captured"': '"El rey ha sido capturado"',
    '"The king changes places"': '"El rey cambia de sitio"',
    'It comes from the Persian **"Shah Mat"**: "shah" means king, "mat" means helpless, **trapped, with no escape**. People later read it as "the king is dead". The accurate meaning is a king with no way out. That\'s why the king is never actually captured: the game ends the moment there\'s no escape.':
      'Viene del persa **"Shah Mat"**: "shah" significa rey y "mat", indefenso, **atrapado, sin escapatoria**. Más tarde se interpretó como "el rey ha muerto". El significado exacto es un rey sin salida. Por eso el rey nunca llega a ser capturado: la partida termina en el momento en que no tiene escapatoria.',
    '"Shah Mat" means the king is **trapped, with no escape**. That\'s checkmate.':
      '"Shah Mat" significa que el rey está **atrapado, sin escapatoria**. Eso es jaque mate.',
    'Question 4: Number of Squares': 'Pregunta 4: número de casillas',
    'How many **squares** does a chessboard have?': '¿Cuántas **casillas** tiene un tablero de ajedrez?',
    'The board has 8 rows and 8 columns: 8×8 = **64 squares**, alternating light and dark.':
      'El tablero tiene 8 filas y 8 columnas: 8×8 = **64 casillas**, alternando claras y oscuras.',
    'The board has 8×8 = **64 squares**, alternating light and dark.':
      'El tablero tiene 8×8 = **64 casillas**, alternando claras y oscuras.',
    'Question 5: Number of Pieces': 'Pregunta 5: número de piezas',
    'How many **pieces** does each player start with?': '¿Con cuántas **piezas** empieza cada jugador?',
    'Each player starts with 8 pawns and 8 other pieces (2 rooks, 2 knights, 2 bishops, a queen and a king): **16 in total**.':
      'Cada jugador empieza con 8 peones y 8 piezas más (2 torres, 2 caballos, 2 alfiles, una dama y un rey): **16 en total**.',
    'Each player starts with **16 pieces**: 8 pawns and 8 others.':
      'Cada jugador empieza con **16 piezas**: 8 peones y 8 más.',
    'Question 6: Players in the Earliest Version': 'Pregunta 6: jugadores en la primera versión',
    'How many **players** took part when chess was first invented?':
      '¿Cuántos **jugadores** participaban cuando se inventó el ajedrez?',
    'The earliest known version in India, **Chaturaji** ("four kings"), was played by **four people**, each with an army, moves decided by dice. The two-player game came later.':
      'La versión más antigua conocida en la India, el **Chaturaji** ("cuatro reyes"), la jugaban **cuatro personas**, cada una con un ejército, y las jugadas se decidían con dados. El juego para dos llegó después.',
    'The earliest version, Chaturaji ("four kings"), was played by **four people** at once.':
      'La versión más antigua, el Chaturaji ("cuatro reyes"), la jugaban **cuatro personas** a la vez.',
    'Question 7: Correctly Set Up Board': 'Pregunta 7: tablero bien colocado',
    'The board is **set up correctly** when:': 'El tablero está **bien colocado** cuando:',
    "There's a light square in the bottom-left corner":
      'Hay una casilla clara en la esquina inferior izquierda',
    "There's a dark square in the bottom-left corner":
      'Hay una casilla oscura en la esquina inferior izquierda',
    "It doesn't matter, any square works": 'Da igual, cualquier casilla vale',
    'The queen is always on a dark square regardless of the corner':
      'La dama siempre está en una casilla oscura, sea cual sea la esquina',
    'The rule: **dark corner on the left**. Your bottom-left square must be dark. It stops the most common beginner mistake: a board set up backwards.':
      'La regla: **esquina oscura a la izquierda**. La casilla de tu esquina inferior izquierda tiene que ser oscura. Así evitas el error más común de principiante: el tablero colocado al revés.',
    'The rule to remember: **dark corner on the left**.':
      'La regla que hay que recordar: **esquina oscura a la izquierda**.',
    'Mark one row': 'Marca una fila',
    'Drag the Queen straight across the board, **same number** the whole way. From a1 to h1.':
      'Arrastra la dama en línea recta por el tablero, **con el mismo número** todo el camino. De a1 a h1.',
    "That's a **row**: 8 squares running left to right.":
      'Eso es una **fila**: 8 casillas de izquierda a derecha.',
    'A row runs left to right, all on the **same number**. Follow the arrow.':
      'Una fila va de izquierda a derecha, toda con el **mismo número**. Sigue la flecha.',
    'Row, File, Diagonal': 'Fila, columna, diagonal',
    'The board has **three basic lines**. Here they are.':
      'El tablero tiene **tres líneas básicas**. Aquí están.',
    '**Row (rank)**: 8 squares running left to right, numbered 1-8':
      '**Fila**: 8 casillas de izquierda a derecha, numeradas del 1 al 8',
    '**File**: 8 squares running bottom to top, labeled a-h':
      '**Columna**: 8 casillas de abajo arriba, marcadas de la a a la h',
    '**Diagonal**: same-colored squares running corner to corner':
      '**Diagonal**: casillas del mismo color, de esquina a esquina',
    "Let's try it": 'Vamos a probarlo',
    'Mark one file': 'Marca una columna',
    'Now drag the Queen straight up the board, **same letter** the whole way. From a1 to a8.':
      'Ahora arrastra la dama recto hacia arriba, **con la misma letra** todo el camino. De a1 a a8.',
    "That's a **file**: 8 squares running bottom to top, same letter.":
      'Eso es una **columna**: 8 casillas de abajo arriba, con la misma letra.',
    'A file runs up and down, all on the **same letter**. Follow the arrow.':
      'Una columna va de abajo arriba, toda con la **misma letra**. Sigue la flecha.',
    'Mark one diagonal': 'Marca una diagonal',
    'Last one. Drag the Queen along a diagonal: **corner to corner**, same-colored squares.':
      'La última. Arrastra la dama por una diagonal: **de esquina a esquina**, casillas del mismo color.',
    "That's a **diagonal**: same-colored squares, corner to corner.":
      'Eso es una **diagonal**: casillas del mismo color, de esquina a esquina.',
    'A diagonal cuts across the board, **corner to corner**. Follow the arrow.':
      'Una diagonal cruza el tablero, **de esquina a esquina**. Sigue la flecha.',
    'You mastered the history today. Come back tomorrow for the next lesson!':
      'Hoy has conocido la historia del ajedrez. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 8
  'l1-d8-piece-values': {
    'Piece Values': 'El valor de las piezas',
    "Chess has a little math in it. Simple math. Every piece has a **point value**, like a score, and you add them up. That tells you if a **trade is a good deal**. You guess each value, I tell you if you're right. 🎯":
      'El ajedrez tiene un poco de matemáticas. Matemáticas sencillas. Cada pieza tiene un **valor en puntos**, como un marcador, y los vas sumando. Así sabes si un **cambio es buen negocio**. Tú adivinas cada valor y yo te digo si aciertas. 🎯',
    'Chess mathematician': 'Genio de los números',
    'Nothing gets **past you**.': 'No se te **escapa nada**.',
    'Almost there': 'Casi lo tienes',
    "A bit more practice and it's **perfect**.": 'Un poco más de práctica y será **perfecto**.',
    'Good start': 'Buen comienzo',
    'Check the **table** one more time and try again.':
      'Revisa la **tabla** otra vez y vuelve a intentarlo.',
    'Not yet': 'Todavía no',
    'Piece values are easy to learn. Give it **another shot**.':
      'El valor de las piezas es fácil de aprender. **Inténtalo otra vez**.',
    'How much is a Pawn worth?': '¿Cuánto vale un peón?',
    'Start with the humblest piece: the **pawn**. ♟️ How much is one pawn worth?':
      'Empieza por la pieza más humilde: el **peón**. ♟️ ¿Cuánto vale un peón?',
    '0 points': '0 puntos',
    '1 point': '1 punto',
    '2 points': '2 puntos',
    '3 points': '3 puntos',
    '4 points': '4 puntos',
    '5 points': '5 puntos',
    '6 points': '6 puntos',
    '7 points': '7 puntos',
    '8 points': '8 puntos',
    '9 points': '9 puntos',
    '10 points': '10 puntos',
    '12 points': '12 puntos',
    'Correct. A pawn is worth **1 point**. Small, and you have 8 of them. Reach the other end and it **becomes a queen**. 👑':
      'Correcto. Un peón vale **1 punto**. Es pequeño, y tienes 8. Si llega al otro lado, **se convierte en dama**. 👑',
    "The pawn is the weakest piece: **1 point**. Don't underestimate it. You have 8, and they can become queens. 👑":
      'El peón es la pieza más débil: **1 punto**. No lo subestimes. Tienes 8, y pueden convertirse en damas. 👑',
    'A pawn is worth **1 point**. Small, and there are 8 of them.':
      'Un peón vale **1 punto**. Es pequeño, y hay 8.',
    'How much is a Knight worth?': '¿Cuánto vale un caballo?',
    'The **knight**. 🐴 It jumps in an L-shape and leaps over pieces. How much is it worth?':
      'El **caballo**. 🐴 Salta en L y pasa por encima de las piezas. ¿Cuánto vale?',
    "Correct. The knight is worth **3 points**. It's the only piece that **jumps over others**.":
      'Correcto. El caballo vale **3 puntos**. Es la única pieza que **salta por encima de las demás**.',
    'The knight is worth **3 points**. More than a pawn, less than a rook or queen. Its secret weapon: it **jumps over others**. 🐴':
      'El caballo vale **3 puntos**. Más que un peón, menos que una torre o una dama. Su arma secreta: **salta por encima de las demás**. 🐴',
    "The knight is worth **3 points**, and it's the only piece that jumps.":
      'El caballo vale **3 puntos**, y es la única pieza que salta.',
    'How much is a Bishop worth?': '¿Cuánto vale un alfil?',
    'The **bishop**. ⚡ It slides along diagonals, fast and far. How much is it worth?':
      'El **alfil**. ⚡ Se desliza por las diagonales, rápido y lejos. ¿Cuánto vale?',
    'Correct. The bishop is worth **3 points**, same as the knight. Same value, different style: the knight jumps, the bishop glides.':
      'Correcto. El alfil vale **3 puntos**, igual que el caballo. El mismo valor, distinto estilo: el caballo salta, el alfil se desliza.',
    'The bishop is worth **3 points**, same as the knight. They are "value twins": same score, different moves.':
      'El alfil vale **3 puntos**, igual que el caballo. Son "gemelos de valor": la misma puntuación, movimientos distintos.',
    'The bishop is worth **3 points**, same as the knight. The "value twins".':
      'El alfil vale **3 puntos**, igual que el caballo. Los "gemelos de valor".',
    'How much is a Rook worth?': '¿Cuánto vale una torre?',
    'The **rook**. 🏰 It controls entire rows and columns. How many points is it worth?':
      'La **torre**. 🏰 Controla filas y columnas enteras. ¿Cuántos puntos vale?',
    'Correct. The rook is worth **5 points**, more than a knight or bishop. Trade a knight for a rook and you **win the exchange**. ♜':
      'Correcto. La torre vale **5 puntos**, más que un caballo o un alfil. Si cambias un caballo por una torre, **ganas la calidad**. ♜',
    'The rook is worth **5 points**, more than a knight or bishop. Getting a rook for one of them is called **winning the exchange**. ♜':
      'La torre vale **5 puntos**, más que un caballo o un alfil. Conseguir una torre a cambio de uno de ellos se llama **ganar la calidad**. ♜',
    'The rook is worth **5 points**, more than a knight or bishop.':
      'La torre vale **5 puntos**, más que un caballo o un alfil.',
    'How much is the King worth?': '¿Cuánto vale el rey?',
    'The **king**. 👑 How much is it worth?': 'El **rey**. 👑 ¿Cuánto vale?',
    "No price. It's worth everything": 'No tiene precio. Lo vale todo',
    'Exactly. The king is **priceless**. ∞ Lose the king and you **lose the game**. It can never be traded. 👑':
      'Exacto. El rey **no tiene precio**. ∞ Si pierdes el rey, **pierdes la partida**. Nunca se puede cambiar. 👑',
    "The king has no point value. It's worth **∞**, because when the king falls, the **game is over**. It can fight, never be traded. 👑":
      'El rey no tiene valor en puntos. Vale **∞**, porque cuando cae el rey, **se acaba la partida**. Puede luchar, pero nunca se cambia. 👑',
    'The king is **priceless**. Lose it and you lose the game.':
      'El rey **no tiene precio**. Si lo pierdes, pierdes la partida.',
    'How much is the Queen worth?': '¿Cuánto vale la dama?',
    'Last one: the **queen**. ⭐ Any direction, any number of squares. How many points is she worth?':
      'La última: la **dama**. ⭐ Cualquier dirección, cualquier número de casillas. ¿Cuántos puntos vale?',
    "Correct. 🎉 The queen is worth **9 points**. That's nine pawns, almost two rooks, or three knights. That's why everyone **guards the queen**.":
      'Correcto. 🎉 La dama vale **9 puntos**. Son nueve peones, casi dos torres o tres caballos. Por eso todo el mundo **protege la dama**.',
    'The queen is worth **9 points**, the most of any piece. Lose her and you **lose 9 points** at once. 🛡️':
      'La dama vale **9 puntos**, más que cualquier otra pieza. Si la pierdes, **pierdes 9 puntos** de golpe. 🛡️',
    'The queen is worth **9 points**, the most of any piece.':
      'La dama vale **9 puntos**, más que cualquier otra pieza.',
    "Mixed Position 1: White's material": 'Posición mixta 1: el material de las blancas',
    'White has a rook and a bishop. Black has two knights. How many points does **white** have?':
      'Las blancas tienen una torre y un alfil. Las negras tienen dos caballos. ¿Cuántos puntos tienen las **blancas**?',
    'Correct. Rook (5) + Bishop (3) = **8 points** for white. ✅ Now black.':
      'Correcto. Torre (5) + Alfil (3) = **8 puntos** para las blancas. ✅ Ahora las negras.',
    "Rook = 5, Bishop = 3. Together that's **8 points**. Now black.":
      'Torre = 5, Alfil = 3. Juntos suman **8 puntos**. Ahora las negras.',
    'White has **8 points**: Rook (5) + Bishop (3).':
      'Las blancas tienen **8 puntos**: Torre (5) + Alfil (3).',
    'Piece Values: Quick Recap': 'El valor de las piezas: repaso rápido',
    'All values in one place. Next, the real challenge: **add it all up** on the board. 🧮':
      'Todos los valores en un solo sitio. Ahora, el reto de verdad: **sumarlo todo** en el tablero. 🧮',
    '♟️ **Pawn**: 1 point': '♟️ **Peón**: 1 punto',
    '🐴 **Knight**: 3 points': '🐴 **Caballo**: 3 puntos',
    '⚡ **Bishop**: 3 points': '⚡ **Alfil**: 3 puntos',
    '🏰 **Rook**: 5 points': '🏰 **Torre**: 5 puntos',
    '⭐ **Queen**: 9 points': '⭐ **Dama**: 9 puntos',
    '👑 **King**: ∞ (never traded)': '👑 **Rey**: ∞ (nunca se cambia)',
    Ready: '¡Vamos!',
    "Mixed Position 1: Black's material": 'Posición mixta 1: el material de las negras',
    "Black has **two knights**. What's the total?": 'Las negras tienen **dos caballos**. ¿Cuál es el total?',
    'Correct. Knight (3) + Knight (3) = **6 points** for black. ✅ White 8, black 6.':
      'Correcto. Caballo (3) + Caballo (3) = **6 puntos** para las negras. ✅ Blancas 8, negras 6.',
    'Knight + knight = 3 + 3 = **6 points** for black. White 8, black 6.':
      'Caballo + caballo = 3 + 3 = **6 puntos** para las negras. Blancas 8, negras 6.',
    'Black has **6 points**: Knight (3) + Knight (3).':
      'Las negras tienen **6 puntos**: Caballo (3) + Caballo (3).',
    'Mixed Position 1: Who is ahead?': 'Posición mixta 1: ¿quién va por delante?',
    'White has 8, black has 6. **Who is ahead?**':
      'Las blancas tienen 8 y las negras 6. **¿Quién va por delante?**',
    'White is winning': 'Las blancas van ganando',
    'Black is winning': 'Las negras van ganando',
    "It's equal": 'Están igualadas',
    'Correct. 🎉 White is **2 points ahead**. That is called a **material advantage**. ♟️':
      'Correcto. 🎉 Las blancas van **2 puntos por delante**. Eso se llama **ventaja material**. ♟️',
    'White 8, black 6. White is ahead by **2 points**: a material advantage. 🧮':
      'Blancas 8, negras 6. Las blancas van **2 puntos** por delante: una ventaja material. 🧮',
    'White is ahead by 2 points: a **material advantage**.':
      'Las blancas van 2 puntos por delante: una **ventaja material**.',
    "Mixed Position 2: Black's material": 'Posición mixta 2: el material de las negras',
    'Next position. 👀 White has a queen. Black has a rook and a bishop. How many points does **black** have?':
      'Siguiente posición. 👀 Las blancas tienen una dama. Las negras tienen una torre y un alfil. ¿Cuántos puntos tienen las **negras**?',
    'Correct. Rook (5) + Bishop (3) = **8 points** for black. ✅ Now white.':
      'Correcto. Torre (5) + Alfil (3) = **8 puntos** para las negras. ✅ Ahora las blancas.',
    'Rook (5) + Bishop (3) = **8 points** for black. Now white.':
      'Torre (5) + Alfil (3) = **8 puntos** para las negras. Ahora las blancas.',
    'Black has **8 points**: Rook (5) + Bishop (3).':
      'Las negras tienen **8 puntos**: Torre (5) + Alfil (3).',
    "Mixed Position 2: White's material": 'Posición mixta 2: el material de las blancas',
    'White only has a **queen**. How much is that worth?':
      'Las blancas solo tienen una **dama**. ¿Cuánto vale eso?',
    'Right. Queen = **9 points**. ✅ White 9, black 8. Close.':
      'Eso es. Dama = **9 puntos**. ✅ Blancas 9, negras 8. Muy igualado.',
    'Queen = **9 points**. White 9, black 8. Close.':
      'Dama = **9 puntos**. Blancas 9, negras 8. Muy igualado.',
    'White has **9 points**, all in the queen.': 'Las blancas tienen **9 puntos**, todos en la dama.',
    'Mixed Position 2: Who is ahead?': 'Posición mixta 2: ¿quién va por delante?',
    'White has 9, black has 8. **Who is ahead?**':
      'Las blancas tienen 9 y las negras 8. **¿Quién va por delante?**',
    "It's almost equal": 'Están casi igualadas',
    'Correct. White is ahead by **1 point**. Small, and real. A queen outweighs a **rook + bishop**. 👑':
      'Correcto. Las blancas van **1 punto** por delante. Poco, pero real. Una dama pesa más que **torre + alfil**. 👑',
    'White 9, black 8. White is ahead, barely. Queen (9) > Rook + Bishop (8). **1 point** is still an advantage.':
      'Blancas 9, negras 8. Las blancas van por delante, por poco. Dama (9) > Torre + Alfil (8). **1 punto** sigue siendo una ventaja.',
    'White is ahead by **1 point**. A queen edges out a rook + bishop.':
      'Las blancas van **1 punto** por delante. Una dama supera por poco a torre + alfil.',
    "Mixed Position 3: White's material": 'Posición mixta 3: el material de las blancas',
    "Last position, now with pawns. Each pawn is **1 point**. 🎯 White has a rook and two pawns. What's the total?":
      'Última posición, ahora con peones. Cada peón vale **1 punto**. 🎯 Las blancas tienen una torre y dos peones. ¿Cuál es el total?',
    'Correct. Rook (5) + Pawn (1) + Pawn (1) = **7 points**. ✅ Now black.':
      'Correcto. Torre (5) + Peón (1) + Peón (1) = **7 puntos**. ✅ Ahora las negras.',
    'Rook (5) + Pawn (1) + Pawn (1) = **7 points** for white. Now black.':
      'Torre (5) + Peón (1) + Peón (1) = **7 puntos** para las blancas. Ahora las negras.',
    'White has **7 points**: Rook (5) + Pawn (1) + Pawn (1).':
      'Las blancas tienen **7 puntos**: Torre (5) + Peón (1) + Peón (1).',
    "Mixed Position 3: Black's material": 'Posición mixta 3: el material de las negras',
    'Black only has **one pawn**. How much is that worth?':
      'Las negras solo tienen **un peón**. ¿Cuánto vale eso?',
    'Correct. One pawn = **1 point**. ✅ White 7, black 1.':
      'Correcto. Un peón = **1 punto**. ✅ Blancas 7, negras 1.',
    'One pawn = **1 point**. White 7, black 1.': 'Un peón = **1 punto**. Blancas 7, negras 1.',
    'Black has just **1 point**, a single pawn.': 'Las negras solo tienen **1 punto**, un único peón.',
    'Mixed Position 3: Who is ahead?': 'Posición mixta 3: ¿quién va por delante?',
    'White has 7, black has 1. **Who is ahead?**':
      'Las blancas tienen 7 y las negras 1. **¿Quién va por delante?**',
    'White is winning by a lot': 'Las blancas van ganando por mucho',
    'Correct. 🏆 White is **6 points** ahead. That is huge. In a real game, white almost always wins from here. The points tell you **who is ahead**, no guessing. 🧮':
      'Correcto. 🏆 Las blancas van **6 puntos** por delante. Es muchísimo. En una partida real, las blancas casi siempre ganan desde aquí. Los puntos te dicen **quién va por delante**, sin adivinar. 🧮',
    'White 7, black 1. White is winning **by a lot**: 6 points ahead. 🧮':
      'Blancas 7, negras 1. Las blancas van ganando **por mucho**: 6 puntos por delante. 🧮',
    "⭐ Piece values, done. Pawn = 1, Knight/Bishop = 3, Rook = 5, Queen = 9, King = ∞. Count both sides: more points means a **material advantage**. Chess isn't only math. **Position matters** too.":
      '⭐ El valor de las piezas, listo. Peón = 1, Caballo/Alfil = 3, Torre = 5, Dama = 9, Rey = ∞. Cuenta los dos bandos: más puntos significa **ventaja material**. El ajedrez no es solo matemáticas. **La posición también importa**.',
    'You mastered the piece values today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el valor de las piezas. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 9
  'l1-d9-checkmate-vs-stalemate': {
    'Checkmate vs Stalemate': 'Jaque mate frente a ahogado',
    'Checkmate or Stalemate?': '¿Jaque mate o ahogado?',
    'Two endings confuse beginners most: **Checkmate** and **Stalemate**. They look similar. One is a **win**, the other a **draw**. Real positions below.':
      'Hay dos finales que confunden mucho a los principiantes: el **jaque mate** y el **ahogado**. Se parecen. Uno es **victoria** y el otro, **tablas**. Abajo tienes posiciones reales.',
    'Is this Checkmate, Stalemate, or Neither?': '¿Esto es jaque mate, ahogado o ninguno de los dos?',
    "Look at Black's king on g8. Check **every square** it could move to before you decide.":
      'Mira el rey negro de g8. Revisa **cada casilla** a la que podría ir antes de decidir.',
    Checkmate: 'Jaque mate',
    Stalemate: 'Ahogado',
    Neither: 'Ninguno de los dos',
    "This is **Checkmate**. The rook on d8 checks the king on g8. f8 and h8 are covered by the same rook, and f7, g7, h7 are blocked by **Black's own pawns**. No escape, no block, no capture: game over.":
      'Esto es **jaque mate**. La torre de d8 da jaque al rey de g8. La misma torre controla f8 y h8, y f7, g7 y h7 están bloqueadas por **los propios peones negros**. Sin huida, sin tapar, sin capturar: se acabó la partida.',
    "Look at the king's **escape squares**. Are they all blocked or covered?":
      'Mira las **casillas de escape** del rey. ¿Están todas bloqueadas o controladas?',
    'This is **Checkmate**. The king had nowhere to go.':
      'Esto es **jaque mate**. El rey no tenía adónde ir.',
    'The white queen just moved right next to the black king. Can the king **capture it, block it, or run**?':
      'La dama blanca acaba de colocarse justo al lado del rey negro. ¿Puede el rey **capturarla, tapar o huir**?',
    "This is **Checkmate**. The queen on g7, protected by her king, gives check, and every square around the black king is covered. It's called the **Kiss of Death**: the queen sits right next to the king she mates.":
      'Esto es **jaque mate**. La dama de g7, protegida por su rey, da jaque, y todas las casillas alrededor del rey negro están controladas. Se llama el **beso de la muerte**: la dama se coloca justo al lado del rey al que da mate.',
    'Check every square around the black king. Is **even one** safe?':
      'Revisa cada casilla alrededor del rey negro. ¿Hay **al menos una** segura?',
    'This is **Checkmate**: the Kiss of Death pattern.':
      'Esto es **jaque mate**: el patrón del beso de la muerte.',
    "Look carefully. Is Black's king **in check** right now? Always check that first.":
      'Mira bien. ¿El rey negro está **en jaque** ahora mismo? Compruébalo siempre primero.',
    "This is **Stalemate**: a draw, not a win. Black's king is not in check and has no legal move. g8, g7 and h7 are all covered. No legal move and no check means an instant draw. It's the most common way winning players **throw away a win**.":
      'Esto es **ahogado**: tablas, no victoria. El rey negro no está en jaque y no tiene ninguna jugada legal. g8, g7 y h7 están todas controladas. Sin jugada legal y sin jaque, son tablas al instante. Es la forma más común de **tirar una victoria** cuando vas ganando.',
    'First: is the king **in check**? Then: does it have **any legal square**?':
      'Primero: ¿el rey está **en jaque**? Luego: ¿tiene **alguna casilla legal**?',
    'This is **Stalemate**: no check, no moves, a draw.':
      'Esto es **ahogado**: sin jaque, sin jugadas, tablas.',
    "Check **both** of Black's pieces, not just the king. Does either one have a legal move?":
      'Revisa **las dos** piezas negras, no solo el rey. ¿Alguna tiene una jugada legal?',
    "Also **Stalemate**. b7 and b8 are covered by White's king. a7 holds Black's own pawn, blocked by the pawn on a6. No check, no legal moves. In real games, **your own pawns** can trap your own king like this.":
      'También es **ahogado**. El rey blanco controla b7 y b8. En a7 está el propio peón negro, bloqueado por el peón de a6. Sin jaque, sin jugadas legales. En partidas reales, **tus propios peones** pueden atrapar a tu rey así.',
    'Look at every Black piece. Does the **pawn** have a move? Does the king?':
      'Mira cada pieza negra. ¿El **peón** tiene jugada? ¿Y el rey?',
    'This is **Stalemate**. The black pawn trapped its own king.':
      'Esto es **ahogado**. El peón negro atrapó a su propio rey.',
    'Part B: Play It': 'Parte B: juégalo',
    'Your turn. You get a position and **find the move yourself**.':
      'Te toca. Recibes una posición y **encuentras tú la jugada**.',
    'Find the checkmate': 'Encuentra el jaque mate',
    'Black to move. Find **checkmate in one**.': 'Juegan negras. Encuentra el **jaque mate en una**.',
    'Checkmate. The white king is boxed in by its own pawns, and your rook mates on the **back rank**.':
      'Jaque mate. El rey blanco está encerrado por sus propios peones, y tu torre da mate en la **última fila**.',
    "The pawns on f2, g2 and h2 aren't protection here. **They're a trap.** Which file is open for your rook?":
      'Los peones de f2, g2 y h2 aquí no protegen. **Son una trampa.** ¿Qué columna está abierta para tu torre?',
    "That's not **checkmate** yet. Try again.": 'Todavía no es **jaque mate**. Inténtalo otra vez.',
    'Find the stalemate': 'Encuentra el ahogado',
    'Heads up: stalemate turns a **winning position into a draw**. You learn it here so you can **avoid it**. White to move, way ahead in material. Find the queen move that would stalemate Black.':
      'Atención: el ahogado convierte una **posición ganada en tablas**. Lo aprendes aquí para **evitarlo**. Juegan blancas, con mucho material de ventaja. Encuentra la jugada de dama que dejaría ahogado al rey negro.',
    "That's Stalemate. No check, zero legal moves, instant draw. White was winning and this move **throws the win away**. Now you know the move to avoid.":
      'Eso es ahogado. Sin jaque, ninguna jugada legal, tablas al instante. Las blancas iban ganando y esta jugada **tira la victoria**. Ahora ya sabes qué jugada evitar.',
    'Stalemate = no legal moves and **no check**. Find the square where the queen covers **g7, g8 and h7** at once without giving check.':
      'Ahogado = ninguna jugada legal y **ningún jaque**. Encuentra la casilla desde la que la dama controla **g7, g8 y h7** a la vez sin dar jaque.',
    'Not a **stalemate** yet. Try again.': 'Todavía no es **ahogado**. Inténtalo otra vez.',
    'Checkmate, Stalemate, or Neither?': '¿Jaque mate, ahogado o ninguno de los dos?',
    'Black to move. Checkmate, Stalemate, or **Neither**?':
      'Juegan negras. ¿Jaque mate, ahogado o **ninguno de los dos**?',
    "Exactly. Black's king can go to **d8**. Not stuck, not in check. A normal position.":
      'Exacto. El rey negro puede ir a **d8**. No está atrapado ni en jaque. Una posición normal.',
    'Look again. Is the black king **in check**? Does it have anywhere to go?':
      'Vuelve a mirar. ¿El rey negro está **en jaque**? ¿Tiene adónde ir?',
    'Check the **d8** square.': 'Revisa la casilla **d8**.',
    "That's **Neither**. A normal, ongoing position.":
      'Es **ninguno de los dos**. Una posición normal, la partida sigue.',
    "Next one. **What's happening** here?": 'La siguiente. **¿Qué pasa** aquí?',
    'Correct. This is a **ladder mate**: two rooks climbing the board, cutting off the king rank by rank.':
      'Correcto. Esto es un **mate de la escalera**: dos torres subiendo por el tablero, cortando al rey fila a fila.',
    'Look at both rooks. One covers the **7th rank**, the other checks on the 8th. Any square left?':
      'Mira las dos torres. Una controla la **séptima fila** y la otra da jaque en la octava. ¿Queda alguna casilla?',
    'Count the squares next to the black king. **Who covers each one?**':
      'Cuenta las casillas junto al rey negro. **¿Quién controla cada una?**',
    "That's **Checkmate**: a ladder mate.": 'Es **jaque mate**: un mate de la escalera.',
    'Last one. The **trickiest** of the three.': 'La última. La **más traicionera** de las tres.',
    "Exactly. Black's king isn't in check, and every square is covered. A **draw**, even though White is clearly stronger.":
      'Exacto. El rey negro no está en jaque y todas las casillas están controladas. **Tablas**, aunque las blancas sean claramente más fuertes.',
    'Check first: is the king **in check**? If not, and it has no moves, what does that mean?':
      'Comprueba primero: ¿el rey está **en jaque**? Si no lo está y no tiene jugadas, ¿qué significa eso?',
    'Is the black king **in check** right now? Look closely.':
      '¿El rey negro está **en jaque** ahora mismo? Mira con atención.',
    'Checkmate is a **win**. Stalemate is a **draw**, no matter the material. Knowing the difference saves you points. See you next lesson.':
      'El jaque mate es **victoria**. El ahogado son **tablas**, da igual el material. Conocer la diferencia te ahorra puntos. Hasta la próxima lección.',
    'You mastered the checkmate vs stalemate today. Come back tomorrow for the next lesson!':
      'Hoy has aprendido la diferencia entre jaque mate y ahogado. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 10
  'l1-d10-checkmate-patterns': {
    'Checkmate Patterns': 'Patrones de jaque mate',
    "Checkmate **ends the game**: the king is in check and can't escape, block, or capture. Today, **5 different pieces** deliver it, even the smallest one.":
      'El jaque mate **termina la partida**: el rey está en jaque y no puede huir, tapar ni capturar. Hoy, **5 piezas distintas** dan el mate, incluso la más pequeña.',
    Start: 'Empezar',
    'Example 1: Queen & Rook': 'Ejemplo 1: dama y torre',
    "This is what checkmate looks like. The queen on e8 checks along the **back rank**, and the rook behind her means she **can't be captured**. f8 and h8 are covered, and Black's own pawns block the rest. No escape.":
      'Así es un jaque mate. La dama de e8 da jaque por la **última fila**, y la torre detrás de ella hace que **no se pueda capturar**. f8 y h8 están controladas, y los propios peones negros bloquean el resto. Sin salida.',
    "That's checkmate: **no escape, no block, no capture**. The king is never actually captured. The game ends right here.":
      'Eso es jaque mate: **sin huida, sin tapar, sin capturar**. El rey nunca llega a ser capturado. La partida termina justo aquí.',
    'Example 2: Ladder Mate': 'Ejemplo 2: mate de la escalera',
    "Now White's king is in trouble. The rook on b1 checks on the back rank, and the rook on a2 **seals off the escape**. Two rooks as a team. Checkmate.":
      'Ahora es el rey blanco el que está en apuros. La torre de b1 da jaque en la primera fila y la torre de a2 **cierra la huida**. Dos torres en equipo. Jaque mate.',
    'Two rooks, **ladder mate**. Textbook.': 'Dos torres, **mate de la escalera**. De manual.',
    'Find the checkmate: Queen': 'Encuentra el jaque mate: dama',
    'Your queen and king **team up** to trap the enemy king. Find mate in one.':
      'Tu dama y tu rey **forman equipo** para atrapar al rey rival. Encuentra el mate en una.',
    'Put your queen right next to the black king, on a square **your king protects**.':
      'Coloca tu dama justo al lado del rey negro, en una casilla que **proteja tu rey**.',
    "Qg7#. Your king on g6 protects the queen, so Black can't take her. Every square is covered. This is the **Kiss of Death**. You'll see it a lot.":
      'Qg7#. Tu rey de g6 protege la dama, así que las negras no pueden capturarla. Todas las casillas están controladas. Este es el **beso de la muerte**. Lo verás muchas veces.',
    "That's not checkmate. Give check so the king has **no escape at all**. There's more than one mate here.":
      'Eso no es jaque mate. Da un jaque que deje al rey **sin ninguna salida**. Aquí hay más de un mate.',
    'Qa8#. Your queen checks along the back rank and your king on g6 covers the rest. A clean **back-rank mate**.':
      'Qa8#. Tu dama da jaque por la última fila y tu rey de g6 cubre el resto. Un **mate del pasillo** limpio.',
    'Qb8#. Same idea, different square. The queen owns the back rank, your king seals the rest. **Back-rank mate**.':
      'Qb8#. La misma idea, otra casilla. La dama domina la última fila y tu rey cierra el resto. **Mate del pasillo**.',
    'Qc8#. Your queen checks on the back rank, your king on g6 covers every escape. **Back-rank mate**.':
      'Qc8#. Tu dama da jaque en la última fila y tu rey de g6 cubre todas las salidas. **Mate del pasillo**.',
    'Find the checkmate: Rook': 'Encuentra el jaque mate: torre',
    'A rook alone can mate too, if the king has **nowhere to hide**. Find mate in one.':
      'Una torre sola también puede dar mate si el rey no tiene **dónde esconderse**. Encuentra el mate en una.',
    "White's pawns on g2 and h2 trap their own king. Which file is **open** for your rook?":
      'Los peones blancos de g2 y h2 atrapan a su propio rey. ¿Qué columna está **abierta** para tu torre?',
    'Rb1#. The pawns on g2 and h2 look safe and **block their own king**. Your rook owns the back rank. This is a **back-rank mate**, one of the most common in chess.':
      'Rb1#. Los peones de g2 y h2 parecen seguros y **bloquean a su propio rey**. Tu torre domina su primera fila. Esto es un **mate del pasillo**, uno de los más comunes del ajedrez.',
    'Not **checkmate** yet. Try again.': 'Todavía no es **jaque mate**. Inténtalo otra vez.',
    'Find the checkmate: Knight': 'Encuentra el jaque mate: caballo',
    'Knights move like no other piece. Perfect for a **sneaky checkmate**. Find mate in one.':
      'Los caballos se mueven como ninguna otra pieza. Perfectos para un **jaque mate a traición**. Encuentra el mate en una.',
    "White's own rook and pawns surround the king. Does it have **any square**? Now find a knight check.":
      'La propia torre y los peones blancos rodean al rey. ¿Tiene **alguna casilla**? Ahora encuentra un jaque de caballo.',
    "Nf7#. This is a **smothered mate**. White's own pieces box the king in, and your knight alone finishes it. Nobody can capture the knight.":
      'Nf7#. Esto es un **mate de la coz**. Las propias piezas blancas encierran al rey y tu caballo lo remata solo. Nadie puede capturar el caballo.',
    "That's not **checkmate**. Try again.": 'Eso no es **jaque mate**. Inténtalo otra vez.',
    'Find the checkmate: Bishop': 'Encuentra el jaque mate: alfil',
    'Even a bishop, **diagonals only**, can deliver checkmate. Find mate in one.':
      'Incluso un alfil, **solo con diagonales**, puede dar jaque mate. Encuentra el mate en una.',
    'Your bishop can **capture a pawn and check** at the same time. Which pawn sits on its diagonal?':
      'Tu alfil puede **capturar un peón y dar jaque** a la vez. ¿Qué peón está en su diagonal?',
    "Bxg7#. The bishop captures and checks. Your king on f7 **protects it**, and h7 is blocked by Black's own pawn.":
      'Bxg7#. El alfil captura y da jaque. Tu rey de f7 **lo protege**, y h7 está bloqueada por el propio peón negro.',
    'Find the checkmate: Pawn': 'Encuentra el jaque mate: peón',
    'This one surprises everyone. Even a **pawn** can deliver checkmate. Find it.':
      'Este sorprende a todo el mundo. Incluso un **peón** puede dar jaque mate. Encuéntralo.',
    'Your pawn can **capture next to the black king**. What happens to the king after that?':
      'Tu peón puede **capturar junto al rey negro**. ¿Qué le pasa al rey después?',
    'cxb7#. The pawn captures and checks. Your king on c8 protects it and covers b8, and a7 is blocked. The **smallest piece** just delivered mate.':
      'cxb7#. El peón captura y da jaque. Tu rey de c8 lo protege y controla b8, y a7 está bloqueada. La **pieza más pequeña** acaba de dar mate.',
    'Bonus 1: Queen & Knight': 'Extra 1: dama y caballo',
    'Your queen and knight **combine** for a clean checkmate. Find it.':
      'Tu dama y tu caballo **se combinan** para un jaque mate limpio. Encuéntralo.',
    'Put your queen next to the black king, on a square **your knight defends**.':
      'Coloca tu dama junto al rey negro, en una casilla que **defienda tu caballo**.',
    "Qg7#. Your knight on e6 defends the queen, so the king can't take her. A classic **queen-and-knight** mate.":
      'Qg7#. Tu caballo de e6 defiende la dama, así que el rey no puede capturarla. Un mate clásico de **dama y caballo**.',
    'Qa8#. Queen on the back rank, knight covers g7, h7 is blocked. **Back-rank mate**.':
      'Qa8#. Dama en la última fila, el caballo controla g7 y h7 está bloqueada. **Mate del pasillo**.',
    'Qb8#. Same idea, different square. Queen on the back rank, knight covers g7. **Back-rank mate**.':
      'Qb8#. La misma idea, otra casilla. Dama en la última fila, el caballo controla g7. **Mate del pasillo**.',
    'Bonus 2: Rook & Bishop': 'Extra 2: torre y alfil',
    'This time your rook needs **help from the bishop**. Find the checkmate.':
      'Esta vez tu torre necesita **la ayuda del alfil**. Encuentra el jaque mate.',
    'Move your rook all the way up its file to the **back rank**.':
      'Sube tu torre por su columna hasta la **última fila**.',
    'Ra8#. The rook checks on the back rank and the bishop on h6 **covers g7**. Teamwork.':
      'Ra8#. La torre da jaque en la última fila y el alfil de h6 **controla g7**. Trabajo en equipo.',
    'Bonus 3: Epaulette Mate': 'Extra 3: mate de las charreteras',
    "Black's own rooks are about to become **the problem**. Find the checkmate.":
      'Las propias torres negras están a punto de convertirse en **el problema**. Encuentra el jaque mate.',
    'One queen square checks along the file and covers **both diagonals** next to the king at once.':
      'Hay una casilla desde la que la dama da jaque por la columna y controla **las dos diagonales** junto al rey a la vez.',
    "Qe6#. This is an **epaulette mate**. Black's own rooks block the sides, like epaulettes on a uniform, and your queen covers the rest.":
      'Qe6#. Esto es un **mate de las charreteras**. Las propias torres negras bloquean los lados, como las charreteras de un uniforme, y tu dama cubre el resto.',
    'You mastered the checkmate patterns today. Come back tomorrow for the next lesson!':
      'Hoy has dominado los patrones de jaque mate. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 11
  'l1-d11-meet-the-board': {
    'Meet the Chess Board': 'Conoce el tablero',
    'Meet the Board': 'Conoce el tablero',
    'Get to know the board itself: the **Kingside**, the **Queenside**, the **center**, and the lines every piece moves along.':
      'Conoce el propio tablero: el **flanco de rey**, el **flanco de dama**, el **centro** y las líneas por las que se mueve cada pieza.',
    'The Kingside': 'El flanco de rey',
    'This half, the e, f, g and h files, is the **Kingside**. Your king usually ends up here after castling.':
      'Esta mitad, las columnas e, f, g y h, es el **flanco de rey**. Tu rey suele acabar aquí después de enrocar.',
    "That's the **Kingside**: e, f, g, h.": 'Ese es el **flanco de rey**: e, f, g, h.',
    'The Queenside': 'El flanco de dama',
    "This half, a, b, c, d, is the **Queenside**. Castling here is a **long castle**: the king travels further. On the Kingside it's a **short castle**.":
      'Esta mitad, a, b, c, d, es el **flanco de dama**. Enrocar aquí es el **enroque largo**: el rey recorre más camino. En el flanco de rey es el **enroque corto**.',
    "That's the **Queenside**: a, b, c, d.": 'Ese es el **flanco de dama**: a, b, c, d.',
    'Good. **Next one.**': 'Bien. **El siguiente.**',
    'Mark the Center': 'Marca el centro',
    'Find the heart of the board: the **4 most important squares** in the center. To mark a square, **right-click** it on desktop or tap it on mobile.':
      'Encuentra el corazón del tablero: las **4 casillas más importantes** del centro. Para marcar una casilla, haz **clic derecho** en ella en el ordenador o tócala en el móvil.',
    'The center is **d4, d5, e4 and e5**. Control them and you control the board. Every strong opening fights for them.':
      'El centro es **d4, d5, e4 y e5**. Contrólalas y controlarás el tablero. Toda apertura fuerte lucha por ellas.',
    'These four, **d4, d5, e4, e5**, are the center. Control them, control the board.':
      'Estas cuatro, **d4, d5, e4, e5**, son el centro. Contrólalas y controlarás el tablero.',
    'Exactly: **d4, d5, e4, e5**. Control them and you control the board. Every strong opening fights for them.':
      'Exacto: **d4, d5, e4, e5**. Contrólalas y controlarás el tablero. Toda apertura fuerte lucha por ellas.',
    'Mark the Wide Center': 'Marca el centro ampliado',
    'The ring around the center matters too: the **wide center**. Same as before: right-click on desktop, tap on mobile. Mark it.':
      'El anillo alrededor del centro también importa: el **centro ampliado**. Igual que antes: clic derecho en el ordenador, tocar en el móvil. Márcalo.',
    'The wide center is this 16-square zone, **c3 to f6**. Pieces here have more room and more targets.':
      'El centro ampliado es esta zona de 16 casillas, **de c3 a f6**. Aquí las piezas tienen más espacio y más objetivos.',
    'This whole zone, **c3 to f6**, is the wide center. More space, more targets.':
      'Toda esta zona, **de c3 a f6**, es el centro ampliado. Más espacio, más objetivos.',
    'With the center, that makes a 16-square zone, **c3 to f6**. Pieces here have more room and more targets.':
      'Junto con el centro, forma una zona de 16 casillas, **de c3 a f6**. Aquí las piezas tienen más espacio y más objetivos.',
    'What kind of line is this?': '¿Qué tipo de línea es esta?',
    "Take a look. **What's drawn** here?": 'Echa un vistazo. **¿Qué hay dibujado** aquí?',
    'A Row': 'Una fila',
    'A File': 'Una columna',
    'A Diagonal': 'Una diagonal',
    'This is a **Row**, also called a rank: 8 squares side to side. The **back row** matters most: castling happens there, and so do the checkmates from Day 10.':
      'Esto es una **fila**: 8 casillas de lado a lado. La **fila de atrás** es la que más importa: ahí se enroca, y ahí ocurren también los jaques mate del día 10.',
    "That's a **Row** (rank): 8 squares side to side.":
      'Eso es una **fila**: 8 casillas de lado a lado.',
    'And **this one**?': '¿Y **esta**?',
    "This is a **Diagonal**. Bishops live here, it's the only line they move on. The queen uses diagonals too.":
      'Esto es una **diagonal**. Aquí viven los alfiles, es la única línea por la que se mueven. La dama también usa las diagonales.',
    "That's a **Diagonal**.": 'Eso es una **diagonal**.',
    "Last one. **What's this?**": 'La última. **¿Qué es esto?**',
    'This is a **File**. Rooks love files, especially **open files** with no pawns in the way. An open file for your rook is a big advantage.':
      'Esto es una **columna**. A las torres les encantan las columnas, sobre todo las **columnas abiertas**, sin peones en medio. Una columna abierta para tu torre es una gran ventaja.',
    "You've met the **whole board**: Kingside, Queenside, the center, and every line on it.":
      'Ya conoces **todo el tablero**: el flanco de rey, el flanco de dama, el centro y todas sus líneas.',
    'You mastered the the chess board today. Come back tomorrow for the next lesson!':
      'Hoy has conocido el tablero. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 12
  'l1-d12-checkmate-with-queen': {
    'Checkmate with Queen': 'Jaque mate con la dama',
    'King + Queen Checkmate': 'Mate de rey y dama',
    "Your queen is the strongest piece on the board. She still **can't mate alone**: she needs **her own king's help**. Today you learn how they work together.":
      'Tu dama es la pieza más fuerte del tablero. Aun así, **no puede dar mate sola**: necesita **la ayuda de su propio rey**. Hoy aprendes cómo trabajan juntos.',
    'Watch Out for Stalemate': 'Cuidado con el ahogado',
    "Remember this one? **Stalemate**, not checkmate. It's the most common way players ruin this ending. Rule: the king must **always have a legal move**, until the very last one.":
      '¿Te acuerdas de esta? **Ahogado**, no jaque mate. Es la forma más común de estropear este final. Regla: el rey tiene que tener **siempre una jugada legal**, hasta la última.',
    'That is **stalemate**: no legal move, no check.':
      'Eso es **ahogado**: ninguna jugada legal, ningún jaque.',
    'The Plan': 'El plan',
    "The plan: **box the king in** with your queen, a knight's move away so she's safe. Then **walk your king in** and finish together.":
      'El plan: **encierra al rey** con tu dama, a un salto de caballo de distancia para que esté a salvo. Luego **acerca tu rey** y remata con los dos.',
    'The plan: **box the king in**, then bring your king up.':
      'El plan: **encierra al rey** y luego acerca tu rey.',
    Ready: '¡Vamos!',
    'Bring It On': '¡Adelante!',
    "Practice time. I'll **guide every move**. Follow along.":
      'Hora de practicar. Te voy a **guiar en cada jugada**. Sígueme.',
    Start: 'Empezar',
    'Move 1: Box the King In': 'Jugada 1: encierra al rey',
    "The queen doesn't need to give check. She's **fencing in squares** around the king, not attacking him.":
      'La dama no necesita dar jaque. Está **cercando casillas** alrededor del rey, no atacándolo.',
    'The king has **one square** left. Always leave at least one legal square. **Zero means stalemate**, not checkmate.':
      'Al rey le queda **una casilla**. Déjale siempre al menos una casilla legal. **Cero significa ahogado**, no jaque mate.',
    "That's not the move. **Follow the arrow.**": 'Esa no es la jugada. **Sigue la flecha.**',
    'Move 2: Pack Him Into the Corner': 'Jugada 2: arrincónalo',
    'Qg5. Pack the king into the corner so he has **only one square**.':
      'Qg5. Arrincona al rey para que tenga **solo una casilla**.',
    'Remember this position. **This is your goal.** From here, bring up your king and help the queen deliver the **Kiss of Death**.':
      'Recuerda esta posición. **Este es tu objetivo.** Desde aquí, acerca tu rey y ayuda a la dama a dar el **beso de la muerte**.',
    'Move 3: Bring the King In': 'Jugada 3: acerca el rey',
    'Your turn. The only piece that can help the queen now is **your king**.':
      'Te toca. La única pieza que puede ayudar ahora a la dama es **tu rey**.',
    'Exactly. **King in place.**': 'Exacto. **Rey en su sitio.**',
    'Look where **your king** needs to go.': 'Mira adónde tiene que ir **tu rey**.',
    'Find the Checkmate': 'Encuentra el jaque mate',
    'Deliver the **Kiss of Death**.': 'Da el **beso de la muerte**.',
    'The **Kiss of Death**: the queen goes right in front of the king, protected by your king.':
      'El **beso de la muerte**: la dama se coloca justo delante del rey, protegida por tu rey.',
    "The **Kiss of Death**. The queen sits in front of the king, protected by yours. Checkmate. King and queen mate is a skill you'll use **in almost every game**.":
      'El **beso de la muerte**. La dama se coloca delante del rey, protegida por el tuyo. Jaque mate. El mate de rey y dama es una habilidad que usarás **en casi todas las partidas**.',
    'Not **checkmate** yet. Try again.': 'Todavía no es **jaque mate**. Inténtalo otra vez.',
    "That's checkmate. It's not the **Kiss of Death**, and that's the mate we're learning. Try again.":
      'Eso es jaque mate. Pero no es el **beso de la muerte**, y ese es el mate que estamos aprendiendo. Inténtalo otra vez.',
    "Qh5#. Different square, same idea: the queen checks, your king protects. King and queen mate, a skill you'll use **in almost every game**.":
      'Qh5#. Otra casilla, la misma idea: la dama da jaque y tu rey la protege. Mate de rey y dama, una habilidad que usarás **en casi todas las partidas**.',
    "Qh4#. The queen checks on the h-file, your king backs her up. King and queen mate, a skill you'll use **in almost every game**.":
      'Qh4#. La dama da jaque por la columna h y tu rey la respalda. Mate de rey y dama, una habilidad que usarás **en casi todas las partidas**.',
    'You mastered the checkmate with queen today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el jaque mate con la dama. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 13
  'l1-d13-openings': {
    'Openings: The Basics': 'Aperturas: lo básico',
    'Opening Basics': 'Lo básico de las aperturas',
    'The opening is the **first few moves** of a game, where both players set up their pieces. A good opening gets your pieces **ready to attack and defend** before the real fight.':
      'La apertura son las **primeras jugadas** de la partida, cuando los dos jugadores colocan sus piezas. Una buena apertura deja tus piezas **listas para atacar y defender** antes de la lucha de verdad.',
    'Principle 1 of 5: Control the Center': 'Principio 1 de 5: controla el centro',
    'The middle of the board, **d4, d5, e4, e5**, is the most valuable real estate. Both sides are already **fighting for it** after move 1.':
      'El centro del tablero, **d4, d5, e4, e5**, es el terreno más valioso. Los dos bandos ya **luchan por él** desde la primera jugada.',
    'Control the center: the fight for **d4, d5, e4, e5**.':
      'Controla el centro: la lucha por **d4, d5, e4, e5**.',
    'Principle 2 of 5: Develop Your Pieces': 'Principio 2 de 5: desarrolla tus piezas',
    'Bring your **knights and bishops out** before anything else. Both knights are already in the game here.':
      'Saca tus **caballos y alfiles** antes que nada. Aquí los dos caballos ya están en juego.',
    'Knights out first, **bishops next**.': 'Primero los caballos, **luego los alfiles**.',
    "Principle 3 of 5: Don't Move the Same Piece Twice":
      'Principio 3 de 5: no muevas la misma pieza dos veces',
    "Every knight and bishop here moved **exactly once**. That's why development is this far ahead.":
      'Cada caballo y cada alfil se ha movido aquí **una sola vez**. Por eso el desarrollo va tan adelantado.',
    'Four pieces developed, each moved **only once**.':
      'Cuatro piezas desarrolladas, cada una movida **una sola vez**.',
    'Principle 4 of 5: Castle Early': 'Principio 4 de 5: enroca pronto',
    'Get your **king to safety** as soon as you can. White just did: the king is tucked in the corner.':
      'Pon tu **rey a salvo** lo antes posible. Las blancas acaban de hacerlo: el rey está resguardado en la esquina.',
    'Castled. King **safe in the corner**.': 'Enroque hecho. Rey **a salvo en la esquina**.',
    'Principle 5 of 5: Keep Your Queen Home for Now':
      'Principio 5 de 5: deja la dama en casa de momento',
    "Bring the queen out too early and your opponent **attacks her and gains time**. White's queen hasn't moved yet. That's fine this early.":
      'Si sacas la dama demasiado pronto, tu rival **la ataca y gana tiempo**. La dama blanca todavía no se ha movido. Tan pronto, está bien así.',
    'Both queens still home. **No rush.**': 'Las dos damas siguen en casa. **Sin prisa.**',
    'Ready for Your First Opening?': '¿Vamos con tu primera apertura?',
    'Next: the **London System**, one of the simplest and most popular openings for White.':
      'A continuación: el **Sistema Londres**, una de las aperturas más sencillas y populares para las blancas.',
    'Time to see it **in action**.': 'Hora de verlo **en acción**.',
    'London System': 'Sistema Londres',
    'London S.': 'S. Londres',
    'Your First Opening: The London System': 'Tu primera apertura: el Sistema Londres',
    'Play it together. **Follow the arrow** for each move. I play Black.':
      'Juguémosla juntos. **Sigue la flecha** en cada jugada. Yo juego con negras.',
    "Follow the **London System's plan**.": 'Sigue el **plan del Sistema Londres**.',
    'You just played the **first 5 moves** of the London System.':
      'Acabas de jugar las **5 primeras jugadas** del Sistema Londres.',
    'You mastered the opening today. Come back tomorrow for the next lesson!':
      'Hoy has aprendido lo básico de las aperturas. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 14 - prva partija protiv Pawnyja
  'l1-d14-first-game': {
    'Game 1.0': 'Partida 1.0',
    'Your first game is complete! 🎉': '¡Has terminado tu primera partida! 🎉',
    'Meet Pawny': 'Conoce a Pawny',
    'Rated 100–300': 'Elo 100–300',
    'Time for your First game': 'Hora de tu primera partida',
    'All the lessons led here. Meet **Pawny**, your first opponent. Rated 100 to 300, still figuring out how bishops move. **Loses pieces for fun.** Perfect for a real first game.':
      'Todas las lecciones llevaban hasta aquí. Conoce a **Pawny**, tu primer rival. Elo de 100 a 300, todavía averiguando cómo se mueven los alfiles. **Pierde piezas por diversión.** Perfecto para una primera partida de verdad.',
    'Start Play': 'Empezar a jugar',
    'Your First Game': 'Tu primera partida',
    "Make your first move **whenever you're ready**.": 'Haz tu primera jugada **cuando quieras**.',
    "Interesting game. Your **first real match**, no puzzles, no hints. That's chess now.":
      'Partida interesante. Tu **primera partida de verdad**, sin problemas, sin pistas. Ahora sí, esto es ajedrez.',
    "I only just learned how bishops move. Don't tell anyone.":
      'Acabo de aprender cómo se mueven los alfiles. No se lo digas a nadie.',
    'This is the first game where nobody yells at me for hanging my queen.':
      'Es la primera partida en la que nadie me grita por dejarme la dama colgada.',
    "My last training partner resigned on move 3. You're already ahead of him.":
      'Mi último compañero de entrenamiento abandonó en la jugada 3. Ya vas por delante de él.',
    "I'm still counting squares in my head. Don't rush me.":
      'Todavía cuento las casillas de cabeza. No me metas prisa.',
    "Neither of us fully knows what we're doing. That's the fun part.":
      'Ninguno de los dos sabe del todo lo que hace. Ahí está la gracia.',
    "I'd castle now if I remembered which side.": 'Enrocaría ahora si me acordara de por qué lado.',
    "This is the longest I've survived all week.": 'Es lo máximo que he aguantado en toda la semana.',
    "Every move you make, I'm taking notes.": 'Con cada jugada tuya, tomo apuntes.',
    'Grandmasters probably started exactly like this. Probably.':
      'Los grandes maestros seguramente empezaron exactamente así. Seguramente.',
    'Still here. Still confused. Still fun.': 'Sigo aquí. Sigo perdido. Sigue siendo divertido.',
    "You've got more of a plan than I do.": 'Tú tienes más plan que yo.',
    "This board's seen worse games. Mine, mostly.":
      'Este tablero ha visto partidas peores. Las mías, sobre todo.',
    'I respect a player who thinks before moving. Unlike me.':
      'Respeto a quien piensa antes de mover. No como yo.',
    'Real chess feels different than the puzzles.':
      'El ajedrez de verdad se siente distinto a los problemas.',
    'Whatever happens next, this counts as your first real game.':
      'Pase lo que pase, esta cuenta como tu primera partida de verdad.',
    'Nice and steady.': 'Con calma y firmeza.',
    "You're reading the position well.": 'Estás leyendo bien la posición.',
    'That was a thoughtful choice.': 'Esa ha sido una elección muy pensada.',
    'Keep that rhythm going.': 'Mantén ese ritmo.',
    'Smart move.': 'Jugada inteligente.',
    "You're finding your footing fast.": 'Te estás soltando rápido.',
    "That's real progress.": 'Eso es progreso de verdad.',
    'Patient play like that pays off.': 'Jugar con esa paciencia da sus frutos.',
    "You're playing with real focus.": 'Estás jugando con mucha concentración.',
    'Nice instincts there.': 'Buen instinto ahí.',
    'Every move like that adds up.': 'Cada jugada así suma.',
    "You're getting the hang of this.": 'Le estás pillando el truco.',
    'Good sense on that one.': 'Buen criterio en esa.',
    "You're settling in nicely.": 'Te estás adaptando bien.',
    'That kind of focus wins games.': 'Esa concentración gana partidas.',
    'You mastered the first game today. Come back tomorrow for the next lesson!':
      'Hoy has jugado tu primera partida. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 15
  'l1-d15-castling-rules': {
    'Castling Rules: When You Can’t Castle': 'Reglas del enroque: cuándo no puedes enrocar',
    'Castling Rules': 'Reglas del enroque',
    "Castling isn't always allowed. First you'll learn **when you can't castle**. Then you'll use those rules to **stop your opponent from castling**.":
      'El enroque no siempre está permitido. Primero aprenderás **cuándo no puedes enrocar**. Luego usarás esas reglas para **impedir que tu rival enroque**.',
    'Position 1: The King Has Already Moved': 'Posición 1: el rey ya se ha movido',
    "White's king is on e2, not e1. Rule #1: once your king moves, even one square, **you lose the right to castle** for the rest of the game, even if it comes back to e1. No castling for White, either side.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'El rey blanco está en e2, no en e1. Regla n.º 1: en cuanto tu rey se mueve, aunque sea una casilla, **pierdes el derecho a enrocar** el resto de la partida, aunque vuelva a e1. Las blancas no pueden enrocar por ningún lado.\n\nDe momento **solo estamos aprendiendo**. Pronto lo probarás tú.',
    'The king moved. Castling rights are **gone for good**.':
      'El rey se ha movido. El derecho a enrocar **se ha perdido para siempre**.',
    'Position 2: One Rook Has Moved': 'Posición 2: una torre se ha movido',
    "White's queenside rook already stepped from a1 to b1. A rook move only costs castling **on that rook's side**. Queenside (O-O-O) is gone for both sides. Kingside (O-O) is still legal: the h1 rook and the king never moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'La torre blanca del flanco de dama ya pasó de a1 a b1. Mover una torre solo quita el enroque **por el lado de esa torre**. El enroque largo (O-O-O) se ha perdido para siempre. El enroque corto (O-O) sigue siendo legal: la torre de h1 y el rey nunca se han movido.\n\nDe momento **solo estamos aprendiendo**. Pronto lo probarás tú.',
    'Queenside rook moved. O-O-O is gone, **O-O is still fine**.':
      'La torre del flanco de dama se ha movido. O-O-O ya no vale, **O-O sigue valiendo**.',
    'Castle on the Side You Still Can': 'Enroca por el lado que aún puedes',
    'Castle on the side where castling is **still legal**.':
      'Enroca por el lado en el que el enroque **sigue siendo legal**.',
    'O-O. Castled **kingside**, the side you still had.':
      'O-O. Enroque **corto**, el lado que te quedaba.',
    "We want **the castle** here. Other moves aren't the point right now.":
      'Aquí queremos **el enroque**. Las demás jugadas no son lo que buscamos ahora.',
    'Position 3: The Other Rook Has Moved': 'Posición 3: la otra torre se ha movido',
    "Now the other rook: White moved it from h1 to g1 to support the pawn storm. Same rule, mirrored. O-O is gone because **that rook moved**. O-O-O is still fine: the a1 rook and the king haven't moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Ahora la otra torre: las blancas la llevaron de h1 a g1 para apoyar el avance de los peones. La misma regla, al revés. O-O ya no vale porque **esa torre se ha movido**. O-O-O sigue valiendo: la torre de a1 y el rey no se han movido.\n\nDe momento **solo estamos aprendiendo**. Pronto lo probarás tú.',
    'Kingside rook moved. O-O is gone, **O-O-O is still fine**.':
      'La torre del flanco de rey se ha movido. O-O ya no vale, **O-O-O sigue valiendo**.',
    "So, What's the Move?": 'Entonces, ¿cuál es la jugada?',
    'O-O-O. Castled **queenside**, the only side left.':
      'O-O-O. Enroque **largo**, el único lado que quedaba.',
    "We want **a castle** here. Other moves aren't the point right now.":
      'Aquí queremos **un enroque**. Las demás jugadas no son lo que buscamos ahora.',
    'Position 4: A Bishop Attacks the Crossing Square':
      'Posición 4: un alfil ataca la casilla de paso',
    "Having the right to castle isn't enough. The move must also be legal **right now**. The king can never cross a square that's **under attack**. Black's bishop covers f1, the square the king crosses to reach g1, so O-O is illegal this turn.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'No basta con tener derecho a enrocar. La jugada también tiene que ser legal **ahora mismo**. El rey nunca puede pasar por una casilla **atacada**. El alfil negro controla f1, la casilla por la que pasa el rey para llegar a g1, así que O-O es ilegal en este turno.\n\nDe momento **solo estamos aprendiendo**. Pronto lo probarás tú.',
    "f1 is attacked. The king **can't cross it**, so O-O is out.":
      'f1 está atacada. El rey **no puede pasar por ella**, así que O-O queda descartado.',
    'Position 5: A Queen Attacks the Landing Square':
      'Posición 5: una dama ataca la casilla de llegada',
    "Same idea, different square. Now g1 itself, where the king would land, is covered by the black queen on the g-file. **Landing square attacked** means no castling to that side, even with no check and no king move.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'La misma idea, otra casilla. Ahora es la propia g1, donde llegaría el rey, la que controla la dama negra desde la columna g. **Casilla de llegada atacada** significa que no hay enroque por ese lado, aunque no haya jaque y el rey no se haya movido.\n\nDe momento **solo estamos aprendiendo**. Pronto lo probarás tú.',
    'g1 is attacked. O-O is out, **O-O-O is still open**.':
      'g1 está atacada. O-O queda descartado, **O-O-O sigue siendo posible**.',
    'One Castle Is Still Possible Here': 'Aquí aún queda un enroque posible',
    'Find the castle that is **still legal**.': 'Encuentra el enroque que **sigue siendo legal**.',
    'O-O-O. The **queenside castle** was still legal.':
      'O-O-O. El **enroque largo** seguía siendo legal.',
    "Position 6: The Trick, an Attacked Square That Doesn't Matter":
      'Posición 6: el truco, una casilla atacada que no importa',
    "The part almost nobody knows. Castling is only blocked by **squares the king itself touches**: where it starts, every square it crosses, and where it lands. For Black's queenside castle that's e8, d8 and c8 only. b8 doesn't count: the rook passes it, the king never does.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'La parte que casi nadie conoce. Al enroque solo lo impiden las **casillas que toca el propio rey**: donde empieza, cada casilla por la que pasa y donde llega. En el enroque largo de las negras, son solo e8, d8 y c8. b8 no cuenta: la torre pasa por ella, el rey nunca.\n\nDe momento **solo estamos aprendiendo**. Pronto lo probarás tú.',
    'Only squares **the king itself touches** matter.':
      'Solo importan las casillas que **toca el propio rey**.',
    'So: Is Black’s Queenside Castle Still Legal Here, Even With White’s Queen Attacking b8?':
      'Entonces: ¿sigue siendo legal aquí el enroque largo de las negras, aunque la dama blanca ataque b8?',
    'Is Black’s queenside castle **still legal** here, with White’s queen on b1 attacking b8?':
      '¿El enroque largo de las negras **sigue siendo legal** aquí, con la dama blanca en b1 atacando b8?',
    Yes: 'Sí',
    No: 'No',
    'Check which squares **the king** actually touches.':
      'Comprueba qué casillas toca realmente **el rey**.',
    "Yes, it's legal. It doesn't look it. The queen attacks b8, a square the king **never crosses or lands on**, so it changes nothing. Only e8, d8 and c8 matter.":
      'Sí, es legal. No lo parece. La dama ataca b8, una casilla por la que el rey **nunca pasa ni a la que llega**, así que no cambia nada. Solo importan e8, d8 y c8.',
    'One More Thing to Remember': 'Una cosa más que recordar',
    "One more thing: castling is **a king move**. Over the board or online, you move the king two squares toward the rook. Never touch the rook first. That's the habit to build.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Una cosa más: el enroque es **una jugada de rey**. En el tablero o en línea, mueves el rey dos casillas hacia la torre. Nunca toques primero la torre. Ese es el hábito que hay que crear.\n\nDe momento **solo estamos aprendiendo**. Pronto lo probarás tú.',
    'Castling is always **a king move**, two squares toward the rook.':
      'El enroque es siempre **una jugada de rey**, dos casillas hacia la torre.',
    'Stop the Castle!': '¡Impide el enroque!',
    "Now flip it around: you're the one trying to **stop your opponent** from castling. Find the move.":
      'Ahora al revés: eres tú quien intenta **impedir que tu rival** enroque. Encuentra la jugada.',
    'Time to **take that option away** from your opponent.':
      'Hora de **quitarle esa opción** a tu rival.',
    "Let's Go": 'Vamos',
    'Puzzle 1: Cut It Off With a Bishop': 'Problema 1: córtalo con un alfil',
    'White to move. Black is ready to castle queenside. **Find the move** that stops it.':
      'Juegan blancas. Las negras están listas para el enroque largo. **Encuentra la jugada** que lo impide.',
    "Which diagonal from your bishop reaches **Black's back rank**?":
      '¿Qué diagonal de tu alfil llega a la **última fila de las negras**?',
    "Exactly. Bf5 **covers c8**, the king's landing square. No legal O-O-O for Black now.":
      'Exacto. Bf5 **controla c8**, la casilla de llegada del rey. Ahora las negras no tienen O-O-O legal.',
    "That doesn't **stop the castle**. Try again.": 'Eso no **impide el enroque**. Inténtalo otra vez.',
    'That stops the castle. It also leaves your bishop **stuck in the corner** for nothing. Find a square that does the same job.':
      'Eso impide el enroque. Pero también deja tu alfil **atascado en la esquina** para nada. Encuentra una casilla que haga el mismo trabajo.',
    'Ba6 also covers c8, same as Bf5, from a **much less useful square**.':
      'Ba6 también controla c8, igual que Bf5, desde una **casilla mucho menos útil**.',
    "Check. Black can't block or capture, so the king must move, and then queenside castling is **gone for good** (remember Position 1).":
      'Jaque. Las negras no pueden tapar ni capturar, así que el rey tiene que moverse, y entonces el enroque largo **se pierde para siempre** (recuerda la posición 1).',
    "Got it, Qh3 **covers c8**, the king's landing square. Same result, different square.":
      'Eso es, Qh3 **controla c8**, la casilla de llegada del rey. El mismo resultado, otra casilla.',
    "That works too. It's **check**, so the king has to move. And once the king moves, castling is **gone for good**.":
      'Eso también vale. Es **jaque**, así que el rey tiene que moverse. Y en cuanto el rey se mueve, el enroque **se pierde para siempre**.',
    "It's **check**, so no castling this turn. Your queen is **hanging**, though: Black takes it with bxc6.":
      'Es **jaque**, así que no hay enroque en este turno. Pero tu dama está **colgada**: las negras la capturan con bxc6.',
    'Puzzle 2: Cut It Off With a Queen': 'Problema 2: córtalo con la dama',
    'Same idea, bigger piece. **Find the queen move** that stops Black’s castle.':
      'La misma idea, una pieza más grande. **Encuentra la jugada de dama** que impide el enroque de las negras.',
    'Look at the diagonal from h4 or h3. Which back-rank square does it reach, and does **the king pass through it**?':
      'Mira la diagonal desde h4 o h3. ¿A qué casilla de la última fila llega, y **pasa el rey por ella**?',
    "Got it, Qh4 **hits d8**, the square the king has to pass through. Doesn't matter that c8 itself is totally safe.":
      'Eso es, Qh4 **ataca d8**, la casilla por la que tiene que pasar el rey. Da igual que c8 esté totalmente segura.',
    'Puzzle 3: Cut It Off With a Knight': 'Problema 3: córtalo con un caballo',
    'One more, with a knight. **Find the move** that stops Black’s kingside castle.':
      'Uno más, con un caballo. **Encuentra la jugada** que impide el enroque corto de las negras.',
    "Which knight move attacks a **dark square** right next to Black's king?":
      '¿Qué jugada de caballo ataca una **casilla oscura** justo al lado del rey negro?',
    "Ne6! It **attacks f8**, right in the king's path. No legal O-O for Black now.":
      '¡Ne6! **Ataca f8**, justo en el camino del rey. Ahora las negras no tienen O-O legal.',
    'Repeat Lesson': 'Repetir la lección',
    'You mastered the castling today. Come back tomorrow for the next lesson!':
      'Hoy has dominado las reglas del enroque. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 16
  'l1-d16-puzzle-time': {
    'Puzzle time!': '¡Hora de problemas!',
    '5 for 5.': '5 de 5.',
    'Puzzle Time!': '¡Hora de problemas!',
    'A puzzle is a chess position where you find the **best move** to win an advantage. This one is simple: one position, one move. Find the piece you can **take for free**. Tap it, then tap where it lands.':
      'Un problema es una posición de ajedrez en la que buscas la **mejor jugada** para ganar ventaja. Este es sencillo: una posición, una jugada. Encuentra la pieza que puedes **capturar gratis**. Pulsa tu pieza y luego la casilla adonde va.',
    'Start Puzzling!': '¡Empezar los problemas!',
    'White to play: take the free piece': 'Juegan blancas: captura la pieza gratis',
    'First one. Scan the board for anything **undefended**.':
      'El primero. Busca en el tablero algo **sin defensa**.',
    'Queen captured. **Nothing traded back.**': 'Dama capturada. **Nada a cambio.**',
    'Not that one. Something here is **hanging**. Look again.':
      'Esa no. Aquí hay algo **colgado**. Vuelve a mirar.',
    'Someone left their **queen** out in the open.': 'Alguien ha dejado su **dama** al descubierto.',
    "Same idea. Check what your **rook's file** actually covers.":
      'La misma idea. Comprueba qué controla de verdad la **columna de tu torre**.',
    'Rook takes **bishop**. On to the next.': 'La torre captura el **alfil**. Al siguiente.',
    'Not quite. Look at the **file** your rook sits on.':
      'Todavía no. Mira la **columna** en la que está tu torre.',
    "A **bishop** wandered onto your rook's line.": 'Un **alfil** se ha metido en la línea de tu torre.',
    'Longer reach this time. Follow the **diagonal** all the way.':
      'Esta vez más lejos. Sigue la **diagonal** hasta el final.',
    'All the way **across the board**.': 'Hasta el **otro lado del tablero**.',
    'Try again. Your bishop sees **further** than it looks.':
      'Inténtalo otra vez. Tu alfil ve **más lejos** de lo que parece.',
    'Check the **far corner** of that diagonal.': 'Mira la **esquina opuesta** de esa diagonal.',
    "Different piece, same question: **what's hanging?**":
      'Otra pieza, la misma pregunta: **¿qué está colgado?**',
    "Knight takes the **queen**. That's the whole move.":
      'El caballo captura la **dama**. Esa es toda la jugada.',
    "Not that move. Knights jump in an **L**. Check what's in range.":
      'Esa jugada no. Los caballos saltan en **L**. Mira qué tienes al alcance.',
    "Knights jump in an L. **Queens** don't always see it coming.":
      'Los caballos saltan en L. Las **damas** no siempre lo ven venir.',
    'Last one. Find the **free piece** and close it out.':
      'El último. Encuentra la **pieza gratis** y cierra la lección.',
    'Pawn does the work this time. Five puzzles, five pieces. Every one was **there for the taking**.':
      'Esta vez el peón hace el trabajo. Cinco problemas, cinco piezas. Todas estaban **ahí para cogerlas**.',
    'Not this time. Pawns only capture **to the side**.':
      'Esta vez no. Los peones solo capturan **en diagonal**.',
    "Pawns capture **sideways**, not straight. This one's ready.":
      'Los peones capturan **en diagonal**, no hacia delante. Este está listo.',
    'You mastered the puzzle solving today. Come back tomorrow for the next lesson!':
      'Hoy has practicado la resolución de problemas. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 17
  'l1-d17-two-rooks-checkmate': {
    'Two Rooks Checkmate': 'Jaque mate con dos torres',
    'Two rooks and a lone king. **No king support needed.** Two rooks, working together, force the king to the **edge of the board**.':
      'Dos torres y un rey solo. **No hace falta la ayuda del rey.** Dos torres, trabajando juntas, empujan al rey hasta el **borde del tablero**.',
    'Spread your rooks out': 'Separa tus torres',
    "The goal: **cut off** the opponent's king. Move the rook to shrink the king's space by **one more line**.":
      'El objetivo: **cortar** al rey rival. Mueve la torre para reducir el espacio del rey **una línea más**.',
    'Line your rooks up **side by side**, not on the same file. Stacked, they block each other. Spread out, they cover the whole board.':
      'Coloca tus torres **una al lado de la otra**, no en la misma columna. Apiladas, se estorban. Separadas, cubren todo el tablero.',
    'Not that one. **Spread the rooks out**, not on top of each other.':
      'Esa no. **Separa las torres**, no una encima de la otra.',
    'Got it!': '¡Entendido!',
    'Cut off, then check': 'Corta y luego da jaque',
    'Now the king is cut off. One rook holds it there, **the other delivers check**. Make the move.':
      'Ahora el rey está cortado. Una torre lo retiene ahí y **la otra da jaque**. Haz la jugada.',
    "One rook **cuts off a rank** so the king can't cross it. The other checks and **pushes the king back**.":
      'Una torre **corta una fila** para que el rey no pueda cruzarla. La otra da jaque y **hace retroceder al rey**.',
    'Not that one. **The other rook** delivers the check.': 'Esa no. **La otra torre** da el jaque.',
    'After every check, **the jobs swap**. The rook that just checked becomes the new cutoff. The other lines up the next check.':
      'Después de cada jaque, **se cambian los papeles**. La torre que acaba de dar jaque pasa a ser el nuevo corte. La otra prepara el siguiente jaque.',
    'Keep your distance': 'Mantén la distancia',
    'The king is closing in on your rook. Slide that rook **as far from the king as possible**, along the same rank.':
      'El rey se está acercando a tu torre. Desliza esa torre **lo más lejos posible del rey**, por la misma fila.',
    "Check too close and the king **captures your rook**. Keep the cutoff rook on the same rank, slid all the way across, **out of the king's reach**. Then you push it down another rank.":
      'Si das jaque demasiado cerca, el rey **captura tu torre**. Mantén la torre del corte en la misma fila, deslizada hasta el otro extremo, **fuera del alcance del rey**. Luego lo empujas una fila más.',
    'Not that one. Slide it all the way across the rank, **away from the king**.':
      'Esa no. Deslízala hasta el otro extremo de la fila, **lejos del rey**.',
    'Now finish it yourself. Same idea, **five moves to mate**.':
      'Ahora remata tú. La misma idea, **cinco jugadas hasta el mate**.',
    'Mate in 5: finish it yourself': 'Mate en 5: remata tú',
    'First, **cut off the king** when you can. Then split your rooks and **take turns checking**, all the way to mate.':
      'Primero, **corta al rey** cuando puedas. Luego separa las torres y **alterna los jaques** hasta el mate.',
    'That could work too. Learn the method that **always gets you there** first.':
      'Eso también podría funcionar. Aprende primero el método que **siempre te lleva al mate**.',
    "Ra5 cuts off rank 5. The king can't cross it. Fewer squares, no way back.":
      'Ra5 corta la quinta fila. El rey no puede cruzarla. Menos casillas, sin vuelta atrás.',
    "Rooks need room to move. Keep them off the same file, or they get in each other's way.":
      'Las torres necesitan espacio. No las pongas en la misma columna o se estorbarán.',
    'One rook holds the rank. The other checks. Same two jobs, every time.':
      'Una torre sujeta la fila. La otra da jaque. Los mismos dos papeles, siempre.',
    "Same idea, roles swapped. This rook checks now, that one holds the line. The king's running out of board.":
      'La misma idea, papeles cambiados. Ahora esta torre da jaque y aquella sujeta la línea. Al rey se le acaba el tablero.',
    'You can checkmate with **two rooks** now. Every time.':
      'Ya sabes dar jaque mate con **dos torres**. Siempre.',
    'Repeat lesson': 'Repetir la lección',
    'You mastered the two rooks today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el mate con dos torres. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 18 - druga partija protiv Pawnyja
  'l1-d18-second-game': {
    'Game 2.0': 'Partida 2.0',
    'Second game complete.': 'Segunda partida terminada.',
    'Pawny 2.0': 'Pawny 2.0',
    'Rated 150–350': 'Elo 150–350',
    'Time for Game 2': 'Hora de la partida 2',
    "You've covered a lot since your first game. Time to test it. Same Pawny, a little sharper this time. Rated **150 to 350**, and paying more attention. Let's see what stuck.":
      'Has aprendido mucho desde tu primera partida. Hora de ponerlo a prueba. El mismo Pawny, un poco más afilado esta vez. Elo de **150 a 350**, y prestando más atención. Veamos qué se te ha quedado.',
    Ready: '¡A jugar!',
    'Your Second Game': 'Tu segunda partida',
    "Make your first move **whenever you're ready**.": 'Haz tu primera jugada **cuando quieras**.',
    "Second **real game** down. Still no puzzles, still no hints. That's the part that counts.":
      'Segunda **partida de verdad** jugada. Todavía sin problemas, todavía sin pistas. Eso es lo que cuenta.',
    "I've been practicing since our last game. Don't get used to easy wins.":
      'He estado entrenando desde nuestra última partida. No te acostumbres a ganar fácil.',
    "Still can't tell you why the knight moves like that. Works though.":
      'Sigo sin saber explicarte por qué el caballo se mueve así. Pero funciona.',
    "This one's tighter than our first game. I think.": 'Esta está más reñida que la primera. Creo.',
    'I remember losing a piece right about here last time. Not today.':
      'Recuerdo haber perdido una pieza justo por aquí la última vez. Hoy no.',
    'Somebody taught me what a fork is. Watch out.':
      'Alguien me ha enseñado lo que es una horquilla. Cuidado.',
    'I used to hang my queen every game. Down to every other game now.':
      'Antes me dejaba la dama colgada en cada partida. Ahora solo en una de cada dos.',
    "You've gotten better since Game 1. Rude, honestly.":
      'Has mejorado desde la partida 1. Qué falta de respeto, la verdad.',
    'This is the part where I usually panic. Not yet.':
      'Esta es la parte en la que suelo entrar en pánico. Todavía no.',
    "I looked up 'good chess moves' before this game. Didn't help much.":
      "Busqué 'buenas jugadas de ajedrez' antes de esta partida. No ayudó mucho.",
    "Two games in and I still don't trust my own rooks.":
      'Dos partidas y sigo sin fiarme de mis propias torres.',
    "If I win this one, I'm retiring undefeated.": 'Si gano esta, me retiro invicto.',
    "You're playing like you've actually done the lessons.":
      'Juegas como si de verdad hubieras hecho las lecciones.',
    'I upgraded from clueless to slightly less clueless.':
      'He pasado de no tener ni idea a tener un poquito de idea.',
    "This board's seen one loss of mine already. Might see two.":
      'Este tablero ya ha visto una derrota mía. Puede que vea dos.',
    'Whatever happens, this one counts more than the first.':
      'Pase lo que pase, esta cuenta más que la primera.',
    'You mastered the second game today. Come back tomorrow for the next lesson!':
      'Hoy has jugado tu segunda partida. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 19
  'l1-d19-pawn-promotion': {
    'Pawn Promotion': 'Coronación del peón',
    'A pawn that reaches the last rank **becomes a queen**. Racing to promote, or **stopping the other side** from doing it, decides plenty of endgames. Two racing drills, two defending.':
      'Un peón que llega a la última fila **se convierte en dama**. Correr para coronar, o **impedir que el otro bando** lo haga, decide muchos finales. Dos ejercicios de carrera y dos de defensa.',
    'White to move: win the race': 'Juegan blancas: gana la carrera',
    'This looks like a real race. Who gets a queen first? **Move fast**.':
      'Parece una carrera de verdad. ¿Quién corona primero? **Date prisa**.',
    'You got there first. **Queen takes queen**, race won.':
      'Has llegado primero. **Dama captura dama**, carrera ganada.',
    "You have to be **fast** with your pawn. That's the only real way through.":
      'Tu peón tiene que ir **rápido**. Es el único camino de verdad.',
    'Black to move: win the race': 'Juegan negras: gana la carrera',
    'Your turn to race. **Push and promote** before White does.':
      'Te toca correr. **Avanza y corona** antes que las blancas.',
    'Queen takes queen. You **won the race**.': 'Dama captura dama. **Has ganado la carrera**.',
    'This is a pawn race. **Whoever queens first wins**.':
      'Es una carrera de peones. **Gana quien corone primero**.',
    'Black to move: catch the pawn': 'Juegan negras: alcanza el peón',
    "Stop. Don't just push blindly. Check if your king can **catch the pawn** first. Time to practice stopping a promotion.":
      'Para. No avances a ciegas. Comprueba primero si tu rey puede **alcanzar el peón**. Hora de practicar cómo impedir una coronación.',
    "You caught it. **That's a draw**. Your own pawn can't queen either, for the same reason.":
      'Lo has alcanzado. **Son tablas**. Tu propio peón tampoco puede coronar, por la misma razón.',
    "That doesn't keep you in the race. Try a square **closer to the pawn's path**.":
      'Así no sigues en la carrera. Prueba una casilla **más cerca del camino del peón**.',
    'White to move: catch the pawn': 'Juegan blancas: alcanza el peón',
    'Same idea, your turn to defend. **Catch the pawn** before it queens.':
      'La misma idea, te toca defender. **Alcanza el peón** antes de que corone.',
    'Pawn caught. You **stopped the promotion**.': 'Peón alcanzado. **Has impedido la coronación**.',
    "That doesn't get you **closer to the pawn**. Think again.":
      'Eso no te acerca **al peón**. Piénsalo otra vez.',
    'You are Pawn Promotion Master!': '¡Dominas la coronación!',
    'Repeat lesson': 'Repetir la lección',
    'You mastered the pawn promotion today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la coronación del peón. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 20
  'l1-d20-deliver-mate': {
    'Promote & Checkmate': 'Corona y da jaque mate',
    'Deliver Mate': 'Da el mate',
    'Time to deliver mate': 'Hora de dar el mate',
    "You know how to promote a pawn. Now finish the game. Race to a **queen** first, then **checkmate** the lone king with it. Stuck? Hint's got you.":
      'Ya sabes coronar un peón. Ahora termina la partida. Corre para conseguir primero una **dama** y luego da **jaque mate** con ella al rey solo. ¿Te has atascado? La Pista te ayuda.',
    "Let's Start": 'Empecemos',
    "Take it. **Queen for queen**, and you're up a whole board.":
      'Captura. **Dama por dama**, y el tablero es tuyo.',
    'White to move: win the race': 'Juegan blancas: gana la carrera',
    'Same idea as before. First queen wins the tempo. **Push**.':
      'La misma idea que antes. La primera dama gana el tiempo. **Avanza**.',
    "Now finish it. **Corner the king**. Hint's there if you want it.":
      'Ahora remata. **Arrincona al rey**. Tienes la Pista si la quieres.',
    'The only way to win this race: **push the pawn**.':
      'La única forma de ganar esta carrera: **avanzar el peón**.',
    Start: 'Empezar',
    'Bring your **king closer** to the enemy king. Any route works, as long as each step gets nearer.':
      'Acerca **tu rey** al rey rival. Vale cualquier camino, siempre que cada paso lo acerque más.',
    "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square.":
      'Cuidado, eso es **ahogado**. El rey no tiene jugada y no está en jaque. Déjale una casilla.',
    "Super, that's checkmate too. Today we're learning the **kiss of death**, though: queen right next to the king, guarded by yours.":
      'Genial, eso también es jaque mate. Pero hoy estamos aprendiendo el **beso de la muerte**: la dama justo al lado del rey, protegida por el tuyo.',
    "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square until the mate.":
      'Cuidado, eso es **ahogado**. El rey no tiene jugada y no está en jaque. Déjale una casilla hasta el mate.',
    "No check, just a wall. Rank 4 is closed. The king **can't come down**.":
      'Sin jaque, solo un muro. La cuarta fila está cerrada. El rey **no puede bajar**.',
    "The queen sits a **knight's jump** from the king. He's boxed in, a5 to d8.":
      'La dama se queda a un **salto de caballo** del rey. Está encerrado en la caja, de a5 a d8.',
    'Same trick, smaller box. Only **files a to c** left.':
      'El mismo truco, una caja más pequeña. Solo quedan las **columnas de la a a la c**.',
    'Two files left. Keep **shadowing** him.': 'Quedan dos columnas. Sigue **pegado** a él.',
    "He steps, you follow at a **knight's jump**.": 'Él da un paso y tú lo sigues a un **salto de caballo**.',
    "One file left. He's **on the edge**.": 'Queda una columna. Está **en el borde**.',
    "**REMEMBER THIS, IT MATTERS!** This is the picture you want for every queen mate. The king has just **2 squares**, a7 and a8. Always leave him at least one, or it's **stalemate**. Now it's your king's turn. **King up!**":
      '**¡RECUERDA ESTO, ES IMPORTANTE!** Esta es la imagen que quieres en todo mate de dama. Al rey solo le quedan **2 casillas**, a7 y a8. Déjale siempre al menos una, o será **ahogado**. Ahora le toca a tu rey. **¡Rey arriba!**',
    'The queen holds the box alone. Keep walking toward **c7**.':
      'La dama sujeta la caja sola. Sigue caminando hacia **c7**.',
    'Closer.': 'Más cerca.',
    'One more step.': 'Un paso más.',
    'Now the queen goes **right next to the king**, guarded by yours.':
      'Ahora la dama va **justo al lado del rey**, protegida por el tuyo.',
    'Checkmate with Queen + King': 'Jaque mate con dama + rey',
    'No checks. The queen **boxes the king in**, step by step. Then your king comes up.':
      'Sin jaques. La dama **encierra al rey en la caja**, paso a paso. Luego sube tu rey.',
    "Not that one. Follow the plan: **box first, no checks**, then bring your king. Hint's there.":
      'Esa no. Sigue el plan: **primero la caja, sin jaques**, y luego trae tu rey. Tienes la Pista.',
    'Checkmate. The **kiss of death**: queen next to the king, guarded by yours.':
      'Jaque mate. El **beso de la muerte**: la dama al lado del rey, protegida por el tuyo.',
    'Congrats! You just delivered a checkmate!': '¡Enhorabuena! ¡Acabas de dar jaque mate!',
    'Repeat lesson': 'Repetir la lección',
    'You mastered the checkmate today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el jaque mate. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 21
  'l1-d21-opposition': {
    'King Opposition': 'La oposición de reyes',
    Opposition: 'Oposición',
    "Two kings, **one empty square** between them. Whoever has to move first **gives ground**. That's what decides who promotes a pawn, or who's shut out for good.":
      'Dos reyes, **una casilla vacía** entre ellos. Quien tiene que mover primero **cede terreno**. Eso decide quién corona un peón, o quién se queda fuera para siempre.',
    'This is **opposition**. Kings facing off, one empty square between them, **same file or rank**. Whoever has to move gives ground. That lost ground is what lets a pawn slip through, or keeps one shut out for good.':
      'Esto es la **oposición**. Reyes frente a frente, con una casilla vacía entre ellos, **en la misma columna o fila**. Quien tiene que mover cede terreno. Ese terreno perdido es lo que deja pasar a un peón, o lo deja bloqueado para siempre.',
    'Opposition: **one square** between, same file or rank.':
      'Oposición: **una casilla** entre ellos, en la misma columna o fila.',
    'Got it!': '¡Entendido!',
    'Take the Opposition': 'Toma la oposición',
    'Play the move that takes the **opposition**.': 'Juega la jugada que toma la **oposición**.',
    "That's it. Same file, **one square gap**, black has to move next.":
      'Eso es. La misma columna, **una casilla de separación**, y ahora les toca mover a las negras.',
    'Not lined up yet. Same file or rank, **one square** between the kings.':
      'Todavía no están alineados. La misma columna o fila, **una casilla** entre los reyes.',
    'Diagonal Opposition': 'Oposición diagonal',
    "Opposition doesn't need to be in a straight line. **Same diagonal**, one square between them, works exactly the same way.":
      'La oposición no tiene por qué ser en línea recta. **En la misma diagonal**, con una casilla entre ellos, funciona exactamente igual.',
    'Opposition works on the **diagonal** too.': 'La oposición también funciona en **diagonal**.',
    'Find the Diagonal': 'Encuentra la diagonal',
    'Now find the **diagonal opposition**.': 'Ahora encuentra la **oposición diagonal**.',
    "Same idea, different angle. The gap's **on the diagonal** now. Black still has to give way.":
      'La misma idea, otro ángulo. Ahora la separación está **en la diagonal**. Las negras siguen teniendo que ceder.',
    'Not on the diagonal yet. Same distance from the corner square, **one gap** between the kings.':
      'Todavía no está en la diagonal. La misma distancia de la casilla de la esquina, **una casilla** entre los reyes.',
    "Good, that's the other kind of opposition. We need **the parallel one** here to keep the king out.":
      'Bien, ese es el otro tipo de oposición. Aquí necesitamos la **oposición paralela** para mantener al rey fuera.',
    "That still keeps the win, just not the opposition trick we're drilling. Try the move that **takes the opposition**.":
      'Eso sigue ganando, pero no es el truco de la oposición que estamos entrenando. Prueba la jugada que **toma la oposición**.',
    'Opposition Earns the Win': 'La oposición te da la victoria',
    "Here's why opposition actually matters! You've got the technique. Now use it: an extra pawn, and **opposition gets it home**.":
      '¡Aquí ves por qué importa de verdad la oposición! Ya tienes la técnica. Ahora úsala: un peón de más, y **la oposición lo lleva hasta el final**.',
    "The king can't get back in front of the pawn now. **Attack c8** next. That's the square your pawn needs to promote. **Play Kd7**.":
      'Ahora el rey no puede volver delante del peón. Lo siguiente: **ataca c8**. Es la casilla que necesita tu peón para coronar. **Juega Kd7**.',
    "Now there's a **clear path to promotion**. That's why opposition matters.":
      'Ahora hay un **camino libre hasta la coronación**. Por eso importa la oposición.',
    'That lets the king back in front of the pawn. Look for the move that **takes the opposition** instead.':
      'Así el rey vuelve delante del peón. Busca en su lugar la jugada que **toma la oposición**.',
    "Good, that's the other kind of opposition. We need **the parallel one** here.":
      'Bien, ese es el otro tipo de oposición. Aquí necesitamos la **oposición paralela**.',
    'Opposition Works Both Ways': 'La oposición funciona para los dos bandos',
    'Same idea, other side. Find the move that boots the white king **off d1**.':
      'La misma idea, desde el otro lado. Encuentra la jugada que echa al rey blanco **de d1**.',
    "Opposition doesn't care about color. Whoever takes it wins the tempo. **Attack d1** next. That's the square your pawn needs to promote. **Play Kc2**.":
      'A la oposición le da igual el color. Quien la toma gana el tiempo. Lo siguiente: **ataca d1**. Es la casilla que necesita tu peón para coronar. **Juega Kc2**.',
    'That lets the white king slip back. Look for the move that **takes the opposition** instead.':
      'Así el rey blanco se cuela de vuelta. Busca en su lugar la jugada que **toma la oposición**.',
    'Repeat lesson': 'Repetir la lección',
    'You mastered the opposition today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la oposición. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 22
  'l1-d22-material': {
    Material: 'Material',
    "What's a position evaluation?": '¿Qué es la valoración de una posición?',
    "Every position has a score. Part of that score is **material**: who's holding more piece value. Today you learn to count it. Get it right and **you'll know what to play for** before you make a move.":
      'Cada posición tiene una puntuación. Parte de esa puntuación es el **material**: quién tiene más valor en piezas. Hoy aprendes a contarlo. Si aciertas, **sabrás a qué jugar** antes de hacer una jugada.',
    'Who has the material advantage?': '¿Quién tiene ventaja material?',
    'Just pawns here. Count them.': 'Aquí solo hay peones. Cuéntalos.',
    White: 'Blancas',
    Black: 'Negras',
    "Count again. I'm not convinced Black's ahead there. **Pawn 1, knight 3, bishop 3, rook 5, queen 9.**":
      'Cuenta otra vez. No veo claro que las negras vayan por delante. **Peón 1, caballo 3, alfil 3, torre 5, dama 9.**',
    "Pawn: 1. Knight: 3. Bishop: 3. Rook: 5. Queen: 9. King: can't be traded. Now do the math. Simple math for you.":
      'Peón: 1. Caballo: 3. Alfil: 3. Torre: 5. Dama: 9. Rey: no se puede cambiar. Ahora haz la cuenta. Matemáticas sencillas para ti.',
    "That's the first read in every position, before a single move gets played. More material, you press it. Less material, you find another plan. This is where strategy starts.":
      'Es lo primero que se mira en cualquier posición, antes de hacer una sola jugada. Con más material, aprietas. Con menos, buscas otro plan. Aquí empieza la estrategia.',
    'Quick refresher': 'Repaso rápido',
    "Here's what each piece is **worth**:": 'Esto es lo que **vale** cada pieza:',
    '♙ Pawn: 1': '♙ Peón: 1',
    '♘ Knight: 3': '♘ Caballo: 3',
    '♗ Bishop: 3': '♗ Alfil: 3',
    '♖ Rook: 5': '♖ Torre: 5',
    '♕ Queen: 9': '♕ Dama: 9',
    "♔ King: ∞ (can't be traded)": '♔ Rey: ∞ (no se puede cambiar)',
    "Let's Start": 'Empecemos',
    'One knight makes the difference. Spot it?': 'Un caballo marca la diferencia. ¿Lo ves?',
    "Count again. I'm not convinced White's ahead there. **Pawn 1, knight 3, bishop 3, rook 5, queen 9.**":
      'Cuenta otra vez. No veo claro que las blancas vayan por delante. **Peón 1, caballo 3, alfil 3, torre 5, dama 9.**',
    'One rook says it all.': 'Una torre lo dice todo.',
    'One bishop tips the scale.': 'Un alfil inclina la balanza.',
    "Count the **rooks** first, this one's not close.": 'Cuenta primero las **torres**, esta no está reñida.',
    "Don't just scan the center, check **every square**.":
      'No mires solo el centro, revisa **todas las casillas**.',
    'A queen against two rooks. **Numbers over feelings**.':
      'Una dama contra dos torres. **Números, no impresiones**.',
    'Just **one extra pawn** can be the whole story.': 'Un solo **peón de más** puede decidirlo todo.',
    'Two bishops against one rook. **Add it up**.': 'Dos alfiles contra una torre. **Suma**.',
    'You count material now.': 'Ya sabes contar material.',
    'Repeat lesson': 'Repetir la lección',
    'You mastered the material today. Come back tomorrow for the next lesson!':
      'Hoy has aprendido a contar material. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 23
  'l1-d23-bridge': {
    'Learn & Quiz Time': 'Hora de aprender y del quiz',
    'Chess Essentials': 'Lo esencial del ajedrez',
    'Rule number 1: "Up material? Start trading."':
      'Regla número 1: "¿Tienes más material? Empieza a cambiar."',
    "Fewer pieces on the board favors the side that's already ahead. Trade knights, bishops, rooks, queens. **Keep your pawns**, they're your endgame plan.":
      'Menos piezas en el tablero favorecen a quien ya va por delante. Cambia caballos, alfiles, torres, damas. **Quédate con tus peones**, son tu plan para el final.',
    'Start quiz': 'Empezar el quiz',
    'Question 1 of 10': 'Pregunta 1 de 10',
    "You're **ahead in material**. What's usually the smart plan?":
      'Tienes **ventaja material**. ¿Cuál suele ser el plan inteligente?',
    'Trade pieces, keep your pawns': 'Cambiar piezas y quedarte con los peones',
    'Trade pawns, keep your pieces': 'Cambiar peones y quedarte con las piezas',
    'Avoid every trade': 'Evitar todos los cambios',
    "That's it.": 'Eso es.',
    'Right.': 'Correcto.',
    "That's the one.": 'Esa es.',
    "Here's **how you did**.": 'Así **te ha ido**.',
    'Question 2 of 10': 'Pregunta 2 de 10',
    'When does the king become a **fighting piece**?':
      '¿Cuándo se convierte el rey en una **pieza de combate**?',
    'The opening': 'En la apertura',
    'The middlegame': 'En el medio juego',
    'The endgame': 'En el final',
    'Quick refresher': 'Repaso rápido',
    "Here's what each piece is **worth**:": 'Esto es lo que **vale** cada pieza:',
    '♙ Pawn: 1': '♙ Peón: 1',
    '♘ Knight: 3': '♘ Caballo: 3',
    '♗ Bishop: 3': '♗ Alfil: 3',
    '♖ Rook: 5': '♖ Torre: 5',
    '♕ Queen: 9': '♕ Dama: 9',
    "♔ King: ∞ (can't be traded)": '♔ Rey: ∞ (no se puede cambiar)',
    'Question 3 of 10': 'Pregunta 3 de 10',
    'Which piece is **worth the most**?': '¿Qué pieza **vale más**?',
    Rook: 'Torre',
    Queen: 'Dama',
    Bishop: 'Alfil',
    'Question 4 of 10': 'Pregunta 4 de 10',
    'Where did chess **originally come from**?': '¿De dónde **viene originalmente** el ajedrez?',
    India: 'India',
    Italy: 'Italia',
    China: 'China',
    'Question 5 of 10': 'Pregunta 5 de 10',
    'What do we call the rows that go **from 1 to 8** on the board?':
      '¿Cómo se llaman las líneas numeradas **del 1 al 8** en el tablero?',
    Files: 'Columnas',
    Ranks: 'Filas',
    Diagonals: 'Diagonales',
    'Question 6 of 10': 'Pregunta 6 de 10',
    'Which phase comes **right after the opening**?': '¿Qué fase llega **justo después de la apertura**?',
    Endgame: 'Final',
    Middlegame: 'Medio juego',
    Checkmate: 'Jaque mate',
    'Question 7 of 10': 'Pregunta 7 de 10',
    "What's it called when your pawn **reaches the last rank** and becomes a queen?":
      '¿Cómo se llama cuando tu peón **llega a la última fila** y se convierte en dama?',
    'En passant': 'Captura al paso',
    Castling: 'Enroque',
    Promotion: 'Coronación',
    'Castling: yes or no': 'Enroque: sí o no',
    "You can castle if **neither the king nor that rook has moved**, nothing sits between them, and the king isn't in check, doesn't pass through check, and doesn't land in check. Break any of those, it's off the table.":
      'Puedes enrocar si **ni el rey ni esa torre se han movido**, no hay nada entre ellos, y el rey no está en jaque, no pasa por una casilla atacada y no termina en jaque. Si falla cualquiera de estas condiciones, no hay enroque.',
    'Question 8 of 10': 'Pregunta 8 de 10',
    "You **can't castle** if...": '**No puedes enrocar** si...',
    'Your king has already moved': 'Tu rey ya se ha movido',
    'Your bishop already moved.': 'Tu alfil ya se ha movido.',
    'You have more pawns than your opponent': 'Tienes más peones que tu rival',
    'Question 9 of 10': 'Pregunta 9 de 10',
    'How many **squares** are on a chessboard?': '¿Cuántas **casillas** tiene un tablero de ajedrez?',
    'Question 10 of 10': 'Pregunta 10 de 10',
    'How many **pawns** does each player start with?': '¿Con cuántos **peones** empieza cada jugador?',
    'Absolute genius': 'Genialidad absoluta',
    'Absolute genius! Total chess mastery, **not a single wrong answer**!':
      '¡Genialidad absoluta! Dominio total del ajedrez, ¡**ni una sola respuesta incorrecta**!',
    'So close': 'Casi',
    'So close! Just **one wrong answer** kept you from ultimate chess glory.':
      '¡Casi! Solo **una respuesta incorrecta** te ha separado de la gloria ajedrecística.',
    'Sharp mind': 'Mente afilada',
    "Sharp mind! That's a **serious display** of chess knowledge.":
      '¡Mente afilada! Eso es una **demostración seria** de conocimientos de ajedrez.',
    'Solid score': 'Puntuación sólida',
    'Solid score! You clearly **know your chess stuff**, almost impressed!':
      '¡Puntuación sólida! Está claro que **sabes de ajedrez**, ¡casi me impresionas!',
    'Not bad': 'Nada mal',
    'Not bad! Your chess brain is definitely **starting to kick in**.':
      '¡Nada mal! Tu cerebro ajedrecístico ya está **empezando a funcionar**.',
    'Halfway there': 'A medio camino',
    'Halfway there! Average score, yet we both know you can **push higher**.':
      '¡A medio camino! Una puntuación normalita, pero los dos sabemos que puedes **llegar más alto**.',
    Ouch: 'Ay',
    'Not a total disaster, yet your chess IQ is taking a hit. **Try again!**':
      'No es un desastre total, pero tu cociente ajedrecístico se ha llevado un golpe. **¡Inténtalo otra vez!**',
    'Keep practicing': 'Sigue practicando',
    'Chess trivia is tough, yet you can definitely **do better** than this!':
      'Las preguntas de ajedrez son difíciles, ¡pero seguro que puedes **hacerlo mejor**!',
    'Needs work': 'Hay que mejorar',
    "Well, at least it's not a 1/10... barely! **Hit retry** and test your brain again.":
      'Bueno, al menos no es un 1/10... ¡por poco! **Vuelve a intentarlo** y pon a prueba tu cerebro otra vez.',
    'Back to the books': 'Vuelta a los libros',
    'Ouch! Did you guess every answer with your eyes closed? Time to **open the books**!':
      '¡Ay! ¿Has contestado todo con los ojos cerrados? ¡Hora de **abrir los libros**!',
    'Repeat Quiz': 'Repetir el quiz',
    'You mastered the chess essentials today. Come back tomorrow for the next lesson!':
      'Hoy has repasado lo esencial del ajedrez. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 24 - treca partija protiv Pawnyja
  'l1-d24-third-game': {
    'Game 3.0': 'Partida 3.0',
    'Third game complete.': 'Tercera partida terminada.',
    'Pawny 3.0': 'Pawny 3.0',
    'Rated 200–400': 'Elo 200–400',
    'Time for Game 3': 'Hora de la partida 3',
    "Two games down against Pawny. This is the third, and **the sharpest yet**. Rated **200 to 400**. Let's see how close this one really is.":
      'Dos partidas jugadas contra Pawny. Esta es la tercera, y **la más afilada hasta ahora**. Elo de **200 a 400**. Veamos lo reñida que está esta de verdad.',
    Ready: '¡A jugar!',
    'Game 3': 'Partida 3',
    "Make your first move **whenever you're ready**.": 'Haz tu primera jugada **cuando quieras**.',
    "Third real game down. Still no puzzles, still no hints. **Three in a row** now, that's the part that counts.":
      'Tercera partida de verdad jugada. Todavía sin problemas, todavía sin pistas. **Tres seguidas** ya, eso es lo que cuenta.',
    "Third game. I'm basically a veteran now.": 'Tercera partida. Ya soy prácticamente un veterano.',
    'I actually knew that opening had a name this time.':
      'Esta vez sí sabía que esa apertura tenía nombre.',
    "Two games taught me a few things. Let's see if I actually learned them.":
      'Dos partidas me han enseñado algunas cosas. Veamos si las he aprendido de verdad.',
    "I still count on my fingers sometimes. Don't judge.":
      'A veces todavía cuento con los dedos. No me juzgues.',
    'This one I actually prepared for. Barely.': 'Para esta hasta me he preparado. Más o menos.',
    "Whatever the score is between us, today's the one that matters.":
      'Vaya como vaya el marcador entre nosotros, la de hoy es la que importa.',
    'Someone told me castling early is good. I did it. Feels weird.':
      'Alguien me dijo que enrocar pronto es bueno. Lo he hecho. Se siente raro.',
    "I've stopped hanging my queen in move ten. Progress.":
      'Ya no me dejo la dama colgada en la jugada diez. Progreso.',
    "I've watched two of my own games back. Learned more than I expected.":
      'He vuelto a ver dos de mis partidas. He aprendido más de lo que esperaba.',
    "This board doesn't scare me anymore. The position still does.":
      'Este tablero ya no me asusta. La posición todavía sí.',
    "I know what a fork is now. Doesn't mean I can dodge one.":
      'Ya sé lo que es una horquilla. Eso no significa que sepa esquivarla.',
    'Third game, same nerves, slightly better math.':
      'Tercera partida, los mismos nervios, las cuentas un poco mejor.',
    "If this one goes sideways, I'm blaming the opening.":
      'Si esta se tuerce, la culpa es de la apertura.',
    "I've read about the endgame. Reading and playing are different things.":
      'He leído sobre los finales. Leer y jugar son cosas distintas.',
    "Two games made me stubborn, not smart. Let's go.":
      'Dos partidas me han vuelto cabezota, no listo. Vamos.',
    'You mastered the third game today. Come back tomorrow for the next lesson!':
      'Hoy has jugado tu tercera partida. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 25
  'l1-d25-mate-in-one': {
    'Checkmate in One with the Queen': 'Jaque mate en una con la dama',
    '5 for 5.': '5 de 5.',
    'Mate in One': 'Mate en una',
    'Mate in one': 'Mate en una',
    "Five positions, **one move each**. Your job: **find checkmate**. Tap the piece, then tap the square it mates from. Stuck? The hint's always there.":
      'Cinco posiciones, **una jugada cada una**. Tu tarea: **encontrar el jaque mate**. Pulsa la pieza y luego la casilla desde la que da mate. ¿Te has atascado? La Pista siempre está ahí.',
    'Deliver Mate!': '¡Da el mate!',
    'Queen mates on the back rank': 'La dama da mate en la última fila',
    'Find the move that ends it. **His own pawns** are in the way.':
      'Encuentra la jugada que lo termina. **Sus propios peones** le estorban.',
    "King's **out of moves**. Mate.": 'El rey se ha quedado **sin jugadas**. Mate.',
    "Not yet. Look at what's **blocking his own escape**.":
      'Todavía no. Mira qué **le bloquea su propia huida**.',
    'His pawns never left home. Now they\'re the trap. Check the **back rank**.':
      'Sus peones nunca salieron de casa. Ahora son la trampa. Mira la **última fila**.',
    'Queen mates with knight support': 'La dama da mate con apoyo del caballo',
    "One move. Your knight's **already helping**.": 'Una jugada. Tu caballo **ya está ayudando**.',
    "Not one square left. **That's mate.**": 'No queda ni una casilla. **Eso es mate.**',
    'Not that square. The **knight** already covers one side.':
      'Esa casilla no. El **caballo** ya controla un lado.',
    'The knight already covers his escape. Find the **queen move** that finishes it.':
      'El caballo ya le controla la huida. Encuentra la **jugada de dama** que lo remata.',
    'Queen and bishop mate': 'Mate de dama y alfil',
    "One move finishes this. Your bishop's **lined up**.":
      'Una jugada lo termina. Tu alfil **ya está alineado**.',
    'Queen and bishop **close the door**. Mate.': 'Dama y alfil **cierran la puerta**. Mate.',
    'Not quite. Your **bishop** already does half the work.':
      'Todavía no. Tu **alfil** ya hace la mitad del trabajo.',
    "Your bishop's already lined up. Bring the **queen in behind it**.":
      'Tu alfil ya está alineado. Pon la **dama detrás de él**.',
    'Queen and rook mate': 'Mate de dama y torre',
    'One move. Your rook already **cuts off an escape**.':
      'Una jugada. Tu torre ya **corta una huida**.',
    'Rook cuts, **queen finishes**. Mate.': 'La torre corta, **la dama remata**. Mate.',
    'Not that one. The **rook** already holds one side.': 'Esa no. La **torre** ya sujeta un lado.',
    'The rook already cut off one side. **Queen takes the other.**':
      'La torre ya ha cortado un lado. **La dama se encarga del otro.**',
    'Queen and pawn mate': 'Mate de dama y peón',
    "One move. That pawn's doing **more than you think**.":
      'Una jugada. Ese peón está haciendo **más de lo que crees**.',
    'Five mates, five patterns, **one queen**. You found the move each time.':
      'Cinco mates, cinco patrones, **una dama**. Has encontrado la jugada todas las veces.',
    'Not yet. One **pawn** already does half the job.':
      'Todavía no. Un **peón** ya hace la mitad del trabajo.',
    'One pawn, one queen, **nowhere for the king** to go.':
      'Un peón, una dama y **ningún sitio adonde ir** para el rey.',
    'You mastered the mate in one today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el mate en una. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 26
  'l1-d26-perpetual-check': {
    'Perpetual Check': 'Jaque perpetuo',
    "That's perpetual check.": 'Eso es jaque perpetuo.',
    'Perpetual check': 'Jaque perpetuo',
    'Check the king again and again. If it can never get away, **neither side can make progress**. That forces a draw. This is a **perpetual check**.':
      'Da jaque al rey una y otra vez. Si nunca puede escapar, **ningún bando puede avanzar**. Eso fuerza las tablas. Esto es un **jaque perpetuo**.',
    "Let's go": 'Vamos',
    'The queen alone chases a king with nowhere to hide':
      'La dama sola persigue a un rey que no tiene dónde esconderse',
    "The queen alone chases this king, and **any check works**. Give check, over and over - that's the whole idea.":
      'La dama sola persigue a este rey, y **cualquier jaque vale**. Da jaque una y otra vez: esa es toda la idea.',
    "Why perpetual check? When you're **down on material**, a draw is a good result. Now see it in real positions.":
      '¿Por qué jaque perpetuo? Cuando tienes **menos material**, unas tablas son un buen resultado. Ahora míralo en posiciones reales.',
    "The point: **check the king again and again**. Press Hint if you're stuck.":
      'La idea: **dar jaque al rey una y otra vez**. Pulsa Pista si te atascas.',
    "That's a check, just not the safe one. Find the check that keeps the king running forever.":
      'Eso es jaque, pero no el seguro. Encuentra el jaque que mantiene al rey huyendo para siempre.',
    'Any legal check works here. **Keep the king running.**':
      'Aquí vale cualquier jaque legal. **Que el rey no deje de huir.**',
    "Let's go!": '¡Vamos!',
    'Down material, saving half a point with a perpetual':
      'Con menos material, salvando medio punto con un jaque perpetuo',
    "Black is up in material. You're not winning this one. **The draw is sitting right here**. Don't let the king breathe.":
      'Las negras tienen más material. Esta no la vas a ganar. **Las tablas están aquí mismo**. No dejes respirar al rey.',
    "Same two squares, over and over. Black can't stop it. **Draw by repetition.**":
      'Las mismas dos casillas, una y otra vez. Las negras no pueden evitarlo. **Tablas por repetición.**',
    "That's not check. Down this much material, **check is all you've got**. Try again, or use Hint.":
      'Eso no es jaque. Con tanto material de menos, **el jaque es lo único que tienes**. Inténtalo otra vez o usa la Pista.',
    "That's a check, just not the one that holds the draw. Stick to the safe square.":
      'Eso es jaque, pero no el que asegura las tablas. Quédate en la casilla segura.',
    'One of **two squares** keeps this going. Hint shows you which.':
      'Una de **dos casillas** mantiene esto. La Pista te dice cuál.',
    'A perpetual check along the 6th rank': 'Un jaque perpetuo por la sexta fila',
    'Find the perpetual check along **the 6th rank**. Black is stronger on material here, and a draw would suit you. Just dance along the 6th rank.':
      'Encuentra el jaque perpetuo por la **sexta fila**. Aquí las negras tienen más material, y unas tablas te vienen bien. Solo tienes que bailar por la sexta fila.',
    'Check, check, check. The king **never gets a say**. Three examples, one pattern.':
      'Jaque, jaque, jaque. El rey **nunca tiene nada que decir**. Tres ejemplos, un patrón.',
    'Not check. Black is ahead on material. Stay on the **6th rank** and keep checking.':
      'No es jaque. Las negras tienen más material. Quédate en la **sexta fila** y sigue dando jaque.',
    "That's a check, just not the one that keeps the dance going. Find the safe square on the 6th rank.":
      'Eso es jaque, pero no el que mantiene el baile. Encuentra la casilla segura en la sexta fila.',
    'Stay on the **6th rank**. Hint shows you the exact square.':
      'Quédate en la **sexta fila**. La Pista te enseña la casilla exacta.',
    'You mastered the perpetual check today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el jaque perpetuo. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 27
  'l1-d27-chess-notation': {
    'Chess Notation': 'Notación de ajedrez',
    'You can read the board now.': 'Ya sabes leer el tablero.',
    'Chess notation': 'Notación de ajedrez',
    'The board is built from files, A to H, and ranks, 1 to 8. Put them together and every square gets its own name: **a first name** (the letter) and **a last name** (the number).':
      'El tablero está formado por columnas, de la A a la H, y filas, del 1 al 8. Si las juntas, cada casilla tiene su propio nombre: **un nombre** (la letra) y **un apellido** (el número).',
    "Let's learn!": '¡A aprender!',
    "Notation isn't just for writing moves down. It's how you **see the whole board in your head**, and count moves ahead before you touch a piece.":
      'La notación no sirve solo para apuntar jugadas. Es la forma de **ver todo el tablero en la cabeza** y calcular jugadas antes de tocar una pieza.',
    "Let's get started.": 'Empecemos.',
    "Let's go!": '¡Vamos!',
    'Name the square': 'Nombra la casilla',
    "What's this square **called**?": '¿Cómo se **llama** esta casilla?',
    "Right. That's e4.": 'Eso es. Es e4.',
    'Read it in **two steps**: find the letter below the square, then the number beside it. That\'s your square.':
      'Léela en **dos pasos**: busca la letra debajo de la casilla y luego el número al lado. Esa es tu casilla.',
    'Square named.': 'Casilla nombrada.',
    "Right. That's a1.": 'Eso es. Es a1.',
    "Right. That's h8.": 'Eso es. Es h8.',
    "Right. That's c6.": 'Eso es. Es c6.',
    "Right. That's f2.": 'Eso es. Es f2.',
    'Find the square': 'Encuentra la casilla',
    "Now I'll give you the square. Find it on the board and mark it for me, right-click it on desktop, or tap it if you're on mobile. Find **d5**.":
      'Ahora te digo yo la casilla. Encuéntrala en el tablero y márcala: clic derecho en el ordenador o tócala en el móvil. Encuentra **d5**.',
    "Let's read this one together. Follow the rank across, and the file up. Where they cross, that's your square.":
      'Leamos esta juntos. Sigue la fila en horizontal y la columna hacia arriba. Donde se cruzan, esa es tu casilla.',
    "Here's **the square**. Take a look, then we move on.":
      'Aquí está **la casilla**. Échale un vistazo y seguimos.',
    "That's it. **Next square.**": 'Eso es. **Siguiente casilla.**',
    'Find **b3**.': 'Encuentra **b3**.',
    'Find **g7**.': 'Encuentra **g7**.',
    'Find **a4**.': 'Encuentra **a4**.',
    'Find **h1**.': 'Encuentra **h1**.',
    'Now you learn how to **write moves**.': 'Ahora aprendes a **anotar jugadas**.',
    'Yeah!': '¡Vamos!',
    'Writing moves': 'Anotar jugadas',
    'In notation: King is **K**, Queen **Q**, Rook **R**, Bishop **B**, Knight **N**. Pawns get **no letter**, just the square they land on. Clear?':
      'En notación (con las iniciales en inglés): el rey es **K**, la dama **Q**, la torre **R**, el alfil **B** y el caballo **N**. Los peones **no llevan letra**, solo la casilla a la que llegan. ¿Claro?',
    'Clear.': 'Claro.',
    'Got it!': '¡Entendido!',
    "Now that's clear, let's learn the order: first write the piece letter, then the file letter, then the rank number. An example is **Qd2**. Ready?":
      'Ahora que está claro, aprendamos el orden: primero la letra de la pieza, luego la letra de la columna y después el número de la fila. Un ejemplo es **Qd2**. ¿Seguimos?',
    'Ready.': 'Seguimos.',
    'Yeap!': '¡Sí!',
    'Write the move': 'Anota la jugada',
    'The knight just landed on f3. How would you write this move?':
      'El caballo acaba de llegar a f3. ¿Cómo anotarías esta jugada?',
    'Right.': 'Eso es.',
    'Read it again: **letter below, number beside**. Where they cross is your square. Only one option matches.':
      'Vuelve a leerla: **letra abajo, número al lado**. Donde se cruzan está tu casilla. Solo una opción encaja.',
    'Move written.': 'Jugada anotada.',
    'The queen just landed on h3. How would you write this move?':
      'La dama acaba de llegar a h3. ¿Cómo anotarías esta jugada?',
    'The bishop just landed on g2. How would you write this move?':
      'El alfil acaba de llegar a g2. ¿Cómo anotarías esta jugada?',
    'With pawns, remember: you never write a letter first, just the square it lands on. How would you write this move?':
      'Con los peones, recuerda: nunca escribes una letra delante, solo la casilla a la que llega. ¿Cómo anotarías esta jugada?',
    Pa4: 'Pa4',
    'Pawns **never get a letter** in notation, just their square.':
      'Los peones **nunca llevan letra** en la notación, solo su casilla.',
    'The rook just landed on d1. How would you write this move?':
      'La torre acaba de llegar a d1. ¿Cómo anotarías esta jugada?',
    'The king just landed on g1. How would you write this move?':
      'El rey acaba de llegar a g1. ¿Cómo anotarías esta jugada?',
    "Every square has a name. Every move has a notation. That's **the whole language**.":
      'Cada casilla tiene un nombre. Cada jugada tiene una notación. Ese es **todo el idioma**.',
    'You mastered the chess notation today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la notación de ajedrez. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 28
  'l1-d28-first-opening-london': {
    'My First Opening with White - London': 'Mi primera apertura con blancas: Londres',
    'You played your first opening! 🎉': '¡Has jugado tu primera apertura! 🎉',
    'Your First Opening': 'Tu primera apertura',
    "Now you're a real Player. It's time to learn the first moves of **an opening**. Let's start with a simple one and learn step by step!":
      'Ya juegas de verdad. Es hora de aprender las primeras jugadas de **una apertura**. ¡Empecemos con una sencilla y aprendamos paso a paso!',
    Start: 'Empezar',
    'Your First Opening: The London System': 'Tu primera apertura: el Sistema Londres',
    "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of Black.":
      'Juguémosla juntos, **jugada a jugada**. Sigue la flecha, yo me encargo de las negras.',
    "Not quite. Follow **the London System's** plan.":
      'Todavía no. Sigue el plan del **Sistema Londres**.',
    "That's an **illegal move**. Follow the London System line. Stuck? Tap **Hint**.":
      'Esa es una **jugada ilegal**. Sigue la línea del Sistema Londres. ¿Te has atascado? Pulsa **Pista**.',
    '**The London System** starts in the center. Both sides grab a central pawn right away.':
      '**El Sistema Londres** empieza por el centro. Los dos bandos ocupan el centro con un peón desde el principio.',
    'Knights **develop** first, nothing fancy yet.':
      'Primero se **desarrollan** los caballos, nada especial todavía.',
    'The bishop leaves home for **f4** before the e-pawn can box it in. That\'s the whole point of the London. Black opens a path for the other bishop.':
      'El alfil sale de casa hacia **f4** antes de que el peón de la columna e lo encierre. Esa es toda la idea del Londres. Las negras abren camino para el otro alfil.',
    'White **supports the center**. Black develops, eyeing the bishop on f4.':
      'Las blancas **apoyan el centro**. Las negras desarrollan, con la vista puesta en el alfil de f4.',
    'Rather than trade it off, the bishop steps back to **g3**. Black castles into safety.':
      'En lugar de cambiarlo, el alfil retrocede a **g3**. Las negras enrocan y se ponen a salvo.',
    'The last knight joins in. Black strikes back at the center with **c5**.':
      'Entra el último caballo. Las negras contraatacan en el centro con **c5**.',
    'White **reinforces d4**. Black finishes developing.':
      'Las blancas **refuerzan d4**. Las negras terminan el desarrollo.',
    'The other bishop joins the game. Black **trades off** the one on g3.':
      'Entra en juego el otro alfil. Las negras **cambian** el de g3.',
    "You just played a complete London System, from the first pawn move to a safe, developed position. **Castled king, solid center, every piece in play.** That's a real opening.":
      'Acabas de jugar un Sistema Londres completo, desde la primera jugada de peón hasta una posición segura y desarrollada. **Rey enrocado, centro sólido, todas las piezas en juego.** Eso es una apertura de verdad.',
    "Now let's see if it stuck. Same opening, this time **from memory**.":
      'Ahora veamos si se te ha quedado. La misma apertura, esta vez **de memoria**.',
    'Test Yourself: The London System': 'Ponte a prueba: el Sistema Londres',
    "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of Black.":
      'Veamos si se te ha quedado. Juega otra vez la misma apertura, esta vez **de memoria**. Yo me encargo de las negras.',
    'Think back to the **pattern** you just played.': 'Recuerda el **patrón** que acabas de jugar.',
    'You know **the London System** now. That line is yours.':
      'Ya conoces **el Sistema Londres**. Esa línea es tuya.',
    'Test Opening': 'Probar la apertura',
    'You mastered the the London System today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el Sistema Londres. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 29
  'l1-d29-first-opening-caro-kann': {
    'My First Opening with Black - Caro-Kann': 'Mi primera apertura con negras: Caro-Kann',
    'You played your first opening as Black! 🎉': '¡Has jugado tu primera apertura con negras! 🎉',
    'Your First Opening (Black)': 'Tu primera apertura (negras)',
    'Your First Opening with Black': 'Tu primera apertura con negras',
    "You've learned your first moves with White, but now let's do **Black**. Easy and simple, as always!":
      'Ya has aprendido tus primeras jugadas con blancas; ahora vamos con las **negras**. ¡Fácil y sencillo, como siempre!',
    Start: 'Empezar',
    'Your First Opening: The Caro-Kann Defense': 'Tu primera apertura: la Defensa Caro-Kann',
    "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of White.":
      'Juguémosla juntos, **jugada a jugada**. Sigue la flecha, yo me encargo de las blancas.',
    "Not quite. Follow **the Caro-Kann's** plan.": 'Todavía no. Sigue el plan de la **Caro-Kann**.',
    "That's an **illegal move**. Follow the Caro-Kann line. Stuck? Tap **Hint**.":
      'Esa es una **jugada ilegal**. Sigue la línea de la Caro-Kann. ¿Te has atascado? Pulsa **Pista**.',
    '**The Caro-Kann** starts with c6, preparing ...d5 without blocking the light-squared bishop, the usual problem in the French. White claims more center with d4.':
      '**La Caro-Kann** empieza con c6, preparando ...d5 sin encerrar al alfil de casillas claras, el problema habitual de la Francesa. Las blancas ocupan más centro con d4.',
    'Black strikes the center with **d5**. White develops a knight, adding pressure on that pawn.':
      'Las negras atacan el centro con **d5**. Las blancas desarrollan un caballo y presionan más ese peón.',
    'Black trades on e4. White recaptures with the knight, **centralizing** it.':
      'Las negras cambian en e4. Las blancas recapturan con el caballo, **centralizándolo**.',
    "The whole point of the Caro-Kann: the bishop gets out to **f5** before e6 locks it in. White's knight hops to g3, eyeing the bishop.":
      'Toda la idea de la Caro-Kann: el alfil sale a **f5** antes de que e6 lo encierre. El caballo blanco salta a g3, con la vista puesta en el alfil.',
    'The bishop tucks back to g6, out of reach. White starts **pushing the h-pawn**, gaining space and eyeing the bishop.':
      'El alfil se refugia en g6, fuera de alcance. Las blancas empiezan a **avanzar el peón de la columna h**, ganando espacio y apuntando al alfil.',
    "Black plays h6, a useful little move that keeps White's pieces out of g5. White develops the other knight.":
      'Las negras juegan h6, una jugadita útil que mantiene las piezas blancas fuera de g5. Las blancas desarrollan el otro caballo.',
    'Black brings out a knight. White pushes the h-pawn again, **attacking the bishop**.':
      'Las negras sacan un caballo. Las blancas vuelven a avanzar el peón de la columna h, **atacando al alfil**.',
    'The bishop retreats once more, to h7. White develops the last bishop, eyeing it right back.':
      'El alfil retrocede una vez más, a h7. Las blancas desarrollan el último alfil, que le apunta a su vez.',
    "You just played a complete Caro-Kann Defense as Black, trading when it helped and keeping your position solid the whole way. **That's a real opening, from the other side of the board.**":
      'Acabas de jugar una Defensa Caro-Kann completa con negras, cambiando cuando convenía y manteniendo tu posición sólida todo el tiempo. **Eso es una apertura de verdad, desde el otro lado del tablero.**',
    "Now let's see if it stuck. Same opening, this time **from memory**.":
      'Ahora veamos si se te ha quedado. La misma apertura, esta vez **de memoria**.',
    'Test Yourself: The Caro-Kann Defense': 'Ponte a prueba: la Defensa Caro-Kann',
    "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of White.":
      'Veamos si se te ha quedado. Juega otra vez la misma apertura, esta vez **de memoria**. Yo me encargo de las blancas.',
    'Think back to the **pattern** you just played.': 'Recuerda el **patrón** que acabas de jugar.',
    'You know **the Caro-Kann** now. That line is yours.':
      'Ya conoces **la Caro-Kann**. Esa línea es tuya.',
    'Test Opening': 'Probar la apertura',
    'You mastered the the Caro-Kann Defense today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la Defensa Caro-Kann. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons Day 30 - prva zavrsna provera
  'l1-d30-graduation-test-1': {
    'Graduation Checkpoint 1': 'Examen final: etapa 1',
    'Graduation Test 1': 'Examen final 1',
    'Graduation Test 1 of 2': 'Examen final: prueba 1 de 2',
    "**Sixteen questions**, everything you've learned so far. First eight are on **a real board**. Play the actual move. Last eight are **quick-fire**. Get **60%** and you move on.":
      '**Dieciséis preguntas**, todo lo que has aprendido hasta ahora. Las ocho primeras son **en el tablero**: juega la jugada de verdad. Las ocho últimas son **rápidas**. Saca un **60 %** y sigues adelante.',
    'Start test': 'Empezar el examen',
    'Piece Moves': 'Cómo se mueven las piezas',
    'Show me how the rook moves. Play **any 3 legal rook moves** in a row.':
      'Enséñame cómo se mueve la torre. Haz **3 jugadas legales cualesquiera de torre** seguidas.',
    "Hold on. The rook only moves straight, along a rank or a file. It doesn't jump like the knight, and it doesn't move diagonally like the bishop.":
      'Espera. La torre solo se mueve en línea recta, por una fila o una columna. No salta como el caballo ni va en diagonal como el alfil.',
    "That's the rook. **Straight lines, any distance.**":
      'Esa es la torre. **Líneas rectas, cualquier distancia.**',
    'Now the bishop. Play **any 3 legal bishop moves** in a row.':
      'Ahora el alfil. Haz **3 jugadas legales cualesquiera de alfil** seguidas.',
    'Hold on. The bishop only moves diagonally. Never straight up a file, never across a rank.':
      'Espera. El alfil solo se mueve en diagonal. Nunca recto por una columna, nunca por una fila.',
    "That's the bishop. **Diagonals only, any distance.**":
      'Ese es el alfil. **Solo diagonales, cualquier distancia.**',
    'Now the king. Play **any 3 legal king moves** in a row.':
      'Ahora el rey. Haz **3 jugadas legales cualesquiera de rey** seguidas.',
    'Hold on. The king moves one square at a time, in any direction. Never two, never a jump.':
      'Espera. El rey se mueve una casilla cada vez, en cualquier dirección. Nunca dos, nunca un salto.',
    "That's the king. **One square, any direction.**": 'Ese es el rey. **Una casilla, cualquier dirección.**',
    'Now the knight. Play **any 3 legal knight moves** in a row.':
      'Ahora el caballo. Haz **3 jugadas legales cualesquiera de caballo** seguidas.',
    "Hold on. The knight moves in an L: two squares one way, one square the other. It's the only piece that jumps over anything in its path.":
      'Espera. El caballo se mueve en L: dos casillas en una dirección y una en la otra. Es la única pieza que salta por encima de lo que tenga en el camino.',
    "That's the knight. **The only piece that jumps.**":
      'Ese es el caballo. **La única pieza que salta.**',
    'Now the queen. Play **any 3 legal queen moves** in a row.':
      'Ahora la dama. Haz **3 jugadas legales cualesquiera de dama** seguidas.',
    'Hold on. The queen moves any direction, any distance. Ranks, files, or diagonals. But always in a straight line.':
      'Espera. La dama se mueve en cualquier dirección y a cualquier distancia. Filas, columnas o diagonales. Pero siempre en línea recta.',
    "That's the queen. **Every direction, every distance.**":
      'Esa es la dama. **Todas las direcciones, todas las distancias.**',
    'Pawn Double Step': 'Avance doble del peón',
    'Pawns get one special move: **two squares forward**, but only from their starting square. Play it.':
      'Los peones tienen una jugada especial: **dos casillas hacia delante**, pero solo desde su casilla inicial. Juégala.',
    'A pawn moves two squares only from its **starting square**. Push it: a2 to a4.':
      'Un peón solo avanza dos casillas desde su **casilla inicial**. Avánzalo: de a2 a a4.',
    "That's the pawn's double step. **One-time offer, starting square only.**":
      'Ese es el avance doble del peón. **Oferta única, solo desde la casilla inicial.**',
    'Pawn Capture': 'Captura del peón',
    "Pawns don't capture the way they move. Find **the diagonal capture**.":
      'Los peones no capturan como se mueven. Encuentra **la captura en diagonal**.',
    'A pawn moves straight but **captures diagonally**. Look one square diagonally ahead.':
      'El peón avanza recto pero **captura en diagonal**. Mira una casilla en diagonal hacia delante.',
    "That's how a pawn eats. **Straight to move, diagonal to capture.**":
      'Así come un peón. **Recto para avanzar, en diagonal para capturar.**',
    'Pawn Promotion Race': 'Carrera hacia la coronación',
    'Play as many moves as you need, but get this pawn to **a queen** as fast as possible.':
      'Haz tantas jugadas como necesites, pero convierte este peón en **dama** lo antes posible.',
    "That's not how a pawn moves. Straight ahead, one square, or **two only on its first move**.":
      'Así no se mueve un peón. Recto hacia delante, una casilla, o **dos solo en su primera jugada**.',
    "That's a queen. The fastest path used the **double-step**. Did you catch it?":
      'Eso es una dama. El camino más rápido usaba el **avance doble**. ¿Te has dado cuenta?',
    'Quick one': 'Una rápida',
    'Where did **chess** come from?': '¿De dónde viene el **ajedrez**?',
    China: 'China',
    Persia: 'Persia',
    India: 'India',
    Egypt: 'Egipto',
    'Right. **India**, around the 6th century. It spread from there.':
      'Eso es. La **India**, hacia el siglo VI. Desde ahí se extendió.',
    'It started in **India**, around the 6th century, then spread through Persia and beyond.':
      'Empezó en la **India**, hacia el siglo VI, y luego se extendió por Persia y más allá.',
    'The Board': 'El tablero',
    'What does the **chessboard** consist of?': '¿De qué está formado el **tablero**?',
    'Ranks and files': 'Filas y columnas',
    'Ranks, files, and diagonals': 'Filas, columnas y diagonales',
    'Right. Every line on the board is **one of those three**.':
      'Eso es. Cada línea del tablero es **una de esas tres**.',
    'Ranks, files and diagonals. **Diagonals** are the one people forget.':
      'Filas, columnas y diagonales. Las **diagonales** son las que la gente olvida.',
    'Piece Values': 'El valor de las piezas',
    'How many points is the **queen** worth?': '¿Cuántos puntos vale la **dama**?',
    'Right. The **most powerful piece** on the board.': 'Eso es. La **pieza más poderosa** del tablero.',
    'The queen is worth **9 points**.': 'La dama vale **9 puntos**.',
    'How many points is the **knight** worth?': '¿Cuántos puntos vale el **caballo**?',
    'Right. Same as the **bishop**.': 'Eso es. Lo mismo que el **alfil**.',
    'The knight is worth **3 points**.': 'El caballo vale **3 puntos**.',
    'How many points is the **rook** worth?': '¿Cuántos puntos vale la **torre**?',
    'Right. Worth more than a **minor piece**, less than the queen.':
      'Eso es. Vale más que una **pieza menor** y menos que la dama.',
    'The rook is worth **5 points**.': 'La torre vale **5 puntos**.',
    'How many points is a **pawn** worth?': '¿Cuántos puntos vale un **peón**?',
    'Right. The smallest value, **never worthless**.':
      'Eso es. El valor más pequeño, pero **nunca inútil**.',
    'A pawn is worth **1 point**.': 'Un peón vale **1 punto**.',
    'Checkmate or Stalemate?': '¿Jaque mate o ahogado?',
    'Look at this position. **Black to move.** Checkmate, or stalemate?':
      'Mira esta posición. **Juegan negras.** ¿Jaque mate o ahogado?',
    Checkmate: 'Jaque mate',
    Stalemate: 'Ahogado',
    "Right. The king's in check, and there's **no way out**.":
      'Eso es. El rey está en jaque y **no tiene salida**.',
    'This is **checkmate**. The king is in check, with nowhere to go and nothing to block or capture with.':
      'Esto es **jaque mate**. El rey está en jaque, sin adónde ir y sin nada con qué tapar o capturar.',
    'Same question, different position. **Black to move.** Checkmate, or stalemate?':
      'La misma pregunta, otra posición. **Juegan negras.** ¿Jaque mate o ahogado?',
    "Right. No legal moves, but no check either. **That's a draw.**":
      'Eso es. Ninguna jugada legal, pero tampoco jaque. **Son tablas.**',
    "This is **stalemate**. The king has no legal moves and isn't in check. That makes it a **draw**, not a loss.":
      'Esto es **ahogado**. El rey no tiene jugadas legales y no está en jaque. Eso son **tablas**, no una derrota.',
    'Test 1 passed': 'Prueba 1 superada',
    'Every piece, every rule, right on the board. **One more test between you and graduation.**':
      'Todas las piezas, todas las reglas, directamente en el tablero. **Solo te queda una prueba para completar el nivel.**',
    'Start Test 2': 'Empezar la prueba 2',
    'Not quite there': 'Todavía no',
    'You need **60%** to move on. Go back through whatever tripped you up and try again.':
      'Necesitas un **60 %** para seguir. Repasa lo que te ha costado y vuelve a intentarlo.',
  },

  // Lessons Day 31 - druga zavrsna provera
  'l1-d31-graduation-test-2': {
    'Graduation Test 2 (Final)': 'Examen final: prueba 2 (la última)',
    'Graduation Test 2': 'Examen final 2',
    '**Last one.** Sixteen more questions, mixed board play and quick-fire quiz. Get **60%** and you graduate.':
      '**La última.** Dieciséis preguntas más, mezclando jugadas en el tablero y preguntas rápidas. Saca un **60 %** y completas el nivel.',
    'Start test': 'Empezar el examen',
    'Queen + King vs King': 'Dama + rey contra rey',
    'In a king and queen versus king endgame, which piece do you need on the board with your **queen** to deliver checkmate?':
      'En un final de rey y dama contra rey, ¿qué pieza necesitas en el tablero junto a tu **dama** para dar jaque mate?',
    'Queen alone': 'Solo la dama',
    'Your king': 'Tu rey',
    'Right. The queen can trap the enemy king. She always needs **her own king close by** to finish the mate.':
      'Eso es. La dama puede atrapar al rey rival, pero siempre necesita a **su propio rey cerca** para rematar el mate.',
    'The queen alone can never force checkmate. She needs **support from her own king**.':
      'La dama sola nunca puede forzar el jaque mate. Necesita el **apoyo de su propio rey**.',
    'Opening Principles': 'Principios de apertura',
    'The opening is the start of the game. Which **two** of these actually matter? Pick both.':
      'La apertura es el comienzo de la partida. ¿Cuáles **dos** de estas cosas importan de verdad? Elige las dos.',
    'Put your pieces in the corner': 'Poner tus piezas en la esquina',
    'Control the center': 'Controlar el centro',
    'Bring your queen out early': 'Sacar la dama pronto',
    'Develop your pieces': 'Desarrollar tus piezas',
    'Right. **Center and development.** Everything else in the opening serves those two.':
      'Eso es. **Centro y desarrollo.** Todo lo demás en la apertura está al servicio de esas dos cosas.',
    'The two that matter: **control the center** and **develop your pieces**.':
      'Las dos que importan: **controlar el centro** y **desarrollar tus piezas**.',
    'Castling Rights': 'Derecho a enrocar',
    "Look at this position. White's king has already moved once. Which **two** of these make you lose castling rights? Pick both.":
      'Mira esta posición. El rey blanco ya se ha movido una vez. ¿Cuáles **dos** de estas cosas te hacen perder el derecho a enrocar? Elige las dos.',
    'Your bishop has moved': 'Tu alfil se ha movido',
    'Your king has moved': 'Tu rey se ha movido',
    'You traded your knights': 'Has cambiado tus caballos',
    "That side's rook has moved": 'La torre de ese lado se ha movido',
    'Right. Move your king and castling is **gone for good**. Move a rook and you lose it **only on that side**.':
      'Eso es. Si mueves el rey, el enroque **se pierde para siempre**. Si mueves una torre, lo pierdes **solo por ese lado**.',
    'You lose castling when **your king moves**, or when that specific rook moves.':
      'Pierdes el enroque cuando **se mueve tu rey**, o cuando se mueve esa torre concreta.',
    'What Is a Puzzle?': '¿Qué es un problema?',
    "What is a **puzzle** in chess? Pick the one that's true.":
      '¿Qué es un **problema** de ajedrez? Elige la opción correcta.',
    'A type of chess opening': 'Un tipo de apertura',
    'A position where you have to find the best move or sequence of moves':
      'Una posición en la que tienes que encontrar la mejor jugada o la mejor secuencia de jugadas',
    'A position where any legal move works fine': 'Una posición en la que vale cualquier jugada legal',
    "Right. A puzzle gives you a position and asks for the **best move**. It's practice, not a live game.":
      'Eso es. Un problema te da una posición y te pide la **mejor jugada**. Es entrenamiento, no una partida en directo.',
    "A puzzle is a position where you find the **best move**. It's practice, not a real game.":
      'Un problema es una posición en la que buscas la **mejor jugada**. Es entrenamiento, no una partida de verdad.',
    'One Move to Mate': 'Una jugada para el mate',
    'One move to **checkmate**. Find it.': 'Una jugada para el **jaque mate**. Encuéntrala.',
    'Not mate yet. Look at the **back rank**. Your king already covers the squares next to it.':
      'Todavía no es mate. Mira la **última fila**. Tu rey ya controla las casillas de al lado.',
    "That's mate. The queen controls the **whole back rank**, and your king cuts off every escape.":
      'Eso es mate. La dama controla **toda la última fila** y tu rey corta todas las salidas.',
    'Promote the Pawn': 'Corona el peón',
    'Promote this pawn. Which piece should it **become**?':
      'Corona este peón. ¿En qué pieza debe **convertirse**?',
    'Remember the piece values. Which one is **strongest**?':
      'Recuerda el valor de las piezas. ¿Cuál es la **más fuerte**?',
    'Right. The queen is the strongest piece, almost always your **best promotion**.':
      'Eso es. La dama es la pieza más fuerte, casi siempre tu **mejor coronación**.',
    'King Standoff': 'Reyes frente a frente',
    'What does this **standoff between the two kings** show?':
      '¿Qué muestra este **frente a frente de los dos reyes**?',
    Castling: 'Enroque',
    Opposition: 'Oposición',
    Zugzwang: 'Zugzwang',
    'Right. This is **opposition**. Whoever is forced to move first has to give ground.':
      'Eso es. Esto es la **oposición**. Quien está obligado a mover primero tiene que ceder terreno.',
    'This is **opposition**. The kings face off, and whoever has to move first is at a disadvantage.':
      'Esto es la **oposición**. Los reyes quedan frente a frente, y quien tiene que mover primero está en desventaja.',
    'Material Count': 'Recuento de material',
    'Who has the **material advantage** here?': '¿Quién tiene **ventaja material** aquí?',
    White: 'Blancas',
    Black: 'Negras',
    Equal: 'Igualados',
    'Right. **White** is ahead.': 'Eso es. **Las blancas** van por delante.',
    'White is ahead here. Count again: **bishop and three pawns** against knight and two pawns.':
      'Aquí van por delante las blancas. Cuenta otra vez: **alfil y tres peones** contra caballo y dos peones.',
    'By **how many points** is White ahead?': '¿Por **cuántos puntos** van por delante las blancas?',
    'Right. **One point.** The bishop and extra pawn edge out the knight.':
      'Eso es. **Un punto.** El alfil y el peón de más superan por poco al caballo.',
    'White is ahead by exactly **1 point**. Bishop plus three pawns is 6, knight plus two pawns is 5.':
      'Las blancas van exactamente **1 punto** por delante. Alfil más tres peones son 6; caballo más dos peones, 5.',
    'New position. Who has the **material advantage** here, White or Black?':
      'Nueva posición. ¿Quién tiene **ventaja material** aquí, blancas o negras?',
    'Right. Black is ahead. The **queen** is worth more than White\'s rook.':
      'Eso es. Las negras van por delante. La **dama** vale más que la torre blanca.',
    'Black is ahead here. Compare **the queen to the rook**.':
      'Aquí van por delante las negras. Compara **la dama con la torre**.',
    'By **how many points**?': '¿Por **cuántos puntos**?',
    'Right. **4 points.** A queen is worth 9, a rook 5, and the pawns are even.':
      'Eso es. **4 puntos.** La dama vale 9, la torre 5, y los peones están igualados.',
    'Black is ahead by **4 points**. Queen plus six pawns is 15, rook plus six pawns is 11.':
      'Las negras van **4 puntos** por delante. Dama más seis peones son 15; torre más seis peones, 11.',
    'Perpetual Check': 'Jaque perpetuo',
    'What is **perpetual check**?': '¿Qué es el **jaque perpetuo**?',
    'When a king is checkmated multiple times in the same game':
      'Cuando a un rey le dan jaque mate varias veces en la misma partida',
    'When one side keeps checking the king over and over, and the game ends in a draw by repetition':
      'Cuando un bando da jaque al rey una y otra vez, y la partida termina en tablas por repetición',
    'Right. Neither side can escape it, so the game ends in a **draw**.':
      'Eso es. Ninguno de los dos bandos puede escapar, así que la partida termina en **tablas**.',
    'Perpetual check is one side **giving check over and over**. It never stops, so the game ends in a draw by repetition.':
      'El jaque perpetuo es cuando un bando **da jaque una y otra vez**. Nunca se detiene, así que la partida termina en tablas por repetición.',
    'Find the Square': 'Encuentra la casilla',
    'Find and click on **e4**.': 'Encuentra **e4** y haz clic en ella.',
    'Not e4. Count the files from the left (a-h) and the ranks from the bottom (1-8). See where they cross.':
      'No es e4. Cuenta las columnas desde la izquierda (a-h) y las filas desde abajo (1-8). Mira dónde se cruzan.',
    "That's **e4**.": 'Esa es **e4**.',
    'Name the Square': 'Nombra la casilla',
    'Which square is **highlighted**?': '¿Qué casilla está **resaltada**?',
    'Right. **g5.**': 'Eso es. **g5.**',
    "It's **g5**. Letter below, number beside. Where they cross is your square.":
      'Es **g5**. Letra abajo, número al lado. Donde se cruzan está tu casilla.',
    'Your Opening (White)': 'Tu apertura (blancas)',
    'Which opening have you started learning to play with **White**, just the first few moves so far?':
      '¿Qué apertura has empezado a aprender con **blancas**, de momento solo las primeras jugadas?',
    'Italian Game': 'Apertura Italiana',
    'London System': 'Sistema Londres',
    "Queen's Gambit": 'Gambito de Dama',
    'Right. The **London System**. Just the opening moves so far. That\'s the start.':
      'Eso es. El **Sistema Londres**. De momento solo las primeras jugadas. Ese es el comienzo.',
    "You've been learning the **London System** with White, just the first few moves so far.":
      'Has estado aprendiendo el **Sistema Londres** con blancas, de momento solo las primeras jugadas.',
    'Your Opening (Black)': 'Tu apertura (negras)',
    'And which opening have you started learning to play with **Black**, again, just the first few moves?':
      '¿Y qué apertura has empezado a aprender con **negras**, también solo las primeras jugadas?',
    'Sicilian Defense': 'Defensa Siciliana',
    'French Defense': 'Defensa Francesa',
    'Caro-Kann': 'Caro-Kann',
    'Right. The **Caro-Kann**. A solid start for Black.':
      'Eso es. La **Caro-Kann**. Un comienzo sólido para las negras.',
    "You've been learning the **Caro-Kann** with Black, just the first few moves so far.":
      'Has estado aprendiendo la **Caro-Kann** con negras, de momento solo las primeras jugadas.',
    'Test 2 passed': 'Prueba 2 superada',
    'Score locked in. **Make sure Test 1 is done too.** Both are needed to graduate.':
      'Puntuación guardada. **Asegúrate de haber hecho también la prueba 1.** Necesitas las dos para completar el nivel.',
    'Not quite there': 'Todavía no',
    'You need **60%** to move on. Go back through whatever tripped you up and try again.':
      'Necesitas un **60 %** para seguir. Repasa lo que te ha costado y vuelve a intentarlo.',
    'Level 1 Graduate': 'Nivel 1 completado',
    "Every piece, every rule, both tests. **You're not a beginner anymore.**":
      'Todas las piezas, todas las reglas, las dos pruebas. **Ya no eres principiante.**',
  },

  // Lessons 2 Day 1
  'l2-d1-pin': {
    Pin: 'Clavada',
    "That's the pin.": 'Eso es la clavada.',
    "A piece that can't move, or shouldn't, is a piece you can **build an attack around**. You'll be finding these every game from now on.":
      'Una pieza que no puede moverse, o que no debería, es una pieza sobre la que puedes **construir un ataque**. A partir de ahora las vas a encontrar en todas tus partidas.',
    "A pinned piece **can't move without exposing something bigger** behind it. Sometimes that something is the king. Then it's **illegal to move at all**.":
      'Una pieza clavada **no puede moverse sin dejar al descubierto algo más valioso** detrás. A veces ese algo es el rey. Entonces **moverla es ilegal**.',
    "Your piece attacks along a line. An enemy piece stands in front of a **more valuable one**. If that's the **king**, the pinned piece **can't legally move**. Anything else, it can. It **shouldn't**.":
      'Tu pieza ataca a lo largo de una línea. Una pieza rival está delante de otra **más valiosa**. Si esa es el **rey**, la pieza clavada **no puede moverse legalmente**. Si es cualquier otra, puede. Pero **no debería**.',
    'Find the pin!': '¡Encuentra la clavada!',
    PINNED: 'CLAVADA',
    'Bishop pins knight to king': 'El alfil clava el caballo al rey',
    'Play the move that **pins the knight to the king**.':
      'Juega la jugada que **clava el caballo al rey**.',
    "That knight isn't going anywhere. It's **pinned to the king**. Moving it would be illegal.":
      'Ese caballo no va a ninguna parte. Está **clavado al rey**. Moverlo sería ilegal.',
    'Hold on. Line your bishop up with the **knight and the king**, all on the same diagonal.':
      'Espera. Alinea tu alfil con **el caballo y el rey**, todos en la misma diagonal.',
    'Rook pins knight to king': 'La torre clava el caballo al rey',
    'Now with the rook. **Find the pin.**': 'Ahora con la torre. **Encuentra la clavada.**',
    'Same idea, different piece. The rook pins in **straight lines**: files and ranks.':
      'La misma idea, otra pieza. La torre clava en **líneas rectas**: columnas y filas.',
    'Hold on. Find the file with the **knight and the king** on it. Put your rook there.':
      'Espera. Encuentra la columna donde están **el caballo y el rey**. Pon tu torre ahí.',
    'Bishop pins knight to queen': 'El alfil clava el caballo a la dama',
    "This one's different. The knight isn't pinned to the king this time. **Find the pin anyway.**":
      'Esta es distinta. Esta vez el caballo no está clavado al rey. **Encuentra la clavada igualmente.**',
    "This knight **could** legally move. If it does, the **queen behind it falls**. That's a relative pin. Still very good for you.":
      'Este caballo **podría** moverse legalmente. Si lo hace, **cae la dama que tiene detrás**. Es una clavada relativa. Sigue siendo muy buena para ti.',
    "Hold on. The king isn't on this diagonal. **Something else valuable** is. Find it.":
      'Espera. El rey no está en esta diagonal. **Otra pieza valiosa** sí. Encuéntrala.',
    'Queen pins knight to king': 'La dama clava el caballo al rey',
    'The queen pins too. She can do **everything the rook and bishop can**.':
      'La dama también clava. Puede hacer **todo lo que hacen la torre y el alfil**.',
    "Pinned. The knight can't leave this diagonal without **walking the king into check**.":
      'Clavado. El caballo no puede salir de esta diagonal sin **dejar al rey en jaque**.',
    'Hold on. Find the diagonal with the **knight and the king** both on it.':
      'Espera. Encuentra la diagonal donde están **el caballo y el rey**.',
    'Queen pins rook to king': 'La dama clava la torre al rey',
    "Last one. This time it's a **rook** in the way.":
      'La última. Esta vez hay una **torre** en medio.',
    'Pinned along the diagonal. Five pins, three pieces. Now you **see them before your opponent does**.':
      'Clavada en la diagonal. Cinco clavadas, tres piezas. Ahora **las ves antes que tu rival**.',
    'Hold on. Find the diagonal with both the **rook and the king** on it.':
      'Espera. Encuentra la diagonal donde están **la torre y el rey**.',
    'Real game: use the pin': 'Partida real: usa la clavada',
    'Pins from real games': 'Clavadas de partidas reales',
    'Clean drills are done. Now **two real games**. Messier boards. Same weapon.':
      'Se acabaron los ejercicios limpios. Ahora, **dos partidas reales**. Tableros más caóticos. La misma arma.',
    "Let's go!": '¡Vamos!',
    "You're Black. **Use the power of the pin.**":
      'Juegas con negras. **Usa el poder de la clavada.**',
    "Checkmate. The g2 pawn **can't take**. It's pinned to the king by your bishop.":
      'Jaque mate. El peón de g2 **no puede capturar**. Está clavado al rey por tu alfil.',
    'Hold on. Look at the **g2 pawn**. Can it really move? Then hit what it guards.':
      'Espera. Mira el **peón de g2**. ¿De verdad puede moverse? Entonces ataca lo que protege.',
    '**Use the power of the pin.** Win something big.':
      '**Usa el poder de la clavada.** Gana algo grande.',
    "Queen won. g7 couldn't take the knight. It's **pinned to the king** by your queen.":
      'Dama ganada. El peón de g7 no podía capturar el caballo. Está **clavado al rey** por tu dama.',
    'Hold on. Your queen pins the **g7 pawn**. Which square can it no longer guard?':
      'Espera. Tu dama clava el **peón de g7**. ¿Qué casilla ya no puede proteger?',
    'The king ran. **Now take what the knight attacks.**':
      'El rey ha huido. **Ahora captura lo que ataca el caballo.**',
    'You mastered the pin today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la clavada. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 2
  'l2-d2-back-rank-mate': {
    'Back Rank Mate': 'Mate del pasillo',
    "That's the back rank mate.": 'Eso es el mate del pasillo.',
    'One of the most common ways games end, for you or against you. Give your own king **a little room to breathe**, and this never happens to you.':
      'Una de las formas más habituales de terminar una partida, a tu favor o en tu contra. Dale a tu rey **un poco de aire para respirar** y esto nunca te pasará.',
    'Back rank mate': 'Mate del pasillo',
    "A king **trapped behind its own pawns**, with nowhere to run on its own back rank. One rook or queen sliding all the way in, and **it's over**.":
      'Un rey **atrapado detrás de sus propios peones**, sin adónde huir en su primera fila. Una torre o una dama que entra hasta el fondo y **se acabó**.',
    'A king **trapped behind its own pawns**. Nothing guards its row. One rook or queen slides all the way in. **Checkmate.**':
      'Un rey **atrapado detrás de sus propios peones**. Nada protege su fila. Una torre o una dama entra hasta el fondo. **Jaque mate.**',
    'Find the mate!': '¡Encuentra el mate!',
    MATE: 'MATE',
    'Rook mates on the back rank': 'La torre da mate en la última fila',
    '**Find the mate.**': '**Encuentra el mate.**',
    "Nowhere to go. **That's the back rank mate.**":
      'Sin salida. **Eso es el mate del pasillo.**',
    'Hold on. **His own pawns** are his problem. Put your rook all the way down his row.':
      'Espera. **Sus propios peones** son su problema. Lleva tu torre hasta su fila.',
    "You're Black: check first, then mate": 'Juegas con negras: primero jaque, luego mate',
    "You're Black. White's king is stuck behind **its own pawns**. **Find the mate.**":
      'Juegas con negras. El rey blanco está atrapado detrás de **sus propios peones**. **Encuentra el mate.**',
    'Check, block, take. The blocker was **the only guard** of that row.':
      'Jaque, interposición, captura. La pieza que tapaba era **el único defensor** de esa fila.',
    "Hold on. Get your queen to **White's back rank** with check.":
      'Espera. Lleva tu dama a la **primera fila de las blancas** con jaque.',
    'He blocked with the queen. **Take it. Mate.**':
      'Ha tapado con la dama. **Captúrala. Mate.**',
    "You're Black: take with check": 'Juegas con negras: captura con jaque',
    'Black again. Your rook stares down **the d-file**. **Find the mate.**':
      'Otra vez negras. Tu torre domina **la columna d**. **Encuentra el mate.**',
    "His queen fell with check. The rook block didn't help. **Same row, same trap.**":
      'Su dama cayó con jaque. Tapar con la torre no sirvió. **Misma fila, misma trampa.**',
    'Hold on. What sits at the **end of your d-file**? Take it.':
      'Espera. ¿Qué hay al **final de tu columna d**? Captúralo.',
    'He blocked with the rook. **Take it. Mate.**':
      'Ha tapado con la torre. **Captúrala. Mate.**',
    "You're Black: check, trade, mate": 'Juegas con negras: jaque, cambio, mate',
    "White's king sits in **the corner**. Pawns on a2 and b2 lock it in. **Find the mate.**":
      'El rey blanco está en **la esquina**. Los peones de a2 y b2 lo encierran. **Encuentra el mate.**',
    'Queens off, rook in. **The corner king had no air.**':
      'Damas fuera, torre dentro. **El rey de la esquina se quedó sin aire.**',
    'He blocked with the queen. **Take it, with check.**':
      'Ha tapado con la dama. **Captúrala, con jaque.**',
    'His rook took back. **Now yours finishes it.**':
      'Su torre ha recapturado. **Ahora la tuya remata.**',
    "You're Black: queen mates on the back rank":
      'Juegas con negras: la dama da mate en la última fila',
    "Quick one. White's king has **the exact same problem**. Finish it.":
      'Uno rápido. El rey blanco tiene **exactamente el mismo problema**. Remátalo.',
    "Same pattern, either color. That's the point. **It'll happen to you too** if you're not careful.":
      'El mismo patrón, con cualquier color. De eso se trata. **A ti también te pasará** si no tienes cuidado.',
    "Hold on. Look at **White's back rank**. Slide your queen all the way down.":
      'Espera. Mira la **primera fila de las blancas**. Lleva tu dama hasta abajo.',
    "You're Black: take the defended rook": 'Juegas con negras: captura la torre defendida',
    "Looks complex. It isn't. White's king has **the same problem**. Capture and finish it!":
      'Parece complicado. No lo es. El rey blanco tiene **el mismo problema**. ¡Captura y remata!',
    'He has to take back. **Now finish it.**': 'Tiene que recapturar. **Ahora remata.**',
    "Two rooks on one file beat one defender. **It'll happen to you too** if you're not careful.":
      'Dos torres en una columna pueden con un defensor. **A ti también te pasará** si no tienes cuidado.',
    'Hold on. Your rooks are **stacked on the d-file**. Start by taking on d1.':
      'Espera. Tus torres están **dobladas en la columna d**. Empieza capturando en d1.',
    'Real game: back rank mate': 'Partida real: mate del pasillo',
    'Back rank mates from real games': 'Mates del pasillo de partidas reales',
    'Easy ones done. Now **two real games**. Longer lines. **Play them to mate.**':
      'Los fáciles ya están. Ahora, **dos partidas reales**. Líneas más largas. **Juégalas hasta el mate.**',
    "Let's go!": '¡Vamos!',
    "You're Black. **Find the mate.** It takes three moves.":
      'Juegas con negras. **Encuentra el mate.** Son tres jugadas.',
    'Queen sacrifice, then the rook walks in. **His back rank had one guard.** You removed it.':
      'Sacrificio de dama y la torre entra. **Su primera fila tenía un solo defensor.** Lo has eliminado.',
    'Hold on. Start with **check**. Look at f2.': 'Espera. Empieza con **jaque**. Mira f2.',
    'King in the corner. Now **give up the queen** on his back rank.':
      'Rey en la esquina. Ahora **entrega la dama** en su primera fila.',
    'His rook took. **Finish it.**': 'Su torre ha capturado. **Remata.**',
    "Last one. You're Black. **Find the mate.** Three moves again.":
      'El último. Juegas con negras. **Encuentra el mate.** Otra vez tres jugadas.',
    'Same trick, other side of the board. **Sacrifice, recapture, mate.**':
      'El mismo truco, al otro lado del tablero. **Sacrificio, recaptura, mate.**',
    'Hold on. Your rook is on the **c-file**. Bring the queen there with check.':
      'Espera. Tu torre está en la **columna c**. Lleva la dama ahí con jaque.',
    'King in the corner. **Give up the queen** on his back rank.':
      'Rey en la esquina. **Entrega la dama** en su primera fila.',
    'You mastered the back rank mate today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el mate del pasillo. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 3
  'l2-d3-rule-of-the-square': {
    'Rule of the Square': 'Regla del cuadrado',
    "That's the rule of the square.": 'Eso es la regla del cuadrado.',
    'No calculating required. Just **the box, and whose move it is**. Especially that last part.':
      'Sin necesidad de calcular. Solo **el cuadrado y a quién le toca mover**. Sobre todo eso último.',
    "**Don't calculate every move.** Draw a diagonal from the pawn to the edge, drop a line to the pawn's rank, and form a square. If the king's inside it (or can step in), **it catches the pawn**. If not, **the pawn queens**.":
      '**No calcules cada jugada.** Traza una diagonal desde el peón hasta el borde, baja una línea hasta la fila del peón y forma un cuadrado. Si el rey está dentro (o puede entrar), **alcanza al peón**. Si no, **el peón corona**.',
    "**Don't calculate every move.** Draw the pawn's square to the edge. King inside it, or stepping in: **he catches the pawn**. Outside: **the pawn queens**.":
      '**No calcules cada jugada.** Traza el cuadrado del peón hasta el borde. Rey dentro, o entrando: **alcanza al peón**. Fuera: **el peón corona**.',
    'Quiz me': 'Ponme a prueba',
    'Black to move': 'Juegan negras',
    'Black to move. Does the king **catch this pawn**, or does it **queen**?':
      'Juegan negras. ¿El rey **alcanza este peón** o el peón **corona**?',
    'King catches it': 'El rey lo alcanza',
    'Pawn queens': 'El peón corona',
    "Right. That king's **nowhere close**. The pawn walks home.":
      'Correcto. Ese rey **está demasiado lejos**. El peón llega sin problemas.',
    "Draw the square from **h5 to h8** (e8 and e5). The king on a8 isn't anywhere near it, even moving first. **The pawn queens.**":
      'Traza el cuadrado de **h5 a h8** (e8 y e5). El rey de a8 no está ni cerca, aunque mueva primero. **El peón corona.**',
    'Next one.': 'Siguiente.',
    'White to move': 'Juegan blancas',
    "**White to move** this time. Does Black's king catch the pawn?":
      'Esta vez **juegan blancas**. ¿El rey negro alcanza el peón?',
    "Right. Even with White pushing first, that king's **close enough** to walk into the square and catch it.":
      'Correcto. Aunque las blancas avancen primero, ese rey está **lo bastante cerca** para entrar en el cuadrado y alcanzarlo.',
    'The king on f8 is **well inside the square** from c4 to c8. It catches the pawn even though White moves first.':
      'El rey de f8 está **bien dentro del cuadrado** de c4 a c8. Alcanza el peón aunque las blancas muevan primero.',
    'Unmoved pawn': 'Peón sin mover',
    "This pawn hasn't moved yet. It can **push two squares** on its first move. That changes where you draw the square from. Does the king catch it?":
      'Este peón todavía no se ha movido. En su primera jugada puede **avanzar dos casillas**. Eso cambia desde dónde trazas el cuadrado. ¿El rey lo alcanza?',
    'Right. The king is **close enough**.': 'Correcto. El rey está **lo bastante cerca**.',
    'An unmoved pawn can push two squares at once, so its square starts **one rank ahead**. Count from **e3, not e2**. This king is close enough to reach it.':
      'Un peón sin mover puede avanzar dos casillas de golpe, así que su cuadrado empieza **una fila más adelante**. Cuenta desde **e3, no desde e2**. Este rey está lo bastante cerca para alcanzarlo.',
    'Black to move. Same rule as last time. **Is the king in the square?**':
      'Juegan negras. La misma regla que antes. **¿Está el rey en el cuadrado?**',
    "Right. This king **can't make it in time**. He's not inside the square.":
      'Correcto. Este rey **no llega a tiempo**. No está dentro del cuadrado.',
    "Remember: if the king **isn't in the square** and can't step in, there's no way to catch it.":
      'Recuerda: si el rey **no está en el cuadrado** y no puede entrar, no hay forma de alcanzarlo.',
    'Look closely. **How about now?**': 'Fíjate bien. **¿Y ahora?**',
    "It does. One **two-square jump** isn't enough. The king gets into the square.":
      'Sí lo alcanza. Un **salto de dos casillas** no basta. El rey entra en el cuadrado.',
    "The pawn isn't fast enough. Count from **a3**: the king is **already inside** the square.":
      'El peón no es lo bastante rápido. Cuenta desde **a3**: el rey **ya está dentro** del cuadrado.',
    'No calculating required. Just **the box, and whose move it is**.':
      'Sin necesidad de calcular. Solo **el cuadrado y a quién le toca mover**.',
    'You mastered the rule of the square today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la regla del cuadrado. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 4
  'l2-d4-center-control': {
    'Center Control': 'Control del centro',
    "That's center control.": 'Eso es el control del centro.',
    'Occupy it, or attack it from the side. Either counts. From now on, ask **what a move does for the center** before you play it.':
      'Ocúpalo o atácalo desde un lado. Las dos cosas cuentan. A partir de ahora, antes de jugar, pregúntate **qué hace la jugada por el centro**.',
    'Center control': 'Control del centro',
    'Four squares matter more than the rest of the board combined: **d4, d5, e4, e5**. Every good opening move is fighting for **at least one of them**.':
      'Cuatro casillas importan más que todo el resto del tablero: **d4, d5, e4, e5**. Toda buena jugada de apertura lucha por **al menos una de ellas**.',
    'Four squares matter most: **d4, d5, e4, e5**. Every good opening move **fights for at least one of them**.':
      'Cuatro casillas son las que más importan: **d4, d5, e4, e5**. Toda buena jugada de apertura **lucha por al menos una de ellas**.',
    'Quiz me': 'Ponme a prueba',
    'Fight for the center': 'Lucha por el centro',
    'Which of these **fights for the center**? Tap it, or play it on the board.':
      '¿Cuál de estas **lucha por el centro**? Púlsala o juégala en el tablero.',
    'Right. e4 or d4 **plants a pawn on a central square** and opens lines for your bishop and queen. a3 does nothing for the center at all.':
      'Correcto. e4 o d4 **coloca un peón en una casilla central** y abre líneas para tu alfil y tu dama. a3 no hace nada por el centro.',
    "e4 or d4 puts a pawn **directly on a central square**. a3 doesn't touch the center in any way.":
      'e4 o d4 pone un peón **directamente en una casilla central**. a3 no toca el centro en absoluto.',
    'Next one.': 'Siguiente.',
    'Same idea, **next pawn**.': 'La misma idea, **siguiente peón**.',
    "Right. d4 **takes a central square**. h4 grabs space on the edge of the board. Doesn't fight for the center.":
      'Correcto. d4 **ocupa una casilla central**. h4 gana espacio en el borde del tablero. No lucha por el centro.',
    "d4 **occupies a central square** directly. h4 is all the way on the edge. It isn't part of this fight.":
      'd4 **ocupa una casilla central** directamente. h4 está en el borde. No forma parte de esta lucha.',
    'Knights fight from the side': 'Los caballos luchan desde un lado',
    "Knights don't have to land **on** a center square to fight for it. They just need to **attack one**. Which knight move does that?":
      'Los caballos no tienen que caer **en** una casilla central para luchar por ella. Basta con **atacar una**. ¿Qué jugada de caballo lo hace?',
    'Right. Nf3 **eyes d4 and e5** from the side. Nh3 stares at the edge of the board.':
      'Correcto. Nf3 **apunta a d4 y e5** desde un lado. Nh3 se queda mirando el borde del tablero.',
    "Nf3 **attacks d4 and e5** without even moving there. Nh3 doesn't touch the center, and it's usually just a bad square for the knight.":
      'Nf3 **ataca d4 y e5** sin ni siquiera ir allí. Nh3 no toca el centro y normalmente es una mala casilla para el caballo.',
    'One more **knight pair**.': 'Otro **par de jugadas de caballo**.',
    'Right. Nc3 **covers d5 and e4**. Real central pressure. Na3 does nothing useful and sits stuck on the edge.':
      'Correcto. Nc3 **controla d5 y e4**. Presión real en el centro. Na3 no hace nada útil y se queda atascado en el borde.',
    'Nc3 **covers d5 and e4** from a good square. Na3 is a textbook example of a knight going nowhere.':
      'Nc3 **controla d5 y e4** desde una buena casilla. Na3 es el ejemplo de manual de un caballo que no va a ninguna parte.',
    'Bishops fight from afar': 'Los alfiles luchan desde lejos',
    'This pair **looks similar** at first glance.':
      'A primera vista, esta pareja **parece igual**.',
    "Right. Bc4 **hits d5** from afar. That's why it's a real opening: **the Italian**. Be2 doesn't touch a single central square.":
      'Correcto. Bc4 **ataca d5** desde lejos. Por eso es una apertura de verdad: **la Italiana**. Be2 no toca ni una sola casilla central.',
    'Bc4 **hits the center** through d5. This bishop is the active one.':
      'Bc4 **ataca el centro** a través de d5. Este es el alfil activo.',
    'Occupy it, or attack it from the side. Either counts.':
      'Ocúpalo o atácalo desde un lado. Las dos cosas cuentan.',
    'In a game: grab the center': 'En una partida: toma el centro',
    'Now in a real game. Black played **g6** and left the center alone. **Grab it.**':
      'Ahora en una partida real. Las negras jugaron **g6** y dejaron el centro libre. **Tómalo.**',
    '**d4.** Two pawns side by side. Whenever the opponent lets you, **take the center with both pawns**.':
      '**d4.** Dos peones uno al lado del otro. Siempre que el rival te deje, **toma el centro con los dos peones**.',
    'Hold on. You already have e4. **Put the second pawn next to it.**':
      'Espera. Ya tienes e4. **Pon el segundo peón a su lado.**',
    'You played **c3** for a reason. **Grab the center.**':
      'Jugaste **c3** por algo. **Toma el centro.**',
    '**d4.** c3 was there to support it. Now if Black takes, **c3 takes back** and you keep two pawns in the middle.':
      '**d4.** c3 estaba ahí para apoyarlo. Ahora, si las negras capturan, **c3 recaptura** y mantienes dos peones en el centro.',
    'Hold on. Your c3 pawn guards **one central square**. Put a pawn there.':
      'Espera. Tu peón de c3 protege **una casilla central**. Pon un peón ahí.',
    "You're Black: fight back": 'Juegas con negras: contraataca',
    "Switch sides. You're Black now. White owns **two central pawns**. **How do you fight for the center?**":
      'Cambio de bando. Ahora juegas con negras. Las blancas tienen **dos peones centrales**. **¿Cómo luchas por el centro?**',
    "**d5.** Hit the center with a pawn of your own. **Don't hand it over for free.**":
      '**d5.** Ataca el centro con un peón tuyo. **No lo regales.**',
    'Hold on. Your e6 pawn already supports **one central square**. Strike at e4 from there.':
      'Espera. Tu peón de e6 ya apoya **una casilla central**. Ataca e4 desde ahí.',
    'You mastered the center today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el centro. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 5
  'l2-d5-opening-mistakes': {
    'Common Opening Mistakes': 'Errores comunes en la apertura',
    "That's how you punish a slow opening.": 'Así se castiga una apertura lenta.',
    "A move that doesn't develop, defend, or attack something real is a move **you get to use against your opponent**. Now you know what to look for, from both sides of the board.":
      'Una jugada que no desarrolla, ni defiende, ni ataca nada de verdad es una jugada que **puedes usar contra tu rival**. Ahora sabes qué buscar, desde los dos lados del tablero.',
    'Opening Mistakes': 'Errores de apertura',
    'Common opening mistakes': 'Errores comunes en la apertura',
    "Two habits quietly lose more opening games than any trap does: **bringing the queen out too soon**, and **spending moves on a piece you've already developed** instead of a new one. Learn to spot them. Then punish them.":
      'Dos hábitos pierden más partidas en la apertura que cualquier trampa, sin que nadie se dé cuenta: **sacar la dama demasiado pronto** y **gastar jugadas con una pieza ya desarrollada** en lugar de una nueva. Aprende a detectarlos. Después, castígalos.',
    'Show me': 'Enséñamelo',
    'The early queen': 'La dama prematura',
    "1.e4 e5 2.Qh5. White's queen looks aggressive, **attacking e5** along the rank. 2...Nc6 defends it. 3.Bc4, going for **a quick attack on f7**. Black has one move that does two jobs. Play it.":
      '1.e4 e5 2.Qh5. La dama blanca parece agresiva, **atacando e5** por la fila. 2...Nc6 lo defiende. 3.Bc4, buscando **un ataque rápido sobre f7**. Las negras tienen una jugada que hace dos cosas. Juégala.',
    "3...g6! **Attacks the queen** AND blocks the diagonal she was using to eye f7. 4.Qf3, and she's on f7 again: Qxf7 would be mate. So Black plays Nf6, **developing and blocking** in one move. White's queen keeps moving. Black keeps developing. **That's the tempo** you're about to learn to take.":
      '3...g6! **Ataca a la dama** Y tapa la diagonal que usaba para apuntar a f7. 4.Qf3, y vuelve a apuntar a f7: Qxf7 sería mate. Así que las negras juegan Nf6, **desarrollando y tapando** en una sola jugada. La dama blanca sigue moviéndose. Las negras siguen desarrollándose. **Ese es el tiempo** que vas a aprender a ganar.',
    'Your turn.': 'Te toca.',
    'Quiz me': 'Ponme a prueba',
    'Punish the early queen': 'Castiga la dama prematura',
    "White's queen came out early and **isn't doing much**. What's Black's best response? Tap it, or play it on the board.":
      'La dama blanca salió pronto y **no está haciendo gran cosa**. ¿Cuál es la mejor respuesta de las negras? Púlsala o juégala en el tablero.',
    "Right. Nf6 **attacks the queen** directly. She has to move again next turn, and you didn't spend a single extra move to make that happen.":
      'Correcto. Nf6 **ataca a la dama** directamente. Tiene que moverse otra vez en el siguiente turno, y no has gastado ni una jugada extra para conseguirlo.',
    "b6 is a fine move in general. It ignores **a free shot at the queen**. Nf6 attacks her and forces her to move again. That's a tempo (extra move) you get for nothing.":
      'b6 es una jugada correcta en general. Pero ignora **un ataque gratis a la dama**. Nf6 la ataca y la obliga a moverse otra vez. Eso es un tiempo (una jugada extra) que ganas gratis.',
    'Next one.': 'Siguiente.',
    "Same idea, different setup. Which move **punishes White's queen**?":
      'La misma idea, otra posición. ¿Qué jugada **castiga a la dama blanca**?',
    'Right. Bf5 **develops a piece AND attacks the queen** on d3 at the same time. The g6 pawn guards the bishop, so Qxf5 just loses her. She has to move again.':
      'Correcto. Bf5 **desarrolla una pieza Y ataca a la dama** en d3 a la vez. El peón de g6 protege el alfil, así que Qxf5 solo pierde la dama. Tiene que moverse otra vez.',
    "c6 doesn't do anything about the queen on d3. Bf5 **develops and attacks** in one move. Always look for that combination first.":
      'c6 no hace nada contra la dama de d3. Bf5 **desarrolla y ataca** en una sola jugada. Busca siempre esa combinación primero.',
    'Theory check': 'Prueba de teoría',
    'Quick theory check. Why is bringing the queen out early **usually a mistake**, even when nothing gets captured?':
      'Prueba rápida de teoría. ¿Por qué sacar la dama pronto **suele ser un error**, aunque no se capture nada?',
    'Moving the queen before move 10 is illegal':
      'Mover la dama antes de la jugada 10 es ilegal',
    'The opponent develops a piece while attacking it, gaining a free move':
      'El rival desarrolla una pieza mientras la ataca y gana una jugada gratis',
    'The queen is too weak to move safely in the opening':
      'La dama es demasiado débil para moverse con seguridad en la apertura',
    "Exactly. It's not about danger to the queen itself. It's about **handing your opponent a free developing move**, like you just did twice.":
      'Exacto. No se trata del peligro para la dama. Se trata de **regalarle al rival una jugada de desarrollo**, como acabas de hacer dos veces.',
    'The real problem is **tempo** (a free move): your opponent develops a piece AND attacks your queen in the same move, so you fall behind in development for nothing.':
      'El problema de verdad es el **tiempo** (una jugada gratis): tu rival desarrolla una pieza Y ataca tu dama en la misma jugada, así que te quedas atrás en el desarrollo para nada.',
    "White's last move": 'La última jugada de las blancas',
    "Look at White's last move: the knight went **from f3 back to g1**. Good move or bad move?":
      'Mira la última jugada de las blancas: el caballo volvió **de f3 a g1**. ¿Buena o mala jugada?',
    'Bad move': 'Mala jugada',
    'Good move': 'Buena jugada',
    "Bad, for three reasons at once: it **wastes a whole move**, it breaks the \"don't move the same piece twice early\" rule, and it **undoes the one piece of progress** White had made. The knight is back exactly where it started.":
      'Mala, por tres motivos a la vez: **pierde una jugada entera**, rompe la regla de "no mover la misma pieza dos veces al principio" y **deshace el único progreso** que habían hecho las blancas. El caballo ha vuelto justo a donde empezó.',
    'This is as bad as opening moves get. The knight already reached a good square on f3, and this move **throws that away**. No capture, no threat, no development. Just backwards.':
      'Pocas jugadas de apertura son peores que esta. El caballo ya había llegado a una buena casilla en f3, y esta jugada **lo tira por la borda**. Sin captura, sin amenaza, sin desarrollo. Solo hacia atrás.',
    'Develop and attack': 'Desarrolla y ataca',
    'Qh5, **attacking the central pawn** on d5. Which move for Black completely neutralizes this queen move?':
      'Qh5, **atacando el peón central** de d5. ¿Qué jugada de las negras neutraliza por completo esta jugada de dama?',
    'Right. You **attacked the queen while defending the pawn**. Her move now makes no sense.':
      'Correcto. Has **atacado a la dama mientras defendías el peón**. Ahora su jugada no tiene sentido.',
    'Be6 defends d5. It also blocks your e-pawn and **ignores the queen**. Nf6 defends the pawn AND attacks her.':
      'Be6 defiende d5. Pero también bloquea tu peón de la columna e e **ignora a la dama**. Nf6 defiende el peón Y la ataca.',
    'Develop, defend, attack. One move, three jobs.':
      'Desarrollar, defender, atacar. Una jugada, tres funciones.',
    "Black's last move": 'La última jugada de las negras',
    "Last one. Look at Black's last move: the knight went **from c6 to a5**. Good move or bad move?":
      'La última. Mira la última jugada de las negras: el caballo fue **de c6 a a5**. ¿Buena o mala jugada?',
    'Right. Bad. The knight runs **to the edge**. And it moves **twice** in the opening. **Two principles broken** in one move.':
      'Correcto. Mala. El caballo se va **al borde**. Y se mueve **dos veces** en la apertura. **Dos principios rotos** en una sola jugada.',
    "It's bad. The knight runs **to the edge**, where it does little. And it moves **twice** while other pieces sit at home. **Two principles broken.**":
      'Es mala. El caballo se va **al borde**, donde hace poco. Y se mueve **dos veces** mientras otras piezas siguen en casa. **Dos principios rotos.**',
    'Edge knight, same piece twice. **Spot it, then punish it.**':
      'Caballo en el borde, la misma pieza dos veces. **Detéctalo y castígalo.**',
    'You mastered the opening mistakes today. Come back tomorrow for the next lesson!':
      'Hoy has dominado los errores de apertura. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 6
  'l2-d6-fork': {
    Fork: 'Horquilla',
    "That's the fork.": 'Eso es la horquilla.',
    "Two targets, one move, **opponent picks which one to lose**. You'll be looking for this every single game now.":
      'Dos objetivos, una jugada, y **el rival elige cuál perder**. A partir de ahora lo vas a buscar en todas tus partidas.',
    "**One piece, two targets, one move.** If a single piece attacks two things at once and the opponent can only save one, that's a fork.":
      '**Una pieza, dos objetivos, una jugada.** Si una sola pieza ataca dos cosas a la vez y el rival solo puede salvar una, eso es una horquilla.',
    '**One piece, two targets, one move.** Your opponent saves one. **You take the other.**':
      '**Una pieza, dos objetivos, una jugada.** Tu rival salva uno. **Tú te llevas el otro.**',
    "Let's fork!": '¡A por la horquilla!',
    FORK: 'HORQUILLA',
    'Knight forks two rooks': 'El caballo hace horquilla a dos torres',
    'Find the move that **hits both rooks** at once.':
      'Encuentra la jugada que **ataca las dos torres** a la vez.',
    "**Both rooks, one knight.** Black saved one. You ate the other. That's the fork.":
      '**Dos torres, un caballo.** Las negras salvaron una. Tú te comiste la otra. Eso es la horquilla.',
    'Hold on. A fork is **one piece attacking two targets** at the same time. This move hits one thing, or nothing. Find the knight jump that lands on a square attacking both rooks.':
      'Espera. Una horquilla es **una pieza que ataca dos objetivos** a la vez. Esta jugada ataca una cosa, o nada. Encuentra el salto de caballo que cae en una casilla desde la que ataca las dos torres.',
    'Black saved the f-rook. **Take the other one.**':
      'Las negras salvaron la torre de la columna f. **Captura la otra.**',
    'Pawn forks two pieces': 'El peón hace horquilla a dos piezas',
    'Even a pawn can fork. Find the push that **attacks both pieces**.':
      'Hasta un peón puede hacer horquilla. Encuentra el avance que **ataca las dos piezas**.',
    'A pawn forked **a knight and a bishop**, then took the bishop. Small piece, same idea: two targets, one move.':
      'Un peón hizo horquilla a **un caballo y un alfil** y luego capturó el alfil. Pieza pequeña, misma idea: dos objetivos, una jugada.',
    'Hold on. A fork is **one piece hitting two targets** at once. A pawn attacks diagonally. Find the square where both of its diagonal attacks land on an enemy piece.':
      'Espera. Una horquilla es **una pieza que ataca dos objetivos** a la vez. El peón ataca en diagonal. Encuentra la casilla desde la que sus dos ataques en diagonal caen sobre piezas rivales.',
    'The knight ran. **Take the bishop.**': 'El caballo ha huido. **Captura el alfil.**',
    'Knight forks king and rook': 'El caballo hace horquilla al rey y a la torre',
    'This one **gives check** too. Find the fork.':
      'Esta además **da jaque**. Encuentra la horquilla.',
    'Check first, rook next. When a fork includes **the king**, the other piece is already lost. The king **has to move first**.':
      'Primero el jaque, luego la torre. Cuando la horquilla incluye **al rey**, la otra pieza ya está perdida. El rey **tiene que moverse primero**.',
    "Hold on. A fork hits **two targets at once**. Find a knight move that gives check AND attacks something else valuable. That's what makes it a fork, not just a check.":
      'Espera. Una horquilla ataca **dos objetivos a la vez**. Encuentra una jugada de caballo que dé jaque Y ataque otra cosa valiosa. Eso es lo que la convierte en horquilla y no en un simple jaque.',
    'The king moved. **Now take the rook.**':
      'El rey se ha movido. **Ahora captura la torre.**',
    'Bishop forks rook and knight': 'El alfil hace horquilla a la torre y al caballo',
    'Bishops fork too. Along diagonals instead of knight jumps. **Find it.**':
      'Los alfiles también hacen horquilla. Por las diagonales en lugar de saltos de caballo. **Encuéntrala.**',
    'One bishop, two diagonals: **the knight on b7 and the rook on g2**. The rook ran. The knight paid. Same fork, different shape.':
      'Un alfil, dos diagonales: **el caballo de b7 y la torre de g2**. La torre huyó. El caballo lo pagó. La misma horquilla, otra forma.',
    'Hold on. A fork is **one piece, two targets**. Find the square where your bishop sits on one diagonal to an enemy piece AND on a different diagonal to another.':
      'Espera. Una horquilla es **una pieza, dos objetivos**. Encuentra la casilla desde la que tu alfil apunta a una pieza rival por una diagonal Y a otra por una diagonal distinta.',
    'The rook ran. **Take the knight.**': 'La torre ha huido. **Captura el caballo.**',
    'Knight forks queen and rook': 'El caballo hace horquilla a la dama y a la torre',
    'This fork **wins the most material** of the set.':
      'Esta horquilla **gana más material** que todas las demás.',
    "**The queen on d8 and the rook on h8**, both hit by one knight. The king couldn't take it: your bishop on b3 guards f7. Black saved the queen. **The rook is yours.**":
      '**La dama de d8 y la torre de h8**, las dos atacadas por un solo caballo. El rey no podía capturarlo: tu alfil de b3 protege f7. Las negras salvaron la dama. **La torre es tuya.**',
    "Hold on. A fork is **one piece attacking two targets** the opponent can't both save. Find the knight move that hits two pieces, and one of them is worth going out of your way for.":
      'Espera. Una horquilla es **una pieza que ataca dos objetivos** que el rival no puede salvar a la vez. Encuentra la jugada de caballo que ataca dos piezas, y una de ellas merece mucho la pena.',
    'The queen escaped. **Take the rook.**': 'La dama se ha escapado. **Captura la torre.**',
    'Real problem: find the fork': 'Problema real: encuentra la horquilla',
    'Time to shine': 'Hora de brillar',
    '**Three real problems.** No labels, no hand-holding. Solve all three and you can call yourself a **fork master**.':
      '**Tres problemas reales.** Sin etiquetas, sin ayuda. Resuelve los tres y **la horquilla será tuya**.',
    "Let's go!": '¡Vamos!',
    '**Find the fork.** Then collect.': '**Encuentra la horquilla.** Luego, cobra.',
    'Check plus a hanging bishop. **The king moves, the bishop falls.**':
      'Jaque más un alfil colgado. **El rey se mueve, el alfil cae.**',
    'Hold on. Look for a knight jump that **checks the king** and hits something else.':
      'Espera. Busca un salto de caballo que **dé jaque al rey** y ataque otra cosa.',
    'The king moved. **Take the bishop.**': 'El rey se ha movido. **Captura el alfil.**',
    'Busy board. **Find the fork** anyway.':
      'Tablero lleno. **Encuentra la horquilla** igualmente.',
    "Check and the b7 bishop in one jump. Bxd6 wasn't an option: **your g5 bishop takes the queen**.":
      'Jaque y el alfil de b7 en un solo salto. Bxd6 no era opción: **tu alfil de g5 captura la dama**.',
    'Hold on. Which knight jump **checks the king**? Look what else it hits.':
      'Espera. ¿Qué salto de caballo **da jaque al rey**? Mira qué más ataca.',
    'The king stepped aside. **Take the bishop.**':
      'El rey se ha apartado. **Captura el alfil.**',
    'Last one. The biggest prize of the day. **Find the fork.**':
      'El último. El mayor premio del día. **Encuentra la horquilla.**',
    "Check, queen, bishop. **Three targets.** h7 couldn't take: it's **pinned by your queen**. That's a fork master.":
      'Jaque, dama, alfil. **Tres objetivos.** El peón de h7 no podía capturar: está **clavado por tu dama**. Eso es dominar la horquilla.',
    'Hold on. Your knight can take a pawn **with check**. Can the h7 pawn really take back?':
      'Espera. Tu caballo puede capturar un peón **con jaque**. ¿De verdad puede recapturar el peón de h7?',
    'The king ran. **Take the queen.**': 'El rey ha huido. **Captura la dama.**',
    'You mastered the fork today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la horquilla. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 7 - partija protiv Mie
  'l2-pawny-4-game': {
    'Game vs Mia': 'Partida contra Mia',
    'Game over vs. Mia ({rating})': 'Fin de la partida contra Mia ({rating})',
    'Rated 700–950': 'Elo 700–950',
    'Meet Mia': 'Conoce a Mia',
    "**Mia plays fast and loves tactics.** Leave one piece loose and she'll find it. Today's rating: **{rating}**. Full game, no hints.":
      '**Mia juega rápido y le encanta la táctica.** Deja una pieza suelta y la encontrará. Elo de hoy: **{rating}**. Partida completa, sin pistas.',
    Ready: '¡A jugar!',
    Tactician: 'Especialista en táctica',
    "Make your first move **whenever you're ready**.":
      'Haz tu primera jugada **cuando quieras**.',
    "Another real game down. **No puzzles, no hints, just you.** That's the part that counts.":
      'Otra partida real jugada. **Sin ejercicios, sin pistas, solo tú.** Eso es lo que cuenta.',
    'I like sharp positions. Hope you do too.':
      'Me gustan las posiciones afiladas. Espero que a ti también.',
    'Careful. I see forks before I see anything else.':
      'Cuidado. Veo las horquillas antes que cualquier otra cosa.',
    'Your move took a while. Thinking hard or hoping?':
      'Tu jugada ha tardado. ¿Pensando mucho o rezando?',
    "I'd take that pawn. Then again, I take everything.":
      'Yo me comería ese peón. Aunque claro, yo me lo como todo.',
    "Fast is fine. Accurate is better. I'm working on it.":
      'Rápido está bien. Preciso es mejor. Estoy en ello.',
    "Nice. I didn't see that one coming.": 'Bien. Esa no la vi venir.',
    'One loose piece is all I need.': 'Una pieza suelta es todo lo que necesito.',
    'I learned what a pin is. I plan to use it on you.':
      'He aprendido lo que es una clavada. Pienso usarla contigo.',
    "You're making me think. I don't love it.":
      'Me estás haciendo pensar. No me encanta.',
    'Good game so far. I mean that.': 'Buena partida hasta ahora. Lo digo en serio.',
    'You mastered the mia today. Come back tomorrow for the next lesson!':
      'Hoy te has enfrentado a Mia. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 8
  'l2-d7-ladder-mate': {
    'Ladder Mate': 'Mate de la escalera',
    "That's the ladder mate.": 'Eso es el mate de la escalera.',
    'Two rooks, no other pieces needed, no calculation required. **Just the pattern**, repeated until the king runs out of board.':
      'Dos torres, sin más piezas, sin cálculo. **Solo el patrón**, repetido hasta que el rey se queda sin tablero.',
    'Ladder mate': 'Mate de la escalera',
    "Two rooks, taking turns. One **checks along the king's row** while the other **guards the row behind**, so the king only has one direction to go. Walk him to the edge, and the last check is mate.":
      'Dos torres, por turnos. Una **da jaque en la fila del rey** mientras la otra **vigila la fila de detrás**, así que el rey solo puede ir en una dirección. Llévalo hasta el borde, y el último jaque es mate.',
    "Two rooks take turns. One **checks along the king's row**. The other **guards the row behind**. Walk him to the edge. **The last check is mate.**":
      'Dos torres se turnan. Una **da jaque en la fila del rey**. La otra **vigila la fila de detrás**. Llévalo hasta el borde. **El último jaque es mate.**',
    "Let's go": 'Vamos',
    MATE: 'MATE',
    'Ladder mate: 2 checks, then mate': 'Mate de la escalera: 2 jaques y mate',
    "White to move. Check with the rook that's **aligned with the king's row**.":
      'Juegan blancas. Da jaque con la torre que está **alineada con la fila del rey**.',
    'One row closer to the edge. Same idea again: **the other rook takes its turn**.':
      'Una fila más cerca del borde. La misma idea otra vez: **ahora le toca a la otra torre**.',
    "He's **out of rows**. One more check and there's nowhere left.":
      'Se ha **quedado sin filas**. Un jaque más y no le queda adónde ir.',
    WALL: 'MURO',
    CHECK: 'JAQUE',
    "**That's the ladder.** Two rooks, taking turns, and the king runs out of board.":
      '**Esa es la escalera.** Dos torres, por turnos, y el rey se queda sin tablero.',
    "Hold on. Check with the rook that's **already lined up** with the king's row. The other rook's job right now is just to **guard the row behind him**.":
      'Espera. Da jaque con la torre que **ya está alineada** con la fila del rey. La tarea de la otra torre ahora es solo **vigilar la fila de detrás**.',
    'Ladder mate: 3 checks, then mate': 'Mate de la escalera: 3 jaques y mate',
    'One row further this time. Same pattern. **Find the checking rook.**':
      'Esta vez, una fila más. El mismo patrón. **Encuentra la torre que da jaque.**',
    "Up one row. **Other rook's turn.**": 'Una fila más arriba. **Le toca a la otra torre.**',
    "Same ladder, **one extra rung**. You'll barely need the hints by the next one.":
      'La misma escalera, **con un peldaño más**. En la próxima casi no necesitarás las pistas.',
    "Hold on. Same rule as before: **the rook that's already on the king's row** is the one that checks. The other one just watches the row behind.":
      'Espera. La misma regla de antes: **la torre que ya está en la fila del rey** es la que da jaque. La otra solo vigila la fila de detrás.',
    'Ladder mate: 4 checks, then mate': 'Mate de la escalera: 4 jaques y mate',
    'Longest version. Your rooks start **below the king**. Check, he steps up, **other rook checks**. All the way to mate.':
      'La versión más larga. Tus torres empiezan **por debajo del rey**. Jaque, él sube, **la otra torre da jaque**. Hasta el mate.',
    "Four checks, one pattern, repeated. **That's the whole technique.** You can do this with any two rooks, anywhere on the board.":
      'Cuatro jaques, un patrón, repetido. **Esa es toda la técnica.** Puedes hacerlo con dos torres cualesquiera, en cualquier parte del tablero.',
    "Hold on. The rook on the row **right below the king** is your guard. It stays put. **The other rook checks** on the king's row.":
      'Espera. La torre de la fila **justo debajo del rey** es tu guardia. Se queda quieta. **La otra torre da jaque** en la fila del rey.',
    'What if Black plays tricky?': '¿Y si las negras se defienden con astucia?',
    'Same position as before. This time **Black defends better**. Start the ladder.':
      'La misma posición de antes. Esta vez **las negras defienden mejor**. Empieza la escalera.',
    'The king steps **toward your rook**. Keep going.': 'El rey va **hacia tu torre**. Sigue.',
    'Aha! The king **guards h7** now. Check there and he takes your rook. What now?':
      '¡Ajá! Ahora el rey **protege h7**. Da jaque ahí y te captura la torre. ¿Y ahora qué?',
    "Now the rook is **far enough**. The king is slow, it can't catch it. Back to the ladder.":
      'Ahora la torre está **lo bastante lejos**. El rey es lento y no puede alcanzarla. Volvemos a la escalera.',
    'One more.': 'Uno más.',
    GUARDED: 'PROTEGIDA',
    'MOVE ME': 'MUÉVEME',
    "Move the rook **along the same rank, as far as possible**, without sharing a file with the other rook. That's the solution!":
      'Mueve la torre **por la misma fila, lo más lejos posible**, sin quedar en la misma columna que la otra torre. ¡Esa es la solución!',
    'Hold on. A check on h7 just hangs the rook. Move it **along its rank, as far away as possible**, without sharing a file with the other rook.':
      'Espera. Un jaque en h7 solo deja la torre colgada. Muévela **por su fila, lo más lejos posible**, sin quedar en la misma columna que la otra torre.',
    'FAR AWAY': 'MUY LEJOS',
    'CHECK HERE': 'JAQUE AQUÍ',
    "Well done! You made it even though **Black played the best defense possible**. When the king blocks your check, move the rook **as far away as possible**. Just don't bump into your other rook!":
      '¡Muy bien! Lo has conseguido aunque **las negras han jugado la mejor defensa posible**. Cuando el rey tape tu jaque, lleva la torre **lo más lejos posible**. ¡Solo no choques con tu otra torre!',
    'You mastered the ladder mate today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el mate de la escalera. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 9
  'l2-d8-opposition-2': {
    'Opposition 2.0: Winning': 'Oposición 2.0: ganar',
    "That's applied opposition.": 'Eso es la oposición en la práctica.',
    'King in front of the pawn, **take the opposition**, and the defender has to step aside. Get your king to the 6th rank and **the win is yours**.':
      'Rey delante del peón, **toma la oposición** y el defensor tiene que apartarse. Lleva tu rey a la sexta fila y **la victoria es tuya**.',
    "You already know what opposition is. Now let's **use it to win** a king and pawn endgame: push the defending king aside and walk your pawn home.":
      'Ya sabes lo que es la oposición. Ahora vamos a **usarla para ganar** un final de rey y peón: aparta al rey defensor y lleva tu peón hasta el final.',
    'Kings face off with **one square between them**. The side to move has to step aside. **Take the opposition**, and your king walks your pawn home.':
      'Los reyes quedan frente a frente con **una casilla entre ellos**. El bando que mueve tiene que apartarse. **Toma la oposición** y tu rey llevará el peón hasta el final.',
    'Quiz me': 'Ponme a prueba',
    OPPOSITION: 'OPOSICIÓN',
    'White to move': 'Juegan blancas',
    "White to move. White's king **controls the pawn's path** to the promotion square. Black's king isn't anywhere near the action. Winning or drawing?":
      'Juegan blancas. El rey blanco **controla el camino del peón** hasta la casilla de coronación. El rey negro no está ni cerca de la acción. ¿Victoria o tablas?',
    'White wins': 'Ganan blancas',
    Draw: 'Tablas',
    "Right. When the defending king is this far away, **it doesn't matter who has the move**. White walks the pawn home.":
      'Correcto. Cuando el rey defensor está tan lejos, **da igual a quién le toque mover**. Las blancas llevan el peón hasta el final.',
    "Black's king is **completely out of the picture**. This one wins itself. The real skill comes in the next few questions.":
      'El rey negro está **completamente fuera de juego**. Esta se gana sola. La habilidad de verdad llega en las siguientes preguntas.',
    'Next one.': 'Siguiente.',
    'Now you play it': 'Ahora juegas tú',
    'Now you play it. **King first**: grab the promotion square.':
      'Ahora juegas tú. **Primero el rey**: toma la casilla de coronación.',
    '**Kd7.** Your king **guards e8**. He can never get in front of the pawn now.':
      '**Kd7.** Tu rey **protege e8**. Ya nunca podrá ponerse delante del peón.',
    'The pawn walks. **The road is clear.**': 'El peón avanza. **El camino está libre.**',
    GUARDED: 'PROTEGIDA',
    PATH: 'CAMINO',
    '**Queen.** King first, pawn second. Every time.':
      '**Dama.** Primero el rey, después el peón. Siempre.',
    "That's legal. The **Queen** is always the strongest choice. **Promote to a Queen.**":
      'Es legal. La **dama** es siempre la elección más fuerte. **Corona dama.**',
    'Hold on. Follow the plan: **opposition first**, then **guard the promotion square**, then push.':
      'Espera. Sigue el plan: **primero la oposición**, después **protege la casilla de coronación**, después avanza.',
    'The 6th rank': 'La sexta fila',
    "**Look at the diagram.** Whenever your king reaches **the 6th rank in front of your pawn** (the 3rd if you're Black), **you win**. Doesn't matter who's to move. Works for every pawn except the a- and h-pawns.":
      '**Mira el diagrama.** Siempre que tu rey llega a **la sexta fila delante de tu peón** (la tercera si juegas con negras), **ganas**. Da igual a quién le toque mover. Vale para todos los peones salvo los de las columnas a y h.',
    "Black's king **sits on the promotion square**. Use the opposition to kick it off, then take that square with your own king. Winning or drawing?":
      'El rey negro **está en la casilla de coronación**. Usa la oposición para echarlo y luego toma esa casilla con tu rey. ¿Victoria o tablas?',
    'Right. Kc6 takes the opposition, the king **has to step off c8**, and Kb7 takes the square for good. Game over.':
      'Correcto. Kc6 toma la oposición, el rey **tiene que salir de c8** y Kb7 se queda con la casilla para siempre. Se acabó.',
    'Use the opposition to **force the king off the promotion square**. Kc6, the king steps aside, Kb7. The pawn walks in.':
      'Usa la oposición para **sacar al rey de la casilla de coronación**. Kc6, el rey se aparta, Kb7. El peón entra.',
    'Now you play it. **Take the opposition** first.':
      'Ahora juegas tú. Primero, **toma la oposición**.',
    '**Opposition.** He has to step off c8.': '**Oposición.** Tiene que salir de c8.',
    '**Kb7.** The promotion square **belongs to you**. Now the pawn runs.':
      '**Kb7.** La casilla de coronación **es tuya**. Ahora el peón corre.',
    '**Queen.** Opposition first, then the square, then the pawn.':
      '**Dama.** Primero la oposición, luego la casilla, luego el peón.',
    'Same position as the demo. **White to move.** Can your king get to the 6th rank? Winning or drawing?':
      'La misma posición que en el ejemplo. **Juegan blancas.** ¿Puede tu rey llegar a la sexta fila? ¿Victoria o tablas?',
    'Right. **Ke6 takes the opposition**, the black king steps aside, and White fights for the promotion square. Just as we learned.':
      'Correcto. **Ke6 toma la oposición**, el rey negro se aparta y las blancas luchan por la casilla de coronación. Tal y como aprendimos.',
    'White moving first is **good news** here. Ke6 takes the opposition. A king on the 6th rank in front of its pawn wins.':
      'Que las blancas muevan primero es **una buena noticia** aquí. Ke6 toma la oposición. Un rey en la sexta fila delante de su peón gana.',
    'Now you play it. **King first.** Take the opposition.':
      'Ahora juegas tú. **Primero el rey.** Toma la oposición.',
    '**Ke6. Opposition**, and your king is on **the 6th rank**. Winning position.':
      '**Ke6. Oposición**, y tu rey está en **la sexta fila**. Posición ganadora.',
    '**Kd7.** Your king **guards e8** and the whole road.':
      '**Kd7.** Tu rey **protege e8** y todo el camino.',
    'Now the pawn moves. **The king leads, the pawn follows.**':
      'Ahora mueve el peón. **El rey abre camino, el peón lo sigue.**',
    '**Queen.** One opposition move decided all of it.':
      '**Dama.** Una jugada de oposición lo decidió todo.',
    "Last one. The king isn't coming straight down the file this time. **It's coming from the side.** Winning or drawing?":
      'La última. Esta vez el rey no viene recto por la columna. **Viene por un lado.** ¿Victoria o tablas?',
    "That's right! Just as we learned: **use the opposition to push the king away** and support your pawn to promotion.":
      '¡Eso es! Tal y como aprendimos: **usa la oposición para apartar al rey** y acompaña a tu peón hasta la coronación.',
    "Take the opposition whenever you can. That's how you **force the king away** from the pawn's promotion square.":
      'Toma la oposición siempre que puedas. Así es como **alejas al rey** de la casilla de coronación del peón.',
    'King in front, **opposition taken**, pawn walks home.':
      'Rey delante, **oposición tomada**, el peón llega hasta el final.',
    'Now you play it. **Opposition from the side.**':
      'Ahora juegas tú. **Oposición por un lado.**',
    '**Ke6. Opposition**, from the side this time.':
      '**Ke6. Oposición**, esta vez por un lado.',
    '**Kf7.** Your king **guards e8**. The pawn just keeps marching.':
      '**Kf7.** Tu rey **protege e8**. El peón solo tiene que seguir avanzando.',
    '**Queen.** Same idea, different direction.':
      '**Dama.** La misma idea, otra dirección.',
    'King or pawn first?': '¿Primero el rey o el peón?',
    'King first, pawn second': 'Primero el rey, después el peón',
    'Push the pawn first and it runs ahead **alone**. His king steps in front of it. **Draw.** Your king goes first and clears the road. **The pawn follows.**':
      'Avanza primero el peón y se queda **solo**. Su rey se le pone delante. **Tablas.** Tu rey va primero y abre el camino. **El peón lo sigue.**',
    ALONE: 'SOLO',
    BLOCKED: 'BLOQUEADO',
    'TOO FAR': 'DEMASIADO LEJOS',
    'Which move **wins**? Tap it, or play it on the board.':
      '¿Qué jugada **gana**? Púlsala o juégala en el tablero.',
    'e4 (pawn first)': 'e4 (primero el peón)',
    'Kd2 (king first)': 'Kd2 (primero el rey)',
    'Right. **King first.** Kd2, Ke3, Ke4: your king walks in front of the pawn. Push e4 first and his king blocks it. **Draw.**':
      'Correcto. **Primero el rey.** Kd2, Ke3, Ke4: tu rey camina delante del peón. Si avanzas e4 primero, su rey lo bloquea. **Tablas.**',
    'Not that one. **King first.** Push the pawn early and his king plants itself in front of it. **Draw.** Kd2 wins.':
      'Esa no. **Primero el rey.** Si avanzas el peón pronto, su rey se planta delante. **Tablas.** Kd2 gana.',
    'Win it': 'Gánalo',
    'Part 2: Win it': 'Parte 2: gánalo',
    "Now you play. **Win this endgame** against a defender that doesn't make mistakes. Queen the pawn and he can't take it: that's the win.":
      'Ahora juegas tú. **Gana este final** contra un defensor que no comete errores. Corona el peón sin que pueda capturarlo: esa es la victoria.',
    '**King first** into action.': '**Primero el rey** entra en acción.',
    '**Take the opposition** whenever you can.': '**Toma la oposición** siempre que puedas.',
    '**Take squares.** Reach the 6th rank in front of the pawn.':
      '**Gana casillas.** Llega a la sexta fila delante del peón.',
    'Stuck? **Hint** shows the move and why.':
      '¿Te has atascado? La **Pista** te enseña la jugada y el porqué.',
    'White to move. The defender plays **the best defense there is**. Lead with the king, not the pawn.':
      'Juegan blancas. El defensor juega **la mejor defensa posible**. Avanza con el rey, no con el peón.',
    '**Winning position!** King on the 6th, in front of the pawn. Now walk it home.':
      '**¡Posición ganadora!** Rey en la sexta, delante del peón. Ahora llévalo hasta el final.',
    '**King first.** The pawn waits. Your king leads the way.':
      '**Primero el rey.** El peón espera. Tu rey abre camino.',
    '**King into action.** Push the pawn early and his king blocks it.':
      '**Rey en acción.** Si avanzas el peón pronto, su rey lo bloquea.',
    'Pawn forward. **Your king already cleared the road.**':
      'Peón adelante. **Tu rey ya ha abierto el camino.**',
    '**Good.** The king leads, the pawn follows.':
      '**Bien.** El rey abre camino, el peón lo sigue.',
    "**Take squares.** Every step forward is ground he can't have.":
      '**Gana casillas.** Cada paso adelante es terreno que él no puede tener.',
    '**Gain ground.** Aim for the 6th rank in front of the pawn.':
      '**Gana terreno.** Apunta a la sexta fila delante del peón.',
    '**Keep walking.** Your king in front, his king pushed back.':
      '**Sigue avanzando.** Tu rey delante, el suyo empujado hacia atrás.',
    '**Look for the opposition.** Kings face to face, one square apart, his move.':
      '**Busca la oposición.** Reyes frente a frente, con una casilla entre ellos, y le toca mover a él.',
    '**Opposition first.** Make his king give way.':
      '**Primero la oposición.** Haz que su rey ceda.',
    '**Opposition.** His king has to step aside now.':
      '**Oposición.** Ahora su rey tiene que apartarse.',
    "**You've got the opposition.** Now he's the one who has to give way.":
      '**Tienes la oposición.** Ahora es él quien tiene que ceder.',
    "**Kings face to face, his move.** That's exactly where you want them.":
      '**Reyes frente a frente, le toca a él.** Justo como quieres.',
    "That's a draw. **The opposition slipped away.** Back to the start. Lead with the king this time.":
      'Eso son tablas. **Se te escapó la oposición.** Volvemos al principio. Esta vez avanza con el rey.',
    "**Queen.** You won it against the best defense. That's applied opposition.":
      '**Dama.** Lo has ganado contra la mejor defensa. Eso es la oposición en la práctica.',
    'You mastered the opposition today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la oposición. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 10
  'l2-d9-development': {
    'Piece Development': 'Desarrollo de piezas',
    "That's the development order.": 'Ese es el orden del desarrollo.',
    "Knights toward the center, bishops where they're aimed, **king safe**, then rooks and queen join **a game that's already set up in your favor**.":
      'Caballos hacia el centro, alfiles hacia donde apuntan, **rey a salvo**, y luego torres y dama se suman a **una partida que ya está planteada a tu favor**.',
    'Piece development': 'Desarrollo de piezas',
    "Five habits that decide **who's ready to fight first**: knights toward the center, light pieces (bishops/knights) before heavy (rooks/queen) ones, the queen staying home a little longer, and rooks that end up **exactly where they're most useful**.":
      'Cinco hábitos que deciden **quién está listo para luchar primero**: caballos hacia el centro, piezas menores (alfiles/caballos) antes que las mayores (torres/dama), la dama un poco más en casa, y torres que acaban **justo donde más sirven**.',
    '**Knights out first**, toward the center. **Bishops next. Castle.** Then rooks to open files. The queen joins **only with a real reason**.':
      '**Primero salen los caballos**, hacia el centro. **Después los alfiles. Enroque.** Luego las torres a las columnas abiertas. La dama se suma **solo con un motivo real**.',
    "Let's go": 'Vamos',
    'Develop the knight': 'Desarrolla el caballo',
    'Develop the knight: **toward the center, not the edge**.':
      'Desarrolla el caballo: **hacia el centro, no hacia el borde**.',
    "**c3 is a central square too.** Start with the other knight this time. You'll see why in a second.":
      '**c3 también es una casilla central.** Esta vez empieza con el otro caballo. Enseguida verás por qué.',
    "Right. **f3 hits e5 and d4**, and it's one step closer to castling. A knight on the rim is dim: h3 or a3 barely do anything.":
      'Correcto. **f3 ataca e5 y d4**, y queda un paso más cerca del enroque. Caballo en el borde, caballo perdido: h3 o a3 apenas hacen nada.',
    'Hold on. **Knights want central squares**: f3 and c3 for White, f6 and c6 for Black. The edge of the board is the last place a knight wants to be.':
      'Espera. **Los caballos quieren casillas centrales**: f3 y c3 para las blancas, f6 y c6 para las negras. El borde del tablero es el último sitio donde quiere estar un caballo.',
    'Quick check': 'Prueba rápida',
    'Quick check. Why do most players develop their **KINGSIDE knight** (f3 for White, f6 for Black) before almost anything else?':
      'Prueba rápida. ¿Por qué la mayoría de los jugadores desarrolla su **caballo del FLANCO DE REY** (f3 con blancas, f6 con negras) antes que casi todo lo demás?',
    "Because it's usually the strongest piece on the board":
      'Porque suele ser la pieza más fuerte del tablero',
    'Because it clears the way to castle quickly': 'Porque despeja el camino para enrocar rápido',
    'Because the rules require it to move first': 'Porque las reglas obligan a moverlo primero',
    "Exactly. Once that knight's off g1 (or g8), **only the bishop stands between your king and castling**. Getting your king safe early is one of the biggest priorities in the opening.":
      'Exacto. Cuando ese caballo sale de g1 (o g8), **solo el alfil queda entre tu rey y el enroque**. Poner el rey a salvo pronto es una de las mayores prioridades de la apertura.',
    "The real reason is **castling**. With the knight off its home square, you're one bishop move away from getting your king safe.":
      'El motivo real es el **enroque**. Con el caballo fuera de su casilla inicial, te falta una jugada de alfil para poner el rey a salvo.',
    'Next one.': 'Siguiente.',
    Bishops: 'Alfiles',
    "Bishops are different from knights. There's **no single \"best square\"**, because it depends on your pawn structure and what opening you're playing. What's usually true: **the KING'S bishop tends to come out first**, because, like the knight, it's also standing between your king and castling.":
      'Los alfiles son distintos de los caballos. No hay **una única "mejor casilla"**, porque depende de tu estructura de peones y de la apertura que juegues. Lo que suele cumplirse: **el alfil del REY suele salir primero**, porque, igual que el caballo, también está entre tu rey y el enroque.',
    'See an example.': 'Mira un ejemplo.',
    'See example': 'Ver ejemplo',
    'The Italian Game': 'La Apertura Italiana',
    '**The Italian Game**, 1.e4 e5 2.Nf3 Nc6 3.Bc4: the bishop **aims straight at f7**, and castling is one move away.':
      '**La Apertura Italiana**, 1.e4 e5 2.Nf3 Nc6 3.Bc4: el alfil **apunta directamente a f7**, y el enroque está a una jugada.',
    'Next example.': 'Siguiente ejemplo.',
    'Next example': 'Siguiente ejemplo',
    'The Ruy Lopez': 'La Ruy López',
    '**The Ruy Lopez.** White plays 3.Bb5 instead, **pinning the knight on c6**. Different diagonal, same idea: the king\'s bishop leads, and it goes **where it does the most damage in THAT specific position**, not a fixed square you memorize. Both are fine.':
      '**La Ruy López.** Esta vez las blancas juegan 3.Bb5, **clavando el caballo de c6**. Otra diagonal, la misma idea: el alfil del rey sale primero y va **donde más daño hace EN ESA posición concreta**, no a una casilla fija que te aprendes de memoria. Las dos son buenas.',
    'White to move': 'Juegan blancas',
    "Almost everything is developed. Castling or the bishop first? Let's stick with **what we know is solid for sure**, and we can choose the best square for the bishop later!":
      'Casi todo está desarrollado. ¿Enroque o alfil primero? Quedémonos con **lo que sabemos seguro que es sólido**, ¡y ya elegiremos la mejor casilla para el alfil más tarde!',
    'Right. Castling is a move **we know is bound to happen**. A safe king is what matters most! We can pick a square for the bishop later.':
      'Correcto. El enroque es una jugada que **sabemos que va a llegar sí o sí**. ¡Un rey a salvo es lo que más importa! La casilla del alfil la elegimos después.',
    "Rb1 doesn't accomplish anything here. **Think about the safety of your king.**":
      'Rb1 no consigue nada aquí. **Piensa en la seguridad de tu rey.**',
    'Black to move': 'Juegan negras',
    'Black to move. Which is **the better move** here?':
      'Juegan negras. ¿Cuál es **la mejor jugada** aquí?',
    "Right. Nf6 **develops a piece toward the center**. Qe7 gets the queen out for no reason, and it **blocks Black's own bishop on f8** from getting out through e7.":
      'Correcto. Nf6 **desarrolla una pieza hacia el centro**. Qe7 saca la dama sin motivo y **bloquea el propio alfil negro de f8**, que ya no puede salir por e7.',
    "Qe7 doesn't threaten anything and **blocks your own bishop's diagonal**. Nf6 is a normal developing move that does real work.":
      'Qe7 no amenaza nada y **bloquea la diagonal de tu propio alfil**. Nf6 es una jugada normal de desarrollo que hace un trabajo de verdad.',
    'Last one.': 'La última.',
    'Finish your development': 'Termina tu desarrollo',
    'Both sides are castled. **One light piece is still at home.** Develop it with purpose.':
      'Los dos bandos se han enrocado. **Una pieza menor sigue en casa.** Desarróllala con un propósito.',
    '**Good move.** Rook to the open file. One **light piece is still at home**. Find it and develop it first.':
      '**Buena jugada.** Torre a la columna abierta. Una **pieza menor sigue en casa**. Encuéntrala y desarróllala primero.',
    '**Bg5.** Your last light piece is out, and it **pins the f6 knight** to the queen. Now every minor piece is working.':
      '**Bg5.** Tu última pieza menor ha salido y **clava el caballo de f6** a la dama. Ahora todas las piezas menores están trabajando.',
    'Hold on. Look at your back rank. **One bishop never moved.** Give it a good square.':
      'Espera. Mira tu primera fila. **Un alfil no se ha movido nunca.** Dale una buena casilla.',
    'You mastered the development today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el desarrollo. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 11
  'l2-d10-opening-names': {
    'Basic Openings & Names': 'Aperturas básicas y sus nombres',
    'Five openings, five names.': 'Cinco aperturas, cinco nombres.',
    "You'll see these constantly once you start looking: **the bishop's square, the extra pawn move, the knight count**. Small details, instant recognition.":
      'Las vas a ver constantemente en cuanto empieces a fijarte: **la casilla del alfil, el avance de peón de más, el número de caballos**. Pequeños detalles, reconocimiento inmediato.',
    'Basic openings & names': 'Aperturas básicas y sus nombres',
    'Five setups **every serious player recognizes on sight**. Learn to name them first. Then we test you.':
      'Cinco planteamientos que **todo jugador serio reconoce a simple vista**. Primero aprende sus nombres. Después te ponemos a prueba.',
    'Same first moves, **very different games**. Five setups every serious player **recognizes on sight**. Learn the names. Then we test you.':
      'Las mismas primeras jugadas, **partidas muy distintas**. Cinco planteamientos que todo jugador serio **reconoce a simple vista**. Aprende los nombres. Después te ponemos a prueba.',
    'Show me': 'Enséñamelo',
    'Italian Game': 'Apertura Italiana',
    "This is **the Italian Game**. The bishop goes to **c4**, aiming straight at f7, the weakest square in Black's camp. Every serious player knows this setup on sight.":
      'Esta es la **Apertura Italiana**. El alfil va a **c4**, apuntando directamente a f7, la casilla más débil del campo negro. Todo jugador serio reconoce este planteamiento a simple vista.',
    'Ruy Lopez': 'Ruy López',
    "This is **the Ruy Lopez**, or the Spanish. Same first moves. This time the bishop goes to **b5**, attacking the knight that's defending e5. Quieter-looking than the Italian, and **the most respected e4 opening there is**.":
      'Esta es la **Ruy López**, o Apertura Española. Las mismas primeras jugadas. Esta vez el alfil va a **b5**, atacando el caballo que defiende e5. Parece más tranquila que la Italiana y es **la apertura de e4 más respetada que existe**.',
    'Scotch Game': 'Apertura Escocesa',
    'This is **the Scotch Game**. Instead of developing a bishop, White **strikes the center immediately with d4**, usually trading pawns right away and opening the position fast.':
      'Esta es la **Apertura Escocesa**. En lugar de desarrollar un alfil, las blancas **atacan el centro de inmediato con d4**, normalmente cambiando peones enseguida y abriendo la posición rápido.',
    'Four Knights Game': 'Apertura de los Cuatro Caballos',
    "This is **the Four Knights Game**, named for exactly what you'd guess. Both sides develop **both knights** before either bishop comes out. Simple, solid, symmetrical.":
      'Esta es la **Apertura de los Cuatro Caballos**, y el nombre dice exactamente lo que imaginas. Los dos bandos desarrollan **los dos caballos** antes de sacar ningún alfil. Sencilla, sólida, simétrica.',
    "King's Gambit": 'Gambito de Rey',
    "This is **the King's Gambit**. White **offers a pawn on move two** for faster development and an early attack. The boldest of the five. Rare at the top level now. Every player should still recognize it.":
      'Este es el **Gambito de Rey**. Las blancas **ofrecen un peón en la segunda jugada** a cambio de un desarrollo más rápido y un ataque temprano. La más atrevida de las cinco. Hoy es rara en la élite, pero todo jugador debería reconocerla.',
    Quiz: 'Quiz',
    "Five openings, five names, five setups. **Now let's see if they stuck.**":
      'Cinco aperturas, cinco nombres, cinco planteamientos. **Ahora veamos si se te han quedado.**',
    'Quiz me': 'Ponme a prueba',
    'Name the opening': 'Nombra la apertura',
    "What's this opening called?": '¿Cómo se llama esta apertura?',
    'Right, **the Ruy Lopez**. Bishop to b5, attacking the defender of e5.':
      'Correcto, **la Ruy López**. Alfil a b5, atacando al defensor de e5.',
    "This is **the Ruy Lopez**. The giveaway is **the bishop on b5**, not c4. It's attacking Black's knight, not aiming at f7.":
      'Esta es la **Ruy López**. La pista es **el alfil en b5**, no en c4. Ataca al caballo negro, no apunta a f7.',
    'Next one.': 'Siguiente.',
    'And this one?': '¿Y esta?',
    'Right, **the Italian Game**. Bishop on c4, eyeing f7.':
      'Correcto, **la Apertura Italiana**. Alfil en c4, apuntando a f7.',
    "This is **the Italian Game**. **The bishop on c4** aiming at f7 is the signature. Compare it to the Ruy Lopez's bishop on b5.":
      'Esta es la **Apertura Italiana**. **El alfil en c4** apuntando a f7 es su sello. Compáralo con el alfil en b5 de la Ruy López.',
    'This one looks different from the rest. What is it?':
      'Esta parece distinta de las demás. ¿Cuál es?',
    "Right, **the King's Gambit**. A pawn offered on move two for speed and attack.":
      'Correcto, **el Gambito de Rey**. Un peón ofrecido en la segunda jugada a cambio de velocidad y ataque.',
    "This is **the King's Gambit**. No knight has even moved yet. White's second move is **f4, offering a pawn**.":
      'Este es el **Gambito de Rey**. Todavía no se ha movido ningún caballo. La segunda jugada de las blancas es **f4, ofreciendo un peón**.',
    "What's this setup called?": '¿Cómo se llama este planteamiento?',
    'Right, **the Four Knights Game**. Count them: all four are already out.':
      'Correcto, **la Apertura de los Cuatro Caballos**. Cuéntalos: los cuatro ya han salido.',
    'This is **the Four Knights Game**. The name is literal: **count the knights** on the board.':
      'Esta es la **Apertura de los Cuatro Caballos**. El nombre es literal: **cuenta los caballos** del tablero.',
    'Last one.': 'La última.',
    'Last one. What is this?': 'La última. ¿Qué es esto?',
    'Right, **the Scotch Game**. White strikes the center with d4 instead of developing a bishop first.':
      'Correcto, **la Apertura Escocesa**. Las blancas atacan el centro con d4 en lugar de desarrollar primero un alfil.',
    'This is **the Scotch Game**. No bishop has moved. White goes **straight for the center with d4**.':
      'Esta es la **Apertura Escocesa**. No se ha movido ningún alfil. Las blancas van **directas al centro con d4**.',
    'Five for five on the names.': 'Cinco de cinco con los nombres.',
    'Learn it: the Scotch Game': 'Apréndela: la Apertura Escocesa',
    'Play the Scotch': 'Juega la Escocesa',
    'You know the names. Now learn **one opening for real**: the first **six moves of the Scotch Game**, and why each one is played. Then you play it **from memory**.':
      'Ya conoces los nombres. Ahora aprende **una apertura de verdad**: las primeras **seis jugadas de la Apertura Escocesa** y por qué se juega cada una. Después la jugarás **de memoria**.',
    "Let's play": 'A jugar',
    "**One move at a time.** Follow the arrow. I'll play Black.":
      '**Una jugada cada vez.** Sigue la flecha. Yo juego con negras.',
    'Not quite. Follow **the Scotch** plan. The arrow shows the move.':
      'Todavía no. Sigue el plan de la **Escocesa**. La flecha te enseña la jugada.',
    "That's an **illegal move**. Follow the Scotch line. Stuck? Tap **Hint**.":
      'Esa es una **jugada ilegal**. Sigue la línea de la Escocesa. ¿Te has atascado? Pulsa **Pista**.',
    '**e4** takes a central square and opens lines for the queen and bishop. Black answers **e5**.':
      '**e4** ocupa una casilla central y abre líneas para la dama y el alfil. Las negras responden **e5**.',
    '**Nf3** develops and attacks e5. Black defends it with **Nc6**.':
      '**Nf3** desarrolla y ataca e5. Las negras lo defienden con **Nc6**.',
    "**d4.** That's the Scotch: White hits the center **right away**. Black takes: **exd4**.":
      '**d4.** Esa es la Escocesa: las blancas atacan el centro **de inmediato**. Las negras capturan: **exd4**.',
    '**Nxd4** takes back with a piece, now **in the center**. Black brings the bishop to **c5**, aiming at your knight.':
      '**Nxd4** recaptura con una pieza, ahora **en el centro**. Las negras llevan el alfil a **c5**, apuntando a tu caballo.',
    '**Nb3** steps away from the attack and **hits the bishop**. Black keeps it safe on **b6**.':
      '**Nb3** se aparta del ataque y **ataca al alfil**. Las negras lo ponen a salvo en **b6**.',
    '**Nc3** develops and guards e4. Black develops too: **Nf6** hits e4.':
      '**Nc3** desarrolla y protege e4. Las negras también desarrollan: **Nf6** ataca e4.',
    'Six moves of a real opening. **Center first, pieces out, nothing wasted.**':
      'Seis jugadas de una apertura de verdad. **Primero el centro, piezas fuera, nada desperdiciado.**',
    "Now let's see if it stuck. Same line, **from memory**.":
      'Ahora veamos si se te ha quedado. La misma línea, **de memoria**.',
    'Test yourself: the Scotch Game': 'Ponte a prueba: la Apertura Escocesa',
    "Same six moves, **from memory**. No arrows. I'll play Black.":
      'Las mismas seis jugadas, **de memoria**. Sin flechas. Yo juego con negras.',
    'Think back to **the line you just played**.': 'Recuerda **la línea que acabas de jugar**.',
    '**The Scotch is yours.** Six moves, every one with a reason.':
      '**La Escocesa es tuya.** Seis jugadas, cada una con su motivo.',
    'You mastered the openings today. Come back tomorrow for the next lesson!':
      'Hoy has dominado las aperturas. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 12
  'l2-d11-skewer': {
    Skewer: 'Enfilada',
    "That's the skewer.": 'Eso es la enfilada.',
    "**Force the big piece to move, take what's behind it.** Same family as the pin, just pointed the other way.":
      '**Obliga a la pieza grande a moverse y captura lo que hay detrás.** De la misma familia que la clavada, solo que al revés.',
    "**The opposite of a pin.** A pin traps the weaker piece in front. A skewer forces **the stronger piece in front to move**. Whatever's standing behind it is next.":
      '**Lo contrario de una clavada.** La clavada atrapa a la pieza más débil que está delante. La enfilada obliga a **moverse a la pieza más fuerte que está delante**. Lo que haya detrás es lo siguiente.',
    '**The opposite of a pin.** You attack **the stronger piece in front**. It has to move. **Whatever stands behind it falls.**':
      '**Lo contrario de una clavada.** Atacas a **la pieza más fuerte que está delante**. Tiene que moverse. **Lo que haya detrás cae.**',
    "Let's skewer!": '¡A por la enfilada!',
    CHECK: 'JAQUE',
    NEXT: 'DESPUÉS',
    'Rook skewers king and rook': 'La torre hace una enfilada al rey y a la torre',
    "His **king** and his **rook** stand on the same file. Check the king. Then see **what's standing behind it**.":
      'Su **rey** y su **torre** están en la misma columna. Da jaque al rey. Luego mira **qué hay detrás**.',
    KING: 'REY',
    ROOK: 'TORRE',
    BEHIND: 'DETRÁS',
    SKEWER: 'ENFILADA',
    'TAKE IT': 'CAPTÚRALA',
    WON: 'GANADA',
    '**Check.** The king has to leave the a-file. Now look: **his rook was hiding behind him**, and nothing defends it.':
      '**Jaque.** El rey tiene que salir de la columna a. Ahora mira: **su torre estaba escondida detrás**, y nada la defiende.',
    'The king stepped aside. **Take the rook behind him.**':
      'El rey se ha apartado. **Captura la torre que tenía detrás.**',
    "Check first, rook second. **That's a skewer**: the big piece in front has to move, the piece behind it falls.":
      'Primero el jaque, luego la torre. **Eso es una enfilada**: la pieza grande de delante tiene que moverse y la de detrás cae.',
    "Hold on. Line your rook up with **his king on the a-file**. Check him, and see what's behind.":
      'Espera. Alinea tu torre con **su rey en la columna a**. Dale jaque y mira qué hay detrás.',
    'Rook skewers king and queen': 'La torre hace una enfilada al rey y a la dama',
    "Check again. Look **what's behind the king** this time.":
      'Jaque otra vez. Mira **qué hay detrás del rey** esta vez.',
    "Check. His king moved off the rank, and **his queen, his QUEEN**, was sitting right behind it. Now she's yours. **That's about as good as a skewer gets.**":
      'Jaque. Su rey salió de la fila, y **su dama, su DAMA**, estaba justo detrás. Ahora es tuya. **Una enfilada no puede salir mucho mejor.**',
    "Hold on. Same idea as Puzzle 1. Look carefully at **what's lined up behind his king** this time before you decide where to check from.":
      'Espera. La misma idea que en el problema 1. Antes de decidir desde dónde dar jaque, fíjate bien en **qué está alineado detrás de su rey** esta vez.',
    'The king moved. **Take the queen behind him.**':
      'El rey se ha movido. **Captura la dama que tenía detrás.**',
    'Bishop skewers queen and rook': 'El alfil hace una enfilada a la dama y a la torre',
    "Skewers don't only happen in straight lines. Find this one **on the diagonal**.":
      'Las enfiladas no solo se dan en líneas rectas. Encuentra esta **en la diagonal**.',
    'Same principle, **different geometry**. His queen was attacked on the diagonal and had to move. **His rook on a8** was right behind her. Rook for bishop: **you win the exchange**.':
      'El mismo principio, **otra geometría**. Su dama fue atacada en la diagonal y tuvo que moverse. **Su torre de a8** estaba justo detrás. Torre por alfil: **ganas la calidad**.',
    "Hold on. This one's **on a diagonal**, not a file or rank. A bishop skewer works exactly the same way, just along the bishop's own lines. Find the square that **lines up his queen and his rook**.":
      'Espera. Esta es **en una diagonal**, no en una columna ni en una fila. La enfilada de alfil funciona exactamente igual, solo que por las líneas del alfil. Encuentra la casilla que **alinea su dama y su torre**.',
    'The queen ran to defend. **Take the rook anyway.**':
      'La dama huyó para defender. **Captura la torre igualmente.**',
    'Bishop skewer, once again': 'Enfilada de alfil, otra vez',
    'It looks complicated. **The bishop can land an awesome skewer** on the queen and rook. Try to find it!':
      'Parece complicado. **El alfil puede hacer una enfilada espectacular** a la dama y la torre. ¡Intenta encontrarla!',
    'Bravo! The bishop **attacked the queen** with **the rook right behind her**. The queen ran. **The rook is yours.**':
      '¡Bravo! El alfil **atacó a la dama** con **la torre justo detrás**. La dama huyó. **La torre es tuya.**',
    "Wait. Look at the whole board and **the c1 bishop's diagonal**. Can it attack something valuable?":
      'Espera. Mira todo el tablero y **la diagonal del alfil de c1**. ¿Puede atacar algo valioso?',
    'The queen stepped away. **Take the rook behind her.**':
      'La dama se ha apartado. **Captura la torre que tenía detrás.**',
    'Queen skewer': 'Enfilada de dama',
    'The queen can also be **powerful in a skewer**!':
      '¡La dama también puede ser **muy poderosa en una enfilada**!',
    "That's it! The queen made **a long journey**: check on the back rank, the king steps aside, **the g8 rook falls**.":
      '¡Eso es! La dama hizo **un largo viaje**: jaque en su primera fila, el rey se aparta y **cae la torre de g8**.',
    "Not quite. I know it's a long way. Try to spot **the queen's longest diagonal**.":
      'Todavía no. Ya sé que está lejos. Intenta ver **la diagonal más larga de la dama**.',
    'The king moved. **Take the rook behind him.**':
      'El rey se ha movido. **Captura la torre que tenía detrás.**',
    'Harder one: find the skewer': 'Más difícil: encuentra la enfilada',
    'Let me see you': 'A ver qué sabes',
    '**Two harder ones.** Busy boards, same idea: hit the big piece, **take what stands behind it**.':
      '**Dos más difíciles.** Tableros llenos, la misma idea: ataca a la pieza grande y **captura lo que hay detrás**.',
    "Let's go!": '¡Vamos!',
    '**Find the skewer.** Then collect.': '**Encuentra la enfilada.** Luego, cobra.',
    'The queen ran. **The bishop behind her fell.** Same line, two targets.':
      'La dama huyó. **Cayó el alfil que tenía detrás.** La misma línea, dos objetivos.',
    'Hold on. Look at the **diagonal through f6**. What sits behind the queen?':
      'Espera. Mira la **diagonal que pasa por f6**. ¿Qué hay detrás de la dama?',
    'The queen stepped away. **Take what was behind her.**':
      'La dama se ha apartado. **Captura lo que tenía detrás.**',
    'Last one. **Check first.** Then see what was hiding.':
      'La última. **Primero el jaque.** Luego mira qué se escondía.',
    "Check on the 4th rank, the king steps aside, **the knight is yours**. That's a skewer with check.":
      'Jaque en la cuarta fila, el rey se aparta y **el caballo es tuyo**. Eso es una enfilada con jaque.',
    'Hold on. Which rook check puts the king **in front of another piece**?':
      'Espera. ¿Qué jaque de torre deja al rey **delante de otra pieza**?',
    'The king moved. **Take the knight behind it.**':
      'El rey se ha movido. **Captura el caballo que tenía detrás.**',
    'You mastered the skewer today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la enfilada. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 13
  'l2-d12-smothered-mate': {
    'Smothered Mate': 'Mate de la coz',
    'You smothered him.': 'Lo has ahogado entre sus piezas.',
    "Two mates you just had to spot, **five you had to build yourself**. Same knight, same idea: **box the king in with its own pieces**, then strike from the one square it can't touch.":
      'Dos mates que solo tenías que ver, **cinco que has tenido que construir tú**. El mismo caballo, la misma idea: **encierra al rey con sus propias piezas** y golpea desde la única casilla que no puede tocar.',
    'Smothered mate': 'Mate de la coz',
    "The king is **trapped by its own pieces**: no square to run to. A knight delivers the final blow from a square the king can't touch. Watch **how the pattern gets set up**, not just how it ends.":
      'El rey está **atrapado por sus propias piezas**: no tiene casilla adonde huir. Un caballo da el golpe final desde una casilla que el rey no puede tocar. Fíjate en **cómo se prepara el patrón**, no solo en cómo termina.',
    'Find the Mate!': '¡Encuentra el mate!',
    'Smothered mate in one': 'Mate de la coz en una',
    'His king is **boxed in by his own pieces**. Find the knight move that mates.':
      'Su rey está **encerrado por sus propias piezas**. Encuentra la jugada de caballo que da mate.',
    'Rook and pawns box him in. **Knight closes it.** Mate.':
      'Torre y peones lo encierran. **El caballo cierra.** Mate.',
    "Not that one. **Only a knight check** works here: he can't block it and has nowhere to run.":
      'Esa no. **Solo un jaque de caballo** funciona aquí: no puede taparlo y no tiene adónde huir.',
    'Rook, both pawns, **no escape square left**. Your knight just needs the right square.':
      'Torre, los dos peones, **ninguna casilla de escape**. Tu caballo solo necesita la casilla correcta.',
    'Other corner. **Same trap.** Find the mate.':
      'La otra esquina. **La misma trampa.** Encuentra el mate.',
    '**No square in the corner.** Mate.': '**Ninguna casilla en la esquina.** Mate.',
    "Not that one. Look for **the knight check** from a square he can't take.":
      'Esa no. Busca **el jaque de caballo** desde una casilla que no pueda capturar.',
    'Same trap, other corner. **His knight and pawns** already did the work.':
      'La misma trampa, otra esquina. **Su caballo y sus peones** ya han hecho el trabajo.',
    "Philidor's Legacy": 'Legado de Philidor',
    "**Philidor's Legacy.** His king isn't smothered yet. **Make it happen**, then mate.":
      '**Legado de Philidor.** Su rey todavía no está ahogado entre sus piezas. **Haz que lo esté** y luego da mate.',
    '**His own rook just sealed the exit.**': '**Su propia torre acaba de cerrar la salida.**',
    "The queen walks into the rook's capture **on purpose**. Look for a check the king can't take because **your knight's watching that square**.":
      'La dama se ofrece a la torre **a propósito**. Busca un jaque que el rey no pueda capturar porque **tu caballo vigila esa casilla**.',
    "Not yet. A quiet move gives him time. **Start with a check** he can't answer by taking with the king.":
      'Todavía no. Una jugada tranquila le da tiempo. **Empieza con un jaque** al que no pueda responder capturando con el rey.',
    'The rook you forced there is **now in the way**. Same knight move as before.':
      'La torre que has obligado a ir ahí **ahora estorba**. La misma jugada de caballo que antes.',
    'Not that one. **His rook now blocks g8.** Finish it with the knight.':
      'Esa no. **Su torre ahora bloquea g8.** Remata con el caballo.',
    "The queen sac wasn't a blunder. **It was the setup.** Mate.":
      'El sacrificio de dama no fue un error. **Fue la preparación.** Mate.',
    "Philidor's Legacy, mirrored": 'Legado de Philidor, en espejo',
    'Same combination, **other side of the board**. Build the smother, then mate.':
      'La misma combinación, **al otro lado del tablero**. Prepara el ahogo y luego da mate.',
    'Same trick, same result: **his rook boxed him in.**':
      'El mismo truco, el mismo resultado: **su torre lo ha encerrado.**',
    'Same idea as last time, other side of the board. **Which check can the king not take?**':
      'La misma idea que la última vez, al otro lado del tablero. **¿Qué jaque no puede capturar el rey?**',
    "Not yet. **Start with a check** he can't answer by taking with the king.":
      'Todavía no. **Empieza con un jaque** al que no pueda responder capturando con el rey.',
    'The knight that **guarded the queen** now delivers the mate.':
      'El caballo que **protegía a la dama** ahora da el mate.',
    'Not that one. **His rook now blocks b8.** Finish it with the knight.':
      'Esa no. **Su torre ahora bloquea b8.** Remata con el caballo.',
    "Twice in a row. **That's the pattern, not a coincidence.** Mate.":
      'Dos veces seguidas. **Es el patrón, no una casualidad.** Mate.',
    'Smothered mate in two': 'Mate de la coz en dos',
    'Part 2: Real games': 'Parte 2: partidas reales',
    'Now for **positions from real games**. Find the mate. **Play like a real chess player.**':
      'Ahora, **posiciones de partidas reales**. Encuentra el mate. **Juega como en una partida de verdad.**',
    "Let's go": 'Vamos',
    "White to move. His king's **almost smothered already**. Find the sacrifice that finishes the job.":
      'Juegan blancas. Su rey ya está **casi ahogado entre sus piezas**. Encuentra el sacrificio que termina el trabajo.',
    '**His queen took the bait** and now blocks h7. His own pieces fill every square around him.':
      '**Su dama mordió el anzuelo** y ahora bloquea h7. Sus propias piezas ocupan todas las casillas a su alrededor.',
    "Your knight on g5 **guards h7**. A check there can't be answered by the king.":
      'Tu caballo de g5 **protege h7**. El rey no puede responder a un jaque ahí.',
    "Not yet. **Start with a check.** Look at h7: who's guarding it?":
      'Todavía no. **Empieza con un jaque.** Mira h7: ¿quién lo protege?',
    'Same target square as **the very first example**.':
      'La misma casilla objetivo que en **el primer ejemplo**.',
    'Not that one. **Every square around his king is full.** One knight check finishes it.':
      'Esa no. **Todas las casillas alrededor de su rey están ocupadas.** Un jaque de caballo lo remata.',
    'Queen sac, queen recapture, **smothered**. Mate.':
      'Sacrificio de dama, la dama recaptura, **ahogado entre sus piezas**. Mate.',
    'Smothered mate in two, as Black': 'Mate de la coz en dos, con negras',
    "This time **you're Black**. White's king is tucked in the corner behind his own pawns. Find the mate.":
      'Esta vez **juegas con negras**. El rey blanco está metido en la esquina detrás de sus propios peones. Encuentra el mate.',
    '**His rook had to take.** Now it blocks g1.':
      '**Su torre tuvo que capturar.** Ahora bloquea g1.',
    'Your knight on h3 covers a key square next to his king. **Check him there with the queen.**':
      'Tu caballo de h3 controla una casilla clave junto a su rey. **Dale jaque ahí con la dama.**',
    "Not yet. **Start with a check** his king can't answer by taking.":
      'Todavía no. **Empieza con un jaque** al que su rey no pueda responder capturando.',
    'Rook, pawns, no exits left. **One knight check.**':
      'Torre, peones, ninguna salida. **Un jaque de caballo.**',
    'Not that one. **Every square around his king is full.** Check with the knight.':
      'Esa no. **Todas las casillas alrededor de su rey están ocupadas.** Da jaque con el caballo.',
    "Philidor's Legacy, **from Black's side**. Mate.":
      'Legado de Philidor, **desde el lado de las negras**. Mate.',
    'Smothered mate with a rook sac': 'Mate de la coz con sacrificio de torre',
    'Black to move. No queen this time. **A rook does the sacrificing.**':
      'Juegan negras. Esta vez sin dama. **La que se sacrifica es una torre.**',
    "**His knight had to take.** Now it's plugging h2, his king's last exit.":
      '**Su caballo tuvo que capturar.** Ahora tapona h2, la última salida de su rey.',
    "Your bishop on b8 **covers h2** from across the board. Check there, and the king can't take.":
      'Tu alfil de b8 **controla h2** desde el otro lado del tablero. Da jaque ahí y el rey no puede capturar.',
    'Not yet. Look at h2. **Your bishop on b8 is watching it.**':
      'Todavía no. Mira h2. **Tu alfil de b8 la vigila.**',
    'Rook on g1, pawn on g2, knight on h2. **Find the knight check.**':
      'Torre en g1, peón en g2, caballo en h2. **Encuentra el jaque de caballo.**',
    "Not that one. **Find the knight check** he can't capture.":
      'Esa no. **Encuentra el jaque de caballo** que no pueda capturar.',
    "That's check, and his bishop on e3 takes it. **Find the knight check he can't capture.**":
      'Es jaque, pero su alfil de e3 lo captura. **Encuentra el jaque de caballo que no pueda capturar.**',
    '**A rook sac and a long bishop** set it up. Knight finishes. Mate.':
      '**Un sacrificio de torre y un alfil de largo alcance** lo prepararon. El caballo remata. Mate.',
    'You mastered the smothered mate today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el mate de la coz. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 14 - partija protiv Alexa
  'l2-pawny-5-game': {
    'Game vs Alex': 'Partida contra Alex',
    'Game over vs. Alex ({rating})': 'Fin de la partida contra Alex ({rating})',
    'Rated 950–1150': 'Elo 950–1150',
    'Meet Alex': 'Conoce a Alex',
    "**Alex plays solid and waits for your mistakes.** No cheap tricks. Today's rating: **{rating}**. Full game, no hints. Use everything you've learned since.":
      '**Alex juega sólido y espera tus errores.** Nada de trucos baratos. Elo de hoy: **{rating}**. Partida completa, sin pistas. Usa todo lo que has aprendido hasta ahora.',
    Ready: '¡A jugar!',
    Positional: 'Posicional',
    "Make your first move **whenever you're ready**.":
      'Haz tu primera jugada **cuando quieras**.',
    "Another real game down. **No puzzles, no hints, just you.** That's the part that counts.":
      'Otra partida real jugada. **Sin ejercicios, sin pistas, solo tú.** Eso es lo que cuenta.',
    "No rush. I'll wait for your mistake.": 'Sin prisa. Esperaré tu error.',
    "Solid position. Let's see who blinks first.":
      'Posición sólida. A ver quién parpadea primero.',
    'Every pawn counts in my games.': 'En mis partidas, cada peón cuenta.',
    "I'd rather be slow than sorry.": 'Prefiero ir despacio a arrepentirme.',
    'You attacked. I defended. Your turn again.': 'Tú atacaste. Yo defendí. Te toca otra vez.',
    'Endgames are where I win. Just saying.': 'Los finales son donde gano. Solo aviso.',
    "That move made sense. I'm almost annoyed.": 'Esa jugada tenía sentido. Casi me molesta.',
    'I counted the material twice. Still close.':
      'He contado el material dos veces. Sigue igualado.',
    'Patience wins more games than brilliance.':
      'La paciencia gana más partidas que la genialidad.',
    'Good game. Keep it clean.': 'Buena partida. Sigue jugando limpio.',
    'You mastered the alex today. Come back tomorrow for the next lesson!':
      'Hoy te has enfrentado a Alex. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 15
  'l2-d13-decoy': {
    'Decoy: The Outside Passed Pawn': 'Señuelo: el peón pasado alejado',
    "You don't need a bigger army.": 'No necesitas un ejército más grande.',
    'Five positions, same idea every time: **a pawn far from home is a job for the enemy king**, not yours. Send it, and **go get what it leaves behind**.':
      'Cinco posiciones, la misma idea cada vez: **un peón lejos de casa es trabajo para el rey rival**, no para el tuyo. Mándalo y **ve a por lo que deja atrás**.',
    'Decoy!': '¡Señuelo!',
    "A pawn far from the action, with nothing left to stop it, is **worth more than it looks**. It doesn't win by promoting. **It wins by pulling the enemy king away** from everything else. Watch what happens while he's gone.":
      'Un peón lejos de la acción, sin nada que lo detenga, **vale más de lo que parece**. No gana coronando. **Gana alejando al rey rival** de todo lo demás. Mira lo que pasa mientras está fuera.',
    Start: 'Empezar',
    'Win or draw?': '¿Victoria o tablas?',
    'Black to move. What do you think? **Win or draw?**':
      'Juegan negras. ¿Qué opinas? **¿Victoria o tablas?**',
    Win: 'Victoria',
    Draw: 'Tablas',
    'Look at **the a-pawn**. Nobody can stop it except the black king.':
      'Mira **el peón de la columna a**. Nadie puede detenerlo salvo el rey negro.',
    DECOY: 'SEÑUELO',
    PRIZE: 'PREMIO',
    "True. The black king can catch it. Here we're learning what **a decoy** really means: even after he catches it, **we still have a prize on the other side** that secures the win!":
      'Cierto. El rey negro puede alcanzarlo. Aquí aprendemos lo que significa de verdad **un señuelo**: incluso después de que lo capture, **todavía tenemos un premio al otro lado** que asegura la victoria.',
    "Even if he catches the pawn, it's not a draw. **That's the magic of a decoy!** It acts as bait, sacrificed for a much bigger win!":
      'Aunque alcance el peón, no son tablas. **¡Esa es la magia del señuelo!** Hace de cebo y se sacrifica por una ganancia mucho mayor.',
    'Your move': 'Tu jugada',
    '1...Kd6. **The king has to chase the pawn**, or it will promote to a queen. Your move.':
      '1...Kd6. **El rey tiene que perseguir al peón**, o coronará dama. Tu jugada.',
    '**Decoy!** It lures the king in and acts like a magnet, giving your king **a clear and easy path**.':
      '**¡Señuelo!** Atrae al rey como un imán y le deja a tu rey **un camino libre y fácil**.',
    'His king is busy on the queenside. **Yours heads the other way.**':
      'Su rey está ocupado en el flanco de dama. **El tuyo va hacia el otro lado.**',
    'Every step he takes toward the a-pawn is **a step away from g5**.':
      'Cada paso que da hacia el peón de la columna a es **un paso lejos de g5**.',
    'Go get the prize.': 'Ve a por el premio.',
    "The decoy pawn **sacrificed itself** for the greater good! Now the pawn on the kingside falls, and with the king's support, **it's smooth sailing toward promotion**.":
      '¡El peón señuelo **se sacrificó** por un bien mayor! Ahora cae el peón del flanco de rey y, con el apoyo del rey, **el camino hasta la coronación es pan comido**.',
    "Let's play it out **all the way to the queen**.": 'Juguémoslo **hasta la dama**.',
    '**Queen.** The decoy pawn did its job.': '**Dama.** El peón señuelo hizo su trabajo.',
    'Do you see **a decoy pawn** anywhere now? It looks like everything on the kingside is completely locked up. What do you think about this position?':
      '¿Ves ahora **un peón señuelo** en algún sitio? Parece que en el flanco de rey todo está completamente bloqueado. ¿Qué opinas de esta posición?',
    'Look for a pawn **far from everything else**. Is there one?':
      'Busca un peón **lejos de todo lo demás**. ¿Hay alguno?',
    "That's right! You can try various tricks. Even if you lose the pawn, **you'll hold the draw using the opposition**.":
      '¡Eso es! Puedes intentar varios trucos. Aunque pierdas el peón, **aguantarás las tablas con la oposición**.',
    "No, nobody can break through here, and **we don't have a decoy pawn** to drag the king to the other side so we can capture this pawn.":
      'No, aquí nadie puede romper, y **no tenemos un peón señuelo** para arrastrar al rey al otro lado y capturar este peón.',
    'Who wins?': '¿Quién gana?',
    'Who do you think wins? **White, or is it a draw?**':
      '¿Quién crees que gana? **¿Las blancas, o son tablas?**',
    'White wins': 'Ganan blancas',
    'Which pawn is **far from everything else**?': '¿Qué peón está **lejos de todo lo demás**?',
    "Yes, **there's a decoy**, and White will win the game! Just like we saw earlier.":
      'Sí, **hay un señuelo**, ¡y las blancas ganarán la partida! Igual que vimos antes.',
    "Nope, this is a winning position! It's won by **luring the Black king toward the decoy pawn**, allowing us to pick up the prize on the other side.":
      '¡No, esta posición es ganadora! Se gana **atrayendo al rey negro hacia el peón señuelo**, lo que nos permite recoger el premio al otro lado.',
    "Let's prove it.": 'Vamos a demostrarlo.',
    "**Opposition** and control of key central squares! Black's king must keep an eye on the h-pawn, otherwise it will promote to a queen.":
      '¡**Oposición** y control de las casillas centrales clave! El rey negro tiene que vigilar el peón de la columna h, o coronará dama.',
    'Head for the prize.': 'Ve hacia el premio.',
    'White gets closer to the prize while **Black stays stretched thin**.':
      'Las blancas se acercan al premio mientras **las negras van al límite**.',
    'Take it.': 'Captúralo.',
    "...and from here, **it's a smooth path to promoting a queen**!":
      '...¡y desde aquí **el camino hasta coronar dama es pan comido**!',
    '**Queen.** He ate the bait. You got the queen.':
      '**Dama.** Se tragó el cebo. Tú te llevaste la dama.',
    'What kind of position is this?': '¿Qué tipo de posición es esta?',
    '**The a-pawn** has no black pawn anywhere near it.':
      '**El peón de la columna a** no tiene ningún peón negro cerca.',
    "That's right! You've already mastered the decoy: **you spot the bait and know you're winning**. Bravo!":
      '¡Eso es! Ya dominas el señuelo: **ves el cebo y sabes que estás ganando**. ¡Bravo!',
    "You have a decoy. **Use it to win the game**, just like in the previous examples. It's the exact same principle!":
      'Tienes un señuelo. **Úsalo para ganar la partida**, igual que en los ejemplos anteriores. ¡Es exactamente el mismo principio!',
    "Let's prove it. King first.": 'Vamos a demostrarlo. Primero el rey.',
    "Don't forget: it's crucial to **put your king on the best possible square first**! You can always push the decoy pawn later.":
      'No lo olvides: es fundamental **poner primero tu rey en la mejor casilla posible**. El peón señuelo siempre puedes avanzarlo después.',
    'Keep walking.': 'Sigue avanzando.',
    'Your king **stays one step ahead** of his.': 'Tu rey **va un paso por delante** del suyo.',
    'One more king move.': 'Una jugada más de rey.',
    "Now that the king is on the ideal square, **it's time to think about the decoy!**":
      'Ahora que el rey está en la casilla ideal, **¡es hora de pensar en el señuelo!**',
    'Now the pawn.': 'Ahora el peón.',
    'The decoy **starts its march**.': 'El señuelo **empieza su marcha**.',
    'Keep pushing.': 'Sigue empujando.',
    '**And here it is: the decoy in action!**': '**Y aquí está: ¡el señuelo en acción!**',
    'His king went after the pawn. **Your king goes after everything else.**':
      'Su rey fue a por el peón. **Tu rey va a por todo lo demás.**',
    'Thanks to the decoy pawn, **we gained crucial space**. Now we capture the key pawns, promote to a queen, and secure the victory!':
      'Gracias al peón señuelo, **hemos ganado un espacio clave**. Ahora capturamos los peones importantes, coronamos dama y aseguramos la victoria.',
    '**Queen.** One pawn sacrificed, one queen made.':
      '**Dama.** Un peón sacrificado, una dama conseguida.',
    'White to play': 'Juegan blancas',
    "One final example. You've got the hang of this. White to play: **draw, or White wins?**":
      'Un último ejemplo. Ya le has pillado el truco. Juegan blancas: **¿tablas o ganan blancas?**',
    'Four pawns against three. **Which pawn has no opponent on its side of the board?**':
      'Cuatro peones contra tres. **¿Qué peón no tiene rival en su lado del tablero?**',
    "That's right! White wins, and **it's all thanks to the decoy pawn**. The Black king is forced to chase it, leaving **all the kingside pawns wide open** for taking!":
      '¡Eso es! Ganan las blancas, y **todo gracias al peón señuelo**. El rey negro tiene que perseguirlo y deja **todos los peones del flanco de rey totalmente desprotegidos**.',
    'Remember, the decoy is the one that gets sacrificed to decide the game, leaving **your king completely free** to sweep up all the pawns on the kingside!':
      'Recuerda: el señuelo es el que se sacrifica para decidir la partida y deja **a tu rey totalmente libre** para barrer todos los peones del flanco de rey.',
    'You mastered the decoy today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el señuelo. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 16
  'l2-d14-hangs': {
    'Hangs or Safe?': '¿Colgada o segura?',
    'The habit is the win.': 'El hábito es la victoria.',
    'Five moves, one question every time: **what does this actually leave behind?** Ask it before you play, not after.':
      'Cinco jugadas, una pregunta cada vez: **¿qué deja atrás esta jugada?** Hazla antes de jugar, no después.',
    'Hangs / Safe': 'Colgada / Segura',
    "Does this move hang anything? Let's play Hangs / Safe!":
      '¿Esta jugada deja algo colgado? ¡Juguemos a Colgada / Segura!',
    "Before you play a move, ask one question: **what am I attacking, and what am I leaving behind?** Five positions, five candidate moves. Some are fine, some aren't. **Find out which is which** before your opponent does.":
      'Antes de hacer una jugada, hazte una pregunta: **¿qué estoy atacando y qué estoy dejando atrás?** Cinco posiciones, cinco jugadas candidatas. Algunas están bien y otras no. **Descubre cuál es cuál** antes que tu rival.',
    Start: 'Empezar',
    'Candidate move: Nd5': 'Jugada candidata: Nd5',
    '**Nd5.** Before you play it: **does it hang anything?**':
      '**Nd5.** Antes de jugarla: **¿deja algo colgado?**',
    Hangs: 'Cuelga',
    Safe: 'Segura',
    'What was the knight on c3 **doing before it moved**?':
      '¿Qué hacía el caballo de c3 **antes de moverse**?',
    'Right. **Hangs.** The knight on c3 was **the only thing defending e4**. Now Black just takes it: Nxe4.':
      'Correcto. **Cuelga.** El caballo de c3 era **lo único que defendía e4**. Ahora las negras simplemente capturan: Nxe4.',
    "It's not safe. That knight was **the only defender of the pawn on e4**. Try to spot it on the board and **mark the undefended piece**. Everything gets much clearer once you see it.":
      'No es segura. Ese caballo era **el único defensor del peón de e4**. Intenta verlo en el tablero y **marca la pieza sin defensa**. Todo se ve mucho más claro cuando lo ves.',
    'Find what hangs': 'Encuentra lo que queda colgado',
    "**Mark the piece** that's left hanging. **Right-click** it on desktop or tap it on mobile.":
      '**Marca la pieza** que queda colgada. Haz **clic derecho** en el ordenador o tócala en el móvil.',
    'Which of your pieces did the knight **stop protecting**?':
      '¿Qué pieza tuya **dejó de proteger** el caballo?',
    "That's it. **One pawn, gone for nothing.**": 'Eso es. **Un peón perdido a cambio de nada.**',
    "When we move the knight, **the pawn is left undefended**. That's the whole philosophy!":
      'Al mover el caballo, **el peón queda sin defensa**. ¡Esa es toda la filosofía!',
    'Candidate move: Ne4': 'Jugada candidata: Ne4',
    '**Ne4.** Before you play it: **does it hang anything?**':
      '**Ne4.** Antes de jugarla: **¿deja algo colgado?**',
    'The knight on d2 was covering **one square that matters a lot** right now. Which one?':
      'El caballo de d2 controlaba **una casilla que ahora importa mucho**. ¿Cuál?',
    "Right. **Hangs.** That knight was **the only defender of your bishop on c4**. Bxc4 next and it's just gone.":
      'Correcto. **Cuelga.** Ese caballo era **el único defensor de tu alfil de c4**. Bxc4 a continuación y se acabó.',
    'Nope! Try to locate the hanging piece and mark it. P.S. **The knight is the only defender of your bishop!**':
      '¡No! Intenta localizar la pieza colgada y márcala. P. D.: **¡el caballo es el único defensor de tu alfil!**',
    'Which piece **lost its only defender**?': '¿Qué pieza **perdió a su único defensor**?',
    "**A whole bishop**, for a knight hop that didn't even threaten anything.":
      '**Un alfil entero**, por un salto de caballo que ni siquiera amenazaba nada.',
    "Moving the knight leaves **the bishop totally undefended**. That's the whole story!":
      'Mover el caballo deja **el alfil totalmente sin defensa**. ¡Esa es toda la historia!',
    'Candidate move: Bc4': 'Jugada candidata: Bc4',
    '**Bc4.** Before you play it: **does it hang anything?**':
      '**Bc4.** Antes de jugarla: **¿deja algo colgado?**',
    '**Count.** How many black pieces attack c4? How many white pieces defend it?':
      '**Cuenta.** ¿Cuántas piezas negras atacan c4? ¿Cuántas piezas blancas lo defienden?',
    "Right. **Safe.** One attacker (the knight), one defender (your b3 pawn). If he takes, you recapture and **it's an even trade**. That's not a blunder, that's just chess.":
      'Correcto. **Segura.** Un atacante (el caballo), un defensor (tu peón de b3). Si captura, recapturas y **es un cambio igualado**. Eso no es un error grave, es simplemente ajedrez.',
    "No, the piece isn't hanging. **Look at what's defending it!** It's right next to it, so it's practically a trade.":
      'No, la pieza no está colgada. **¡Mira lo que la defiende!** Está justo al lado, así que es prácticamente un cambio.',
    'Your move!': '¡Tu jugada!',
    'He takes on c4. **Take back.**': 'Captura en c4. **Recaptura.**',
    '**Bravo!** Even trade, nothing hangs.': '**¡Bravo!** Cambio igualado, nada queda colgado.',
    'Not that one. **Recapture on c4.** That keeps the trade even.':
      'Esa no. **Recaptura en c4.** Así el cambio queda igualado.',
    'Candidate move: Qh3': 'Jugada candidata: Qh3',
    '**Qh3.** Before you play it: **does it hang anything?**':
      '**Qh3.** Antes de jugarla: **¿deja algo colgado?**',
    "Your queen was **the only thing covering the back rank**. What's sitting on the d-file, aimed right at your king?":
      'Tu dama era **lo único que cubría tu primera fila**. ¿Qué hay en la columna d, apuntando directamente a tu rey?',
    "Right. **Hangs**, and it's the worst kind: **Rd1 is mate.** Your own pawns on f2, g2 and h2 box your king in, and nothing's left to block or capture on the back rank.":
      'Correcto. **Cuelga**, y de la peor manera: **Rd1 es mate.** Tus propios peones de f2, g2 y h2 encierran a tu rey, y no queda nada para tapar o capturar en la primera fila.',
    "Oh, not safe at all. In fact, **you're done in one move!** That's a back-rank mate.":
      'Uy, nada segura. De hecho, **¡se acaba en una jugada!** Eso es un mate del pasillo.',
    "**Mark what's in danger**: your king, or the mate square. **Right-click** on desktop, tap on mobile. Or just **play Black's move**.":
      '**Marca lo que está en peligro**: tu rey o la casilla del mate. **Clic derecho** en el ordenador, toca en el móvil. O simplemente **juega la jugada de las negras**.',
    "It's not a pawn or a piece this time. **What's the most valuable thing on the board?**":
      'Esta vez no es un peón ni una pieza. **¿Qué es lo más valioso del tablero?**',
    "That's the one habit that matters more than any other: **check the back rank before every quiet move.**":
      'Ese es el hábito que importa más que ningún otro: **revisa tu primera fila antes de cada jugada tranquila.**',
    "Nope. **Your king** is the one in danger. Rd1 and it's mate.":
      'No. El que está en peligro es **tu rey**. Rd1 y es mate.',
    'Candidate move: Rbe8': 'Jugada candidata: Rbe8',
    '**Rbe8.** Before you play it: **does it hang anything?**':
      '**Rbe8.** Antes de jugarla: **¿deja algo colgado?**',
    "**Never leave your pieces undefended**, just like that key pawn that's about to be left alone.":
      '**No dejes nunca tus piezas sin defensa**, como ese peón clave que está a punto de quedarse solo.',
    'Right. If Black moves the rook, **that important b7 pawn is lost**. Always stay alert to threats!':
      'Correcto. Si las negras mueven la torre, **se pierde ese peón importante de b7**. ¡Ojo siempre con las amenazas!',
    "Not safe. The rook on b8 was **the only defender of b7**, and White's queen is already looking at it.":
      'No es segura. La torre de b8 era **el único defensor de b7**, y la dama blanca ya lo tiene en el punto de mira.',
    "Follow **White's queen** along the diagonal.": 'Sigue a la **dama blanca** por la diagonal.',
    '**Free pawns** are the ones worth checking twice. You got this!':
      'Los **peones gratis** son los que merece la pena revisar dos veces. ¡Tú puedes!',
    "Take a look at what **White's queen** is attacking diagonally, and it'll be much easier to see. Try again.":
      'Mira lo que ataca la **dama blanca** en diagonal y te resultará mucho más fácil verlo. Inténtalo otra vez.',
    'You mastered the hang check today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la revisión de piezas colgadas. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 17
  'l2-d15-opening-traps': {
    'Opening Trap Checkmates': 'Mates con trampas de apertura',
    'Now you know the trap.': 'Ahora conoces la trampa.',
    "Three games, three quick mates, and every one came from **a move that looked completely normal**. That's the lesson: **normal isn't always safe.**":
      'Tres partidas, tres mates rápidos, y todos salieron de **una jugada que parecía totalmente normal**. Esa es la lección: **normal no siempre es seguro.**',
    "Three famous games, three quick checkmates. Each one grew out of **a trap in the opening**. Watch how it happens, move by move. Then, right before the finish, **it's your move**.":
      'Tres partidas famosas, tres jaques mate rápidos. Cada uno nació de **una trampa en la apertura**. Mira cómo ocurre, jugada a jugada. Y justo antes del final, **te toca a ti**.',
    'Watch & Solve': 'Mira y resuelve',
    '**Game 1 of 3: the Caro-Kann trap.** Center pawn. It opens lines for the bishop and queen. A standard, strong start.':
      '**Partida 1 de 3: la trampa de la Caro-Kann.** Peón al centro. Abre líneas para el alfil y la dama. Un comienzo clásico y sólido.',
    'Next move': 'Siguiente jugada',
    '**The Caro-Kann.** Solid. It prepares ...d5 without boxing in the light-squared bishop.':
      '**La Caro-Kann.** Sólida. Prepara ...d5 sin encerrar al alfil de casillas blancas.',
    'White claims **the full center**.': 'Las blancas toman **todo el centro**.',
    'Black challenges it right away. **Main line.**':
      'Las negras lo desafían enseguida. **Línea principal.**',
    'Defends e4 and develops a piece. Natural.': 'Defiende e4 y desarrolla una pieza. Natural.',
    'A trade in the center. **Completely normal** Caro-Kann.':
      'Un cambio en el centro. Caro-Kann **completamente normal**.',
    'Recaptures. The knight lands **in the middle of the board**.':
      'Recaptura. El caballo cae **en el centro del tablero**.',
    'Looks like ordinary development. It quietly takes **d7, a square the king will need later**.':
      'Parece un desarrollo normal. Pero ocupa sin hacer ruido **d7, una casilla que el rey necesitará más tarde**.',
    "Quiet-looking. This is the real threat: once the knight leaves e4, **the queen stares straight down the e-file** at Black's king. Black won't see it coming.":
      'Parece tranquila. Esta es la amenaza real: cuando el caballo salga de e4, **la dama apuntará directamente por la columna e** al rey negro. Las negras no lo verán venir.',
    '**The blunder.** Developing the other knight looks completely natural. It does nothing about the threat: **d7 is still blocked**, so the king has no square to run to.':
      '**El error grave.** Desarrollar el otro caballo parece totalmente natural. Pero no hace nada contra la amenaza: **d7 sigue bloqueada**, así que el rey no tiene adónde huir.',
    'Your move': 'Tu jugada',
    'Caro-Kann Smothered Mate Trap': 'Trampa del mate de la coz en la Caro-Kann',
    '**Can you find the mate?**': '**¿Encuentras el mate?**',
    "**Smothered.** The king can't move, the e7 pawn can't take because **your queen pins it**, nothing can block. That's the whole trap: two normal-looking knight moves and Black boxed in his own king.":
      '**De la coz.** El rey no puede moverse, el peón de e7 no puede capturar porque **tu dama lo clava**, y nada puede tapar. Esa es toda la trampa: dos jugadas de caballo de aspecto normal y las negras encerraron a su propio rey.',
    'There it is. **Nd6#.** Smothered mate.': 'Ahí está. **Nd6#.** Mate de la coz.',
    "Not mate yet. Look for **the move that doesn't let his king move at all**.":
      'Todavía no es mate. Busca **la jugada que no deje moverse a su rey en absoluto**.',
    'Still looking? **Same knight, different square.**':
      '¿Sigues buscando? **El mismo caballo, otra casilla.**',
    "**Game 2 of 3: Légal's Mate.** Center pawn.":
      '**Partida 2 de 3: el mate de Legal.** Peón al centro.',
    'Mirrors it. **An open game.**': 'Responde igual. **Una partida abierta.**',
    'Attacks e5 and develops.': 'Ataca e5 y desarrolla.',
    'Defends e5 passively. Playable, and already **a small concession**.':
      'Defiende e5 de forma pasiva. Jugable, y ya **una pequeña concesión**.',
    "Eyes **f7, the weakest square** in Black's camp from the very first moves.":
      'Apunta a **f7, la casilla más débil** del campo negro desde las primeras jugadas.',
    "Pins the knight to the queen. Looks strong. **It's about to backfire.**":
      'Clava el caballo a la dama. Parece fuerte. **Está a punto de salirle el tiro por la culata.**',
    "Develops and ignores the pin. **The king isn't behind that knight**, only the queen. So the knight is still free to move.":
      'Desarrolla e ignora la clavada. **El rey no está detrás de ese caballo**, solo la dama. Así que el caballo sigue libre para moverse.',
    "A slow move that does nothing about what's coming. **This is the losing move.**":
      'Una jugada lenta que no hace nada contra lo que viene. **Esta es la jugada que pierde.**',
    'The point. **White gives up the queen** for a pawn, because that "pinned" knight was never really pinned.':
      'La idea. **Las blancas entregan la dama** por un peón, porque ese caballo "clavado" nunca estuvo clavado de verdad.',
    'Black grabs the queen and **walks straight into it**.':
      'Las negras se comen la dama y **caen de lleno en la trampa**.',
    'Check. It **drags the king into the open**.': 'Jaque. **Arrastra al rey a campo abierto**.',
    'Forced. **The only legal move.**': 'Forzada. **La única jugada legal.**',
    "Légal's Mate": 'Mate de Legal',
    "Two knights and a bishop finish it with the king stuck in the middle of the board. **The queen sac wasn't a blunder. It was the whole plan.**":
      'Dos caballos y un alfil rematan con el rey atrapado en el centro del tablero. **El sacrificio de dama no fue un error. Era todo el plan.**',
    '**Nd5#.** Checkmate. Everything since move 5 led here.':
      '**Nd5#.** Jaque mate. Todo desde la jugada 5 llevaba aquí.',
    'You need **the move that leaves him with nowhere to go at all**.':
      'Necesitas **la jugada que lo deje sin ningún sitio adonde ir**.',
    'That knight has **exactly one square** that ends this.':
      'Ese caballo tiene **exactamente una casilla** que acaba con esto.',
    "**Game 3 of 3: Scholar's Mate.** Center pawn.":
      '**Partida 3 de 3: el mate del pastor.** Peón al centro.',
    'Symmetric reply.': 'Respuesta simétrica.',
    "An early queen move. Not textbook development. It's **a direct threat on f7 and e5**, and Black has to notice.":
      'Una jugada de dama temprana. No es el desarrollo de manual. Es **una amenaza directa sobre f7 y e5**, y las negras tienen que darse cuenta.',
    'A natural developing move. It defends e5 and **ignores what the queen is actually doing**.':
      'Una jugada de desarrollo natural. Defiende e5 e **ignora lo que la dama está haciendo de verdad**.',
    '**Second attacker on f7.** Two pieces now aim at a square only the king defends.':
      '**Segundo atacante sobre f7.** Ahora dos piezas apuntan a una casilla que solo defiende el rey.',
    "Develops and even attacks the queen. Looks active. **It doesn't defend f7, and it's already too late.**":
      'Desarrolla y hasta ataca a la dama. Parece activa. **No defiende f7, y ya es demasiado tarde.**',
    "Scholar's Mate": 'Mate del pastor',
    'f7 was only ever defended once, by the king. **Two attackers beat one defender**, and the king has nowhere to run. The most famous quick mate in chess, and now you know exactly why it works.':
      'f7 solo tenía un defensor: el rey. **Dos atacantes pueden con un defensor**, y el rey no tiene adónde huir. El mate rápido más famoso del ajedrez, y ahora sabes exactamente por qué funciona.',
    '**Qxf7#.** Checkmate.': '**Qxf7#.** Jaque mate.',
    'Nope. **Find the piece that actually ends it.**':
      'No. **Encuentra la pieza que de verdad lo remata.**',
    "She's been sitting there the whole game, **waiting for this**.":
      'Ha estado ahí toda la partida, **esperando esto**.',
    'Come back tomorrow for the next one. One lesson at a time.':
      'Vuelve mañana para la siguiente. Una lección cada vez.',
    'You mastered the opening traps today. Come back tomorrow for the next lesson!':
      'Hoy has dominado las trampas de apertura. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 18
  'l2-d16-discovered-attack': {
    'Discovered Attack': 'Ataque a la descubierta',
    'The real threat was never the piece that moved.':
      'La amenaza real nunca fue la pieza que se movió.',
    'Every time, the trick was the same: **something was hiding behind a piece of your own**. Move it, and the ambush was already loaded.':
      'Cada vez el truco fue el mismo: **había algo escondido detrás de una pieza tuya**. La mueves y la emboscada ya estaba preparada.',
    'Discovered attack': 'Ataque a la descubierta',
    "Move one piece, and **a completely different piece suddenly opens fire**. That's the trick: the danger was never the piece that moved. **It's the one hiding behind it.**":
      'Mueves una pieza y **otra completamente distinta abre fuego de repente**. Ese es el truco: el peligro nunca fue la pieza que se movió. **Es la que estaba escondida detrás.**',
    'Start Discovering': 'Empieza a descubrir',
    'How it works': 'Cómo funciona',
    'Your **bishop blocks your own rook** on the d-file. Behind it: **his queen**. Move the bishop **with a threat of its own**.':
      'Tu **alfil tapa a tu propia torre** en la columna d. Detrás: **su dama**. Mueve el alfil **con una amenaza propia**.',
    ROOK: 'TORRE',
    BLOCKER: 'BLOQUEO',
    QUEEN: 'DAMA',
    CHECK: 'JAQUE',
    ATTACKED: 'ATACADA',
    'TAKE IT': 'CAPTÚRALA',
    WON: 'GANADA',
    '**Two attacks in one move.** The bishop gives check, and the rook behind it **now sees the queen**. Black has to answer the check first.':
      '**Dos ataques en una jugada.** El alfil da jaque y la torre de detrás **ahora ve a la dama**. Las negras tienen que responder primero al jaque.',
    'He took the bishop. **Now the rook takes the queen.**':
      'Ha capturado el alfil. **Ahora la torre captura la dama.**',
    "Bishop for a queen. That's a **discovered attack**: the piece that moves makes one threat, **the piece behind it makes the other**.":
      'Alfil por dama. Eso es un **ataque a la descubierta**: la pieza que se mueve hace una amenaza y **la de detrás hace la otra**.',
    'Hold on. Move the **bishop off the d-file**, and do it **with check**. Then look at your rook.':
      'Espera. Saca el **alfil de la columna d**, y hazlo **con jaque**. Luego mira tu torre.',
    'The mechanism': 'El mecanismo',
    'Something of yours is **hiding behind your own piece**. Find the move that lets it out.':
      'Algo tuyo está **escondido detrás de una pieza tuya**. Encuentra la jugada que lo libera.',
    "Your knight is standing **right in your own bishop's way**. What happens the moment it steps aside?":
      'Tu caballo está **justo en el camino de tu propio alfil**. ¿Qué pasa en cuanto se aparta?',
    'Not that one. **What is your knight blocking?**': 'Esa no. **¿Qué está tapando tu caballo?**',
    "**Knight takes on c6.** That clears the bishop's line.":
      '**Caballo captura en c6.** Eso despeja la línea del alfil.',
    "He had to run. **Now look at your knight on c6.** What's it hitting that nothing defends?":
      'Tuvo que huir. **Ahora mira tu caballo de c6.** ¿Qué ataca que nada defiende?',
    'Your knight on c6 is **hitting something nothing defends**.':
      'Tu caballo de c6 **ataca algo que nada defiende**.',
    'Not that. **What is your knight on c6 attacking?**':
      'Eso no. **¿Qué ataca tu caballo de c6?**',
    '**Knight takes on a7.**': '**Caballo captura en a7.**',
    "Right. The knight didn't attack anything itself. **It just got out of the bishop's way**, and the bishop was already aimed at something undefended. Free pawn, and now look what your bishop's staring at.":
      'Correcto. El caballo no atacó nada por sí mismo. **Solo se apartó del camino del alfil**, y el alfil ya apuntaba a algo sin defensa. Peón gratis, y ahora mira a qué apunta tu alfil.',
    "**A whole rook, for free.** The knight opened the bishop's line, then cashed in on its own.":
      '**Una torre entera, gratis.** El caballo abrió la línea del alfil y luego cobró por su cuenta.',
    'Check first, then the queen': 'Primero el jaque, luego la dama',
    '**Win the queen.** One move does two jobs here.':
      '**Gana la dama.** Aquí una jugada hace dos cosas.',
    'Your own knight is standing **between your queen and his**. What happens if you move it, with check?':
      'Tu propio caballo está **entre tu dama y la suya**. ¿Qué pasa si lo mueves con jaque?',
    "That's not check, so he doesn't have to deal with anything first. **Find the check that also opens the e-file.**":
      'Eso no es jaque, así que no tiene que resolver nada antes. **Encuentra el jaque que además abre la columna e.**',
    "**Knight check.** The one that gets out of your queen's way.":
      '**Jaque de caballo.** El que se aparta del camino de tu dama.',
    'Your queen is **staring straight down the e-file**.':
      'Tu dama **apunta directamente por la columna e**.',
    'Not that. **Look down the e-file.**': 'Eso no. **Mira la columna e.**',
    '**Take his queen.**': '**Captura su dama.**',
    'Right. **Nf6+ is check**, and it clears your own knight out of the way at the same time. Whatever he plays now has to deal with the king first.':
      'Correcto. **Nf6+ es jaque** y a la vez quita tu caballo de en medio. Haga lo que haga ahora, primero tiene que ocuparse del rey.',
    "Didn't matter which one he picked. **Your queen was already staring straight down the e-file** the second your knight got out of the way.":
      'Daba igual lo que eligiera. **Tu dama ya apuntaba directamente por la columna e** en cuanto tu caballo se apartó.',
    "That's not check. **Find the check that also opens the e-file.**":
      'Eso no es jaque. **Encuentra el jaque que además abre la columna e.**',
    'The knight jumps, the queen opens fire': 'El caballo salta, la dama abre fuego',
    "You're Black. **Win the queen.**": 'Juegas con negras. **Gana la dama.**',
    'Again, your own knight is sitting **right on the diagonal between your queen and his**. What happens if you move it, with check?':
      'Otra vez, tu propio caballo está **justo en la diagonal entre tu dama y la suya**. ¿Qué pasa si lo mueves con jaque?',
    "That's not check, so he gets a free move to save his queen. You're giving up the one thing that would've forced him. **Look at what your knight is blocking.**":
      'Eso no es jaque, así que tiene una jugada libre para salvar su dama. Estás renunciando a lo único que le obligaría. **Mira qué está tapando tu caballo.**',
    '**Knight check** from the square that clears the d8 to g5 diagonal.':
      '**Jaque de caballo** desde la casilla que despeja la diagonal de d8 a g5.',
    'Your queen and his are **on the same diagonal now**.':
      'Tu dama y la suya están **ahora en la misma diagonal**.',
    'Not that. **His queen is right there.**': 'Eso no. **Su dama está justo ahí.**',
    '**Queen takes queen.**': '**Dama captura dama.**',
    'Right. **Ng4+ is check**, and it clears your own knight off the d8 to g5 diagonal at the same moment. Whatever he plays now, your queen is already staring straight at his.':
      'Correcto. **Ng4+ es jaque** y en el mismo momento quita tu caballo de la diagonal de d8 a g5. Haga lo que haga ahora, tu dama ya apunta directamente a la suya.',
    'However he took the knight, your queen was already lined up on his. **A full queen for a knight.**':
      'Capturara como capturara el caballo, tu dama ya estaba alineada con la suya. **Una dama entera por un caballo.**',
    "That's not check. **Look at what your knight is blocking.**":
      'Eso no es jaque. **Mira qué está tapando tu caballo.**',
    'The knight that was in the way': 'El caballo que estorbaba',
    "You're Black. **Two knights can take on d4.** Pick the right one.":
      'Juegas con negras. **Dos caballos pueden capturar en d4.** Elige el correcto.',
    "Two of your knights can take on d4. **Only one of them is standing on your queen's diagonal.**":
      'Dos de tus caballos pueden capturar en d4. **Solo uno de ellos está en la diagonal de tu dama.**',
    "Wrong one. **That piece wasn't blocking anything.** The rook's still safe.":
      'Caballo equivocado. **Esa pieza no tapaba nada.** La torre sigue a salvo.',
    'Not that one. **Which of your pieces is blocking your queen?**':
      'Esa no. **¿Qué pieza tuya está tapando a tu dama?**',
    "**The c2 knight takes on d4.** That opens your queen's diagonal.":
      '**El caballo de c2 captura en d4.** Eso abre la diagonal de tu dama.',
    "Right. **That knight was sitting on your queen's diagonal** the whole time. Rook's hanging now.":
      'Correcto. **Ese caballo estaba en la diagonal de tu dama** todo el rato. Ahora la torre está colgada.',
    'Rook had to run. **Free pawn**, and your knight on d4 is untouchable: e6 backs it up.':
      'La torre tuvo que huir. **Peón gratis**, y tu caballo de d4 es intocable: e6 lo protege.',
    'You mastered the discovered attack today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el ataque a la descubierta. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 19
  'l2-d17-anastasia-mate': {
    "Anastasia's Mate": 'Mate de Anastasia',
    'Shut the doors. Then knock.': 'Cierra las puertas. Luego llama.',
    'Every mate today started the same way: **his escape squares were already gone**. After that, one check was enough.':
      'Todos los mates de hoy empezaron igual: **sus casillas de escape ya no existían**. Después, bastó un jaque.',
    "A knight and a rook, working as a pair. The knight parks right beside a cornered king and **shuts down both of his escape squares**. Then the rook checks him along the file or rank he can never leave. Once the knight's in place, the king is already dead. **He just doesn't know it yet.**":
      'Un caballo y una torre, trabajando en pareja. El caballo se coloca junto a un rey arrinconado y **le cierra sus dos casillas de escape**. Luego la torre le da jaque por la columna o la fila de la que nunca puede salir. Con el caballo en su sitio, el rey ya está perdido. **Solo que todavía no lo sabe.**',
    'Deliver mate': 'Da el mate',
    'Spot the pattern': 'Detecta el patrón',
    "You're Black. **Your knight on e2 is already doing its job.** It covers **g1 and g3**, the only squares his king could run to. He's stuck on the **h-file**. Finish it.":
      'Juegas con negras. **Tu caballo de e2 ya está haciendo su trabajo.** Controla **g1 y g3**, las únicas casillas a las que podría huir su rey. Está atrapado en la **columna h**. Remata.',
    "Your knight already took **g1 and g3**. His king can't leave the **h-file**. Which of your pieces can check him there?":
      'Tu caballo ya ha tomado **g1 y g3**. Su rey no puede salir de la **columna h**. ¿Qué pieza tuya puede darle jaque ahí?',
    "That doesn't force anything. His king's stuck on an open file with nowhere to go. **Is there a check that uses that?**":
      'Eso no fuerza nada. Su rey está atrapado en una columna abierta sin adónde ir. **¿Hay un jaque que aproveche eso?**',
    'Only one piece could even get in the way.': 'Solo una pieza podía interponerse.',
    'Not that. **His bishop just stepped onto your file.**':
      'Eso no. **Su alfil acaba de meterse en tu columna.**',
    '**Take the bishop.**': '**Captura el alfil.**',
    "Right. **Rh8+.** Open file, and your knight already owns g1 and g3. He's got exactly one way to survive this check.":
      'Correcto. **Rh8+.** Columna abierta, y tu caballo ya domina g1 y g3. Tiene exactamente una forma de sobrevivir a este jaque.',
    'He had to block with the bishop, and taking it is mate. **Your knight never let him near g1 or g3.**':
      'Tuvo que tapar con el alfil, y capturarlo es mate. **Tu caballo nunca le dejó acercarse a g1 ni a g3.**',
    "That doesn't force anything. **Look at the h-file.**":
      'Eso no fuerza nada. **Mira la columna h.**',
    'Same pattern, straight to mate': 'El mismo patrón, directo al mate',
    "You're Black. **Mate in one.**": 'Juegas con negras. **Mate en una.**',
    "Your knight's already locking down g1 again. **What check lands on his king right now?**":
      'Tu caballo ya vuelve a bloquear g1. **¿Qué jaque le cae a su rey ahora mismo?**',
    "Not that. It doesn't need to be complicated. **Look at the h-file.**":
      'Eso no. No hace falta complicarse. **Mira la columna h.**',
    'Right. **Rh4#.** No second move needed this time. Your knight owns g1, his own pawn blocks g2, and the rook takes care of the rest.':
      'Correcto. **Rh4#.** Esta vez no hace falta una segunda jugada. Tu caballo domina g1, su propio peón bloquea g2 y la torre se encarga del resto.',
    'Not that. **Look at the h-file.**': 'Eso no. **Mira la columna h.**',
    'Mate in two: force the recapture first': 'Mate en dos: fuerza primero la recaptura',
    '**Mate in two.** Make him take first.': '**Mate en dos.** Oblígale a capturar primero.',
    "There's a capture that gives check and leaves him **only one legal reply**. Find it, and the mate is already set up.":
      'Hay una captura que da jaque y le deja **una sola respuesta legal**. Encuéntrala y el mate ya está preparado.',
    "That doesn't force his hand. He's got options. **You need a move that gives check AND takes away his choices.**":
      'Eso no le obliga a nada. Tiene opciones. **Necesitas una jugada que dé jaque Y le quite las opciones.**',
    "He had to take. **Now his king's standing right where you want it.**":
      'Tuvo que capturar. **Ahora su rey está justo donde quieres.**',
    'Your knight on e7 already covers g8 and g6. **Bring the queen.**':
      'Tu caballo de e7 ya controla g8 y g6. **Trae la dama.**',
    'Not that. **Your queen has a straight road to his king.**':
      'Eso no. **Tu dama tiene un camino directo hasta su rey.**',
    '**Queen to h5.**': '**Dama a h5.**',
    '**Right. Rxh7+.** He has to recapture with the king. Nothing else is legal.':
      '**Correcto. Rxh7+.** Tiene que recapturar con el rey. No hay otra jugada legal.',
    "That's why the rook sac worked. **His king had nowhere else to be.**":
      'Por eso funcionó el sacrificio de torre. **Su rey no tenía otro sitio donde estar.**',
    "That doesn't force his hand. **Find the check that takes away his choices.**":
      'Eso no le obliga a nada. **Encuentra el jaque que le quita las opciones.**',
    'The pawn sets it up this time': 'Esta vez lo prepara el peón',
    '**Mate in two.** Forget the pieces for a second.':
      '**Mate en dos.** Olvídate de las piezas un momento.',
    'Forget the pieces for a second. **What can your g-pawn do to his king right now?**':
      'Olvídate de las piezas un momento. **¿Qué puede hacerle tu peón de la columna g a su rey ahora mismo?**',
    "Not yet. There's a much more direct way to shove his king toward the rim first. **Move the pawn and open the rank for your rook.**":
      'Todavía no. Hay una forma mucho más directa de empujar primero a su rey hacia el borde. **Mueve el peón y abre la fila para tu torre.**',
    "He picked one. **Doesn't matter which.** Watch what your rook does now.":
      'Ha elegido una. **Da igual cuál.** Mira lo que hace ahora tu torre.',
    'Not that. **The third rank is open now.**': 'Eso no. **La tercera fila ya está abierta.**',
    '**Rook to h3.**': '**Torre a h3.**',
    "Right. **g4+.** Doesn't matter which way he goes, you've got him either way. **The rank is open for the rook.**":
      'Correcto. **g4+.** Vaya adonde vaya, lo tienes igualmente. **La fila está abierta para la torre.**',
    "Same mate either way. **The pawn just decided which square he'd die on.**":
      'El mismo mate en cualquier caso. **El peón solo decidió en qué casilla iba a caer.**',
    'Not yet. **Move the pawn and open the rank for your rook.**':
      'Todavía no. **Mueve el peón y abre la fila para tu torre.**',
    'Hardest: the queen decoys the king': 'La más difícil: la dama atrae al rey',
    "**Mate in two.** It's going to cost you something.": '**Mate en dos.** Te va a costar algo.',
    'Your queen has a check that **sacrifices itself**. However he answers, you mate next move. Find it.':
      'Tu dama tiene un jaque en el que **se sacrifica**. Responda como responda, das mate en la siguiente jugada. Encuéntralo.',
    "That doesn't force anything yet. You need a check he can't just ignore. **One that costs you material but decides the game.**":
      'Eso todavía no fuerza nada. Necesitas un jaque que no pueda ignorar. **Uno que te cueste material pero decida la partida.**',
    "**Find a square where your queen can sacrifice itself** and drag the king into an Anastasia's mate.":
      '**Encuentra una casilla donde tu dama pueda sacrificarse** y arrastrar al rey a un mate de Anastasia.',
    'Not that. **Your knight already covers e7 and g7.**':
      'Eso no. **Tu caballo ya controla e7 y g7.**',
    '**Rook to d8.**': '**Torre a d8.**',
    "Right. **Qf8+.** He's got two ways to answer, and both of them lose.":
      'Correcto. **Qf8+.** Tiene dos formas de responder, y las dos pierden.',
    "That's the move. **Queen for a checkmate.**":
      'Esa es la jugada. **Dama a cambio de un jaque mate.**',
    "That doesn't force anything yet. **Find a check he can't ignore.**":
      'Eso todavía no fuerza nada. **Encuentra un jaque que no pueda ignorar.**',
    "You mastered the Anastasia's mate today. Come back tomorrow for the next lesson!":
      'Hoy has dominado el mate de Anastasia. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 20
  'l2-d18-passed-pawn': {
    'Passed Pawn': 'Peón pasado',
    'Nothing in front. Nothing stopping it.': 'Nada delante. Nada que lo pare.',
    'You now know **what makes a pawn passed**, how to spot one at a glance, and two ways to push one home: **a check for tempo**, or **a decoy to clear its path**.':
      'Ahora sabes **qué hace que un peón sea pasado**, cómo detectarlo de un vistazo y dos formas de llevarlo hasta el final: **un jaque para ganar tiempo** o **un señuelo para despejar su camino**.',
    'Passed pawn': 'Peón pasado',
    "A passed pawn has **no enemy pawn in front of it**, on its own file or on either neighboring file. No enemy pawn can block it or capture it on the way. That makes it one of the most dangerous pieces on the board: **if it can't be stopped, it becomes a queen.**":
      'Un peón pasado **no tiene ningún peón rival delante**, ni en su columna ni en las columnas vecinas. Ningún peón rival puede bloquearlo ni capturarlo por el camino. Eso lo convierte en una de las piezas más peligrosas del tablero: **si nadie lo para, corona.**',
    'Start now': 'Empezar ya',
    'What a passed pawn looks like': 'Así es un peón pasado',
    "Look at the **e5-pawn**. Check the d, e and f files: **no black pawn ahead of it** that could block or capture it. That's what makes it passed. Every other pawn on this board still has an enemy pawn in its way. **This one doesn't.**":
      'Mira el **peón de e5**. Revisa las columnas d, e y f: **ningún peón negro delante** que pueda bloquearlo o capturarlo. Eso es lo que lo hace pasado. Todos los demás peones del tablero siguen teniendo un peón rival en su camino. **Este no.**',
    'Spot the passed pawn': 'Detecta el peón pasado',
    '**Click the passed pawn.**': '**Haz clic en el peón pasado.**',
    "Not that one. **Check its file and the files next to it** for enemy pawns. If one's still ahead of it, it isn't passed.":
      'Ese no. **Revisa su columna y las columnas vecinas** en busca de peones rivales. Si todavía hay uno delante, no es pasado.',
    'Exactly. **d6.** Nothing on the c, d or e files stands in its way anymore. One step from the 7th rank.':
      'Exacto. **d6.** Ya no hay nada en las columnas c, d o e que le corte el paso. A un paso de la séptima fila.',
    'Good start. **Four more to go.**': 'Buen comienzo. **Faltan cuatro.**',
    "Not quite. **Check that file and the two next to it** for enemy pawns. If any of them can still block or capture it, it isn't passed yet.":
      'Todavía no. **Revisa esa columna y las dos vecinas** en busca de peones rivales. Si alguno todavía puede bloquearlo o capturarlo, aún no es pasado.',
    'Exactly. **h7.** No black pawns on the g or h files to stop it.':
      'Exacto. **h7.** No hay peones negros en las columnas g ni h que lo paren.',
    'Nice. **Over halfway.**': 'Bien. **Más de la mitad.**',
    "Look again. Most of these pawns have an enemy pawn **on their file or a neighboring file**, ready to block or trade. One doesn't.":
      'Mira otra vez. La mayoría de estos peones tiene un peón rival **en su columna o en una vecina**, listo para bloquear o cambiar. Uno no.',
    "That's it. **a2.** Nothing on the a or b files can stop it. This one's dangerous, and **you'll get to push it home in a minute.**":
      'Eso es. **a2.** Nada en las columnas a o b puede pararlo. Este es peligroso, y **dentro de nada lo llevarás hasta el final.**',
    "Two left, and **the next one's got a trick to it.**":
      'Quedan dos, y **el siguiente tiene truco.**',
    "Not that one. **Trace its file and both neighbors** for enemy pawns. If you find one ahead of it, it's not passed.":
      'Ese no. **Recorre su columna y las dos vecinas** en busca de peones rivales. Si encuentras uno delante, no es pasado.',
    "Correct. **c2.** The White knight can annoy it. **No pawn can block or take it.** This one comes back later, and you'll push it all the way.":
      'Correcto. **c2.** El caballo blanco puede molestarlo. **Ningún peón puede bloquearlo ni capturarlo.** Este vuelve más tarde, y lo llevarás hasta el final.',
    "One left. **It's the tricky one.**": 'Queda uno. **Es el que tiene truco.**',
    'This one has **two passed pawns, one for each side.** Click both.':
      'Esta tiene **dos peones pasados, uno de cada bando.** Haz clic en los dos.',
    'Not that one. **Passed pawns can belong to either player.** Check both sides of the board.':
      'Ese no. **Los peones pasados pueden ser de cualquier jugador.** Revisa los dos lados del tablero.',
    "Both. White's c7-pawn is one square from queening, and Black's a5-pawn is just as free: **no enemy pawn ahead of either one.** When both sides have a passed pawn, **the race is on.**":
      'Los dos. El peón blanco de c7 está a una casilla de coronar, y el peón negro de a5 está igual de libre: **ningún peón rival delante de ninguno de los dos.** Cuando los dos bandos tienen un peón pasado, **empieza la carrera.**',
    "Recognition done. **Now let's actually push one of these home.**":
      'Reconocimiento hecho. **Ahora llevemos de verdad uno de estos hasta el final.**',
    "You've found one. **There's a second.** Check the other side of the board too.":
      'Has encontrado uno. **Hay un segundo.** Revisa también el otro lado del tablero.',
    'Push with tempo': 'Avanza ganando tiempo',
    'You already spotted this pawn: **a2**. Now push it home. Tip: **look for a move that gives check first.** That way your rook backs up the promotion.':
      'Ya detectaste este peón: **a2**. Ahora llévalo hasta el final. Consejo: **busca primero una jugada que dé jaque.** Así tu torre apoya la coronación.',
    '**Check first.** A move that forces the king to react buys the pawn the time it needs to queen safely.':
      '**Primero el jaque.** Una jugada que obliga al rey a reaccionar le da al peón el tiempo que necesita para coronar con seguridad.',
    "That doesn't give check. White's king or rook gets time to deal with the a-pawn. **Check first**, so the king has to react.":
      'Eso no da jaque. El rey o la torre blancos ganan tiempo para ocuparse del peón de la columna a. **Primero el jaque**, para que el rey tenga que reaccionar.',
    '**Rook to b1, with check.**': '**Torre a b1, con jaque.**',
    'Your rook covers a1 now. **Push the pawn.**': 'Tu torre controla ahora a1. **Avanza el peón.**',
    'Not that. **Your rook already covers a1.** Push the pawn.':
      'Eso no. **Tu torre ya controla a1.** Avanza el peón.',
    '**Pawn to a1, make a queen.**': '**Peón a a1, corona dama.**',
    'Not that. **His rook just took your queen.**':
      'Eso no. **Su torre acaba de capturar tu dama.**',
    '**Rook takes on a1.**': '**Torre captura en a1.**',
    '**Check.** The king has to move.': '**Jaque.** El rey tiene que moverse.',
    'He had to take the queen. **Now take back.**':
      'Tuvo que capturar la dama. **Ahora recaptura.**',
    "And the rook takes back. **You're up a full rook.**":
      'Y la torre recaptura. **Tienes una torre entera de ventaja.**',
    "That doesn't give check. **Check first.**": 'Eso no da jaque. **Primero el jaque.**',
    '**One more push to go.**': '**Falta un avance más.**',
    'Push with a decoy': 'Avanza con un señuelo',
    "This one's trickier. **The White knight is guarding the queening square.** Find a bishop move that covers c1 too.":
      'Este tiene más truco. **El caballo blanco vigila la casilla de coronación.** Encuentra una jugada de alfil que también controle c1.',
    '**Put your bishop where it covers c1** and the knight can take it. Force the knight to make a decision.':
      '**Pon tu alfil donde controle c1** y el caballo pueda capturarlo. Obliga al caballo a tomar una decisión.',
    "The knight's still covering c1. **This lets White keep control of the queening square.**":
      'El caballo sigue controlando c1. **Así las blancas mantienen el control de la casilla de coronación.**',
    '**Bishop to b2.** It covers c1 and dares the knight to take it.':
      '**Alfil a b2.** Controla c1 y desafía al caballo a capturarlo.',
    'It took the bait. **Now queen, with check.**':
      'Ha mordido el anzuelo. **Ahora corona, con jaque.**',
    'Not that. **Nothing guards c1 anymore.**': 'Eso no. **Ya nada protege c1.**',
    '**Pawn to c1, make a queen.**': '**Peón a c1, corona dama.**',
    'Great idea. **The knight had to choose**: take the bishop, or watch the c-pawn become a queen.':
      'Gran idea. **El caballo tuvo que elegir**: capturar el alfil o ver cómo el peón de la columna c coronaba.',
    'You won material by **forcing the piece that guarded your pawn to give it up.**':
      'Has ganado material **obligando a la pieza que vigilaba tu peón a abandonar esa tarea.**',
    "The knight's still covering c1. **Give it something to take.**":
      'El caballo sigue controlando c1. **Dale algo que capturar.**',
    'You mastered the passed pawn today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el peón pasado. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 21
  'l2-d19-pawn-islands': {
    'Pawn Islands': 'Islas de peones',
    'Count files. Not pawns.': 'Cuenta columnas. No peones.',
    'Pawn islands are counted by **files**, not by touching pawns. **The fewer islands you have, the stronger and easier to defend your structure is.** Keep it in mind every time you push a pawn or make a trade.':
      'Las islas de peones se cuentan por **columnas**, no por peones que se tocan. **Cuantas menos islas tengas, más fuerte y más fácil de defender es tu estructura.** Tenlo en cuenta cada vez que avances un peón o hagas un cambio.',
    'Pawn islands': 'Islas de peones',
    "A pawn island is a group of your pawns on **consecutive files**, not consecutive squares. No completely empty file between two pawns, same island, no matter what rank they're on. **Fewer islands, stronger structure**: your pawns defend each other and your pieces have fewer weak points to babysit. **More islands, weaker structure**: every island is a separate target, and one-pawn islands are the easiest things to pick off in the endgame.":
      'Una isla de peones es un grupo de peones tuyos en **columnas seguidas**, no en casillas seguidas. Si no hay una columna totalmente vacía entre dos peones, es la misma isla, estén en la fila que estén. **Menos islas, estructura más fuerte**: tus peones se defienden entre sí y tus piezas tienen menos puntos débiles que vigilar. **Más islas, estructura más débil**: cada isla es un objetivo aparte, y las islas de un solo peón son lo más fácil de cazar en el final.',
    'Start counting': 'Empieza a contar',
    'One island': 'Una isla',
    "Look at White's pawns: b2, c2, d2, e2. **Four files in a row, no gap.** That's one pawn island. Doesn't matter that there are four of them. As long as the files are unbroken, **they count as a single group.**":
      'Mira los peones blancos: b2, c2, d2, e2. **Cuatro columnas seguidas, sin huecos.** Eso es una isla de peones. Da igual que sean cuatro. Mientras las columnas no se corten, **cuentan como un solo grupo.**',
    'Two islands': 'Dos islas',
    'Pawns on a2, b2, f2, g2, h2. The a and b pawns are neighbors: one island. Then a gap, **no pawns on c, d or e.** Then f, g, h pick back up as a second group. **Two islands.** Count the gaps in the files, not the pawns.':
      'Peones en a2, b2, f2, g2, h2. Los peones de las columnas a y b son vecinos: una isla. Luego un hueco, **sin peones en c, d ni e.** Después f, g y h forman un segundo grupo. **Dos islas.** Cuenta los huecos en las columnas, no los peones.',
    'Files, not squares': 'Columnas, no casillas',
    "**This is the part people get wrong.** White has two pawns, b2 and c6, nowhere near each other on the board. Look at the files: **b and c are neighbors.** One pawn way up, one way down, doesn't matter. Islands are about unbroken files, not pawns touching. **Still one island.**":
      '**Aquí es donde la gente se equivoca.** Las blancas tienen dos peones, b2 y c6, muy lejos uno del otro en el tablero. Mira las columnas: **b y c son vecinas.** Un peón muy arriba y otro muy abajo, da igual. Las islas dependen de columnas seguidas, no de peones que se toquen. **Sigue siendo una isla.**',
    'Three islands': 'Tres islas',
    'Pawns on a2, c2, d2, f2. **a2 is alone**, no pawn on b, so it is its own island. **c2 and d2 are neighbors**, one island together. **f2 is alone again**, with a gap on e. Three groups, **three islands.**':
      'Peones en a2, c2, d2, f2. **a2 está solo**, no hay peón en b, así que es una isla aparte. **c2 y d2 son vecinos**, juntos forman una isla. **f2 vuelve a estar solo**, con un hueco en e. Tres grupos, **tres islas.**',
    'Four islands': 'Cuatro islas',
    'Every other file has a pawn, and every pawn is cut off by an empty file. a2, c2, e2, g2: **four pawns, four islands.** About as weak as a pawn structure gets. **Four separate targets, none of them able to protect each other.**':
      'Hay un peón en columnas alternas, y cada peón queda aislado por una columna vacía. a2, c2, e2, g2: **cuatro peones, cuatro islas.** Una de las estructuras de peones más débiles posibles. **Cuatro objetivos separados, ninguno capaz de proteger a otro.**',
    'Count the islands': 'Cuenta las islas',
    'How many pawn islands does **White** have?': '¿Cuántas islas de peones tienen las **blancas**?',
    'Recount the files with at least one White pawn, and look for the gaps. **There are two separate groups here.**':
      'Vuelve a contar las columnas con al menos un peón blanco y busca los huecos. **Aquí hay dos grupos separados.**',
    'Right. **Two.** a2 and b2 are connected, then a gap on c and d, then e2, f2, g2. **Two islands.**':
      'Correcto. **Dos.** a2 y b2 están unidos, luego un hueco en c y d, luego e2, f2, g2. **Dos islas.**',
    'How many pawn islands does **Black** have?': '¿Cuántas islas de peones tienen las **negras**?',
    "Look for **every gap** in Black's files. There are more breaks here than it looks like at first glance.":
      'Busca **todos los huecos** en las columnas de las negras. Aquí hay más cortes de los que parece a primera vista.',
    "Exactly. **Four.** a7 alone, c7 alone, e7 and f7 together, h7 alone. **Black's structure is a lot more scattered than White's.**":
      'Exacto. **Cuatro.** a7 solo, c7 solo, e7 y f7 juntos, h7 solo. **La estructura negra está mucho más dispersa que la blanca.**',
    'Every White pawn here is separated from the others by an empty file. **Check each one on its own.**':
      'Cada peón blanco aquí está separado de los demás por una columna vacía. **Revisa cada uno por separado.**',
    'Correct. **Three.** a2, c2 and e2 are all cut off from each other. **Three separate islands.**':
      'Correcto. **Tres.** a2, c2 y e2 están todos aislados entre sí. **Tres islas separadas.**',
    "Black's pawns bunch up more than White's. **Find the one gap.**":
      'Los peones negros están más agrupados que los blancos. **Encuentra el único hueco.**',
    'Right. **Two.** b7, c7, d7 are one block, f7 and g7 a second, **split by the gap on e.**':
      'Correcto. **Dos.** b7, c7, d7 forman un bloque, f7 y g7 otro, **separados por el hueco en e.**',
    'Files, not ranks': 'Columnas, no filas',
    "Don't be fooled by the pawn on c4 sitting one rank ahead. **Check the files, not the ranks.**":
      'Que no te engañe el peón de c4, una fila más adelante. **Revisa las columnas, no las filas.**',
    "Exactly. **One.** b3, c4 and d3 cover three unbroken files. **c4 being a rank further up doesn't split the island.**":
      'Exacto. **Una.** b3, c4 y d3 ocupan tres columnas seguidas. **Que c4 esté una fila más arriba no divide la isla.**',
    "Two of Black's pawns share a file. **That doesn't make an extra island**, it just means the file is doubled. Count files, not pawns.":
      'Dos peones negros comparten columna. **Eso no crea una isla extra**, solo significa que están doblados. Cuenta columnas, no peones.',
    'Right. **Two.** The b-file, with two pawns on it, is one island. g7 and h7 are the second, **with a gap in between.**':
      'Correcto. **Dos.** La columna b, con dos peones, es una isla. g7 y h7 son la segunda, **con un hueco en medio.**',
    'White has two solid blocks with **one big gap in the middle.** How many blocks do you count?':
      'Las blancas tienen dos bloques sólidos con **un gran hueco en medio.** ¿Cuántos bloques cuentas?',
    'Correct. **Two.** a2, b2, c2 is one island, f2, g2, h2 the other, **split by the empty d and e files.**':
      'Correcto. **Dos.** a2, b2, c2 es una isla, f2, g2, h2 la otra, **separadas por las columnas d y e vacías.**',
    "Find **every empty file** between Black's pawns. There's more than one gap.":
      'Encuentra **todas las columnas vacías** entre los peones negros. Hay más de un hueco.',
    'Right. **Three.** a7 and b7 together, d7 and e7 together, h7 on its own. **Three islands.**':
      'Correcto. **Tres.** a7 y b7 juntos, d7 y e7 juntos, h7 solo. **Tres islas.**',
    'Worst case, both sides': 'El peor caso, en los dos bandos',
    'Check every single White pawn. **Is there a neighbor on the very next file** for any of them?':
      'Revisa cada peón blanco. **¿Alguno tiene un vecino en la columna de al lado?**',
    'Right. **Four.** Every White pawn is cut off from every other one. **Worst-case structure: four one-pawn islands.**':
      'Correcto. **Cuatro.** Cada peón blanco está aislado de todos los demás. **La peor estructura posible: cuatro islas de un solo peón.**',
    "Same idea for Black. **Check each pawn's neighboring files.**":
      'La misma idea para las negras. **Revisa las columnas vecinas de cada peón.**',
    "Exactly. **Four.** Black's pawns are just as scattered. **Whoever has to defend all four of these in an endgame is in serious trouble.**":
      'Exacto. **Cuatro.** Los peones negros están igual de dispersos. **Quien tenga que defender estos cuatro en un final está en serios apuros.**',
    'The hardest one': 'La más difícil',
    "Look at e2 and f4. **They're not directly connected, the fact that they can connect makes them one island.** Count the files, not the gaps between pawns.":
      'Mira e2 y f4. **No están unidos directamente, pero el hecho de que puedan unirse los convierte en una isla.** Cuenta las columnas, no la distancia entre peones.',
    "Right. **Two.** a2, b3, c4 on a, b, c, and e2, f4, g5 on e, f, g. e2 doesn't touch f4. **Unbroken files mean they can connect, and that makes them one island.** The empty d-file splits the two.":
      'Correcto. **Dos.** a2, b3, c4 en las columnas a, b, c, y e2, f4, g5 en e, f, g. e2 no toca f4. **Columnas seguidas significan que pueden unirse, y eso los convierte en una isla.** La columna d vacía separa las dos.',
    "Same trick for Black. Look at c7, far from b5. **They're not directly connected, the fact that they can connect makes them one island.** Check the files.":
      'El mismo truco para las negras. Mira c7, lejos de b5. **No están unidos directamente, pero el hecho de que puedan unirse los convierte en una isla.** Revisa las columnas.',
    'Exactly. **Two.** a6, b5, c7 on a, b, c, and f7, g6, h7 on f, g, h. c7 is nowhere near b5. **Scattered across the ranks, still two islands.** The empty d and e files split them.':
      'Exacto. **Dos.** a6, b5, c7 en las columnas a, b, c, y f7, g6, h7 en f, g, h. c7 está lejos de b5. **Repartidos por las filas, pero siguen siendo dos islas.** Las columnas d y e vacías las separan.',
    'You mastered the pawn islands today. Come back tomorrow for the next lesson!':
      'Hoy has dominado las islas de peones. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 22 - partija protiv Lea
  'l2-pawny-6-game': {
    'Game vs Leo': 'Partida contra Leo',
    'Game over vs. Leo ({rating})': 'Fin de la partida contra Leo ({rating})',
    'Rated 1100–1300': 'Elo 1100–1300',
    'Meet Leo': 'Conoce a Leo',
    "**One more game before your two graduation tests.** Leo is the strongest yet: today's rating **{rating}**. Full game, no hints.":
      '**Una partida más antes de tus dos exámenes finales.** Leo es el rival más fuerte hasta ahora: Elo de hoy **{rating}**. Partida completa, sin pistas.',
    Ready: '¡A jugar!',
    'Endgame grinder': 'Especialista en finales',
    "Make your first move **whenever you're ready**.":
      'Haz tu primera jugada **cuando quieras**.',
    'Last game before Graduation, done. **No puzzles, no hints, just you.** Next up: the tests.':
      'Última partida antes del examen final, hecha. **Sin ejercicios, sin pistas, solo tú.** Lo siguiente: los exámenes.',
    "Last stop before graduation. I don't hand out passes.":
      'Última parada antes del examen final. Aquí no se regala nada.',
    "I've seen this opening a thousand times.": 'He visto esta apertura mil veces.',
    'Every piece of mine has a job. Does yours?': 'Cada pieza mía tiene una función. ¿Y las tuyas?',
    'Nice idea. Wrong move order.': 'Buena idea. Orden de jugadas equivocado.',
    'Pressure is a privilege. Enjoy it.': 'La presión es un privilegio. Disfrútala.',
    'Show me what you learned. All of it.': 'Enséñame lo que has aprendido. Todo.',
    "I respect that move. I'll punish the next one.":
      'Respeto esa jugada. La siguiente la castigo.',
    'One slow move and the endgame is mine.': 'Una jugada lenta y el final es mío.',
    "You've gotten sharper. So have I.": 'Tu juego ha mejorado. El mío también.',
    "Good game so far. Don't relax.": 'Buena partida hasta ahora. No te relajes.',
    'You mastered the leo today. Come back tomorrow for the next lesson!':
      'Hoy te has enfrentado a Leo. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 23
  'l2-d23-discovered-check': {
    'Discovered Check + Double Check': 'Jaque a la descubierta + jaque doble',
    'No blocks. No captures. The king moves.': 'Sin tapar. Sin capturar. El rey se mueve.',
    'A discovered check lets **one piece move freely while another gives the check**. A double check does both on the same move, and **the only way out is a king move**. Every time.':
      'Un jaque a la descubierta deja que **una pieza se mueva libremente mientras otra da el jaque**. Un jaque doble hace las dos cosas en la misma jugada, y **la única salida es mover el rey**. Siempre.',
    'Discovered Check': 'Jaque a la descubierta',
    'Discovered check': 'Jaque a la descubierta',
    "One piece moves, and **the piece behind it gives check**. That's a discovered check. If the moving piece checks too, it's a **double check**. **Then the king has to move.**":
      'Una pieza se mueve y **la de detrás da jaque**. Eso es un jaque a la descubierta. Si la pieza que se mueve también da jaque, es un **jaque doble**. **Entonces el rey tiene que moverse.**',
    "One piece moves, and **the piece behind it gives check**: a discovered check. If the moving piece checks too, it's a **double check**. No block, no capture: **the king has to move.**":
      'Una pieza se mueve y **la de detrás da jaque**: un jaque a la descubierta. Si la pieza que se mueve también da jaque, es un **jaque doble**. Sin tapar, sin capturar: **el rey tiene que moverse.**',
    Start: 'Empezar',
    'Your **knight blocks your own rook** on the e-file. Behind it: **his king**. Move the knight, and **grab something on the way**.':
      'Tu **caballo tapa a tu propia torre** en la columna e. Detrás: **su rey**. Mueve el caballo y **llévate algo por el camino**.',
    ROOK: 'TORRE',
    BLOCKER: 'BLOQUEO',
    KING: 'REY',
    PRIZE: 'PREMIO',
    CHECK: 'JAQUE',
    WON: 'GANADA',
    'Your knight on e5 is **standing between your rook and his king**. What happens to the e-file if it moves?':
      'Tu caballo de e5 está **entre tu torre y su rey**. ¿Qué pasa con la columna e si se mueve?',
    "Not that. **Look at your knight on e5.** It's standing between your rook and his king.":
      'Eso no. **Mira tu caballo de e5.** Está entre tu torre y su rey.',
    '**Knight takes on c6.** That opens the e-file.':
      '**Caballo captura en c6.** Eso abre la columna e.',
    "**Nxc6+.** The knight grabs the bishop, and leaving e5 opens the e-file. **Your rook was aimed at his king the whole time.** That's a discovered check, and you're a whole piece up.":
      '**Nxc6+.** El caballo se lleva el alfil y, al salir de e5, abre la columna e. **Tu torre apuntaba a su rey todo el rato.** Eso es un jaque a la descubierta, y tienes una pieza entera de ventaja.',
    'Discovered check, winning a piece': 'Jaque a la descubierta que gana una pieza',
    "**Find White's best move.** Find a discovered check.":
      '**Encuentra la mejor jugada de las blancas.** Encuentra un jaque a la descubierta.',
    'Your bishop on a2 has been **aimed at his king the whole time**. What is in its way?':
      'Tu alfil de a2 lleva **todo el rato apuntando a su rey**. ¿Qué tiene en medio?',
    'Not that. **Look at the a2 to g8 diagonal.** Your own knight is blocking it.':
      'Eso no. **Mira la diagonal de a2 a g8.** Tu propio caballo la está tapando.',
    '**Knight takes on b6.**': '**Caballo captura en b6.**',
    "**Nxb6+.** The knight wins his knight, and your bishop checks down the a2 to g8 diagonal. One move, two jobs. Notice one thing: **this check can be blocked.** Bd5 gets in the way, and then Bxd5+ takes that bishop too. **The next three can't be blocked at all.**":
      '**Nxb6+.** El caballo gana su caballo y tu alfil da jaque por la diagonal de a2 a g8. Una jugada, dos funciones. Fíjate en una cosa: **este jaque se puede tapar.** Bd5 se interpone, y entonces Bxd5+ captura también ese alfil. **Los tres siguientes no se pueden tapar de ninguna manera.**',
    'Double check': 'Jaque doble',
    "**Find White's best move.**": '**Encuentra la mejor jugada de las blancas.**',
    'Your knight on e4 is **blocking your own rook**. It can also jump to a square that checks the king by itself. **Find the square that does both.**':
      'Tu caballo de e4 está **tapando a tu propia torre**. También puede saltar a una casilla desde la que da jaque por sí mismo. **Encuentra la casilla que hace las dos cosas.**',
    'Not that. **Your knight on e4 is blocking your rook.** Where can it go and check him too?':
      'Eso no. **Tu caballo de e4 está tapando a tu torre.** ¿Adónde puede ir y además darle jaque?',
    '**Knight takes on f6.**': '**Caballo captura en f6.**',
    '**Nxf6+.** The knight takes the bishop and checks from f6. Leaving e4 also opens your rook on the e-file. **Two checkers at once: double check.** No block, no capture. His king just has to run.':
      '**Nxf6+.** El caballo captura el alfil y da jaque desde f6. Al salir de e4, también abre tu torre en la columna e. **Dos piezas dando jaque a la vez: jaque doble.** Sin tapar, sin capturar. Su rey solo puede huir.',
    'Double check, then the queen': 'Jaque doble, luego la dama',
    'Same idea. Your knight on g4 **blocks your rook on the g-file**. Find the square where it checks the king too.':
      'La misma idea. Tu caballo de g4 **tapa a tu torre en la columna g**. Encuentra la casilla desde la que también da jaque al rey.',
    'Not that. **Your knight is blocking the g-file.** Which jump checks him too?':
      'Eso no. **Tu caballo está tapando la columna g.** ¿Qué salto le da jaque también?',
    '**Knight to f6.**': '**Caballo a f6.**',
    'Kf8. **Kh8 was worse: Rg8 is mate there.** Now look at where your knight landed.':
      'Kf8. **Kh8 era peor: ahí Rg8 es mate.** Ahora mira dónde ha caído tu caballo.',
    'Your knight on f6 is **hitting something nothing defends**.':
      'Tu caballo de f6 **ataca algo que nada defiende**.',
    'Not that. **What is your knight on f6 attacking?**':
      'Eso no. **¿Qué ataca tu caballo de f6?**',
    '**Knight takes the queen.**': '**Caballo captura la dama.**',
    '**Nf6+.** Double check again: the knight hits g8, the rook hits down the g-file. **Only two squares left for his king.**':
      '**Nf6+.** Jaque doble otra vez: el caballo ataca g8 y la torre ataca por la columna g. **Solo le quedan dos casillas a su rey.**',
    '**A whole queen.** The double check forced the king to move, and the same knight was already sitting on his queen.':
      '**Una dama entera.** El jaque doble obligó al rey a moverse, y el mismo caballo ya estaba atacando su dama.',
    'Hardest: one legal reply': 'La más difícil: una única respuesta legal',
    "You're Black. **Find your best move.**": 'Juegas con negras. **Encuentra tu mejor jugada.**',
    'Your bishop on a5 is **standing between your queen and his king** on the a-file. Where can it jump and check him too?':
      'Tu alfil de a5 está **entre tu dama y su rey** en la columna a. ¿Adónde puede ir y además darle jaque?',
    'Not that. **Your bishop is blocking your queen on the a-file.** Find the diagonal check.':
      'Eso no. **Tu alfil está tapando a tu dama en la columna a.** Encuentra el jaque en diagonal.',
    '**Bishop to c3.**': '**Alfil a c3.**',
    'Kb1, forced. **Now finish it.**': 'Kb1, forzada. **Ahora remata.**',
    'Your bishop on c3 **already covers a1**.': 'Tu alfil de c3 **ya controla a1**.',
    'Not that. **Your queen still owns the a-file.**':
      'Eso no. **Tu dama sigue dominando la columna a.**',
    '**Queen to a1.**': '**Dama a a1.**',
    '**Bc3+.** The bishop checks on the long diagonal, and leaving a5 opens the a-file for your queen. Double check. **He has exactly one legal move.**':
      '**Bc3+.** El alfil da jaque por la gran diagonal y, al salir de a5, abre la columna a para tu dama. Jaque doble. **Tiene exactamente una jugada legal.**',
    '**Qa1#.** The double check left him one square, and your bishop was already guarding the mating square.':
      '**Qa1#.** El jaque doble le dejó una sola casilla, y tu alfil ya protegía la casilla del mate.',
    'Now deliver mate': 'Ahora da el mate',
    'Same weapon, bigger prize. **Use a discovered or double check to mate the king.** Two moves each.':
      'La misma arma, un premio mayor. **Usa un jaque a la descubierta o un jaque doble para dar mate al rey.** Dos jugadas cada uno.',
    "Let's go!": '¡Vamos!',
    "**Mate in two.** Your knight is **blocking your queen's diagonal** to his king.":
      '**Mate en dos.** Tu caballo está **tapando la diagonal de tu dama** hacia su rey.',
    '**Double check.** The knight and the queen both hit the king. **He has to move.**':
      '**Jaque doble.** El caballo y la dama atacan al rey. **Tiene que moverse.**',
    'Put your queen **right next to his king**. Your knight protects that square.':
      'Pon tu dama **justo al lado de su rey**. Tu caballo protege esa casilla.',
    '**Qg7#.** The double check forced the king to move, and the queen walked in. **The knight guards her.**':
      '**Qg7#.** El jaque doble obligó al rey a moverse, y la dama entró. **El caballo la protege.**',
    'Hold on. Move the knight **with check**, and open the **e5 to g7 diagonal** at the same time.':
      'Espera. Mueve el caballo **con jaque** y abre la **diagonal de e5 a g7** a la vez.',
    'Mate with the rook behind': 'Mate con la torre detrás',
    '**Mate in two.** Your bishop is **blocking your rook** on the h-file.':
      '**Mate en dos.** Tu alfil está **tapando a tu torre** en la columna h.',
    '**Double check.** Bishop on the diagonal, rook on the h-file. **Only g8 is left.**':
      '**Jaque doble.** Alfil en la diagonal, torre en la columna h. **Solo queda g8.**',
    'Move the bishop again **with check**. Your rook still keeps the h-file shut.':
      'Mueve el alfil otra vez **con jaque**. Tu torre sigue cerrando la columna h.',
    '**Be6#.** The bishop checks, the rook keeps the h-file closed. **Nowhere to go.**':
      '**Be6#.** El alfil da jaque y la torre mantiene cerrada la columna h. **Sin salida.**',
    'Hold on. Move the bishop **with check**. The rook behind it checks too.':
      'Espera. Mueve el alfil **con jaque**. La torre de detrás también da jaque.',
    'You mastered the discovered check today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el jaque a la descubierta. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 24
  'l2-d24-mate-in-two': {
    'Mate in Two': 'Mate en dos',
    'Same patterns. One move further.': 'Los mismos patrones. Una jugada más allá.',
    'Back rank, a piece cutting off a square, a protected queen next to the king. **The patterns never changed.** You just had to **check every reply** before you played.':
      'Última fila, una pieza que corta una casilla, una dama protegida junto al rey. **Los patrones nunca cambiaron.** Solo tenías que **revisar cada respuesta** antes de jugar.',
    'Mate in two': 'Mate en dos',
    'Mate in one is spotting a pattern. Mate in two is **calculation**: your move, every reply he has, then your mate. **Check every reply, not just the one you expect.**':
      'Mate en una es ver un patrón. Mate en dos es **cálculo**: tu jugada, todas sus respuestas y luego tu mate. **Revisa cada respuesta, no solo la que esperas.**',
    'Start calculating': 'Empieza a calcular',
    '**Find mate in two.**': '**Encuentra el mate en dos.**',
    'Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?':
      'Tu caballo de g5 ya **apunta a h7**. ¿Y si tu dama también captura ese peón?',
    'Not that. Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?':
      'Eso no. Tu caballo de g5 ya **apunta a h7**. ¿Y si tu dama también captura ese peón?',
    '**Queen takes on h7.**': '**Dama captura en h7.**',
    'His own rook and pawns **box the king in on f8**. Where does your queen mate?':
      'Su propia torre y sus peones **encierran al rey en f8**. ¿Dónde da mate tu dama?',
    'Not that. The king ran to f8, and **his own pieces box him in**. Where does your queen mate?':
      'Eso no. El rey huyó a f8, y **sus propias piezas lo encierran**. ¿Dónde da mate tu dama?',
    '**Queen to h8.**': '**Dama a h8.**',
    '**Qxh7+.** The knight protects her. **Only one square for the king.**':
      '**Qxh7+.** El caballo la protege. **Una sola casilla para el rey.**',
    "**Qh8#.** That's your **Back Rank Mate**, just two moves deeper this time.":
      '**Qh8#.** Ese es tu **mate del pasillo**, solo que esta vez dos jugadas más profundo.',
    'Name the pattern': 'Nombra el patrón',
    "You've seen this one before. **What's it called?**": 'Este ya lo has visto. **¿Cómo se llama?**',
    'Back Rank Mate': 'Mate del pasillo',
    'Smothered Mate': 'Mate de la coz',
    'No. Smothered Mate is a **knight** mating a king buried in his own pieces. Here the **queen** checks along the back rank.':
      'No. El mate de la coz es un **caballo** dando mate a un rey enterrado entre sus propias piezas. Aquí es la **dama** la que da jaque por la última fila.',
    '**Back Rank Mate.** King stuck on the last rank, his own pieces block the way out, and **the queen checks along that rank**.':
      '**Mate del pasillo.** El rey atrapado en la última fila, sus propias piezas le cierran la salida y **la dama da jaque por esa fila**.',
    '**Qe8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**':
      '**Qe8#.** Última fila, y tu alfil sigue controlando g8. **Qg8# también funciona.**',
    '**Qf8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**':
      '**Qf8#.** Última fila, y tu alfil sigue controlando g8. **Qg8# también funciona.**',
    'Queen and bishop': 'Dama y alfil',
    'Your bishop on c4 is **already aimed at g8**. What is in the way on f7?':
      'Tu alfil de c4 **ya apunta a g8**. ¿Qué hay en medio, en f7?',
    'Not that. Your bishop on c4 is **already aimed at g8**. What is in the way on f7?':
      'Eso no. Tu alfil de c4 **ya apunta a g8**. ¿Qué hay en medio, en f7?',
    '**Queen takes on f7.**': '**Dama captura en f7.**',
    'His own pawns box him in. **Where does your queen land, protected by the bishop?**':
      'Sus propios peones lo encierran. **¿Dónde cae tu dama, protegida por el alfil?**',
    'Not that. His own pawns box him in. **Where does your queen land, protected by the bishop?**':
      'Eso no. Sus propios peones lo encierran. **¿Dónde cae tu dama, protegida por el alfil?**',
    '**Queen to g8.**': '**Dama a g8.**',
    '**Qxf7+.** Clears the diagonal and checks at the same time. **One legal reply.**':
      '**Qxf7+.** Despeja la diagonal y da jaque a la vez. **Una sola respuesta legal.**',
    "**Qg8#.** The bishop on c4 guards your queen, so **the king can't take her**.":
      '**Qg8#.** El alfil de c4 protege tu dama, así que **el rey no puede capturarla**.',
    'Knight check, queen on the edge': 'Jaque de caballo, dama en el borde',
    'Your knight can **check him and take away his escape squares** in one jump. Which square does that?':
      'Tu caballo puede **darle jaque y quitarle las casillas de escape** en un solo salto. ¿Qué casilla lo consigue?',
    'Not that. Your knight can **check him and take away his escape squares** in one jump.':
      'Eso no. Tu caballo puede **darle jaque y quitarle las casillas de escape** en un solo salto.',
    '**Knight to e7.**': '**Caballo a e7.**',
    'Kh7. **Kh8 loses the same way.**': 'Kh7. **Kh8 pierde igual.**',
    'His own pawns trap him on the edge. **The h-file is wide open.**':
      'Sus propios peones lo atrapan en el borde. **La columna h está totalmente abierta.**',
    'Not that. His own pawns trap him on the edge. **The h-file is wide open.**':
      'Eso no. Sus propios peones lo atrapan en el borde. **La columna h está totalmente abierta.**',
    '**Queen to h1.**': '**Dama a h1.**',
    '**Ne7+.** He gets pushed to the edge. **Two squares, both losing.**':
      '**Ne7+.** Lo empujas al borde. **Dos casillas, y las dos pierden.**',
    '**Qh1#.** Your knight holds g6 and g8, his own pawn blocks g7, and **the h-file is completely open**.':
      '**Qh1#.** Tu caballo controla g6 y g8, su propio peón bloquea g7 y **la columna h está completamente abierta**.',
    "Anastasia's Mate": 'Mate de Anastasia',
    'No. In a Smothered Mate the **knight gives the check**. Here the knight only shuts the doors, and **the queen mates on the file**.':
      'No. En el mate de la coz es el **caballo el que da jaque**. Aquí el caballo solo cierra las puertas y **la dama da mate en la columna**.',
    "**Anastasia's Mate.** The knight shuts the escape squares, his own pawn blocks the rest, and **the queen mates down the h-file**.":
      '**Mate de Anastasia.** El caballo cierra las casillas de escape, su propio peón bloquea el resto y **la dama da mate por la columna h**.',
    'The quiet check': 'El jaque tranquilo',
    'This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**':
      'Esta jugada no captura nada. Da jaque y **le quita la casilla de escape**. **Mira tu alfil.**',
    'Not that. This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**':
      'Eso no. Esta jugada no captura nada. Da jaque y **le quita la casilla de escape**. **Mira tu alfil.**',
    '**Bishop to f6.**': '**Alfil a f6.**',
    'He went to g8. **Your rook on h2 owns the whole h-file.**':
      'Se fue a g8. **Tu torre de h2 domina toda la columna h.**',
    'Not that. **Your rook on h2 owns the whole h-file.**':
      'Eso no. **Tu torre de h2 domina toda la columna h.**',
    '**Rook to h8.**': '**Torre a h8.**',
    '**Bf6+.** Quiet-looking check. Your rook on f4 protects the bishop, and **from f6 it keeps watching g7**. One square left for the king.':
      '**Bf6+.** Un jaque de aspecto tranquilo. Tu torre de f4 protege el alfil y **desde f6 sigue vigilando g7**. Al rey le queda una casilla.',
    '**Rh8#.** The bishop holds g7, the rook mates on the file.':
      '**Rh8#.** El alfil controla g7 y la torre da mate en la columna.',
    'Hardest: give up the queen': 'La más difícil: entrega la dama',
    "You're Black. **Find mate in two.**": 'Juegas con negras. **Encuentra el mate en dos.**',
    "Hardest one. **It starts with giving up your queen.** Find the check he's forced to take.":
      'La más difícil. **Empieza entregando tu dama.** Encuentra el jaque que está obligado a capturar.',
    "Not that. **It starts with giving up your queen.** Find the check he's forced to take.":
      'Eso no. **Empieza entregando tu dama.** Encuentra el jaque que está obligado a capturar.',
    '**Queen to b2.**': '**Dama a b2.**',
    'His queen took yours. **Look what still hits b2.**':
      'Su dama capturó la tuya. **Mira qué sigue atacando b2.**',
    'Not that. **Look what still hits b2.**': 'Eso no. **Mira qué sigue atacando b2.**',
    '**Pawn takes on b2.**': '**Peón captura en b2.**',
    "**Qb2+.** His king can't take, your c3 pawn guards b2. **He has to take with the queen.**":
      '**Qb2+.** Su rey no puede capturar, tu peón de c3 protege b2. **Tiene que capturar con la dama.**',
    '**cxb2#.** A pawn mates. Your knight covers b1, his own pawn blocks a2, and **your bishop on g7 guards the pawn**.':
      '**cxb2#.** Un peón da mate. Tu caballo controla b1, su propio peón bloquea a2 y **tu alfil de g7 protege el peón**.',
    'You mastered the mate in two today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el mate en dos. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 25
  'l2-d25-pawn-races': {
    'Pawn Races': 'Carreras de peones',
    'Count it. Then look again.': 'Cuenta. Luego vuelve a mirar.',
    "A race is calculation, not instinct. **Count the moves, see who queens first**, then check the position with both queens on the board. And sometimes the fastest way to win is to **give up a pawn on purpose. That's a breakthrough.**":
      'Una carrera es cálculo, no instinto. **Cuenta las jugadas, mira quién corona primero** y luego revisa la posición con las dos damas en el tablero. Y a veces la forma más rápida de ganar es **entregar un peón a propósito. Eso es una ruptura.**',
    'Pawn races': 'Carreras de peones',
    'Both sides push, and the kings are too far away to help. **Count the moves each pawn needs.** The side to move often wins. Then check one more thing: **what happens once both queens are on the board.**':
      'Los dos bandos avanzan y los reyes están demasiado lejos para ayudar. **Cuenta las jugadas que necesita cada peón.** El bando que mueve suele ganar. Luego revisa una cosa más: **qué pasa cuando las dos damas están en el tablero.**',
    'Start racing': 'Empieza la carrera',
    'Predict the race': 'Predice la carrera',
    'Both sides just push. White to move. **Who wins?**':
      'Los dos bandos solo avanzan. Juegan blancas. **¿Quién gana?**',
    White: 'Blancas',
    Black: 'Negras',
    Draw: 'Tablas',
    'Count it out. White needs **5 moves** with the double step, and so does Black. **Who moves first?**':
      'Cuéntalo. Las blancas necesitan **5 jugadas** con el avance doble, y las negras también. **¿Quién mueve primero?**',
    '**White.** Same number of moves, and White moves first, so **White queens one tempo sooner**.':
      '**Blancas.** El mismo número de jugadas, y las blancas mueven primero, así que **coronan un tiempo antes**.',
    'Legal, and maybe not even bad. **Always take the strongest piece: the Queen.**':
      'Es legal, y quizá ni siquiera sea mala. **Elige siempre la pieza más fuerte: la dama.**',
    'Simple count': 'Cuenta sencilla',
    '**Now play it out.**': '**Ahora juégala hasta el final.**',
    'Use the **double step**. Every tempo counts.': 'Usa el **avance doble**. Cada tiempo cuenta.',
    'Not that. **Push the a-pawn two squares.** Every tempo counts.':
      'Eso no. **Avanza el peón de la columna a dos casillas.** Cada tiempo cuenta.',
    'Not that. **Keep pushing the a-pawn.**': 'Eso no. **Sigue avanzando el peón de la columna a.**',
    '**Push the a-pawn.**': '**Avanza el peón de la columna a.**',
    '**a8=Q+.** You queen first, with check. He has to deal with the check, and **your queen already covers h1**.':
      '**a8=Q+.** Coronas primero, con jaque. Tiene que ocuparse del jaque, y **tu dama ya controla h1**.',
    "You're Black, and it's your move. Count the moves. **Who wins?**":
      'Juegas con negras y te toca mover. Cuenta las jugadas. **¿Quién gana?**',
    'Black needs **4 moves**, White needs **4 too**. Black moves first and queens one move sooner. **Does that actually win?**':
      'Las negras necesitan **4 jugadas**, las blancas **también 4**. Las negras mueven primero y coronan una jugada antes. **¿Eso gana de verdad?**',
    '**Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything. **Counting tells you who queens first. Not who wins.**':
      '**Tablas.** Las negras coronan primero y las blancas **justo después**. Con las dos damas en el tablero, nadie puede forzar nada. **Contar te dice quién corona primero. No quién gana.**',
    'The trap': 'La trampa',
    "You're Black. **Now play it out.**": 'Juegas con negras. **Ahora juégala hasta el final.**',
    'Push the g-pawn. **Every tempo counts.**':
      'Avanza el peón de la columna g. **Cada tiempo cuenta.**',
    'Not that. **Push the g-pawn.**': 'Eso no. **Avanza el peón de la columna g.**',
    'Not that. **Keep pushing the g-pawn.**': 'Eso no. **Sigue avanzando el peón de la columna g.**',
    '**Push the g-pawn.**': '**Avanza el peón de la columna g.**',
    "Both queens are on. **Equal material, nothing to force.** That's the trap: you queened first and still only got a draw.":
      'Las dos damas están en el tablero. **Material igualado, nada que forzar.** Esa es la trampa: coronaste primero y aun así solo sacaste tablas.',
    'This one starts with a trade. White to move. **Who wins?**':
      'Esta empieza con un cambio. Juegan blancas. **¿Quién gana?**',
    "White trades on a5 first. Then **White's a-pawn races Black's g-pawn**. Count from there, and don't stop at who queens first.":
      'Las blancas cambian primero en a5. Luego **el peón blanco de la columna a corre contra el peón negro de la columna g**. Cuenta desde ahí, y no te quedes en quién corona primero.',
    "**Draw again.** After the trade, both sides queen almost together. **Same trap as before:** finishing the count isn't the same as knowing who wins.":
      '**Tablas otra vez.** Tras el cambio, los dos bandos coronan casi a la vez. **La misma trampa que antes:** terminar la cuenta no es lo mismo que saber quién gana.',
    'Trade first, then race': 'Primero el cambio, luego la carrera',
    'Start with the **trade on a5**.': 'Empieza con el **cambio en a5**.',
    'Not that. **Start with the trade: a5.**': 'Eso no. **Empieza con el cambio: a5.**',
    '**Take back on a5.**': '**Recaptura en a5.**',
    'Not that. **Take back on a5.**': 'Eso no. **Recaptura en a5.**',
    '**b-pawn takes on a5.**': '**El peón de la columna b captura en a5.**',
    "That draws too. **This one's about the race.** Push the a-pawn.":
      'Eso también hace tablas. **Esta va de la carrera.** Avanza el peón de la columna a.',
    'That draws too. **Queen first.**': 'Eso también hace tablas. **Primero la dama.**',
    'Both queens are on, and his came **with check**. Still nothing to force. **Dead equal.**':
      'Las dos damas están en el tablero, y la suya llegó **con jaque**. Sigue sin haber nada que forzar. **Igualdad total.**',
    'White is about to **give up a pawn on purpose**. White to move. **Who wins?**':
      'Las blancas están a punto de **entregar un peón a propósito**. Juegan blancas. **¿Quién gana?**',
    "White has **only one pawn move** here. It looks like it just loses a pawn. **It doesn't.**":
      'Las blancas tienen **una sola jugada de peón** aquí. Parece que solo pierde un peón. **No es así.**',
    "**White wins.** That's a **pawn breakthrough**: c5 gives up a pawn to open the road for **b6**. Nothing stops the b-pawn after that.":
      '**Ganan blancas.** Eso es una **ruptura de peones**: c5 entrega un peón para abrir el camino a **b6**. Después, nada para al peón de la columna b.',
    Breakthrough: 'Ruptura',
    'Your only pawn move is the one. **Give it up.**': 'Tu única jugada de peón es la buena. **Entrégalo.**',
    'Not that. **Sacrifice a pawn to open the way.**': 'Eso no. **Sacrifica un peón para abrir el camino.**',
    'His b-pawn is gone. **Nothing guards b6 now.**':
      'Su peón de la columna b ha desaparecido. **Ya nada protege b6.**',
    'Not that. **Push to b6.**': 'Eso no. **Avanza a b6.**',
    "**c5.** He took. Now look: **his pawns on a5 and c5 can't touch b6.**":
      '**c5.** Ha capturado. Ahora mira: **sus peones de a5 y c5 no pueden tocar b6.**',
    'That still wins, slower. **Find the breakthrough.**':
      'Eso también gana, pero más despacio. **Encuentra la ruptura.**',
    'Not that. **Keep pushing the b-pawn.**': 'Eso no. **Sigue avanzando el peón de la columna b.**',
    '**Push the b-pawn.**': '**Avanza el peón de la columna b.**',
    "**b8=Q+.** One pawn given up, one queen made. **That's a breakthrough.**":
      '**b8=Q+.** Un peón entregado, una dama conseguida. **Eso es una ruptura.**',
    "You're Black, **three pawns against two** on the kingside. Black to move. **Who wins?**":
      'Juegas con negras, **tres peones contra dos** en el flanco de rey. Juegan negras. **¿Quién gana?**',
    "Black has a push that **gives up a pawn on purpose**, to drag White's g-pawn off g3. **Look again.**":
      'Las negras tienen un avance que **entrega un peón a propósito** para sacar al peón blanco de g3. **Mira otra vez.**',
    '**Black wins.** Another **breakthrough**: h4 lures the g3 pawn away, and **your g-pawn gets a clear road**.':
      '**Ganan negras.** Otra **ruptura**: h4 desvía al peón de g3 y **tu peón de la columna g tiene el camino libre**.',
    'Hardest: breakthrough for Black': 'La más difícil: ruptura de las negras',
    'Give up a pawn to **drag his g-pawn off g3**.': 'Entrega un peón para **sacar a su peón de g3**.',
    'Not that. **Which push drags his g-pawn away?**':
      'Eso no. **¿Qué avance aparta a su peón de la columna g?**',
    '**g3 is empty.** Nothing stands in front of your g-pawn.':
      '**g3 está vacía.** No hay nada delante de tu peón de la columna g.',
    '**h4.** He took. **g3 is empty now.**': '**h4.** Ha capturado. **Ahora g3 está vacía.**',
    "**g1=Q.** You gave up a pawn, and **his king was never close enough**. Breakthrough, from Black's side this time.":
      '**g1=Q.** Entregaste un peón, y **su rey nunca estuvo lo bastante cerca**. Ruptura, esta vez desde el lado de las negras.',
    'You mastered the pawn races today. Come back tomorrow for the next lesson!':
      'Hoy has dominado las carreras de peones. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 26
  'l2-d26-deflection': {
    Deflection: 'Desviación',
    'Find the only defender. Then move it.':
      'Encuentra al único defensor. Luego quítalo de en medio.',
    'Every time, one piece was **the only thing holding something together**. A check, a pawn push, a sacrifice: **make it leave, then take what it guarded.**':
      'Cada vez, una pieza era **lo único que sostenía algo**. Un jaque, un avance de peón, un sacrificio: **haz que se vaya y luego captura lo que protegía.**',
    '**Force a defender away from its post**, usually with a check, then take what it was guarding. Ask one question: **what is this piece the only defender of?**':
      '**Aparta a un defensor de su puesto a la fuerza**, normalmente con un jaque, y luego captura lo que protegía. Hazte una pregunta: **¿de qué es esta pieza el único defensor?**',
    Start: 'Empezar',
    'Worked example': 'Ejemplo comentado',
    "Let's walk through this one together. **Find the defender first.** His knight on c6 guards two squares: **a7 and d8**. Your bishop wants a7. Follow the arrow.":
      'Resolvamos este juntos. **Primero encuentra al defensor.** Su caballo de c6 protege dos casillas: **a7 y d8**. Tu alfil quiere a7. Sigue la flecha.',
    'Check him on **d8**. The knight is the only piece that can take.':
      'Dale jaque en **d8**. El caballo es la única pieza que puede capturar.',
    'Not that. **Follow the arrow: Rd8+.**': 'Eso no. **Sigue la flecha: Rd8+.**',
    'He took with the knight. **Look what the knight just left behind: a7.**':
      'Ha capturado con el caballo. **Mira lo que el caballo acaba de dejar atrás: a7.**',
    'Your bishop can reach a7 now. **Nobody guards it.**':
      'Tu alfil ya puede llegar a a7. **Nadie la protege.**',
    'Not that. **Follow the arrow: bishop to a7.**': 'Eso no. **Sigue la flecha: alfil a a7.**',
    '**Rd8+.** Your rook checks on the back rank. Blocking with Rc8 runs straight into bxc8=Q mate. **Taking with the knight is his only real try.**':
      '**Rd8+.** Tu torre da jaque en la última fila. Tapar con Rc8 cae directamente en bxc8=Q, mate. **Capturar con el caballo es su único intento real.**',
    '**Ba7#.** The knight guarded a7, your check dragged it to d8, and the bishop walked in. Your king and b7 pawn cover the rest. **Now you find them.**':
      '**Ba7#.** El caballo protegía a7, tu jaque lo arrastró a d8 y el alfil entró. Tu rey y el peón de b7 cubren el resto. **Ahora te toca encontrarlos a ti.**',
    'Drag the king away': 'Aparta al rey',
    "**Find White's best move.**": '**Encuentra la mejor jugada de las blancas.**',
    'Your passed pawn can **check the king twice in a row**. Keep checking until he has to let go of f8.':
      'Tu peón pasado puede **dar jaque al rey dos veces seguidas**. Sigue dando jaque hasta que tenga que soltar f8.',
    "Not that. **Your d-pawn can check the king.** What's he defending?":
      'Eso no. **Tu peón de la columna d puede dar jaque al rey.** ¿Qué está defendiendo?',
    'Ke8. **Still guarding f8.** Check him again.': 'Ke8. **Sigue protegiendo f8.** Dale jaque otra vez.',
    '**Push again, with check.**': '**Avanza otra vez, con jaque.**',
    'Not that. **One more pawn check.**': 'Eso no. **Un jaque de peón más.**',
    '**f8 has no defender.**': '**f8 no tiene defensor.**',
    'Not that. **Nobody guards f8 anymore.**': 'Eso no. **Ya nadie protege f8.**',
    '**Rook takes on f8.**': '**Torre captura en f8.**',
    '**d6+.** He has to answer the check first.': '**d6+.** Primero tiene que responder al jaque.',
    '**d7+.** He took the pawn, and **f8 is on its own now**.':
      '**d7+.** Ha capturado el peón, y **f8 se ha quedado sola**.',
    '**A whole rook for a pawn.** The checks dragged his king off f8. Any square he picked after d6+ loses the same way.':
      '**Una torre entera por un peón.** Los jaques apartaron a su rey de f8. Cualquier casilla que eligiera después de d6+ pierde igual.',
    'A knight defender': 'Un caballo defensor',
    'Your queen wants c3, and **a knight guards it**. Can you force that knight to move?':
      'Tu dama quiere c3, y **un caballo la protege**. ¿Puedes obligar a ese caballo a moverse?',
    'Not that. **The knight on d5 guards c3.** Make it move first.':
      'Eso no. **El caballo de d5 protege c3.** Haz que se mueva primero.',
    '**c3 is wide open now.**': '**Ahora c3 está totalmente libre.**',
    'Not that. **Nothing guards his queen now.**': 'Eso no. **Ahora nada protege su dama.**',
    '**Queen takes on c3.**': '**Dama captura en c3.**',
    '**Re7+.** Only the knight could deal with this check. **It had to take.**':
      '**Re7+.** Solo el caballo podía resolver este jaque. **Tuvo que capturar.**',
    '**His queen falls.** The knight was the only defender, and your check pulled it away.':
      '**Cae su dama.** El caballo era el único defensor, y tu jaque lo apartó.',
    'Check the defender away': 'Aparta al defensor con jaque',
    "You're Black. **Find your best move.**": 'Juegas con negras. **Encuentra tu mejor jugada.**',
    'Your queen is staring at d4. **Something defends it.** Find the check that removes it.':
      'Tu dama apunta a d4. **Algo la defiende.** Encuentra el jaque que lo quita de en medio.',
    'Not that. **The rook on d1 guards his queen.** Check it away.':
      'Eso no. **La torre de d1 protege su dama.** Apártala con un jaque.',
    '**d4 has no defender now.**': '**Ahora d4 no tiene defensor.**',
    '**Queen takes on d4.**': '**Dama captura en d4.**',
    "**Re1+.** His rook had to take. Blocking with the queen on g1 loses her too: **you'd just take it with check.**":
      '**Re1+.** Su torre tuvo que capturar. Tapar con la dama en g1 también la pierde: **simplemente la capturarías con jaque.**',
    '**Queen for a rook.** The d1 rook was the only defender, and one check pulled it off the file.':
      '**Dama por torre.** La torre de d1 era el único defensor, y un jaque la sacó de la columna.',
    'Sacrifice the rook': 'Sacrifica la torre',
    'His king is **the only defender of his queen**. What if you gave up your rook to move it?':
      'Su rey es **el único defensor de su dama**. ¿Y si entregaras tu torre para moverlo?',
    'Not that. **His king is the only thing guarding c7.**':
      'Eso no. **Su rey es lo único que protege c7.**',
    '**His king left c7 behind.**': '**Su rey ha dejado c7 atrás.**',
    '**Queen takes on c7.**': '**Dama captura en c7.**',
    "**Ra8+.** A real sacrifice. He took. If he'd run to b7 instead, **Ra7+ does the same job again**.":
      '**Ra8+.** Un sacrificio de verdad. Ha capturado. Si hubiera huido a b7, **Ra7+ hace el mismo trabajo otra vez**.',
    '**Rook for a queen.** You gave up the rook on purpose, and the king had to leave his queen.':
      '**Torre por dama.** Entregaste la torre a propósito, y el rey tuvo que abandonar a su dama.',
    'Hardest: two rooks, one defender': 'La más difícil: dos torres, un defensor',
    'Two rooks on the back rank, **only one of them can move**. Which one guards b2?':
      'Dos torres en la última fila, **solo una puede moverse**. ¿Cuál protege b2?',
    'Not that. **Which rook really guards b2?** Make it leave.':
      'Eso no. **¿Qué torre protege de verdad b2?** Haz que se vaya.',
    '**b2 has no defender now.**': '**Ahora b2 no tiene defensor.**',
    '**Queen takes on b2.**': '**Dama captura en b2.**',
    '**Rc8+.** The a8 rook is stuck behind b8, so **only b8 could answer**. It took, and left b2 behind.':
      '**Rc8+.** La torre de a8 está atrapada detrás de b8, así que **solo la de b8 podía responder**. Capturó y dejó b2 atrás.',
    '**His queen falls.** Two rooks looked like two defenders. **Only one could move, and you pulled it away.**':
      '**Cae su dama.** Dos torres parecían dos defensores. **Solo una podía moverse, y tú la apartaste.**',
    'You mastered the deflection today. Come back tomorrow for the next lesson!':
      'Hoy has dominado la desviación. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 27
  'l2-d27-decoy-pawn': {
    'Decoy Pawn': 'Peón señuelo',
    'Bait on one side. Win on the other.': 'El cebo en un lado. La victoria en el otro.',
    'Ask one question: **is this pawn doing anything right now, or is it just bait?** When it is bait, let it go. **The real win is happening on the other side of the board.**':
      'Hazte una pregunta: **¿este peón está haciendo algo ahora mismo o es solo un cebo?** Si es un cebo, déjalo ir. **La victoria de verdad está pasando al otro lado del tablero.**',
    Decoy: 'Señuelo',
    "A decoy is **a pawn you let go on purpose**. While he's busy collecting it, **you win somewhere else**. Ask yourself: is this pawn doing anything for me, or is it just bait?":
      'Un señuelo es **un peón que dejas ir a propósito**. Mientras el rival está ocupado cogiéndolo, **tú ganas en otro sitio**. Pregúntate: ¿este peón hace algo por mí o es solo un cebo?',
    'Start!': '¡Empezar!',
    'Watch the decoy': 'Mira el señuelo',
    'Just watch this one. **White lets the h-pawn go on purpose.** Click **Show me** to start.':
      'Esta solo mírala. **Las blancas dejan ir el peón de la columna h a propósito.** Pulsa **Enséñamelo** para empezar.',
    'Show me': 'Enséñamelo',
    'Watch both sides.': 'Mira los dos lados.',
    DECOY: 'SEÑUELO',
    RUNNER: 'CORREDOR',
    '**a5.** White pushes the a-pawn and ignores the h-pawn. **That h-pawn is the decoy.**':
      '**a5.** Las blancas avanzan el peón de la columna a e ignoran el de la columna h. **Ese peón de la columna h es el señuelo.**',
    "**Kf5.** Black's king heads for h5. A free pawn is hard to ignore.":
      '**Kf5.** El rey negro va hacia h5. Un peón gratis es difícil de ignorar.',
    "**a6.** White keeps marching. **The plan doesn't change.**":
      '**a6.** Las blancas siguen avanzando. **El plan no cambia.**',
    '**Kg5.** One square closer to the bait.': '**Kg5.** Una casilla más cerca del cebo.',
    '**a7.** One step from queening. Black is about to spend a whole move on one pawn.':
      '**a7.** A un paso de coronar. Las negras están a punto de gastar una jugada entera en un peón.',
    "**Kxh5.** He took the bait. It feels like winning a pawn. **It's the losing move: it did nothing to stop the real one.**":
      '**Kxh5.** Ha mordido el anzuelo. Parece que gana un peón. **Es la jugada que pierde: no hizo nada para parar el peón de verdad.**',
    'BAIT TAKEN': 'CEBO MORDIDO',
    '**a8=Q.** While his king took a detour for one pawn, **this one walked in for free.**':
      '**a8=Q.** Mientras su rey se desviaba por un peón, **este entró gratis.**',
    QUEEN: 'DAMA',
    "That's a decoy. **Now you try it.**": 'Eso es un señuelo. **Ahora prueba tú.**',
    "Don't rescue the bait": 'No rescates el cebo',
    'Your turn. **Find the best move, then win it.** He plays the best defense there is. Ask yourself: **does your a-pawn need help right now?**':
      'Te toca. **Encuentra la mejor jugada y luego gana.** Juega la mejor defensa posible. Pregúntate: **¿tu peón de la columna a necesita ayuda ahora mismo?**',
    "**a6** looks natural. **bxa6** just takes it, and your extra pawn is gone. That's a draw. The a-pawn isn't in danger: **leave it alone.**":
      '**a6** parece natural. **bxa6** simplemente lo captura, y tu peón de más desaparece. Eso son tablas. El peón de la columna a no está en peligro: **déjalo tranquilo.**',
    "That lets the win slip. **It's not winning anymore.** Try another move.":
      'Así se escapa la victoria. **Ya no está ganada.** Prueba otra jugada.',
    "That's a draw. Back to the start. **Leave the a-pawn alone and use your king.**":
      'Eso son tablas. Volvemos al principio. **Deja tranquilo el peón de la columna a y usa tu rey.**',
    '**Queen.** You left the bait alone and won it against the best defense.':
      '**Dama.** Dejaste el cebo tranquilo y ganaste contra la mejor defensa.',
    'Hardest: the decoy only works right now': 'La más difícil: el señuelo solo funciona ahora',
    "Hardest one. **Find White's best move, and don't waste a tempo.**":
      'La más difícil. **Encuentra la mejor jugada de las blancas y no pierdas ni un tiempo.**',
    "Too slow. **That's only a draw:** his b-pawn and king get organized in time. The decoy has to go **now**.":
      'Demasiado lento. **Eso solo hace tablas:** su peón de la columna b y su rey se organizan a tiempo. El señuelo tiene que salir **ya**.',
    "That's a draw. Back to the start. **The decoy has to go right away.**":
      'Eso son tablas. Volvemos al principio. **El señuelo tiene que salir de inmediato.**',
    "**Queen.** You sent the decoy right on time, and **his king couldn't cover both sides**.":
      '**Dama.** Mandaste el señuelo justo a tiempo, y **su rey no pudo cubrir los dos lados**.',
    'You mastered the decoy pawn today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el peón señuelo. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 28
  'l2-d28-double-attack': {
    'Double Attack': 'Ataque doble',
    'One move. Two threats.': 'Una jugada. Dos amenazas.',
    'He only gets to answer one. Watch for **knight forks, rooks on open lines, queens on two diagonals**. And sometimes a double attack is **the first move of a mate**.':
      'Solo puede responder a una. Fíjate en **las horquillas de caballo, las torres en líneas abiertas y las damas en dos diagonales**. Y a veces un ataque doble es **la primera jugada de un mate**.',
    'Double attack': 'Ataque doble',
    'A double attack is **one move, two threats**. He can only answer one. Knights do it best, any piece can. **A double attack with check is the hardest to escape.**':
      'Un ataque doble es **una jugada, dos amenazas**. Solo puede responder a una. Los caballos lo hacen mejor que nadie, pero cualquier pieza puede. **Un ataque doble con jaque es el más difícil de esquivar.**',
    Start: 'Empezar',
    'Knight fork with check': 'Horquilla de caballo con jaque',
    "**Find White's best move.**": '**Encuentra la mejor jugada de las blancas.**',
    'Your knight on e4 can **check the king on a6** and hit something else from the same square.':
      'Tu caballo de e4 puede **dar jaque al rey de a6** y atacar otra cosa desde la misma casilla.',
    'Not that. **Which knight jump checks a6 and hits e6?**':
      'Eso no. **¿Qué salto de caballo da jaque en a6 y ataca e6?**',
    'He had to move the king. **Now cash in.**': 'Tuvo que mover el rey. **Ahora cobra.**',
    'Your knight on c5 is **still hitting the rook**.': 'Tu caballo de c5 **sigue atacando la torre**.',
    'Not that. **Take the rook.**': 'Eso no. **Captura la torre.**',
    '**Knight takes on e6.**': '**Caballo captura en e6.**',
    '**Nc5+.** Check on the king, and the same knight **hits the rook on e6**. He has to answer the check first.':
      '**Nc5+.** Jaque al rey, y el mismo caballo **ataca la torre de e6**. Primero tiene que responder al jaque.',
    '**A whole rook.** The check came first, so he never had time to save it.':
      '**Una torre entera.** El jaque llegó primero, así que nunca tuvo tiempo de salvarla.',
    'Same fork, from Black': 'La misma horquilla, con negras',
    "You're Black. **Find your best move.**": 'Juegas con negras. **Encuentra tu mejor jugada.**',
    'Your knight on g4 can **check the king on g2** and hit his bishop on c4 at the same time.':
      'Tu caballo de g4 puede **dar jaque al rey de g2** y atacar su alfil de c4 a la vez.',
    'Not that. **Which knight jump checks g2 and hits c4?**':
      'Eso no. **¿Qué salto de caballo da jaque en g2 y ataca c4?**',
    'His king moved. **The bishop is still hanging.**':
      'Su rey se ha movido. **El alfil sigue colgado.**',
    'Your knight on e3 is **hitting the bishop on c4**.': 'Tu caballo de e3 **ataca el alfil de c4**.',
    'Not that. **Take the bishop.**': 'Eso no. **Captura el alfil.**',
    '**Knight takes on c4.**': '**Caballo captura en c4.**',
    '**Ne3+.** Check first, and the knight **already hits c4**. Same idea as before, from the other side.':
      '**Ne3+.** Primero el jaque, y el caballo **ya ataca c4**. La misma idea que antes, desde el otro lado.',
    '**A free bishop.** Wherever his king went, nothing was guarding c4.':
      '**Un alfil gratis.** Fuera adonde fuera su rey, nada protegía c4.',
    'Fork without check': 'Horquilla sin jaque',
    '**Nxa5?** Greedy. **Rxc1+** and your rook is gone. Look for a check first.':
      '**Nxa5?** Pura codicia. **Rxc1+** y tu torre desaparece. Busca primero un jaque.',
    'No check this time. Find the square where your knight **hits two pieces that cannot protect each other**.':
      'Esta vez sin jaque. Encuentra la casilla desde la que tu caballo **ataca dos piezas que no pueden protegerse entre sí**.',
    'Not that. **Which knight jump hits both b8 and a5?**':
      'Eso no. **¿Qué salto de caballo ataca b8 y a5 a la vez?**',
    'He moved the rook to c8. **Careful:** look at that rook before you grab anything.':
      'Ha llevado la torre a c8. **Cuidado:** mira esa torre antes de llevarte nada.',
    'Your knight can **check the king and hit the rook on c8** in one jump.':
      'Tu caballo puede **dar jaque al rey y atacar la torre de c8** en un solo salto.',
    'Not that. **Find the knight check.**': 'Eso no. **Encuentra el jaque de caballo.**',
    '**The rook on c8 is hanging.**': '**La torre de c8 está colgada.**',
    'Not that. **The rook on c8 is hanging.**': 'Eso no. **La torre de c8 está colgada.**',
    '**Take on c8.**': '**Captura en c8.**',
    '**Nc6!** The knight hits **the rook and the bishop** at once.':
      '**Nc6!** El caballo ataca **la torre y el alfil** a la vez.',
    '**Ne7+!** Check, and the knight **hits the rook on c8**. A second fork.':
      '**Ne7+!** Jaque, y el caballo **ataca la torre de c8**. Una segunda horquilla.',
    '**A whole rook.** Two forks in a row: rook and bishop, then king and rook. His best try was **Bd2** right after Nc6, hitting your rook. Even then you stand better.':
      '**Una torre entera.** Dos horquillas seguidas: torre y alfil, luego rey y torre. Su mejor intento era **Bd2** justo después de Nc6, atacando tu torre. Aun así estás mejor.',
    'Rook fork, win it back': 'Horquilla de torre, recupera la pieza',
    "**Find White's best move.** You're **down a piece** here. Win it back.":
      '**Encuentra la mejor jugada de las blancas.** Aquí tienes **una pieza menos**. Recupérala.',
    'The **f-file is wide open**. Where does your rook land with check and line up with something on the same rank?':
      'La **columna f está totalmente abierta**. ¿Dónde cae tu torre con jaque y queda alineada con algo en la misma fila?',
    'Not that. **Use the open f-file.**': 'Eso no. **Usa la columna f abierta.**',
    'He dealt with the check. **The 7th rank is still yours.**':
      'Ha resuelto el jaque. **La séptima fila sigue siendo tuya.**',
    'Your rook on f7 is **looking straight down the 7th rank**.':
      'Tu torre de f7 **apunta directamente por la séptima fila**.',
    '**Rook takes on b7.**': '**Torre captura en b7.**',
    '**Rf7+.** Check on the king, and the rook **lines up with the bishop on b7**.':
      '**Rf7+.** Jaque al rey, y la torre **queda alineada con el alfil de b7**.',
    '**Piece back.** You started a piece down. **The fork is what won it back.**':
      '**Pieza recuperada.** Empezaste con una pieza menos. **Fue la horquilla la que la recuperó.**',
    'Queen on two diagonals': 'Dama en dos diagonales',
    'Your queen can **check along one diagonal** and sit on another one pointing at his rook.':
      'Tu dama puede **dar jaque por una diagonal** y quedarse en otra apuntando a su torre.',
    'Not that. **Find the queen check that also looks at a8.**':
      'Eso no. **Encuentra el jaque de dama que también apunte a a8.**',
    '**The a8 rook is still on your diagonal.**': '**La torre de a8 sigue en tu diagonal.**',
    '**Queen takes on a8.**': '**Dama captura en a8.**',
    '**Qc6+.** His only legal move is to block with the queen. **Your queen is still looking at a8.**':
      '**Qc6+.** Su única jugada legal es tapar con la dama. **Tu dama sigue apuntando a a8.**',
    '**Qxa8+.** A whole rook, **with check again**. He never got a move to save it.':
      '**Qxa8+.** Una torre entera, **otra vez con jaque**. Nunca tuvo una jugada para salvarla.',
    'Hardest: double attack into mate': 'La más difícil: ataque doble que acaba en mate',
    "Hardest one. **Find White's best move.** It's forced mate if you find the idea.":
      'La más difícil. **Encuentra la mejor jugada de las blancas.** Es mate forzado si encuentras la idea.',
    "That's also mate in five. **This lesson starts with the queen.** Find the queen check.":
      'Eso también es mate en cinco. **Esta lección empieza con la dama.** Encuentra el jaque de dama.',
    'Your queen on h3 is **lined up with his king on h7**. What if you take the pawn in the way, with check?':
      'Tu dama de h3 está **alineada con su rey de h7**. ¿Y si capturas el peón que hay en medio, con jaque?',
    'Not that. **Open the h-file, with check.**': 'Eso no. **Abre la columna h, con jaque.**',
    '**Queen takes on h5.**': '**Dama captura en h5.**',
    'He blocked with the knight. **Now tear it open.**':
      'Ha tapado con el caballo. **Ahora reviéntalo todo.**',
    'Give the queen back. **Take on h6, with check.**':
      'Devuelve la dama. **Captura en h6, con jaque.**',
    'Not that. **Sacrifice the queen on h6.**': 'Eso no. **Sacrifica la dama en h6.**',
    '**Queen takes on h6.**': '**Dama captura en h6.**',
    'His king had to take. **Now bring a rook to the h-file.**':
      'Su rey tuvo que capturar. **Ahora lleva una torre a la columna h.**',
    'Your d1 rook can **reach the h-file in two moves**. Start with d2.':
      'Tu torre de d1 puede **llegar a la columna h en dos jugadas**. Empieza con d2.',
    'Not that. **Get a rook to the h-file.**': 'Eso no. **Lleva una torre a la columna h.**',
    '**Rook to d2.**': '**Torre a d2.**',
    'Nothing stops it. **Check him on the h-file.**': 'Nada la para. **Dale jaque en la columna h.**',
    '**Rook to h2, with check.**': '**Torre a h2, con jaque.**',
    'Not that. **Check on the h-file.**': 'Eso no. **Jaque en la columna h.**',
    'He blocked with the queen. **Finish it.**': 'Ha tapado con la dama. **Remata.**',
    '**Take the queen on h4.** That is mate.': '**Captura la dama en h4.** Eso es mate.',
    'Not that. **Take on h4.**': 'Eso no. **Captura en h4.**',
    '**Qxh5+.** Check, and the **h-file is open now**.':
      '**Qxh5+.** Jaque, y la **columna h ya está abierta**.',
    '**Qxh6+.** The queen goes, and his king is **dragged out to h6**.':
      '**Qxh6+.** La dama se va, y su rey es **arrastrado hasta h6**.',
    '**Rd2.** Quiet, and **every answer loses**. The rook is coming to h2.':
      '**Rd2.** Tranquila, y **cualquier respuesta pierde**. La torre viene a h2.',
    '**Rh2+.** Only a block is left.': '**Rh2+.** Solo le queda tapar.',
    '**Rxh4#.** One check opened the file, one sacrifice pulled the king out, and the rook did the rest.':
      '**Rxh4#.** Un jaque abrió la columna, un sacrificio sacó al rey y la torre hizo el resto.',
    'You mastered the double attack today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el ataque doble. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 29
  'l2-d29-box-method': {
    'The One-Rook Mate': 'El mate con una torre',
    'Box closed.': 'Caja cerrada.',
    "Four pictures, every time: **the L approach, the face-off, the rook switching sides** when it's attacked, and **handing over the move** when you can't advance. That's the whole technique. Next lesson, you run it yourself.":
      'Cuatro imágenes, siempre: **la aproximación en L, el cara a cara, la torre que cambia de lado** cuando la atacan y **ceder el turno** cuando no puedes avanzar. Esa es toda la técnica. En la próxima lección, lo haces tú.',
    "King and rook against a lone king always wins. **Your rook cuts off a rank or a file. Your king walks in to shrink the space.** Four pictures do all the work here: the knight's-move approach, the face-off, the rook switching sides when it's attacked, and handing over the move when you can't advance. Watch for all four. You'll see each one more than once.":
      'Rey y torre contra rey solo siempre gana. **Tu torre corta una fila o una columna. Tu rey se acerca para reducir el espacio.** Cuatro imágenes hacen todo el trabajo: la aproximación en salto de caballo, el cara a cara, la torre que cambia de lado cuando la atacan y ceder el turno cuando no puedes avanzar. Fíjate en las cuatro. Verás cada una más de una vez.',
    'Start!': '¡Empezar!',
    'Play each move as it shows up. **Drag it, or tap it below.**':
      'Juega cada jugada cuando aparezca. **Arrástrala o púlsala abajo.**',
    "Might not be a bad move. **We're drilling one exact method right now.** Play the highlighted move.":
      'Puede que no sea una mala jugada. **Ahora estamos entrenando un método concreto.** Juega la jugada resaltada.',
    'Build the box': 'Construye la caja',
    "**Ra5.** The rook seals off the whole 5th rank. The king can't cross it. **That's the box.**":
      '**Ra5.** La torre cierra toda la quinta fila. El rey no puede cruzarla. **Esa es la caja.**',
    '**Kd3.** Now the king walks in.': '**Kd3.** Ahora el rey se acerca.',
    "**Kd4.** See the shape between the kings? **A knight's jump. An L.**":
      '**Kd4.** ¿Ves la forma entre los reyes? **Un salto de caballo. Una L.**',
    'Kd6. **Nowhere to go except deeper into the box.**':
      'Kd6. **Sin adónde ir, salvo más adentro de la caja.**',
    "Ke6. Won't retreat. **Retreat and the rook shrinks the box another row.**":
      'Ke6. No quiere retroceder. **Si retrocede, la torre reduce la caja otra fila.**',
    'CUT OFF': 'CORTADA',
    "Kf6. Running from the face-off. **It knows what's coming if it stays.**":
      'Kf6. Huyendo del cara a cara. **Sabe lo que le espera si se queda.**',
    'Keep making **the L**.': 'Sigue haciendo **la L**.',
    "I 'L' you": 'Te pillo en L',
    "I 'L' you with my King": 'Te pillo en L con mi rey',
    "See the shape between the two kings? **That's a knight's jump. An L.** Keep making that shape, one step at a time, until the kings end up face to face. **That face-off is the next picture you need to remember.**":
      '¿Ves la forma entre los dos reyes? **Es un salto de caballo. Una L.** Sigue haciendo esa forma, paso a paso, hasta que los reyes queden cara a cara. **Ese cara a cara es la siguiente imagen que tienes que recordar.**',
    'Got it!': '¡Entendido!',
    '**Ke4.** Same shape, new square.': '**Ke4.** La misma forma, otra casilla.',
    'Kg6. Still running.': 'Kg6. Sigue huyendo.',
    "Kh6. **Corner's getting close.**": 'Kh6. **La esquina está cerca.**',
    'FACE-OFF': 'CARA A CARA',
    'Kg6. Out of room. **This is the face-off.**': 'Kg6. Sin espacio. **Este es el cara a cara.**',
    'Face-off on the board. **Time for the side check.**':
      'Cara a cara en el tablero. **Hora del jaque lateral.**',
    'Face to face': 'Cara a cara',
    "Kings lined up, one square apart, same file or rank. **Whenever you see this picture, it's time for a side check.** It pushes the king down another row.":
      'Reyes alineados, con una casilla entre ellos, en la misma columna o fila. **Siempre que veas esta imagen, toca jaque lateral.** Empuja al rey una fila más abajo.',
    '**Ra6+.** Side check. **Down you go.**': '**Ra6+.** Jaque lateral. **Para abajo.**',
    '**Kg5.** Here we go again.': '**Kg5.** Allá vamos otra vez.',
    'Kf7. Forced back a row. **The box just got smaller.**':
      'Kf7. Obligado a retroceder una fila. **La caja acaba de hacerse más pequeña.**',
    CHECK: 'JAQUE',
    ATTACKED: 'ATACADA',
    "Kb7. Not running anymore. **It's going after your rook.**":
      'Kb7. Ya no huye. **Va a por tu torre.**',
    '**Your rook is attacked.** Switch sides.': '**Tu torre está atacada.** Cambia de lado.',
    'Rook switches sides': 'La torre cambia de lado',
    'Rook under attack? **It just slides to the far end of the same line it is already holding.** Same cutoff. Zero risk.':
      '¿Torre atacada? **Solo se desliza al otro extremo de la misma línea que ya está controlando.** El mismo corte. Riesgo cero.',
    "**Rh6!** Rook's safe. **The box didn't move an inch.**":
      '**Rh6!** La torre está a salvo. **La caja no se ha movido ni un milímetro.**',
    "Kc7. Smart. **Making sure you can't play the L move this time.**":
      'Kc7. Listo. **Se asegura de que esta vez no puedas hacer la jugada en L.**',
    '**No L move available.** Hand over the move.':
      '**No hay jugada en L disponible.** Cede el turno.',
    MATE: 'MATE',
    'Hand over the move': 'Cede el turno',
    "No L move on the board? **Shift the rook one square along the same line instead.** You're not gaining ground, you're passing the move, so the king has to walk into the face-off on its own next turn.":
      '¿No hay jugada en L en el tablero? **Mueve la torre una casilla por la misma línea.** No ganas terreno, cedes el turno, así que el rey tiene que meterse solo en el cara a cara en su siguiente jugada.',
    PASS: 'PASO',
    "**Rg6!** That's the pass. **Watch what it walks into.**":
      '**Rg6!** Eso es ceder el turno. **Mira dónde se mete.**',
    "**Kc5.** L move's back on.": '**Kc5.** Vuelve la jugada en L.',
    '**Rg7+.** You know this picture by now.': '**Rg7+.** Esta imagen ya la conoces.',
    'Kb7. Had to move somewhere. **Right back into range.**':
      'Kb7. Tenía que moverse a algún sitio. **De vuelta al alcance.**',
    "Kb7. Last row's getting close. **Nowhere left to hide.**":
      'Kb7. La última fila está cerca. **Ya no queda dónde esconderse.**',
    'Kb8. One row from the edge.': 'Kb8. A una fila del borde.',
    'Kb8. **Only square left.**': 'Kb8. **La única casilla que queda.**',
    "**Rg8#.** That's the technique. **Start to finish.**":
      '**Rg8#.** Esa es la técnica. **De principio a fin.**',
    'You mastered the box method today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el método de la caja. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 30
  'l2-d30-rook-mate-practice': {
    'Rook Mate: Try It Yourself': 'Mate de torre: pruébalo tú',
    'Congrats!': '¡Enhorabuena!',
    'You just delivered a checkmate!': '¡Acabas de dar jaque mate!',
    'Try it yourself': 'Pruébalo tú',
    'Same position as last lesson. **Same method, this time you play it.** Box, L, face-off, switch sides, hand over the move. Stuck? **Hint 1** shows the piece, **Hint 2** shows the move.':
      'La misma posición que en la lección anterior. **El mismo método, esta vez juegas tú.** Caja, L, cara a cara, cambio de lado, ceder el turno. ¿Te has atascado? La **Pista 1** te enseña la pieza y la **Pista 2** la jugada.',
    "Let's Start": 'Empecemos',
    'Deliver the mate': 'Da el mate',
    'Your rook and king against the lone king. **Cut it off, box it in, finish it.**':
      'Tu torre y tu rey contra el rey solo. **Córtalo, enciérralo, remata.**',
    "That's OK. **You're still winning.** We're learning one exact technique here. **Follow the method.**":
      'No pasa nada. **Sigues ganando.** Aquí estamos aprendiendo una técnica concreta. **Sigue el método.**',
    'That hangs the rook. **No rook, no mate.** Try another move.':
      'Eso deja la torre colgada. **Sin torre no hay mate.** Prueba otra jugada.',
    "That's **stalemate**. No check, and no legal move left. **A draw, not a win.** Try another move.":
      'Eso es **ahogado**. Sin jaque y sin ninguna jugada legal. **Tablas, no victoria.** Prueba otra jugada.',
    'CUT OFF': 'CORTADA',
    MATE: 'MATE',
    CHECK: 'JAQUE',
    PASS: 'PASO',
    "**Cut off.** The 5th rank is sealed. **That's the box.**":
      '**Corte.** La quinta fila está cerrada. **Esa es la caja.**',
    '**Kd3.** King walks in.': '**Kd3.** El rey se acerca.',
    "**I 'L' you.** Knight's jump between the kings.":
      '**Te pillo en L.** Salto de caballo entre los reyes.',
    '**L** again.': '**L** otra vez.',
    '**Side check.** Down a row.': '**Jaque lateral.** Una fila más abajo.',
    '**Rook switches sides.** Same box, zero risk.':
      '**La torre cambia de lado.** La misma caja, riesgo cero.',
    '**Hand over the move.** He has to walk into it.':
      '**Cede el turno.** Tiene que meterse él solo.',
    "**L** move's back on.": 'Vuelve la jugada en **L**.',
    '**Side check.** One row left.': '**Jaque lateral.** Queda una fila.',
    '**Cut it off first.** Which rank can your rook seal?':
      '**Primero córtalo.** ¿Qué fila puede cerrar tu torre?',
    '**Bring your king in.** Toward the box.': '**Acerca tu rey.** Hacia la caja.',
    "**Make the L.** A knight's jump from his king.":
      '**Haz la L.** A un salto de caballo de su rey.',
    'Kg6. **Face-off. Opposition.** You know what comes next.':
      'Kg6. **Cara a cara. Oposición.** Ya sabes lo que viene.',
    'FACE-OFF': 'CARA A CARA',
    '**Kings face to face.** Time for the side check.':
      '**Reyes cara a cara.** Hora del jaque lateral.',
    "Kb7. **Your rook's attacked.**": 'Kb7. **Tu torre está atacada.**',
    ATTACKED: 'ATACADA',
    "**Rook's attacked.** Slide it along the same line, far away.":
      '**Torre atacada.** Deslízala por la misma línea, lejos.',
    "Kc7. **He's making the L now.** No L move for you.":
      'Kc7. **Ahora es él quien hace la L.** No hay jugada en L para ti.',
    '**No L move.** Shift the rook one square. Hand over the move.':
      '**No hay jugada en L.** Mueve la torre una casilla. Cede el turno.',
    'Kb7. **Face-off. Opposition.**': 'Kb7. **Cara a cara. Oposición.**',
    'Kb8. **Face-off.** Last row.': 'Kb8. **Cara a cara.** Última fila.',
    '**Finish it.** Side check on the last row.':
      '**Remata.** Jaque lateral en la última fila.',
    '**Rg8#.** No script on the board. **Your technique.**':
      '**Rg8#.** Sin guion en el tablero. **La técnica es tuya.**',
    'Repeat Lesson': 'Repetir la lección',
    'You mastered the rook mate today. Come back tomorrow for the next lesson!':
      'Hoy has dominado el mate de torre. ¡Vuelve mañana para la siguiente lección!',
  },

  // Lessons 2 Day 31 - prva zavrsna provera
  'l2-d31-graduation-test-1': {
    'Graduation 2.0: Test 1': 'Examen final 2.0: prueba 1',
    'Graduation 2.0 · Test 1': 'Examen final 2.0 · Prueba 1',
    'Graduation Test 1 of 2': 'Examen final: prueba 1 de 2',
    'Everything from Course 2 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.':
      'Todo lo del Curso 2 hasta ahora, en un solo examen. **Quince preguntas**, mezclando jugadas en el tablero y quiz. Saca un **60 %** para pasar a la última prueba.',
    'Start test': 'Empezar el examen',
    'Smothered mate': 'Mate de la coz',
    'What actually makes a mate **smothered**?': '¿Qué convierte realmente un mate en **mate de la coz**?',
    'Two rooks mate the king': 'Dos torres dan mate al rey',
    'Its own pieces block every escape': 'Sus propias piezas bloquean todas las salidas',
    "The king hasn't moved yet": 'El rey todavía no se ha movido',
    "Right. **Its own pieces box it in.** That's why a knight can mate from a square the king can't even touch.":
      'Correcto. **Sus propias piezas lo encierran.** Por eso un caballo puede dar mate desde una casilla que el rey ni siquiera alcanza.',
    "Smothered mate means **the king's own pieces trap it** with no legal escape square. Then a knight mates from right next to it.":
      'El mate de la coz significa que **las propias piezas del rey lo atrapan**, sin ninguna casilla de escape legal. Entonces un caballo da mate justo a su lado.',
    "The king's already smothered by its own pieces. **Find mate in one.**":
      'El rey ya está ahogado entre sus propias piezas. **Encuentra el mate en una.**',
    'Not mate yet. **The rook and both pawns already block every escape square.** Your knight just needs the right square.':
      'Todavía no es mate. **La torre y los dos peones ya bloquean todas las casillas de escape.** Tu caballo solo necesita la casilla correcta.',
    "**Nf7#.** No square to run, nothing to block with. **That's smothered mate.**":
      '**Nf7#.** Sin casilla para huir, sin nada con qué tapar. **Eso es el mate de la coz.**',
    'Outside passed pawn': 'Peón pasado alejado',
    "White's a-pawn has nothing left in front of it. **Win or Draw?**":
      'El peón blanco de la columna a ya no tiene nada delante. **¿Victoria o tablas?**',
    Win: 'Victoria',
    Draw: 'Tablas',
    "Right. **Win.** That a-pawn has nobody left to stop it, and **chasing it costs Black's king everything.**":
      'Correcto. **Victoria.** Ya no queda nadie que pare ese peón, y **perseguirlo le cuesta todo al rey negro.**',
    "This is a **Win**. Count Black's king's round trip to stop the a-pawn. **By the time it gets back, White's king has already cleaned up.**":
      'Es **victoria**. Cuenta la ida y vuelta del rey negro para parar el peón de la columna a. **Cuando vuelve, el rey blanco ya lo ha limpiado todo.**',
    'Same shape as the last position. **Win or Draw?**':
      'La misma forma que la posición anterior. **¿Victoria o tablas?**',
    'Right. **Draw.** Both pawns are stuck facing each other. **No outside passed pawn** to pull a king away.':
      'Correcto. **Tablas.** Los dos peones están bloqueados frente a frente. **No hay peón pasado alejado** para atraer a ningún rey.',
    "This is a **Draw**. Neither pawn is passed, so **there's nothing to decoy either king with.**":
      'Son **tablas**. Ningún peón es pasado, así que **no hay nada con qué hacer de señuelo para ninguno de los reyes.**',
    'Pawn race': 'Carrera de peones',
    '**Black to move.** Count the moves to promotion for both pawns. Who wins the race?':
      '**Juegan negras.** Cuenta las jugadas hasta la coronación de los dos peones. ¿Quién gana la carrera?',
    White: 'Blancas',
    Black: 'Negras',
    'Right. **Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything.':
      'Correcto. **Tablas.** Las negras coronan primero y las blancas **justo después**. Con las dos damas en el tablero, nadie puede forzar nada.',
    "It's a **Draw**. Black does queen first. **Counting tells you who queens first. Not who wins.** White queens right after.":
      'Son **tablas**. Las negras coronan primero, sí. **Contar te dice quién corona primero. No quién gana.** Las blancas coronan justo después.',
    'Passed pawn': 'Peón pasado',
    'A pawn is **passed** when...': 'Un peón es **pasado** cuando...',
    "It's on the 6th rank": 'Está en la sexta fila',
    "It's defended by a pawn": 'Está defendido por un peón',
    'No enemy pawn ahead on its file or the files next to it':
      'No hay ningún peón rival delante en su columna ni en las vecinas',
    'Right. **Check its own file and both neighbors.** Nothing there, nothing stops it.':
      'Correcto. **Revisa su columna y las dos vecinas.** Si no hay nada ahí, nada lo para.',
    "A pawn is passed when **no enemy pawn on its file or either neighboring file** can block or capture it. Rank and support don't matter.":
      'Un peón es pasado cuando **ningún peón rival en su columna ni en las vecinas** puede bloquearlo o capturarlo. La fila y el apoyo no importan.',
    '**Black to move.** You know this pawn is passed. Now push it home. Tip: **look for a move that gives check first.**':
      '**Juegan negras.** Sabes que este peón es pasado. Ahora llévalo hasta el final. Consejo: **busca primero una jugada que dé jaque.**',
    "That doesn't give check. **White gets time to deal with the a-pawn.** A move that forces the king to react buys the pawn its tempo.":
      'Eso no da jaque. **Las blancas ganan tiempo para ocuparse del peón de la columna a.** Una jugada que obliga al rey a reaccionar le da al peón el tiempo que necesita.',
    "**Rxa1.** The pawn cost White its rook. **That's the tempo paying off.**":
      '**Rxa1.** El peón les ha costado la torre a las blancas. **Ese es el tiempo dando sus frutos.**',
    "**Rb1+.** Check first. **White's king has to answer you.**":
      '**Rb1+.** Primero el jaque. **El rey blanco tiene que responderte.**',
    '**Push the pawn.** Your rook already covers a1.': '**Avanza el peón.** Tu torre ya controla a1.',
    '**Take back on a1.**': '**Recaptura en a1.**',
    'Pawn islands': 'Islas de peones',
    'How many **pawn islands** does White have?': '¿Cuántas **islas de peones** tienen las blancas?',
    'Right. **3.** a2, c2 and e2, each cut off by an empty file.':
      'Correcto. **3.** a2, c2 y e2, cada uno aislado por una columna vacía.',
    "It's **3**. Every White pawn here is cut off from the others by a gap. **Check each one.**":
      'Son **3**. Cada peón blanco aquí está separado de los demás por un hueco. **Revisa cada uno.**',
    "Same idea, Black's side this time. How many **pawn islands** does Black have?":
      'La misma idea, esta vez en el lado de las negras. ¿Cuántas **islas de peones** tienen las negras?',
    'Right. **3.** a7-b7, d7-e7, and h7 on its own.': 'Correcto. **3.** a7-b7, d7-e7 y h7 solo.',
    "It's **3**. Find every empty file between Black's pawns. **There's more than one gap.**":
      'Son **3**. Encuentra todas las columnas vacías entre los peones negros. **Hay más de un hueco.**',
    'Discovered attack': 'Ataque a la descubierta',
    'In a discovered attack, **the piece that moves...**':
      'En un ataque a la descubierta, **la pieza que se mueve...**',
    'Must give check': 'Tiene que dar jaque',
    'Can do anything it wants': 'Puede hacer lo que quiera',
    'Must capture something': 'Tiene que capturar algo',
    'Right. **The moving piece is free to do its own thing.** The danger is the piece that was waiting behind it.':
      'Correcto. **La pieza que se mueve es libre de hacer lo suyo.** El peligro es la pieza que esperaba detrás.',
    'The piece that moves **can do anything at all**. The real attack comes from the piece it was blocking.':
      'La pieza que se mueve **puede hacer cualquier cosa**. El ataque de verdad viene de la pieza que tapaba.',
    "Your knight is standing right in your own bishop's way. **Find White's best move.**":
      'Tu caballo está justo en el camino de tu propio alfil. **Encuentra la mejor jugada de las blancas.**',
    "Look at the knight on d4. **It's blocking your own bishop's diagonal.** What happens when it steps aside and grabs something on the way?":
      'Mira el caballo de d4. **Está tapando la diagonal de tu propio alfil.** ¿Qué pasa cuando se aparta y se lleva algo por el camino?',
    '**Nxa7.** Two rooks attacked, one saved. **The other one is yours.**':
      '**Nxa7.** Dos torres atacadas, una salvada. **La otra es tuya.**',
    '**Nxc6.** The bishop hits the rook on e5, and **the knight hits a7.**':
      '**Nxc6.** El alfil ataca la torre de e5 y **el caballo ataca a7.**',
    'The rook on e5 got away. **Which rook is still hanging?**':
      'La torre de e5 se escapó. **¿Qué torre sigue colgada?**',
    'Discovered check': 'Jaque a la descubierta',
    "Your knight is sitting between your rook and the black king. **Find White's best move.**":
      'Tu caballo está entre tu torre y el rey negro. **Encuentra la mejor jugada de las blancas.**',
    "The knight on e5 is **in your own rook's way** on the e-file. What happens when it steps off, picking something up too?":
      'El caballo de e5 está **en el camino de tu propia torre** en la columna e. ¿Qué pasa cuando se aparta y además se lleva algo?',
    '**Knight safe from the b7 pawn.** Discovered check, **a whole piece up.**':
      '**Caballo a salvo del peón de b7.** Jaque a la descubierta, **una pieza entera de ventaja.**',
    '**Nxc6+.** Bishop gone, and **the rook checks down the open e-file.**':
      '**Nxc6+.** Adiós al alfil, y **la torre da jaque por la columna e abierta.**',
    'Your knight on c6 is attacked by the b7 pawn. **Get it to a safe square.**':
      'Tu caballo de c6 está atacado por el peón de b7. **Llévalo a una casilla segura.**',
    'Double check': 'Jaque doble',
    'Why can a double check **never be blocked or captured away**?':
      '¿Por qué un jaque doble **nunca se puede tapar ni resolver capturando**?',
    'Two checkers. One move stops only one': 'Dos piezas dan jaque. Una jugada solo para una',
    "The king's on the back rank": 'El rey está en la última fila',
    'Only a queen and knight can do it': 'Solo la dama y el caballo pueden hacerlo',
    'Right. **One move blocks one line, or captures one piece.** Never both. The king has to move.':
      'Correcto. **Una jugada tapa una línea o captura una pieza.** Nunca las dos cosas. El rey tiene que moverse.',
    '**Two separate pieces attack at once.** Block or capture one, and the other checker is still there.':
      '**Dos piezas distintas atacan a la vez.** Tapa o captura una, y la otra sigue dando jaque.',
    'Your knight on e4 blocks your own rook. **It can also jump somewhere that attacks the king directly.** Find the move.':
      'Tu caballo de e4 tapa a tu propia torre. **También puede saltar a una casilla que ataque directamente al rey.** Encuentra la jugada.',
    'This needs a square that does two things at once: **attacks the king itself, and clears the e-file** for your rook.':
      'Necesitas una casilla que haga dos cosas a la vez: **atacar al rey y despejar la columna e** para tu torre.',
    "**Nxh5.** Bishop and rook back for one knight. **That's what a double check buys.**":
      '**Nxh5.** Alfil y torre a cambio de un caballo. **Eso es lo que consigue un jaque doble.**',
    '**Nxf6+.** Double check. **The king has to move.**':
      '**Nxf6+.** Jaque doble. **El rey tiene que moverse.**',
    'The king moved. **What can your knight grab now?**':
      'El rey se ha movido. **¿Qué puede llevarse ahora tu caballo?**',
    'Attackers vs defenders': 'Atacantes contra defensores',
    'White plays **Nxd5**. Count the attackers and defenders on d5. **Good move or bad?**':
      'Las blancas juegan **Nxd5**. Cuenta los atacantes y los defensores de d5. **¿Buena o mala jugada?**',
    Good: 'Buena',
    Bad: 'Mala',
    'Right. **3 attackers** on d5 (Nc3, the c4 pawn, Qd1) against **2 defenders** (Nf6, Qd8). One extra attacker wins the pawn.':
      'Correcto. **3 atacantes** sobre d5 (Nc3, el peón de c4, Qd1) contra **2 defensores** (Nf6, Qd8). Un atacante de más gana el peón.',
    "It's **good**. Count again: **3 attackers** on d5, only **2 defenders**. More attackers than defenders wins material.":
      'Es **buena**. Cuenta otra vez: **3 atacantes** sobre d5 y solo **2 defensores**. Más atacantes que defensores gana material.',
    'Test 1 passed': 'Prueba 1 superada',
    'On to the final one.': 'A por la última.',
    'Start Test 2': 'Empezar la prueba 2',
    'Not quite': 'Todavía no',
    'You need **60%** to move on. **Give it another run.**':
      'Necesitas un **60 %** para seguir. **Inténtalo otra vez.**',
  },

  // Lessons 2 Day 32 - druga zavrsna provera
  'l2-d32-graduation-test-2': {
    'Graduation 2.0: Test 2 (Final)': 'Examen final 2.0: prueba 2 (la última)',
    'Graduation 2.0 · Final': 'Examen final 2.0 · Última prueba',
    'Graduation Test 2 of 2: Final': 'Examen final: prueba 2 de 2, la última',
    '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 2.':
      '**La última.** Quince preguntas más, mezclando jugadas en el tablero y quiz. Saca un **60 %** y terminas el Curso 2.',
    'Start test': 'Empezar el examen',
    'Double attack': 'Ataque doble',
    'A **double attack** is...': 'Un **ataque doble** es...',
    'Two checks in a row': 'Dos jaques seguidos',
    'One move, two threats': 'Una jugada, dos amenazas',
    'Two pieces hitting one square': 'Dos piezas atacando una casilla',
    'Right. **One move, two threats.** The defender only saves one.':
      'Correcto. **Una jugada, dos amenazas.** El defensor solo salva una.',
    "It's **one move that creates two threats** at once. The defender can only answer one.":
      'Es **una jugada que crea dos amenazas** a la vez. El defensor solo puede responder a una.',
    'Your knight on e4 can **check the king and attack something valuable** from the same square. Find the move.':
      'Tu caballo de e4 puede **dar jaque al rey y atacar algo valioso** desde la misma casilla. Encuentra la jugada.',
    'Look for a knight move that **checks the king on a6** and, from that same square, **hits the rook on e6**.':
      'Busca una jugada de caballo que **dé jaque al rey de a6** y, desde esa misma casilla, **ataque la torre de e6**.',
    "**Nxe6.** The rook falls. **That's a double attack.**":
      '**Nxe6.** Cae la torre. **Eso es un ataque doble.**',
    '**Nc5+.** Check first. **The king has to move.**':
      '**Nc5+.** Primero el jaque. **El rey tiene que moverse.**',
    'The king moved. **Now take what you were attacking.**':
      'El rey se ha movido. **Ahora captura lo que estabas atacando.**',
    'Mate in two': 'Mate en dos',
    "Find **mate in 2**. What's White's first move?":
      'Encuentra el **mate en 2**. ¿Cuál es la primera jugada de las blancas?',
    'Your knight on g5 already eyes h7. **What if your queen takes that pawn too?**':
      'Tu caballo de g5 ya apunta a h7. **¿Y si tu dama también captura ese peón?**',
    '**Qh8#.** Mate in two.': '**Qh8#.** Mate en dos.',
    '**Qxh7+.** One square for the king.': '**Qxh7+.** Una casilla para el rey.',
    'The king went to f8. **Your queen mates next move.**':
      'El rey se fue a f8. **Tu dama da mate en la siguiente jugada.**',
    'Look for a knight move that **checks the king and takes away its best escape square**.':
      'Busca una jugada de caballo que **dé jaque al rey y le quite su mejor casilla de escape**.',
    '**Qh1#.** Mate in two.': '**Qh1#.** Mate en dos.',
    '**Ne7+.** The king is pushed to the edge.': '**Ne7+.** El rey queda empujado al borde.',
    'The king is on the h-file. **Your queen mates next move.**':
      'El rey está en la columna h. **Tu dama da mate en la siguiente jugada.**',
    Deflection: 'Desviación',
    '**Deflection** means...': '**Desviación** significa...',
    'Luring the king with a pawn': 'Atraer al rey con un peón',
    'Attacking through a blocker': 'Atacar a través de una pieza interpuesta',
    'Forcing a defender off its post': 'Apartar a un defensor de su puesto a la fuerza',
    'Right. **Force the defender off its post**, then take what it was guarding.':
      'Correcto. **Aparta al defensor de su puesto a la fuerza** y luego captura lo que protegía.',
    'Deflection **forces a defender away** from what it guards, usually with a check. Pawn bait is decoy. Through a blocker is x-ray.':
      'La desviación **aparta a la fuerza a un defensor** de lo que protege, normalmente con un jaque. El cebo con peón es el señuelo. A través de una pieza interpuesta son los rayos X.',
    "**Black to move.** Your queen stares at White's queen on d4, and **something guards d4**. Find the move.":
      '**Juegan negras.** Tu dama apunta a la dama blanca de d4, y **algo protege d4**. Encuentra la jugada.',
    "Find the check that **pulls away the one piece guarding d4**. It's a rook.":
      'Encuentra el jaque que **aparta a la única pieza que protege d4**. Es una torre.',
    '**Qxd4.** d4 lost its only guard. **The queen falls.**':
      '**Qxd4.** d4 ha perdido a su único defensor. **Cae la dama.**',
    '**Re1+.** The rook on d1 has to take.': '**Re1+.** La torre de d1 tiene que capturar.',
    'The d1 rook is gone from d4. **Take the queen.**':
      'La torre de d1 ya no protege d4. **Captura la dama.**',
    Decoy: 'Señuelo',
    'A **decoy** move...': 'Una jugada de **señuelo**...',
    'Offers bait while the real win happens elsewhere':
      'Ofrece un cebo mientras la victoria de verdad ocurre en otro sitio',
    'Checks a defender off its square': 'Aparta a un defensor de su casilla con jaque',
    'Counts attackers and defenders': 'Cuenta atacantes y defensores',
    "Right. **Let them take the bait.** That's the point, not a mistake.":
      'Correcto. **Deja que muerdan el cebo.** Esa es la idea, no un error.',
    'A decoy **offers something tempting on purpose**. The real win happens elsewhere while they collect it.':
      'Un señuelo **ofrece algo tentador a propósito**. La victoria de verdad ocurre en otro sitio mientras el rival lo recoge.',
    'Decoy pawn': 'Peón señuelo',
    'Which White move **only draws** instead of winning? **Tap it, or play it on the board.**':
      '¿Qué jugada de las blancas **solo hace tablas** en lugar de ganar? **Púlsala o juégala en el tablero.**',
    'Right. **a6.** bxa6 just trades your extra pawn away. **That pawn was never in danger.**':
      'Correcto. **a6.** bxa6 simplemente cambia tu peón de más. **Ese peón nunca estuvo en peligro.**',
    "It's **a6**. bxa6 trades the a-pawn off for nothing. **Leave it alone** and almost anything else wins.":
      'Es **a6**. bxa6 cambia el peón de la columna a por nada. **Déjalo tranquilo** y casi cualquier otra jugada gana.',
    'X-ray attack': 'Ataque de rayos X',
    'An **x-ray attack** means...': 'Un **ataque de rayos X** significa...',
    'Check from far away': 'Jaque desde lejos',
    'Rooks defending each other': 'Torres que se defienden entre sí',
    'Right. **The attack was already there, just blocked.** Force the blocker onto that square.':
      'Correcto. **El ataque ya estaba ahí, solo tapado.** Obliga a la pieza que tapa a ir a esa casilla.',
    'X-ray is an attack **already lined up behind a blocker**. A forcing move clears the way.':
      'Los rayos X son un ataque **ya alineado detrás de una pieza interpuesta**. Una jugada forzada despeja el camino.',
    "Your rook on b8 aims down the 8th rank, **blocked only by Black's rook**. Find White's best move.":
      'Tu torre de b8 apunta por la octava fila, **tapada solo por la torre negra**. Encuentra la mejor jugada de las blancas.',
    "Find a check that **forces Black's rook onto the square** your rook is already aiming at.":
      'Encuentra un jaque que **obligue a la torre negra a ir a la casilla** a la que ya apunta tu torre.',
    "**Rxe8#.** Black's rook stepped right into your rook's line. **Mate.**":
      '**Rxe8#.** La torre negra se metió justo en la línea de tu torre. **Mate.**',
    '**Qe8+.** Black has one answer.': '**Qe8+.** Las negras tienen una sola respuesta.',
    'The rook took on e8. **Your rook on b8 is aiming right at it.**':
      'La torre capturó en e8. **Tu torre de b8 apunta directamente a ella.**',
    'Rook mate': 'Mate de torre',
    'Rook mate technique: **kings face to face**, one square apart. What do you do?':
      'Técnica del mate de torre: **reyes cara a cara**, con una casilla entre ellos. ¿Qué haces?',
    'Side check with the rook': 'Jaque lateral con la torre',
    'Step your king back': 'Retroceder tu rey',
    'Trade the rook off': 'Cambiar la torre',
    'Right. **The side check is what makes progress.** It pushes the king down a row.':
      'Correcto. **El jaque lateral es lo que hace progresar.** Empuja al rey una fila más abajo.',
    "Kings face to face means **side check**. That's what pushes the king down a row.":
      'Reyes cara a cara significa **jaque lateral**. Eso es lo que empuja al rey una fila más abajo.',
    "The enemy king **attacks your rook** while it's cutting off a line. What now?":
      'El rey rival **ataca tu torre** mientras corta una línea. ¿Y ahora?',
    'Move it to another file': 'Llevarla a otra columna',
    'Trade it off': 'Cambiarla',
    'Slide it to the far end of its line': 'Deslizarla al otro extremo de su línea',
    "Right. **Same cut-off, zero risk.** The box doesn't move an inch.":
      'Correcto. **El mismo corte, riesgo cero.** La caja no se mueve ni un milímetro.',
    'Slide it to the **far end of the same line**. Same cut-off, and the king never catches it.':
      'Deslízala al **otro extremo de la misma línea**. El mismo corte, y el rey nunca la alcanza.',
    Stalemate: 'Ahogado',
    'True or false: the lone king on the edge, **zero legal moves, not in check**, is a win.':
      'Verdadero o falso: el rey solo en el borde, **sin jugadas legales y sin estar en jaque**, es victoria.',
    "True. That's checkmate": 'Verdadero. Es jaque mate',
    "False. That's stalemate": 'Falso. Es ahogado',
    'Right. **No check plus no moves is stalemate.** Leave the king a move until the mating one.':
      'Correcto. **Sin jaque y sin jugadas es ahogado.** Déjale al rey una jugada hasta la del mate.',
    "It's **false**. Zero moves without check is **stalemate, a draw**. A won position, thrown away.":
      'Es **falso**. Ninguna jugada sin jaque es **ahogado, tablas**. Una posición ganada, tirada a la basura.',
    'Deliver the mate': 'Da el mate',
    'Your king on b6, rook on g7, his king **boxed in on b8**. **Finish it.**':
      'Tu rey en b6, torre en g7, su rey **encerrado en b8**. **Remata.**',
    "The king's already boxed in on the back rank. **Your rook just needs to get onto that rank.**":
      'El rey ya está encerrado en la última fila. **Tu torre solo tiene que llegar a esa fila.**',
    "**Rg8#.** Check along the back rank, and your king covers the rest. **That's the technique.**":
      '**Rg8#.** Jaque por la última fila, y tu rey cubre el resto. **Esa es la técnica.**',
    'Name the tactic': 'Nombra la táctica',
    "A forcing move makes a defender step **onto the exact square** another of your pieces was already attacking. What's it called?":
      'Una jugada forzada obliga a un defensor a ir **justo a la casilla** que otra de tus piezas ya atacaba. ¿Cómo se llama?',
    'Right. **X-ray.** The attack was already there, hidden behind the blocker.':
      'Correcto. **Rayos X.** El ataque ya estaba ahí, escondido detrás de la pieza interpuesta.',
    "It's **x-ray**. Your piece was **already lined up behind the blocker** the whole time.":
      'Son **rayos X**. Tu pieza ya estaba **alineada detrás de la pieza interpuesta** todo el rato.',
    'Test 2 passed': 'Prueba 2 superada',
    '**Go finish Test 1** to graduate.': '**Termina la prueba 1** para completar el curso.',
    'Not quite': 'Todavía no',
    'You need **60%** to pass. **Run it back.**': 'Necesitas un **60 %** para aprobar. **Repítelo.**',
    'Level 2 Graduate': 'Nivel 2 completado',
    '**Course 2 complete.** Tactics, endgames, the rook mate. All of it, on the board.':
      '**Curso 2 completado.** Táctica, finales, el mate de torre. Todo, en el tablero.',
  },
  'l3-d1-removing-the-defender': {
    'Removing the Defender': 'Eliminación del defensor',
    'Lesson complete.': 'Lección completada.',
    'The piece defending the prize is rarely safe itself. **Deal with it first.**':
      'La pieza que defiende el premio casi nunca está a salvo. **Encárgate de ella primero.**',
    'Removing the defender': 'Eliminación del defensor',
    "Before you grab the prize, check **who's guarding it**. Deal with the defender first. **The prize isn't going anywhere.**":
      'Antes de llevarte el premio, mira **quién lo protege**. Encárgate primero del defensor. **El premio no se va a ir a ninguna parte.**',
    Start: 'Empezar',
    '**Bb5+.** Check on the diagonal. **Whatever answers it stops guarding something.**':
      '**Bb5+.** Jaque en la diagonal. **Lo que lo responda deja de proteger algo.**',
    'He answered the check. **Now find what is loose.**':
      'Ha respondido al jaque. **Ahora busca lo que ha quedado suelto.**',
    '**Something is loose now.** Take it.':
      '**Ahora hay algo suelto.** Captúralo.',
    'Not that. **Find the piece with no guard.**':
      'Eso no. **Busca la pieza sin protección.**',
    '**Take what blocked the check.**':
      '**Captura lo que ha tapado el jaque.**',
    '**That works too.** The check forced White to give up a guard, and **the material fell.**':
      '**Eso también funciona.** El jaque ha obligado a las blancas a renunciar a un defensor, y **el material ha caído.**',
    'Worked example': 'Ejemplo comentado',
    "Watch this one first. **White's king is the only defender of the rook on e1.** Hit the king with check, and **the rook loses its guard.** Follow the arrow.":
      'Mira este primero. **El rey blanco es el único defensor de la torre de e1.** Dale jaque al rey y **la torre se queda sin protección.** Sigue la flecha.',
    DEFENDER: 'DEFENSOR',
    PRIZE: 'PREMIO',
    ATTACKER: 'ATACANTE',
    CHECK: 'JAQUE',
    '**Rxe1+ Kxe1** just trades rooks. **Hit the defender instead**, and the rook falls with nothing traded.':
      '**Rxe1+ Kxe1** solo cambia torres. **Ataca al defensor**, y la torre cae sin cambiar nada.',
    "Look at what defends White's rook on e1. **Then look at what you can throw at it.**":
      'Mira qué defiende la torre blanca de e1. **Luego mira qué le puedes lanzar.**',
    'Not that. **Follow the arrow: Bxg2+.**':
      'Eso no. **Sigue la flecha: Bxg2+.**',
    '**Bxg2+.**': '**Bxg2+.**',
    'The king took the bishop. **e1 has no guard now.**':
      'El rey ha capturado el alfil. **Ahora e1 no tiene protección.**',
    '**Nothing guards e1.** Take it.': '**Nada protege e1.** Captura.',
    'Not that. **Take the rook.**': 'Eso no. **Captura la torre.**',
    '**Rook takes on e1.**': '**La torre captura en e1.**',
    'PRIZE!': '¡PREMIO!',
    '**Bxg2+.** The king is the only thing guarding the rook on e1. **Now it has to move.**':
      '**Bxg2+.** El rey es lo único que protege la torre de e1. **Ahora tiene que moverse.**',
    "**A whole rook.** The king was the rook's only defender. **Chase the defender away, then take the prize.** Your turn from here.":
      '**Una torre entera.** El rey era el único defensor de la torre. **Aleja al defensor y luego llévate el premio.** A partir de aquí, te toca a ti.',
    'Pull the first thread': 'Tira del primer hilo',
    '**White to move.** Win material.': '**Juegan blancas.** Gana material.',
    'One knight guards the bishop. **The other knight guards that knight.** Pull the first thread.':
      'Un caballo protege el alfil. **El otro caballo protege a ese caballo.** Tira del primer hilo.',
    'Not that. **A chain of defenders on the queenside.** Pull the first thread.':
      'Eso no. **Una cadena de defensores en el flanco de dama.** Tira del primer hilo.',
    '**Nxb4.**': '**Nxb4.**',
    'He took back with the c6 knight. **Look at what it stopped guarding.**':
      'Ha recapturado con el caballo de c6. **Mira qué ha dejado de proteger.**',
    '**Nothing guards e7 now.**': '**Ahora nada protege e7.**',
    'Not that. **The knight on e7 is loose.**':
      'Eso no. **El caballo de e7 está suelto.**',
    '**Rook takes on e7.**': '**La torre captura en e7.**',
    '**Nxb4.** If the c6 knight takes back, **it stops guarding e7.**':
      '**Nxb4.** Si el caballo de c6 recaptura, **deja de proteger e7.**',
    "**Bishop and knight for one knight.** If he hadn't taken back, **you'd still have the bishop for free.**":
      '**Alfil y caballo por un caballo.** Si no hubiera recapturado, **seguirías teniendo el alfil gratis.**',
    'Not that. **One knight guards the bishop, the other guards that knight.** Pull the first thread.':
      'Eso no. **Un caballo protege el alfil, el otro protege a ese caballo.** Tira del primer hilo.',
    'Win the queen': 'Gana la dama',
    '**White to move.** Win the queen.': '**Juegan blancas.** Gana la dama.',
    '**Qxf8+ is a straight queen trade.** Nothing extra. Find what guards f8 and move that first.':
      '**Qxf8+ es un simple cambio de damas.** Nada más. Busca qué protege f8 y muévelo primero.',
    "Something guards Black's queen right now. **Move that something, not your queen.**":
      'Ahora mismo algo protege la dama negra. **Mueve ese algo, no tu dama.**',
    "Not that. **Something guards Black's queen.** Move that, not your queen.":
      'Eso no. **Algo protege la dama negra.** Mueve eso, no tu dama.',
    '**Bh7+.**': '**Bh7+.**',
    'The king moved. **f8 has no guard.**':
      'El rey se ha movido. **f8 no tiene protección.**',
    '**Nothing guards f8 now.**': '**Ahora nada protege f8.**',
    'Not that. **Take the queen.**': 'Eso no. **Captura la dama.**',
    '**Queen takes on f8.**': '**La dama captura en f8.**',
    '**Bh7+.** The king was the only guard on f8. **Takes the bishop or steps aside, f8 is left alone.**':
      '**Bh7+.** El rey era el único protector de f8. **Capture el alfil o se aparte, f8 se queda solo.**',
    '**A free queen.** One check pulled the guard off its post.':
      '**Una dama gratis.** Un jaque ha sacado al defensor de su puesto.',
    "Not that. **Something guards Black's queen right now.** Move that something, not your queen.":
      'Eso no. **Ahora mismo algo protege la dama negra.** Mueve ese algo, no tu dama.',
    'Give something first': 'Primero entrega algo',
    "**White to move.** Win the queen. **You'll have to give something up first.**":
      '**Juegan blancas.** Gana la dama. **Primero vas a tener que entregar algo.**',
    '**Qxd5 Rxd5** is just a queen trade, and Black stays 2 pawns up. **The rook on d8 is the only defender.** Remove it first.':
      '**Qxd5 Rxd5** es solo un cambio de damas, y las negras siguen con 2 peones de más. **La torre de d8 es la única defensora.** Elimínala primero.',
    "The rook on d8 is the queen's only defender. **Make it leave, even at a cost.**":
      'La torre de d8 es la única defensora de la dama. **Haz que se vaya, aunque cueste algo.**',
    "Not that. **The rook on d8 is the queen's only defender.** Remove it first.":
      'Eso no. **La torre de d8 es la única defensora de la dama.** Elimínala primero.',
    '**Rc8+.**': '**Rc8+.**',
    'He took with the rook. **d5 has no defender now.**':
      'Ha capturado con la torre. **Ahora d5 no tiene defensor.**',
    '**Nothing guards d5 now.**': '**Ahora nada protege d5.**',
    '**Queen takes on d5.**': '**La dama captura en d5.**',
    "**Rc8+.** You offer the rook. **The only piece that can take it is the queen's defender.**":
      '**Rc8+.** Ofreces la torre. **La única pieza que puede capturarla es la defensora de la dama.**',
    '**Rook for a queen.** Ka7 instead drops the d8 rook to Rxd8. **Either way, the defender pays.**':
      '**Torre por dama.** Si Ka7, la torre de d8 cae con Rxd8. **De un modo u otro, el defensor paga.**',
    "Not that. **The rook on d8 is the queen's only defender.** Remove it first, even at a cost.":
      'Eso no. **La torre de d8 es la única defensora de la dama.** Elimínala primero, aunque cueste algo.',
    'The forced win': 'La victoria forzada',
    '**White to move.** Find the forced win.':
      '**Juegan blancas.** Encuentra la victoria forzada.',
    "Queen trade again. **Same mistake as before, different position.** Your rook can do something the queen can't.":
      'Otra vez un cambio de damas. **El mismo error de antes, otra posición.** Tu torre puede hacer algo que la dama no puede.',
    "**Something only the rook can do here.** The queen can't.":
      '**Algo que aquí solo puede hacer la torre.** La dama no.',
    'NO ESCAPE': 'SIN ESCAPE',
    "Not that. **Something only the rook can do here.** The queen can't.":
      'Eso no. **Algo que aquí solo puede hacer la torre.** La dama no.',
    '**Rh8+.**': '**Rh8+.**',
    'He had to take. **The king just left f8 alone.**':
      'Ha tenido que capturar. **El rey acaba de dejar f8 solo.**',
    '**Take the queen, with check.**': '**Captura la dama, con jaque.**',
    '**Rh8+.** No escape square, nothing to block. **Kxh8 is forced.**':
      '**Rh8+.** Ninguna casilla de escape, nada con qué tapar. **Kxh8 es forzado.**',
    '**Qxf8+, and White is winning.** Same idea as the third puzzle. **This time Black had no choice at all.**':
      '**Qxf8+, y las blancas están ganando.** La misma idea que en el tercer problema. **Esta vez las negras no tenían ninguna alternativa.**',
    'Real example 1': 'Ejemplo real 1',
    'Now the real ones': 'Ahora los de verdad',
    'Real positions now. **No labels, no arrows.** Find the defender yourself, then take the prize.':
      'Ahora posiciones reales. **Sin etiquetas, sin flechas.** Encuentra tú el defensor y luego llévate el premio.',
    "Let's go": 'Vamos',
    '**Rxb4 Bxb4** and your rook is gone. **The bishop guards b4.** Deal with it first.':
      '**Rxb4 Bxb4** y te quedas sin torre. **El alfil protege b4.** Encárgate de él primero.',
    'The knight on b4 has one guard: **the bishop on e7.**':
      'El caballo de b4 tiene un protector: **el alfil de e7.**',
    'Not that. **What guards the knight on b4?**':
      'Eso no. **¿Qué protege el caballo de b4?**',
    '**Rxe7.**': '**Rxe7.**',
    'He took back. **b4 has no guard now.**':
      'Ha recapturado. **Ahora b4 no tiene protección.**',
    '**Nothing guards b4 now.**': '**Ahora nada protege b4.**',
    'Not that. **Take the knight.**': 'Eso no. **Captura el caballo.**',
    '**Rook takes on b4.**': '**La torre captura en b4.**',
    '**Rxe7.** You give a rook for the bishop. **The knight on b4 just lost its only guard.**':
      '**Rxe7.** Das una torre por el alfil. **El caballo de b4 acaba de perder a su único protector.**',
    '**Bishop and knight for one rook.** Removing the defender cost you something. **You still came out ahead.**':
      '**Alfil y caballo por una torre.** Eliminar al defensor te ha costado algo. **Aun así has salido ganando.**',
    'Real example 2': 'Ejemplo real 2',
    '**Nxa7+** wins too. Here, look at **what guards the rook on f7.**':
      '**Nxa7+** también gana. Aquí, mira **qué protege la torre de f7.**',
    'The rook on f7 has one guard: **the knight on d6.**':
      'La torre de f7 tiene un protector: **el caballo de d6.**',
    'Not that. **What guards the rook on f7?**':
      'Eso no. **¿Qué protege la torre de f7?**',
    '**Rxd6.**': '**Rxd6.**',
    'He took back. **Nothing guards f7 now.**':
      'Ha recapturado. **Ahora nada protege f7.**',
    '**Nothing guards f7 now.** Take it.':
      '**Ahora nada protege f7.** Captura.',
    'Not that. **Take the rook on f7.**': 'Eso no. **Captura la torre de f7.**',
    '**Qxf7.**': '**Qxf7.**',
    '**Rxd6.** The knight was the only guard of f7.':
      '**Rxd6.** El caballo era el único protector de f7.',
    '**Knight and rook for your rook.** Remove the guard, then **take what it guarded.**':
      '**Caballo y torre por tu torre.** Elimina al protector y luego **captura lo que protegía.**',
  },
  'l3-d2-bodens-mate': {
    "Boden's Mate": 'Mate de Boden',
    'Lesson complete.': 'Lección completada.',
    'Two bishops on crossing diagonals can trap a king completely. **Sometimes they need a sacrifice to clear the last square first.**':
      'Dos alfiles en diagonales cruzadas pueden atrapar por completo a un rey. **A veces necesitan un sacrificio para despejar antes la última casilla.**',
    "Boden's mate": 'Mate de Boden',
    'Two bishops on crossing diagonals can box a king in. **Its own pieces block the rest.** Spot the box, then find the move that closes it.':
      'Dos alfiles en diagonales cruzadas pueden encerrar a un rey. **Sus propias piezas bloquean el resto.** Localiza la caja y luego la jugada que la cierra.',
    Start: 'Empezar',
    'Worked example': 'Ejemplo comentado',
    "Watch this one first. **The bishop on d3 covers b1 and c2.** White's own knight and rook block d1 and d2. Check from a3 with the other bishop, and **the king has nowhere to go.** Follow the arrow.":
      'Mira este primero. **El alfil de d3 cubre b1 y c2.** El propio caballo y la torre de las blancas bloquean d1 y d2. Da jaque desde a3 con el otro alfil, y **el rey no tiene adónde ir.** Sigue la flecha.',
    KING: 'REY',
    BOX: 'CAJA',
    COVERED: 'CUBIERTA',
    BLOCKED: 'BLOQUEADO',
    ATTACKER: 'ATACANTE',
    'Follow the arrow: **bishop to a3.**': 'Sigue la flecha: **alfil a a3.**',
    'Not that. **Follow the arrow: Ba3#.**':
      'Eso no. **Sigue la flecha: Ba3#.**',
    '**Ba3#.**': '**Ba3#.**',
    "**Ba3#.** One bishop seals the escape squares, the other gives check. **That's Boden's mate.** Your turn from here.":
      '**Ba3#.** Un alfil cierra las casillas de escape y el otro da jaque. **Eso es el mate de Boden.** A partir de aquí, te toca a ti.',
    'Mate in 1': 'Mate en 1',
    '**Black to move.** Find mate in 1.':
      '**Juegan negras.** Encuentra el mate en 1.',
    '**Bxd2+** is check, not mate. **Kxd2** gets out.':
      '**Bxd2+** es jaque, no mate. **Kxd2** se escapa.',
    'Your bishops already box the king in. **The finishing piece does not have to be a bishop.**':
      'Tus alfiles ya encierran al rey. **La pieza que remata no tiene por qué ser un alfil.**',
    'Not mate. **The bishops do the boxing.** Something else can give the check.':
      'No es mate. **Los alfiles hacen el cerco.** Otra pieza puede dar el jaque.',
    '**Qxa3#.**': '**Qxa3#.**',
    '**Qxa3#.** The f5 bishop covers b1 and c2. **The queen just delivers the check.** Same box, different finisher.':
      '**Qxa3#.** El alfil de f5 cubre b1 y c2. **La dama solo da el jaque.** La misma caja, otra pieza que remata.',
    'Not mate. **Your bishops already cover the escape squares.** Something else can give the check.':
      'No es mate. **Tus alfiles ya cubren las casillas de escape.** Otra pieza puede dar el jaque.',
    'Mate in 2': 'Mate en 2',
    '**White to move.** Find mate in 2.':
      '**Juegan blancas.** Encuentra el mate en 2.',
    'Your f1 bishop wants **a6**. The b7 pawn guards it. **Remove the guard, even at a cost.**':
      'Tu alfil de f1 quiere ir a **a6**. El peón de b7 la protege. **Elimina al protector, aunque cueste algo.**',
    GUARD: 'PROTECTOR',
    PRIZE: 'PREMIO',
    'No mate there. **The b7 pawn is the only thing stopping mate.**':
      'Ahí no hay mate. **El peón de b7 es lo único que impide el mate.**',
    '**Rxc6+.**': '**Rxc6+.**',
    'Forced. **a6 is open now.**': 'Forzado. **Ahora a6 está libre.**',
    '**Your f1 bishop can reach a6.**': '**Tu alfil de f1 puede llegar a a6.**',
    'Not that. **Bishop to a6.**': 'Eso no. **Alfil a a6.**',
    '**Ba6#.**': '**Ba6#.**',
    '**Rxc6+.** bxc6 is the only legal reply. **That pulls the pawn off b7.**':
      '**Rxc6+.** bxc6 es la única respuesta legal. **Eso saca el peón de b7.**',
    '**Ba6#.** The g3 bishop covers c7 and b8, the a6 bishop gives check. **A rook for mate.**':
      '**Ba6#.** El alfil de g3 cubre c7 y b8, el alfil de a6 da jaque. **Una torre por el mate.**',
    'No mate there. **Something guards the square your bishop needs.**':
      'Ahí no hay mate. **Algo protege la casilla que necesita tu alfil.**',
    'Same square as before: **a6**, guarded by b7. **This time the queen opens it.**':
      'La misma casilla de antes: **a6**, protegida por b7. **Esta vez la abre la dama.**',
    'No mate there. **Your queen can force open the square your bishop needs.**':
      'Ahí no hay mate. **Tu dama puede forzar la apertura de la casilla que necesita tu alfil.**',
    '**Qxc6+.**': '**Qxc6+.**',
    'Forced again. **a6 is open.**': 'Forzado otra vez. **a6 está libre.**',
    '**Your e2 bishop can reach a6.**': '**Tu alfil de e2 puede llegar a a6.**',
    '**Qxc6+.** The queen goes. bxc6 is forced.':
      '**Qxc6+.** La dama se va. bxc6 es forzado.',
    "**Ba6#.** The f4 bishop covers c7 and b8. **That's the textbook Boden's mate, queen sacrifice and all.**":
      '**Ba6#.** El alfil de f4 cubre c7 y b8. **Este es el mate de Boden de manual, con sacrificio de dama y todo.**',
    '**Black to move.** Find mate in 2.':
      '**Juegan negras.** Encuentra el mate en 2.',
    'The first puzzle, with one change: **a pawn on b2.** Get it off that square.':
      'El primer problema, con un cambio: **un peón en b2.** Sácalo de esa casilla.',
    'IN THE WAY': 'EN MEDIO',
    'No mate yet. **Same idea as the first puzzle.** The b2 pawn is in the way.':
      'Todavía no es mate. **La misma idea que en el primer problema.** El peón de b2 estorba.',
    '**Rxc3+.**': '**Rxc3+.**',
    'Forced. **b2 is empty now.**': 'Forzado. **Ahora b2 está vacía.**',
    '**Same finish as the first puzzle.**':
      '**El mismo remate que en el primer problema.**',
    'Not that. **Bishop to a3.**': 'Eso no. **Alfil a a3.**',
    '**Rxc3+.** bxc3 is the only reply. **The pawn leaves b2.**':
      '**Rxc3+.** bxc3 es la única respuesta. **El peón deja b2.**',
    '**Ba3#.** Same finish as the first puzzle. **You just had to pay a rook to get there.**':
      '**Ba3#.** El mismo remate que en el primer problema. **Solo has tenido que pagar una torre para llegar ahí.**',
    'No mate yet. **Same idea as the first puzzle.** Something is in the way.':
      'Todavía no es mate. **La misma idea que en el primer problema.** Hay algo en medio.',
    'Bonus: forced mate': 'Extra: mate forzado',
    "**White to move.** Find the forced mate. **Fair warning: this one's long.**":
      '**Juegan blancas.** Encuentra el mate forzado. **Aviso: este es largo.**',
    'Bonus round': 'Ronda extra',
    'One more, for the strongest players. **Optional, and long.** It does not count toward the lesson.':
      'Uno más, para los jugadores más fuertes. **Opcional, y largo.** No cuenta para la lección.',
    "I'm in": 'Me apunto',
    'Your rook can **force the position open.** Start with a check.':
      'Tu torre puede **forzar la apertura de la posición.** Empieza con un jaque.',
    'Not the start. **Find the check that forces it open.**':
      'Así no se empieza. **Encuentra el jaque que la abre por la fuerza.**',
    '**Rxe6+.**': '**Rxe6+.**',
    'He took the rook. **Now the light squares around his king are open.**':
      'Ha capturado la torre. **Ahora las casillas claras alrededor de su rey están abiertas.**',
    '**Check from h5.**': '**Jaque desde h5.**',
    'Not that. **Queen check.**': 'Eso no. **Jaque de dama.**',
    '**Qh5+.**': '**Qh5+.**',
    'g6. **His only move.**': 'g6. **Su única jugada.**',
    '**Take on g6, with check.**':
      '**Captura en g6, con jaque.**',
    'Not that. **Take on g6.**':
      'Eso no. **Captura en g6.**',
    '**Bxg6+.**': '**Bxg6+.**',
    'hxg6. **Forced again.**': 'hxg6. **Forzado otra vez.**',
    '**Mate on g6.**': '**Mate en g6.**',
    'Not that. **Take back on g6.**':
      'Eso no. **Recaptura en g6.**',
    '**Qxg6#.**': '**Qxg6#.**',
    '**Rxe6+.** Every reply loses by force.':
      '**Rxe6+.** Cualquier respuesta pierde por la fuerza.',
    '**Sacrifice on g6, with check.** The king loses its last cover.':
      '**Sacrificio en g6, con jaque.** El rey pierde su última protección.',
    '**Qxg6#.** Rook, then bishop, given up to open the king. **Every Black move was forced.**':
      '**Qxg6#.** Torre y luego alfil, entregados para abrir al rey. **Todas las jugadas negras eran forzadas.**',
    '**Your other piece aimed at g6 takes it. Mate.**':
      '**Tu otra pieza que apunta a g6 captura. Mate.**',
    '**Bxg6#.** Rook, then queen, given up to open the king. **Every Black move was forced.**':
      '**Bxg6#.** Torre y luego dama, entregadas para abrir al rey. **Todas las jugadas negras eran forzadas.**',
  },
  'l3-d3-lucena': {
    'Lucena Position': 'Posición de Lucena',
    'Lesson complete.': 'Lección completada.',
    'When your king needs to step aside for the pawn, **build the bridge first.** Your rook on the 4th rank blocks every check the defense has left.':
      'Cuando tu rey tiene que apartarse para dejar pasar al peón, **construye primero el puente.** Tu torre en la 4.ª fila tapa todos los jaques que le quedan a la defensa.',
    'Building the Bridge': 'Construir el puente',
    'Lucena position': 'Posición de Lucena',
    "When your king steps aside for the pawn, the other rook checks you the whole way. **The fix: put your rook on the 4th rank first, so it blocks every check.** That's building the bridge.":
      'Cuando tu rey se aparta para dejar pasar al peón, la otra torre te da jaque todo el camino. **La solución: pon antes tu torre en la 4.ª fila, para que tape todos los jaques.** Eso es construir el puente.',
    Start: 'Empezar',
    'Learn it: the textbook line': 'Apréndela: la línea de manual',
    "Your king already reached the queening square. **Now it has to get out of the pawn's way.** Play each move on the board or tap it here.":
      'Tu rey ya ha llegado a la casilla de coronación. **Ahora tiene que quitarse del camino del peón.** Juega cada jugada en el tablero o tócala aquí.',
    CHECK: 'JAQUE',
    BRIDGE: 'PUENTE',
    QUEEN: 'DAMA',
    'Follow the arrow: **Rd1+.**': 'Sigue la flecha: **Rd1+.**',
    'Ke7. **The king steps away from the wall.**':
      'Ke7. **El rey se aleja del muro.**',
    'Follow the arrow: **Rd4.**': 'Sigue la flecha: **Rd4.**',
    "Ra1. **Black's rook gets ready to check from behind.**":
      'Ra1. **La torre negra se prepara para dar jaque por detrás.**',
    'Follow the arrow: **Kc7.**': 'Sigue la flecha: **Kc7.**',
    'Rc1+. **The king is on the c-file, so the rook checks from there.**':
      'Rc1+. **El rey está en la columna c, así que la torre da jaque desde ahí.**',
    'Follow the arrow: **Kb6.**': 'Sigue la flecha: **Kb6.**',
    'Rb1+. **Same trick:** the rook switches to whatever file the king stands on.':
      'Rb1+. **El mismo truco:** la torre se pasa a la columna en la que esté el rey.',
    'Follow the arrow: **Kc6.**': 'Sigue la flecha: **Kc6.**',
    'Rc1+. Check again.': 'Rc1+. Jaque otra vez.',
    'Follow the arrow: **Kb5.**': 'Sigue la flecha: **Kb5.**',
    "Rb1+. **Every time the king comes close, the rook checks from behind.** That's what the bridge is for.":
      'Rb1+. **Cada vez que el rey se acerca, la torre da jaque por detrás.** Para eso sirve el puente.',
    'Follow the arrow: **Rb4.**': 'Sigue la flecha: **Rb4.**',
    'Rg1. **No check left to give.** Whatever Black tries here changes nothing.':
      'Rg1. **No queda ningún jaque que dar.** Hagan lo que hagan aquí las negras, no cambia nada.',
    'Follow the arrow: **b8=Q.**': 'Sigue la flecha: **b8=Q.**',
    '**Rd1+.** The rook takes the d-file. **That whole file is a wall** the king cannot stand on.':
      '**Rd1+.** La torre toma la columna d. **Toda esa columna es un muro** en el que el rey no puede ponerse.',
    '**Rd4.** The key regroup. **The rook heads for the 4th rank**, where the bridge gets built later.':
      '**Rd4.** La reagrupación clave. **La torre va a la 4.ª fila**, donde luego se construye el puente.',
    "**Kc7.** The king steps out beside the pawn, **onto a file Black's rook can reach.**":
      '**Kc7.** El rey sale al lado del peón, **a una columna a la que llega la torre negra.**',
    '**Kb6.** Out of check, still close to the pawn.':
      '**Kb6.** Fuera del jaque, todavía cerca del peón.',
    '**Kc6.** Still working toward the pawn.':
      '**Kc6.** Sigue acercándose al peón.',
    '**Kb5.** One more step.': '**Kb5.** Un paso más.',
    '**Rb4.** The bridge. **Your rook stands between his rook and your king**, so the checks are over.':
      '**Rb4.** El puente. **Tu torre se interpone entre su torre y tu rey**, así que se acabaron los jaques.',
    '**b8=Q.** The pawn promotes and White is winning. **Rook to the 4th rank, king steps out, every check runs into the bridge.**':
      '**b8=Q.** El peón corona y las blancas están ganando. **Torre a la 4.ª fila, el rey sale, todos los jaques chocan con el puente.**',
    "We're learning this exact technique first. **Follow it through once**, then you try it yourself.":
      'Primero vamos a aprender exactamente esta técnica. **Síguela una vez entera**, y luego lo intentas tú.',
    'Now you try it': 'Ahora inténtalo tú',
    '**Same position. You play the whole line.** Stuck? Hit **Hint**.':
      '**La misma posición. Juegas tú toda la línea.** ¿Te atascas? Pulsa **Pista**.',
    'Your turn': 'Tu turno',
    'Same position, the whole line, **on your own.** Black answers the same way. **Stuck? Hit Hint.**':
      'La misma posición, toda la línea, **por tu cuenta.** Las negras responden igual. **¿Te atascas? Pulsa Pista.**',
    "Let's go": 'Vamos',
    '**Check from the d-file.** Cut the king off.':
      '**Jaque por la columna d.** Corta al rey.',
    NEXT: 'DESPUÉS',
    '**Rook to the 4th rank.** The bridge gets built there later.':
      '**Torre a la 4.ª fila.** Ahí se construye luego el puente.',
    '**The king steps out beside the pawn.**':
      '**El rey sale al lado del peón.**',
    '**Out of check, staying close to the pawn.**':
      '**Fuera del jaque, sin alejarte del peón.**',
    '**Out of check again.**': '**Fuera del jaque otra vez.**',
    '**One more step, toward your rook.**': '**Un paso más, hacia tu torre.**',
    '**Build the bridge.** Block the check with the rook.':
      '**Construye el puente.** Tapa el jaque con la torre.',
    '**Promote.**': '**Corona.**',
    '**Rb4.** The bridge. **No more checks.**':
      '**Rb4.** El puente. **Se acabaron los jaques.**',
    '**b8=Q.** The whole Lucena, on your own. **Rook to the 4th rank, king steps out, the bridge stops the checks.**':
      '**b8=Q.** La Lucena entera, por tu cuenta. **Torre a la 4.ª fila, el rey sale, el puente para los jaques.**',
    'Not this line. **Think back to the moves you just played.**':
      'Esa no es la línea. **Recuerda las jugadas que acabas de hacer.**',
  },
  'l3-d4-good-bad-bishop': {
    'Good Bishop vs. Bad Bishop': 'Alfil bueno vs. alfil malo',
    'Lesson complete.': 'Lección completada.',
    'A bishop is only as good as the diagonal its own pawns leave open. **Count the squares, not just the piece.**':
      'Un alfil vale lo que vale la diagonal que le dejan abierta sus propios peones. **Cuenta las casillas, no solo la pieza.**',
    'Good vs. Bad Bishop': 'Alfil bueno vs. alfil malo',
    'Good bishop, bad bishop': 'Alfil bueno, alfil malo',
    "A bishop's value isn't fixed. **It depends on whether its own pawns block its diagonals or leave them open.**":
      'El valor de un alfil no es fijo. **Depende de si sus propios peones le bloquean las diagonales o se las dejan abiertas.**',
    Start: 'Empezar',
    "Same color bishops, different jobs. **White's bishop on c1 is stuck behind its own pawns: one square, d2.** Black's on d6 sits outside its pawns, **9 squares, including h2 next to White's king.** It's never about the bishop. **It's about whether its own pawns let it work.**":
      'Alfiles del mismo color, trabajos distintos. **El alfil blanco de c1 está atascado detrás de sus propios peones: una casilla, d2.** El negro de d6 está fuera de sus peones, **9 casillas, incluida h2, al lado del rey blanco.** Nunca se trata del alfil. **Se trata de si sus propios peones le dejan trabajar.**',
    GOOD: 'BUENO',
    BAD: 'MALO',
    BLOCKS: 'BLOQUEA',
    'Which bishop is better?': '¿Qué alfil es mejor?',
    "Two bishops, two diagonals. **Which one's actually earning its keep:** White's on d3, or Black's still at home on c8?":
      'Dos alfiles, dos diagonales. **¿Cuál se está ganando el sueldo de verdad:** el blanco de d3 o el negro, todavía en casa en c8?',
    "White's bishop": 'El alfil blanco',
    "Black's bishop": 'El alfil negro',
    "Right. **White's bishop reaches 10 squares, all the way to h7 next to Black's king.** Black's is boxed in on c8 by its own pawns on b7 and e6: **one square.**":
      'Correcto. **El alfil blanco llega a 10 casillas, hasta h7, al lado del rey negro.** El negro está encerrado en c8 por sus propios peones de b7 y e6: **una casilla.**',
    "Not this one. **Count how far each diagonal really goes.** White's bishop reaches 10 squares, up to h7 next to Black's king. Black's reaches one, d7, boxed in by its own pawns on b7 and e6.":
      'Este no. **Cuenta hasta dónde llega de verdad cada diagonal.** El alfil blanco llega a 10 casillas, hasta h7, al lado del rey negro. El negro llega a una, d7, encerrado por sus propios peones de b7 y e6.',
    "Same question, different position. These bishops run on different colors, so **judge each one by its own pawns.** Which one is working: White's on d2, or Black's on f5?":
      'La misma pregunta, otra posición. Estos alfiles van por colores distintos, así que **juzga cada uno por sus propios peones.** ¿Cuál está trabajando: el blanco de d2 o el negro de f5?',
    "Right. **Black's bishop sits outside its pawns and reaches 7 squares**, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: **two squares, both useless.**":
      'Correcto. **El alfil negro está fuera de sus peones y llega a 7 casillas**, por la gran diagonal hasta b1. El blanco está apretado por su propio rey en e3 y el peón de c3: **dos casillas, las dos inútiles.**',
    "Not this time. **Count the squares, don't assume.** Black's bishop reaches 7, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: two squares.":
      'Esta vez no. **Cuenta las casillas, no lo des por hecho.** El alfil negro llega a 7, por la gran diagonal hasta b1. El blanco está apretado por su propio rey en e3 y el peón de c3: dos casillas.',
    'Fix the bad bishop': 'Arregla el alfil malo',
    '**Black to move.** The bishop on c8 is doing nothing. **Find the 3-move plan that makes it a good bishop.**':
      '**Juegan negras.** El alfil de c8 no hace nada. **Encuentra el plan de 3 jugadas que lo convierte en un alfil bueno.**',
    'Now fix it': 'Ahora arréglalo',
    "You can spot a bad bishop. **Now's the time to fix one and find the plan.** Two positions, both count.":
      'Ya sabes reconocer un alfil malo. **Ahora toca arreglar uno y encontrar el plan.** Dos posiciones, las dos cuentan.',
    "Let's go": 'Vamos',
    'First stop: **d7.**': 'Primera parada: **d7.**',
    'NEXT STOP': 'SIGUIENTE PARADA',
    'Not part of the plan. **First stop: d7.**':
      'Eso no forma parte del plan. **Primera parada: d7.**',
    '**Bd7.**': '**Bd7.**',
    'Next stop: **e8.**': 'Siguiente parada: **e8.**',
    'Not part of the plan. **Next stop: e8.**':
      'Eso no forma parte del plan. **Siguiente parada: e8.**',
    '**Be8.**': '**Be8.**',
    'Last stop: **g6.**': 'Última parada: **g6.**',
    'Not part of the plan. **Last stop: g6.**':
      'Eso no forma parte del plan. **Última parada: g6.**',
    '**Bg6.**': '**Bg6.**',
    '**Bd7.** Step one. Off c8, out from behind the pawns.':
      '**Bd7.** Primer paso. Fuera de c8, fuera de detrás de los peones.',
    '**Be8.** Step two. Looks strange. **It clears the way to swing out to the kingside.**':
      '**Be8.** Segundo paso. Parece raro. **Despeja el camino para salir hacia el flanco de rey.**',
    '**Bg6.** From here the bishop finally has a real diagonal, all the way to b1. **Same piece, different job.**':
      '**Bg6.** Desde aquí el alfil por fin tiene una diagonal de verdad, hasta b1. **La misma pieza, otro trabajo.**',
    'Not part of the plan. **The bishop needs three moves to reach a good diagonal.**':
      'Eso no forma parte del plan. **El alfil necesita tres jugadas para llegar a una buena diagonal.**',
    'Make it dangerous': 'Hazlo peligroso',
    '**White to move.** Your bishop on b3 only bites into its own pawn chain. **Find the move that makes it dangerous.**':
      '**Juegan blancas.** Tu alfil de b3 solo muerde su propia cadena de peones. **Encuentra la jugada que lo vuelve peligroso.**',
    'The diagonal to **h7** opens the moment your queen leaves d3.':
      'La diagonal hacia **h7** se abre en cuanto tu dama sale de d3.',
    TARGET: 'OBJETIVO',
    "That doesn't change what the bishop's doing. **It needs the diagonal your queen is standing on.**":
      'Eso no cambia lo que hace el alfil. **Necesita la diagonal en la que está tu dama.**',
    '**Bc2.**': '**Bc2.**',
    'Qh7#?': '¿Qh7#?',
    '**Bc2.** Quiet, and dangerous. **The threat is Qh7#**: the queen leaves d3, the diagonal opens, and the king cannot take on h7. Black has to answer with f5 or f6.':
      '**Bc2.** Tranquila y peligrosa. **La amenaza es Qh7#**: la dama sale de d3, la diagonal se abre y el rey no puede capturar en h7. Las negras tienen que responder con f5 o f6.',
  },
  'l3-d5-sicilian-dragon': {
    'Sicilian Defense: Dragon': 'Defensa Siciliana: Dragón',
    'Lesson complete.': 'Lección completada.',
    "The Sicilian is Black's most popular answer to 1.e4, and the Dragon is one of its sharpest forms. **Opposite-side castling means both kings are racing, not hiding.**":
      'La Siciliana es la respuesta más popular de las negras a 1.e4, y el Dragón es una de sus formas más afiladas. **Con enroques opuestos, los dos reyes están en una carrera, no escondidos.**',
    'Sicilian Dragon': 'Siciliana Dragón',
    'Sicilian Defense': 'Defensa Siciliana',
    'The Sicilian is the most popular answer to 1.e4, at every level up to the very top. Today you play one real, standard line: **the Dragon.** Watch for two things: **the kings castle on opposite sides**, and that turns the game into a race.':
      'La Siciliana es la respuesta más popular a 1.e4, en todos los niveles, hasta la élite. Hoy juegas una línea real y estándar: **el Dragón.** Fíjate en dos cosas: **los reyes enrocan en lados opuestos**, y eso convierte la partida en una carrera.',
    Start: 'Empezar',
    'Learn it: the Dragon': 'Apréndela: el Dragón',
    "You're Black. **White opens 1.e4**, the most popular first move in chess, grabbing the center with the king's pawn. Play each move on the board or tap it here.":
      'Juegas con negras. **Las blancas abren con 1.e4**, la primera jugada más popular del ajedrez, y toman el centro con el peón de rey. Juega cada jugada en el tablero o tócala aquí.',
    TARGET: 'OBJETIVO',
    DRAGON: 'DRAGÓN',
    PRESSURE: 'PRESIÓN',
    KING: 'REY',
    '**c5. This is the Sicilian Defense**, the most popular reply to 1.e4. Instead of mirroring White in the center, **Black strikes from the side.**':
      '**c5. Esta es la Defensa Siciliana**, la respuesta más popular a 1.e4. En vez de imitar a las blancas en el centro, **las negras golpean desde el lado.**',
    '**d6.** A quiet support move. It holds e5 and opens a path for the dark-squared bishop later.':
      '**d6.** Una jugada tranquila de apoyo. Sujeta e5 y abre camino para el alfil de casillas oscuras más adelante.',
    "**cxd4.** The point of c5: **trade a wing pawn for one of White's central pawns.**":
      '**cxd4.** El sentido de c5: **cambiar un peón de flanco por uno de los peones centrales blancos.**',
    '**Nf6.** Development, and **it hits e4 right away.** White has to deal with that.':
      '**Nf6.** Desarrollo, y **ataca e4 de inmediato.** Las blancas tienen que ocuparse de eso.',
    "**g6. This is the move that names the line.** The bishop goes to g7 next. The pawns on f7, g6, h7 are said to look like a **dragon's back.**":
      '**g6. Esta es la jugada que da nombre a la línea.** El alfil va a g7 a continuación. Se dice que los peones de f7, g6 y h7 parecen el **lomo de un dragón.**',
    "**Bg7.** The fianchetto is done. **This bishop aims down the long diagonal**, one of Black's main weapons in the Dragon.":
      '**Bg7.** El fianchetto está hecho. **Este alfil apunta por la gran diagonal**, una de las armas principales de las negras en el Dragón.',
    '**O-O.** Black castles kingside. The king looks safe, for now.':
      '**O-O.** Las negras enrocan corto. El rey parece seguro, de momento.',
    "**Nc6.** Development, and **a second attacker on White's knight on d4.**":
      '**Nc6.** Desarrollo, y **un segundo atacante sobre el caballo blanco de d4.**',
    '**Bd7.** The last minor piece out, keeping options open.':
      '**Bd7.** Sale la última pieza menor, manteniendo las opciones abiertas.',
    "**Rc8.** Black's side of the race: **the rook takes the c-file, pointed at White's king.** Both sides now attack where the other castled. That's the Dragon.":
      '**Rc8.** El lado negro de la carrera: **la torre toma la columna c, apuntando al rey blanco.** Ahora los dos bandos atacan donde enrocó el otro. Eso es el Dragón.',
    'Follow the arrow: **c5.**': 'Sigue la flecha: **c5.**',
    'Nf3. White develops toward the center, **eyeing d4 and e5.**':
      'Nf3. Las blancas desarrollan hacia el centro, **con la vista en d4 y e5.**',
    'Follow the arrow: **d6.**': 'Sigue la flecha: **d6.**',
    'd4. White offers a trade **right in the center.**':
      'd4. Las blancas ofrecen un cambio **justo en el centro.**',
    TRADE: 'CAMBIO',
    'Follow the arrow: **cxd4.**': 'Sigue la flecha: **cxd4.**',
    'Nxd4. The knight lands in the center. **This is the Open Sicilian**, the sharpest version of this opening.':
      'Nxd4. El caballo llega al centro. **Esta es la Siciliana Abierta**, la versión más afilada de esta apertura.',
    'Follow the arrow: **Nf6.**': 'Sigue la flecha: **Nf6.**',
    'Nc3. **Defends e4**, standard in this whole family of Sicilians.':
      'Nc3. **Defiende e4**, algo habitual en toda esta familia de Sicilianas.',
    DEFENDED: 'DEFENDIDO',
    'Follow the arrow: **g6.**': 'Sigue la flecha: **g6.**',
    'Be3. Supports the knight on d4 and **clears d2 for the queen.**':
      'Be3. Apoya al caballo de d4 y **deja libre d2 para la dama.**',
    'Follow the arrow: **Bg7.**': 'Sigue la flecha: **Bg7.**',
    "f3. Quiet-looking. **It's the first sign of White's plan:** a pawn storm on the kingside, right where Black's king is going.":
      'f3. Parece tranquila. **Es la primera señal del plan blanco:** una avalancha de peones en el flanco de rey, justo donde va a estar el rey negro.',
    'Follow the arrow: **castle kingside.**':
      'Sigue la flecha: **enroque corto.**',
    "Qd2. **This is the real signal.** The queen steps aside so White's king can go queenside next.":
      'Qd2. **Esta es la señal de verdad.** La dama se aparta para que el rey blanco pueda ir al flanco de dama a continuación.',
    'KING NEXT': 'AHORA EL REY',
    'Follow the arrow: **Nc6.**': 'Sigue la flecha: **Nc6.**',
    "O-O-O. **There it is: opposite-side castling.** White's king goes queenside, Black's is kingside. **Both sides can throw pawns at the other king** without weakening their own. That's why the Sicilian turns into a race.":
      'O-O-O. **Ahí está: enroques opuestos.** El rey blanco va al flanco de dama y el negro está en el flanco de rey. **Los dos bandos pueden lanzar peones contra el otro rey** sin debilitar el suyo. Por eso la Siciliana se convierte en una carrera.',
    'Follow the arrow: **Bd7.**': 'Sigue la flecha: **Bd7.**',
    "Kb1. A safety move: **White's king steps off the c-file** before the real fight starts.":
      'Kb1. Una jugada de seguridad: **el rey blanco sale de la columna c** antes de que empiece la lucha de verdad.',
    SAFE: 'SEGURO',
    'Follow the arrow: **Rc8.**': 'Sigue la flecha: **Rc8.**',
    "**That's the Dragon.** Popular, sharp, opposite-side castling. **Now play it yourself.**":
      '**Eso es el Dragón.** Popular, afilado, con enroques opuestos. **Ahora juégalo tú.**',
    "We're learning this exact line first. **Follow it through once**, then branch out later.":
      'Primero vamos a aprender exactamente esta línea. **Síguela una vez entera**, y más adelante explora otras.',
    'Now you try it': 'Ahora inténtalo tú',
    "Same line, the Dragon. **This time you find Black's moves.**":
      'La misma línea, el Dragón. **Esta vez encuentras tú las jugadas negras.**',
    'Your turn': 'Tu turno',
    "Same line, no explanations. **You find Black's moves.** Hints are there if you get stuck.":
      'La misma línea, sin explicaciones. **Encuentras tú las jugadas negras.** Tienes pistas si te atascas.',
    "Let's go": 'Vamos',
    '**The move that makes it a Sicilian.**':
      '**La jugada que la convierte en una Siciliana.**',
    SICILIAN: 'SICILIANA',
    '**Support a central square, free a bishop later.**':
      '**Apoya una casilla central y libera un alfil más adelante.**',
    '**These two pawns can trade.**': '**Estos dos peones se pueden cambiar.**',
    "**Develop a piece that hits White's last central pawn.**":
      '**Desarrolla una pieza que ataque el último peón central blanco.**',
    '**The move that names the whole variation.**':
      '**La jugada que da nombre a toda la variante.**',
    '**Finish the fianchetto.**': '**Completa el fianchetto.**',
    '**Get the king safe, kingside.**':
      '**Pon el rey a salvo, en el flanco de rey.**',
    "**A second piece on White's knight.**":
      '**Una segunda pieza sobre el caballo blanco.**',
    KNIGHT: 'CABALLO',
    '**Last minor piece out.**': '**Sale la última pieza menor.**',
    "**Point a rook down the c-file, at White's king.**":
      '**Apunta una torre por la columna c, hacia el rey blanco.**',
    '**The whole Dragon, from memory.** Opposite-side castling, and both sides already aiming at the other king.':
      '**El Dragón entero, de memoria.** Enroques opuestos, y los dos bandos apuntando ya al otro rey.',
    'Not this line. **Think back to the moves you just played.**':
      'Esa no es la línea. **Recuerda las jugadas que acabas de hacer.**',
  },
  'l3-d6-trapped-piece': {
    'Trapped Piece': 'Pieza atrapada',
    'Lesson complete.': 'Lección completada.',
    "A piece doesn't need to be attacked to be lost. **Check if it has anywhere left to run.**":
      'Una pieza no tiene que estar atacada para perderse. **Comprueba si le queda algún sitio adonde huir.**',
    'Trapped piece': 'Pieza atrapada',
    "A piece can be lost before it's even attacked. **If it has nowhere safe left to go, it's already trapped.**":
      'Una pieza se puede perder antes incluso de que la ataquen. **Si no le queda ninguna casilla segura, ya está atrapada.**',
    Start: 'Empezar',
    'Worked example': 'Ejemplo comentado',
    "Watch this one first. **Black's knight on a5 has four squares, and you cover all of them**: b3 and c4 with pawns, b7 and c6 with your bishop. It's trapped. **Now aim a rook at it.** Follow the arrow.":
      'Mira este primero. **El caballo negro de a5 tiene cuatro casillas, y tú las cubres todas**: b3 y c4 con peones, b7 y c6 con tu alfil. Está atrapado. **Ahora apúntale con una torre.** Sigue la flecha.',
    TRAPPED: 'ATRAPADO',
    COVERED: 'CUBIERTA',
    'Follow the arrow: **Ra1.**': 'Sigue la flecha: **Ra1.**',
    'Not that. **Follow the arrow: Ra1.**': 'Eso no. **Sigue la flecha: Ra1.**',
    '**Ra1.**': '**Ra1.**',
    'Rb8. **The knight still has nowhere to go.**':
      'Rb8. **El caballo sigue sin tener adónde ir.**',
    '**Take the knight.**': '**Captura el caballo.**',
    PRIZE: 'PREMIO',
    'Not that. **Take the knight.**': 'Eso no. **Captura el caballo.**',
    '**Rxa5.**': '**Rxa5.**',
    'PRIZE!': '¡PREMIO!',
    '**Ra1.** The rook sees straight down to a5. **Whatever Black plays, the knight falls.**':
      '**Ra1.** La torre ve directamente hasta a5. **Jueguen lo que jueguen las negras, el caballo cae.**',
    "**Rxa5.** The knight wasn't attacked at first. **It just had nowhere to run.** Your turn from here.":
      '**Rxa5.** Al principio el caballo no estaba atacado. **Simplemente no tenía adónde huir.** A partir de aquí, te toca a ti.',
    'Trap it': 'Atrápala',
    "**White to move.** Black's queen on c7 is about to get trapped.":
      '**Juegan blancas.** La dama negra de c7 está a punto de quedar atrapada.',
    '**Attack the queen along the 7th rank.**':
      '**Ataca la dama por la 7.ª fila.**',
    QUEEN: 'DAMA',
    "The queen's still safe. **You haven't attacked it yet.**":
      'La dama sigue a salvo. **Todavía no la has atacado.**',
    '**Ra7.**': '**Ra7.**',
    'Qxa7. She had to.': 'Qxa7. No tenía otra.',
    '**Take the queen back.**': '**Recaptura la dama.**',
    'Not that. **Take it.**': 'Eso no. **Captura.**',
    '**Ra7.** The queen has no good square. **Taking the rook is her best try.**':
      '**Ra7.** La dama no tiene ninguna buena casilla. **Capturar la torre es su mejor intento.**',
    '**Qxa7.** Rook for a queen. **She had nowhere else to go.**':
      '**Qxa7.** Torre por dama. **No tenía adónde ir.**',
    "**White to move.** Black's rook on h4 is boxed in by its own pawns, and yours. **Bring the king.**":
      '**Juegan blancas.** La torre negra de h4 está encerrada por sus propios peones y por los tuyos. **Trae al rey.**',
    '**The rook has no safe square.** Your king closes the box.':
      '**La torre no tiene casilla segura.** Tu rey cierra la caja.',
    'The rook can still hold on. **It needs your king to close in.**':
      'La torre todavía puede aguantar. **Necesita que tu rey se acerque.**',
    '**Kg3.**': '**Kg3.**',
    'Kg6. Nothing saves it.': 'Kg6. Nada la salva.',
    '**Take the rook.**': '**Captura la torre.**',
    '**Kg3.** Now the rook has no safe square. **It is lost, whatever Black tries.**':
      '**Kg3.** Ahora la torre no tiene casilla segura. **Está perdida, intenten lo que intenten las negras.**',
    '**Kxh4.** Your king did the trapping and the taking.':
      '**Kxh4.** Tu rey la ha atrapado y la ha capturado.',
    "**White to move.** Black's own pieces box in their queen. **Find the move that finishes it.**":
      '**Juegan blancas.** Las propias piezas negras encierran a su dama. **Encuentra la jugada que la remata.**',
    '**Attack the queen on her one open diagonal.**':
      '**Ataca la dama en su única diagonal abierta.**',
    "The queen's still breathing. **Attack it on its one open diagonal.**":
      'La dama todavía respira. **Atácala en su única diagonal abierta.**',
    '**Bc7.**': '**Bc7.**',
    'Qxc7. Forced.': 'Qxc7. Forzado.',
    '**Take the queen.**': '**Captura la dama.**',
    '**Bc7.** Her own pieces block every other square. **Qxc7 is her only move.**':
      '**Bc7.** Sus propias piezas bloquean todas las demás casillas. **Qxc7 es su única jugada.**',
    '**Qxc7.** Bishop for a queen. **Her own pieces did the trapping.**':
      '**Qxc7.** Alfil por dama. **Sus propias piezas la atraparon.**',
    "**Black to move.** White's queen grabbed a pawn on h7 and **now it's stuck.**":
      '**Juegan negras.** La dama blanca se ha comido un peón en h7 y **ahora está atrapada.**',
    '**Attack the queen directly.**': '**Ataca la dama directamente.**',
    'The queen can still get away. **Attack it directly first.**':
      'La dama todavía puede escapar. **Atácala directamente primero.**',
    '**Rh8.**': '**Rh8.**',
    'Qxh8+. She had to.': 'Qxh8+. No tenía otra.',
    '**Rh8.** The queen has no square. **Taking the rook is her best try.**':
      '**Rh8.** La dama no tiene casilla. **Capturar la torre es su mejor intento.**',
    '**Bxh8.** Rook for a queen. **Greedy queens get trapped.**':
      '**Bxh8.** Torre por dama. **Las damas glotonas acaban atrapadas.**',
    "**White to move.** Black's queen looks safe on a5. **It isn't.** Find the pawn move that traps it.":
      '**Juegan blancas.** La dama negra parece segura en a5. **No lo está.** Encuentra la jugada de peón que la atrapa.',
    '**Attack the queen with a pawn.**': '**Ataca la dama con un peón.**',
    "The queen's not under pressure yet. **Attack it with the pawn.**":
      'La dama todavía no está bajo presión. **Atácala con el peón.**',
    '**b4.**': '**b4.**',
    'Qxb4. She had to.': 'Qxb4. No tenía otra.',
    '**Take the queen with your pawn.**': '**Captura la dama con tu peón.**',
    '**b4.** The queen has no good square. **Taking the pawn is her best try.**':
      '**b4.** La dama no tiene ninguna buena casilla. **Capturar el peón es su mejor intento.**',
    '**axb4.** A pawn for a queen. **She had nowhere good to go.**':
      '**axb4.** Un peón por una dama. **No tenía ninguna buena casilla adonde ir.**',
    "**Black to move.** White's queen sits deep on b7. **Attack it, and there's no good square left.**":
      '**Juegan negras.** La dama blanca está metida hasta el fondo en b7. **Atácala, y no le queda ninguna buena casilla.**',
    '**Attack the queen with the bishop.**': '**Ataca la dama con el alfil.**',
    "The queen's still comfortable. **Attack it with the bishop.**":
      'La dama sigue cómoda. **Atácala con el alfil.**',
    '**Bd5.**': '**Bd5.**',
    'The rook to d1 hits your queen back. **Take first.**':
      'La torre a d1 ataca a tu vez tu dama. **Captura primero.**',
    '**Bd5.** Every square the queen tries still loses material.':
      '**Bd5.** Cualquier casilla que pruebe la dama pierde material igualmente.',
    '**Bxb7.** The queen went too deep. **No way back.**':
      '**Bxb7.** La dama se metió demasiado. **No hay vuelta atrás.**',
  },
  'l3-d7-game-vs-ben': {
    'Game vs Ben': 'Partida contra Ben',
    'Game over vs. Ben ({rating})': 'Fin de la partida contra Ben ({rating})',
    'Ben ({rating})': 'Ben ({rating})',
    'Rated 1150–1350': 'Elo 1150–1350',
    'Meet Ben': 'Conoce a Ben',
    "**Your first game at the 1200-1600 level.** Ben knows his openings and checks every line. Today's rating: **{rating}**. Full game, no hints.":
      '**Tu primera partida en el nivel 1200-1600.** Ben se sabe sus aperturas y comprueba cada línea. Elo de hoy: **{rating}**. Partida completa, sin pistas.',
    Ready: '¡A jugar!',
    Theorist: 'Teórico',
    "Make your first move **whenever you're ready**.":
      'Haz tu primera jugada **cuando quieras**.',
    'First game at this level, done. **No puzzles, no hints, just you.**':
      'Primera partida en este nivel, hecha. **Sin problemas, sin pistas, solo tú.**',
    "First game at this level. Let's see where you're at.":
      'Primera partida en este nivel. A ver qué tal estás.',
    'I know this opening. Do you?': 'Me sé esta apertura. ¿Y tú?',
    "That's a book move. I've read the book.":
      'Esa es una jugada de libro. Yo me he leído el libro.',
    'Every tempo counts at this level.': 'En este nivel cuenta cada tiempo.',
    'Interesting. Not what the engine would play.':
      'Interesante. No es lo que jugaría el módulo.',
    "You're thinking longer. Good. Me too.":
      'Estás pensando más. Bien. Yo también.',
    "Loose pieces don't last long here.":
      'Aquí las piezas sueltas no duran mucho.',
    "Fine move. I'll find the reply.":
      'Buena jugada. Ya encontraré la respuesta.',
    'The theory runs out in the middlegame. Welcome.':
      'La teoría se acaba en el medio juego. Bienvenido.',
    'Still level. For now.': 'Todavía igualados. De momento.',
  },
  'l3-d8-what-rooks-love': {
    'What Rooks Love': 'Lo que les gusta a las torres',
    'Lesson complete.': 'Lección completada.',
    'A rook wants **an open file, a partner, the rank behind the enemy pawns, or a lift into the attack.** Give it one of those and it stops being a back-rank piece.':
      'Una torre quiere **una columna abierta, una compañera, la fila de detrás de los peones enemigos o una elevación para el ataque.** Dale una de esas cosas y deja de ser una pieza de la última fila.',
    'What rooks love': 'Lo que les gusta a las torres',
    'A rook is only as good as the line in front of it. **Open file, doubled up, deep in the enemy camp, or lifted into the attack.** That is what a rook is always looking for.':
      'Una torre vale lo que vale la línea que tiene delante. **Columna abierta, doblada, en lo más hondo del campo enemigo o elevada para el ataque.** Eso es lo que una torre busca siempre.',
    Start: 'Empezar',
    'The open file': 'La columna abierta',
    "**Rc1.** No pawns on the c-file for anyone. **This rook sees all the way down the board.** That's an open file: nothing in the way.":
      '**Rc1.** Ningún peón en la columna c, de ningún bando. **Esta torre ve todo el tablero.** Eso es una columna abierta: nada en medio.',
    'OPEN FILE': 'COLUMNA ABIERTA',
    'Doubling up': 'Doblar torres',
    '**Rfa8.** Two rooks, one file. **Whatever happens on the a-file, they back each other up.** A rook gets much stronger when its partner joins it.':
      '**Rfa8.** Dos torres, una columna. **Pase lo que pase en la columna a, se respaldan la una a la otra.** Una torre se vuelve mucho más fuerte cuando se le une su compañera.',
    DOUBLED: 'DOBLADAS',
    'Behind the pawns': 'Detrás de los peones',
    "**Rd7.** This rank sits right behind Black's pawns. **The rook hits them from the side**, where they can't fight back. A rook loves getting there.":
      '**Rd7.** Esta fila está justo detrás de los peones negros. **La torre los ataca por el lado**, donde no pueden defenderse. A una torre le encanta llegar ahí.',
    DEEP: 'AL FONDO',
    'Doubled on that rank': 'Dobladas en esa fila',
    "**Rdd2.** Same idea as doubling on a file, on that dangerous rank instead. **Two rooks deep in White's camp, side by side.** That's about as dangerous as a rook pair gets.":
      '**Rdd2.** La misma idea que doblar en una columna, pero en esa fila tan peligrosa. **Dos torres en lo más hondo del campo blanco, una al lado de la otra.** Una pareja de torres no puede ser mucho más peligrosa.',
    'The lift': 'La elevación',
    "**Ra4.** First the rook climbs off the back rank. **It isn't attacking yet**, it just gets to a rank where it can swing sideways.":
      '**Ra4.** Primero la torre sube desde la última fila. **Todavía no ataca**, solo llega a una fila desde la que puede desplazarse de lado.',
    LIFT: 'ELEVACIÓN',
    'The swing': 'El giro',
    "**Rxh4+.** That's the point of the lift. **One move up, one move sideways**, and the rook from a1 gives check next to the king.":
      '**Rxh4+.** Ese es el sentido de la elevación. **Una jugada hacia arriba, otra hacia el lado**, y la torre de a1 da jaque al lado del rey.',
    SWING: 'GIRO',
    CHECK: 'JAQUE',
    'Find the rook move': 'Encuentra la jugada de torre',
    "**Black to move.** Double your rooks on White's 2nd rank.":
      '**Juegan negras.** Dobla tus torres en la 2.ª fila blanca.',
    'Your rook is already on **c2**. Put the other one next to it.':
      'Tu torre ya está en **c2**. Pon la otra a su lado.',
    ROOK: 'TORRE',
    "That doesn't put your rooks together. **Where's the other rook already sitting?**":
      'Eso no junta tus torres. **¿Dónde está ya la otra torre?**',
    "**Rdd2.** Both rooks, same rank, right in White's camp.":
      '**Rdd2.** Las dos torres, en la misma fila, justo en el campo blanco.',
    'Now you find it': 'Ahora encuéntrala tú',
    'Same five ideas, one move earlier, in a new order. **Find the rook move.** Hints are there if you need them.':
      'Las mismas cinco ideas, una jugada antes y en otro orden. **Encuentra la jugada de torre.** Tienes pistas si las necesitas.',
    "Let's go": 'Vamos',
    '**White to move.** Put your rook on the file that is completely open.':
      '**Juegan blancas.** Pon tu torre en la columna que está totalmente abierta.',
    '**The c-file** has no pawns on it.':
      '**La columna c** no tiene ningún peón.',
    "That rook's still on the side. **Which file has no pawns on it at all?**":
      'Esa torre sigue a un lado. **¿Qué columna no tiene ningún peón?**',
    '**Rc1.** Straight onto the one file nothing blocks.':
      '**Rc1.** Directa a la única columna que nada bloquea.',
    '**White to move.** Lift the rook off the back rank. **It is about to swing into the attack.**':
      '**Juegan blancas.** Saca la torre de la última fila. **Está a punto de girar hacia el ataque.**',
    '**Climb up the a-file first.**': '**Primero sube por la columna a.**',
    "That rook's still stuck on the back rank. **Climb it up the file first.**":
      'Esa torre sigue atascada en la última fila. **Súbela primero por la columna.**',
    'Kh7. **Now swing.**': 'Kh7. **Ahora gira.**',
    '**The 4th rank is open all the way to h4.**':
      '**La 4.ª fila está abierta hasta h4.**',
    KING: 'REY',
    "The rook's in position. **Swing it all the way across the open rank.**":
      'La torre está en posición. **Llévala hasta el final de la fila abierta.**',
    '**Ra4.** Up off the back rank. Now it can go sideways.':
      '**Ra4.** Fuera de la última fila. Ahora puede ir de lado.',
    '**Rxh4+.** One lift, one swing, check next to the king.':
      '**Rxh4+.** Una elevación, un giro, jaque al lado del rey.',
    '**Black to move.** Bring the other rook to join the one on the a-file.':
      '**Juegan negras.** Trae la otra torre para que se una a la de la columna a.',
    'Your rook on **a6** owns the a-file. Join it.':
      'Tu torre de **a6** domina la columna a. Únete a ella.',
    "That doesn't connect your rooks. **Where's your other rook headed?**":
      'Eso no conecta tus torres. **¿Adónde va tu otra torre?**',
    '**Rfa8.** Both rooks, one file, backing each other up.':
      '**Rfa8.** Las dos torres, una columna, respaldándose la una a la otra.',
    "**White to move.** Get a rook onto the rank right behind Black's pawns.":
      '**Juegan blancas.** Pon una torre en la fila que está justo detrás de los peones negros.',
    "**The 7th rank**, right behind Black's pawns.":
      '**La 7.ª fila**, justo detrás de los peones negros.',
    "That rook's still on the back rank. **One rank deeper, and it's in Black's camp.**":
      'Esa torre sigue en la última fila. **Una fila más adentro y estará en el campo negro.**',
    '**Rd7.** Right behind the pawns, attacking from the side.':
      '**Rd7.** Justo detrás de los peones, atacando por el lado.',
  },
  'l3-d9-philidor': {
    'The Philidor Position': 'La posición de Philidor',
    'Lesson complete.': 'Lección completada.',
    'Rook vs. rook and pawn: **rook on the rank between king and pawn**, hold it as long as you can, **then check from behind.** A draw you can hold with your eyes closed.':
      'Torre contra torre y peón: **torre en la fila entre el rey y el peón**, mantenla todo lo que puedas, **y luego da jaques por detrás.** Unas tablas que puedes aguantar con los ojos cerrados.',
    'Philidor Draw': 'Tablas de Philidor',
    'The Philidor drawing position': 'La posición de tablas de Philidor',
    'Rook and pawn vs. rook is one of the most common endgames there is. **Down the pawn, you can still hold the draw.** It starts with one move: **your rook on the rank between their king and their pawn.** Watch what that one move does.':
      'Torre y peón contra torre es uno de los finales más frecuentes que existen. **Con un peón de menos, todavía puedes hacer tablas.** Todo empieza con una jugada: **tu torre en la fila entre su rey y su peón.** Mira lo que hace esa única jugada.',
    Start: 'Empezar',
    'Key moment 1 of 3': 'Momento clave 1 de 3',
    "**Ra3! This is the core of the whole defense.** Your rook takes the 3rd rank, and **Black's king must never step onto it.** (Defending with Black, it's the 6th rank.) Hold that rank and the king can never get in front of its pawn.":
      '**¡Ra3! Este es el núcleo de toda la defensa.** Tu torre toma la 3.ª fila, y **el rey negro nunca debe pisarla.** (Si defiendes con negras, es la 6.ª fila.) Mantén esa fila y el rey nunca podrá ponerse delante de su peón.',
    KEY: 'CLAVE',
    'NO ENTRY': 'PROHIBIDO EL PASO',
    'Black tries something': 'Las negras prueban algo',
    "**Rh2.** Black's rook moves around. **It doesn't touch the real problem:** the king still can't set foot on the 3rd rank.":
      '**Rh2.** La torre negra se mueve. **No toca el problema real:** el rey sigue sin poder pisar la 3.ª fila.',
    'White waits': 'Las blancas esperan',
    '**Kd1.** Nothing urgent to do. **While the rook holds the 3rd rank, White just waits.** Black has no way to make progress.':
      '**Kd1.** No hay nada urgente que hacer. **Mientras la torre mantenga la 3.ª fila, las blancas solo esperan.** Las negras no tienen forma de progresar.',
    'The king creeps closer': 'El rey se acerca',
    '**Kf4.** The king creeps closer. **f3 and g3 are still on the guarded rank**, still off-limits.':
      '**Kf4.** El rey se acerca poco a poco. **f3 y g3 siguen en la fila vigilada**, siguen prohibidas.',
    'Still waiting': 'Todavía esperando',
    '**Ke1.** Still no need to commit. **The rook alone does all the defending.**':
      '**Ke1.** Todavía no hace falta comprometerse. **La torre sola hace toda la defensa.**',
    'The pawn steps onto the rank': 'El peón pisa la fila',
    '**e3.** This changes everything. **The pawn just stepped onto the rank your rook was guarding.** Something has to give.':
      '**e3.** Esto lo cambia todo. **El peón acaba de pisar la fila que vigilaba tu torre.** Algo tiene que ceder.',
    PAWN: 'PEÓN',
    'Key moment 2 of 3': 'Momento clave 2 de 3',
    "**Ra8! Remember this picture too.** The moment the pawn steps onto that rank, **don't stay and don't grab it. Swing the rook behind the pawn.** Pawn steps onto the rank, rook goes behind it.":
      '**¡Ra8! Recuerda también esta imagen.** En cuanto el peón pisa esa fila, **no te quedes y no lo captures. Lleva la torre detrás del peón.** El peón pisa la fila, la torre se va detrás de él.',
    TRIGGER: 'DISPARADOR',
    BEHIND: 'DETRÁS',
    'The king joins the pawn': 'El rey se une al peón',
    "**Kf3.** The rank is clear, so the king joins the pawn. **It doesn't matter. The checks are coming.**":
      '**Kf3.** La fila está libre, así que el rey se une al peón. **Da igual. Vienen los jaques.**',
    'The first check': 'El primer jaque',
    '**Rf8+.** Check from behind. **The king has to move**, and it never gets comfortable enough to push the pawn.':
      '**Rf8+.** Jaque por detrás. **El rey tiene que moverse**, y nunca está lo bastante cómodo para avanzar el peón.',
    CHECK: 'JAQUE',
    'Key moment 3 of 3': 'Momento clave 3 de 3',
    "**Re8+, Rf8+, Re8+. Remember this picture.** The rook follows the king and keeps checking. **The king never gets close enough to chase it, and can't leave its pawn to try.** That's a draw.":
      '**Re8+, Rf8+, Re8+. Recuerda esta imagen.** La torre sigue al rey y no deja de dar jaque. **El rey nunca se acerca lo suficiente para perseguirla, y no puede abandonar su peón para intentarlo.** Eso son tablas.',
    'TOO FAR': 'DEMASIADO LEJOS',
    ALONE: 'SOLO',
    'Now you hold the draw': 'Ahora aguanta tú las tablas',
    '**Same position, you play White.** Black answers the same way. Stuck? Hit **Hint**.':
      '**La misma posición, juegas con blancas.** Las negras responden igual. ¿Te atascas? Pulsa **Pista**.',
    'Three pictures': 'Tres imágenes',
    '**Remember these three, and this endgame is always a draw:**':
      '**Recuerda estas tres, y este final siempre es tablas:**',
    'Rook on the 3rd rank (the 6th if you defend with Black). **The enemy king must never step onto it.**':
      'Torre en la 3.ª fila (la 6.ª si defiendes con negras). **El rey enemigo nunca debe pisarla.**',
    'The moment the pawn steps onto that rank, rook goes behind it.':
      'En cuanto el peón pisa esa fila, la torre se va detrás de él.',
    'Then check forever. The king can never get close enough to stop it.':
      'Después, jaque para siempre. El rey nunca se acerca lo suficiente para pararla.',
    "Let's go": 'Vamos',
    "**Rxe3?? Kxe3** and your rook is gone. **Don't grab it. Swing behind the pawn.**":
      '**Rxe3?? Kxe3** y te quedas sin torre. **No lo captures. Ve detrás del peón.**',
    '**The rank between the king and the pawn.**':
      '**La fila entre el rey y el peón.**',
    "That doesn't block anything yet. **Which rank is between Black's king and pawn?**":
      'Eso todavía no bloquea nada. **¿Qué fila está entre el rey y el peón negros?**',
    "**Don't touch the rook.** Just move your king.":
      '**No toques la torre.** Solo mueve tu rey.',
    "Don't move the rook off the 3rd rank. **Move the king instead.**":
      'No saques la torre de la 3.ª fila. **Mueve el rey.**',
    '**Still nothing to do.** Another quiet king move.':
      '**Todavía nada que hacer.** Otra jugada tranquila de rey.',
    'The rook stays on the 3rd rank until the pawn forces it. **Move the king.**':
      'La torre se queda en la 3.ª fila hasta que el peón la obligue. **Mueve el rey.**',
    '**The pawn stepped onto your rank.** Get behind it.':
      '**El peón ha pisado tu fila.** Ponte detrás de él.',
    "Don't grab it, don't stay. **Get your rook behind the pawn.**":
      'No lo captures, no te quedes. **Lleva tu torre detrás del peón.**',
    '**Check from behind.**': '**Jaque por detrás.**',
    "You're lined up behind the pawn. **Check the king from the back rank.**":
      'Estás alineado detrás del peón. **Da jaque al rey desde la última fila.**',
    '**Follow the king. Check again.**': '**Sigue al rey. Jaque otra vez.**',
    '**Follow the king and check it again.**':
      '**Sigue al rey y vuelve a darle jaque.**',
    '**Keep checking.**': '**Sigue dando jaque.**',
    '**Keep checking from behind.**': '**Sigue dando jaque por detrás.**',
    '**One more check. This is the draw.**':
      '**Un jaque más. Esto son tablas.**',
    '**One more check from behind.**': '**Un jaque más por detrás.**',
    '**Ra3.** Key moment 1, the core: **the king must never step onto the 3rd rank.**':
      '**Ra3.** Momento clave 1, el núcleo: **el rey nunca debe pisar la 3.ª fila.**',
    '**Ra8.** Key moment 2. Pawn on the rank, rook behind it.':
      '**Ra8.** Momento clave 2. Peón en la fila, torre detrás de él.',
    "**Re8+. Draw held.** Key moment 3: the king can't escape the checks and can't leave its pawn. **Rank, behind, check forever.**":
      '**Re8+. Tablas aseguradas.** Momento clave 3: el rey no puede escapar de los jaques ni abandonar su peón. **Fila, por detrás, jaque para siempre.**',
    'Not this line. **Think back to the three pictures.**':
      'Esa no es la línea. **Recuerda las tres imágenes.**',
  },
  'l3-d10-overloading': {
    Overloading: 'Sobrecarga',
    'Lesson complete.': 'Lección completada.',
    'A piece defending two things at once can only save one. **Attack the first, and the second one is yours.**':
      'Una pieza que defiende dos cosas a la vez solo puede salvar una. **Ataca la primera, y la segunda es tuya.**',
    'A piece defending two things at once is one hit away from failing at both. **Take the first thing. The trade drags the defender away from the second, and that one is free.**':
      'Una pieza que defiende dos cosas a la vez está a un golpe de fallar en las dos. **Captura la primera. El cambio aleja al defensor de la segunda, y esa queda gratis.**',
    Start: 'Empezar',
    'Worked example': 'Ejemplo comentado',
    "Watch this one first. **Black's rook on d5 guards two things: the rook on d8 and the knight on h5.** Take on d8 with check. When it recaptures, h5 is left alone. Follow the arrow.":
      'Mira este primero. **La torre negra de d5 protege dos cosas: la torre de d8 y el caballo de h5.** Captura en d8 con jaque. Cuando recapture, h5 se queda solo. Sigue la flecha.',
    OVERLOADED: 'SOBRECARGADA',
    'JOB 1': 'TAREA 1',
    'JOB 2': 'TAREA 2',
    'Follow the arrow: **Rxd8+.**': 'Sigue la flecha: **Rxd8+.**',
    'Not that. **Follow the arrow: Rxd8+.**':
      'Eso no. **Sigue la flecha: Rxd8+.**',
    'Rxd8, his only move. **The rook just left h5 alone.**':
      'Rxd8, su única jugada. **La torre acaba de dejar h5 solo.**',
    '**Take the knight.**': '**Captura el caballo.**',
    PRIZE: 'PREMIO',
    'Not that. **Take the knight on h5.**':
      'Eso no. **Captura el caballo de h5.**',
    'PRIZE!': '¡PREMIO!',
    '**Rxd8+.** Check. **Black has exactly one reply.**':
      '**Rxd8+.** Jaque. **Las negras tienen exactamente una respuesta.**',
    "**Bxh5.** An even trade, then a free knight. **The rook couldn't be in two places at once.** Your turn from here.":
      '**Bxh5.** Un cambio igualado y luego un caballo gratis. **La torre no podía estar en dos sitios a la vez.** A partir de aquí, te toca a ti.',
    'Overload it': 'Sobrecárgalo',
    "**White to move.** Black's e6 pawn guards two pieces at once. **Trade the first one off.**":
      '**Juegan blancas.** El peón negro de e6 protege dos piezas a la vez. **Cambia la primera.**',
    '**The e6 pawn guards d5 and f5.** Take one of them.':
      '**El peón de e6 protege d5 y f5.** Captura una de ellas.',
    'Not yet. **Take one of the pieces that pawn guards.**':
      'Todavía no. **Captura una de las piezas que protege ese peón.**',
    'exd5. **The pawn left e6.**': 'exd5. **El peón ha dejado e6.**',
    '**Nothing guards f5 now.**': '**Ahora nada protege f5.**',
    'Not that. **Take the bishop on f5.**':
      'Eso no. **Captura el alfil de f5.**',
    '**Bxd5.** An even trade. If the pawn takes back, **it stops guarding f5.**':
      '**Bxd5.** Un cambio igualado. Si el peón recaptura, **deja de proteger f5.**',
    '**Nxf5.** One pawn, two jobs. **It could only keep one.**':
      '**Nxf5.** Un peón, dos tareas. **Solo podía cumplir una.**',
    "**White to move.** Black's queen on e8 guards two things: **the knight on e7 and the rook on a8.** Start unraveling it.":
      '**Juegan blancas.** La dama negra de e8 protege dos cosas: **el caballo de e7 y la torre de a8.** Empieza a deshacer el nudo.',
    '**The queen guards e7 and a8.** Take the knight first.':
      '**La dama protege e7 y a8.** Captura primero el caballo.',
    'Not yet. **Take the piece the queen guards on the e-file.**':
      'Todavía no. **Captura la pieza que protege la dama en la columna e.**',
    'Qxe7. **The queen left the 8th rank.**':
      'Qxe7. **La dama ha dejado la 8.ª fila.**',
    '**Nothing guards a8 now.** Take it, with check.':
      '**Ahora nada protege a8.** Captura, con jaque.',
    'Not that. **Take the rook on a8.**': 'Eso no. **Captura la torre de a8.**',
    'Qf8, the only block that is not mate. **Look what it walked into.**':
      'Qf8, la única interposición que no es mate. **Mira dónde se ha metido.**',
    '**Take the queen.**': '**Captura la dama.**',
    'Not that. **Take the queen on f8.**': 'Eso no. **Captura la dama de f8.**',
    "**Rxe7.** Looks like a rook for a knight. **It isn't.**":
      '**Rxe7.** Parece una torre por un caballo. **No lo es.**',
    '**Qxa8+.** The rook falls with check.':
      '**Qxa8+.** La torre cae con jaque.',
    '**Qxf8+.** Rook, then queen. **The queen could guard the knight or the rook, never both.**':
      '**Qxf8+.** Torre y luego dama. **La dama podía proteger el caballo o la torre, nunca las dos cosas.**',
    "**White to move.** Black's queen on a8 does two jobs: **guards the bishop on d5 and blocks your a-pawn.** Attack the bishop.":
      '**Juegan blancas.** La dama negra de a8 tiene dos tareas: **proteger el alfil de d5 y bloquear tu peón de a.** Ataca el alfil.',
    '**The queen guards d5 and blocks a8.** Take the bishop.':
      '**La dama protege d5 y bloquea a8.** Captura el alfil.',
    'Not yet. **Attack what the queen guards on the long diagonal.**':
      'Todavía no. **Ataca lo que protege la dama en la gran diagonal.**',
    'Qxd5. **The queen left a8.**': 'Qxd5. **La dama ha dejado a8.**',
    '**Promote.**': '**Corona.**',
    'Not that. **Push the pawn and promote.**':
      'Eso no. **Avanza el peón y corona.**',
    '**Nxd5.** If the queen takes back, **a8 is free.**':
      '**Nxd5.** Si la dama recaptura, **a8 queda libre.**',
    '**a8=Q.** A brand new queen. **One queen, two jobs, and she could only keep one.**':
      '**a8=Q.** Una dama recién estrenada. **Una dama, dos tareas, y solo podía cumplir una.**',
    'From a real game': 'De una partida real',
    "**White to move.** Black's queen on d8 has two jobs. **Find them, then hit the first one.**":
      '**Juegan blancas.** La dama negra de d8 tiene dos tareas. **Encuéntralas y luego golpea la primera.**',
    'From real games': 'De partidas reales',
    'Now two positions from real games. **Same idea: one defender, two jobs.** Both count.':
      'Ahora dos posiciones de partidas reales. **La misma idea: un defensor, dos tareas.** Las dos cuentan.',
    "Let's go": 'Vamos',
    '**The queen guards the bishop on e7 and the back rank.**':
      '**La dama protege el alfil de e7 y la última fila.**',
    'Not yet. **Take the piece the queen guards.**':
      'Todavía no. **Captura la pieza que protege la dama.**',
    'Qxe7. **The queen left the back rank.**':
      'Qxe7. **La dama ha dejado la última fila.**',
    '**The back rank has no guard now.**':
      '**Ahora la última fila no tiene protección.**',
    'Not that. **Check on the back rank.**':
      'Eso no. **Jaque en la última fila.**',
    'Qd8, the only block.': 'Qd8, la única interposición.',
    '**Take the queen. It is mate.**': '**Captura la dama. Es mate.**',
    'Not that. **Take on d8.**': 'Eso no. **Captura en d8.**',
    '**Rxe7!** If the queen takes back, **the back rank is empty.**':
      '**¡Rxe7!** Si la dama recaptura, **la última fila queda vacía.**',
    '**Qc8+.** Check on the rank the queen just left.':
      '**Qc8+.** Jaque en la fila que la dama acaba de dejar.',
    '**Qxd8#.** The queen guarded the bishop and the back rank. **She could only keep one.**':
      '**Qxd8#.** La dama protegía el alfil y la última fila. **Solo podía cumplir una tarea.**',
    '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**':
      '**Juegan blancas.** Un peón negro protege dos piezas. **Encuéntralo y luego captura la primera pieza.**',
    '**The c6 pawn guards the knight on b5 and the bishop on d5.**':
      '**El peón de c6 protege el caballo de b5 y el alfil de d5.**',
    'cxb5. **The pawn left c6.**': 'cxb5. **El peón ha dejado c6.**',
    '**Nothing guards d5 now.**': '**Ahora nada protege d5.**',
    'Not that. **Take the bishop on d5.**':
      'Eso no. **Captura el alfil de d5.**',
    '**Rxb5!** If the pawn takes back, **it stops guarding d5.**':
      '**¡Rxb5!** Si el peón recaptura, **deja de proteger d5.**',
    '**Qxd5+.** The bishop falls with check. **One pawn, two pieces to guard. It could only keep one.**':
      '**Qxd5+.** El alfil cae con jaque. **Un peón, dos piezas que proteger. Solo podía cumplir una.**',
  },
  'l3-d11-opposition-draw': {
    'King vs. Pawn: Opposition Draw': 'Rey contra peón: tablas por oposición',
    'Lesson complete.': 'Lección completada.',
    "A lone king holds king and pawn: **never let the enemy king get ahead of its pawn**, take the opposition when it's offered, **use the waiting move when it isn't.** Every move exact, and it's a draw.":
      'Un rey solo aguanta contra rey y peón: **nunca dejes que el rey enemigo se ponga por delante de su peón**, toma la oposición cuando se ofrezca y **usa la jugada de espera cuando no.** Cada jugada exacta, y son tablas.',
    'Opposition Draw': 'Tablas por oposición',
    'The opposition draw': 'Las tablas por oposición',
    "Never let the enemy king get in front of its pawn. **Push it back with opposition**, and the pawn has to advance to get anywhere. **That's a draw, only if you play it exactly right.** One wrong move can turn it into a loss.":
      'Nunca dejes que el rey enemigo se ponga delante de su peón. **Empújalo hacia atrás con la oposición**, y el peón tendrá que avanzar para llegar a algún sitio. **Eso son tablas, pero solo si lo juegas exactamente bien.** Una jugada equivocada puede convertirlo en derrota.',
    'Learn the draw': 'Aprende las tablas',
    Opposition: 'Oposición',
    "**Ke6. Opposition!** Don't let the king get ahead of its pawn. **Face it, two squares apart on the same file.** Hold this and White can't make progress.":
      '**Ke6. ¡Oposición!** No dejes que el rey se ponga por delante de su peón. **Ponte frente a él, a dos casillas, en la misma columna.** Mantén esto y las blancas no pueden progresar.',
    OPPOSITION: 'OPOSICIÓN',
    'White tests you': 'Las blancas te ponen a prueba',
    'Kd3. White steps back instead of pushing. **Still a draw.**':
      'Kd3. Las blancas retroceden en vez de avanzar. **Siguen siendo tablas.**',
    "**Kd5.** Same idea, new file. **Kings facing each other with White to move: you're fine.**":
      '**Kd5.** La misma idea, otra columna. **Reyes frente a frente y juegan blancas: estás bien.**',
    'Kc3. White tries the other side.':
      'Kc3. Las blancas prueban por el otro lado.',
    'The waiting move': 'La jugada de espera',
    "**Kd6! Remember this one: the waiting move.** Don't chase the king sideways. **Step back onto the pawn's file and wait.** Wherever White goes next, you meet it with opposition.":
      '**¡Kd6! Recuerda esta: la jugada de espera.** No persigas al rey de lado. **Vuelve a la columna del peón y espera.** Vayan adonde vayan las blancas, respondes con la oposición.',
    'WAITING MOVE': 'JUGADA DE ESPERA',
    'Kd2. White tests whether you know this.':
      'Kd2. Las blancas comprueban si te lo sabes.',
    "**Kd5!** Back into opposition. **Take it every time it's offered.**":
      '**¡Kd5!** De vuelta a la oposición. **Tómala cada vez que se ofrezca.**',
    'Kd3. Same test, different square.': 'Kd3. La misma prueba, otra casilla.',
    '**Kd6! The waiting move again.** Whichever side White tries, you have the same answer.':
      '**¡Kd6! Otra vez la jugada de espera.** Prueben el lado que prueben las blancas, tienes la misma respuesta.',
    'Ke4. White finally picks a side.':
      'Ke4. Por fin las blancas eligen un lado.',
    '**Ke6. Opposition, right on time.** The waiting move set it up.':
      '**Ke6. Oposición, justo a tiempo.** La jugada de espera la ha preparado.',
    'The pawn pushes': 'El peón avanza',
    '**d5+.** White has no useful king moves left, so **the pawn has to push.** Every push, you meet it again one rank closer.':
      '**d5+.** A las blancas no les quedan jugadas útiles de rey, así que **el peón tiene que avanzar.** Con cada avance, vuelves a plantarte una fila más cerca.',
    PUSH: 'AVANCE',
    'Hold the line': 'Mantén la línea',
    '**Kd6.** Same setup, one rank closer to the queening square.':
      '**Kd6.** La misma estructura, una fila más cerca de la casilla de coronación.',
    'Kd4.': 'Kd4.',
    '**Kd7! The waiting move.** Closer to the edge, same technique.':
      '**¡Kd7! La jugada de espera.** Más cerca del borde, la misma técnica.',
    'Kc5.': 'Kc5.',
    '**Kc7. Opposition!** Every flank try gets the same answer.':
      '**Kc7. ¡Oposición!** Cada intento por el flanco recibe la misma respuesta.',
    '**d6+.** Forced again. You know what to do.':
      '**d6+.** Forzado otra vez. Ya sabes qué hacer.',
    'Kd7.': 'Kd7.',
    'Kd5.': 'Kd5.',
    '**Kd8! The waiting move**, on the back rank. **The technique holds all the way to the edge.**':
      '**¡Kd8! La jugada de espera**, en la última fila. **La técnica funciona hasta el borde.**',
    'Ke6.': 'Ke6.',
    '**Ke8. Opposition!** Last rank, same idea.':
      '**Ke8. ¡Oposición!** Última fila, la misma idea.',
    "**d7+.** One square from queening, and **it still doesn't matter.**":
      '**d7+.** A una casilla de coronar, y **sigue dando igual.**',
    '**Kd8! The waiting move, one last time.** Right in front of the pawn, blocking the queening square.':
      '**¡Kd8! La jugada de espera, por última vez.** Justo delante del peón, bloqueando la casilla de coronación.',
    Stalemate: 'Ahogado',
    "Kd6. **Stalemate. Draw!** Black's king has no legal move and isn't in check. **Play it exactly like this.** One wrong move anywhere can turn it into a loss.":
      'Kd6. **Ahogado. ¡Tablas!** El rey negro no tiene jugadas legales y no está en jaque. **Juégalo exactamente así.** Una jugada equivocada en cualquier momento puede convertirlo en derrota.',
    STALEMATE: 'AHOGADO',
    '**Opposition!** Kings face to face, and Black has to give way.':
      '**¡Oposición!** Reyes frente a frente, y las negras tienen que ceder.',
    '**Opposition.** That is the move.': '**Oposición.** Esa es la jugada.',
    "**Opposition!** Black's king can't get past.":
      '**¡Oposición!** El rey negro no puede pasar.',
    "**The waiting move.** Back on the pawn's file. Now meet whatever comes.":
      '**La jugada de espera.** De vuelta a la columna del peón. Ahora responde a lo que venga.',
    '**Waiting move.** Stay in front of the pawn and let Black commit.':
      '**Jugada de espera.** Quédate delante del peón y deja que las negras se comprometan.',
    "That lets Black's king get ahead of the pawn. **Stay in its path:** opposition when it's offered, the waiting move when it isn't.":
      'Eso deja que el rey negro se ponga por delante del peón. **Quédate en su camino:** oposición cuando se ofrezca, la jugada de espera cuando no.',
    'Now you hold the draw': 'Ahora aguanta tú las tablas',
    "**You're White now, the lone king.** Same technique, mirrored. Hold the draw until the game ends.":
      '**Ahora juegas con blancas, el rey solo.** La misma técnica, en espejo. Aguanta las tablas hasta el final de la partida.',
    'Your turn': 'Tu turno',
    "Same idea, mirrored. **You're White now, the lone king.** A move that loses gets taken back. Stuck? Hit **Hint**. Hold it until the draw.":
      'La misma idea, en espejo. **Ahora juegas con blancas, el rey solo.** Una jugada que pierde se deshace. ¿Te atascas? Pulsa **Pista**. Aguanta hasta las tablas.',
    "Let's go": 'Vamos',
    "**Draw held.** Opposition when it's offered, the waiting move when it isn't.":
      '**Tablas aseguradas.** Oposición cuando se ofrece, la jugada de espera cuando no.',
  },
  'l3-d12-queens-gambit': {
    "Queen's Gambit": 'Gambito de Dama',
    'Lesson complete.': 'Lección completada.',
    "The Queen's Gambit isn't about keeping the pawn. **It's about trading on d5 and using the open files that trade leaves behind.** 15 moves deep, both times.":
      'El Gambito de Dama no consiste en quedarse con el peón. **Consiste en cambiar en d5 y aprovechar las columnas abiertas que deja ese cambio.** 15 jugadas de profundidad, las dos veces.',
    'One of the most played, most respected ways to open as White. **Despite the name, you almost never give the pawn away for good.** Today: the first 15 moves of the main line. Watch the plan: **trade on d5, then pile rooks and queen onto the open files.**':
      'Una de las formas más jugadas y respetadas de abrir con blancas. **A pesar del nombre, casi nunca regalas el peón de verdad.** Hoy: las primeras 15 jugadas de la línea principal. Fíjate en el plan: **cambiar en d5 y luego acumular torres y dama en las columnas abiertas.**',
    Start: 'Empezar',
    "Learn it: the Queen's Gambit": 'Apréndela: el Gambito de Dama',
    "You're White. **Play each move on the board or tap it here.** Black answers with the main line.":
      'Juegas con blancas. **Juega cada jugada en el tablero o tócala aquí.** Las negras responden con la línea principal.',
    GAMBIT: 'GAMBITO',
    PINNED: 'CLAVADA',
    'STILL PINNED': 'SIGUE CLAVADO',
    'THE TRADE': 'EL CAMBIO',
    'OPEN FILE': 'COLUMNA ABIERTA',
    "**d4.** The queen's pawn takes the center. It opens the door for the whole plan.":
      '**d4.** El peón de dama toma el centro. Abre la puerta a todo el plan.',
    "**c4. This is the Queen's Gambit.** You offer the c-pawn. **It almost always comes back**, so the name is a bit of a lie.":
      '**c4. Este es el Gambito de Dama.** Ofreces el peón de c. **Casi siempre vuelve**, así que el nombre es un poco mentiroso.',
    '**Nc3.** Development, and **more pressure on d5.**':
      '**Nc3.** Desarrollo, y **más presión sobre d5.**',
    '**Bg5.** The move that names the line. **It pins the knight to the queen on d8.**':
      '**Bg5.** La jugada que da nombre a la línea. **Clava el caballo a la dama de d8.**',
    '**e3.** Supports d4 and **opens a path for your other bishop.**':
      '**e3.** Apoya d4 y **abre camino para tu otro alfil.**',
    '**Nf3.** A second defender for d4.':
      '**Nf3.** Un segundo defensor para d4.',
    '**Bh4.** You keep the bishop and **keep the pin alive.**':
      '**Bh4.** Conservas el alfil y **mantienes viva la clavada.**',
    '**cxd5.** The gambit pawn does its job. **You resolve the center on your terms.**':
      '**cxd5.** El peón del gambito cumple su función. **Resuelves el centro en tus términos.**',
    '**Bxe7.** The bishop cashes in the pin it held since move 4.':
      '**Bxe7.** El alfil cobra la clavada que mantenía desde la jugada 4.',
    '**Nxd5! The key moment.** A second trade right on d5. **This is what the opening was building toward.**':
      '**¡Nxd5! El momento clave.** Un segundo cambio justo en d5. **Hacia esto se encaminaba la apertura.**',
    '**Rc1! The plan pays off.** The trades opened the c-file, and **your rook takes it first.**':
      '**¡Rc1! El plan da sus frutos.** Los cambios han abierto la columna c, y **tu torre la toma primero.**',
    "**Bd3.** The last bishop comes out, **aiming at Black's kingside** and watching d5.":
      '**Bd3.** Sale el último alfil, **apuntando al flanco de rey negro** y vigilando d5.',
    "**O-O.** Development done, king safe. **Now it's all about the open files.**":
      '**O-O.** Desarrollo terminado, rey a salvo. **Ahora todo gira en torno a las columnas abiertas.**',
    '**Qb3.** The queen hits **two weaknesses at once: d5 and b6.**':
      '**Qb3.** La dama ataca **dos debilidades a la vez: d5 y b6.**',
    "**Rfd1.** Both rooks on the two open files, the queen on two weaknesses. **That's the Queen's Gambit Declined in one picture.**":
      '**Rfd1.** Las dos torres en las dos columnas abiertas, la dama sobre dos debilidades. **Ese es el Gambito de Dama Rehusado en una imagen.**',
    'd5. Black meets the center head on. **Now White has an idea ready.**':
      'd5. Las negras se plantan en el centro. **Ahora las blancas tienen una idea preparada.**',
    "e6. **This is the Declined part.** Black doesn't take, just supports d5 and opens a path for the bishop.":
      'e6. **Esta es la parte del Rehusado.** Las negras no capturan, solo apoyan d5 y abren camino para el alfil.',
    'Nf6. Black develops and **adds a defender to d5.**':
      'Nf6. Las negras desarrollan y **añaden un defensor a d5.**',
    'Be7. Black takes the sting out of the pin and **gets ready to castle.**':
      'Be7. Las negras le quitan veneno a la clavada y **se preparan para enrocar.**',
    'O-O. Black tucks the king away kingside.':
      'O-O. Las negras ponen el rey a resguardo en el flanco de rey.',
    'h6. **A direct question to your bishop:** trade, or step back?':
      'h6. **Una pregunta directa a tu alfil:** ¿cambiar o retroceder?',
    'b6. Black prepares Bb7, **aiming down the long diagonal.**':
      'b6. Las negras preparan Bb7, **apuntando por la gran diagonal.**',
    'Nxd5. Black takes back with the knight, back in the center.':
      'Nxd5. Las negras recapturan con el caballo, de vuelta al centro.',
    'Qxe7. Black takes back with the queen.':
      'Qxe7. Las negras recapturan con la dama.',
    'exd5. **This is the structure for the rest of the game:** a lonely pawn on d5, **open c- and d-files on both sides of it.**':
      'exd5. **Esta es la estructura para el resto de la partida:** un peón solitario en d5, **con las columnas c y d abiertas a ambos lados.**',
    TARGET: 'OBJETIVO',
    'Bb7. Black finally develops the last bishop, following through on b6.':
      'Bb7. Las negras por fin desarrollan el último alfil, completando la idea de b6.',
    "Nd7. Black's last piece comes out, ready to fight for the open files.":
      'Nd7. Sale la última pieza negra, lista para luchar por las columnas abiertas.',
    'Rac8. **Black contests the c-file** instead of handing it over.':
      'Rac8. **Las negras disputan la columna c** en vez de entregarla.',
    'a5. Holds b6 in place and **gains a little queenside space.**':
      'a5. Fija b6 en su sitio y **gana un poco de espacio en el flanco de dama.**',
    'Qd6. **Black adds a direct defender to d5.** The position is balanced, and **White has the easier plan.**':
      'Qd6. **Las negras añaden un defensor directo a d5.** La posición está equilibrada, y **las blancas tienen el plan más sencillo.**',
    "**That's the Queen's Gambit Declined.** Trade on d5, take the open files. **Now play it yourself.**":
      '**Ese es el Gambito de Dama Rehusado.** Cambia en d5, toma las columnas abiertas. **Ahora juégalo tú.**',
    "We're learning this exact line first. **Follow it through once**, then branch out later.":
      'Primero vamos a aprender exactamente esta línea. **Síguela una vez entera**, y más adelante explora otras.',
    'Opening test': 'Examen de apertura',
    "Same line, the Queen's Gambit Declined. **This time you find White's moves.**":
      'La misma línea, el Gambito de Dama Rehusado. **Esta vez encuentras tú las jugadas blancas.**',
    "Same line, no explanations. **You find White's moves.** Hints are there if you get stuck.":
      'La misma línea, sin explicaciones. **Encuentras tú las jugadas blancas.** Tienes pistas si te atascas.',
    "Let's go": 'Vamos',
    '**One of the two most popular first moves.**':
      '**Una de las dos primeras jugadas más populares.**',
    "**The move that makes it the Queen's Gambit.**":
      '**La jugada que lo convierte en el Gambito de Dama.**',
    "**Develop, and add pressure on Black's center pawn.**":
      '**Desarrolla y aumenta la presión sobre el peón central negro.**',
    '**Pin the knight to the queen.**': '**Clava el caballo a la dama.**',
    '**Support d4 and free the other bishop.**':
      '**Apoya d4 y libera el otro alfil.**',
    '**A second defender for the center.**':
      '**Un segundo defensor para el centro.**',
    '**Keep the pin alive.**': '**Mantén viva la clavada.**',
    '**The gambit pawn finally does its job.**':
      '**El peón del gambito por fin cumple su función.**',
    '**Cash in the pin from move 4.**': '**Cobra la clavada de la jugada 4.**',
    '**The key central trade.**': '**El cambio central clave.**',
    '**The c-file is wide open. Claim it first.**':
      '**La columna c está completamente abierta. Tómala primero.**',
    '**The last bishop, aiming at the kingside.**':
      '**El último alfil, apuntando al flanco de rey.**',
    '**Development done. Get the king safe.**':
      '**Desarrollo terminado. Pon el rey a salvo.**',
    '**Hit d5 and b6 at the same time.**': '**Ataca d5 y b6 a la vez.**',
    '**The second open file. Double up on it.**':
      '**La segunda columna abierta. Dobla en ella.**',
    '**The whole line, from memory.** Trade on d5, take the c- and d-files, hit d5 and b6.':
      '**Toda la línea, de memoria.** Cambia en d5, toma las columnas c y d, ataca d5 y b6.',
    'Not this line. **Think back to the moves you just played.**':
      'Esa no es la línea. **Recuerda las jugadas que acabas de hacer.**',
  },
  'l3-d13-outposts': {
    Outposts: 'Puestos avanzados',
    'Lesson complete.': 'Lección completada.',
    'An outpost is a square the enemy pawns can never reach, guarded by one of yours. **Remove the guard before you land, use the holes their pawns leave, and check every route.**':
      'Un puesto avanzado es una casilla a la que los peones enemigos nunca llegan, protegida por uno de los tuyos. **Elimina al protector antes de instalarte, aprovecha los huecos que dejan sus peones y comprueba cada ruta.**',
    "Rooks want open files. Bishops want open diagonals. **A knight wants an outpost:** a square on the enemy side that their pawns can never attack, guarded by one of yours. **Park a knight there and it's a monster for the rest of the game.**":
      'Las torres quieren columnas abiertas. Los alfiles quieren diagonales abiertas. **Un caballo quiere un puesto avanzado:** una casilla en el campo enemigo que sus peones nunca pueden atacar, protegida por uno de los tuyos. **Instala ahí un caballo y será un monstruo el resto de la partida.**',
    Start: 'Empezar',
    'What counts as an outpost': 'Qué cuenta como puesto avanzado',
    "**c5 and e6 are outposts for White.** No black pawn can ever attack them, and a white pawn already guards each one: d4 guards c5, f5 guards e6. **e4 is an outpost for Black**, guarded by d5. Two things, every time: **their pawns can't touch it, and one of yours defends it.**":
      '**c5 y e6 son puestos avanzados de las blancas.** Ningún peón negro podrá atacarlas nunca, y un peón blanco ya protege cada una: d4 protege c5, f5 protege e6. **e4 es un puesto avanzado de las negras**, protegido por d5. Dos cosas, siempre: **sus peones no pueden tocarlo, y uno de los tuyos lo defiende.**',
    OUTPOST: 'PUESTO AVANZADO',
    'BLACK OUTPOST': 'PUESTO NEGRO',
    "Don't land too early": 'No te instales demasiado pronto',
    '**d5 is a great outpost for your knight.** Jump there now, though, and Black just trades it off: **Nxd5, exd5, and your knight is gone from it.** The guard has to go first.':
      '**d5 es un puesto avanzado estupendo para tu caballo.** Pero si saltas ahí ahora, las negras simplemente lo cambian: **Nxd5, exd5, y tu caballo ya no está.** Primero tiene que irse el protector.',
    GUARD: 'PROTECTOR',
    'Remove the guard': 'Elimina al protector',
    '**Bxf6!** Trade off the piece that guards the outpost, **not the piece you want sitting there.**':
      '**¡Bxf6!** Cambia la pieza que protege el puesto avanzado, **no la pieza que quieres instalar ahí.**',
    'Bxf6. Black takes back. **Now nothing can ever challenge d5.**':
      'Bxf6. Las negras recapturan. **Ahora nada podrá disputar d5.**',
    'Now land': 'Ahora instálate',
    '**Nd5!** Guarded by e4, untouchable by any black pawn, nothing left to trade it off. **Same square as before, and this time the knight stays.**':
      '**¡Nd5!** Protegido por e4, intocable para cualquier peón negro, sin nada que pueda cambiarlo. **La misma casilla de antes, y esta vez el caballo se queda.**',
    'OUTPOST!': '¡PUESTO AVANZADO!',
    'Doubled pawns leave a hole': 'Los peones doblados dejan un hueco',
    "**White's doubled f-pawns leave a hole on f4.** Neither can ever cover it, and White has no e- or g-pawn to do it either. **That square will never be contested by a pawn.**":
      '**Los peones doblados de f de las blancas dejan un hueco en f4.** Ninguno de los dos podrá cubrirlo, y las blancas no tienen peón de e ni de g para hacerlo. **Ningún peón disputará nunca esa casilla.**',
    DOUBLED: 'DOBLADAS',
    HOLE: 'HUECO',
    'Head for the hole': 'Rumbo al hueco',
    '**Nh5.** The knight heads for the hole: **f6, h5, f4. Two jumps.**':
      '**Nh5.** El caballo va hacia el hueco: **f6, h5, f4. Dos saltos.**',
    'Land on it': 'Instálate en él',
    "**Nf4!** The outpost, guarded by your e5 pawn, right in the middle of White's camp. **A doubled pawn isn't abstract. It's a square with your name on it.**":
      '**¡Nf4!** El puesto avanzado, protegido por tu peón de e5, justo en medio del campo blanco. **Un peón doblado no es algo abstracto. Es una casilla con tu nombre.**',
    'Two routes': 'Dos rutas',
    '**e5 is your outpost:** Black has no f-pawn, so no black pawn can ever attack it, and d4 guards it. The knight on f2 can get there **through d3 or through g4.** Check both first.':
      '**e5 es tu puesto avanzado:** las negras no tienen peón de f, así que ningún peón negro podrá atacarlo, y d4 lo protege. El caballo de f2 puede llegar **por d3 o por g4.** Comprueba las dos primero.',
    'One road is closed': 'Un camino está cerrado',
    "**Black's bishop on a6 covers d3.** Play Nd3 and the bishop just takes it. **One road is closed.**":
      '**El alfil negro de a6 cubre d3.** Si juegas Nd3, el alfil simplemente captura. **Un camino está cerrado.**',
    COVERED: 'CUBIERTA',
    'Take the other road': 'Toma el otro camino',
    "**Ng4!** This route doesn't cross the bishop's diagonal at all.":
      '**¡Ng4!** Esta ruta no cruza la diagonal del alfil.',
    'Safe on the outpost': 'A salvo en el puesto avanzado',
    '**Ne5!** Safe on the outpost. **Check both routes before you commit.** If they can only block one, the other is yours.':
      '**¡Ne5!** A salvo en el puesto avanzado. **Comprueba las dos rutas antes de comprometerte.** Si solo pueden bloquear una, la otra es tuya.',
    'Find the outpost move': 'Encuentra la jugada del puesto avanzado',
    "**White to move.** d5 is the outpost. **Don't jump there yet.** Deal with its guard first.":
      '**Juegan blancas.** d5 es el puesto avanzado. **No saltes ahí todavía.** Encárgate primero de su protector.',
    'Now you play it': 'Ahora juegas tú',
    'The same three ideas, plus one new position. **No explanations. Find the moves.** Hints are there if you need them.':
      'Las mismas tres ideas, más una posición nueva. **Sin explicaciones. Encuentra las jugadas.** Tienes pistas si las necesitas.',
    "Let's go": 'Vamos',
    'Not yet. **Nxd5 exd5** and your knight is traded off the outpost. **Remove the guard first.**':
      'Todavía no. **Nxd5 exd5** y tu caballo se cambia en el puesto avanzado. **Elimina primero al protector.**',
    '**The knight on f6 is the only piece that can ever take on d5.**':
      '**El caballo de f6 es la única pieza que puede capturar en d5.**',
    'Not yet. **Trade off the piece guarding d5 first.**':
      'Todavía no. **Cambia primero la pieza que protege d5.**',
    '**Now land on the outpost.**':
      '**Ahora instálate en el puesto avanzado.**',
    'Not that. **The knight goes to d5.**': 'Eso no. **El caballo va a d5.**',
    '**Nd5.** Trade the guard, then land. **The knight stays for good.**':
      '**Nd5.** Cambia al protector y luego instálate. **El caballo se queda para siempre.**',
    "**Black to move.** White's doubled f-pawns left a hole. **Find your knight's path to it.**":
      '**Juegan negras.** Los peones doblados de f de las blancas han dejado un hueco. **Encuentra el camino de tu caballo hasta él.**',
    '**f4: no white pawn can ever cover it.**':
      '**f4: ningún peón blanco podrá cubrirla nunca.**',
    "Not the right direction. **Where's the square White's pawns can never cover?**":
      'Esa no es la dirección. **¿Qué casilla no pueden cubrir nunca los peones blancos?**',
    '**Land in the hole.**': '**Instálate en el hueco.**',
    'Not that. **The knight goes to f4.**': 'Eso no. **El caballo va a f4.**',
    '**Nf4.** Parked in the hole, guarded by your e5 pawn.':
      '**Nf4.** Instalado en el hueco, protegido por tu peón de e5.',
    '**White to move.** e5 is the outpost. **There are two ways there, and one is closed.** Find the other.':
      '**Juegan blancas.** e5 es el puesto avanzado. **Hay dos caminos para llegar, y uno está cerrado.** Encuentra el otro.',
    "That hangs the knight. **Black's bishop on a6 covers d3.** Use the other route.":
      'Eso deja el caballo colgado. **El alfil negro de a6 cubre d3.** Usa la otra ruta.',
    "**The a6 bishop's diagonal runs through d3.**":
      '**La diagonal del alfil de a6 pasa por d3.**',
    'Not this path. **The knight has two routes to e5, and one is blocked.**':
      'Ese camino no. **El caballo tiene dos rutas a e5, y una está bloqueada.**',
    '**Land on the outpost.**': '**Instálate en el puesto avanzado.**',
    'Not that. **The knight goes to e5.**': 'Eso no. **El caballo va a e5.**',
    '**Ne5.** Safe on the outpost, through the road that stayed open.':
      '**Ne5.** A salvo en el puesto avanzado, por el camino que seguía abierto.',
    'New position': 'Posición nueva',
    '**White to move.** No hint about the square this time. **Find the best outpost for your knight, then the path there.**':
      '**Juegan blancas.** Esta vez no hay pistas sobre la casilla. **Encuentra el mejor puesto avanzado para tu caballo y luego el camino hasta él.**',
    '**d5: no black pawn can ever attack it, and your e4 pawn guards it.**':
      '**d5: ningún peón negro podrá atacarla nunca, y tu peón de e4 la protege.**',
    "Not yet. **Find a square Black's pawns can never attack that one of yours guards.** Then the path.":
      'Todavía no. **Encuentra una casilla que los peones negros no puedan atacar nunca y que proteja uno de los tuyos.** Luego el camino.',
    '**Nd5.** You found the square and the road. **Nothing can ever touch it there.**':
      '**Nd5.** Has encontrado la casilla y el camino. **Ahí nada podrá tocarlo nunca.**',
  },
  'l3-d14-game-vs-lara': {
    'Game vs Lara': 'Partida contra Lara',
    'Game over vs. Lara ({rating})': 'Fin de la partida contra Lara ({rating})',
    'Lara ({rating})': 'Lara ({rating})',
    'Rated 1300–1500': 'Elo 1300–1500',
    'Meet Lara': 'Conoce a Lara',
    "**A step up from Ben.** Lara attacks first and asks questions later. Today's rating: **{rating}**. Full game, no hints.":
      '**Un escalón por encima de Ben.** Lara ataca primero y pregunta después. Elo de hoy: **{rating}**. Partida completa, sin pistas.',
    Ready: '¡A jugar!',
    Attacker: 'Atacante',
    "Make your first move **whenever you're ready**.":
      'Haz tu primera jugada **cuando quieras**.',
    'Second game at this level, done. **No puzzles, no hints, just you.**':
      'Segunda partida en este nivel, hecha. **Sin problemas, sin pistas, solo tú.**',
    'This one bites back a little harder. Stay sharp.':
      'Esta muerde un poco más fuerte. No te despistes.',
    "I don't hang pieces. Let's see if you do.":
      'Yo no dejo piezas colgadas. A ver si tú sí.',
    'Every loose square is a target.': 'Cada casilla suelta es un objetivo.',
    'Nice. I had that one prepared too.':
      'Bien. Esa también la tenía preparada.',
    'You think, I calculate. Fair fight.':
      'Tú piensas, yo calculo. Lucha justa.',
    "I like this position. You shouldn't.":
      'Me gusta esta posición. A ti no debería.',
    'Tempo matters more than material. Remember that.':
      'El tiempo importa más que el material. Recuérdalo.',
    'Still standing. Good.': 'Todavía en pie. Bien.',
    "That move has a hole in it. I'm looking.":
      'Esa jugada tiene un agujero. Lo estoy buscando.',
    "You've improved since Ben. So have I.":
      'Has mejorado desde Ben. Yo también.',
  },
  'l3-d15-hook-mate': {
    'Hook Mate': 'Mate del gancho',
    'Lesson complete.': 'Lección completada.',
    "Hook mate: **box the king with its own pawns, let the knight cover what's left, then bring the rook in.** Six real puzzles down. The pattern is yours.":
      'Mate del gancho: **encierra al rey con sus propios peones, deja que el caballo cubra lo que queda y luego trae la torre.** Seis problemas reales resueltos. El patrón es tuyo.',
    'Hook mate': 'Mate del gancho',
    "A king boxed in by its own pawns, **a knight covering the escape squares**, and a rook finishing it from a distance. **The knight's L-shaped reach is the hook** that closes the last way out.":
      'Un rey encerrado por sus propios peones, **un caballo que cubre las casillas de escape** y una torre que remata desde lejos. **El alcance en L del caballo es el gancho** que cierra la última salida.',
    Start: 'Empezar',
    'The box': 'La caja',
    "**Look at the king first.** g7 is its own pawn. **The knight on f6 reaches both g8 and h7 at once.** That's the hook: one knight, two escape squares.":
      '**Mira primero al rey.** g7 es un peón suyo. **El caballo de f6 llega a g8 y a h7 a la vez.** Ese es el gancho: un caballo, dos casillas de escape.',
    KING: 'REY',
    'OWN PAWN': 'PEÓN PROPIO',
    HOOK: 'GANCHO',
    'The rook finishes': 'La torre remata',
    '**Ra8#.** The rook checks from across the board, and every square around the king is already covered. **The knight does the quiet work, the rook just shows up.**':
      '**Ra8#.** La torre da jaque desde la otra punta del tablero, y todas las casillas alrededor del rey ya están cubiertas. **El caballo hace el trabajo silencioso, la torre solo aparece.**',
    'The other corner': 'La otra esquina',
    '**a7 and b7 are its own pawns.** The knight on c6 reaches **b8, the only square left.** Boxed in, same as before.':
      '**a7 y b7 son peones suyos.** El caballo de c6 llega a **b8, la única casilla que queda.** Encerrado, igual que antes.',
    '**Rd8#.** Two boards, two corners, one mechanism: **pawns box the king, the knight covers the rest, the rook comes in from far away.**':
      '**Rd8#.** Dos tableros, dos esquinas, un mecanismo: **los peones encierran al rey, el caballo cubre el resto, la torre llega desde lejos.**',
    'Mate in 2': 'Mate en 2',
    "**Black to move. Mate in 2.** White's king is short on room. **Find the check that drives it to a worse square.**":
      '**Juegan negras. Mate en 2.** El rey blanco anda corto de espacio. **Encuentra el jaque que lo lleva a una casilla peor.**',
    'Now you find it': 'Ahora encuéntrala tú',
    'Six real Hook mates. **Each one ends only when the mate lands.** Hints are there if you need them.':
      'Seis mates del gancho reales. **Cada uno termina solo cuando llega el mate.** Tienes pistas si las necesitas.',
    "Let's go": 'Vamos',
    '**The first rank is open.** Check along it.':
      '**La primera fila está abierta.** Da jaque por ella.',
    "Not forcing enough. **Check along the back rank, where the king can't block or take.**":
      'No es lo bastante forzante. **Da jaque por la última fila, donde el rey no puede tapar ni capturar.**',
    'Kg2. **The king stepped onto the g-file.**':
      'Kg2. **El rey ha pisado la columna g.**',
    '**Use the g-file.**': '**Usa la columna g.**',
    'The king just stepped onto the g-file. **Use it.**':
      'El rey acaba de pisar la columna g. **Aprovéchala.**',
    '**Rd1+.** Check along the first rank. The king has to move.':
      '**Rd1+.** Jaque por la primera fila. El rey tiene que moverse.',
    '**Rg1#.** Your knight on f3 covers the squares next to the king, and **the rook finishes it.**':
      '**Rg1#.** Tu caballo de f3 cubre las casillas junto al rey, y **la torre remata.**',
    '**Black to move. Mate in 2.** The king is boxed in by its own pawns. **Find the check that leaves it one square.**':
      '**Juegan negras. Mate en 2.** El rey está encerrado por sus propios peones. **Encuentra el jaque que le deja una sola casilla.**',
    "**A knight check the king can't walk away from.**":
      '**Un jaque de caballo del que el rey no se puede alejar.**',
    'ONLY SQUARE': 'ÚNICA CASILLA',
    "Not quite. **Look for a knight check the king can't just walk away from.**":
      'Casi. **Busca un jaque de caballo del que el rey no se pueda alejar sin más.**',
    'Kg4, his only move.': 'Kg4, su única jugada.',
    '**Take the pawn right next to the king.**':
      '**Captura el peón que está justo al lado del rey.**',
    'The king is cornered. **One of your pieces can capture right next to it.**':
      'El rey está arrinconado. **Una de tus piezas puede capturar justo a su lado.**',
    '**Nf5+.** Check, and **the king has exactly one square.**':
      '**Nf5+.** Jaque, y **el rey tiene exactamente una casilla.**',
    "**Rxg3#.** The rook takes the king's last cover, and **the knight on f5 seals the rest.**":
      '**Rxg3#.** La torre se lleva la última protección del rey, y **el caballo de f5 cierra el resto.**',
    "**White to move. Mate in 2.** Black's king is still in the center. **Find the knight check that drives it where your rook already aims.**":
      '**Juegan blancas. Mate en 2.** El rey negro sigue en el centro. **Encuentra el jaque de caballo que lo lleva adonde ya apunta tu torre.**',
    '**Your rook already looks down the f-file.**':
      '**Tu torre ya mira por la columna f.**',
    'Not this one. **Look for a knight check.** Then look at the f-file.':
      'Este no. **Busca un jaque de caballo.** Luego mira la columna f.',
    'Kf8.': 'Kf8.',
    '**Look at what your rook on f1 already sees.**':
      '**Mira lo que ya ve tu torre de f1.**',
    '**Nd6+.** Check, and **the f-file is about to matter.**':
      '**Nd6+.** Jaque, y **la columna f está a punto de importar.**',
    '**Rxf7#.** The knight on d6 and the pawn on e5 cover everything else. **The rook just had to arrive.** Ke7 instead ends the same way.':
      '**Rxf7#.** El caballo de d6 y el peón de e5 cubren todo lo demás. **La torre solo tenía que llegar.** Si Ke7, termina igual.',
    'Mate in 3': 'Mate en 3',
    '**Black to move. Mate in 3**, the longest one here. **Start with a knight check and keep the pressure on.**':
      '**Juegan negras. Mate en 3**, el más largo de aquí. **Empieza con un jaque de caballo y mantén la presión.**',
    '**A knight check that also opens the first rank for your rook.**':
      '**Un jaque de caballo que además abre la primera fila para tu torre.**',
    'Not forcing. **Find a knight check that also opens a line for your rook.**':
      'No es forzante. **Encuentra un jaque de caballo que además abra una línea para tu torre.**',
    'Kh1.': 'Kh1.',
    '**Move the same knight again, with check.**':
      '**Mueve otra vez el mismo caballo, con jaque.**',
    'Keep going. **Move the same knight again.**':
      'Sigue. **Mueve otra vez el mismo caballo.**',
    'Kh2, forced.': 'Kh2, forzado.',
    '**Bring the rook to the file the king just landed on.**':
      '**Lleva la torre a la columna en la que acaba de caer el rey.**',
    'One more. **Bring the rook down to the king.**':
      'Una más. **Baja la torre hasta el rey.**',
    '**Nf1+.** Check, and **the rook on a1 now sees down the first rank.**':
      '**Nf1+.** Jaque, y **la torre de a1 ahora ve toda la primera fila.**',
    '**Ng3+.** The knight keeps checking and **covers the escape squares.**':
      '**Ng3+.** El caballo sigue dando jaque y **cubre las casillas de escape.**',
    '**Rh1#.** One knight doing all the forcing, the rook finishing from across the board. **Same hook, one extra step.**':
      '**Rh1#.** Un caballo que lo fuerza todo y la torre rematando desde la otra punta. **El mismo gancho, con un paso más.**',
    '**White to move. Mate in 3.** Your knight on f6 is already in place. **Clear the back rank for your rook.**':
      '**Juegan blancas. Mate en 3.** Tu caballo de f6 ya está en su sitio. **Despeja la última fila para tu torre.**',
    '**The back rank is the road.** Start with a capture that gives check.':
      '**La última fila es el camino.** Empieza con una captura que dé jaque.',
    'Not forcing. **Start with a rook capture that gives check.**':
      'No es forzante. **Empieza con una captura de torre que dé jaque.**',
    'Bf8, the only block.': 'Bf8, la única interposición.',
    '**Take the blocker, with check again.**':
      '**Captura la pieza que tapa, otra vez con jaque.**',
    '**Take the bishop on f8.**': '**Captura el alfil de f8.**',
    'Kg7, forced.': 'Kg7, forzado.',
    '**The knight guards g8.** Put the rook there.':
      '**El caballo protege g8.** Pon ahí la torre.',
    'One more. **The knight on f6 protects the mating square.**':
      'Una más. **El caballo de f6 protege la casilla del mate.**',
    '**Rxd8+!** Check along the back rank.':
      '**¡Rxd8+!** Jaque por la última fila.',
    '**Rxf8+.** The blocker is gone. **The king has to step out.**':
      '**Rxf8+.** La pieza que tapaba ya no está. **El rey tiene que salir.**',
    "**Rg8#.** The knight guards the rook and h7, the g5 pawn covers f6 and h6, and f7 and g6 are the king's own pawns. **The hook, closed.**":
      '**Rg8#.** El caballo protege la torre y h7, el peón de g5 cubre f6 y h6, y f7 y g6 son peones del propio rey. **El gancho, cerrado.**',
    "**White to move. Mate in 3.** Black's king is out on f5, **and your knight on g4 already guards squares around it.**":
      '**Juegan blancas. Mate en 3.** El rey negro está fuera, en f5, **y tu caballo de g4 ya protege casillas a su alrededor.**',
    '**Check the king along its own rank.**':
      '**Da jaque al rey por su propia fila.**',
    'Not forcing. **Check the king along the 5th rank.**':
      'No es forzante. **Da jaque al rey por la 5.ª fila.**',
    'Rc5. **Black blocks with the rook.**':
      'Rc5. **Las negras tapan con la torre.**',
    '**Take the blocker, with check.**':
      '**Captura la pieza que tapa, con jaque.**',
    '**Take the rook on c5.**': '**Captura la torre de c5.**',
    'e5, the only block left.': 'e5, la única interposición que queda.',
    '**Take on e5. The knight guards it.**':
      '**Captura en e5. El caballo la protege.**',
    'One more. **Take the pawn that just blocked.**':
      'Una más. **Captura el peón que acaba de tapar.**',
    '**Rb5+!** Check along the 5th rank.': '**¡Rb5+!** Jaque por la 5.ª fila.',
    '**Rxc5+.** One blocker gone. **Black has one left.**':
      '**Rxc5+.** Una pieza menos para tapar. **A las negras les queda una.**',
    '**Rxe5#.** The knight on g4 guards the rook and f6, your h-pawn takes g5 and your king takes f4. **Hook mate, in the middle of the board.**':
      '**Rxe5#.** El caballo de g4 protege la torre y f6, tu peón de h cubre g5 y tu rey cubre f4. **Mate del gancho, en mitad del tablero.**',
  },
  'l3-d16-zugzwang': {
    Zugzwang: 'Zugzwang',
    'Lesson complete.': 'Lección completada.',
    "Zugzwang: every move they have makes things worse, and chess never lets them pass. **Spot it, then don't rush.** Put every piece on its best square first.":
      'Zugzwang: cualquier jugada que tengan empeora las cosas, y el ajedrez nunca les deja pasar. **Detéctalo y luego no tengas prisa.** Pon primero cada pieza en su mejor casilla.',
    'Every move hurts': 'Cada jugada duele',
    "In chess you always have to move. **You can never pass.** Zugzwang is when every move you have makes things worse. Spot it, and **don't rush:** get every piece to its best square first, because the opponent is stuck either way.":
      'En ajedrez siempre tienes que mover. **Nunca puedes pasar.** El zugzwang es cuando cualquier jugada que tengas empeora las cosas. Detéctalo y **no tengas prisa:** lleva primero cada pieza a su mejor casilla, porque el rival está atascado de todas formas.',
    Start: 'Empezar',
    'You have to move': 'Tienes que mover',
    "**You're White, and it's your move. That's the problem.** The king can't take the pawn: Black's king guards it. **Your only legal move is a bad one.** You're in zugzwang: you have to move, and every move hurts.":
      '**Juegas con blancas, y te toca mover. Ese es el problema.** El rey no puede capturar el peón: el rey negro lo protege. **Tu única jugada legal es mala.** Estás en zugzwang: tienes que mover, y cualquier jugada duele.',
    ZUGZWANG: 'ZUGZWANG',
    GUARDED: 'PROTEGIDA',
    'The only move': 'La única jugada',
    "**Play it.** Follow the arrow. **It's the only legal move you have.**":
      '**Juégala.** Sigue la flecha. **Es la única jugada legal que tienes.**',
    'ONLY MOVE': 'ÚNICA JUGADA',
    'Follow the arrow: **Kd2.**': 'Sigue la flecha: **Kd2.**',
    '**Kd2** is the only legal move.': '**Kd2** es la única jugada legal.',
    "Kf2. **Now e1 is covered, and nothing can stop the pawn.** It's queening.":
      'Kf2. **Ahora e1 está cubierta, y nada puede parar el peón.** Va a coronar.',
    QUEENS: 'CORONA',
    SUPPORT: 'APOYO',
    "**Kf2.** Now e1 is covered and nothing can stop the pawn. **It's queening, and Black wins**, only because you had to move. If you could pass, it's a draw. **That's zugzwang.**":
      '**Kf2.** Ahora e1 está cubierta y nada puede parar el peón. **Va a coronar, y ganan las negras**, solo porque tenías que mover. Si pudieras pasar, serían tablas. **Eso es zugzwang.**',
    'Your task': 'Tu tarea',
    "**Your job: drive Black's king into the corner.** The moment it's there, you can put Black in zugzwang and win the game. **Look for a brilliant sacrifice.** Stuck? Tap **Hint**.":
      '**Tu tarea: llevar al rey negro a la esquina.** En cuanto esté ahí, puedes poner a las negras en zugzwang y ganar la partida. **Busca un sacrificio brillante.** ¿Te atascas? Pulsa **Pista**.',
    'BOXED IN': 'ENCERRADO',
    CORNER: 'ESQUINA',
    STUCK: 'ATASCADO',
    "Kc1 boxes the king in too. **Black's g-pawn queens on g1 later, and on the first rank that's check.** On c2 your king is safe from it. **Play Kc2.**":
      'Kc1 también encierra al rey. **El peón de g negro corona luego en g1, y en la primera fila eso es jaque.** En c2 tu rey está a salvo de eso. **Juega Kc2.**',
    '**Give up the rook.** Drag the king into the corner.':
      '**Entrega la torre.** Arrastra al rey a la esquina.',
    'Not that. **A rook sacrifice drags the king into the corner.**':
      'Eso no. **Un sacrificio de torre arrastra al rey a la esquina.**',
    "Kxa1. **Black's king lands on a1**, the worst square on the board for it.":
      'Kxa1. **El rey negro acaba en a1**, la peor casilla del tablero para él.',
    '**Kc2.** Take away b1 and b2, and keep your king off the first rank.':
      '**Kc2.** Quítale b1 y b2, y mantén tu rey fuera de la primera fila.',
    'Not that. **Kc2** takes away b1 and b2, and keeps your king off the first rank.':
      'Eso no. **Kc2** le quita b1 y b2, y mantiene tu rey fuera de la primera fila.',
    "h5. **The only legal move Black has, and it helps you.** That's zugzwang.":
      'h5. **La única jugada legal de las negras, y te ayuda.** Eso es zugzwang.',
    '**Take on h5.** Your pawn runs from there.':
      '**Captura en h5.** Tu peón corre desde ahí.',
    '**Take the pawn on h5.**': '**Captura el peón de h5.**',
    'g4. Black has nothing else.': 'g4. Las negras no tienen nada más.',
    '**Push the h-pawn.**': '**Avanza el peón de h.**',
    '**Keep pushing the h-pawn.**': '**Sigue avanzando el peón de h.**',
    'g3.': 'g3.',
    '**One more step.**': '**Un paso más.**',
    '**Push it to h7.**': '**Llévalo hasta h7.**',
    'g2. Too slow.': 'g2. Demasiado lento.',
    "**Promote to a queen. It's mate.**": '**Corona dama. Es mate.**',
    '**h8=Q#.**': '**h8=Q#.**',
    '**Ra1!!** A rook sacrifice, and **the only move that wins.**':
      '**¡¡Ra1!!** Un sacrificio de torre, y **la única jugada que gana.**',
    "**Kc2! This is zugzwang.** Black's king can't move, and Black still has to play something. **Every move it has works against it.** Kc2, not Kc1: when Black's g-pawn queens on g1, a king on the first rank is in check. **On c2 it's safe.**":
      '**¡Kc2! Esto es zugzwang.** El rey negro no puede moverse, y las negras tienen que jugar algo igualmente. **Cada jugada que tienen va en su contra.** Kc2, no Kc1: cuando el peón de g negro corona en g1, un rey en la primera fila está en jaque. **En c2 está a salvo.**',
    '**h8=Q#.** After Kc2, Black never got one useful move. **No flashy attack. The other side just ran out of moves.**':
      '**h8=Q#.** Después de Kc2, las negras no tuvieron ni una jugada útil. **Ningún ataque espectacular. El otro bando simplemente se quedó sin jugadas.**',
    'Quick check': 'Prueba rápida',
    'In your own words: **what is zugzwang?**':
      'Con tus propias palabras: **¿qué es el zugzwang?**',
    'Every legal move makes your position worse, and you still have to move':
      'Cualquier jugada legal empeora tu posición, y aun así tienes que mover',
    'You have no legal moves at all, and it is a draw':
      'No tienes ninguna jugada legal, y son tablas',
    "A forced checkmate that can't be avoided":
      'Un jaque mate forzado que no se puede evitar',
    "Right. **Zugzwang isn't about having no moves.** It's about every move you do have being bad, and chess never lets you pass.":
      'Correcto. **El zugzwang no consiste en no tener jugadas.** Consiste en que todas las jugadas que tienes son malas, y el ajedrez nunca te deja pasar.',
    'Not quite. **No legal moves at all is stalemate.** Zugzwang is when you must move and every option makes things worse.':
      'No exactamente. **No tener ninguna jugada legal es ahogado.** El zugzwang es cuando tienes que mover y cualquier opción empeora las cosas.',
    "Your opponent is already in zugzwang, and you haven't struck yet. **What's the smart move first?**":
      'Tu rival ya está en zugzwang, y todavía no has golpeado. **¿Cuál es la jugada inteligente primero?**',
    'Take your time and put every piece on its best square':
      'Tomarte tu tiempo y poner cada pieza en su mejor casilla',
    'Attack right away with the most forcing move':
      'Atacar enseguida con la jugada más forzante',
    'Trade pieces as fast as possible': 'Cambiar piezas lo más rápido posible',
    "Right. **There's no rush.** They're stuck whatever they play, so use the free moves to make your position as strong as it gets.":
      'Correcto. **No hay prisa.** Están atascados jueguen lo que jueguen, así que usa las jugadas libres para dejar tu posición lo más fuerte posible.',
    "Not the idea. **When they're in zugzwang, time is on your side.** Spend a few moves making your pieces as strong as possible first.":
      'No es la idea. **Cuando están en zugzwang, el tiempo juega a tu favor.** Dedica primero unas jugadas a dejar tus piezas lo más fuertes posible.',
    'Total zugzwang': 'Zugzwang total',
    "**White to move.** Black's king is stuck between its own pieces. **Find the rook move that leaves Black no useful move anywhere.**":
      '**Juegan blancas.** El rey negro está atascado entre sus propias piezas. **Encuentra la jugada de torre que no deja a las negras ninguna jugada útil.**',
    'Now you find it': 'Ahora encuéntrala tú',
    'Two positions. **Spot the zugzwang, then finish it.** Each one ends only when the mate lands.':
      'Dos posiciones. **Detecta el zugzwang y luego remátalo.** Cada una termina solo cuando llega el mate.',
    "Let's go": 'Vamos',
    "**The king can't move at all.** Take away every other piece's safe option too.":
      '**El rey no puede moverse en absoluto.** Quítale también la opción segura a cada una de las otras piezas.',
    "CAN'T MOVE": 'NO SE MUEVE',
    "Not forcing enough. **Find a rook move that takes away the bishop's and the pawn's safe options too.**":
      'No es lo bastante forzante. **Encuentra una jugada de torre que también quite las opciones seguras al alfil y al peón.**',
    '**Every move Black has loses.** Find the mate.':
      '**Cualquier jugada negra pierde.** Encuentra el mate.',
    '**Mate in one.** Look at what Black just gave up.':
      '**Mate en una.** Mira lo que acaban de abandonar las negras.',
    'Not mate. **Look at what Black just gave up.**':
      'No es mate. **Mira lo que acaban de abandonar las negras.**',
    '**Ra6! Zugzwang.** Any bishop move allows Rxa7#, and bxa6 allows b7#.':
      '**¡Ra6! Zugzwang.** Cualquier jugada de alfil permite Rxa7#, y bxa6 permite b7#.',
    "**Mate.** It didn't matter what Black played. **Every move lost the same way.**":
      '**Mate.** Daba igual lo que jugaran las negras. **Todas las jugadas perdían igual.**',
    'Squeeze to mate': 'Aprieta hasta el mate',
    "**White to move.** This one's tricky. **Try it yourself first.** Stuck? Hit **Hint** any time.":
      '**Juegan blancas.** Este tiene truco. **Inténtalo primero tú.** ¿Te atascas? Pulsa **Pista** cuando quieras.',
    '**The pawn on g7 is one square from queening.** What if you promote it, even as a sacrifice?':
      '**El peón de g7 está a una casilla de coronar.** ¿Y si coronas, aunque sea como sacrificio?',
    PROMOTE: 'CORONA',
    'Not yet. **The g7 pawn can promote right now, with check.**':
      'Todavía no. **El peón de g7 puede coronar ya mismo, con jaque.**',
    'Kxg8, forced.': 'Kxg8, forzado.',
    '**Walk your king toward the corner.**':
      '**Lleva tu rey hacia la esquina.**',
    "Keep squeezing. **Bring your king in. There's nowhere to hide.**":
      'Sigue apretando. **Acerca tu rey. No hay dónde esconderse.**',
    'Kh8, the only square left.': 'Kh8, la única casilla que queda.',
    '**One more step. Close the net.**': '**Un paso más. Cierra la red.**',
    'One more step. **Close the net completely.**':
      'Un paso más. **Cierra la red por completo.**',
    "**Zugzwang.** The king can't move, only the e-pawn can.":
      '**Zugzwang.** El rey no puede moverse, solo el peón de e.',
    '**The bishop covers the last square.**':
      '**El alfil cubre la última casilla.**',
    'Finish it. **Bring the bishop to the square that covers every escape.**':
      'Remátalo. **Lleva el alfil a la casilla que cubre todas las huidas.**',
    '**g8=Q+!** A queen sacrifice. **Black has to take.**':
      '**¡g8=Q+!** Un sacrificio de dama. **Las negras tienen que capturar.**',
    '**Ke6.** The king is pushed toward the corner.':
      '**Ke6.** El rey es empujado hacia la esquina.',
    "**Kf7! Pure zugzwang.** Black's king is boxed into the corner.":
      '**¡Kf7! Zugzwang puro.** El rey negro está encerrado en la esquina.',
    "**Bg7#.** You gave up a queen to drag the king into the corner. **Zugzwang doesn't care about material**, only whether the other side has a move that doesn't hurt.":
      '**Bg7#.** Has entregado una dama para arrastrar al rey a la esquina. **Al zugzwang no le importa el material**, solo si el otro bando tiene una jugada que no le haga daño.',
  },
  'l3-d17-pawn-structures': {
    'Pawn Structures: Basics': 'Estructuras de peones: lo básico',
    'Lesson complete.': 'Lección completada.',
    'Center, chain, isolated, doubled, double-isolated, tripled, passed, protected passed, decoy, hanging, backward. **You can name them on sight now.** Next comes what to do with each one.':
      'Centro, cadena, aislado, doblados, doblados y aislados, triplicados, pasado, pasado protegido, señuelo, colgantes, retrasado. **Ahora los reconoces a simple vista.** Lo siguiente es qué hacer con cada uno.',
    'Pawn Structure Types': 'Tipos de estructura de peones',
    'The shape your pawns make **decides what your pieces can do** for the rest of the game. Today: 11 structures, one at a time, then a short quiz.':
      'La forma de tus peones **decide lo que pueden hacer tus piezas** el resto de la partida. Hoy: 11 estructuras, una a una, y luego un test corto.',
    Start: 'Empezar',
    'Pawn center': 'Centro de peones',
    '**Two pawns side by side in the middle**, here d4 and e4. Together they **control c5, d5, e5 and f5.** That is the strongest center you can build. Fewer good squares for the opponent, more for you.':
      '**Dos peones uno al lado del otro en el centro**, aquí d4 y e4. Juntos **controlan c5, d5, e5 y f5.** Es el centro más fuerte que puedes montar. Menos casillas buenas para el rival, más para ti.',
    CENTER: 'CENTRO',
    'Pawn chain': 'Cadena de peones',
    '**Pawns on a diagonal, each one protecting the pawn in front.** f2 guards e3, e3 guards d4, d4 guards c5. Very hard to break through the middle. **The weak link is the base, f2:** nobody protects it. Attacking a chain? **Aim at the base.**':
      '**Peones en diagonal, cada uno protegiendo al de delante.** f2 protege e3, e3 protege d4, d4 protege c5. Muy difícil de romper por el medio. **El eslabón débil es la base, f2:** nadie la protege. ¿Vas a atacar una cadena? **Apunta a la base.**',
    BASE: 'BASE',
    'Isolated pawn': 'Peón aislado',
    "**No friendly pawn on either neighboring file.** Nothing on c, nothing on e, so **no pawn can ever protect d4.** Only pieces can, and pieces hate babysitting. Not fatal. **A long-term weakness you'll be watching all game.**":
      '**Ningún peón propio en las columnas vecinas.** Nada en c, nada en e, así que **ningún peón podrá proteger nunca d4.** Solo pueden hacerlo las piezas, y a las piezas no les gusta hacer de niñera. No es fatal. **Es una debilidad a largo plazo que vigilarás toda la partida.**',
    Understood: 'Entendido',
    ISOLATED: 'AISLADO',
    'Doubled pawns': 'Peones doblados',
    "**Two pawns of the same color on one file**, here c4 and c3. Could go either way. They can cover extra squares. **They're also slow, can't protect each other, and make easy targets.** Don't create them for no reason. Don't panic when you get them.":
      '**Dos peones del mismo color en una columna**, aquí c4 y c3. Puede salir bien o mal. Pueden cubrir casillas de más. **También son lentos, no se protegen entre sí y son objetivos fáciles.** No los crees sin motivo. No te asustes cuando los tengas.',
    Onward: 'Adelante',
    DOUBLED: 'DOBLADAS',
    'Double-isolated pawns': 'Peones doblados y aislados',
    '**Doubled and isolated at once.** d4 and d3, with nothing on c or e to help. Slow, easy to hit, and **they can never form a chain.** As pawn weaknesses go, this is close to the worst.':
      '**Doblados y aislados a la vez.** d4 y d3, sin nada en c ni en e que ayude. Lentos, fáciles de atacar, y **nunca pueden formar una cadena.** Entre las debilidades de peones, esta es de las peores.',
    'Tripled pawns': 'Peones triplicados',
    '**Three pawns on one file.** Same problem as doubled pawns, only bigger. **Three pawns that could cover three files, stuck fighting over one.** You will rarely see it. When you do, **that file is a target for the rest of the game.**':
      '**Tres peones en una columna.** El mismo problema que los peones doblados, pero mayor. **Tres peones que podrían cubrir tres columnas, atascados peleándose por una.** Lo verás pocas veces. Cuando lo veas, **esa columna es un objetivo el resto de la partida.**',
    Noted: 'Anotado',
    TRIPLED: 'TRIPLICADOS',
    'Passed pawn': 'Peón pasado',
    "**No enemy pawn ahead of it, on its own file or the files next to it.** Only the king or pieces can stop it. **Black's a6 and White's g3 are both passed.** c3 and d3 are not: d6 blocks d3 and covers c5. **The closer a passed pawn gets to queening, the more it's worth.**":
      '**Ningún peón enemigo por delante, ni en su columna ni en las vecinas.** Solo el rey o las piezas pueden pararlo. **El a6 negro y el g3 blanco son pasados.** c3 y d3 no: d6 bloquea d3 y cubre c5. **Cuanto más cerca está de coronar, más vale un peón pasado.**',
    PASSED: 'PASADO',
    'Protected passed pawn': 'Peón pasado protegido',
    '**The strongest pawn there is.** d5 is passed: nothing stops it on the way to d1. **And c6 protects it.** A free road plus a bodyguard. **It does its job just standing there.** Push it when the moment is right, not before.':
      '**El peón más fuerte que existe.** d5 es pasado: nada lo para en su camino hasta d1. **Y c6 lo protege.** Camino libre más guardaespaldas. **Hace su trabajo solo con estar ahí.** Avánzalo cuando llegue el momento, no antes.',
    Clear: 'Claro',
    PROTECTED: 'PROTEGIDO',
    'Decoy pawn': 'Peón señuelo',
    "**A passed pawn far away from the other pawns**, like a3 here. The opponent can't ignore it, or it queens. **So their king has to go chase it**, far from where the real fight is. Often the pawn falls anyway. **The win is what their king left behind.**":
      '**Un peón pasado lejos de los demás peones**, como a3 aquí. El rival no puede ignorarlo, o corona. **Así que su rey tiene que ir a perseguirlo**, lejos de donde está la lucha de verdad. A menudo el peón cae igualmente. **La victoria está en lo que su rey ha dejado atrás.**',
    DECOY: 'SEÑUELO',
    'Hanging pawns': 'Peones colgantes',
    '**Two pawns side by side, no friendly pawns on the files next to them.** c4 and d4, nothing on b or e. **They can be a strength or a weakness.** They grab central space and can push together. They can also become two fixed targets. **For now, just recognize them.** When they are good and when they are bad comes in a later lesson.':
      '**Dos peones uno al lado del otro, sin peones propios en las columnas vecinas.** c4 y d4, nada en b ni en e. **Pueden ser una fortaleza o una debilidad.** Ganan espacio central y pueden avanzar juntos. También pueden convertirse en dos objetivos fijos. **De momento, solo aprende a reconocerlos.** Cuándo son buenos y cuándo malos lo verás en una lección posterior.',
    HANGING: 'COLGANTES',
    'Backward pawn': 'Peón retrasado',
    "**A pawn left behind by its neighbor.** d4 is behind c5, and no pawn can protect it anymore. **The square in front, d5, is covered by Black's c6 pawn**, so pushing just loses it. **A fixed target that can't move forward.**":
      '**Un peón que su vecino ha dejado atrás.** d4 está detrás de c5, y ya ningún peón puede protegerlo. **La casilla de delante, d5, la cubre el peón negro de c6**, así que avanzar solo lo pierde. **Un objetivo fijo que no puede avanzar.**',
    "Let's go": 'Vamos',
    BACKWARD: 'RETRASADO',
    'NO GO': 'PROHIBIDO',
    'Name it': 'Ponle nombre',
    '**Name this structure.** Pick the most precise name.':
      '**Ponle nombre a esta estructura.** Elige el nombre más preciso.',
    '**Pawn center.** Two pawns side by side in the middle, controlling four central squares.':
      '**Centro de peones.** Dos peones uno al lado del otro en el centro, controlando cuatro casillas centrales.',
    "That's a **pawn center.** Giveaway: **two pawns side by side** on d4 and e4, not on a diagonal.":
      'Es un **centro de peones.** La pista: **dos peones uno al lado del otro** en d4 y e4, no en diagonal.',
    '**Pawn chain.** A diagonal of pawns, each protecting the one in front. The base is the weak link.':
      '**Cadena de peones.** Una diagonal de peones, cada uno protegiendo al de delante. La base es el eslabón débil.',
    "That's a **pawn chain.** Giveaway: **one diagonal line**, each pawn protecting the next.":
      'Es una **cadena de peones.** La pista: **una sola línea diagonal**, cada peón protegiendo al siguiente.',
    '**Isolated pawn.** No friendly pawn on either neighboring file, so only pieces can defend it.':
      '**Peón aislado.** Ningún peón propio en las columnas vecinas, así que solo las piezas pueden defenderlo.',
    "That's an **isolated pawn.** Giveaway: **the c-file and e-file are empty**, so no pawn can ever protect d4.":
      'Es un **peón aislado.** La pista: **las columnas c y e están vacías**, así que ningún peón podrá proteger nunca d4.',
    '**Doubled pawns.** Two pawns of the same color on one file.':
      '**Peones doblados.** Dos peones del mismo color en una columna.',
    "That's **doubled pawns.** Giveaway: **two pawns on the c-file**, and b2 next to them, so they're not isolated.":
      'Son **peones doblados.** La pista: **dos peones en la columna c**, y b2 al lado, así que no están aislados.',
    '**Double-isolated pawns.** Doubled, with no friendly pawns on the files next to them.':
      '**Peones doblados y aislados.** Doblados, sin peones propios en las columnas vecinas.',
    "That's **double-isolated pawns.** Giveaway: **two pawns on the d-file and nothing on c or e.** Doubled and isolated at once.":
      'Son **peones doblados y aislados.** La pista: **dos peones en la columna d y nada en c ni en e.** Doblados y aislados a la vez.',
    '**Tripled pawns.** Three pawns of the same color on one file.':
      '**Peones triplicados.** Tres peones del mismo color en una columna.',
    "That's **tripled pawns.** Giveaway: **count them. Three pawns on the d-file**, not two.":
      'Son **peones triplicados.** La pista: **cuéntalos. Tres peones en la columna d**, no dos.',
    '**Passed pawns.** a6 and g3 have no enemy pawn ahead of them on their own file or the files next to it.':
      '**Peones pasados.** a6 y g3 no tienen ningún peón enemigo por delante, ni en su columna ni en las vecinas.',
    "That's **passed pawns.** Giveaway: **a6 and g3 have a free road**, and no pawn protects either of them.":
      'Son **peones pasados.** La pista: **a6 y g3 tienen el camino libre**, y ningún peón protege a ninguno de los dos.',
    '**Protected passed pawn.** d5 has a free road to d1, and c6 guards it.':
      '**Peón pasado protegido.** d5 tiene el camino libre hasta d1, y c6 lo protege.',
    "That's a **protected passed pawn.** Giveaway: d5 is passed **and c6 protects it.** That makes it more than just passed.":
      'Es un **peón pasado protegido.** La pista: d5 es pasado **y c6 lo protege.** Eso lo hace más que solo pasado.',
    '**Decoy pawn.** A passed pawn far from the rest, there to drag the enemy king away.':
      '**Peón señuelo.** Un peón pasado lejos de los demás, que está ahí para alejar al rey enemigo.',
    "That's a **decoy pawn.** Giveaway: **a3 is alone on the other wing**, far from every other pawn, with nothing protecting it.":
      'Es un **peón señuelo.** La pista: **a3 está solo en el otro flanco**, lejos de todos los demás peones, sin nada que lo proteja.',
    '**Hanging pawns.** Two pawns side by side with no friendly pawns on the files next to them.':
      '**Peones colgantes.** Dos peones uno al lado del otro, sin peones propios en las columnas vecinas.',
    "That's **hanging pawns.** Giveaway: **c4 and d4 side by side, nothing on b or e** to support them.":
      'Son **peones colgantes.** La pista: **c4 y d4 uno al lado del otro, nada en b ni en e** que los apoye.',
    '**Backward pawn.** Left behind by its neighbor, with the square in front covered by an enemy pawn.':
      '**Peón retrasado.** Su vecino lo ha dejado atrás, y la casilla de delante la cubre un peón enemigo.',
    "That's a **backward pawn**, not isolated. Giveaway: **c5 is right next to it**, already past it, and Black's c6 covers d5.":
      'Es un **peón retrasado**, no aislado. La pista: **c5 está justo a su lado**, ya ha pasado por delante, y el c6 negro cubre d5.',
  },
  'l3-d18-opening-principles': {
    'Opening Principles': 'Principios de apertura',
    'Lesson complete.': 'Lección completada.',
    "Develop with purpose, fight for the center, get your king safe, **and don't move the same piece twice without a reason, especially the queen.** Break those rules and nobody needs a trick to punish you. **The position does it.**":
      'Desarrolla con un propósito, lucha por el centro, pon a salvo a tu rey **y no muevas la misma pieza dos veces sin motivo, sobre todo la dama.** Si rompes esas reglas, nadie necesita ningún truco para castigarte. **Lo hace la posición.**',
    'The four rules': 'Las cuatro reglas',
    'No new opening today. **Two games: one side follows the rules, the other breaks them.** Every move gets a verdict.':
      'Hoy no hay apertura nueva. **Dos partidas: un bando sigue las reglas, el otro las rompe.** Cada jugada recibe un veredicto.',
    'Control the center': 'Controlar el centro',
    'Develop your pieces fast': 'Desarrolla tus piezas rápido',
    'Get your king safe': 'Pon a salvo a tu rey',
    "Don't waste moves": 'No malgastes jugadas',
    Start: 'Empezar',
    '1.e4': '1.e4',
    '**Good.** Grabs a central square on move one and **opens lines for the bishop and the queen.** The most principled first move there is.':
      '**Buena.** Toma una casilla central en la primera jugada y **abre líneas para el alfil y la dama.** La primera jugada más fiel a los principios que existe.',
    GOOD: 'BUENO',
    '1...e5': '1...e5',
    '**Good.** Black claims the center right back. **Equal and balanced.**':
      '**Buena.** Las negras reclaman el centro de inmediato. **Igualado y equilibrado.**',
    '2.Nf3': '2.Nf3',
    '**Good.** A piece comes out **with a threat:** e5 is attacked. Develop with purpose.':
      '**Buena.** Sale una pieza **con una amenaza:** e5 está atacado. Desarrolla con un propósito.',
    '2...d6': '2...d6',
    '**Mistake.** It defends e5 **with a pawn instead of a piece.** Nc6 or Nf6 do the same job and develop. **Still zero black pieces out.**':
      '**Error.** Defiende e5 **con un peón en vez de con una pieza.** Nc6 o Nf6 hacen el mismo trabajo y desarrollan. **Todavía ninguna pieza negra fuera.**',
    MISTAKE: 'ERROR',
    '3.Bc4': '3.Bc4',
    '**Good.** Second piece out, on its best diagonal, **aimed at f7.** Right now only the king defends that square.':
      '**Buena.** Segunda pieza fuera, en su mejor diagonal, **apuntando a f7.** Ahora mismo solo el rey defiende esa casilla.',
    WEAK: 'DÉBIL',
    '3...Be7': '3...Be7',
    "**Passive.** A piece is out, finally. **On a square that attacks nothing.** Black is already a tempo behind, and this doesn't close the gap.":
      '**Pasiva.** Por fin sale una pieza. **A una casilla que no ataca nada.** Las negras ya van un tiempo por detrás, y esto no reduce la distancia.',
    PASSIVE: 'PASIVA',
    '4.O-O': '4.O-O',
    '**Good.** King safe, **castled before the center opens.**':
      '**Buena.** Rey a salvo, **enrocado antes de que se abra el centro.**',
    '4...h6': '4...h6',
    '**Mistake.** It stops Ng5. **The e7 bishop already covers g5.** Both knights still at home, king still in the center. **Second wasted pawn move.**':
      '**Error.** Impide Ng5. **El alfil de e7 ya cubre g5.** Los dos caballos todavía en casa, el rey todavía en el centro. **Segunda jugada de peón malgastada.**',
    '5.d4': '5.d4',
    "**Good.** Ahead in development, **White opens the center now**, while Black's pieces are still at home.":
      '**Buena.** Por delante en desarrollo, **las blancas abren ahora el centro**, mientras las piezas negras siguen en casa.',
    '5...a6': '5...a6',
    '**Mistake, the clearest one yet.** Nothing is aimed at b5. **Three pawn moves: d6, h6, a6.** Zero knights out, king still on e8.':
      '**Error, el más claro hasta ahora.** Nada apunta a b5. **Tres jugadas de peón: d6, h6, a6.** Ningún caballo fuera, el rey todavía en e8.',
    '6.dxe5': '6.dxe5',
    '**Good.** The center opens **exactly when the lead in development hurts most.**':
      '**Buena.** El centro se abre **justo cuando más duele la ventaja en desarrollo.**',
    '6...dxe5': '6...dxe5',
    "**Forced.** The natural recapture. **The center is wide open now**, and Black's king is still on e8.":
      '**Forzada.** La recaptura natural. **Ahora el centro está completamente abierto**, y el rey negro sigue en e8.',
    FORCED: 'FORZADA',
    '7.Qxd8+': '7.Qxd8+',
    '**Good.** Queens come off with check. **Black has to recapture on d8**, and after that nothing defends e5.':
      '**Buena.** Se cambian las damas con jaque. **Las negras tienen que recapturar en d8**, y después nada defiende e5.',
    '7...Kxd8': '7...Kxd8',
    '**Mistake.** Bxd8 was there, and it kept castling rights. **Kxd8 gives them up for good.** The king is stuck in the middle of an open board.':
      '**Error.** Bxd8 estaba ahí y conservaba el derecho a enrocar. **Kxd8 lo pierde para siempre.** El rey queda atascado en medio de un tablero abierto.',
    'Your move': 'Tu jugada',
    '**Your move.** Good play from you, bad play from Black. **Now grab your gift.** Stuck? Tap **Hint**.':
      '**Te toca.** Buen juego tuyo, mal juego de las negras. **Ahora recoge tu regalo.** ¿Te atascas? Pulsa **Pista**.',
    '**e5 has no defender left.** Take it.':
      '**A e5 no le queda ningún defensor.** Captúralo.',
    'Not that. **e5 has no defender left.**':
      'Eso no. **A e5 no le queda ningún defensor.**',
    '+1 PAWN': '+1 PEÓN',
    '**Nxe5.** A free pawn. **And Nxf7+ is coming next**, forking king and rook.':
      '**Nxe5.** Un peón gratis. **Y luego viene Nxf7+**, con ataque doble al rey y la torre.',
    Verdict: 'Veredicto',
    '**White was winning before move 10.** No trick, just the rules: **pieces out with purpose** (Nf3 with a threat, Bc4 on its best diagonal), **the center opened at the right moment** (d4, dxe5), **the king safe early** (O-O). Black spent three moves on pawns (d6, h6, a6) and paid: **a pawn down, no castling, king stuck in the center.**':
      '**Las blancas estaban ganando antes de la jugada 10.** Ningún truco, solo las reglas: **piezas fuera con un propósito** (Nf3 con amenaza, Bc4 en su mejor diagonal), **el centro abierto en el momento justo** (d4, dxe5), **el rey a salvo pronto** (O-O). Las negras gastaron tres jugadas en peones (d6, h6, a6) y lo pagaron: **un peón menos, sin enroque, rey atascado en el centro.**',
    'NO CASTLING': 'SIN ENROQUE',
    '1.d4': '1.d4',
    '**Good.** Center control, and **the c1 bishop gets a line.**':
      '**Buena.** Control del centro, y **el alfil de c1 gana una línea.**',
    'Now the colors flip': 'Ahora se invierten los colores',
    'This time **Black plays by the rules.** White wastes moves on pawns and the queen. **Watch who pays for it.**':
      'Esta vez **las negras juegan según las reglas.** Las blancas malgastan jugadas en peones y en la dama. **Mira quién lo paga.**',
    "Let's go": 'Vamos',
    '1...d5': '1...d5',
    '**Good.** Black meets the center head-on. **Balanced.**':
      '**Buena.** Las negras se plantan en el centro. **Equilibrado.**',
    '2.f3': '2.f3',
    "**Mistake.** No piece out, no fight for the center, **and it takes f3, the knight's best square.** It also loosens the squares around White's king.":
      '**Error.** Ninguna pieza fuera, ninguna lucha por el centro, **y ocupa f3, la mejor casilla del caballo.** Además debilita las casillas alrededor del rey blanco.',
    '2...Nf6': '2...Nf6',
    '**Good.** A knight toward the center on move 2. **Black is already playing the better chess.**':
      '**Buena.** Un caballo hacia el centro en la jugada 2. **Las negras ya están jugando mejor al ajedrez.**',
    '3.Bg5': '3.Bg5',
    '**Okay.** The bishop develops. Not bad.':
      '**Aceptable.** El alfil se desarrolla. No está mal.',
    '3...e6': '3...e6',
    '**Good.** A solid center **and a way out for the f8 bishop.** The knight is pinned now, and Be7 can break that any time.':
      '**Buena.** Un centro sólido **y una salida para el alfil de f8.** El caballo está clavado ahora, y Be7 puede deshacerlo cuando quiera.',
    '4.Bh4': '4.Bh4',
    "**Passive.** The pin stays. **Same bishop, second move**, while the g1 knight and the king haven't moved.":
      '**Pasiva.** La clavada sigue. **El mismo alfil, segunda jugada**, mientras el caballo de g1 y el rey no se han movido.',
    '4...c5': '4...c5',
    "**Good, and sharp.** Black hits White's center **instead of developing quietly.**":
      '**Buena, y afilada.** Las negras golpean el centro blanco **en vez de desarrollar tranquilamente.**',
    '5.c3': '5.c3',
    '**OK.** It connects the pawns: c3 supports d4.':
      '**Correcta.** Une los peones: c3 apoya d4.',
    '5...Nc6': '5...Nc6',
    '**Good.** Second knight out, **more pressure on d4.** Black has two pieces out, White has one.':
      '**Buena.** Segundo caballo fuera, **más presión sobre d4.** Las negras tienen dos piezas fuera, las blancas una.',
    '6.Qa4': '6.Qa4',
    '**Mistake, a classic one.** The queen comes out with one minor piece developed and the king in the center. **Every hit on the queen is a free tempo for Black.**':
      '**Error, un clásico.** La dama sale con una sola pieza menor desarrollada y el rey en el centro. **Cada golpe a la dama es un tiempo gratis para las negras.**',
    '6...cxd4': '6...cxd4',
    '**Good.** Black settles the center on its own terms **and opens the c-file** for a rook later.':
      '**Buena.** Las negras resuelven el centro en sus términos **y abren la columna c** para una torre más adelante.',
    '7.cxd4': '7.cxd4',
    '**Forced.** The natural recapture. **d4 is loose now**, and White still has one piece out.':
      '**Forzada.** La recaptura natural. **Ahora d4 está suelto**, y las blancas siguen con una sola pieza fuera.',
    '7...Qb6': '7...Qb6',
    '**Excellent.** Develop with a threat, in its purest form: **the queen hits b2 and d4 at once.**':
      '**Excelente.** Desarrollar con amenaza, en estado puro: **la dama ataca b2 y d4 a la vez.**',
    'DOUBLE ATTACK': 'ATAQUE DOBLE',
    '8.Qc2': '8.Qc2',
    "**Mistake.** The queen's second move. It covers b2. **d4 is still loose**, and the g1 knight, the f1 bishop and the king haven't moved.":
      '**Error.** Segunda jugada de la dama. Cubre b2. **d4 sigue suelto**, y el caballo de g1, el alfil de f1 y el rey no se han movido.',
    "**Your move.** White's queen just walked away from d4. **Take what's loose.** Stuck? Tap **Hint**.":
      '**Te toca.** La dama blanca acaba de alejarse de d4. **Captura lo que está suelto.** ¿Te atascas? Pulsa **Pista**.',
    '**d4 is loose.** Take it with a piece that also hits the queen.':
      '**d4 está suelto.** Captúralo con una pieza que además ataque a la dama.',
    'Not that. **d4 is loose.** Take it.':
      'Eso no. **d4 está suelto.** Captúralo.',
    "Qxd4 wins the pawn too. **Nxd4 is stronger: the knight also hits White's queen.**":
      'Qxd4 también gana el peón. **Nxd4 es más fuerte: el caballo además ataca a la dama blanca.**',
    '**Nxd4. Black cashes in.** A pawn up, **the knight hits the queen**, and nothing White has attacks d4.':
      '**Nxd4. Las negras cobran.** Un peón de más, **el caballo ataca a la dama**, y nada de las blancas ataca d4.',
    '9.Qc1': '9.Qc1',
    "**Mistake.** The queen's third move, **almost back where it started.** Still no castling, one minor piece out, a pawn down.":
      '**Error.** Tercera jugada de la dama, **casi de vuelta al punto de partida.** Todavía sin enrocar, una pieza menor fuera y un peón de menos.',
    '9...Bc5': '9...Bc5',
    '**Good.** The last bishop comes out **and backs up the knight on d4.** More pressure while White is still untangling.':
      '**Buena.** Sale el último alfil **y respalda al caballo de d4.** Más presión mientras las blancas siguen desenredándose.',
    '10.Nc3': '10.Nc3',
    'A second piece out, **on move 10.** No castling, a pawn down, and the knight on d4 still untouched.':
      'Una segunda pieza fuera, **en la jugada 10.** Sin enroque, un peón de menos, y el caballo de d4 sigue intacto.',
    '10...Bd7': '10...Bd7',
    '**Good.** Development done. **Black can castle on either side** whenever it wants. Not one wasted move.':
      '**Buena.** Desarrollo terminado. **Las negras pueden enrocar por cualquier lado** cuando quieran. Ni una jugada malgastada.',
    '**Same story, colors flipped.** Black played every move with a purpose: **hit the center** (c5), **develop with threats** (Qb6 on two pawns), **never move a piece twice for nothing.** White wasted a move on f3 and three on the queen (Qa4, Qc2, Qc1). **Result: a pawn down, king still in the center, and a black knight on d4 that nothing attacks.**':
      '**La misma historia, con los colores invertidos.** Las negras han jugado cada jugada con un propósito: **golpear el centro** (c5), **desarrollar con amenazas** (Qb6 sobre dos peones), **no mover nunca dos veces una pieza por nada.** Las blancas malgastaron una jugada en f3 y tres en la dama (Qa4, Qc2, Qc1). **Resultado: un peón de menos, el rey todavía en el centro y un caballo negro en d4 que nada ataca.**',
    Finish: 'Terminar',
    '3 QUEEN MOVES': '3 JUGADAS DE DAMA',
  },
  'l3-d19-intermezzo': {
    Intermezzo: 'Jugada intermedia',
    'Lesson complete.': 'Lección completada.',
    "Before the obvious move, a recapture, a trade, a hanging piece, **ask if there's a forcing move first.** They have to answer it. **By the time they do, there's more on the board for you.**":
      'Antes de la jugada obvia, sea una recaptura, un cambio o una pieza colgada, **pregúntate si antes hay una jugada forzante.** Tienen que responderla. **Cuando lo hagan, habrá más en el tablero para ti.**',
    'The in-between move': 'La jugada intermedia',
    "There's always a move that looks obvious: a recapture, a trade, a hanging piece. **Before you play it, ask if there's a stronger move right now**, one your opponent has to answer first. That's the **intermezzo**, the in-between move. Check is the most common one. **Any big enough threat works.** Play that first. Collect the rest after.":
      'Siempre hay una jugada que parece obvia: una recaptura, un cambio, una pieza colgada. **Antes de hacerla, pregúntate si ahora mismo hay una jugada más fuerte**, una que el rival tenga que responder primero. Esa es la **jugada intermedia**. El jaque es la más habitual. **Cualquier amenaza lo bastante grande sirve.** Juégala primero. Cobra el resto después.',
    "There's always an **obvious move**. A recapture. A trade. A hanging piece.":
      'Siempre hay una **jugada obvia**. Una recaptura. Un cambio. Una pieza colgada.',
    '**Before you play it, look for a stronger move.** One they have to answer first.':
      '**Antes de hacerla, busca una jugada más fuerte.** Una que tengan que responder primero.',
    "That's the **intermezzo**. Usually a check. **Play it first. Collect the rest after.**":
      'Esa es la **jugada intermedia**. Normalmente un jaque. **Juégala primero. Cobra el resto después.**',
    'Go!': '¡Vamos!',
    'Worked example': 'Ejemplo comentado',
    'Watch this one first. **The rooks on d8 and f8 face each other.** Rxd8 is right there. **Before you take it, look for a check:** Nxf3+ takes a rook with check. Follow the arrow.':
      'Mira este primero. **Las torres de d8 y f8 están frente a frente.** Rxd8 está ahí mismo. **Antes de capturar, busca un jaque:** Nxf3+ se lleva una torre con jaque. Sigue la flecha.',
    PRIZE: 'PREMIO',
    LATER: 'DESPUÉS',
    'Follow the arrow: **Nxf3+.**': 'Sigue la flecha: **Nxf3+.**',
    "Not yet. **The rook trade isn't going anywhere.** Check first: **Nxf3+.**":
      'Todavía no. **El cambio de torres no se va a ir a ninguna parte.** Primero el jaque: **Nxf3+.**',
    '**White has to answer the check.** Nothing else matters to them right now.':
      '**Las blancas tienen que responder al jaque.** Ahora mismo no les importa nada más.',
    '**Now take the rook on d8.**': '**Ahora captura la torre de d8.**',
    '**Rxd8.** The second rook is still there.':
      '**Rxd8.** La segunda torre sigue ahí.',
    'That wins one rook. **Check first and you get both.** Follow the arrow: **Nxf3+.**':
      'Eso gana una torre. **Primero el jaque y te llevas las dos.** Sigue la flecha: **Nxf3+.**',
    CHECK: 'JAQUE',
    'PRIZE!': '¡PREMIO!',
    '**Nxf3+!** A whole rook, **with check.**':
      '**¡Nxf3+!** Una torre entera, **con jaque.**',
    '**Rxd8.** Two rooks instead of one. **Rxd8 right away wins one rook. Check first got you both.** Your turn from here.':
      '**Rxd8.** Dos torres en vez de una. **Rxd8 directamente gana una torre. El jaque primero te ha dado las dos.** A partir de aquí, te toca a ti.',
    'The queen can wait': 'La dama puede esperar',
    "**Black to move.** White's queen on d7 is hanging. **Tempting. Don't grab it yet.** There's something better first.":
      '**Juegan negras.** La dama blanca de d7 está colgada. **Es tentador. No la captures todavía.** Antes hay algo mejor.',
    '**A check hides here. The queen can wait.**':
      '**Aquí se esconde un jaque. La dama puede esperar.**',
    '**Look for a check first.** It wins material on its own.':
      '**Busca primero un jaque.** Gana material por sí solo.',
    '**White has to answer the check.** No time to save the queen.':
      '**Las blancas tienen que responder al jaque.** No hay tiempo para salvar la dama.',
    '**Now the queen.**': '**Ahora la dama.**',
    '**Take the queen now.**': '**Captura ahora la dama.**',
    'That wins the queen. **Check first: White never gets a move to save her**, and you take a rook on the way.':
      'Eso gana la dama. **Primero el jaque: las blancas nunca tienen una jugada para salvarla**, y te llevas una torre por el camino.',
    '**Nxf3+!** A free rook, **with check.**':
      '**¡Nxf3+!** Una torre gratis, **con jaque.**',
    '**Nxd7.** A rook and a queen. **Grab the queen first and you only get the queen.**':
      '**Nxd7.** Una torre y una dama. **Si capturas primero la dama, solo te llevas la dama.**',
    'Bigger than a capture': 'Más grande que una captura',
    "**Black to move.** dxe5 takes White's queen right now. **Make sure it's the best move.** Is there something that wins more?":
      '**Juegan negras.** dxe5 se lleva ahora mismo la dama blanca. **Asegúrate de que es la mejor jugada.** ¿Hay algo que gane más?',
    '**Not a capture. A mate threat.** Look at g2.':
      '**No es una captura. Es una amenaza de mate.** Mira g2.',
    'MATE?': '¿MATE?',
    'Not that. **Find a move that threatens mate.**':
      'Eso no. **Encuentra una jugada que amenace mate.**',
    "**Qxf4.** White's best try: grab the knight before **Qxg2#** lands.":
      '**Qxf4.** El mejor intento de las blancas: llevarse el caballo antes de que llegue **Qxg2#**.',
    "**White's queen just walked into your queen's path.**":
      '**La dama blanca se acaba de meter en el camino de tu dama.**',
    '**Take the queen.**': '**Captura la dama.**',
    'Careful. **dxe5 opens the d-file onto your own queen**, and Rxd7 takes her right back. **Find a mate threat first.**':
      'Cuidado. **dxe5 abre la columna d hacia tu propia dama**, y Rxd7 la recupera. **Busca primero una amenaza de mate.**',
    '**Qg4!** Threatens **Qxg2#.**': '**¡Qg4!** Amenaza **Qxg2#.**',
    '**Qxf4.** A queen for a knight. **dxe5 looked like it won a queen. It only traded one.**':
      '**Qxf4.** Una dama por un caballo. **dxe5 parecía ganar una dama. Solo la cambiaba.**',
    'Remove the defender': 'Elimina al defensor',
    "**White to move.** Your rook on c3 and Black's rook on c4 attack each other. **Something quietly defends Black's rook.** Deal with that first.":
      '**Juegan blancas.** Tu torre de c3 y la torre negra de c4 se atacan entre sí. **Algo defiende en silencio la torre negra.** Encárgate de eso primero.',
    '**This knight is the only thing defending c4.**':
      '**Este caballo es lo único que defiende c4.**',
    DEFENDER: 'DEFENSOR',
    '**Attack the defender, not the rook.**':
      '**Ataca al defensor, no a la torre.**',
    "Rxc3. **Black takes your rook.** Don't recapture on autopilot.":
      'Rxc3. **Las negras capturan tu torre.** No recaptures con el piloto automático.',
    '**Your rook on d6 hangs to the c7 pawn.** Get it out, with check.':
      '**Tu torre de d6 está colgada ante el peón de c7.** Sácala de ahí, con jaque.',
    HANGING: 'COLGANTES',
    '**Save the d6 rook first, with check.**':
      '**Salva primero la torre de d6, con jaque.**',
    'Kg7, forced.': 'Kg7, forzado.',
    '**Now take the rook back.**': '**Ahora recupera la torre.**',
    '**Recapture on c3.**': '**Recaptura en c3.**',
    "That's an even trade. **Nxc4 takes back and nothing's gained.** Hit the defender, not the rook.":
      'Eso es un cambio igualado. **Nxc4 recaptura y no se gana nada.** Ataca al defensor, no a la torre.',
    '**Then cxd6 takes your other rook.** Another in-between move first: **save the d6 rook with check.**':
      '**Entonces cxd6 se lleva tu otra torre.** Antes, otra jugada intermedia: **salva la torre de d6 con jaque.**',
    '**Rxd6!** The defender goes first.': '**¡Rxd6!** El defensor cae primero.',
    '**Rd8+!** A second intermezzo. **The rook escapes with check.**':
      '**¡Rd8+!** Una segunda jugada intermedia. **La torre escapa con jaque.**',
    '**bxc3.** A knight up. **Two in-between moves in one combination.** Trading on c4 right away wins nothing.':
      '**bxc3.** Un caballo de más. **Dos jugadas intermedias en una sola combinación.** Cambiar en c4 directamente no gana nada.',
    'Check your own pieces': 'Revisa tus propias piezas',
    "**White to move.** Black's knight on a5 hangs to your bishop. **Before you take it, check what happens to your own queen.**":
      '**Juegan blancas.** El caballo negro de a5 está colgado ante tu alfil. **Antes de capturarlo, revisa qué le pasa a tu propia dama.**',
    '**Your bishop on c3 is shielding your queen.** Move it and Bxa1 follows.':
      '**Tu alfil de c3 está tapando a tu dama.** Muévelo y llega Bxa1.',
    'IN DANGER': 'EN PELIGRO',
    '**Get your queen off that diagonal, with check.**':
      '**Saca tu dama de esa diagonal, con jaque.**',
    'Qf7. **Black blocks and offers a trade.**':
      'Qf7. **Las negras tapan y ofrecen un cambio.**',
    '**Trade queens.**': '**Cambia las damas.**',
    '**Take the queen on f7.**': '**Captura la dama de f7.**',
    'Kxf7.': 'Kxf7.',
    '**Now the knight is free.**': '**Ahora el caballo está gratis.**',
    '**Take the knight now.**': '**Captura ahora el caballo.**',
    'Careful. **Bxa5 opens the long diagonal and Bxa1 takes your queen.** Get the queen out first, with check.':
      'Cuidado. **Bxa5 abre la gran diagonal y Bxa1 se lleva tu dama.** Saca primero la dama, con jaque.',
    '**Qf1+!** The queen leaves the diagonal, **with check.**':
      '**¡Qf1+!** La dama sale de la diagonal, **con jaque.**',
    "**Bxa5.** Now it's free. **The knight hung all along. Your queen hung the moment you took it.** Check your own pieces before you cash in.":
      '**Bxa5.** Ahora está gratis. **El caballo estuvo colgado todo el tiempo. Tu dama quedaba colgada en cuanto lo capturabas.** Revisa tus propias piezas antes de cobrar.',
  },
  'l3-d20-epaulette-mate': {
    'Epaulette Mate': 'Mate de las charreteras',
    'Lesson complete.': 'Lección completada.',
    "Epaulette mate: **the king's own pieces sit on both sides of it on the back rank**, and they block its way out. **Check from the front, cover what's left, it's over.**":
      'Mate de las charreteras: **las propias piezas del rey están a sus dos lados en la última fila**, y le bloquean la salida. **Jaque de frente, cubre lo que queda, y se acabó.**',
    'Epaulette mate': 'Mate de las charreteras',
    "You know a king trapped by its own pawns. **Now meet one trapped by its own rooks.** A king on the back rank with a rook on each side is wearing **epaulettes**, and it can't step sideways onto either one.":
      'Ya conoces a un rey atrapado por sus propios peones. **Ahora conoce a uno atrapado por sus propias torres.** Un rey en la última fila con una torre a cada lado lleva **charreteras**, y no puede moverse de lado a ninguna de las dos.',
    Start: 'Empezar',
    'What it looks like': 'Cómo se ve',
    "**Look at the king's own rooks first.** f8 and h8 aren't protecting it. **They box it in, like epaulettes on its shoulders.** The rook on e7 covers f7, g7 and h7. So the check from g6 leaves nowhere to go. **That's an Epaulette mate.**":
      '**Mira primero las propias torres del rey.** f8 y h8 no lo protegen. **Lo encierran, como charreteras en los hombros.** La torre de e7 cubre f7, g7 y h7. Así que el jaque desde g6 no deja adónde ir. **Eso es un mate de las charreteras.**',
    KING: 'REY',
    EPAULETTE: 'CHARRETERA',
    COVERED: 'CUBIERTA',
    'Mate in 2': 'Mate en 2',
    '**White to move. Mate in 2.** The king is already boxed in by its own rooks on f8 and h8. **Find the queen move that forces its hand.**':
      '**Juegan blancas. Mate en 2.** El rey ya está encerrado por sus propias torres en f8 y h8. **Encuentra la jugada de dama que lo obliga.**',
    'Now you find it': 'Ahora encuéntrala tú',
    'Five real Epaulette mates, all mate in 2. **Each one ends only when the mate lands.** Hints are there if you need them.':
      'Cinco mates de las charreteras reales, todos mate en 2. **Cada uno termina solo cuando llega el mate.** Tienes pistas si las necesitas.',
    "Let's go": 'Vamos',
    '**No sideways escape.** Look for a capture with check on the g-file.':
      '**No hay escape lateral.** Busca una captura con jaque en la columna g.',
    'OWN ROOK': 'TORRE PROPIA',
    'Not forcing enough. **Look for a queen capture with check on the g-file.**':
      'No es lo bastante forzante. **Busca una captura de dama con jaque en la columna g.**',
    'hxg6, the only legal move.': 'hxg6, la única jugada legal.',
    '**Something else is lined up on the g-file.**':
      '**Hay algo más alineado en la columna g.**',
    '**One more capture on g6 finishes it.**':
      '**Una captura más en g6 lo remata.**',
    '**Qxg6+!** A queen sacrifice. **Black has exactly one legal reply.**':
      '**¡Qxg6+!** Un sacrificio de dama. **Las negras tienen exactamente una respuesta legal.**',
    "**Rxg6#.** Check up the g-file, and the king's own rooks seal both sides. **Classic Epaulette mate.**":
      '**Rxg6#.** Jaque por la columna g, y las propias torres del rey cierran los dos lados. **Mate de las charreteras clásico.**',
    '**White to move. Mate in 2.** The king on c8 has its own rooks on b8 and d8. **Find the queen move that forces the only recapture.**':
      '**Juegan blancas. Mate en 2.** El rey de c8 tiene sus propias torres en b8 y d8. **Encuentra la jugada de dama que fuerza la única recaptura.**',
    '**Same shape, other side of the board.** A queen capture with check on the c-file.':
      '**La misma forma, al otro lado del tablero.** Una captura de dama con jaque en la columna c.',
    "Not quite. **A queen capture with check on the king's file.**":
      'Casi. **Una captura de dama con jaque en la columna del rey.**',
    'Bxc6, the only legal move.': 'Bxc6, la única jugada legal.',
    '**The rook on c1 reaches the same square.**':
      '**La torre de c1 llega a la misma casilla.**',
    '**Recapture on c6 with the rook.**': '**Recaptura en c6 con la torre.**',
    '**Qxc6+!** Only the bishop can take back.':
      '**¡Qxc6+!** Solo el alfil puede recapturar.',
    '**Rxc6#.** Up the c-file, and the rooks on b8 and d8 seal both sides. **Same pattern, mirrored.**':
      '**Rxc6#.** Por la columna c, y las torres de b8 y d8 cierran los dos lados. **El mismo patrón, en espejo.**',
    '**White to move. Mate in 2.** This time the king is boxed in by **its own queen on f8 and rook on h8.** Find the bishop check, then finish it however Black answers.':
      '**Juegan blancas. Mate en 2.** Esta vez el rey está encerrado por **su propia dama en f8 y la torre en h8.** Encuentra el jaque de alfil y luego remata, respondan lo que respondan las negras.',
    '**Check with the bishop.** It takes a pawn on the way.':
      '**Da jaque con el alfil.** Se lleva un peón por el camino.',
    'OWN QUEEN': 'DAMA PROPIA',
    '**Look for a bishop check.** It takes a pawn on the way.':
      '**Busca un jaque de alfil.** Se lleva un peón por el camino.',
    '**Black has two answers. Both lose.**':
      '**Las negras tienen dos respuestas. Las dos pierden.**',
    '**Mate in one.** Blocked with the rook? Take it. Lost the bishop? **The queen on a6 finishes.**':
      '**Mate en una.** ¿Han tapado con la torre? Captúrala. ¿Has perdido el alfil? **La dama de a6 remata.**',
    '**Mate in one.** Look at your bishop and the queen on a6.':
      '**Mate en una.** Mira tu alfil y la dama de a6.',
    "**Bxd5+!** Check, and the king can't move.":
      '**¡Bxd5+!** Jaque, y el rey no puede moverse.',
    "**Mate.** The king's own queen and rook boxed it in. **Any two of its own pieces make the epaulettes.**":
      '**Mate.** La propia dama y la torre del rey lo encerraron. **Dos piezas propias cualesquiera hacen de charreteras.**',
    "**Black to move. Mate in 2.** You're on the other side now. **White's king on g1 has its own rooks on f1 and h1.**":
      '**Juegan negras. Mate en 2.** Ahora estás al otro lado. **El rey blanco de g1 tiene sus propias torres en f1 y h1.**',
    '**A rook capture with check on the g-file.**':
      '**Una captura de torre con jaque en la columna g.**',
    'Look for a **rook capture with check on the g-file.**':
      'Busca una **captura de torre con jaque en la columna g.**',
    "hxg3. **f2 can't take: your bishop on c5 pins it.**":
      'hxg3. **f2 no puede capturar: tu alfil de c5 lo clava.**',
    '**Your queen reaches the same square.**':
      '**Tu dama llega a la misma casilla.**',
    '**Recapture on g3 with the queen.**': '**Recaptura en g3 con la dama.**',
    '**Rxg3+!** Only the h-pawn can take back.':
      '**¡Rxg3+!** Solo el peón de h puede recapturar.',
    "**Qxg3#.** Up the g-file, and the king's own rooks on f1 and h1 seal both exits. **Same shape, other side of the board.**":
      '**Qxg3#.** Por la columna g, y las propias torres del rey en f1 y h1 cierran las dos salidas. **La misma forma, al otro lado del tablero.**',
    "**Black to move. Mate in 2.** White's king on e1 has a rook on f1 and a knight on d1. **Find the check that puts a second rook next to the king.**":
      '**Juegan negras. Mate en 2.** El rey blanco de e1 tiene una torre en f1 y un caballo en d1. **Encuentra el jaque que pone una segunda torre al lado del rey.**',
    '**A rook capture with check, right next to the king.**':
      '**Una captura de torre con jaque, justo al lado del rey.**',
    'Look for a **rook capture with check next to the king.**':
      'Busca una **captura de torre con jaque al lado del rey.**',
    'Rxd1, the only legal move. **Now the king has a rook on each side.**':
      'Rxd1, la única jugada legal. **Ahora el rey tiene una torre a cada lado.**',
    '**Your queen has been watching e3 from the start.**':
      '**Tu dama vigila e3 desde el principio.**',
    '**Look down the e-file at e3.**': '**Mira por la columna e hasta e3.**',
    '**Rxd1+!** White has to take back with the rook.':
      '**¡Rxd1+!** Las blancas tienen que recapturar con la torre.',
    "**Qxe3#.** Up the e-file, rooks on d1 and f1, and **f2 can't take: your bishop on h4 pins it.** The hardest one, same idea underneath.":
      '**Qxe3#.** Por la columna e, torres en d1 y f1, y **f2 no puede capturar: tu alfil de h4 lo clava.** El más difícil, con la misma idea de fondo.',
  },
  'l3-d21-wrong-bishop': {
    'Wrong Bishop, Right Bishop': 'Alfil equivocado, alfil correcto',
    'Lesson complete.': 'Lección completada.',
    "Same king, bishop and pawn, opposite result. **Does the bishop's color match the queening square?** Wrong bishop: the defender builds a fortress in the corner. **Right bishop: there's no fortress at all.**":
      'El mismo rey, alfil y peón, resultado opuesto. **¿Coincide el color del alfil con la casilla de coronación?** Alfil equivocado: el defensor monta una fortaleza en la esquina. **Alfil correcto: no hay fortaleza que valga.**',
    'Wrong bishop, right bishop': 'Alfil equivocado, alfil correcto',
    '**King, bishop and pawn against a lone king** in both positions coming up. Draw or win depends on one thing: **does the bishop control the square the pawn promotes on.**':
      '**Rey, alfil y peón contra rey solo** en las dos posiciones que vienen. Tablas o victoria dependen de una cosa: **si el alfil controla la casilla en la que corona el peón.**',
    Start: 'Empezar',
    'How are you doing?': '¿Cómo vas?',
    "**You're Black.** Down a bishop and a pawn, no pieces at all. **How are you doing here?**":
      '**Juegas con negras.** Un alfil y un peón de menos, ninguna pieza. **¿Cómo vas aquí?**',
    "You're losing. White's a bishop and a pawn up.":
      'Vas perdiendo. Las blancas tienen un alfil y un peón de más.',
    "It's a draw, whatever White tries.":
      'Son tablas, intenten lo que intenten las blancas.',
    "You're winning somehow.": 'Vas ganando, de alguna manera.',
    'DARK SQUARE': 'CASILLA OSCURA',
    'LIGHT BISHOP': 'ALFIL DE CASILLAS CLARAS',
    '**Dead draw.** The bishop on g6 runs on light squares. The pawn promotes on **h8, a dark square.** The bishop can never check you there or take it away, so **your king sits in the corner forever.**':
      '**Tablas muertas.** El alfil de g6 va por casillas claras. El peón corona en **h8, una casilla oscura.** El alfil nunca puede darte jaque ahí ni quitártela, así que **tu rey se queda en la esquina para siempre.**',
    "**It's a draw.** The pawn promotes on **h8, a dark square**, and White's bishop only covers light ones. It can never drive your king out of that corner. **Wrong-colored bishop, no win.**":
      '**Son tablas.** El peón corona en **h8, una casilla oscura**, y el alfil blanco solo cubre casillas claras. Nunca podrá sacar a tu rey de esa esquina. **Alfil del color equivocado, sin victoria.**',
    'Hold the draw': 'Aguanta las tablas',
    '**Now prove it.** Hold the draw for **10 moves** against the engine. **Keep your king in the corner.**':
      '**Ahora demuéstralo.** Aguanta las tablas durante **10 jugadas** contra el módulo. **Mantén tu rey en la esquina.**',
    'That walks out of the corner. **Once the king leaves, the fortress is gone.** Stay on g8, h8, g7 or h7.':
      'Eso sale de la esquina. **En cuanto el rey se va, la fortaleza desaparece.** Quédate en g8, h8, g7 o h7.',
    '**Still a fortress.** Nothing White does changes it while you stay put.':
      '**Sigue siendo una fortaleza.** Nada de lo que hagan las blancas lo cambia mientras no te muevas de ahí.',
    "**Corner held.** The bishop can't touch h8.":
      '**Esquina asegurada.** El alfil no puede tocar h8.',
    "**Keep shuffling.** That's all a fortress needs.":
      '**Sigue yendo y viniendo.** Es todo lo que necesita una fortaleza.',
    "**Draw held.** A bishop and a pawn up, and White still can't win. **That's the wrong bishop.**":
      '**Tablas aseguradas.** Un alfil y un peón de más, y las blancas siguen sin poder ganar. **Ese es el alfil equivocado.**',
    'And this one?': '¿Y esta?',
    'Part 2: The right bishop': 'Parte 2: el alfil correcto',
    'Same shape, other side. **This time you have the bishop and the pawn.** Win it.':
      'La misma forma, al otro lado. **Esta vez el alfil y el peón son tuyos.** Gana.',
    "Let's go": 'Vamos',
    '**New position, same shape.** King, bishop and pawn against a lone king. **Look at the bishop. How are you doing as White?**':
      '**Posición nueva, la misma forma.** Rey, alfil y peón contra rey solo. **Mira el alfil. ¿Cómo vas con blancas?**',
    'Losing.': 'Perdiendo.',
    'Drawn, same as the last one.': 'Tablas, igual que la anterior.',
    'Winning, completely.': 'Ganando, sin discusión.',
    'LIGHT SQUARE': 'CASILLA CLARA',
    '**Winning.** The pawn promotes on **a8, a light square**, and the bishop on d3 is light-squared too. **It controls the corner**, so Black has no fortress to hide in.':
      '**Ganando.** El peón corona en **a8, una casilla clara**, y el alfil de d3 también es de casillas claras. **Controla la esquina**, así que las negras no tienen fortaleza en la que esconderse.',
    "**This one's a win.** The pawn promotes on **a8, a light square**, same color as your bishop. **Right bishop: the corner is yours.** That's the only difference from Part 1.":
      '**Esta es ganadora.** El peón corona en **a8, una casilla clara**, del mismo color que tu alfil. **Alfil correcto: la esquina es tuya.** Esa es la única diferencia con la parte 1.',
    'a4!': '¡a4!',
    "**a4!** First job: put the pawn where the bishop can protect it, **before your king is anywhere near.** Kb6: Black's king heads for the pawn.":
      '**¡a4!** Primera tarea: pon el peón donde el alfil pueda protegerlo, **antes de que tu rey ande cerca.** Kb6: el rey negro va a por el peón.',
    "**Bb5.** The bishop guards the pawn, and the pawn guards the bishop. **Black's king can't take either one.** Kc5.":
      '**Bb5.** El alfil protege al peón, y el peón protege al alfil. **El rey negro no puede capturar a ninguno de los dos.** Kc5.',
    'Bring it home': 'Llévalo a casa',
    '**Your turn.** Walk your king over to the queenside, then push the pawn home with king and bishop behind it. **Promote, or mate the king if it blocks the corner.**':
      '**Te toca.** Lleva tu rey al flanco de dama y luego empuja el peón hasta el final, con el rey y el alfil detrás. **Corona, o da mate al rey si bloquea la esquina.**',
    "Careful. **That lets Black's king back into the game.** Keep the pawn protected and walk your king over.":
      'Cuidado. **Eso deja que el rey negro vuelva a la partida.** Mantén el peón protegido y lleva tu rey hasta allí.',
    '**Every step closer helps.** Keep the king walking.':
      '**Cada paso más cerca ayuda.** Sigue caminando con el rey.',
    '**Still winning cleanly.** Same plan.':
      '**Sigues ganando con limpieza.** El mismo plan.',
    '**King and bishop escort, the pawn walks.** That is the method.':
      '**El rey y el alfil escoltan, el peón avanza.** Ese es el método.',
    "That threw the win away. **Let's reset and try again.**":
      'Eso ha tirado la victoria. **Vamos a reiniciar y probar otra vez.**',
    '**Done.** Right bishop, no fortress. **The corner was yours the whole time.**':
      '**Hecho.** Alfil correcto, sin fortaleza. **La esquina ha sido tuya todo el tiempo.**',
  },
  'l3-d22-mate-in-three': {
    'Mate in Three': 'Mate en tres',
    'Lesson complete.': 'Lección completada.',
    "Mate in 3 is mate in 2, one layer deeper. **Find the forcing move, check every reply, keep going until it's mate.** The defender's best try only changes the path.":
      'El mate en 3 es un mate en 2 con una capa más. **Encuentra la jugada forzante, revisa cada respuesta, sigue hasta que sea mate.** El mejor intento de la defensa solo cambia el camino.',
    'Three moves deep': 'Tres jugadas de profundidad',
    'Mate in 2 was two moves deep. **Now go one further.**':
      'El mate en 2 tenía dos jugadas de profundidad. **Ahora ve una más allá.**',
    "Find the forcing move. **Check every reply.** Don't stop until it's mate.":
      'Encuentra la jugada forzante. **Revisa cada respuesta.** No pares hasta que sea mate.',
    'Go!': '¡Vamos!',
    'Worked example': 'Ejemplo comentado',
    'Watch this one first. **Every move is a check, and Black never gets a choice.** Follow the arrows.':
      'Mira este primero. **Cada jugada es jaque, y las negras nunca tienen elección.** Sigue las flechas.',
    KING: 'REY',
    PRIZE: 'PREMIO',
    NEXT: 'DESPUÉS',
    'Follow the arrow: **Qxb8+.**': 'Sigue la flecha: **Qxb8+.**',
    'Not forcing. **Follow the arrow: Qxb8+.**':
      'No es forzante. **Sigue la flecha: Qxb8+.**',
    'Kxb8, the only legal move.': 'Kxb8, la única jugada legal.',
    'Follow the arrow: **Rd8+.**': 'Sigue la flecha: **Rd8+.**',
    '**Rd8+.** Check from the back rank.':
      '**Rd8+.** Jaque desde la última fila.',
    'Kb7, the only square left.': 'Kb7, la única casilla que queda.',
    'Follow the arrow: **Rb8#.**': 'Sigue la flecha: **Rb8#.**',
    '**Rb8#.** The rook is already on the back rank.':
      '**Rb8#.** La torre ya está en la última fila.',
    '**Qxb8+!** A queen sacrifice. **Black has one legal reply.**':
      '**¡Qxb8+!** Un sacrificio de dama. **Las negras tienen una respuesta legal.**',
    '**Rd8+.** Check again, and again only one square.':
      '**Rd8+.** Jaque otra vez, y otra vez solo una casilla.',
    '**Rb8#.** Your bishop on g3 guards the rook, the b5 pawn takes a6 and c6. **Three forcing moves, zero choices for Black.** Your turn from here.':
      '**Rb8#.** Tu alfil de g3 protege la torre, el peón de b5 cubre a6 y c6. **Tres jugadas forzantes, cero opciones para las negras.** A partir de aquí, te toca a ti.',
    'Mate in 3': 'Mate en 3',
    '**Black to move. Mate in 3.** It starts with a sacrifice.':
      '**Juegan negras. Mate en 3.** Empieza con un sacrificio.',
    '**A knight check that forces the bishop to take.**':
      '**Un jaque de caballo que obliga al alfil a capturar.**',
    'Not forcing. **A knight check comes first.**':
      'No es forzante. **Primero va un jaque de caballo.**',
    'Bxf2, the only legal move.': 'Bxf2, la única jugada legal.',
    '**Check the king with your queen.** Only the bishop can block.':
      '**Da jaque al rey con tu dama.** Solo el alfil puede tapar.',
    '**Queen check, now.**': '**Jaque de dama, ya.**',
    'Bg1, the only block.': 'Bg1, la única interposición.',
    '**One more queen move, on the long diagonal.**':
      '**Una jugada más de dama, por la gran diagonal.**',
    '**Finish it on the long diagonal.**': '**Remata por la gran diagonal.**',
    '**Nf2+!** A knight sacrifice. **The bishop has to take.**':
      '**¡Nf2+!** Un sacrificio de caballo. **El alfil tiene que capturar.**',
    '**Qf1+.** Check, and the bishop goes back to block.':
      '**Qf1+.** Jaque, y el alfil vuelve para tapar.',
    "**Qf3#.** The king's own bishop and pawn box it in, and your queen covers g2. **The sacrifice pulled the bishop away and back.**":
      '**Qf3#.** El propio alfil y el peón del rey lo encierran, y tu dama cubre g2. **El sacrificio sacó al alfil de su sitio y lo hizo volver.**',
    '**White to move. Mate in 3.** It starts with a queen offer.':
      '**Juegan blancas. Mate en 3.** Empieza con una oferta de dama.',
    '**A queen check next to the king.** It also hits g8.':
      '**Un jaque de dama al lado del rey.** También ataca g8.',
    'Not forcing. **Check with the queen first.**':
      'No es forzante. **Da primero jaque con la dama.**',
    'Rxg6. **Black takes the queen.**':
      'Rxg6. **Las negras capturan la dama.**',
    '**Take back on g6, with check.**': '**Recaptura en g6, con jaque.**',
    '**Recapture on g6 with the pawn.**': '**Recaptura en g6 con el peón.**',
    'Kh8, the only square.': 'Kh8, la única casilla.',
    '**Your knight on e5 is one jump from mate.**':
      '**Tu caballo de e5 está a un salto del mate.**',
    '**The knight jump from e5.**': '**El salto de caballo desde e5.**',
    '**Qg6+!** A queen offer, with check.':
      '**¡Qg6+!** Una oferta de dama, con jaque.',
    '**hxg6+.** The pawn takes back with check.':
      '**hxg6+.** El peón recaptura con jaque.',
    "**Nf7#.** The king's own rook on g8 and pawn on g7 box it in, and the g6 pawn covers h7. **The queen was a gift that paid off.**":
      '**Nf7#.** La propia torre del rey en g8 y el peón de g7 lo encierran, y el peón de g6 cubre h7. **La dama fue un regalo que salió a cuenta.**',
    '**White to move. Mate in 3.** Two different defenses, **two different finishes.**':
      '**Juegan blancas. Mate en 3.** Dos defensas distintas, **dos remates distintos.**',
    '**A rook check right next to the king.**':
      '**Un jaque de torre justo al lado del rey.**',
    'Not forcing. **A rook check next to the king.**':
      'No es forzante. **Un jaque de torre al lado del rey.**',
    '**Black has two answers.** Both lose.':
      '**Las negras tienen dos respuestas.** Las dos pierden.',
    '**Rg8+!** A rook sacrifice, with check.':
      '**¡Rg8+!** Un sacrificio de torre, con jaque.',
    '**Your other rook swings to the g-file, with check.**':
      '**Tu otra torre gira hacia la columna g, con jaque.**',
    '**Check with the rook on d1.**': '**Da jaque con la torre de d1.**',
    '**The bishop has the long diagonal.**':
      '**El alfil tiene la gran diagonal.**',
    '**Bishop check on the long diagonal.**':
      '**Jaque de alfil por la gran diagonal.**',
    "**Bf6#.** The rook on g1 covers g8 and g7, and h7 is the king's own pawn.":
      '**Bf6#.** La torre de g1 cubre g8 y g7, y h7 es un peón del propio rey.',
    '**Bishop check. Only the rook can block.**':
      '**Jaque de alfil. Solo la torre puede tapar.**',
    '**Check with the bishop.**': '**Da jaque con el alfil.**',
    'Rg7, the only block.': 'Rg7, la única interposición.',
    '**The back rank is empty now.**': '**Ahora la última fila está vacía.**',
    '**Your d1 rook to the back rank.**':
      '**Tu torre de d1 a la última fila.**',
    '**Rd8#.** The rook on g7 blocks its own king, h7 is a pawn. **Back rank, no way out.**':
      '**Rd8#.** La torre de g7 bloquea a su propio rey, h7 es un peón. **Última fila, sin salida.**',
    '**Mate.**': '**Mate.**',
    "**White to move. Mate in 3.** The hardest one. **It starts with a move that doesn't capture anything.**":
      '**Juegan blancas. Mate en 3.** El más difícil. **Empieza con una jugada que no captura nada.**',
    '**A quiet knight check.** Watch what it takes away.':
      '**Un jaque de caballo tranquilo.** Mira lo que le quita al rey.',
    'Not that. **Your knight on b8 has a check.**':
      'Eso no. **Tu caballo de b8 tiene un jaque.**',
    '**Black has three answers.** All of them lose.':
      '**Las negras tienen tres respuestas.** Todas pierden.',
    '**Na6+!** A quiet knight check.':
      '**¡Na6+!** Un jaque de caballo tranquilo.',
    '**Queen check. Only one piece can take it.**':
      '**Jaque de dama. Solo una pieza puede capturarla.**',
    '**Queen check on b8.**': '**Jaque de dama en b8.**',
    'Rxb8, forced.': 'Rxb8, forzado.',
    '**The knight finishes it.**': '**El caballo remata.**',
    '**A knight jump from a6.**': '**Un salto de caballo desde a6.**',
    "**Nc7#.** The king's own rook, pawn and bishop box it in. **The longest line, and it still ends in mate.**":
      '**Nc7#.** La propia torre, el peón y el alfil del rey lo encierran. **La línea más larga, y aun así termina en mate.**',
    "**Your queen has a check the bishop can't stop.**":
      '**Tu dama tiene un jaque que el alfil no puede parar.**',
    '**Queen to b8.**': '**Dama a b8.**',
    '**Qb8#.** The knight on a6 guards the queen. **The bishop blocked the wrong square.**':
      '**Qb8#.** El caballo de a6 protege la dama. **El alfil ha tapado la casilla equivocada.**',
    "**Your queen has a check the knight can't stop.**":
      '**Tu dama tiene un jaque que el caballo no puede parar.**',
    '**Qb8#.** Same finish. **The knight blocked the wrong square too.**':
      '**Qb8#.** El mismo remate. **El caballo también ha tapado la casilla equivocada.**',
  },
  'l3-d23-minority-attack': {
    'Minority Attack': 'Ataque de minorías',
    'Lesson complete.': 'Lección completada.',
    'A minority attack trades fewer pawns for more on purpose. **Not to win material: to leave a pawn no other pawn can ever defend.** Then the plan is simple. Never stop attacking it.':
      'Un ataque de minorías cambia menos peones por más a propósito. **No para ganar material: para dejar un peón que ningún otro peón podrá defender nunca.** Luego el plan es sencillo. No dejes nunca de atacarlo.',
    '2 against 3': '2 contra 3',
    "Fewer pawns attacking more pawns. That's called a **minority attack**.":
      'Menos peones atacando a más peones. Eso se llama **ataque de minorías**.',
    'MINORITY (2)': 'MINORÍA (2)',
    'MAJORITY (3)': 'MAYORÍA (3)',
    "It's one of the most reliable plans in chess. **Watch 2 pawns go after 3.**":
      'Es uno de los planes más fiables del ajedrez. **Mira cómo 2 peones van a por 3.**',
    'Go!': '¡Vamos!',
    'Fewer pawns': 'Menos peones',
    "**White has 2 pawns on the queenside, Black has 3.** Fewer pawns attacking more: that's the **minority attack.** Sounds like a disadvantage. It isn't.":
      '**Las blancas tienen 2 peones en el flanco de dama, las negras 3.** Menos peones atacando a más: eso es el **ataque de minorías.** Parece una desventaja. No lo es.',
    'b4!': '¡b4!',
    '**b4!** First step. The pawn heads for b5, **where it hits c6.**':
      '**¡b4!** Primer paso. El peón va hacia b5, **donde ataca c6.**',
    "**Ng6.** Black regroups. **It doesn't stop what's coming.**":
      '**Ng6.** Las negras se reagrupan. **Eso no para lo que viene.**',
    'b5!': '¡b5!',
    '**b5!** The strike. c6 is attacked, and **every way Black handles it leaves a weak pawn behind.**':
      '**¡b5!** El golpe. c6 está atacado, y **lo resuelvan como lo resuelvan las negras, queda atrás un peón débil.**',
    TARGET: 'OBJETIVO',
    "**Rb8.** Black lines up on the b-file. **It doesn't change the outcome.**":
      '**Rb8.** Las negras se alinean en la columna b. **No cambia el resultado.**',
    'bxc6 bxc6': 'bxc6 bxc6',
    "**bxc6, bxc6.** The trade happens. **The b-pawn that guarded c6 is gone**, and d5 can't defend backward. c6 is weak for good.":
      '**bxc6, bxc6.** Se produce el cambio. **El peón de b que protegía c6 ya no está**, y d5 no puede defender hacia atrás. c6 queda débil para siempre.',
    WEAK: 'DÉBIL',
    'The plan': 'El plan',
    "**Now there's one plan: attack c6.** A rook on the open c-file. A knight on **c5**, where no black pawn can ever kick it. Pile up until c6 falls, or until defending it breaks something else. **Create the weakness first, then never let go.**":
      '**Ahora hay un único plan: atacar c6.** Una torre en la columna c abierta. Un caballo en **c5**, de donde ningún peón negro podrá echarlo nunca. Acumula hasta que caiga c6, o hasta que defenderlo rompa otra cosa. **Crea primero la debilidad y luego no la sueltes nunca.**',
    OUTPOST: 'PUESTO AVANZADO',
    'Now you play it': 'Ahora juegas tú',
    'Same structure, new board. **You play every White move.** Follow the arrows.':
      'La misma estructura, otro tablero. **Juegas tú todas las jugadas blancas.** Sigue las flechas.',
    "Let's go": 'Vamos',
    '**White to move.** Same plan as the demo. **Start the minority attack.**':
      '**Juegan blancas.** El mismo plan que en la demostración. **Empieza el ataque de minorías.**',
    'Follow the arrow: **b4.**': 'Sigue la flecha: **b4.**',
    'a6. Black tries to keep the structure solid.':
      'a6. Las negras intentan mantener sólida la estructura.',
    'Follow the arrow: **a4.**': 'Sigue la flecha: **a4.**',
    "Nd7. Black regroups. **It doesn't change what's coming.**":
      'Nd7. Las negras se reagrupan. **No cambia lo que viene.**',
    'Follow the arrow: **b5.**': 'Sigue la flecha: **b5.**',
    'axb5. Black releases the tension.': 'axb5. Las negras liberan la tensión.',
    'Follow the arrow: **axb5.**': 'Sigue la flecha: **axb5.**',
    'Qc8. The queen regroups. **The queenside problem is still there.**':
      'Qc8. La dama se reagrupa. **El problema en el flanco de dama sigue ahí.**',
    'Follow the arrow: **bxc6.**': 'Sigue la flecha: **bxc6.**',
    '**b4!** Same idea you just watched.':
      '**¡b4!** La misma idea que acabas de ver.',
    "**a4!** Support the push. **The b-pawn doesn't go alone.**":
      '**¡a4!** Apoya el avance. **El peón de b no va solo.**',
    '**b5!** The minority strike.': '**¡b5!** El golpe de la minoría.',
    "**axb5.** Material is even. **Watch Black's structure.**":
      '**axb5.** El material está igualado. **Fíjate en la estructura negra.**',
    '**bxc6!** The trade that creates the weakness.':
      '**¡bxc6!** El cambio que crea la debilidad.',
    '**bxc6.** Black takes back.': '**bxc6.** Las negras recapturan.',
    'Follow the arrow.': 'Sigue la flecha.',
    'We learned this': 'Esto ya lo hemos aprendido',
    '**We learned this.** What do you call the pawn on c6?':
      '**Esto ya lo hemos aprendido.** ¿Cómo se llama el peón de c6?',
    'Isolated pawn': 'Peón aislado',
    'Backward pawn': 'Peón retrasado',
    'Doubled pawns': 'Peones doblados',
    "Right. **A backward pawn.** The b-pawn is gone and d5 can't come back to defend it.":
      'Correcto. **Un peón retrasado.** El peón de b ya no está y d5 no puede volver a defenderlo.',
    "It's a **backward pawn.** It still has a neighbor on d5, but that pawn is ahead of it and **can never come back to defend c6.**":
      'Es un **peón retrasado.** Todavía tiene un vecino en d5, pero ese peón está por delante y **nunca podrá volver a defender c6.**',
    'Activate the rook': 'Activa la torre',
    "**The weakness is on c6 now.** Time to activate a rook. **What's the right move?**":
      '**Ahora la debilidad está en c6.** Toca activar una torre. **¿Cuál es la jugada correcta?**',
    ROOK: 'TORRE',
    'Rbc1 works too. **Use the f1 rook** and keep the b1 rook on the open b-file.':
      'Rbc1 también sirve. **Usa la torre de f1** y deja la de b1 en la columna b abierta.',
    '**Which file has the weak pawn on it?** Put a rook there.':
      '**¿En qué columna está el peón débil?** Pon ahí una torre.',
    '**Look at the c-file.** Bring a rook to it.':
      '**Mira la columna c.** Lleva una torre a ella.',
    '**Rfc1!** The rook lines up on the c-file, **straight at the weak pawn on c6.**':
      '**¡Rfc1!** La torre se alinea en la columna c, **directa contra el peón débil de c6.**',
    'The result': 'El resultado',
    '**Look what you did.** Same structure as the demo: **c6 can never be defended by a pawn again.** Now the plan is simple: attack it until it falls.':
      '**Mira lo que has hecho.** La misma estructura que en la demostración: **c6 ya nunca podrá defenderlo un peón.** Ahora el plan es sencillo: atacarlo hasta que caiga.',
    Finish: 'Terminar',
  },
  'l3-d24-game-vs-zakinho': {
    'Game vs Zakinho': 'Partida contra Zakinho',
    'Game over vs. Zakinho ({rating})':
      'Fin de la partida contra Zakinho ({rating})',
    'Zakinho ({rating})': 'Zakinho ({rating})',
    'Rated 1450–1650': 'Elo 1450–1650',
    'Meet Zakinho': 'Conoce a Zakinho',
    "**The last game before graduation.** Zakinho is patient, solid and stronger than anyone you've played here. Today's rating: **{rating}**. Full game, no hints.":
      '**La última partida antes del examen final.** Zakinho es paciente, sólido y más fuerte que cualquiera contra quien hayas jugado aquí. Elo de hoy: **{rating}**. Partida completa, sin pistas.',
    Ready: '¡A jugar!',
    'Final boss': 'Jefe final',
    "Make your first move **whenever you're ready**.":
      'Haz tu primera jugada **cuando quieras**.',
    'Last game of the course, done. **Everything you learned, one board.**':
      'Última partida del curso, hecha. **Todo lo que has aprendido, en un tablero.**',
    'Last game before graduation. Make it count.':
      'Última partida antes del examen final. Que cuente.',
    'Ben and Lara warned you about me, right?':
      'Ben y Lara te avisaron sobre mí, ¿verdad?',
    "Slow cooking. I'm in no hurry.": 'A fuego lento. No tengo prisa.',
    'Every piece has a job. Some of yours look unemployed.':
      'Cada pieza tiene un trabajo. Algunas de las tuyas parecen en paro.',
    'Good move. I saw it too.': 'Buena jugada. Yo también la había visto.',
    'One loose pawn is all I need.': 'Un peón suelto es todo lo que necesito.',
    "You're still here. Respect.": 'Sigues aquí. Respeto.',
    "I've tasted that plan before.": 'Ese plan ya lo he probado antes.',
    "Patience. That's the whole recipe.": 'Paciencia. Esa es toda la receta.',
    'Show me what this course taught you.':
      'Enséñame lo que te ha enseñado este curso.',
  },
  'l3-d25-backward-pawn': {
    'The Backward Pawn': 'El peón retrasado',
    'Lesson complete.': 'Lección completada.',
    "A backward pawn can only be defended by pieces, and pieces get traded or outnumbered. **Attack it, or sit on the square in front of it.** And if it's yours, get rid of it before it's permanent.":
      'Un peón retrasado solo pueden defenderlo las piezas, y las piezas se cambian o quedan en inferioridad. **Atácalo, o instálate en la casilla de delante.** Y si es tuyo, quítatelo de encima antes de que sea permanente.',
    'The weakest pawn': 'El peón más débil',
    'The backward pawn is the weakest pawn in any structure. **It fell behind its neighbors, and no pawn can ever defend it again.** You created one in the last lesson. Your pieces now have two jobs:':
      'El peón retrasado es el peón más débil de cualquier estructura. **Se ha quedado detrás de sus vecinos, y ningún peón podrá volver a defenderlo.** En la última lección creaste uno. Ahora tus piezas tienen dos tareas:',
    'The backward pawn **fell behind its neighbors.** No pawn can ever come back to defend it.':
      'El peón retrasado **se ha quedado detrás de sus vecinos.** Ningún peón puede volver a defenderlo.',
    'Your pieces get two jobs: **sit on the square in front of it**, or **attack the pawn itself.**':
      'Tus piezas tienen dos tareas: **instalarse en la casilla de delante**, o **atacar el propio peón.**',
    'Got one yourself? **Get rid of it before it sticks.**':
      '¿Tienes uno tú? **Quítatelo de encima antes de que se quede.**',
    'Go!': '¡Vamos!',
    'Remember me?': '¿Te acuerdas de mí?',
    "**This is where the minority attack left off.** The pawn on c6 can never be defended by another pawn again. **That's a backward pawn.** Now put it to work.":
      '**Aquí es donde lo dejó el ataque de minorías.** Al peón de c6 ya nunca podrá defenderlo otro peón. **Eso es un peón retrasado.** Ahora sácale partido.',
    'BACKWARD PAWN': 'PEÓN RETRASADO',
    'Aim at it': 'Apunta hacia él',
    '**Point your pieces at the weakness.** Find the move.':
      '**Apunta tus piezas a la debilidad.** Encuentra la jugada.',
    '**Which file has the weak pawn on it?** Put a rook there.':
      '**¿En qué columna está el peón débil?** Pon ahí una torre.',
    '**Look at the c-file.** Which piece belongs there, aimed at the weak pawn?':
      '**Mira la columna c.** ¿Qué pieza debe ir ahí, apuntando al peón débil?',
    '**Rc1.** The rook joins the c-file and c6 is under pressure. **Job one against a backward pawn: attack it directly.** Either rook works.':
      '**Rc1.** La torre entra en la columna c y c6 queda bajo presión. **Primera tarea contra un peón retrasado: atacarlo directamente.** Sirve cualquiera de las dos torres.',
    'Find it': 'Encuéntralo',
    "**Tap Black's backward pawn.** The one no other pawn can ever defend.":
      '**Toca el peón retrasado negro.** El que ningún otro peón podrá defender nunca.',
    'Not that one. **Which black pawn has no pawn beside it that could come back to defend it?**':
      'Ese no. **¿Qué peón negro no tiene a su lado ningún peón que pueda volver a defenderlo?**',
    "It's **d6**.": 'Es **d6**.',
    "**d6.** There's no c-pawn, and the e-pawn already went past it to e5. **Backward pawn.**":
      '**d6.** No hay peón de c, y el peón de e ya lo ha dejado atrás en e5. **Peón retrasado.**',
    'Hit it': 'Golpéalo',
    "**Only pieces can guard d6 now.** Black's bishop on e7 does the job. **Find the move that hits d6.**":
      '**Ahora solo las piezas pueden proteger d6.** El alfil negro de e7 se encarga. **Encuentra la jugada que ataca d6.**',
    DEFENDER: 'DEFENSOR',
    '**Your dark-squared bishop on c1.** Which diagonal runs through d6 and e7?':
      '**Tu alfil de casillas oscuras de c1.** ¿Qué diagonal pasa por d6 y e7?',
    '**Think diagonals.** Which piece can line up on d6 and the bishop behind it?':
      '**Piensa en diagonales.** ¿Qué pieza puede alinearse con d6 y el alfil de detrás?',
    '**Ba3!** Now d6 is attacked, and **only the bishop on e7 holds it.** Trade that bishop off and the pawn falls.':
      '**¡Ba3!** Ahora d6 está atacado, y **solo el alfil de e7 lo sostiene.** Cambia ese alfil y el peón cae.',
    'Create one': 'Crea uno',
    '**Capture on c5, and leave Black with a backward pawn.**':
      '**Captura en c5 y deja a las negras con un peón retrasado.**',
    BACKWARD: 'RETRASADO',
    "dxc5? **That lets Black off the hook.** Black doesn't have to take back, and your d4 pawn is gone. **Take with the rook.**":
      '¿dxc5? **Eso libra a las negras.** No tienen por qué recapturar, y tu peón de d4 desaparece. **Captura con la torre.**',
    '**Capture on c5 with the rook.**': '**Captura en c5 con la torre.**',
    '**Capture on c5.** Which piece should take?':
      '**Captura en c5.** ¿Qué pieza debe capturar?',
    "**Rxc5!** A pawn up. Black answers Qc7, since Qxc5 dxc5 would cost the queen. **And c6 is backward:** no b-pawn, and the d5 pawn can't come back to defend it.":
      '**¡Rxc5!** Un peón de más. Las negras responden Qc7, porque Qxc5 dxc5 les costaría la dama. **Y c6 está retrasado:** no hay peón de b, y el peón de d5 no puede volver a defenderlo.',
    "**Now you're Black.** Tap your own pawn that's about to become a problem.":
      '**Ahora juegas con negras.** Toca tu propio peón que está a punto de convertirse en un problema.',
    '**Look at your own pawns.** Which one has no pawn beside it that could ever defend it?':
      '**Mira tus propios peones.** ¿Cuál no tiene a su lado ningún peón que pueda defenderlo nunca?',
    'YOUR BACKWARD PAWN': 'TU PEÓN RETRASADO',
    "**d6.** No c-pawn, your knight is on c6, and e5 already went past it. **Unless you act now, it's weak for good.**":
      '**d6.** No hay peón de c, tu caballo está en c6, y e5 ya lo ha dejado atrás. **Si no actúas ahora, quedará débil para siempre.**',
    'Fix it': 'Arréglalo',
    "**You move first.** A backward pawn you still control doesn't have to stay backward. **Get rid of the weakness.**":
      '**Mueves tú primero.** Un peón retrasado que todavía controlas no tiene por qué seguir retrasado. **Quítate la debilidad de encima.**',
    '**The pawn on d6 can still move.** Can it just go forward?':
      '**El peón de d6 todavía puede moverse.** ¿Puede simplemente avanzar?',
    '**The pawn itself can still move.** Push it.':
      '**El propio peón todavía puede moverse.** Avánzalo.',
    "**d5!** It isn't backward anymore. **It traded its weakness for activity**, while it still had the chance. One more move and White could have clamped down on d6.":
      '**¡d5!** Ya no está retrasado. **Ha cambiado su debilidad por actividad**, mientras todavía tenía la ocasión. Una jugada más y las blancas podrían haber bloqueado d6.',
    Capture: 'Captura',
    "**Black's knight sits deep in your position on d4.** Take it.":
      '**El caballo negro está metido hasta el fondo en tu posición, en d4.** Captúralo.',
    '**A pawn can take on d4.**': '**Un peón puede capturar en d4.**',
    '**Something of Black’s sits on d4. What can take it?**':
      '**Hay una pieza negra en d4. ¿Qué puede capturarla?**',
    "h6. A waiting move. **It doesn't change what just happened on the queenside.**":
      'h6. Una jugada de espera. **No cambia lo que acaba de pasar en el flanco de dama.**',
    '**cxd4.** And the c-file just opened for your rook.':
      '**cxd4.** Y la columna c se acaba de abrir para tu torre.',
    "**Which of Black's pawns is backward now?** Tap it.":
      '**¿Qué peón negro está retrasado ahora?** Tócalo.',
    '**Check the b-file and the d-file.** Which black pawn has both neighbors ahead of it?':
      '**Mira la columna b y la columna d.** ¿Qué peón negro tiene a sus dos vecinos por delante?',
    "It's **c7**.": 'Es **c7**.',
    '**c7.** The b-pawn is already on b5 and the d-pawn on d5, both ahead of it. **No pawn can ever defend c7.**':
      '**c7.** El peón de b ya está en b5 y el de d en d5, los dos por delante. **Ningún peón podrá defender nunca c7.**',
    'Double up': 'Dobla',
    '**You already have a rook on the open c-file.** Now double up.':
      '**Ya tienes una torre en la columna c abierta.** Ahora dobla.',
    "That's the rook already on the file. **Bring the e3 rook over and double up.**":
      'Esa es la torre que ya está en la columna. **Trae la torre de e3 y dobla.**',
    '**Your e3 rook can reach the c-file too.**':
      '**Tu torre de e3 también puede llegar a la columna c.**',
    '**A second rook on the c-file.** Which rook gets there, and where?':
      '**Una segunda torre en la columna c.** ¿Qué torre llega, y adónde?',
    '**Rec3!** Two rooks on the open file, both aimed at c7. **Job two: pile on until it falls.**':
      '**¡Rec3!** Dos torres en la columna abierta, las dos apuntando a c7. **Segunda tarea: acumula hasta que caiga.**',
  },
  'l3-d26-interference': {
    Interference: 'Interferencia',
    'Lesson complete.': 'Lección completada.',
    'A defender only works while its line is open. **Drop anything onto that line, even a piece you expect to lose, and the defense is gone.** Sometimes it wins material. Sometimes the game.':
      'Un defensor solo funciona mientras su línea está abierta. **Pon cualquier cosa en esa línea, aunque sea una pieza que esperas perder, y la defensa desaparece.** A veces gana material. A veces, la partida.',
    'Block the line': 'Bloquea la línea',
    'A defender only works while **its line stays open**.':
      'Un defensor solo funciona mientras **su línea sigue abierta**.',
    'A defender only works while **its line stays open**. A file, a rank, a diagonal.':
      'Un defensor solo funciona mientras **su línea sigue abierta**. Una columna, una fila, una diagonal.',
    "**Drop any piece onto that line**, even one you'll lose, and the defense is gone.":
      '**Pon cualquier pieza en esa línea**, aunque sea una que vas a perder, y la defensa desaparece.',
    'Go!': '¡Vamos!',
    'Jakovenko vs Nepomniachtchi, 2011': 'Jakovenko vs Nepomniachtchi, 2011',
    "**White's queen eyes g8.** It only needs support there to mate. And look at Black's bishop on e7: **only the queen on e5 defends it, along the e-file.**":
      '**La dama blanca apunta a g8.** Solo necesita apoyo ahí para dar mate. Y mira el alfil negro de e7: **solo lo defiende la dama de e5, por la columna e.**',
    'MATE SQUARE': 'CASILLA DE MATE',
    PRIZE: 'PREMIO',
    'Be6!!': '¡¡Be6!!',
    '**Be6!!** Two jobs at once. **It supports Qg8#**, and it lands on the e-file, **cutting the queen off from the bishop on e7.**':
      '**¡¡Be6!!** Dos tareas a la vez. **Apoya Qg8#**, y cae en la columna e, **cortando la conexión entre la dama y el alfil de e7.**',
    'BLOCKS THE E-FILE': 'BLOQUEA LA COLUMNA E',
    'If the bishop runs': 'Si el alfil huye',
    'Move the e7 bishop to any square, **and Qg8# lands anyway.** Black needs something that stops the mate itself.':
      'Mueve el alfil de e7 a cualquier casilla, **y Qg8# llega igualmente.** Las negras necesitan algo que pare el mate en sí.',
    MATE: 'MATE',
    'Qxe6 Qxe6': 'Qxe6 Qxe6',
    "**Qxe6, Qxe6.** Taking the bishop doesn't help: White's queen was watching e6 too, and **the bishop on e7 still hangs.** Black's best try, Qg7, loses as well.":
      '**Qxe6, Qxe6.** Capturar el alfil no ayuda: la dama blanca también vigilaba e6, y **el alfil de e7 sigue colgado.** El mejor intento de las negras, Qg7, también pierde.',
    'Fink vs Alekhine, 1932': 'Fink vs Alekhine, 1932',
    'Now you find it': 'Ahora encuéntrala tú',
    'Real games. **Find the move that blocks the line.** Hints are there if you need them.':
      'Partidas reales. **Encuentra la jugada que bloquea la línea.** Tienes pistas si las necesitas.',
    "Let's go": 'Vamos',
    "**Black to move.** White's queen on a6 defends something far away. **Cut that line.**":
      '**Juegan negras.** La dama blanca de a6 defiende algo lejano. **Corta esa línea.**',
    '**The queen on a6 guards e2 along one diagonal.** Put a piece in the middle of it.':
      '**La dama de a6 protege e2 por una diagonal.** Pon una pieza en mitad de ella.',
    '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?':
      '**Mira la diagonal a6-e2.** ¿Qué puedes poner justo en mitad de ella?',
    'Qxb5. White takes the bishop.': 'Qxb5. Las blancas capturan el alfil.',
    '**Take back on b5 with the rook.**': '**Recaptura en b5 con la torre.**',
    '**Recapture on b5.**': '**Recaptura en b5.**',
    'axb5. White takes back too.': 'axb5. Las blancas también recapturan.',
    '**e2 has no defender now.**': '**Ahora e2 no tiene defensor.**',
    '**Your queen sees e2.**': '**Tu dama ve e2.**',
    "**Bb5!!** Right onto the a6-e2 diagonal. **The queen can't see e2 anymore.**":
      '**¡¡Bb5!!** Justo en la diagonal a6-e2. **La dama ya no ve e2.**',
    '**Rxb5.** One piece for another so far.':
      '**Rxb5.** Una pieza por otra, de momento.',
    "**Qxe2#.** And Qa5 instead of Qxb5 gets mated the same way. **White's only way out was giving up the queen**, so White resigned.":
      '**Qxe2#.** Y Qa5 en vez de Qxb5 recibe mate igual. **La única salida de las blancas era entregar la dama**, así que abandonaron.',
    'Maroczy vs Vidmar, 1922': 'Maroczy vs Vidmar, 1922',
    '**White to move.** Three black pieces guard e7. **Find the move that blocks their defense of f7.**':
      '**Juegan blancas.** Tres piezas negras protegen e7. **Encuentra la jugada que bloquea su defensa de f7.**',
    '**Put a rook on e7 anyway.** Whatever takes it blocks the defense of f7.':
      '**Pon una torre en e7 de todos modos.** La pieza que la capture bloquea la defensa de f7.',
    'TRIPLE DEFENDED': 'TRIPLEMENTE DEFENDIDA',
    '**Look at e7.** Three pieces guard it. What happens if one of them has to take there?':
      '**Mira e7.** Tres piezas la protegen. ¿Qué pasa si una de ellas tiene que capturar ahí?',
    'Qxe7. **The queen takes, and now she blocks her own defense of f7.**':
      'Qxe7. **La dama captura, y ahora bloquea su propia defensa de f7.**',
    '**Queen check on the diagonal to the king.**':
      '**Jaque de dama por la diagonal hacia el rey.**',
    '**Check the king with your queen.**': '**Da jaque al rey con tu dama.**',
    'Qf7, the only block.': 'Qf7, la única interposición.',
    '**Take on f7.**': '**Captura en f7.**',
    '**One more capture finishes it.**': '**Una captura más lo remata.**',
    '**Re7!!** Right into three defenders.':
      '**¡¡Re7!!** Justo en medio de tres defensores.',
    '**Qd5+.** Check, and the queen has to come back to block.':
      '**Qd5+.** Jaque, y la dama tiene que volver para tapar.',
    "**Qxf7#.** Whatever takes on e7 blocks Black's own defense: **Bxe7 or Nxe7 allow Qf7# at once.** Only Ne5 avoided mate, and Rxd7 still won the queen.":
      '**Qxf7#.** La pieza que capture en e7 bloquea la propia defensa negra: **Bxe7 o Nxe7 permiten Qf7# de inmediato.** Solo Ne5 evitaba el mate, y Rxd7 seguía ganando la dama.',
    'The hardest one': 'La más difícil',
    "**White to move.** Black's queen on c5 looks safe: **the rook on c7 guards it down the c-file.** Fix that.":
      '**Juegan blancas.** La dama negra de c5 parece segura: **la torre de c7 la protege por la columna c.** Arregla eso.',
    '**A check that lands on the c-file.** Between the rook and the queen.':
      '**Un jaque que cae en la columna c.** Entre la torre y la dama.',
    '**The queen is guarded only along the c-file.** What can land on c6, with check?':
      '**La dama solo está protegida por la columna c.** ¿Qué puede caer en c6, con jaque?',
    "bxc6. **Black's own pawn now blocks the rook's view of c5.**":
      'bxc6. **Ahora el propio peón negro tapa la vista de la torre hacia c5.**',
    'BLOCKS THE C-FILE': 'BLOQUEA LA COLUMNA C',
    '**The queen on c5 has no defender now.**':
      '**Ahora la dama de c5 no tiene defensor.**',
    '**Take the queen.**': '**Captura la dama.**',
    '**Nc6+!** Check, and the knight sits right on the c-file.':
      '**¡Nc6+!** Jaque, y el caballo queda justo en la columna c.',
    "**Qxc5.** A knight for a queen. **Black's own recapture blocked its own defense.** A king move instead loses the queen the same way.":
      '**Qxc5.** Un caballo por una dama. **La propia recaptura negra bloqueó su propia defensa.** Una jugada de rey en su lugar pierde la dama igual.',
    'Two more': 'Dos más',
    '**Two more positions.** Same idea: find the square that cuts the line.':
      '**Dos posiciones más.** La misma idea: encuentra la casilla que corta la línea.',
    "**White to move.** Black's rook on a8 guards the queen on d8 along the back rank. **Cut that line.**":
      '**Juegan blancas.** La torre negra de a8 protege la dama de d8 por la última fila. **Corta esa línea.**',
    '**Drop a piece between a8 and d8.** Your bishop can get there.':
      '**Pon una pieza entre a8 y d8.** Tu alfil puede llegar ahí.',
    '**Look at the back rank.** What guards the queen on d8, and how can you block it?':
      '**Mira la última fila.** ¿Qué protege la dama de d8, y cómo puedes bloquearlo?',
    'Rxb8. The rook takes the bishop.': 'Rxb8. La torre captura el alfil.',
    '**Take back on b8 with the queen.**': '**Recaptura en b8 con la dama.**',
    '**Recapture on b8.**': '**Recaptura en b8.**',
    '**Bb8!** Right between the rook and the queen.':
      '**¡Bb8!** Justo entre la torre y la dama.',
    '**Qxb8.** A bishop for a rook, and **your queen now hits d8.** Black loses more material.':
      '**Qxb8.** Un alfil por una torre, y **tu dama ahora ataca d8.** Las negras pierden más material.',
    'The last one': 'El último',
    "**Black to move.** White's queen on h5 guards the rook on d1 along one diagonal. **Cut it, with check.**":
      '**Juegan negras.** La dama blanca de h5 protege la torre de d1 por una diagonal. **Córtala, con jaque.**',
    '**A knight check that lands on the h5-d1 diagonal.**':
      '**Un jaque de caballo que cae en la diagonal h5-d1.**',
    '**Look at the h5-d1 diagonal.** What can you drop on it, with check?':
      '**Mira la diagonal h5-d1.** ¿Qué puedes poner en ella, con jaque?',
    'Qxf3. White takes with the queen. **gxf3 runs into Qxd1+.**':
      'Qxf3. Las blancas capturan con la dama. **gxf3 se topa con Qxd1+.**',
    '**Your rook sees f3.**': '**Tu torre ve f3.**',
    '**Nf3+!** Check, and the knight sits right on the diagonal.':
      '**¡Nf3+!** Jaque, y el caballo queda justo en la diagonal.',
    '**Rxf3.** A knight for a queen. And if White had taken with the pawn, **Qxd1+ and the d-pawn queens.**':
      '**Rxf3.** Un caballo por una dama. Y si las blancas hubieran capturado con el peón, **Qxd1+ y el peón de d corona.**',
  },
  'l3-d27-greco-mate': {
    "Greco's Mate": 'Mate de Greco',
    'Lesson complete.': 'Lección completada.',
    "Greco's mate: **a king behind its own pawns is only as safe as the squares they leave open.** Own the diagonal, open the file, and the king's own pawns do the rest.":
      'Mate de Greco: **un rey detrás de sus propios peones solo está tan seguro como las casillas que estos dejan abiertas.** Domina la diagonal, abre la columna, y los propios peones del rey hacen el resto.',
    'The pawn shelter trap': 'La trampa del refugio de peones',
    'Castled kings feel safe behind their pawns. **Until the pawns become the trap.**':
      'Los reyes enrocados se sienten seguros detrás de sus peones. **Hasta que los peones se convierten en la trampa.**',
    'The bishop already owns the diagonal to g8. **The rook swings to the open h-file: Rh3+.**':
      'El alfil ya domina la diagonal hacia g8. **La torre gira hacia la columna h abierta: Rh3+.**',
    "**Qh4** is the only block. **Rxh4#.** The king's own g7 pawn leaves it nowhere to go.":
      '**Qh4** es la única interposición. **Rxh4#.** El propio peón de g7 del rey no le deja adónde ir.',
    Start: 'Empezar',
    MATE: 'MATE',
    'The pattern': 'El patrón',
    "**The bishop covers g8. The h-file is open.** One move ends it: **Rxh5#.** g8 is covered, g7 is the king's own pawn, and the rook covers h7.":
      '**El alfil cubre g8. La columna h está abierta.** Una jugada lo termina: **Rxh5#.** g8 está cubierta, g7 es un peón del propio rey, y la torre cubre h7.',
    COVERED: 'CUBIERTA',
    'OWN PAWN': 'PEÓN PROPIO',
    'Mate in 2': 'Mate en 2',
    'Now you find it': 'Ahora encuéntrala tú',
    '**Each one ends only when the mate lands.** Hints are there if you need them.':
      '**Cada uno termina solo cuando llega el mate.** Tienes pistas si las necesitas.',
    "Let's go": 'Vamos',
    "**White to move. Mate in 2.** The king's own pawns are the trap. **Drag the king out first.**":
      '**Juegan blancas. Mate en 2.** Los propios peones del rey son la trampa. **Saca primero al rey a rastras.**',
    '**A queen check right next to the king.** The king has to take.':
      '**Un jaque de dama justo al lado del rey.** El rey tiene que capturar.',
    'Not forcing. **Find a queen check next to the king.**':
      'No es forzante. **Encuentra un jaque de dama al lado del rey.**',
    'Kxh7, the only legal move.': 'Kxh7, la única jugada legal.',
    '**Move the bishop off h5 and the rook on h1 gives check.** Where does the bishop go?':
      '**Quita el alfil de h5 y la torre de h1 da jaque.** ¿Adónde va el alfil?',
    '**Move the bishop. Open the h-file for the rook.**':
      '**Mueve el alfil. Abre la columna h para la torre.**',
    '**Qh7+!** A queen sacrifice. **The king has to take.**':
      '**¡Qh7+!** Un sacrificio de dama. **El rey tiene que capturar.**',
    '**Bxf7#.** The bishop steps off the h-file, **the rook on h1 gives check**, and the bishop on f7 covers g6 and g8.':
      '**Bxf7#.** El alfil sale de la columna h, **la torre de h1 da jaque**, y el alfil de f7 cubre g6 y g8.',
    'Mate in 3': 'Mate en 3',
    '**Black to move.** Your queen does more given away than kept. **Take on g3.**':
      '**Juegan negras.** Tu dama hace más entregada que conservada. **Captura en g3.**',
    "**Take the rook on g3.** It's defended. Take it anyway.":
      '**Captura la torre de g3.** Está defendida. Captúrala igualmente.',
    '**Look at what your queen can take on the g-file.**':
      '**Mira qué puede capturar tu dama en la columna g.**',
    'fxg3. White takes the queen.': 'fxg3. Las blancas capturan la dama.',
    '**Your bishop on h6 has a check.**': '**Tu alfil de h6 tiene un jaque.**',
    '**Check the king with your bishop.**': '**Da jaque al rey con tu alfil.**',
    '**The king has two squares.** Both lose.':
      '**El rey tiene dos casillas.** Las dos pierden.',
    '**The rook on d6 swings to the h-file.**':
      '**La torre de d6 gira hacia la columna h.**',
    '**Bring the d6 rook to the h-file.**':
      '**Lleva la torre de d6 a la columna h.**',
    '**Qxg3!** The queen for a rook. **There is more coming.**':
      '**¡Qxg3!** La dama por una torre. **Todavía viene más.**',
    '**Be3+!** Check, and the bishop covers g1.':
      '**¡Be3+!** Jaque, y el alfil cubre g1.',
    "**Rh6#.** The rook comes down the h-file, your bishop covers the escape square, **and White's own g-pawns block the rest.**":
      '**Rh6#.** La torre baja por la columna h, tu alfil cubre la casilla de escape, **y los propios peones de g blancos bloquean el resto.**',
    'The quiet move': 'La jugada tranquila',
    '**Black to move.** Not a one-shot mate. **A knight check, then a quiet move that makes the mate unstoppable.**':
      '**Juegan negras.** No es un mate de una sola jugada. **Un jaque de caballo y luego una jugada tranquila que hace el mate imparable.**',
    '**A knight check first.** White has only one answer.':
      '**Primero un jaque de caballo.** Las blancas tienen una sola respuesta.',
    KING: 'REY',
    '**Look for a knight check first.**':
      '**Busca primero un jaque de caballo.**',
    'axb3, the only legal move.': 'axb3, la única jugada legal.',
    '**No check, no capture.** A quiet pawn move that clears the 6th rank for your rook.':
      '**Sin jaque, sin captura.** Una jugada tranquila de peón que despeja la 6.ª fila para tu torre.',
    "**This one isn't a check.** Clear the 6th rank for your rook.":
      '**Esta no es jaque.** Despeja la 6.ª fila para tu torre.',
    '**White can play anything.** Ra6 is coming no matter what.':
      '**Las blancas pueden jugar cualquier cosa.** Ra6 llega pase lo que pase.',
    '**The rook all the way across the 6th rank.**':
      '**La torre atraviesa toda la 6.ª fila.**',
    '**Bring the rook to the a-file.**': '**Lleva la torre a la columna a.**',
    '**Nb3+!** Check, and the a-pawn has to take.':
      '**¡Nb3+!** Jaque, y el peón de a tiene que capturar.',
    '**b5!** Quiet. **No check, no capture**, and nothing White does stops Ra6.':
      '**¡b5!** Tranquila. **Sin jaque, sin captura**, y nada de lo que hagan las blancas impide Ra6.',
    "**Ra6#.** The same shape on the other side: **White's own pawn on b2 boxes the king in**, and your bishop on f5 covers b1.":
      '**Ra6#.** La misma forma al otro lado: **el propio peón blanco de b2 encierra al rey**, y tu alfil de f5 cubre b1.',
    'Mate in 4': 'Mate en 4',
    '**White to move. Mate in 4.** The pieces are almost there. **The queen has to go first.**':
      '**Juegan blancas. Mate en 4.** Las piezas casi están. **La dama tiene que ir primero.**',
    "**A queen sacrifice with check, on the king's back rank.**":
      '**Un sacrificio de dama con jaque, en la última fila del rey.**',
    '**Look for a queen sacrifice with check.**':
      '**Busca un sacrificio de dama con jaque.**',
    'Kxg8, the only legal move.': 'Kxg8, la única jugada legal.',
    '**Your bishop checks on the diagonal the queen just opened.**':
      '**Tu alfil da jaque por la diagonal que acaba de abrir la dama.**',
    '**Bishop check on the long diagonal.**':
      '**Jaque de alfil por la gran diagonal.**',
    '**Swing the rook to the open h-file.**':
      '**Gira la torre hacia la columna h abierta.**',
    '**Rook to the h-file, with check.**':
      '**Torre a la columna h, con jaque.**',
    'Qh4, the only block.': 'Qh4, la única interposición.',
    '**Take the blocker.**': '**Captura la pieza que tapa.**',
    '**One more capture on h4.**': '**Una captura más en h4.**',
    '**Qg8+!!** The whole queen. **The king has to take.**':
      '**¡¡Qg8+!!** La dama entera. **El rey tiene que capturar.**',
    '**Bd5+!** Now the bishop owns the diagonal to g8.':
      '**¡Bd5+!** Ahora el alfil domina la diagonal hacia g8.',
    '**Rh3+!** Down the h-file.': '**¡Rh3+!** Por la columna h.',
    '**Rxh4#.** The bishop on d5 still covers g8. **The same mate as the intro**, two moves later.':
      '**Rxh4#.** El alfil de d5 sigue cubriendo g8. **El mismo mate que en la introducción**, dos jugadas después.',
  },
  'l3-d28-isolated-queen-pawn': {
    'Isolated Queen Pawn': 'Peón de dama aislado',
    'Lesson complete.': 'Lección completada.',
    "The isolated pawn does two different jobs. **Fuel for an attack while the board is full, a target once it's empty.** Know which game you're in, and play it that way.":
      'El peón aislado hace dos trabajos distintos. **Combustible para un ataque mientras el tablero está lleno, un objetivo cuando se vacía.** Ten claro en qué partida estás y juégala así.',
    'Weapon or weakness': 'Arma o debilidad',
    'An isolated pawn has **no pawn beside it.**':
      'Un peón aislado no tiene **ningún peón al lado.**',
    'An isolated pawn has **no pawn beside it.** No pawn can ever come to defend it.':
      'Un peón aislado no tiene **ningún peón al lado.** Ningún peón podrá venir nunca a defenderlo.',
    'Weapon or weakness? **It depends on what else is still on the board.**':
      '¿Arma o debilidad? **Depende de qué más quede en el tablero.**',
    'Go!': '¡Vamos!',
    'Spot it': 'Encuéntralo',
    "**Look at White's pawns.** Nothing on the c-file, nothing on the e-file. **d4 stands alone**, and no pawn can ever come to defend it. **That's an isolated pawn.**":
      '**Mira los peones blancos.** Nada en la columna c, nada en la columna e. **d4 está solo**, y ningún peón podrá venir nunca a defenderlo. **Eso es un peón aislado.**',
    'ISOLATED PAWN': 'PEÓN AISLADO',
    'Two faces': 'Dos caras',
    "**Remember this: it cuts both ways.** Sometimes it's an advantage, sometimes a weakness. **The rest of this lesson is telling the two apart.**":
      '**Recuerda esto: corta por los dos lados.** A veces es una ventaja, a veces una debilidad. **El resto de esta lección consiste en distinguir las dos.**',
    'The advantage case': 'El caso de la ventaja',
    '**The board is still full of pieces**, and the space behind d4 fuels a real attack. Black plays a6, a quiet move. **Find the winning strike.**':
      '**El tablero sigue lleno de piezas**, y el espacio detrás de d4 alimenta un ataque de verdad. Las negras juegan a6, una jugada tranquila. **Encuentra el golpe ganador.**',
    '**One black piece guards h7 alone.** Remove it.':
      '**Una sola pieza negra protege h7.** Elimínala.',
    DEFENDER: 'DEFENSOR',
    "**What's guarding h7?** Remove it.": '**¿Qué protege h7?** Elimínalo.',
    'gxf6. Taking back opens the king even more.':
      'gxf6. Recapturar abre todavía más al rey.',
    '**Your queen has a clear diagonal to h7.**':
      '**Tu dama tiene una diagonal libre hasta h7.**',
    '**h7 just lost its guard.**': '**h7 acaba de perder a su protector.**',
    '**Bxf6!** The knight was the only guard on h7.':
      '**¡Bxf6!** El caballo era el único protector de h7.',
    "**Qxh7#.** Lots of pieces and a target: **the isolated pawn gave you the space to set this up.** Black's best try was g6, and it still loses.":
      '**Qxh7#.** Muchas piezas y un objetivo: **el peón aislado te dio el espacio para montar esto.** El mejor intento de las negras era g6, y aun así pierde.',
    'Quick check': 'Prueba rápida',
    '**With this many pieces on the board**, what should the side with the isolated pawn do?':
      '**Con tantas piezas en el tablero**, ¿qué debe hacer el bando del peón aislado?',
    'Keep the pieces on and attack': 'Mantener las piezas y atacar',
    'Trade pieces as fast as possible': 'Cambiar piezas lo más rápido posible',
    "**Don't trade, attack.** More pieces, more ways to use the space the pawn gives you.":
      '**No cambies, ataca.** Más piezas, más formas de aprovechar el espacio que te da el peón.',
    '**Other way around.** With this many pieces on, trading just hands the advantage away. **Keep them and come forward.**':
      '**Es al revés.** Con tantas piezas en juego, cambiar solo regala la ventaja. **Mantenlas y avanza.**',
    'The weakness case': 'El caso de la debilidad',
    '**Now the other face.** Most pieces are gone. **No attack left**, and d4 is just a target the opponent can lean on, with no counterplay to worry about.':
      '**Ahora la otra cara.** Casi todas las piezas han desaparecido. **No queda ataque**, y d4 es solo un objetivo sobre el que el rival puede presionar, sin contrajuego del que preocuparse.',
    "ALL THAT'S LEFT": 'ES TODO LO QUE QUEDA',
    TARGET: 'OBJETIVO',
    '**Nd5.** The knight parks right in front of the isolated pawn, **on a square no white pawn can ever attack.** From here Black leans on d4 and waits.':
      '**Nd5.** El caballo se instala justo delante del peón aislado, **en una casilla que ningún peón blanco podrá atacar nunca.** Desde aquí las negras presionan d4 y esperan.',
    BLOCKADE: 'BLOQUEO',
    '**So when does the isolated pawn become a real weakness?**':
      '**Entonces, ¿cuándo se convierte el peón aislado en una debilidad de verdad?**',
    'In a simple position, most pieces traded':
      'En una posición sencilla, con la mayoría de las piezas cambiadas',
    'In a complex position, full of pieces':
      'En una posición compleja, llena de piezas',
    "**Right: simple positions.** No attack to make up for the weakness. **Lots of pieces: keep them and attack. Pieces gone: it's a target.**":
      '**Correcto: en posiciones sencillas.** No hay ataque que compense la debilidad. **Muchas piezas: mantenlas y ataca. Sin piezas: es un objetivo.**',
    "**The other way around.** Full of pieces, the isolated pawn's side is the dangerous one. **Simplified, it's just a target.**":
      '**Es al revés.** Con el tablero lleno, el bando del peón aislado es el peligroso. **Simplificado, es solo un objetivo.**',
    'Your turn': 'Tu turno',
    'One more test': 'Una prueba más',
    "**You've seen this attacking idea once already.** Now find it yourself.":
      '**Ya has visto esta idea de ataque una vez.** Ahora encuéntrala tú.',
    "Let's go": 'Vamos',
    '**White to move.** Find the move that sets up the attack on h7.':
      '**Juegan blancas.** Encuentra la jugada que prepara el ataque sobre h7.',
    '**Pin the knight on f6.** It is the only guard of h7.':
      '**Clava el caballo de f6.** Es el único protector de h7.',
    '**Not that one.** Which bishop move puts pressure on the f6 knight, the guard of h7?':
      '**Esa no.** ¿Qué jugada de alfil presiona al caballo de f6, el protector de h7?',
    'h6. Black asks the bishop what it wants.':
      'h6. Las negras le preguntan al alfil qué quiere.',
    '**Remove the defender of h7.**': '**Elimina al defensor de h7.**',
    '**Take the piece that guards h7.**':
      '**Captura la pieza que protege h7.**',
    'Bxf6. Black takes back.': 'Bxf6. Las negras recapturan.',
    '**h7 has no guard left.**': '**A h7 no le queda protector.**',
    '**Bg5!** Same idea as before: pin the knight and aim at h7.':
      '**¡Bg5!** La misma idea que antes: clava el caballo y apunta a h7.',
    '**Bxf6!** The guard of h7 is gone.':
      '**¡Bxf6!** El protector de h7 ha desaparecido.',
    '**Qh7#. Well found.** Same pattern as the lesson: **remove the guard of h7, then mate.**':
      '**Qh7#. Bien visto.** El mismo patrón que en la lección: **elimina al protector de h7 y da mate.**',
  },
  'l3-d29-two-bishops-mate': {
    'Two Bishops Mate': 'Mate con dos alfiles',
    'Lesson complete.': 'Lección completada.',
    'Two bishops mate every time, **but only with your king doing real work**, and only in a corner, never just the edge. **Build the fence, bring the king up, finish it there.**':
      'Dos alfiles dan mate siempre, **pero solo con tu rey haciendo un trabajo de verdad**, y solo en una esquina, nunca en cualquier borde. **Construye la valla, acerca el rey y remata ahí.**',
    'Into the corner': 'Hacia la esquina',
    'Two bishops vs. a lone king': 'Dos alfiles contra un rey solo',
    "Two bishops always mate a lone king. **They can't do it alone.** Watch for three pictures:":
      'Dos alfiles siempre dan mate a un rey solo. **Pero no pueden hacerlo solos.** Fíjate en tres imágenes:',
    '**Your king joins the fight.**': '**Tu rey se une a la lucha.**',
    "**The bishops build a fence** the king can't cross.":
      '**Los alfiles construyen una valla** que el rey no puede cruzar.',
    '**Only a corner finishes it.** Not just any edge.':
      '**Solo una esquina lo remata.** No cualquier borde.',
    'Start!': '¡Empezar!',
    'Play each move as it shows up. **Drag it, or tap it below.**':
      'Juega cada jugada cuando aparezca. **Arrástrala o púlsala abajo.**',
    "We're learning this exact mate right now. **Follow along**, and once you've got the pattern, add your own flair.":
      'Vamos a aprender exactamente este mate ahora mismo. **Síguelo**, y cuando tengas el patrón, ponle tu propio estilo.',
    'Two bishops': 'Dos alfiles',
    '**Bf2.** A small repositioning move. This bishop is getting ready to join the fence.':
      '**Bf2.** Una pequeña jugada de recolocación. Este alfil se prepara para unirse a la valla.',
    'Kd7. The lone king has one job: **stay central and free as long as it can.**':
      'Kd7. El rey solo tiene una tarea: **seguir en el centro y libre todo lo que pueda.**',
    '**Bring your king forward.**': '**Adelanta tu rey.**',
    'The king joins the fight': 'El rey se une a la lucha',
    'Two bishops alone **can never** force mate. **Your own king has to walk forward** and do real work: cover squares, cut off escapes, stand next to the enemy king at the finish.':
      'Dos alfiles solos **nunca** pueden forzar el mate. **Tu propio rey tiene que avanzar** y hacer un trabajo de verdad: cubrir casillas, cortar huidas, ponerse al lado del rey enemigo al final.',
    'Got it!': '¡Entendido!',
    '**Kd5.** The king comes forward. **From here on it works as hard as the bishops.**':
      '**Kd5.** El rey avanza. **A partir de aquí trabaja tanto como los alfiles.**',
    '**Kd6.** Keep marching.': '**Kd6.** Sigue avanzando.',
    'Kd8. Still looking for room.': 'Kd8. Todavía busca espacio.',
    "Ke8. **It's running out of central squares.**":
      'Ke8. **Se está quedando sin casillas centrales.**',
    '**Build the fence**, then walk the king up behind it.':
      '**Construye la valla**, y luego acerca el rey por detrás de ella.',
    'The bishop fence': 'La valla de alfiles',
    "One bishop on light squares, one on dark, side by side: **together they build a wall the king can't step through.** Push that wall forward one step at a time and the king's space keeps shrinking.":
      'Un alfil en casillas claras y otro en oscuras, uno al lado del otro: **juntos forman un muro que el rey no puede atravesar.** Empuja ese muro un paso cada vez y el espacio del rey no deja de encogerse.',
    FENCE: 'VALLA',
    '**Bh4.** Both bishops now cut off the kingside. **That is where this king gets trapped.**':
      '**Bh4.** Ahora los dos alfiles cortan el flanco de rey. **Ahí es donde queda atrapado este rey.**',
    '**Ke5.** The king closes the distance.':
      '**Ke5.** El rey acorta la distancia.',
    '**Kf6.** Right behind the fence.': '**Kf6.** Justo detrás de la valla.',
    '**Kg6.** Close enough to help finish it.':
      '**Kg6.** Lo bastante cerca para ayudar a rematar.',
    'Kf7. Trying for the center. **The fence already closes it off.**':
      'Kf7. Intenta ir al centro. **La valla ya lo cierra.**',
    'Kg8. Pushed toward the corner.': 'Kg8. Empujado hacia la esquina.',
    'Kf8. Shuffling along the back rank.':
      'Kf8. Yendo y viniendo por la última fila.',
    'Kg8. **Stuck on the back rank, one corner away.**':
      'Kg8. **Atascado en la última fila, a un paso de la esquina.**',
    '**Steer the king into h8**, then finish it.':
      '**Conduce al rey hasta h8**, y luego remata.',
    'Only a corner finishes it': 'Solo una esquina lo remata',
    'With a rook you can mate on any edge square. **With two bishops, only in a corner.** It takes a light and a dark diagonal covering the escape squares at once, and **only a corner gives that geometry.**':
      'Con una torre puedes dar mate en cualquier casilla del borde. **Con dos alfiles, solo en una esquina.** Hace falta una diagonal clara y otra oscura cubriendo a la vez las casillas de escape, y **solo una esquina ofrece esa geometría.**',
    CORNER: 'ESQUINA',
    '**Be7.** f8 is cut off. **Only the h8 corner is left.**':
      '**Be7.** f8 queda cortada. **Solo queda la esquina h8.**',
    '**Bg4.** The second bishop heads for the mating diagonal.':
      '**Bg4.** El segundo alfil va hacia la diagonal del mate.',
    '**Be6+!** Check, and one square left.':
      '**¡Be6+!** Jaque, y queda una casilla.',
    'Kh8. **Exactly where this has been heading.**':
      'Kh8. **Justo hacia donde iba todo esto.**',
    'Kg8, the only legal square.': 'Kg8, la única casilla legal.',
    'Kh8. Forced. **The net is set.**':
      'Kh8. Forzado. **La red está tendida.**',
    '**Bf6#.** Your king covers g7 and h7, the f6 bishop gives check, **the e6 bishop covers g8.** King in, fence built, corner reached.':
      '**Bf6#.** Tu rey cubre g7 y h7, el alfil de f6 da jaque, **el alfil de e6 cubre g8.** Rey dentro, valla construida, esquina alcanzada.',
  },
  'l3-d30-graduation-test-1': {
    'Graduation 3.0: Test 1': 'Examen final 3.0: prueba 1',
    'Graduation 3.0 · Test 1': 'Examen final 3.0 · Prueba 1',
    'Graduation Test 1 of 2': 'Examen final: prueba 1 de 2',
    'Everything from Course 3 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.':
      'Todo el Curso 3 hasta ahora, en un examen. **Quince preguntas**, mezclando juego en el tablero y test. Consigue un **60%** para pasar a la prueba final.',
    'Start test': 'Empezar el examen',
    'Removing the defender': 'Eliminación del defensor',
    "**Black to move.** White's king is the only defender of the rook on e1. **Win material.**":
      '**Juegan negras.** El rey blanco es el único defensor de la torre de e1. **Gana material.**',
    'Not the strongest shot. **Look at what defends the e1 rook**, then at what you can throw at it.':
      'No es el golpe más fuerte. **Mira qué defiende la torre de e1**, y luego qué le puedes lanzar.',
    '**Rxe1.** Bxg2+ dragged the king away from e1. **The rook was left with no defender.**':
      '**Rxe1.** Bxg2+ alejó al rey de e1. **La torre se quedó sin defensor.**',
    "Boden's mate": 'Mate de Boden',
    "**Black to move.** Two bishops already aim at the squares around White's king. **Mate in 1.**":
      '**Juegan negras.** Dos alfiles ya apuntan a las casillas alrededor del rey blanco. **Mate en 1.**',
    'Not mate. **Count every square around the king.** One bishop already covers b1.':
      'No es mate. **Cuenta cada casilla alrededor del rey.** Un alfil ya cubre b1.',
    "**Ba3#.** The d3 bishop covers b1, Ba3 checks from the other side. **That's Boden's mate.**":
      '**Ba3#.** El alfil de d3 cubre b1, Ba3 da jaque desde el otro lado. **Eso es el mate de Boden.**',
    'The Lucena bridge': 'El puente de Lucena',
    "**White to move. You're in check.** Escape it and win.":
      '**Juegan blancas. Estás en jaque.** Sal de él y gana.',
    'That gets you out of check. **Look at what happens to the pawn** once the king steps away.':
      'Eso te saca del jaque. **Mira qué le pasa al peón** cuando el rey se aparta.',
    '**Rb4!** Blocks the check and builds the bridge. **Nothing stops b8=Q now.**':
      '**¡Rb4!** Tapa el jaque y construye el puente. **Ahora nada impide b8=Q.**',
    'Good vs bad bishop': 'Alfil bueno vs. alfil malo',
    "Two bishops. **Which one is earning its keep:** White's on d3 or Black's on c8?":
      'Dos alfiles. **¿Cuál se está ganando el sueldo:** el blanco de d3 o el negro de c8?',
    "White's bishop": 'El alfil blanco',
    "Black's bishop": 'El alfil negro',
    "Right. **White's bishop has an open road to h7.** Black's is boxed in on c8 behind its own pawns.":
      'Correcto. **El alfil blanco tiene el camino libre hasta h7.** El negro está encerrado en c8 detrás de sus propios peones.',
    "It's **White's bishop.** Its diagonal runs all the way to h7. **Black's barely has a square to go to.**":
      'Es el **alfil blanco.** Su diagonal llega hasta h7. **El negro apenas tiene una casilla adonde ir.**',
    BISHOP: 'ALFIL',
    'Trapped piece': 'Pieza atrapada',
    "**White to move.** Black's rook on h4 is boxed in by pawns. **Bring the king.**":
      '**Juegan blancas.** La torre negra de h4 está encerrada por peones. **Trae al rey.**',
    '**The rook can still hold on.** Your king has to close in.':
      '**La torre todavía puede aguantar.** Tu rey tiene que acercarse.',
    '**Kxh4.** The rook had no safe square anywhere. **It was lost the moment your king came.**':
      '**Kxh4.** La torre no tenía casilla segura en ninguna parte. **Estaba perdida en cuanto llegó tu rey.**',
    'The Philidor position': 'La posición de Philidor',
    "**White to move.** Put your rook on the rank between Black's king and pawn.":
      '**Juegan blancas.** Pon tu torre en la fila entre el rey y el peón negros.',
    "That doesn't block anything yet. **Which rank is between the king and the pawn?**":
      'Eso todavía no bloquea nada. **¿Qué fila está entre el rey y el peón?**',
    "**Ra3!** The king can't cross that rank. **One move sets up the whole Philidor defense.**":
      '**¡Ra3!** El rey no puede cruzar esa fila. **Una jugada monta toda la defensa de Philidor.**',
    Outposts: 'Puestos avanzados',
    'A square is a real **outpost** for your knight when...':
      'Una casilla es un **puesto avanzado** de verdad para tu caballo cuando...',
    'Enemy pawns can never attack it, and your own pawn guards it':
      'Los peones enemigos nunca pueden atacarla, y un peón tuyo la protege',
    "It's on the opponent's half of the board":
      'Está en la mitad del tablero del rival',
    "It's defended by two of your pieces": 'La defienden dos de tus piezas',
    'Right. **Both have to be true:** no enemy pawn can reach it, and one of yours guards it.':
      'Correcto. **Tienen que cumplirse las dos cosas:** ningún peón enemigo llega a ella, y uno de los tuyos la protege.',
    'An outpost needs **both**: enemy pawns can never attack it, **and one of your own pawns guards it.** Being far up the board is not enough.':
      'Un puesto avanzado necesita **las dos cosas**: los peones enemigos nunca pueden atacarlo, **y uno de tus peones lo protege.** Estar muy adelantado en el tablero no basta.',
    OUTPOST: 'PUESTO AVANZADO',
    'Hook mate': 'Mate del gancho',
    "**Black to move. Mate in 2.** White's king is boxed in by its own pawns. **Find the check that leaves it one square.**":
      '**Juegan negras. Mate en 2.** El rey blanco está encerrado por sus propios peones. **Encuentra el jaque que le deja una sola casilla.**',
    "Not quite. **Look for a knight check the king can't walk away from.**":
      'Casi. **Busca un jaque de caballo del que el rey no se pueda alejar.**',
    '**Rxg3#.** Nf5+ left the king one square, and **the rook took the last pawn guarding it.**':
      '**Rxg3#.** Nf5+ dejó al rey con una casilla, y **la torre se llevó el último peón que lo protegía.**',
    'Pawn structures': 'Estructuras de peones',
    'What **pawn structure** is this?':
      '¿Qué **estructura de peones** es esta?',
    'Doubled pawns': 'Peones doblados',
    'Tripled pawns': 'Peones triplicados',
    'Double-isolated pawns': 'Peones doblados y aislados',
    'Hanging pawns': 'Peones colgantes',
    'Right. **Tripled pawns.** Three pawns stuck on the d-file.':
      'Correcto. **Peones triplicados.** Tres peones atascados en la columna d.',
    "It's **tripled pawns.** Count the pawns on the d-file: **three, not two.**":
      'Son **peones triplicados.** Cuenta los peones de la columna d: **tres, no dos.**',
    'Opening principles': 'Principios de apertura',
    "White's queen moved **three times** before White developed. The queen was never lost. **What was the real problem?**":
      'La dama blanca se movió **tres veces** antes de que las blancas desarrollaran. La dama nunca se perdió. **¿Cuál era el problema de verdad?**',
    'Every queen move was a tempo that should have gone to development and king safety':
      'Cada jugada de dama fue un tiempo que debía haber ido al desarrollo y a la seguridad del rey',
    "You can't move the queen more than once before move 10":
      'No se puede mover la dama más de una vez antes de la jugada 10',
    'A queen that moves twice always gets trapped':
      'Una dama que se mueve dos veces siempre acaba atrapada',
    "Right. **The problem was time.** Every extra queen move is a move another piece didn't get.":
      'Correcto. **El problema era el tiempo.** Cada jugada extra de dama es una jugada que no ha recibido otra pieza.',
    'The cost was **tempo, not safety.** Three queen moves meant three moves that did nothing for development or the king.':
      'El coste fue **tiempo, no seguridad.** Tres jugadas de dama fueron tres jugadas que no hicieron nada por el desarrollo ni por el rey.',
    QUEEN: 'DAMA',
    HOME: 'CASA',
    Intermezzo: 'Jugada intermedia',
    '**Black to move.** The rooks on d8 and f8 face each other. **Before you trade, look for a check.**':
      '**Juegan negras.** Las torres de d8 y f8 están frente a frente. **Antes de cambiar, busca un jaque.**',
    "Not yet. **The rook trade isn't going anywhere.** Check first, it wins something extra.":
      'Todavía no. **El cambio de torres no se va a ir a ninguna parte.** Primero el jaque, que gana algo de más.',
    '**Rxd8.** Nxf3+ took a rook with check. **Two rooks instead of one.**':
      '**Rxd8.** Nxf3+ se llevó una torre con jaque. **Dos torres en vez de una.**',
    'Epaulette mate': 'Mate de las charreteras',
    "**White to move. Mate in 2.** Black's own rooks box the king in. **Find the queen move that forces its hand.**":
      '**Juegan blancas. Mate en 2.** Las propias torres negras encierran al rey. **Encuentra la jugada de dama que lo obliga.**',
    'Not forcing enough. **A queen capture with check the king cannot ignore.**':
      'No es lo bastante forzante. **Una captura de dama con jaque que el rey no puede ignorar.**',
    "**Rxg6#.** Qxg6+ forced hxg6, then the rook mated. **The king's own rooks sealed both sides.**":
      '**Rxg6#.** Qxg6+ forzó hxg6, y luego la torre dio mate. **Las propias torres del rey cerraron los dos lados.**',
    'The wrong bishop': 'El alfil equivocado',
    'Black has only a king, down a bishop and a pawn. **How is Black doing?**':
      'Las negras solo tienen el rey, con un alfil y un peón de menos. **¿Cómo van las negras?**',
    Losing: 'Perdiendo',
    'Draw, whatever White tries':
      'Tablas, intenten lo que intenten las blancas',
    Winning: 'Ganando',
    'Right. **Dead draw.** The light-squared bishop can never control h8, a dark square.':
      'Correcto. **Tablas muertas.** El alfil de casillas claras nunca podrá controlar h8, una casilla oscura.',
    "It's a **draw.** The pawn queens on h8, a dark square, and **the bishop only covers light ones.**":
      'Son **tablas.** El peón corona en h8, una casilla oscura, y **el alfil solo cubre las claras.**',
    DARK: 'OSCURA',
    'Minority attack': 'Ataque de minorías',
    'In a minority attack you trade off your own queenside pawns on purpose. **What is the goal?**':
      'En un ataque de minorías cambias a propósito tus propios peones del flanco de dama. **¿Cuál es el objetivo?**',
    'Win material from the pawn trade':
      'Ganar material con el cambio de peones',
    'Leave a pawn that no other pawn can ever defend':
      'Dejar un peón que ningún otro peón podrá defender nunca',
    'Open your own king for an attack': 'Abrir tu propio rey para un ataque',
    'Right. **The trade is even.** The prize is the pawn it leaves behind, weak for good.':
      'Correcto. **El cambio es igualado.** El premio es el peón que deja atrás, débil para siempre.',
    "It's about **a permanent weakness**, not material. The prize is the pawn left behind that **no other pawn can ever defend.**":
      'Se trata de **una debilidad permanente**, no de material. El premio es el peón que queda atrás y que **ningún otro peón podrá defender nunca.**',
    WEAK: 'DÉBIL',
    Interference: 'Interferencia',
    "**Black to move.** White's queen on a6 guards something far away, along one diagonal. **Cut that line.**":
      '**Juegan negras.** La dama blanca de a6 protege algo lejano, por una diagonal. **Corta esa línea.**',
    '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?':
      '**Mira la diagonal a6-e2.** ¿Qué puedes poner justo en mitad de ella?',
    "**Bb5!** Right onto the a6-e2 diagonal. **The queen can't guard e2 anymore**, and White has to give her up to avoid mate there.":
      '**¡Bb5!** Justo en la diagonal a6-e2. **La dama ya no puede proteger e2**, y las blancas tienen que entregarla para evitar el mate ahí.',
    'Test 1 passed': 'Prueba 1 superada',
    'On to the final one.': 'A por la última.',
    'Start Test 2': 'Empezar la prueba 2',
    'Not quite': 'Todavía no',
    'You need **60%** to move on. **Give it another run.**':
      'Necesitas un **60 %** para seguir. **Inténtalo otra vez.**',
  },
  'l3-d31-graduation-test-2': {
    'Graduation 3.0: Test 2 (Final)': 'Examen final 3.0: prueba 2 (la última)',
    'Graduation 3.0 · Final': 'Examen final 3.0 · Última prueba',
    'Graduation Test 2 of 2: Final': 'Examen final: prueba 2 de 2, la última',
    '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 3.':
      '**La última.** Quince preguntas más, mezclando juego en el tablero y test. Apruébala con un **60%** y completas el Curso 3.',
    'Start test': 'Empezar el examen',
    "Greco's mate": 'Mate de Greco',
    '**White to move.** The bishop covers g8, the h-file is open. **One move ends it.**':
      '**Juegan blancas.** El alfil cubre g8, la columna h está abierta. **Una jugada lo termina.**',
    'Not mate yet. **Look at what the c4 bishop covers**, and at what stands on the h-file.':
      'Todavía no es mate. **Mira qué cubre el alfil de c4**, y qué hay en la columna h.',
    "**Rxh5#.** g8 is covered, g7 is the king's own pawn, the rook covers h7. **Greco's mate.**":
      '**Rxh5#.** g8 está cubierta, g7 es un peón del propio rey, la torre cubre h7. **Mate de Greco.**',
    'The quiet move': 'La jugada tranquila',
    "**Black to move. Mate in 2.** No check, no capture. **Find the quiet move that sets up Greco's mate.**":
      '**Juegan negras. Mate en 2.** Sin jaque, sin captura. **Encuentra la jugada tranquila que prepara el mate de Greco.**',
    '**Your own b6 pawn blocks the 6th rank.** Clear it for the rook.':
      '**Tu propio peón de b6 bloquea la 6.ª fila.** Despéjala para la torre.',
    "**Ra6#.** b5 cleared the 6th rank. **The b2 pawn boxes the king in, your f5 bishop covers b1.** Greco's mate.":
      '**Ra6#.** b5 despejó la 6.ª fila. **El peón de b2 encierra al rey, tu alfil de f5 cubre b1.** Mate de Greco.',
    'Mate in three': 'Mate en tres',
    '**Black to move. Mate in 3.** It starts with a sacrifice.':
      '**Juegan negras. Mate en 3.** Empieza con un sacrificio.',
    'Not forcing. **A knight check that forces the bishop to take.**':
      'No es forzante. **Un jaque de caballo que obliga al alfil a capturar.**',
    '**Qf3#.** The knight sacrifice pulled the bishop away, and the queen check sent it back. **Three forcing moves.**':
      '**Qf3#.** El sacrificio de caballo sacó al alfil de su sitio, y el jaque de dama lo hizo volver. **Tres jugadas forzantes.**',
    'The backward pawn': 'El peón retrasado',
    "**You're Black.** Your d6 pawn is about to become backward for good. **Get rid of the weakness.**":
      '**Juegas con negras.** Tu peón de d6 está a punto de quedar retrasado para siempre. **Quítate la debilidad de encima.**',
    '**The d6 pawn can still move.** What if it just goes forward?':
      '**El peón de d6 todavía puede moverse.** ¿Y si simplemente avanza?',
    "**d5!** It isn't backward anymore. **Fix your own weakness while you still can.**":
      '**¡d5!** Ya no está retrasado. **Arregla tu propia debilidad mientras todavía puedes.**',
    'Isolated pawn': 'Peón aislado',
    "Look at White's pawn on d4. **What makes it isolated?**":
      'Mira el peón blanco de d4. **¿Qué lo convierte en aislado?**',
    'No white pawn on the c-file or the e-file':
      'Ningún peón blanco en la columna c ni en la columna e',
    "It's on the 4th rank": 'Está en la 4.ª fila',
    "It's the only central pawn on the board":
      'Es el único peón central del tablero',
    'Right. **Nothing on c or e**, so no pawn can ever defend it.':
      'Correcto. **Nada en c ni en e**, así que ningún peón podrá defenderlo nunca.',
    "It's isolated because **there's no white pawn on the c-file or the e-file.** The neighboring files decide it, not the rank.":
      'Es aislado porque **no hay ningún peón blanco en la columna c ni en la columna e.** Lo deciden las columnas vecinas, no la fila.',
    'THIS PAWN': 'ESTE PEÓN',
    'Isolated pawn: attack': 'Peón aislado: ataque',
    '**White to move.** Your pieces are aimed at the king. **Find the winning strike.**':
      '**Juegan blancas.** Tus piezas apuntan al rey. **Encuentra el golpe ganador.**',
    "**What's guarding h7?** Remove it.": '**¿Qué protege h7?** Elimínalo.',
    '**Qxh7#.** Bxf6 removed the only guard of h7. **The isolated pawn gave you the space for this.**':
      '**Qxh7#.** Bxf6 eliminó al único protector de h7. **El peón aislado te dio el espacio para esto.**',
    'The Dragon': 'El Dragón',
    "**You're Black.** 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3. **Play the move that names the Dragon.**":
      '**Juegas con negras.** 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3. **Juega la jugada que da nombre al Dragón.**',
    '**The bishop wants the long diagonal.** Make room for it on g7.':
      '**El alfil quiere la gran diagonal.** Hazle sitio en g7.',
    "**g6!** The bishop goes to g7 next. **That's the Dragon.**":
      '**¡g6!** El alfil va a g7 a continuación. **Eso es el Dragón.**',
    "Queen's Gambit": 'Gambito de Dama',
    "**White to move.** Queen's Gambit Declined, move 4. **Pin the f6 knight to the queen.**":
      '**Juegan blancas.** Gambito de Dama Rehusado, jugada 4. **Clava el caballo de f6 a la dama.**',
    "**The f6 knight stands in front of Black's queen.** Which bishop move pins it?":
      '**El caballo de f6 está delante de la dama negra.** ¿Qué jugada de alfil lo clava?',
    "**Bg5!** The knight can't move without losing the queen. **The main line of the Queen's Gambit.**":
      '**¡Bg5!** El caballo no puede moverse sin perder la dama. **La línea principal del Gambito de Dama.**',
    'The opposition': 'La oposición',
    "**Black to move.** Only one move holds the draw. **Don't let the white king get ahead of its pawn.**":
      '**Juegan negras.** Solo una jugada aguanta las tablas. **No dejes que el rey blanco se ponga por delante de su peón.**',
    '**That one loses.** Face the white king on the same file, two squares apart.':
      '**Esa pierde.** Ponte frente al rey blanco en la misma columna, a dos casillas.',
    '**Ke6. Opposition.** Every other move lets the king through and loses.':
      '**Ke6. Oposición.** Cualquier otra jugada deja pasar al rey y pierde.',
    Zugzwang: 'Zugzwang',
    "**White to move.** Black's king can't move. **Find the rook move that leaves Black no safe move anywhere.**":
      '**Juegan blancas.** El rey negro no puede moverse. **Encuentra la jugada de torre que no deja a las negras ninguna jugada segura.**',
    "Not forcing enough. **Take away the bishop's and the pawn's safe moves too.**":
      'No es lo bastante forzante. **Quítales también las jugadas seguras al alfil y al peón.**',
    '**Mate.** After Ra6 every Black move lost. **That is zugzwang.**':
      '**Mate.** Después de Ra6 cualquier jugada negra perdía. **Eso es zugzwang.**',
    Interference: 'Interferencia',
    "**White to move.** Black's queen on d8 guards the a8 rook. **Cut the line.**":
      '**Juegan blancas.** La dama negra de d8 protege la torre de a8. **Corta la línea.**',
    '**Drop a piece between the d8 queen and the a8 rook.**':
      '**Pon una pieza entre la dama de d8 y la torre de a8.**',
    "**Qxb8.** Bb8 cut the queen off from a8. **The rook couldn't be guarded anymore.**":
      '**Qxb8.** Bb8 cortó a la dama de a8. **La torre ya no podía estar protegida.**',
    Overloading: 'Sobrecarga',
    '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**':
      '**Juegan blancas.** Un peón negro protege dos piezas. **Encuéntralo y luego captura la primera pieza.**',
    '**Which black pawn is doing two jobs?** Make it choose.':
      '**¿Qué peón negro está haciendo dos tareas?** Oblígalo a elegir.',
    '**Qxd5+.** The c6 pawn could only guard one piece. **Overloaded.**':
      '**Qxd5+.** El peón de c6 solo podía proteger una pieza. **Sobrecargado.**',
    'What rooks love': 'Lo que les gusta a las torres',
    'Where does a rook do its best work?':
      '¿Dónde hace una torre su mejor trabajo?',
    'On open files and the 7th rank': 'En columnas abiertas y en la 7.ª fila',
    'Behind its own pawns, guarding them':
      'Detrás de sus propios peones, protegiéndolos',
    'In the corner, next to the king': 'En la esquina, junto al rey',
    "Right. **Open files and the 7th rank.** That's where a rook has room to attack.":
      'Correcto. **Columnas abiertas y la 7.ª fila.** Ahí es donde una torre tiene espacio para atacar.',
    'Rooks love **open files and the 7th rank.** Behind pawns or in the corner, they do nothing.':
      'A las torres les encantan **las columnas abiertas y la 7.ª fila.** Detrás de los peones o en la esquina, no hacen nada.',
    ROOK: 'TORRE',
    'Finish it': 'Remátalo',
    '**White to move.** The net is set. **Finish it.**':
      '**Juegan blancas.** La red está tendida. **Remátalo.**',
    '**Your king already covers g7 and h7.** Which bishop can check along the long diagonal?':
      '**Tu rey ya cubre g7 y h7.** ¿Qué alfil puede dar jaque por la gran diagonal?',
    '**Bf6#.** King covers g7 and h7, the f6 bishop checks, the e6 bishop covers g8. **The whole technique.**':
      '**Bf6#.** El rey cubre g7 y h7, el alfil de f6 da jaque, el alfil de e6 cubre g8. **Toda la técnica.**',
    'Minority attack': 'Ataque de minorías',
    '**White to move.** b4 and a4 are in. **Play the move that strikes the minority attack.**':
      '**Juegan blancas.** b4 y a4 ya están jugadas. **Juega la jugada que lanza el ataque de minorías.**',
    '**Your b-pawn has one more step.** Aim it at c6.':
      '**A tu peón de b le queda un paso.** Apúntalo a c6.',
    '**b5!** It hits c6. **Every way Black answers leaves a weak pawn behind.**':
      '**¡b5!** Ataca c6. **Respondan como respondan las negras, queda atrás un peón débil.**',
    'MINORITY (2)': 'MINORÍA (2)',
    TARGET: 'OBJETIVO',
    'Test 2 passed': 'Prueba 2 superada',
    '**Go finish Test 1** to graduate.':
      '**Termina la prueba 1** para completar el curso.',
    'Not quite': 'Todavía no',
    'You need **60%** to pass. **Run it back.**':
      'Necesitas un **60 %** para aprobar. **Repítelo.**',
    'Level 3 Graduate': 'Nivel 3 completado',
    '**Course 3 complete.** Tactics, mate patterns, endgames, strategy. All of it, on the board.':
      '**Curso 3 completado.** Táctica, patrones de mate, finales, estrategia. Todo, en el tablero.',
  },
};

// [naziv, zenski rod] - za "Ese/Esa", "clavado/clavada".
const PIECE_NAMES_ES: Record<string, [string, boolean]> = {
  p: ['peón', false],
  n: ['caballo', false],
  b: ['alfil', false],
  r: ['torre', true],
  q: ['dama', true],
  k: ['rey', false],
};

function illegalMoveMessageEs(
  reason: IllegalMoveReason,
  pieceType: string,
  to: string,
  hasLegalTargets: boolean
): string {
  const [name, fem] = PIECE_NAMES_ES[pieceType] ?? ['pieza', true];
  const text: Record<IllegalMoveReason, string> = {
    ownPiece: `Ya tienes una pieza tuya en ${to}. No puedes capturar a tu propio equipo.`,
    castling:
      'Aquí no puedes enrocarte. El rey y la torre no pueden haberse movido, las casillas entre ellos tienen que estar vacías y el rey no puede pasar por una casilla atacada.',
    inCheck:
      'Tu rey está en jaque. Resuélvelo primero: mueve el rey, interpón una pieza o captura la pieza que ataca.',
    kingIntoCheck: `${to} está atacada. Tu rey no puede meterse en jaque.`,
    pinned: `${fem ? 'Esa' : 'Ese'} ${name} está ${
      fem ? 'clavada' : 'clavado'
    }. Si ${fem ? 'la' : 'lo'} mueves, tu rey queda expuesto.`,
    blocked: `Hay algo en medio. ${fem ? 'La' : 'El'} ${name} no puede saltar. Solo el caballo puede hacerlo.`,
    pawnCaptureEmpty: `El peón solo va en diagonal para capturar. La casilla ${to} está vacía.`,
    pawnBlocked: `El peón no captura hacia delante. El camino hasta ${to} está bloqueado.`,
    pawnDoubleStep: 'El peón solo avanza 2 casillas en su primera jugada.',
    pawnBackward: 'El peón solo avanza. No puede retroceder.',
    pieceShape:
      {
        p: 'El peón avanza 1 casilla. 2 en su primera jugada.',
        n: 'El caballo se mueve en L. 2 casillas en una dirección y luego 1 hacia un lado.',
        b: 'El alfil va por las diagonales. Nada de líneas rectas.',
        r: 'La torre se mueve en línea recta. Arriba, abajo, a los lados. Nada de diagonales.',
        q: 'La dama va en línea recta o en diagonal. La L es del caballo.',
        k: 'El rey se mueve 1 casilla cada vez. En cualquier dirección.',
      }[pieceType] ?? 'Esa pieza no se mueve así.',
  };
  const dots = hasLegalTargets ? ' Los puntos muestran las casillas posibles.' : '';
  return `${text[reason]}${dots}`;
}

export const ES: LangPack = {
  ui: UI_ES,
  lessons: LESSONS_ES,
  coachLine:
    'The app is in Spanish: the buttons are labeled Pista (Hint), Repetir (Repeat) and Siguiente (Next). When you reply in Spanish, use Spanish from Spain (Castilian, address the user as "tú") and Spanish chess terms (jaque, jaque mate, tablas, alfil, enroque, casilla).',
  illegalMove: illegalMoveMessageEs,
};
