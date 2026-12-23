import type { IllegalMoveReason } from './lessonEngine';
import type { LangPack } from './lessonI18n';

// Francuski (Francuska): kljuc je engleski tekst iz lessonDatabase.ts, vrednost prevod.
// Kad se engleski tekst promeni, njegov prevod se vise ne nalazi i prikazuje se engleski.
// Ucitava se tek kad je izabran francuski (vidi lessonI18n.ts).

// Fraze iz koda (dugmad, sistemske poruke), zajednicke za sve prevedene lekcije.
const UI_FR: Record<string, string> = {
  Hint: 'Indice',
  'Thinking...': 'Réflexion...',
  Next: 'Suivant',
  Play: 'Jouer',
  Repeat: 'Recommencer',
  Done: 'Terminer',
  Day: 'Jour',
  'Restart the whole lesson': 'Recommencer toute la leçon',
  'Ask your coach...': 'Pose ta question au coach...',
  'Voice input': 'Saisie vocale',
  'Stop listening': 'Arrêter l’écoute',
  'Play a move, make magic✨': 'Joue un coup, fais de la magie✨',
  'Not quite right.': 'Pas tout à fait.',
  "Didn't catch that. Pick an answer above. **Right or wrong**, I'll explain it.":
    'Je n’ai pas compris. Choisis une réponse ci-dessus. **Juste ou fausse**, je t’explique.',
  "Didn't catch that. Stuck? Tap **Hint** below.":
    'Je n’ai pas compris. Tu bloques ? Appuie sur **Indice** en bas.',
  'Play the move above, or tap it in the chat.':
    'Joue le coup ci-dessus ou appuie dessus dans le chat.',
  'Solve the quiz above first — the board comes right after! 👆':
    'Réponds d’abord au quiz ci-dessus. L’échiquier arrive juste après ! 👆',
  'Lesson complete! 🎉': 'Leçon terminée ! 🎉',
  "Let's start": 'C’est parti',
  hint: 'indice',
  hints: 'indices',
  error: 'erreur',
  errors: 'erreurs',
  'How stars work':
    'Comment marchent les étoiles',
  'No hints, no mistakes.':
    'Sans indice, sans erreur.',
  'Done with hints or mistakes.':
    'Terminée avec indices ou erreurs.',
  'Done after a restart.':
    'Terminée après un recommencement.',
  'Replay the lesson to raise your stars. Your best run counts.':
    'Refais la leçon pour gagner des étoiles. Ton meilleur essai compte.',
  "Didn't catch that. **Right-click** the squares you think are right (long-press on mobile). Stuck? Tap **Hint**.":
    'Je n’ai pas compris. Fais un **clic droit** sur les cases qui te semblent justes (appui long sur mobile). Tu bloques ? Appuie sur **Indice**.',
  'Got it': 'Compris',
  'Next Lesson': 'Leçon suivante',
  'Play again': 'Rejouer',
  'Game Review': 'Analyse de la partie',
  'Coming soon': 'Bientôt disponible',
  'More lessons coming soon': 'D’autres leçons arrivent bientôt',
  Skip: 'Passer',
  'Your opponent': 'Ton adversaire',
  'Meet Pawny': 'Voici Pawny',
  correct: 'justes',
  pts: 'pts',
  'Pass mark': 'Note minimale',
  'First try': 'Du premier coup',
  'Missed or retried': 'Ratée ou refaite',
  'Draw?': 'Nulle ?',
  'Undo?': 'Annuler ?',
  'Resign?': 'Abandonner ?',
  'Take Back': 'Reprendre le coup',
  'Outposty has more to say': 'Outposty a encore des choses à dire',
  'Unlock unlimited chat with your AI coach': 'Débloque le chat illimité avec ton coach IA',

  // Opste poruke trenera (util.ts)
  'Nice — keep going!': 'Bien, continue !',
  'Good move!': 'Bon coup !',
  "That's it!": 'C’est ça !',
  'Keep it up!': 'Continue comme ça !',
  'Well played!': 'Bien joué !',
  'Sharp!': 'Précis !',
  'Not quite — try again.': 'Pas tout à fait. Réessaie.',
  "Close, but that's not it.": 'Presque, mais ce n’est pas ça.',
  'Give it another shot.': 'Essaie encore.',
  'Not this time — look again.': 'Pas cette fois. Regarde encore.',
  "Almost — that's not the square.": 'Presque. Ce n’est pas la bonne case.',
  "Here's some help — take a look at the board!": 'Un petit coup de main : regarde l’échiquier !',
  "I've marked the move for you — check the board!":
    'Je t’ai marqué le coup. Regarde l’échiquier !',
  'Look at the board, I highlighted it for you.':
    'Regarde l’échiquier, je te l’ai mis en évidence.',
  'Here you go — follow the arrow!': 'Voilà : suis la flèche !',
  "Take a peek — I've shown you the way.": 'Jette un œil. Je t’ai montré le chemin.',

  // Poruke iz DailyLessonActivity
  'Try again!': 'Réessaie !',
  "That's a draw. Let's reset and try again.":
    'C’est nulle. On remet tout en place et on réessaie.',
  "That's not checkmate yet - try a different move.":
    'Ce n’est pas encore échec et mat. Essaie un autre coup.',
  'Promote to a **Queen**.': 'Promeus en **dame**.',
  "Sure, let's call it a draw.": 'D’accord, partie nulle.',
  "That's the king. You can't capture it, not even here.":
    'C’est le roi. Tu ne peux pas le prendre, même ici.',
  "That works, but you've got a stronger piece waiting. Promote to a queen instead.":
    'Ça marche, mais une pièce plus forte t’attend. Promeus plutôt en dame.',
  "That's not the fastest start. From the starting square, you can push two. Get to a queen as fast as you can.":
    'Ce n’est pas le départ le plus rapide. Depuis sa case de départ, le pion peut avancer de deux cases. Va à la dame le plus vite possible.',
  'Just watch this one. Click **{option}** to start.':
    'Regarde simplement celle-ci. Clique sur **{option}** pour commencer.',
  'Just watch for now.': 'Pour l’instant, regarde simplement.',
  'Nothing to play here, just look at the board.':
    'Rien à jouer ici, regarde juste l’échiquier.',
  '{lead} Click **{next}** to keep going.': '{lead} Clique sur **{next}** pour continuer.',
  'Nothing to play here. Click **{next}** to keep going.':
    'Rien à jouer ici. Clique sur **{next}** pour continuer.',
  'Time!': 'C’est l’heure !',
  'Play one of the two moves above, or tap it in the chat.':
    'Joue l’un des deux coups ci-dessus ou appuie dessus dans le chat.',
  'This is a static example — just look at the board and read the text, no need to play. Click Got it and let’s keep learning.':
    'C’est un exemple fixe : regarde l’échiquier et lis le texte, pas besoin de jouer. Clique sur Compris et continuons à apprendre.',
  'The right answer: {answer}.': 'La bonne réponse : {answer}.',
  "To mark a square: right-click it with your mouse on desktop — or tap it if you're on mobile. Give that a try!":
    'Pour marquer une case : clic droit avec la souris sur ordinateur, ou touche-la sur mobile. Essaie !',
  'To mark a square: right-click it on desktop, or tap it on mobile.':
    'Pour marquer une case : clic droit sur ordinateur, ou touche-la sur mobile.',
  "Couldn't reach the engine just now. Try Hint again in a moment.":
    'Impossible de joindre le moteur pour l’instant. Réessaie l’Indice dans un moment.',
  'Try {san}. It boxes the king in further before your own king comes up.':
    'Essaie {san}. Ça enferme encore plus le roi avant que ton propre roi monte.',
  "Try {san}. The king's boxed in now - bring your own king up to help.":
    'Essaie {san}. Le roi est enfermé maintenant : fais monter ton roi pour aider.',
  "Try {san}. That's checkmate.": 'Essaie {san}. C’est échec et mat.',
  'Try {san}. Keep your king in front of the pawn and take the opposition.':
    'Essaie {san}. Garde ton roi devant le pion et prends l’opposition.',
  "{fallback} I'm out of live explanations for today.":
    '{fallback} Je n’ai plus d’explications en direct pour aujourd’hui.',
  "You've used **both hints** for this move. Look at the board, you'll spot it.":
    'Tu as utilisé **les deux indices** pour ce coup. Regarde l’échiquier, tu vas le trouver.',
};

// Tekstovi lekcija, po id-ju lekcije.
const LESSONS_FR: Record<string, Record<string, string>> = {
  // Lessons Day 1
  'l1-d1-rook': {
    'Rook: How the Rook Moves': 'La tour : comment elle se déplace',
    'The rook moves in **straight lines**: left, right, up and down. As far as it likes. It can **never jump** over another piece.':
      'La tour se déplace en **ligne droite** : à gauche, à droite, en haut et en bas. Aussi loin qu’elle veut. Elle ne peut **jamais sauter** par-dessus une autre pièce.',
    'Capture all three pawns': 'Prends les trois pions',
    'Your rook is on a4. Slide it **sideways** and capture every pawn on the row.':
      'Ta tour est en a4. Fais-la glisser **sur le côté** et prends tous les pions de la rangée.',
    'Good. **Keep going.**': 'Bien. **Continue.**',
    'All pawns gone. The rook owns the **whole row**.':
      'Plus aucun pion. La tour contrôle **toute la rangée**.',
    'The rook moves **straight only**: left, right, up or down.':
      'La tour se déplace **uniquement en ligne droite** : à gauche, à droite, en haut ou en bas.',
    'Now capture going up the board': 'Maintenant, prends en montant sur l’échiquier',
    'Same rook, new direction. Climb the **d-file** and take both pawns.':
      'Même tour, nouvelle direction. Monte par la **colonne d** et prends les deux pions.',
    "That's it. **One more.**": 'C’est ça. **Encore un.**',
    'The rook goes **up and down** too.': 'La tour va aussi **en haut et en bas**.',
    "The rook can't jump. Take the **closest pawn** first.":
      'La tour ne peut pas sauter. Prends d’abord le **pion le plus proche**.',
    'Mix it up: sideways, up and down': 'On mélange : sur le côté, en haut et en bas',
    'Four pawns this time. Use **both directions** to collect them all.':
      'Quatre pions cette fois. Utilise **les deux directions** pour tous les prendre.',
    'Good. **Next pawn.**': 'Bien. **Pion suivant.**',
    'Four for four. You move the rook in **every direction** now.':
      'Quatre sur quatre. Tu déplaces maintenant la tour dans **toutes les directions**.',
    "Straight lines only. Find a pawn on the rook's **row or column**.":
      'Uniquement des lignes droites. Trouve un pion sur la **rangée ou la colonne** de la tour.',
    "One move. It's checkmate. Find it.": 'Un coup. C’est échec et mat. Trouve-le.',
    'The black king is trapped behind **its own pawns**. One rook move ends the game.':
      'Le roi noir est coincé derrière **ses propres pions**. Un coup de tour termine la partie.',
    "Checkmate. 🎉 You know how the rook moves. That's a **real start**.":
      'Échec et mat. 🎉 Tu sais comment se déplace la tour. C’est un **vrai début**.',
    "The king can't breathe behind its own pawns. Take the **back rank**.":
      'Le roi étouffe derrière ses propres pions. Prends la **dernière rangée**.',
    'White to play: mate in 1': 'Les Blancs jouent : mat en 1',
    'Same idea as before. The **back rank** is wide open.':
      'Même idée qu’avant. La **dernière rangée** est grande ouverte.',
    'Checkmate. **One down.**': 'Échec et mat. **Et d’un.**',
    'Look at the open **d-file** and the black back rank.':
      'Regarde la **colonne d** ouverte et la dernière rangée des Noirs.',
    'White to play: mate in 2': 'Les Blancs jouent : mat en 2',
    'You have two rooks on the d-file. **Give the first one away** to open the door.':
      'Tu as deux tours sur la colonne d. **Sacrifie la première** pour ouvrir la porte.',
    'Now **finish it**.': 'Maintenant, **termine**.',
    'A **rook sacrifice** into mate. Clean.': 'Un **sacrifice de tour** qui mène au mat. Net.',
    'Sacrifice on **d8** first. The second rook delivers mate.':
      'Sacrifie d’abord en **d8**. La deuxième tour donne le mat.',
    'Black to play: win a piece': 'Les Noirs jouent : gagne une pièce',
    'You are Black now. Both your rooks look down the e-file. **Count the attackers.**':
      'Maintenant, tu joues les Noirs. Tes deux tours visent la colonne e. **Compte les attaquants.**',
    'Good. Now **take it back**.': 'Bien. Maintenant, **reprends**.',
    'A **whole knight** up.': 'Un **cavalier entier** de plus.',
    'Stack your rooks on the e-file and take on **e2** twice.':
      'Double tes tours sur la colonne e et prends deux fois en **e2**.',
    'Black to play: mate in 2': 'Les Noirs jouent : mat en 2',
    'The white king is stuck on the **back rank** and your pawn on h3 covers g2.':
      'Le roi blanc est coincé sur la **dernière rangée** et ton pion h3 contrôle g2.',
    'He blocked. Now **take it**.': 'Il a interposé. Maintenant, **prends**.',
    'Checkmate. The **back rank** strikes again.':
      'Échec et mat. Le **mat du couloir** frappe encore.',
    'Bring your rook to the **first rank** with check.':
      'Amène ta tour sur la **première rangée** avec échec.',
    'Two rooks, no king needed. Push the black king up **one rank at a time**.':
      'Deux tours, pas besoin du roi. Repousse le roi noir vers le haut, **une rangée à la fois**.',
    'Now the **other rook** finishes it.': 'Maintenant, l’**autre tour** termine.',
    'That is a **ladder mate**. Five puzzles, five solved. The rook is yours.':
      'C’est un **mat de l’escalier**. Cinq problèmes, cinq résolus. La tour n’a plus de secret pour toi.',
    'Check with one rook to push the king up, then **mate with the other**.':
      'Fais échec avec une tour pour repousser le roi, puis **mate avec l’autre**.',
    'You mastered the rook today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la tour. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 2
  'l1-d2-bishop': {
    'Bishop: How the Bishop Moves': 'Le fou : comment il se déplace',
    'The bishop moves **diagonally**, in all four corner directions. As far as it likes. It can **never jump** over another piece.':
      'Le fou se déplace **en diagonale**, dans les quatre directions des coins. Aussi loin qu’il veut. Il ne peut **jamais sauter** par-dessus une autre pièce.',
    'Capture all three pawns': 'Prends les trois pions',
    'Your bishop is on a1. Slide it along the **diagonal** and capture every pawn in its path.':
      'Ton fou est en a1. Fais-le glisser le long de la **diagonale** et prends tous les pions sur son chemin.',
    'Good. **Keep going.**': 'Bien. **Continue.**',
    'All pawns gone. One **diagonal**, three captures.':
      'Plus aucun pion. Une **diagonale**, trois prises.',
    'The bishop moves **diagonally only**, like a slanted line.':
      'Le fou se déplace **uniquement en diagonale**, comme une ligne penchée.',
    'Now capture along the other diagonal': 'Maintenant, prends le long de l’autre diagonale',
    'Same bishop, opposite corner. Climb the diagonal from **h1** and take both pawns.':
      'Même fou, coin opposé. Monte par la diagonale depuis **h1** et prends les deux pions.',
    "That's it. **One more.**": 'C’est ça. **Encore un.**',
    'The bishop goes diagonally in **every direction**.':
      'Le fou va en diagonale dans **toutes les directions**.',
    "The bishop can't jump. Take the **closest pawn** first.":
      'Le fou ne peut pas sauter. Prends d’abord le **pion le plus proche**.',
    'Mix it up: zigzag across the diagonals': 'On mélange : zigzag sur les diagonales',
    'Three pawns, different directions. **Zigzag** across the board to collect them all.':
      'Trois pions, des directions différentes. Fais des **zigzags** sur l’échiquier pour tous les prendre.',
    'Good. **Next pawn.**': 'Bien. **Pion suivant.**',
    'Three for three. You move the bishop in **every direction** now.':
      'Trois sur trois. Tu déplaces maintenant le fou dans **toutes les directions**.',
    'Diagonals only. Find a pawn on one of the **four diagonals**.':
      'Uniquement des diagonales. Trouve un pion sur l’une des **quatre diagonales**.',
    "One move. It's checkmate. Find it.": 'Un coup. C’est échec et mat. Trouve-le.',
    'The black king is trapped in the corner by **its own pawns**. Your king cuts off the escape. One bishop move ends it.':
      'Le roi noir est coincé dans le coin par **ses propres pions**. Ton roi lui coupe la fuite. Un coup de fou termine tout.',
    "Checkmate. 🎉 You know how the bishop moves. That's a **real start**.":
      'Échec et mat. 🎉 Tu sais comment se déplace le fou. C’est un **vrai début**.',
    "The king can't breathe in the corner. **Take the pawn.**":
      'Le roi étouffe dans le coin. **Prends le pion.**',
    'White to play: mate in 1': 'Les Blancs jouent : mat en 1',
    'Same idea as before. Find the **diagonal** into the knight.':
      'Même idée qu’avant. Trouve la **diagonale** jusqu’au cavalier.',
    'Checkmate. **One down.**': 'Échec et mat. **Et d’un.**',
    'Look at both bishops. One of them reaches **d4** with mate.':
      'Regarde les deux fous. L’un d’eux arrive en **d4** avec mat.',
    'Two bishops, one king with **nowhere to go**.': 'Deux fous, un roi **sans issue**.',
    'Checkmate. **Two down.**': 'Échec et mat. **Et de deux.**',
    'The king on g8 is boxed in. Find the **check that ends it**.':
      'Le roi en g8 est enfermé. Trouve l’**échec qui termine tout**.',
    'The bishop has a **long, clear diagonal** into the black camp.':
      'Le fou a une **longue diagonale dégagée** vers le camp noir.',
    'Checkmate. Three puzzles, three solved. The **bishop** is yours.':
      'Échec et mat. Trois problèmes, trois résolus. Le **fou** n’a plus de secret pour toi.',
    'Follow the long diagonal all the way to **f6**.': 'Suis la longue diagonale jusqu’en **f6**.',
    'You mastered the bishop today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le fou. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 3
  'l1-d3-king': {
    'King: How the King Moves': 'Le roi : comment il se déplace',
    'The King moves **one square** at a time, in any direction. Up, down, left, right or diagonal. It can **never move into danger**.':
      'Le roi se déplace d’**une case** à la fois, dans n’importe quelle direction. En haut, en bas, à gauche, à droite ou en diagonale. Il ne peut **jamais se mettre en danger**.',
    'Collect the pawns': 'Ramasse les pions',
    'Your King is on d4. Step **one square at a time** to capture the pawns to the right.':
      'Ton roi est en d4. Avance **case par case** pour prendre les pions à droite.',
    'Good. **Keep going.**': 'Bien. **Continue.**',
    'All pawns gone, **one step at a time**.': 'Plus aucun pion, **pas à pas**.',
    'The King moves only **one square** at a time. Follow the arrows.':
      'Le roi ne se déplace que d’**une case** à la fois. Suis les flèches.',
    'Up and sideways': 'En haut et sur le côté',
    'Same King, new directions. Step **forward**, then **sideways**. Either pawn first.':
      'Même roi, nouvelles directions. Avance **vers l’avant**, puis **sur le côté**. Commence par le pion que tu veux.',
    'The King walks forward and sideways. **One square, any direction.**':
      'Le roi marche vers l’avant et sur le côté. **Une case, n’importe quelle direction.**',
    'Mix: all 8 directions': 'On mélange : les 8 directions',
    'Now mix it up: diagonal, sideways and straight. Find the **fastest route** to all three pawns.':
      'Maintenant on mélange : diagonale, côté et tout droit. Trouve le **chemin le plus rapide** vers les trois pions.',
    'Good. **Next pawn.**': 'Bien. **Pion suivant.**',
    'Three directions, three captures. The King goes **anywhere**, one step at a time.':
      'Trois directions, trois prises. Le roi va **partout**, pas à pas.',
    'Stop the pawn': 'Arrête le pion',
    'That pawn is about to promote. **Stop it with your King.** Two moves.':
      'Ce pion est sur le point d’être promu. **Arrête-le avec ton roi.** Deux coups.',
    'Your King **catches the pawn**.': 'Ton roi **rattrape le pion**.',
    'Chase the pawn. Move your King **one square closer**.':
      'Poursuis le pion. Rapproche ton roi **d’une case**.',
    'Castle king-side': 'Petit roque',
    'Small castling is a special king move 👑. The king moves **2 squares toward the rook**, then the rook jumps next to the king.':
      'Le petit roque est un coup spécial du roi 👑. Le roi se déplace de **2 cases vers la tour**, puis la tour saute à côté du roi.',
    'That is **king-side castling**, or small castling. It keeps the king safe and brings the rook into the game faster.':
      'C’est le **petit roque**, côté roi. Il met le roi à l’abri et fait entrer la tour en jeu plus vite.',
    "Move your King **two squares** toward the rook. That's castling.":
      'Déplace ton roi de **deux cases** vers la tour. C’est ça, le roque.',
    "Let's learn castling": 'Apprenons le roque',
    "Time to learn **castling**, the king's favorite move.":
      'C’est l’heure d’apprendre le **roque**, le coup préféré du roi.',
    'Castling helps keep your **king safe**': 'Le roque aide à mettre ton **roi à l’abri**',
    'It **connects your rooks** and improves your position':
      'Il **relie tes tours** et améliore ta position',
    'It is one of the **most important moves** in chess opening strategy':
      'C’est l’un des **coups les plus importants** de la stratégie d’ouverture',
    "Let's go!": 'C’est parti !',
    'Castle queen-side': 'Grand roque',
    'Big castling works the same way, on the other side of the board. Grab the king and move it **two squares toward the rook**. King e1 to **c1**, rook a1 to **d1**. This is queen-side castling, or big castling.':
      'Le grand roque fonctionne de la même façon, de l’autre côté de l’échiquier. Prends le roi et déplace-le de **deux cases vers la tour**. Roi de e1 en **c1**, tour de a1 en **d1**. C’est le grand roque, côté dame.',
    'Both castles done. **King lesson complete.** See you tomorrow.':
      'Les deux roques sont faits. **Leçon du roi terminée.** À demain.',
    'Move your King **two squares** toward the a1 rook.':
      'Déplace ton roi de **deux cases** vers la tour a1.',
    "Let's learn queen-side castling": 'Apprenons le grand roque',
    'This is **big castling**. Same idea, other side of the board.':
      'Voici le **grand roque**. Même idée, de l’autre côté de l’échiquier.',
    'The king still moves just **two squares**': 'Le roi ne se déplace toujours que de **deux cases**',
    'This time it moves toward the **a1 rook**': 'Cette fois, il va vers la **tour a1**',
    'The rook lands right next to the king, on **d1**':
      'La tour se pose juste à côté du roi, en **d1**',
    'You mastered the king today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le roi. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 4
  'l1-d4-knight': {
    'Knight: How the Knight Moves': 'Le cavalier : comment il se déplace',
    "The Knight moves in an **L-shape**: 2 squares in one direction, then 1 to the side. It's the **only piece that can jump** over other pieces.":
      'Le cavalier se déplace **en L** : 2 cases dans une direction, puis 1 sur le côté. C’est la **seule pièce qui peut sauter** par-dessus les autres.',
    'Collect the pawns': 'Ramasse les pions',
    'Your Knight is on d4. Jump to each pawn. The L-shape can face **any of 8 directions**.':
      'Ton cavalier est en d4. Saute sur chaque pion. Le L peut partir dans **n’importe laquelle des 8 directions**.',
    "That's it. **Two squares, then one** to the side.":
      'C’est ça. **Deux cases, puis une** sur le côté.',
    "Same **L-shape** every time. Two squares, then one. That's the Knight's signature.":
      'Toujours le même **L**. Deux cases, puis une. C’est la signature du cavalier.',
    'The Knight moves in an **L-shape**: two squares, then one to the side. Follow the arrows.':
      'Le cavalier se déplace **en L** : deux cases, puis une sur le côté. Suis les flèches.',
    'Find the safe square': 'Trouve la case sûre',
    'Every square around the Knight looks blocked. Find the **safe square** anyway.':
      'Toutes les cases autour du cavalier semblent bloquées. Trouve quand même la **case sûre**.',
    'The Knight ignores traffic. It **jumps over everything**. No other piece can.':
      'Le cavalier se moque des bouchons. Il **saute par-dessus tout**. Aucune autre pièce ne le peut.',
    'Zigzag across the board': 'Zigzag sur l’échiquier',
    'Now the Knight zigzags. Every capture faces a **different direction**.':
      'Maintenant, le cavalier zigzague. Chaque prise part dans une **direction différente**.',
    "That's it. A **new direction** every jump.": 'C’est ça. Une **nouvelle direction** à chaque saut.',
    'The Knight zigzags like no other piece. The L-shape works in **8 directions**.':
      'Le cavalier zigzague comme aucune autre pièce. Le L marche dans **8 directions**.',
    "The Knight's march": 'La marche du cavalier',
    'The Knight starts in the corner. Guide it **across the board**. Four captures.':
      'Le cavalier part du coin. Guide-le **à travers l’échiquier**. Quatre prises.',
    'The Knight **keeps marching**.': 'Le cavalier **continue sa marche**.',
    "Corner to corner. 🐴 You've got the **L-shape** down.":
      'D’un coin à l’autre. 🐴 Tu maîtrises le **L**.',
    'Follow the L: two squares then one, or **one then two**. Follow the arrows.':
      'Suis le L : deux cases puis une, ou **une puis deux**. Suis les flèches.',
    'Single capture: warm up': 'Une prise : échauffement',
    'Test time. **Take the pawn** with the Knight.':
      'C’est l’heure du test. **Prends le pion** avec le cavalier.',
    'Got it. **Warm-up done.**': 'Voilà. **Échauffement terminé.**',
    "That's not an **L-shape**. Follow the arrows to where the Knight can land.":
      'Ce n’est pas un **L**. Suis les flèches jusqu’aux cases où le cavalier peut atterrir.',
    'Two captures in sequence': 'Deux prises à la suite',
    'Two pawns this time. **Plan your route.**': 'Deux pions cette fois. **Prévois ton chemin.**',
    'Good. **One more.**': 'Bien. **Encore un.**',
    'Both pawns. **Route planned right.**': 'Les deux pions. **Chemin bien prévu.**',
    'Find the fork': 'Trouve la fourchette',
    'One move. Find the **Knight fork**: one jump, two targets.':
      'Un coup. Trouve la **fourchette de cavalier** : un saut, deux cibles.',
    "King and Rook, both attacked. That's a **fork**. 🐴 Knight lesson done, see you tomorrow.":
      'Roi et tour, tous les deux attaqués. C’est une **fourchette**. 🐴 Leçon du cavalier terminée, à demain.',
    'You mastered the knight today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le cavalier. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 5
  'l1-d5-queen': {
    'Queen: How the Queen Moves': 'La dame : comment elle se déplace',
    "The Queen is the **most powerful piece** on the board. She moves straight and diagonally, in all 8 directions, as far as she likes. She's the **Rook and Bishop combined**.":
      'La dame est la **pièce la plus puissante** de l’échiquier. Elle se déplace en ligne droite et en diagonale, dans les 8 directions, aussi loin qu’elle veut. C’est la **tour et le fou réunis**.',
    'Wrong pawn. Capture them in an order that lets you take **every pawn in a row**, all the way to the end. Think again ;)':
      'Mauvais pion. Prends-les dans un ordre qui te permet de prendre **tous les pions à la suite**, jusqu’au bout. Réfléchis encore ;)',
    'Collect the pawns': 'Ramasse les pions',
    'Every move must **capture a pawn**. Plan the route ahead.':
      'Chaque coup doit **prendre un pion**. Prévois le chemin à l’avance.',
    'Straight line. **Good.**': 'Ligne droite. **Bien.**',
    "The Queen moves straight: left, right, up, down. **Like a Rook**, and that's only half of her.":
      'La dame va tout droit : à gauche, à droite, en haut, en bas. **Comme une tour**, et ce n’est que la moitié de ce qu’elle sait faire.',
    'The Queen moves **straight or diagonally**. Every move must capture a pawn, so plan ahead.':
      'La dame se déplace **en ligne droite ou en diagonale**. Chaque coup doit prendre un pion, alors prévois à l’avance.',
    'Collect the pawns diagonally': 'Ramasse les pions en diagonale',
    'Good. **Diagonal** power.': 'Bien. La puissance de la **diagonale**.',
    'The Queen also moves diagonally, **like a Bishop**. Queen = Rook + Bishop.':
      'La dame se déplace aussi en diagonale, **comme un fou**. Dame = tour + fou.',
    'The Queen moves **straight or diagonally**. Check the highlighted squares.':
      'La dame se déplace **en ligne droite ou en diagonale**. Regarde les cases en surbrillance.',
    'Mix: every direction': 'On mélange : toutes les directions',
    "Any direction. **That's the Queen.**": 'N’importe quelle direction. **Voilà la dame.**',
    'Straight and diagonal, **every direction**. No piece does more.':
      'Ligne droite et diagonale, **toutes les directions**. Aucune pièce n’en fait plus.',
    "The Queen's reign": 'Le règne de la dame',
    'The Queen starts in the corner. Guide her **across the board**. Every move must capture a pawn.':
      'La dame part du coin. Guide-la **à travers l’échiquier**. Chaque coup doit prendre un pion.',
    'Onward, **Your Majesty**.': 'En avant, **Votre Majesté**.',
    "Up, down, sideways, diagonal. 👑 You've got the **most powerful piece** down.":
      'En haut, en bas, sur le côté, en diagonale. 👑 Tu maîtrises la **pièce la plus puissante**.',
    'The Queen moves **straight or diagonally**. Follow the arrows.':
      'La dame se déplace **en ligne droite ou en diagonale**. Suis les flèches.',
    'Checkmate in one': 'Échec et mat en un coup',
    'Test time, real game. White to play and **checkmate in one**.':
      'C’est l’heure du test, partie réelle. Les Blancs jouent et **font mat en un coup**.',
    'Checkmate. **Well spotted.**': 'Échec et mat. **Bien vu.**',
    "That's not a **Queen move**. Follow the arrows to where she can go.":
      'Ce n’est pas un **coup de dame**. Suis les flèches jusqu’aux cases où elle peut aller.',
    'Find the checkmate': 'Trouve l’échec et mat',
    'Black to move. Find **mate in one** with the Queen.':
      'Les Noirs jouent. Trouve le **mat en un coup** avec la dame.',
    'Checkmate. The **Queen delivers**.': 'Échec et mat. La **dame assure**.',
    "The Queen's triumph": 'Le triomphe de la dame',
    'This is a real game. White to play, **checkmate in one**. Yes, really.':
      'C’est une partie réelle. Les Blancs jouent, **mat en un coup**. Oui, vraiment.',
    'Checkmate. 👑 **Queen lesson done.** See you tomorrow.':
      'Échec et mat. 👑 **Leçon de la dame terminée.** À demain.',
    'You mastered the queen today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la dame. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 6
  'l1-d6-pawn': {
    'Pawn: Small but Mighty': 'Le pion : petit mais costaud',
    'The Pawn is the **only piece that can never move backward**. It also has a few **secret rules**. Here they are.':
      'Le pion est la **seule pièce qui ne peut jamais reculer**. Il a aussi quelques **règles secrètes**. Les voici.',
    'Move the pawn forward': 'Avance le pion',
    "This pawn isn't on its starting square. Move it **forward**.":
      'Ce pion n’est pas sur sa case de départ. Avance-le **vers l’avant**.',
    "Right. **One square forward** is the pawn's everyday move.":
      'Exact. **Une case vers l’avant**, c’est le coup de tous les jours du pion.',
    'Only **one square**. This pawn left its starting square, so the two-square bonus is gone.':
      'Seulement **une case**. Ce pion a quitté sa case de départ, donc le bonus de deux cases n’existe plus.',
    'Pawn Movement': 'Comment avance le pion',
    "The Pawn moves **straight ahead**. There's a twist, depending on where it stands.":
      'Le pion avance **tout droit**. Avec une subtilité, selon l’endroit où il se trouve.',
    'Normally, it moves just **one square** forward': 'Normalement, il avance d’**une seule case**',
    'From its **starting square**, it gets a bonus: **one or two squares**, just this once':
      'Depuis sa **case de départ**, il a un bonus : **une ou deux cases**, une seule fois',
    "After that first move, it's **always one square** forever":
      'Après ce premier coup, c’est **toujours une case**, pour toujours',
    "Got it, let's go!": 'Compris, c’est parti !',
    'Use the bonus: jump two': 'Utilise le bonus : avance de deux',
    "This pawn hasn't moved yet. Jump it forward **two squares**.":
      'Ce pion n’a pas encore bougé. Avance-le de **deux cases**.',
    'Two squares at once. That bonus works **only once**.':
      'Deux cases d’un coup. Ce bonus ne marche **qu’une seule fois**.',
    'Jump **two squares**. This pawn is still on its starting square.':
      'Avance de **deux cases**. Ce pion est encore sur sa case de départ.',
    'Find the pawn that can move': 'Trouve le pion qui peut bouger',
    "Three pawns are stuck and can't move. Find the **free pawn** and move it.":
      'Trois pions sont bloqués et ne peuvent pas bouger. Trouve le **pion libre** et avance-le.',
    'One square or two, both work. You found the **free pawn**.':
      'Une case ou deux, les deux marchent. Tu as trouvé le **pion libre**.',
    'This pawn is **blocked**: an enemy piece stands right in front of it. Try another pawn.':
      'Ce pion est **bloqué** : une pièce adverse est juste devant lui. Essaie un autre pion.',
    'Capture both pawns': 'Prends les deux pions',
    'Capture **diagonally** right, then diagonally left.':
      'Prends **en diagonale** à droite, puis en diagonale à gauche.',
    'Good. Now capture diagonally to the **other side**.':
      'Bien. Maintenant, prends en diagonale de l’**autre côté**.',
    "Left and right, diagonally. That's the pawn's **only way to attack**.":
      'À gauche et à droite, en diagonale. C’est la **seule façon d’attaquer** du pion.',
    "The Pawn can't capture straight ahead. It captures **diagonally**. Check the highlighted squares.":
      'Le pion ne peut pas prendre tout droit. Il prend **en diagonale**. Regarde les cases en surbrillance.',
    'How the Pawn Captures': 'Comment le pion prend',
    'The Pawn moves straight, but **captures diagonally**.':
      'Le pion avance tout droit, mais **prend en diagonale**.',
    'It can capture **one square diagonally forward**, left or right':
      'Il peut prendre **une case en diagonale vers l’avant**, à gauche ou à droite',
    'It can **never** capture straight ahead': 'Il ne peut **jamais** prendre tout droit',
    'No target, no diagonal move. It steps diagonally **only onto an enemy piece**':
      'Pas de cible, pas de coup en diagonale. Il ne va en diagonale **que pour prendre une pièce adverse**',
    'Show me!': 'Montre-moi !',
    'Find the en passant capture': 'Trouve la prise en passant',
    'A black pawn just jumped from h7 to h5. **Now or never**: only one of your pawns can capture it en passant. Which one?':
      'Un pion noir vient de sauter de h7 à h5. **Maintenant ou jamais** : un seul de tes pions peut le prendre en passant. Lequel ?',
    "g5×h6. The pawn on h5 is gone and yours lands on h6. That's **en passant**, the strangest move in chess.":
      'g5×h6. Le pion h5 disparaît et le tien atterrit en h6. C’est la **prise en passant**, le coup le plus étrange des échecs.',
    'This pawn is blocked. En passant only works for the pawn **right beside** the black pawn that just jumped.':
      'Ce pion est bloqué. La prise en passant ne marche que pour le pion **juste à côté** du pion noir qui vient de sauter.',
    'En Passant: the Secret Capture': 'En passant : la prise secrète',
    "The pawn's strangest rule: a **capture nobody expects**.":
      'La règle la plus étrange du pion : une **prise que personne n’attend**.',
    'If an enemy pawn jumps **two squares** and lands right beside yours, you can capture it **as if it only moved one**':
      'Si un pion adverse avance de **deux cases** et se pose juste à côté du tien, tu peux le prendre **comme s’il n’avait avancé que d’une case**',
    'You can only do this **immediately**, on your very next move':
      'Tu ne peux le faire qu’**immédiatement**, au coup suivant',
    'Wait even one move and the chance is **gone forever**':
      'Attends ne serait-ce qu’un coup et l’occasion **disparaît pour toujours**',
    'Got it!': 'Compris !',
    'Promote to a Queen': 'Promeus en dame',
    'The pawn is one step from transforming. Move it to the **last rank** and choose a Queen.':
      'Le pion est à un pas de la transformation. Amène-le sur la **dernière rangée** et choisis la dame.',
    'Pawn to Queen. ♟️→♛ From the **weakest piece to the strongest** in one move.':
      'De pion à dame. ♟️→♛ De la **pièce la plus faible à la plus forte** en un seul coup.',
    "Good, that's a legal move. Still, the **Queen** is always the strongest choice. Promote to a Queen.":
      'Bien, c’est un coup légal. Mais la **dame** reste toujours le choix le plus fort. Promeus en dame.',
    'The Pawn only moves forward. Get it to the **last rank**.':
      'Le pion ne fait qu’avancer. Amène-le sur la **dernière rangée**.',
    "Promotion: The Pawn's Transformation": 'La promotion : la transformation du pion',
    'When a pawn reaches the last rank, it **transforms** into a new piece.':
      'Quand un pion atteint la dernière rangée, il se **transforme** en une nouvelle pièce.',
    'You can choose: **Queen**, Rook, Bishop, or Knight':
      'Tu peux choisir : **dame**, tour, fou ou cavalier',
    "⭐ Almost always choose the **Queen**. She's the most powerful":
      '⭐ Choisis presque toujours la **dame**. C’est la plus puissante',
    'This is how the weakest piece becomes the strongest, in a single move':
      'C’est ainsi que la pièce la plus faible devient la plus forte, en un seul coup',
    "Let's try it!": 'Essayons !',
    'How far can it go?': 'Jusqu’où peut-il aller ?',
    "Test time. Each puzzle checks one rule. This pawn isn't on e2. **How far** can it go?":
      'C’est l’heure du test. Chaque problème vérifie une règle. Ce pion n’est pas en e2. **Jusqu’où** peut-il aller ?',
    'Right. **One square.**': 'Exact. **Une case.**',
    'This pawn is not on its starting square. The bonus only works from **e2 or e7**. From here, one square.':
      'Ce pion n’est pas sur sa case de départ. Le bonus ne marche que depuis **e2 ou e7**. D’ici, une case.',
    'Find the capture': 'Trouve la prise',
    'This pawn is blocked straight ahead. It can still **capture diagonally**.':
      'Ce pion est bloqué devant lui. Il peut quand même **prendre en diagonale**.',
    'Diagonal capture. The **only way** a pawn attacks.':
      'Prise en diagonale. La **seule façon** d’attaquer d’un pion.',
    "The Pawn can't capture straight ahead. Capturing is **always diagonal**.":
      'Le pion ne peut pas prendre tout droit. La prise se fait **toujours en diagonale**.',
    'En passant: now or never': 'En passant : maintenant ou jamais',
    'The black pawn just jumped from e7 to e5. Your pawn on d5 is blocked. **En passant** is the only option.':
      'Le pion noir vient de sauter de e7 à e5. Ton pion d5 est bloqué. La **prise en passant** est la seule option.',
    'd5×e6. The black pawn disappears and yours lands behind it. **En passant**, caught in the act.':
      'd5×e6. Le pion noir disparaît et le tien atterrit derrière lui. **En passant**, pris sur le fait.',
    'd6 is blocked. Look at the black pawn on **e5**. It just jumped two squares.':
      'd6 est bloquée. Regarde le pion noir en **e5**. Il vient d’avancer de deux cases.',
    'One step from transformation': 'À un pas de la transformation',
    'The pawn is on d7, **one step** from becoming a Queen.':
      'Le pion est en d7, à **un pas** de devenir une dame.',
    'Promoted. ♟️ **Pawn lesson done.** See you tomorrow.':
      'Promu. ♟️ **Leçon du pion terminée.** À demain.',
    'The Pawn only moves forward. Get it to the **last rank** and choose your piece.':
      'Le pion ne fait qu’avancer. Amène-le sur la **dernière rangée** et choisis ta pièce.',
    'You mastered the pawn today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le pion. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 7
  'l1-d7-history': {
    'The History of Chess': 'L’histoire des échecs',
    'Chess History Time': 'L’heure de l’histoire des échecs',
    'Meet the game itself. A few **facts from history**, then a quick **board challenge**.':
      'Découvre le jeu lui-même. Quelques **faits historiques**, puis un petit **défi sur l’échiquier**.',
    'Question 1: Origin of Chess': 'Question 1 : l’origine des échecs',
    'Where did chess **originate**?': 'Où sont **nés** les échecs ?',
    China: 'Chine',
    Persia: 'Perse',
    India: 'Inde',
    Egypt: 'Égypte',
    'Chess traces back to **India**, where a game called **Chaturanga** appeared around the 6th century, during the Gupta Empire. From India it spread to Persia, then to the Arab world and Europe.':
      'Les échecs viennent d’**Inde**, où un jeu appelé **Chaturanga** est apparu vers le VIe siècle, sous l’Empire Gupta. De l’Inde, il s’est répandu en Perse, puis dans le monde arabe et en Europe.',
    'Chess traces back to **India**, around the 6th century, as a game called Chaturanga.':
      'Les échecs viennent d’**Inde**, vers le VIe siècle, sous la forme d’un jeu appelé Chaturanga.',
    'Question 2: Original Name': 'Question 2 : le nom d’origine',
    'What was chess **originally called**?': 'Comment s’**appelaient à l’origine** les échecs ?',
    Chaturanga: 'Chaturanga',
    Vizier: 'Vizir',
    Sultania: 'Sultania',
    Shahinshah: 'Shahinshah',
    'In Sanskrit, "chaturanga" means **"four divisions of the army"**: infantry, cavalry, elephants and chariots. Those were the first four types of pieces. Through Persia it reached the Arabs as **"shatranj"**, because Arabic has no "ch" or "ng" sounds.':
      'En sanskrit, « chaturanga » signifie **« quatre divisions de l’armée »** : infanterie, cavalerie, éléphants et chars. Ce furent les quatre premiers types de pièces. Par la Perse, le jeu est arrivé chez les Arabes sous le nom de **« shatranj »**, car l’arabe n’a pas les sons « ch » et « ng ».',
    '"Chaturanga" means **"four divisions of the army"** in Sanskrit.':
      '« Chaturanga » signifie **« quatre divisions de l’armée »** en sanskrit.',
    'Question 3: What Checkmate Really Means':
      'Question 3 : ce que veut vraiment dire échec et mat',
    'What does **"checkmate"** actually mean?': 'Que veut vraiment dire **« échec et mat »** ?',
    '"The king has escaped"': '« Le roi s’est échappé »',
    '"The king is trapped / has no way out"': '« Le roi est piégé / n’a aucune issue »',
    '"The king is captured"': '« Le roi est capturé »',
    '"The king changes places"': '« Le roi change de place »',
    'It comes from the Persian **"Shah Mat"**: "shah" means king, "mat" means helpless, **trapped, with no escape**. People later read it as "the king is dead". The accurate meaning is a king with no way out. That\'s why the king is never actually captured: the game ends the moment there\'s no escape.':
      'Ça vient du persan **« Shah Mat »** : « shah » veut dire roi, « mat » veut dire impuissant, **piégé, sans issue**. Plus tard, on l’a compris comme « le roi est mort ». Le vrai sens, c’est un roi sans issue. C’est pour ça que le roi n’est jamais vraiment pris : la partie s’arrête dès qu’il n’a plus d’issue.',
    '"Shah Mat" means the king is **trapped, with no escape**. That\'s checkmate.':
      '« Shah Mat » veut dire que le roi est **piégé, sans issue**. C’est ça, l’échec et mat.',
    'Question 4: Number of Squares': 'Question 4 : le nombre de cases',
    'How many **squares** does a chessboard have?': 'Combien de **cases** a un échiquier ?',
    'The board has 8 rows and 8 columns: 8×8 = **64 squares**, alternating light and dark.':
      'L’échiquier a 8 rangées et 8 colonnes : 8×8 = **64 cases**, claires et foncées en alternance.',
    'The board has 8×8 = **64 squares**, alternating light and dark.':
      'L’échiquier a 8×8 = **64 cases**, claires et foncées en alternance.',
    'Question 5: Number of Pieces': 'Question 5 : le nombre de pièces',
    'How many **pieces** does each player start with?':
      'Avec combien de **pièces** chaque joueur commence-t-il ?',
    'Each player starts with 8 pawns and 8 other pieces (2 rooks, 2 knights, 2 bishops, a queen and a king): **16 in total**.':
      'Chaque joueur commence avec 8 pions et 8 autres pièces (2 tours, 2 cavaliers, 2 fous, une dame et un roi) : **16 au total**.',
    'Each player starts with **16 pieces**: 8 pawns and 8 others.':
      'Chaque joueur commence avec **16 pièces** : 8 pions et 8 autres.',
    'Question 6: Players in the Earliest Version': 'Question 6 : les joueurs de la première version',
    'How many **players** took part when chess was first invented?':
      'Combien de **joueurs** participaient quand les échecs ont été inventés ?',
    'The earliest known version in India, **Chaturaji** ("four kings"), was played by **four people**, each with an army, moves decided by dice. The two-player game came later.':
      'La plus ancienne version connue en Inde, le **Chaturaji** (« quatre rois »), se jouait à **quatre personnes**, chacune avec une armée, et les coups étaient décidés aux dés. Le jeu à deux est venu plus tard.',
    'The earliest version, Chaturaji ("four kings"), was played by **four people** at once.':
      'La plus ancienne version, le Chaturaji (« quatre rois »), se jouait à **quatre personnes** en même temps.',
    'Question 7: Correctly Set Up Board': 'Question 7 : un échiquier bien placé',
    'The board is **set up correctly** when:': 'L’échiquier est **bien placé** quand :',
    "There's a light square in the bottom-left corner":
      'Il y a une case claire dans le coin en bas à gauche',
    "There's a dark square in the bottom-left corner":
      'Il y a une case foncée dans le coin en bas à gauche',
    "It doesn't matter, any square works": 'Peu importe, n’importe quelle case convient',
    'The queen is always on a dark square regardless of the corner':
      'La dame est toujours sur une case foncée, quel que soit le coin',
    'The rule: **dark corner on the left**. Your bottom-left square must be dark. It stops the most common beginner mistake: a board set up backwards.':
      'La règle : **coin foncé à gauche**. La case de ton coin en bas à gauche doit être foncée. Ça évite l’erreur de débutant la plus courante : un échiquier placé à l’envers.',
    'The rule to remember: **dark corner on the left**.':
      'La règle à retenir : **coin foncé à gauche**.',
    'Mark one row': 'Marque une rangée',
    'Drag the Queen straight across the board, **same number** the whole way. From a1 to h1.':
      'Fais glisser la dame tout droit sur l’échiquier, **même chiffre** tout du long. De a1 à h1.',
    "That's a **row**: 8 squares running left to right.":
      'Ça, c’est une **rangée** : 8 cases de gauche à droite.',
    'A row runs left to right, all on the **same number**. Follow the arrow.':
      'Une rangée va de gauche à droite, toujours avec le **même chiffre**. Suis la flèche.',
    'Row, File, Diagonal': 'Rangée, colonne, diagonale',
    'The board has **three basic lines**. Here they are.':
      'L’échiquier a **trois lignes de base**. Les voici.',
    '**Row (rank)**: 8 squares running left to right, numbered 1-8':
      '**Rangée** : 8 cases de gauche à droite, numérotées de 1 à 8',
    '**File**: 8 squares running bottom to top, labeled a-h':
      '**Colonne** : 8 cases de bas en haut, notées de a à h',
    '**Diagonal**: same-colored squares running corner to corner':
      '**Diagonale** : des cases de la même couleur, d’un coin à l’autre',
    "Let's try it": 'Essayons',
    'Mark one file': 'Marque une colonne',
    'Now drag the Queen straight up the board, **same letter** the whole way. From a1 to a8.':
      'Maintenant, fais glisser la dame tout droit vers le haut, **même lettre** tout du long. De a1 à a8.',
    "That's a **file**: 8 squares running bottom to top, same letter.":
      'Ça, c’est une **colonne** : 8 cases de bas en haut, avec la même lettre.',
    'A file runs up and down, all on the **same letter**. Follow the arrow.':
      'Une colonne va de bas en haut, toujours avec la **même lettre**. Suis la flèche.',
    'Mark one diagonal': 'Marque une diagonale',
    'Last one. Drag the Queen along a diagonal: **corner to corner**, same-colored squares.':
      'Dernière. Fais glisser la dame le long d’une diagonale : **d’un coin à l’autre**, sur des cases de la même couleur.',
    "That's a **diagonal**: same-colored squares, corner to corner.":
      'Ça, c’est une **diagonale** : des cases de la même couleur, d’un coin à l’autre.',
    'A diagonal cuts across the board, **corner to corner**. Follow the arrow.':
      'Une diagonale traverse l’échiquier, **d’un coin à l’autre**. Suis la flèche.',
    'You mastered the history today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as découvert l’histoire des échecs. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 8
  'l1-d8-piece-values': {
    'Piece Values': 'La valeur des pièces',
    "Chess has a little math in it. Simple math. Every piece has a **point value**, like a score, and you add them up. That tells you if a **trade is a good deal**. You guess each value, I tell you if you're right. 🎯":
      'Les échecs, c’est un peu de maths. Des maths simples. Chaque pièce a une **valeur en points**, comme un score, et tu les additionnes. Ça te dit si un **échange est une bonne affaire**. Tu devines chaque valeur, je te dis si c’est juste. 🎯',
    'Chess mathematician': 'As du calcul',
    'Nothing gets **past you**.': 'Rien ne t’**échappe**.',
    'Almost there': 'Presque',
    "A bit more practice and it's **perfect**.":
      'Encore un peu d’entraînement et ce sera **parfait**.',
    'Good start': 'Bon début',
    'Check the **table** one more time and try again.':
      'Revois le **tableau** encore une fois et réessaie.',
    'Not yet': 'Pas encore',
    'Piece values are easy to learn. Give it **another shot**.':
      'La valeur des pièces s’apprend facilement. **Réessaie**.',
    'How much is a Pawn worth?': 'Combien vaut un pion ?',
    'Start with the humblest piece: the **pawn**. ♟️ How much is one pawn worth?':
      'Commence par la pièce la plus modeste : le **pion**. ♟️ Combien vaut un pion ?',
    '0 points': '0 point',
    '1 point': '1 point',
    '2 points': '2 points',
    '3 points': '3 points',
    '4 points': '4 points',
    '5 points': '5 points',
    '6 points': '6 points',
    '7 points': '7 points',
    '8 points': '8 points',
    '9 points': '9 points',
    '10 points': '10 points',
    '12 points': '12 points',
    'Correct. A pawn is worth **1 point**. Small, and you have 8 of them. Reach the other end and it **becomes a queen**. 👑':
      'Juste. Un pion vaut **1 point**. Il est petit, et tu en as 8. S’il atteint l’autre bout, il **devient une dame**. 👑',
    "The pawn is the weakest piece: **1 point**. Don't underestimate it. You have 8, and they can become queens. 👑":
      'Le pion est la pièce la plus faible : **1 point**. Ne le sous-estime pas. Tu en as 8, et ils peuvent devenir des dames. 👑',
    'A pawn is worth **1 point**. Small, and there are 8 of them.':
      'Un pion vaut **1 point**. Il est petit, et il y en a 8.',
    'How much is a Knight worth?': 'Combien vaut un cavalier ?',
    'The **knight**. 🐴 It jumps in an L-shape and leaps over pieces. How much is it worth?':
      'Le **cavalier**. 🐴 Il saute en L par-dessus les pièces. Combien vaut-il ?',
    "Correct. The knight is worth **3 points**. It's the only piece that **jumps over others**.":
      'Juste. Le cavalier vaut **3 points**. C’est la seule pièce qui **saute par-dessus les autres**.',
    'The knight is worth **3 points**. More than a pawn, less than a rook or queen. Its secret weapon: it **jumps over others**. 🐴':
      'Le cavalier vaut **3 points**. Plus qu’un pion, moins qu’une tour ou une dame. Son arme secrète : il **saute par-dessus les autres**. 🐴',
    "The knight is worth **3 points**, and it's the only piece that jumps.":
      'Le cavalier vaut **3 points**, et c’est la seule pièce qui saute.',
    'How much is a Bishop worth?': 'Combien vaut un fou ?',
    'The **bishop**. ⚡ It slides along diagonals, fast and far. How much is it worth?':
      'Le **fou**. ⚡ Il glisse sur les diagonales, vite et loin. Combien vaut-il ?',
    'Correct. The bishop is worth **3 points**, same as the knight. Same value, different style: the knight jumps, the bishop glides.':
      'Juste. Le fou vaut **3 points**, comme le cavalier. Même valeur, style différent : le cavalier saute, le fou glisse.',
    'The bishop is worth **3 points**, same as the knight. They are "value twins": same score, different moves.':
      'Le fou vaut **3 points**, comme le cavalier. Ce sont des « jumeaux de valeur » : même score, déplacements différents.',
    'The bishop is worth **3 points**, same as the knight. The "value twins".':
      'Le fou vaut **3 points**, comme le cavalier. Les « jumeaux de valeur ».',
    'How much is a Rook worth?': 'Combien vaut une tour ?',
    'The **rook**. 🏰 It controls entire rows and columns. How many points is it worth?':
      'La **tour**. 🏰 Elle contrôle des rangées et des colonnes entières. Combien de points vaut-elle ?',
    'Correct. The rook is worth **5 points**, more than a knight or bishop. Trade a knight for a rook and you **win the exchange**. ♜':
      'Juste. La tour vaut **5 points**, plus qu’un cavalier ou un fou. Échange un cavalier contre une tour et tu **gagnes la qualité**. ♜',
    'The rook is worth **5 points**, more than a knight or bishop. Getting a rook for one of them is called **winning the exchange**. ♜':
      'La tour vaut **5 points**, plus qu’un cavalier ou un fou. Obtenir une tour contre l’un d’eux, ça s’appelle **gagner la qualité**. ♜',
    'The rook is worth **5 points**, more than a knight or bishop.':
      'La tour vaut **5 points**, plus qu’un cavalier ou un fou.',
    'How much is the King worth?': 'Combien vaut le roi ?',
    'The **king**. 👑 How much is it worth?': 'Le **roi**. 👑 Combien vaut-il ?',
    "No price. It's worth everything": 'Pas de prix. Il vaut tout',
    'Exactly. The king is **priceless**. ∞ Lose the king and you **lose the game**. It can never be traded. 👑':
      'Exactement. Le roi **n’a pas de prix**. ∞ Perds le roi et tu **perds la partie**. Il ne peut jamais être échangé. 👑',
    "The king has no point value. It's worth **∞**, because when the king falls, the **game is over**. It can fight, never be traded. 👑":
      'Le roi n’a pas de valeur en points. Il vaut **∞**, car quand le roi tombe, la **partie est finie**. Il peut se battre, mais ne s’échange jamais. 👑',
    'The king is **priceless**. Lose it and you lose the game.':
      'Le roi **n’a pas de prix**. Perds-le et tu perds la partie.',
    'How much is the Queen worth?': 'Combien vaut la dame ?',
    'Last one: the **queen**. ⭐ Any direction, any number of squares. How many points is she worth?':
      'Dernière : la **dame**. ⭐ N’importe quelle direction, autant de cases qu’elle veut. Combien de points vaut-elle ?',
    "Correct. 🎉 The queen is worth **9 points**. That's nine pawns, almost two rooks, or three knights. That's why everyone **guards the queen**.":
      'Juste. 🎉 La dame vaut **9 points**. C’est neuf pions, presque deux tours ou trois cavaliers. C’est pour ça que tout le monde **protège sa dame**.',
    'The queen is worth **9 points**, the most of any piece. Lose her and you **lose 9 points** at once. 🛡️':
      'La dame vaut **9 points**, plus que toute autre pièce. Perds-la et tu **perds 9 points** d’un coup. 🛡️',
    'The queen is worth **9 points**, the most of any piece.':
      'La dame vaut **9 points**, plus que toute autre pièce.',
    "Mixed Position 1: White's material": 'Position mixte 1 : le matériel des Blancs',
    'White has a rook and a bishop. Black has two knights. How many points does **white** have?':
      'Les Blancs ont une tour et un fou. Les Noirs ont deux cavaliers. Combien de points ont les **Blancs** ?',
    'Correct. Rook (5) + Bishop (3) = **8 points** for white. ✅ Now black.':
      'Juste. Tour (5) + Fou (3) = **8 points** pour les Blancs. ✅ Maintenant, les Noirs.',
    "Rook = 5, Bishop = 3. Together that's **8 points**. Now black.":
      'Tour = 5, Fou = 3. Ensemble, ça fait **8 points**. Maintenant, les Noirs.',
    'White has **8 points**: Rook (5) + Bishop (3).':
      'Les Blancs ont **8 points** : Tour (5) + Fou (3).',
    'Piece Values: Quick Recap': 'La valeur des pièces : petit récapitulatif',
    'All values in one place. Next, the real challenge: **add it all up** on the board. 🧮':
      'Toutes les valeurs au même endroit. Ensuite, le vrai défi : **tout additionner** sur l’échiquier. 🧮',
    '♟️ **Pawn**: 1 point': '♟️ **Pion** : 1 point',
    '🐴 **Knight**: 3 points': '🐴 **Cavalier** : 3 points',
    '⚡ **Bishop**: 3 points': '⚡ **Fou** : 3 points',
    '🏰 **Rook**: 5 points': '🏰 **Tour** : 5 points',
    '⭐ **Queen**: 9 points': '⭐ **Dame** : 9 points',
    '👑 **King**: ∞ (never traded)': '👑 **Roi** : ∞ (jamais échangé)',
    Ready: 'C’est parti',
    "Mixed Position 1: Black's material": 'Position mixte 1 : le matériel des Noirs',
    "Black has **two knights**. What's the total?": 'Les Noirs ont **deux cavaliers**. Quel est le total ?',
    'Correct. Knight (3) + Knight (3) = **6 points** for black. ✅ White 8, black 6.':
      'Juste. Cavalier (3) + Cavalier (3) = **6 points** pour les Noirs. ✅ Blancs 8, Noirs 6.',
    'Knight + knight = 3 + 3 = **6 points** for black. White 8, black 6.':
      'Cavalier + cavalier = 3 + 3 = **6 points** pour les Noirs. Blancs 8, Noirs 6.',
    'Black has **6 points**: Knight (3) + Knight (3).':
      'Les Noirs ont **6 points** : Cavalier (3) + Cavalier (3).',
    'Mixed Position 1: Who is ahead?': 'Position mixte 1 : qui mène ?',
    'White has 8, black has 6. **Who is ahead?**': 'Les Blancs ont 8, les Noirs 6. **Qui mène ?**',
    'White is winning': 'Les Blancs mènent',
    'Black is winning': 'Les Noirs mènent',
    "It's equal": 'C’est égal',
    'Correct. 🎉 White is **2 points ahead**. That is called a **material advantage**. ♟️':
      'Juste. 🎉 Les Blancs ont **2 points d’avance**. C’est ce qu’on appelle un **avantage matériel**. ♟️',
    'White 8, black 6. White is ahead by **2 points**: a material advantage. 🧮':
      'Blancs 8, Noirs 6. Les Blancs ont **2 points** d’avance : un avantage matériel. 🧮',
    'White is ahead by 2 points: a **material advantage**.':
      'Les Blancs ont 2 points d’avance : un **avantage matériel**.',
    "Mixed Position 2: Black's material": 'Position mixte 2 : le matériel des Noirs',
    'Next position. 👀 White has a queen. Black has a rook and a bishop. How many points does **black** have?':
      'Position suivante. 👀 Les Blancs ont une dame. Les Noirs ont une tour et un fou. Combien de points ont les **Noirs** ?',
    'Correct. Rook (5) + Bishop (3) = **8 points** for black. ✅ Now white.':
      'Juste. Tour (5) + Fou (3) = **8 points** pour les Noirs. ✅ Maintenant, les Blancs.',
    'Rook (5) + Bishop (3) = **8 points** for black. Now white.':
      'Tour (5) + Fou (3) = **8 points** pour les Noirs. Maintenant, les Blancs.',
    'Black has **8 points**: Rook (5) + Bishop (3).':
      'Les Noirs ont **8 points** : Tour (5) + Fou (3).',
    "Mixed Position 2: White's material": 'Position mixte 2 : le matériel des Blancs',
    'White only has a **queen**. How much is that worth?':
      'Les Blancs n’ont qu’une **dame**. Combien ça vaut ?',
    'Right. Queen = **9 points**. ✅ White 9, black 8. Close.':
      'Exact. Dame = **9 points**. ✅ Blancs 9, Noirs 8. C’est serré.',
    'Queen = **9 points**. White 9, black 8. Close.':
      'Dame = **9 points**. Blancs 9, Noirs 8. C’est serré.',
    'White has **9 points**, all in the queen.': 'Les Blancs ont **9 points**, tous dans la dame.',
    'Mixed Position 2: Who is ahead?': 'Position mixte 2 : qui mène ?',
    'White has 9, black has 8. **Who is ahead?**': 'Les Blancs ont 9, les Noirs 8. **Qui mène ?**',
    "It's almost equal": 'C’est presque égal',
    'Correct. White is ahead by **1 point**. Small, and real. A queen outweighs a **rook + bishop**. 👑':
      'Juste. Les Blancs ont **1 point** d’avance. Petit, mais réel. Une dame pèse plus que **tour + fou**. 👑',
    'White 9, black 8. White is ahead, barely. Queen (9) > Rook + Bishop (8). **1 point** is still an advantage.':
      'Blancs 9, Noirs 8. Les Blancs mènent, de justesse. Dame (9) > Tour + Fou (8). **1 point**, c’est quand même un avantage.',
    'White is ahead by **1 point**. A queen edges out a rook + bishop.':
      'Les Blancs ont **1 point** d’avance. Une dame l’emporte de peu sur tour + fou.',
    "Mixed Position 3: White's material": 'Position mixte 3 : le matériel des Blancs',
    "Last position, now with pawns. Each pawn is **1 point**. 🎯 White has a rook and two pawns. What's the total?":
      'Dernière position, cette fois avec des pions. Chaque pion vaut **1 point**. 🎯 Les Blancs ont une tour et deux pions. Quel est le total ?',
    'Correct. Rook (5) + Pawn (1) + Pawn (1) = **7 points**. ✅ Now black.':
      'Juste. Tour (5) + Pion (1) + Pion (1) = **7 points**. ✅ Maintenant, les Noirs.',
    'Rook (5) + Pawn (1) + Pawn (1) = **7 points** for white. Now black.':
      'Tour (5) + Pion (1) + Pion (1) = **7 points** pour les Blancs. Maintenant, les Noirs.',
    'White has **7 points**: Rook (5) + Pawn (1) + Pawn (1).':
      'Les Blancs ont **7 points** : Tour (5) + Pion (1) + Pion (1).',
    "Mixed Position 3: Black's material": 'Position mixte 3 : le matériel des Noirs',
    'Black only has **one pawn**. How much is that worth?':
      'Les Noirs n’ont qu’**un pion**. Combien ça vaut ?',
    'Correct. One pawn = **1 point**. ✅ White 7, black 1.':
      'Juste. Un pion = **1 point**. ✅ Blancs 7, Noirs 1.',
    'One pawn = **1 point**. White 7, black 1.': 'Un pion = **1 point**. Blancs 7, Noirs 1.',
    'Black has just **1 point**, a single pawn.': 'Les Noirs n’ont que **1 point**, un seul pion.',
    'Mixed Position 3: Who is ahead?': 'Position mixte 3 : qui mène ?',
    'White has 7, black has 1. **Who is ahead?**': 'Les Blancs ont 7, les Noirs 1. **Qui mène ?**',
    'White is winning by a lot': 'Les Blancs mènent largement',
    'Correct. 🏆 White is **6 points** ahead. That is huge. In a real game, white almost always wins from here. The points tell you **who is ahead**, no guessing. 🧮':
      'Juste. 🏆 Les Blancs ont **6 points** d’avance. C’est énorme. Dans une vraie partie, les Blancs gagnent presque toujours à partir d’ici. Les points te disent **qui mène**, sans deviner. 🧮',
    'White 7, black 1. White is winning **by a lot**: 6 points ahead. 🧮':
      'Blancs 7, Noirs 1. Les Blancs mènent **largement** : 6 points d’avance. 🧮',
    "⭐ Piece values, done. Pawn = 1, Knight/Bishop = 3, Rook = 5, Queen = 9, King = ∞. Count both sides: more points means a **material advantage**. Chess isn't only math. **Position matters** too.":
      '⭐ La valeur des pièces, c’est fait. Pion = 1, Cavalier/Fou = 3, Tour = 5, Dame = 9, Roi = ∞. Compte les deux camps : plus de points, c’est un **avantage matériel**. Mais les échecs, ce n’est pas que des maths. **La position compte** aussi.',
    'You mastered the piece values today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la valeur des pièces. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 9
  'l1-d9-checkmate-vs-stalemate': {
    'Checkmate vs Stalemate': 'Échec et mat ou pat',
    'Checkmate or Stalemate?': 'Échec et mat ou pat ?',
    'Two endings confuse beginners most: **Checkmate** and **Stalemate**. They look similar. One is a **win**, the other a **draw**. Real positions below.':
      'Deux fins de partie embrouillent le plus les débutants : l’**échec et mat** et le **pat**. Elles se ressemblent. L’une est une **victoire**, l’autre une **nulle**. Voici des positions réelles.',
    'Is this Checkmate, Stalemate, or Neither?': 'Est-ce un échec et mat, un pat, ou ni l’un ni l’autre ?',
    "Look at Black's king on g8. Check **every square** it could move to before you decide.":
      'Regarde le roi noir en g8. Vérifie **chaque case** où il pourrait aller avant de décider.',
    Checkmate: 'Échec et mat',
    Stalemate: 'Pat',
    Neither: 'Ni l’un ni l’autre',
    "This is **Checkmate**. The rook on d8 checks the king on g8. f8 and h8 are covered by the same rook, and f7, g7, h7 are blocked by **Black's own pawns**. No escape, no block, no capture: game over.":
      'C’est un **échec et mat**. La tour d8 met en échec le roi g8. f8 et h8 sont contrôlées par cette même tour, et f7, g7, h7 sont bloquées par **les propres pions noirs**. Pas de fuite, pas d’interposition, pas de prise : partie terminée.',
    "Look at the king's **escape squares**. Are they all blocked or covered?":
      'Regarde les **cases de fuite** du roi. Sont-elles toutes bloquées ou contrôlées ?',
    'This is **Checkmate**. The king had nowhere to go.':
      'C’est un **échec et mat**. Le roi n’avait aucune issue.',
    'The white queen just moved right next to the black king. Can the king **capture it, block it, or run**?':
      'La dame blanche vient de se poser juste à côté du roi noir. Le roi peut-il **la prendre, s’interposer ou fuir** ?',
    "This is **Checkmate**. The queen on g7, protected by her king, gives check, and every square around the black king is covered. It's called the **Kiss of Death**: the queen sits right next to the king she mates.":
      'C’est un **échec et mat**. La dame g7, protégée par son roi, fait échec, et toutes les cases autour du roi noir sont contrôlées. On l’appelle le **baiser de la mort** : la dame se pose juste à côté du roi qu’elle mate.',
    'Check every square around the black king. Is **even one** safe?':
      'Vérifie chaque case autour du roi noir. Y en a-t-il **ne serait-ce qu’une** de sûre ?',
    'This is **Checkmate**: the Kiss of Death pattern.':
      'C’est un **échec et mat** : le motif du baiser de la mort.',
    "Look carefully. Is Black's king **in check** right now? Always check that first.":
      'Regarde bien. Le roi noir est-il **en échec** en ce moment ? Vérifie toujours ça en premier.',
    "This is **Stalemate**: a draw, not a win. Black's king is not in check and has no legal move. g8, g7 and h7 are all covered. No legal move and no check means an instant draw. It's the most common way winning players **throw away a win**.":
      'C’est un **pat** : une nulle, pas une victoire. Le roi noir n’est pas en échec et n’a aucun coup légal. g8, g7 et h7 sont toutes contrôlées. Pas de coup légal et pas d’échec, c’est la nulle immédiate. C’est la façon la plus courante de **gâcher une partie gagnée**.',
    'First: is the king **in check**? Then: does it have **any legal square**?':
      'D’abord : le roi est-il **en échec** ? Ensuite : a-t-il **une case légale** ?',
    'This is **Stalemate**: no check, no moves, a draw.':
      'C’est un **pat** : pas d’échec, pas de coup, nulle.',
    "Check **both** of Black's pieces, not just the king. Does either one have a legal move?":
      'Vérifie **les deux** pièces noires, pas seulement le roi. L’une d’elles a-t-elle un coup légal ?',
    "Also **Stalemate**. b7 and b8 are covered by White's king. a7 holds Black's own pawn, blocked by the pawn on a6. No check, no legal moves. In real games, **your own pawns** can trap your own king like this.":
      'C’est aussi un **pat**. b7 et b8 sont contrôlées par le roi blanc. En a7 se trouve le propre pion noir, bloqué par le pion a6. Pas d’échec, pas de coup légal. En partie réelle, **tes propres pions** peuvent piéger ton roi comme ça.',
    'Look at every Black piece. Does the **pawn** have a move? Does the king?':
      'Regarde chaque pièce noire. Le **pion** a-t-il un coup ? Et le roi ?',
    'This is **Stalemate**. The black pawn trapped its own king.':
      'C’est un **pat**. Le pion noir a piégé son propre roi.',
    'Part B: Play It': 'Partie B : à toi de jouer',
    'Your turn. You get a position and **find the move yourself**.':
      'À toi. Tu reçois une position et tu **trouves le coup toi-même**.',
    'Find the checkmate': 'Trouve l’échec et mat',
    'Black to move. Find **checkmate in one**.': 'Les Noirs jouent. Trouve l’**échec et mat en un coup**.',
    'Checkmate. The white king is boxed in by its own pawns, and your rook mates on the **back rank**.':
      'Échec et mat. Le roi blanc est enfermé par ses propres pions, et ta tour mate sur la **dernière rangée**.',
    "The pawns on f2, g2 and h2 aren't protection here. **They're a trap.** Which file is open for your rook?":
      'Ici, les pions f2, g2 et h2 ne protègent pas. **Ils forment un piège.** Quelle colonne est ouverte pour ta tour ?',
    "That's not **checkmate** yet. Try again.": 'Ce n’est pas encore **échec et mat**. Réessaie.',
    'Find the stalemate': 'Trouve le pat',
    'Heads up: stalemate turns a **winning position into a draw**. You learn it here so you can **avoid it**. White to move, way ahead in material. Find the queen move that would stalemate Black.':
      'Attention : le pat transforme une **position gagnante en nulle**. Tu l’apprends ici pour **l’éviter**. Les Blancs jouent, avec beaucoup de matériel en plus. Trouve le coup de dame qui mettrait les Noirs pat.',
    "That's Stalemate. No check, zero legal moves, instant draw. White was winning and this move **throws the win away**. Now you know the move to avoid.":
      'C’est pat. Pas d’échec, aucun coup légal, nulle immédiate. Les Blancs gagnaient et ce coup **gâche la victoire**. Maintenant, tu sais quel coup éviter.',
    'Stalemate = no legal moves and **no check**. Find the square where the queen covers **g7, g8 and h7** at once without giving check.':
      'Pat = aucun coup légal et **pas d’échec**. Trouve la case d’où la dame contrôle **g7, g8 et h7** à la fois sans faire échec.',
    'Not a **stalemate** yet. Try again.': 'Ce n’est pas encore **pat**. Réessaie.',
    'Checkmate, Stalemate, or Neither?': 'Échec et mat, pat, ou ni l’un ni l’autre ?',
    'Black to move. Checkmate, Stalemate, or **Neither**?':
      'Les Noirs jouent. Échec et mat, pat, ou **ni l’un ni l’autre** ?',
    "Exactly. Black's king can go to **d8**. Not stuck, not in check. A normal position.":
      'Exactement. Le roi noir peut aller en **d8**. Pas coincé, pas en échec. Une position normale.',
    'Look again. Is the black king **in check**? Does it have anywhere to go?':
      'Regarde encore. Le roi noir est-il **en échec** ? A-t-il une case où aller ?',
    'Check the **d8** square.': 'Regarde la case **d8**.',
    "That's **Neither**. A normal, ongoing position.":
      'C’est **ni l’un ni l’autre**. Une position normale, la partie continue.',
    "Next one. **What's happening** here?": 'Suivante. **Que se passe-t-il** ici ?',
    'Correct. This is a **ladder mate**: two rooks climbing the board, cutting off the king rank by rank.':
      'Juste. C’est un **mat de l’escalier** : deux tours qui montent sur l’échiquier et coupent le roi rangée après rangée.',
    'Look at both rooks. One covers the **7th rank**, the other checks on the 8th. Any square left?':
      'Regarde les deux tours. L’une contrôle la **7e rangée**, l’autre fait échec sur la 8e. Reste-t-il une case ?',
    'Count the squares next to the black king. **Who covers each one?**':
      'Compte les cases autour du roi noir. **Qui contrôle chacune d’elles ?**',
    "That's **Checkmate**: a ladder mate.": 'C’est un **échec et mat** : un mat de l’escalier.',
    'Last one. The **trickiest** of the three.': 'Dernière. La **plus piégeuse** des trois.',
    "Exactly. Black's king isn't in check, and every square is covered. A **draw**, even though White is clearly stronger.":
      'Exactement. Le roi noir n’est pas en échec, et toutes les cases sont contrôlées. **Nulle**, même si les Blancs sont nettement plus forts.',
    'Check first: is the king **in check**? If not, and it has no moves, what does that mean?':
      'Vérifie d’abord : le roi est-il **en échec** ? Sinon, et s’il n’a aucun coup, qu’est-ce que ça veut dire ?',
    'Is the black king **in check** right now? Look closely.':
      'Le roi noir est-il **en échec** en ce moment ? Regarde bien.',
    'Checkmate is a **win**. Stalemate is a **draw**, no matter the material. Knowing the difference saves you points. See you next lesson.':
      'L’échec et mat, c’est une **victoire**. Le pat, c’est une **nulle**, peu importe le matériel. Connaître la différence te sauve des points. À la prochaine leçon.',
    'You mastered the checkmate vs stalemate today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as appris la différence entre échec et mat et pat. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 10
  'l1-d10-checkmate-patterns': {
    'Checkmate Patterns': 'Les motifs de mat',
    "Checkmate **ends the game**: the king is in check and can't escape, block, or capture. Today, **5 different pieces** deliver it, even the smallest one.":
      'L’échec et mat **termine la partie** : le roi est en échec et ne peut ni fuir, ni s’interposer, ni prendre. Aujourd’hui, **5 pièces différentes** le donnent, même la plus petite.',
    Start: 'Commencer',
    'Example 1: Queen & Rook': 'Exemple 1 : dame et tour',
    "This is what checkmate looks like. The queen on e8 checks along the **back rank**, and the rook behind her means she **can't be captured**. f8 and h8 are covered, and Black's own pawns block the rest. No escape.":
      'Voilà à quoi ressemble un échec et mat. La dame e8 fait échec le long de la **dernière rangée**, et la tour derrière elle fait qu’elle **ne peut pas être prise**. f8 et h8 sont contrôlées, et les propres pions noirs bloquent le reste. Aucune issue.',
    "That's checkmate: **no escape, no block, no capture**. The king is never actually captured. The game ends right here.":
      'C’est ça, l’échec et mat : **pas de fuite, pas d’interposition, pas de prise**. Le roi n’est jamais vraiment pris. La partie s’arrête ici.',
    'Example 2: Ladder Mate': 'Exemple 2 : mat de l’escalier',
    "Now White's king is in trouble. The rook on b1 checks on the back rank, and the rook on a2 **seals off the escape**. Two rooks as a team. Checkmate.":
      'Cette fois, c’est le roi blanc qui est en danger. La tour b1 fait échec sur la première rangée, et la tour a2 **ferme la fuite**. Deux tours en équipe. Échec et mat.',
    'Two rooks, **ladder mate**. Textbook.': 'Deux tours, **mat de l’escalier**. Un cas d’école.',
    'Find the checkmate: Queen': 'Trouve l’échec et mat : dame',
    'Your queen and king **team up** to trap the enemy king. Find mate in one.':
      'Ta dame et ton roi **font équipe** pour piéger le roi adverse. Trouve le mat en un coup.',
    'Put your queen right next to the black king, on a square **your king protects**.':
      'Place ta dame juste à côté du roi noir, sur une case **protégée par ton roi**.',
    "Qg7#. Your king on g6 protects the queen, so Black can't take her. Every square is covered. This is the **Kiss of Death**. You'll see it a lot.":
      'Qg7#. Ton roi g6 protège la dame, donc les Noirs ne peuvent pas la prendre. Toutes les cases sont contrôlées. C’est le **baiser de la mort**. Tu le verras souvent.',
    "That's not checkmate. Give check so the king has **no escape at all**. There's more than one mate here.":
      'Ce n’est pas échec et mat. Fais un échec qui laisse le roi **sans aucune issue**. Il y a plus d’un mat ici.',
    'Qa8#. Your queen checks along the back rank and your king on g6 covers the rest. A clean **back-rank mate**.':
      'Qa8#. Ta dame fait échec le long de la dernière rangée et ton roi g6 couvre le reste. Un **mat du couloir** bien net.',
    'Qb8#. Same idea, different square. The queen owns the back rank, your king seals the rest. **Back-rank mate**.':
      'Qb8#. Même idée, autre case. La dame tient la dernière rangée, ton roi ferme le reste. **Mat du couloir**.',
    'Qc8#. Your queen checks on the back rank, your king on g6 covers every escape. **Back-rank mate**.':
      'Qc8#. Ta dame fait échec sur la dernière rangée, ton roi g6 couvre toutes les fuites. **Mat du couloir**.',
    'Find the checkmate: Rook': 'Trouve l’échec et mat : tour',
    'A rook alone can mate too, if the king has **nowhere to hide**. Find mate in one.':
      'Une tour seule peut aussi mater, si le roi n’a **nulle part où se cacher**. Trouve le mat en un coup.',
    "White's pawns on g2 and h2 trap their own king. Which file is **open** for your rook?":
      'Les pions blancs g2 et h2 piègent leur propre roi. Quelle colonne est **ouverte** pour ta tour ?',
    'Rb1#. The pawns on g2 and h2 look safe and **block their own king**. Your rook owns the back rank. This is a **back-rank mate**, one of the most common in chess.':
      'Rb1#. Les pions g2 et h2 semblent protéger, mais ils **bloquent leur propre roi**. Ta tour tient sa première rangée. C’est un **mat du couloir**, l’un des plus fréquents aux échecs.',
    'Not **checkmate** yet. Try again.': 'Ce n’est pas encore **échec et mat**. Réessaie.',
    'Find the checkmate: Knight': 'Trouve l’échec et mat : cavalier',
    'Knights move like no other piece. Perfect for a **sneaky checkmate**. Find mate in one.':
      'Les cavaliers se déplacent comme aucune autre pièce. Parfaits pour un **mat sournois**. Trouve le mat en un coup.',
    "White's own rook and pawns surround the king. Does it have **any square**? Now find a knight check.":
      'La propre tour et les pions blancs entourent le roi. A-t-il **une seule case** ? Maintenant, trouve un échec de cavalier.',
    "Nf7#. This is a **smothered mate**. White's own pieces box the king in, and your knight alone finishes it. Nobody can capture the knight.":
      'Nf7#. C’est un **mat étouffé**. Les propres pièces blanches enferment le roi, et ton cavalier seul termine le travail. Personne ne peut prendre le cavalier.',
    "That's not **checkmate**. Try again.": 'Ce n’est pas **échec et mat**. Réessaie.',
    'Find the checkmate: Bishop': 'Trouve l’échec et mat : fou',
    'Even a bishop, **diagonals only**, can deliver checkmate. Find mate in one.':
      'Même un fou, **uniquement en diagonale**, peut donner échec et mat. Trouve le mat en un coup.',
    'Your bishop can **capture a pawn and check** at the same time. Which pawn sits on its diagonal?':
      'Ton fou peut **prendre un pion et faire échec** en même temps. Quel pion se trouve sur sa diagonale ?',
    "Bxg7#. The bishop captures and checks. Your king on f7 **protects it**, and h7 is blocked by Black's own pawn.":
      'Bxg7#. Le fou prend et fait échec. Ton roi f7 **le protège**, et h7 est bloquée par le propre pion noir.',
    'Find the checkmate: Pawn': 'Trouve l’échec et mat : pion',
    'This one surprises everyone. Even a **pawn** can deliver checkmate. Find it.':
      'Celui-ci surprend tout le monde. Même un **pion** peut donner échec et mat. Trouve-le.',
    'Your pawn can **capture next to the black king**. What happens to the king after that?':
      'Ton pion peut **prendre à côté du roi noir**. Que devient le roi ensuite ?',
    'cxb7#. The pawn captures and checks. Your king on c8 protects it and covers b8, and a7 is blocked. The **smallest piece** just delivered mate.':
      'cxb7#. Le pion prend et fait échec. Ton roi c8 le protège et contrôle b8, et a7 est bloquée. La **plus petite pièce** vient de faire mat.',
    'Bonus 1: Queen & Knight': 'Bonus 1 : dame et cavalier',
    'Your queen and knight **combine** for a clean checkmate. Find it.':
      'Ta dame et ton cavalier **se combinent** pour un échec et mat bien net. Trouve-le.',
    'Put your queen next to the black king, on a square **your knight defends**.':
      'Place ta dame à côté du roi noir, sur une case **défendue par ton cavalier**.',
    "Qg7#. Your knight on e6 defends the queen, so the king can't take her. A classic **queen-and-knight** mate.":
      'Qg7#. Ton cavalier e6 défend la dame, donc le roi ne peut pas la prendre. Un mat classique **dame et cavalier**.',
    'Qa8#. Queen on the back rank, knight covers g7, h7 is blocked. **Back-rank mate**.':
      'Qa8#. Dame sur la dernière rangée, le cavalier contrôle g7, h7 est bloquée. **Mat du couloir**.',
    'Qb8#. Same idea, different square. Queen on the back rank, knight covers g7. **Back-rank mate**.':
      'Qb8#. Même idée, autre case. Dame sur la dernière rangée, le cavalier contrôle g7. **Mat du couloir**.',
    'Bonus 2: Rook & Bishop': 'Bonus 2 : tour et fou',
    'This time your rook needs **help from the bishop**. Find the checkmate.':
      'Cette fois, ta tour a besoin de l’**aide du fou**. Trouve l’échec et mat.',
    'Move your rook all the way up its file to the **back rank**.':
      'Monte ta tour le long de sa colonne jusqu’à la **dernière rangée**.',
    'Ra8#. The rook checks on the back rank and the bishop on h6 **covers g7**. Teamwork.':
      'Ra8#. La tour fait échec sur la dernière rangée et le fou h6 **contrôle g7**. Travail d’équipe.',
    'Bonus 3: Epaulette Mate': 'Bonus 3 : mat des épaulettes',
    "Black's own rooks are about to become **the problem**. Find the checkmate.":
      'Les propres tours noires vont devenir **le problème**. Trouve l’échec et mat.',
    'One queen square checks along the file and covers **both diagonals** next to the king at once.':
      'Il existe une case d’où la dame fait échec sur la colonne et contrôle **les deux diagonales** à côté du roi en même temps.',
    "Qe6#. This is an **epaulette mate**. Black's own rooks block the sides, like epaulettes on a uniform, and your queen covers the rest.":
      'Qe6#. C’est un **mat des épaulettes**. Les propres tours noires bloquent les côtés, comme des épaulettes sur un uniforme, et ta dame couvre le reste.',
    'You mastered the checkmate patterns today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé les motifs de mat. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 11
  'l1-d11-meet-the-board': {
    'Meet the Chess Board': 'Découvre l’échiquier',
    'Meet the Board': 'Découvre l’échiquier',
    'Get to know the board itself: the **Kingside**, the **Queenside**, the **center**, and the lines every piece moves along.':
      'Fais connaissance avec l’échiquier lui-même : l’**aile roi**, l’**aile dame**, le **centre** et les lignes sur lesquelles chaque pièce se déplace.',
    'The Kingside': 'L’aile roi',
    'This half, the e, f, g and h files, is the **Kingside**. Your king usually ends up here after castling.':
      'Cette moitié, les colonnes e, f, g et h, c’est l’**aile roi**. Ton roi s’y retrouve en général après le roque.',
    "That's the **Kingside**: e, f, g, h.": 'Voilà l’**aile roi** : e, f, g, h.',
    'The Queenside': 'L’aile dame',
    "This half, a, b, c, d, is the **Queenside**. Castling here is a **long castle**: the king travels further. On the Kingside it's a **short castle**.":
      'Cette moitié, a, b, c, d, c’est l’**aile dame**. Roquer de ce côté, c’est le **grand roque** : le roi va plus loin. Sur l’aile roi, c’est le **petit roque**.',
    "That's the **Queenside**: a, b, c, d.": 'Voilà l’**aile dame** : a, b, c, d.',
    'Good. **Next one.**': 'Bien. **Au suivant.**',
    'Mark the Center': 'Marque le centre',
    'Find the heart of the board: the **4 most important squares** in the center. To mark a square, **right-click** it on desktop or tap it on mobile.':
      'Trouve le cœur de l’échiquier : les **4 cases les plus importantes** au centre. Pour marquer une case, fais un **clic droit** dessus sur ordinateur ou touche-la sur mobile.',
    'The center is **d4, d5, e4 and e5**. Control them and you control the board. Every strong opening fights for them.':
      'Le centre, c’est **d4, d5, e4 et e5**. Contrôle-les et tu contrôles l’échiquier. Toute bonne ouverture se bat pour elles.',
    'These four, **d4, d5, e4, e5**, are the center. Control them, control the board.':
      'Ces quatre cases, **d4, d5, e4, e5**, forment le centre. Contrôle-les, et tu contrôles l’échiquier.',
    'Exactly: **d4, d5, e4, e5**. Control them and you control the board. Every strong opening fights for them.':
      'Exactement : **d4, d5, e4, e5**. Contrôle-les et tu contrôles l’échiquier. Toute bonne ouverture se bat pour elles.',
    'Mark the Wide Center': 'Marque le centre élargi',
    'The ring around the center matters too: the **wide center**. Same as before: right-click on desktop, tap on mobile. Mark it.':
      'L’anneau autour du centre compte aussi : le **centre élargi**. Comme avant : clic droit sur ordinateur, toucher sur mobile. Marque-le.',
    'The wide center is this 16-square zone, **c3 to f6**. Pieces here have more room and more targets.':
      'Le centre élargi, c’est cette zone de 16 cases, **de c3 à f6**. Ici, les pièces ont plus d’espace et plus de cibles.',
    'This whole zone, **c3 to f6**, is the wide center. More space, more targets.':
      'Toute cette zone, **de c3 à f6**, c’est le centre élargi. Plus d’espace, plus de cibles.',
    'With the center, that makes a 16-square zone, **c3 to f6**. Pieces here have more room and more targets.':
      'Avec le centre, ça forme une zone de 16 cases, **de c3 à f6**. Ici, les pièces ont plus d’espace et plus de cibles.',
    'What kind of line is this?': 'Quel type de ligne est-ce ?',
    "Take a look. **What's drawn** here?": 'Regarde bien. **Qu’est-ce qui est tracé** ici ?',
    'A Row': 'Une rangée',
    'A File': 'Une colonne',
    'A Diagonal': 'Une diagonale',
    'This is a **Row**, also called a rank: 8 squares side to side. The **back row** matters most: castling happens there, and so do the checkmates from Day 10.':
      'C’est une **rangée** : 8 cases d’un côté à l’autre. La **rangée du fond** est la plus importante : c’est là qu’on roque, et là qu’ont lieu les mats du jour 10.',
    "That's a **Row** (rank): 8 squares side to side.":
      'C’est une **rangée** : 8 cases d’un côté à l’autre.',
    'And **this one**?': 'Et **celle-ci** ?',
    "This is a **Diagonal**. Bishops live here, it's the only line they move on. The queen uses diagonals too.":
      'C’est une **diagonale**. Les fous y vivent, c’est la seule ligne sur laquelle ils se déplacent. La dame utilise aussi les diagonales.',
    "That's a **Diagonal**.": 'C’est une **diagonale**.',
    "Last one. **What's this?**": 'Dernière. **Qu’est-ce que c’est ?**',
    'This is a **File**. Rooks love files, especially **open files** with no pawns in the way. An open file for your rook is a big advantage.':
      'C’est une **colonne**. Les tours adorent les colonnes, surtout les **colonnes ouvertes**, sans pion sur le chemin. Une colonne ouverte pour ta tour, c’est un gros avantage.',
    "You've met the **whole board**: Kingside, Queenside, the center, and every line on it.":
      'Tu connais maintenant **tout l’échiquier** : l’aile roi, l’aile dame, le centre et toutes ses lignes.',
    'You mastered the the chess board today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as découvert l’échiquier. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 12
  'l1-d12-checkmate-with-queen': {
    'Checkmate with Queen': 'Échec et mat avec la dame',
    'King + Queen Checkmate': 'Mat roi + dame',
    "Your queen is the strongest piece on the board. She still **can't mate alone**: she needs **her own king's help**. Today you learn how they work together.":
      'Ta dame est la pièce la plus forte de l’échiquier. Pourtant, elle **ne peut pas mater seule** : elle a besoin de l’**aide de son propre roi**. Aujourd’hui, tu apprends comment ils travaillent ensemble.',
    'Watch Out for Stalemate': 'Attention au pat',
    "Remember this one? **Stalemate**, not checkmate. It's the most common way players ruin this ending. Rule: the king must **always have a legal move**, until the very last one.":
      'Tu te souviens de celle-ci ? **Pat**, pas échec et mat. C’est la façon la plus courante de gâcher cette finale. Règle : le roi doit **toujours avoir un coup légal**, jusqu’au tout dernier.',
    'That is **stalemate**: no legal move, no check.':
      'C’est un **pat** : aucun coup légal, pas d’échec.',
    'The Plan': 'Le plan',
    "The plan: **box the king in** with your queen, a knight's move away so she's safe. Then **walk your king in** and finish together.":
      'Le plan : **enferme le roi** avec ta dame, à un saut de cavalier pour qu’elle reste en sécurité. Ensuite, **rapproche ton roi** et finissez ensemble.',
    'The plan: **box the king in**, then bring your king up.':
      'Le plan : **enferme le roi**, puis rapproche ton roi.',
    Ready: 'C’est parti',
    'Bring It On': 'Allez, envoie !',
    "Practice time. I'll **guide every move**. Follow along.":
      'C’est l’heure de s’entraîner. Je vais te **guider à chaque coup**. Suis-moi.',
    Start: 'Commencer',
    'Move 1: Box the King In': 'Coup 1 : enferme le roi',
    "The queen doesn't need to give check. She's **fencing in squares** around the king, not attacking him.":
      'La dame n’a pas besoin de faire échec. Elle **clôture les cases** autour du roi, elle ne l’attaque pas.',
    'The king has **one square** left. Always leave at least one legal square. **Zero means stalemate**, not checkmate.':
      'Il reste **une case** au roi. Laisse-lui toujours au moins une case légale. **Zéro, c’est pat**, pas échec et mat.',
    "That's not the move. **Follow the arrow.**": 'Ce n’est pas le bon coup. **Suis la flèche.**',
    'Move 2: Pack Him Into the Corner': 'Coup 2 : coince-le dans le coin',
    'Qg5. Pack the king into the corner so he has **only one square**.':
      'Qg5. Coince le roi dans le coin pour qu’il n’ait **plus qu’une case**.',
    'Remember this position. **This is your goal.** From here, bring up your king and help the queen deliver the **Kiss of Death**.':
      'Retiens cette position. **C’est ton objectif.** À partir d’ici, rapproche ton roi et aide la dame à donner le **baiser de la mort**.',
    'Move 3: Bring the King In': 'Coup 3 : rapproche le roi',
    'Your turn. The only piece that can help the queen now is **your king**.':
      'À toi. La seule pièce qui peut aider la dame maintenant, c’est **ton roi**.',
    'Exactly. **King in place.**': 'Exactement. **Roi en place.**',
    'Look where **your king** needs to go.': 'Regarde où **ton roi** doit aller.',
    'Find the Checkmate': 'Trouve l’échec et mat',
    'Deliver the **Kiss of Death**.': 'Donne le **baiser de la mort**.',
    'The **Kiss of Death**: the queen goes right in front of the king, protected by your king.':
      'Le **baiser de la mort** : la dame se pose juste devant le roi, protégée par ton roi.',
    "The **Kiss of Death**. The queen sits in front of the king, protected by yours. Checkmate. King and queen mate is a skill you'll use **in almost every game**.":
      'Le **baiser de la mort**. La dame se pose devant le roi, protégée par le tien. Échec et mat. Le mat roi + dame, tu t’en serviras **dans presque toutes tes parties**.',
    'Not **checkmate** yet. Try again.': 'Ce n’est pas encore **échec et mat**. Réessaie.',
    "That's checkmate. It's not the **Kiss of Death**, and that's the mate we're learning. Try again.":
      'C’est échec et mat. Mais ce n’est pas le **baiser de la mort**, et c’est ce mat-là qu’on apprend. Réessaie.',
    "Qh5#. Different square, same idea: the queen checks, your king protects. King and queen mate, a skill you'll use **in almost every game**.":
      'Qh5#. Autre case, même idée : la dame fait échec, ton roi la protège. Le mat roi + dame, tu t’en serviras **dans presque toutes tes parties**.',
    "Qh4#. The queen checks on the h-file, your king backs her up. King and queen mate, a skill you'll use **in almost every game**.":
      'Qh4#. La dame fait échec sur la colonne h, ton roi la soutient. Le mat roi + dame, tu t’en serviras **dans presque toutes tes parties**.',
    'You mastered the checkmate with queen today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé l’échec et mat avec la dame. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 13
  'l1-d13-openings': {
    'Openings: The Basics': 'Les ouvertures : les bases',
    'Opening Basics': 'Les bases de l’ouverture',
    'The opening is the **first few moves** of a game, where both players set up their pieces. A good opening gets your pieces **ready to attack and defend** before the real fight.':
      'L’ouverture, ce sont les **premiers coups** de la partie, quand les deux joueurs installent leurs pièces. Une bonne ouverture rend tes pièces **prêtes à attaquer et à défendre** avant le vrai combat.',
    'Principle 1 of 5: Control the Center': 'Principe 1 sur 5 : contrôle le centre',
    'The middle of the board, **d4, d5, e4, e5**, is the most valuable real estate. Both sides are already **fighting for it** after move 1.':
      'Le milieu de l’échiquier, **d4, d5, e4, e5**, c’est le terrain le plus précieux. Les deux camps **se le disputent** dès le premier coup.',
    'Control the center: the fight for **d4, d5, e4, e5**.':
      'Contrôle le centre : la bataille pour **d4, d5, e4, e5**.',
    'Principle 2 of 5: Develop Your Pieces': 'Principe 2 sur 5 : développe tes pièces',
    'Bring your **knights and bishops out** before anything else. Both knights are already in the game here.':
      'Sors tes **cavaliers et tes fous** avant tout le reste. Ici, les deux cavaliers sont déjà en jeu.',
    'Knights out first, **bishops next**.': 'D’abord les cavaliers, **ensuite les fous**.',
    "Principle 3 of 5: Don't Move the Same Piece Twice":
      'Principe 3 sur 5 : ne joue pas deux fois la même pièce',
    "Every knight and bishop here moved **exactly once**. That's why development is this far ahead.":
      'Chaque cavalier et chaque fou n’a bougé ici **qu’une seule fois**. C’est pour ça que le développement est aussi avancé.',
    'Four pieces developed, each moved **only once**.':
      'Quatre pièces développées, chacune jouée **une seule fois**.',
    'Principle 4 of 5: Castle Early': 'Principe 4 sur 5 : roque tôt',
    'Get your **king to safety** as soon as you can. White just did: the king is tucked in the corner.':
      'Mets ton **roi à l’abri** dès que possible. Les Blancs viennent de le faire : le roi est bien rangé dans le coin.',
    'Castled. King **safe in the corner**.': 'Roque fait. Le roi est **à l’abri dans le coin**.',
    'Principle 5 of 5: Keep Your Queen Home for Now':
      'Principe 5 sur 5 : garde ta dame à la maison pour l’instant',
    "Bring the queen out too early and your opponent **attacks her and gains time**. White's queen hasn't moved yet. That's fine this early.":
      'Sors la dame trop tôt et ton adversaire **l’attaque en gagnant du temps**. La dame blanche n’a pas encore bougé. Si tôt, c’est très bien.',
    'Both queens still home. **No rush.**': 'Les deux dames sont encore à la maison. **Rien ne presse.**',
    'Ready for Your First Opening?': 'On passe à ta première ouverture ?',
    'Next: the **London System**, one of the simplest and most popular openings for White.':
      'Ensuite : le **Système de Londres**, l’une des ouvertures les plus simples et les plus populaires pour les Blancs.',
    'Time to see it **in action**.': 'C’est l’heure de le voir **en action**.',
    'London System': 'Système de Londres',
    'London S.': 'S. de Londres',
    'Your First Opening: The London System': 'Ta première ouverture : le Système de Londres',
    'Play it together. **Follow the arrow** for each move. I play Black.':
      'Jouons-la ensemble. **Suis la flèche** à chaque coup. Je joue les Noirs.',
    "Follow the **London System's plan**.": 'Suis le **plan du Système de Londres**.',
    'You just played the **first 5 moves** of the London System.':
      'Tu viens de jouer les **5 premiers coups** du Système de Londres.',
    'You mastered the opening today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as appris les bases de l’ouverture. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 14 - prva partija protiv Pawnyja
  'l1-d14-first-game': {
    'Game 1.0': 'Partie 1.0',
    'Your first game is complete! 🎉': 'Ta première partie est terminée ! 🎉',
    'Meet Pawny': 'Voici Pawny',
    'Rated 100–300': 'Elo 100–300',
    'Time for your First game': 'C’est l’heure de ta première partie',
    'All the lessons led here. Meet **Pawny**, your first opponent. Rated 100 to 300, still figuring out how bishops move. **Loses pieces for fun.** Perfect for a real first game.':
      'Toutes les leçons menaient ici. Voici **Pawny**, ton premier adversaire. Elo de 100 à 300, il cherche encore comment bougent les fous. **Il perd des pièces pour le plaisir.** Parfait pour une vraie première partie.',
    'Start Play': 'Commencer à jouer',
    'Your First Game': 'Ta première partie',
    "Make your first move **whenever you're ready**.": 'Joue ton premier coup **quand tu veux**.',
    "Interesting game. Your **first real match**, no puzzles, no hints. That's chess now.":
      'Partie intéressante. Ta **première vraie partie**, sans problèmes, sans indices. Ça, ce sont les échecs.',
    "I only just learned how bishops move. Don't tell anyone.":
      'Je viens tout juste d’apprendre comment bougent les fous. Ne le dis à personne.',
    'This is the first game where nobody yells at me for hanging my queen.':
      'C’est la première partie où personne ne me crie dessus parce que j’ai laissé ma dame en prise.',
    "My last training partner resigned on move 3. You're already ahead of him.":
      'Mon dernier partenaire d’entraînement a abandonné au coup 3. Tu fais déjà mieux que lui.',
    "I'm still counting squares in my head. Don't rush me.":
      'Je compte encore les cases dans ma tête. Ne me presse pas.',
    "Neither of us fully knows what we're doing. That's the fun part.":
      'Aucun de nous deux ne sait vraiment ce qu’il fait. C’est ça qui est drôle.',
    "I'd castle now if I remembered which side.": 'Je roquerais bien, si je me rappelais de quel côté.',
    "This is the longest I've survived all week.": 'C’est le plus longtemps que j’ai tenu de toute la semaine.',
    "Every move you make, I'm taking notes.": 'À chacun de tes coups, je prends des notes.',
    'Grandmasters probably started exactly like this. Probably.':
      'Les grands maîtres ont sûrement commencé exactement comme ça. Sûrement.',
    'Still here. Still confused. Still fun.': 'Toujours là. Toujours perdu. Toujours drôle.',
    "You've got more of a plan than I do.": 'Tu as plus de plan que moi.',
    "This board's seen worse games. Mine, mostly.":
      'Cet échiquier a vu pire. Surtout mes parties.',
    'I respect a player who thinks before moving. Unlike me.':
      'Je respecte les joueurs qui réfléchissent avant de jouer. Pas comme moi.',
    'Real chess feels different than the puzzles.':
      'Les vrais échecs, ce n’est pas pareil que les problèmes.',
    'Whatever happens next, this counts as your first real game.':
      'Quoi qu’il arrive, ça compte comme ta première vraie partie.',
    'Nice and steady.': 'Calme et régulier.',
    "You're reading the position well.": 'Tu lis bien la position.',
    'That was a thoughtful choice.': 'C’était un choix réfléchi.',
    'Keep that rhythm going.': 'Garde ce rythme.',
    'Smart move.': 'Coup malin.',
    "You're finding your footing fast.": 'Tu prends vite tes marques.',
    "That's real progress.": 'Ça, c’est un vrai progrès.',
    'Patient play like that pays off.': 'Jouer avec patience comme ça, ça paie.',
    "You're playing with real focus.": 'Tu joues avec beaucoup de concentration.',
    'Nice instincts there.': 'Bon instinct.',
    'Every move like that adds up.': 'Chaque coup comme ça compte.',
    "You're getting the hang of this.": 'Tu commences à prendre le coup de main.',
    'Good sense on that one.': 'Bien senti.',
    "You're settling in nicely.": 'Tu trouves bien ta place.',
    'That kind of focus wins games.': 'Cette concentration-là gagne des parties.',
    'You mastered the first game today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as joué ta première partie. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 15
  'l1-d15-castling-rules': {
    'Castling Rules: When You Can’t Castle': 'Les règles du roque : quand tu ne peux pas roquer',
    'Castling Rules': 'Les règles du roque',
    "Castling isn't always allowed. First you'll learn **when you can't castle**. Then you'll use those rules to **stop your opponent from castling**.":
      'Le roque n’est pas toujours permis. D’abord, tu vas apprendre **quand tu ne peux pas roquer**. Ensuite, tu utiliseras ces règles pour **empêcher ton adversaire de roquer**.',
    'Position 1: The King Has Already Moved': 'Position 1 : le roi a déjà bougé',
    "White's king is on e2, not e1. Rule #1: once your king moves, even one square, **you lose the right to castle** for the rest of the game, even if it comes back to e1. No castling for White, either side.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Le roi blanc est en e2, pas en e1. Règle n° 1 : dès que ton roi bouge, même d’une case, **tu perds le droit de roquer** pour le reste de la partie, même s’il revient en e1. Les Blancs ne peuvent roquer d’aucun côté.\n\nPour l’instant, **on apprend seulement**. Tu essaieras toi-même bientôt.',
    'The king moved. Castling rights are **gone for good**.':
      'Le roi a bougé. Le droit de roquer est **perdu pour de bon**.',
    'Position 2: One Rook Has Moved': 'Position 2 : une tour a bougé',
    "White's queenside rook already stepped from a1 to b1. A rook move only costs castling **on that rook's side**. Queenside (O-O-O) is gone for both sides. Kingside (O-O) is still legal: the h1 rook and the king never moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'La tour blanche de l’aile dame est déjà passée de a1 à b1. Un coup de tour ne fait perdre le roque **que du côté de cette tour**. Le grand roque (O-O-O) est perdu pour de bon. Le petit roque (O-O) reste légal : la tour h1 et le roi n’ont jamais bougé.\n\nPour l’instant, **on apprend seulement**. Tu essaieras toi-même bientôt.',
    'Queenside rook moved. O-O-O is gone, **O-O is still fine**.':
      'La tour de l’aile dame a bougé. O-O-O, c’est fini, **O-O reste possible**.',
    'Castle on the Side You Still Can': 'Roque du côté encore possible',
    'Castle on the side where castling is **still legal**.':
      'Roque du côté où le roque est **encore légal**.',
    'O-O. Castled **kingside**, the side you still had.':
      'O-O. **Petit roque**, le côté qui te restait.',
    "We want **the castle** here. Other moves aren't the point right now.":
      'Ici, on veut **le roque**. Les autres coups ne sont pas le sujet pour l’instant.',
    'Position 3: The Other Rook Has Moved': 'Position 3 : l’autre tour a bougé',
    "Now the other rook: White moved it from h1 to g1 to support the pawn storm. Same rule, mirrored. O-O is gone because **that rook moved**. O-O-O is still fine: the a1 rook and the king haven't moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Maintenant, l’autre tour : les Blancs l’ont jouée de h1 en g1 pour soutenir l’avancée des pions. Même règle, à l’envers. O-O est perdu parce que **cette tour a bougé**. O-O-O reste possible : la tour a1 et le roi n’ont pas bougé.\n\nPour l’instant, **on apprend seulement**. Tu essaieras toi-même bientôt.',
    'Kingside rook moved. O-O is gone, **O-O-O is still fine**.':
      'La tour de l’aile roi a bougé. O-O, c’est fini, **O-O-O reste possible**.',
    "So, What's the Move?": 'Alors, quel est le coup ?',
    'O-O-O. Castled **queenside**, the only side left.':
      'O-O-O. **Grand roque**, le seul côté qui restait.',
    "We want **a castle** here. Other moves aren't the point right now.":
      'Ici, on veut **un roque**. Les autres coups ne sont pas le sujet pour l’instant.',
    'Position 4: A Bishop Attacks the Crossing Square':
      'Position 4 : un fou attaque la case de passage',
    "Having the right to castle isn't enough. The move must also be legal **right now**. The king can never cross a square that's **under attack**. Black's bishop covers f1, the square the king crosses to reach g1, so O-O is illegal this turn.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Avoir le droit de roquer ne suffit pas. Le coup doit aussi être légal **à ce moment précis**. Le roi ne peut jamais traverser une case **attaquée**. Le fou noir contrôle f1, la case que le roi traverse pour aller en g1, donc O-O est illégal ce coup-ci.\n\nPour l’instant, **on apprend seulement**. Tu essaieras toi-même bientôt.',
    "f1 is attacked. The king **can't cross it**, so O-O is out.":
      'f1 est attaquée. Le roi **ne peut pas la traverser**, donc O-O est exclu.',
    'Position 5: A Queen Attacks the Landing Square':
      'Position 5 : une dame attaque la case d’arrivée',
    "Same idea, different square. Now g1 itself, where the king would land, is covered by the black queen on the g-file. **Landing square attacked** means no castling to that side, even with no check and no king move.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Même idée, autre case. Cette fois, c’est g1 elle-même, où le roi arriverait, qui est contrôlée par la dame noire sur la colonne g. **Case d’arrivée attaquée**, ça veut dire pas de roque de ce côté, même sans échec et même si le roi n’a pas bougé.\n\nPour l’instant, **on apprend seulement**. Tu essaieras toi-même bientôt.',
    'g1 is attacked. O-O is out, **O-O-O is still open**.':
      'g1 est attaquée. O-O est exclu, **O-O-O reste possible**.',
    'One Castle Is Still Possible Here': 'Un roque reste possible ici',
    'Find the castle that is **still legal**.': 'Trouve le roque qui est **encore légal**.',
    'O-O-O. The **queenside castle** was still legal.':
      'O-O-O. Le **grand roque** était encore légal.',
    "Position 6: The Trick, an Attacked Square That Doesn't Matter":
      'Position 6 : le piège, une case attaquée qui ne compte pas',
    "The part almost nobody knows. Castling is only blocked by **squares the king itself touches**: where it starts, every square it crosses, and where it lands. For Black's queenside castle that's e8, d8 and c8 only. b8 doesn't count: the rook passes it, the king never does.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'La partie que presque personne ne connaît. Le roque n’est empêché que par les **cases que le roi lui-même touche** : sa case de départ, chaque case qu’il traverse et sa case d’arrivée. Pour le grand roque des Noirs, ce sont seulement e8, d8 et c8. b8 ne compte pas : la tour y passe, le roi jamais.\n\nPour l’instant, **on apprend seulement**. Tu essaieras toi-même bientôt.',
    'Only squares **the king itself touches** matter.':
      'Seules comptent les cases que **le roi lui-même touche**.',
    'So: Is Black’s Queenside Castle Still Legal Here, Even With White’s Queen Attacking b8?':
      'Alors : le grand roque des Noirs est-il encore légal ici, même avec la dame blanche qui attaque b8 ?',
    'Is Black’s queenside castle **still legal** here, with White’s queen on b1 attacking b8?':
      'Le grand roque des Noirs est-il **encore légal** ici, avec la dame blanche en b1 qui attaque b8 ?',
    Yes: 'Oui',
    No: 'Non',
    'Check which squares **the king** actually touches.':
      'Vérifie quelles cases **le roi** touche vraiment.',
    "Yes, it's legal. It doesn't look it. The queen attacks b8, a square the king **never crosses or lands on**, so it changes nothing. Only e8, d8 and c8 matter.":
      'Oui, c’est légal. Ça n’en a pas l’air. La dame attaque b8, une case que le roi **ne traverse jamais et où il n’arrive jamais**, donc ça ne change rien. Seules e8, d8 et c8 comptent.',
    'One More Thing to Remember': 'Encore une chose à retenir',
    "One more thing: castling is **a king move**. Over the board or online, you move the king two squares toward the rook. Never touch the rook first. That's the habit to build.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Encore une chose : le roque est **un coup de roi**. Sur l’échiquier comme en ligne, tu déplaces le roi de deux cases vers la tour. Ne touche jamais la tour en premier. C’est l’habitude à prendre.\n\nPour l’instant, **on apprend seulement**. Tu essaieras toi-même bientôt.',
    'Castling is always **a king move**, two squares toward the rook.':
      'Le roque est toujours **un coup de roi**, deux cases vers la tour.',
    'Stop the Castle!': 'Empêche le roque !',
    "Now flip it around: you're the one trying to **stop your opponent** from castling. Find the move.":
      'Maintenant, on inverse : c’est toi qui essaies d’**empêcher ton adversaire** de roquer. Trouve le coup.',
    'Time to **take that option away** from your opponent.':
      'C’est l’heure de **retirer cette option** à ton adversaire.',
    "Let's Go": 'C’est parti',
    'Puzzle 1: Cut It Off With a Bishop': 'Problème 1 : coupe-le avec un fou',
    'White to move. Black is ready to castle queenside. **Find the move** that stops it.':
      'Les Blancs jouent. Les Noirs sont prêts à faire le grand roque. **Trouve le coup** qui l’empêche.',
    "Which diagonal from your bishop reaches **Black's back rank**?":
      'Quelle diagonale de ton fou atteint la **dernière rangée des Noirs** ?',
    "Exactly. Bf5 **covers c8**, the king's landing square. No legal O-O-O for Black now.":
      'Exactement. Bf5 **contrôle c8**, la case d’arrivée du roi. Plus de O-O-O légal pour les Noirs.',
    "That doesn't **stop the castle**. Try again.": 'Ça n’**empêche pas le roque**. Réessaie.',
    'That stops the castle. It also leaves your bishop **stuck in the corner** for nothing. Find a square that does the same job.':
      'Ça empêche le roque. Mais ça laisse aussi ton fou **coincé dans le coin** pour rien. Trouve une case qui fait le même travail.',
    'Ba6 also covers c8, same as Bf5, from a **much less useful square**.':
      'Ba6 contrôle aussi c8, comme Bf5, mais depuis une **case bien moins utile**.',
    "Check. Black can't block or capture, so the king must move, and then queenside castling is **gone for good** (remember Position 1).":
      'Échec. Les Noirs ne peuvent ni s’interposer ni prendre, donc le roi doit bouger, et le grand roque est alors **perdu pour de bon** (souviens-toi de la position 1).',
    "Got it, Qh3 **covers c8**, the king's landing square. Same result, different square.":
      'C’est ça, Qh3 **contrôle c8**, la case d’arrivée du roi. Même résultat, autre case.',
    "That works too. It's **check**, so the king has to move. And once the king moves, castling is **gone for good**.":
      'Ça marche aussi. C’est **échec**, donc le roi doit bouger. Et dès que le roi bouge, le roque est **perdu pour de bon**.',
    "It's **check**, so no castling this turn. Your queen is **hanging**, though: Black takes it with bxc6.":
      'C’est **échec**, donc pas de roque ce coup-ci. Mais ta dame est **en prise** : les Noirs la prennent avec bxc6.',
    'Puzzle 2: Cut It Off With a Queen': 'Problème 2 : coupe-le avec la dame',
    'Same idea, bigger piece. **Find the queen move** that stops Black’s castle.':
      'Même idée, plus grosse pièce. **Trouve le coup de dame** qui empêche le roque des Noirs.',
    'Look at the diagonal from h4 or h3. Which back-rank square does it reach, and does **the king pass through it**?':
      'Regarde la diagonale depuis h4 ou h3. Quelle case de la dernière rangée atteint-elle, et **le roi passe-t-il par là** ?',
    "Got it, Qh4 **hits d8**, the square the king has to pass through. Doesn't matter that c8 itself is totally safe.":
      'C’est ça, Qh4 **attaque d8**, la case que le roi doit traverser. Peu importe que c8 soit totalement sûre.',
    'Puzzle 3: Cut It Off With a Knight': 'Problème 3 : coupe-le avec un cavalier',
    'One more, with a knight. **Find the move** that stops Black’s kingside castle.':
      'Encore un, avec un cavalier. **Trouve le coup** qui empêche le petit roque des Noirs.',
    "Which knight move attacks a **dark square** right next to Black's king?":
      'Quel coup de cavalier attaque une **case foncée** juste à côté du roi noir ?',
    "Ne6! It **attacks f8**, right in the king's path. No legal O-O for Black now.":
      'Ne6 ! Il **attaque f8**, en plein sur le chemin du roi. Plus de O-O légal pour les Noirs.',
    'Repeat Lesson': 'Recommencer la leçon',
    'You mastered the castling today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé les règles du roque. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 16
  'l1-d16-puzzle-time': {
    'Puzzle time!': 'L’heure des problèmes !',
    '5 for 5.': '5 sur 5.',
    'Puzzle Time!': 'L’heure des problèmes !',
    'A puzzle is a chess position where you find the **best move** to win an advantage. This one is simple: one position, one move. Find the piece you can **take for free**. Tap it, then tap where it lands.':
      'Un problème, c’est une position d’échecs où tu cherches le **meilleur coup** pour gagner un avantage. Celui-ci est simple : une position, un coup. Trouve la pièce que tu peux **prendre gratuitement**. Touche ta pièce, puis la case où elle va.',
    'Start Puzzling!': 'À toi de jouer !',
    'White to play: take the free piece': 'Les Blancs jouent : prends la pièce gratuite',
    'First one. Scan the board for anything **undefended**.':
      'Premier problème. Cherche sur l’échiquier ce qui est **sans défense**.',
    'Queen captured. **Nothing traded back.**': 'Dame prise. **Rien en échange.**',
    'Not that one. Something here is **hanging**. Look again.':
      'Pas celle-là. Quelque chose est **en prise** ici. Regarde encore.',
    'Someone left their **queen** out in the open.': 'Quelqu’un a laissé sa **dame** à découvert.',
    "Same idea. Check what your **rook's file** actually covers.":
      'Même idée. Vérifie ce que contrôle vraiment la **colonne de ta tour**.',
    'Rook takes **bishop**. On to the next.': 'La tour prend le **fou**. Au suivant.',
    'Not quite. Look at the **file** your rook sits on.':
      'Pas tout à fait. Regarde la **colonne** où se trouve ta tour.',
    "A **bishop** wandered onto your rook's line.": 'Un **fou** s’est égaré sur la ligne de ta tour.',
    'Longer reach this time. Follow the **diagonal** all the way.':
      'Plus loin cette fois. Suis la **diagonale** jusqu’au bout.',
    'All the way **across the board**.': 'Jusqu’à l’**autre bout de l’échiquier**.',
    'Try again. Your bishop sees **further** than it looks.':
      'Réessaie. Ton fou voit **plus loin** qu’il n’y paraît.',
    'Check the **far corner** of that diagonal.': 'Regarde le **coin opposé** de cette diagonale.',
    "Different piece, same question: **what's hanging?**":
      'Autre pièce, même question : **qu’est-ce qui est en prise ?**',
    "Knight takes the **queen**. That's the whole move.":
      'Le cavalier prend la **dame**. C’est tout le coup.',
    "Not that move. Knights jump in an **L**. Check what's in range.":
      'Pas ce coup-là. Les cavaliers sautent en **L**. Regarde ce qui est à portée.',
    "Knights jump in an L. **Queens** don't always see it coming.":
      'Les cavaliers sautent en L. Les **dames** ne le voient pas toujours venir.',
    'Last one. Find the **free piece** and close it out.':
      'Dernier. Trouve la **pièce gratuite** et termine en beauté.',
    'Pawn does the work this time. Five puzzles, five pieces. Every one was **there for the taking**.':
      'Cette fois, c’est le pion qui fait le travail. Cinq problèmes, cinq pièces. Chacune était **là, à prendre**.',
    'Not this time. Pawns only capture **to the side**.':
      'Pas cette fois. Les pions ne prennent qu’**en diagonale**.',
    "Pawns capture **sideways**, not straight. This one's ready.":
      'Les pions prennent **en diagonale**, pas tout droit. Celui-ci est prêt.',
    'You mastered the puzzle solving today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as pratiqué la résolution de problèmes. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 17
  'l1-d17-two-rooks-checkmate': {
    'Two Rooks Checkmate': 'Échec et mat avec deux tours',
    'Two rooks and a lone king. **No king support needed.** Two rooks, working together, force the king to the **edge of the board**.':
      'Deux tours contre un roi seul. **Pas besoin de l’aide du roi.** Deux tours qui travaillent ensemble repoussent le roi jusqu’au **bord de l’échiquier**.',
    'Spread your rooks out': 'Écarte tes tours',
    "The goal: **cut off** the opponent's king. Move the rook to shrink the king's space by **one more line**.":
      'L’objectif : **couper** le roi adverse. Déplace la tour pour réduire l’espace du roi d’**une ligne de plus**.',
    'Line your rooks up **side by side**, not on the same file. Stacked, they block each other. Spread out, they cover the whole board.':
      'Place tes tours **côte à côte**, pas sur la même colonne. Empilées, elles se gênent. Écartées, elles couvrent tout l’échiquier.',
    'Not that one. **Spread the rooks out**, not on top of each other.':
      'Pas celle-là. **Écarte les tours**, ne les empile pas.',
    'Got it!': 'Compris !',
    'Cut off, then check': 'Coupe, puis fais échec',
    'Now the king is cut off. One rook holds it there, **the other delivers check**. Make the move.':
      'Maintenant, le roi est coupé. Une tour le retient là, **l’autre fait échec**. Joue le coup.',
    "One rook **cuts off a rank** so the king can't cross it. The other checks and **pushes the king back**.":
      'Une tour **coupe une rangée** pour que le roi ne puisse pas la franchir. L’autre fait échec et **repousse le roi**.',
    'Not that one. **The other rook** delivers the check.': 'Pas celle-là. C’est **l’autre tour** qui fait échec.',
    'After every check, **the jobs swap**. The rook that just checked becomes the new cutoff. The other lines up the next check.':
      'Après chaque échec, **les rôles s’inversent**. La tour qui vient de faire échec devient la nouvelle barrière. L’autre prépare l’échec suivant.',
    'Keep your distance': 'Garde tes distances',
    'The king is closing in on your rook. Slide that rook **as far from the king as possible**, along the same rank.':
      'Le roi se rapproche de ta tour. Fais glisser cette tour **le plus loin possible du roi**, sur la même rangée.',
    "Check too close and the king **captures your rook**. Keep the cutoff rook on the same rank, slid all the way across, **out of the king's reach**. Then you push it down another rank.":
      'Fais échec de trop près et le roi **prend ta tour**. Garde la tour barrière sur la même rangée, glissée tout au bout, **hors de portée du roi**. Ensuite, tu le repousses d’une rangée de plus.',
    'Not that one. Slide it all the way across the rank, **away from the king**.':
      'Pas celle-là. Fais-la glisser tout au bout de la rangée, **loin du roi**.',
    'Now finish it yourself. Same idea, **five moves to mate**.':
      'Maintenant, termine toi-même. Même idée, **cinq coups jusqu’au mat**.',
    'Mate in 5: finish it yourself': 'Mat en 5 : termine toi-même',
    'First, **cut off the king** when you can. Then split your rooks and **take turns checking**, all the way to mate.':
      'D’abord, **coupe le roi** dès que tu peux. Ensuite, écarte tes tours et **alterne les échecs**, jusqu’au mat.',
    'That could work too. Learn the method that **always gets you there** first.':
      'Ça pourrait marcher aussi. Apprends d’abord la méthode qui **y arrive à tous les coups**.',
    "Ra5 cuts off rank 5. The king can't cross it. Fewer squares, no way back.":
      'Ra5 coupe la 5e rangée. Le roi ne peut pas la franchir. Moins de cases, pas de retour.',
    "Rooks need room to move. Keep them off the same file, or they get in each other's way.":
      'Les tours ont besoin d’espace. Ne les mets pas sur la même colonne, sinon elles se gênent.',
    'One rook holds the rank. The other checks. Same two jobs, every time.':
      'Une tour tient la rangée. L’autre fait échec. Les deux mêmes rôles, à chaque fois.',
    "Same idea, roles swapped. This rook checks now, that one holds the line. The king's running out of board.":
      'Même idée, rôles inversés. Cette tour fait échec maintenant, l’autre tient la ligne. Le roi n’a bientôt plus d’échiquier.',
    'You can checkmate with **two rooks** now. Every time.':
      'Tu sais maintenant mater avec **deux tours**. À tous les coups.',
    'Repeat lesson': 'Recommencer la leçon',
    'You mastered the two rooks today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le mat avec deux tours. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 18 - druga partija protiv Pawnyja
  'l1-d18-second-game': {
    'Game 2.0': 'Partie 2.0',
    'Second game complete.': 'Deuxième partie terminée.',
    'Pawny 2.0': 'Pawny 2.0',
    'Rated 150–350': 'Elo 150–350',
    'Time for Game 2': 'C’est l’heure de la partie 2',
    "You've covered a lot since your first game. Time to test it. Same Pawny, a little sharper this time. Rated **150 to 350**, and paying more attention. Let's see what stuck.":
      'Tu as appris beaucoup de choses depuis ta première partie. C’est l’heure de les tester. Le même Pawny, un peu plus affûté cette fois. Elo de **150 à 350**, et plus attentif. Voyons ce que tu as retenu.',
    Ready: 'On joue !',
    'Your Second Game': 'Ta deuxième partie',
    "Make your first move **whenever you're ready**.": 'Joue ton premier coup **quand tu veux**.',
    "Second **real game** down. Still no puzzles, still no hints. That's the part that counts.":
      'Deuxième **vraie partie** jouée. Toujours sans problèmes, toujours sans indices. C’est ça qui compte.',
    "I've been practicing since our last game. Don't get used to easy wins.":
      'Je me suis entraîné depuis notre dernière partie. Ne t’habitue pas aux victoires faciles.',
    "Still can't tell you why the knight moves like that. Works though.":
      'Je ne sais toujours pas pourquoi le cavalier bouge comme ça. Mais ça marche.',
    "This one's tighter than our first game. I think.": 'Celle-ci est plus serrée que la première. Je crois.',
    'I remember losing a piece right about here last time. Not today.':
      'Je me souviens avoir perdu une pièce à peu près ici la dernière fois. Pas aujourd’hui.',
    'Somebody taught me what a fork is. Watch out.':
      'Quelqu’un m’a appris ce qu’est une fourchette. Méfie-toi.',
    'I used to hang my queen every game. Down to every other game now.':
      'Avant, je laissais ma dame en prise à chaque partie. Maintenant, c’est une partie sur deux.',
    "You've gotten better since Game 1. Rude, honestly.":
      'Tu as progressé depuis la partie 1. Franchement, c’est pas sympa.',
    'This is the part where I usually panic. Not yet.':
      'C’est le moment où je panique d’habitude. Pas encore.',
    "I looked up 'good chess moves' before this game. Didn't help much.":
      'J’ai cherché « bons coups aux échecs » avant cette partie. Ça n’a pas beaucoup aidé.',
    "Two games in and I still don't trust my own rooks.":
      'Deux parties et je ne fais toujours pas confiance à mes propres tours.',
    "If I win this one, I'm retiring undefeated.": 'Si je gagne celle-ci, je prends ma retraite invaincu.',
    "You're playing like you've actually done the lessons.":
      'Tu joues comme si tu avais vraiment fait les leçons.',
    'I upgraded from clueless to slightly less clueless.':
      'Je suis passé de complètement perdu à un peu moins perdu.',
    "This board's seen one loss of mine already. Might see two.":
      'Cet échiquier a déjà vu une de mes défaites. Il en verra peut-être deux.',
    'Whatever happens, this one counts more than the first.':
      'Quoi qu’il arrive, celle-ci compte plus que la première.',
    'You mastered the second game today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as joué ta deuxième partie. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 19
  'l1-d19-pawn-promotion': {
    'Pawn Promotion': 'La promotion du pion',
    'A pawn that reaches the last rank **becomes a queen**. Racing to promote, or **stopping the other side** from doing it, decides plenty of endgames. Two racing drills, two defending.':
      'Un pion qui atteint la dernière rangée **devient une dame**. Courir pour promouvoir, ou **empêcher l’adversaire** de le faire, décide de beaucoup de finales. Deux exercices de course, deux de défense.',
    'White to move: win the race': 'Les Blancs jouent : gagne la course',
    'This looks like a real race. Who gets a queen first? **Move fast**.':
      'Ça ressemble à une vraie course. Qui fait dame en premier ? **Fonce**.',
    'You got there first. **Queen takes queen**, race won.':
      'Tu as fait dame avant lui. **Dame prend dame**, course gagnée.',
    "You have to be **fast** with your pawn. That's the only real way through.":
      'Ton pion doit avancer **vite**. C’est le seul vrai chemin.',
    'Black to move: win the race': 'Les Noirs jouent : gagne la course',
    'Your turn to race. **Push and promote** before White does.':
      'À toi de courir. **Avance et promeus** avant les Blancs.',
    'Queen takes queen. You **won the race**.': 'Dame prend dame. **La course est gagnée**.',
    'This is a pawn race. **Whoever queens first wins**.':
      'C’est une course de pions. **Celui qui fait dame en premier gagne**.',
    'Black to move: catch the pawn': 'Les Noirs jouent : rattrape le pion',
    "Stop. Don't just push blindly. Check if your king can **catch the pawn** first. Time to practice stopping a promotion.":
      'Stop. N’avance pas à l’aveugle. Vérifie d’abord si ton roi peut **rattraper le pion**. C’est l’heure de s’entraîner à empêcher une promotion.',
    "You caught it. **That's a draw**. Your own pawn can't queen either, for the same reason.":
      'Tu l’as rattrapé. **C’est nulle**. Ton propre pion ne peut pas non plus faire dame, pour la même raison.',
    "That doesn't keep you in the race. Try a square **closer to the pawn's path**.":
      'Avec ça, tu n’es plus dans la course. Essaie une case **plus proche du chemin du pion**.',
    'White to move: catch the pawn': 'Les Blancs jouent : rattrape le pion',
    'Same idea, your turn to defend. **Catch the pawn** before it queens.':
      'Même idée, à toi de défendre. **Rattrape le pion** avant qu’il fasse dame.',
    'Pawn caught. You **stopped the promotion**.': 'Pion rattrapé. **La promotion est stoppée**.',
    "That doesn't get you **closer to the pawn**. Think again.":
      'Ça ne te rapproche pas **du pion**. Réfléchis encore.',
    'You are Pawn Promotion Master!': 'La promotion n’a plus de secret pour toi !',
    'Repeat lesson': 'Recommencer la leçon',
    'You mastered the pawn promotion today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la promotion du pion. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 20
  'l1-d20-deliver-mate': {
    'Promote & Checkmate': 'Promotion et échec et mat',
    'Deliver Mate': 'Donne le mat',
    'Time to deliver mate': 'C’est l’heure de donner le mat',
    "You know how to promote a pawn. Now finish the game. Race to a **queen** first, then **checkmate** the lone king with it. Stuck? Hint's got you.":
      'Tu sais promouvoir un pion. Maintenant, termine la partie. Fais **dame** avant l’adversaire, puis **mate** le roi seul avec elle. Tu bloques ? L’Indice est là pour toi.',
    "Let's Start": 'C’est parti',
    "Take it. **Queen for queen**, and you're up a whole board.":
      'Prends-la. **Dame contre dame**, et tout l’échiquier est à toi.',
    'White to move: win the race': 'Les Blancs jouent : gagne la course',
    'Same idea as before. First queen wins the tempo. **Push**.':
      'Même idée qu’avant. La première dame gagne le temps. **Avance**.',
    "Now finish it. **Corner the king**. Hint's there if you want it.":
      'Maintenant, termine. **Coince le roi**. L’Indice est là si tu veux.',
    'The only way to win this race: **push the pawn**.':
      'La seule façon de gagner cette course : **avancer le pion**.',
    Start: 'Commencer',
    'Bring your **king closer** to the enemy king. Any route works, as long as each step gets nearer.':
      'Rapproche **ton roi** du roi adverse. N’importe quel chemin marche, tant que chaque pas te rapproche.',
    "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square.":
      'Attention, c’est **pat**. Le roi n’a aucun coup et n’est pas en échec. Laisse-lui une case.',
    "Super, that's checkmate too. Today we're learning the **kiss of death**, though: queen right next to the king, guarded by yours.":
      'Super, c’est aussi échec et mat. Mais aujourd’hui, on apprend le **baiser de la mort** : la dame juste à côté du roi, protégée par le tien.',
    "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square until the mate.":
      'Attention, c’est **pat**. Le roi n’a aucun coup et n’est pas en échec. Laisse-lui une case jusqu’au mat.',
    "No check, just a wall. Rank 4 is closed. The king **can't come down**.":
      'Pas d’échec, juste un mur. La 4e rangée est fermée. Le roi **ne peut pas descendre**.',
    "The queen sits a **knight's jump** from the king. He's boxed in, a5 to d8.":
      'La dame se place à un **saut de cavalier** du roi. Il est enfermé dans la boîte, de a5 à d8.',
    'Same trick, smaller box. Only **files a to c** left.':
      'Même astuce, boîte plus petite. Il ne reste que les **colonnes a à c**.',
    'Two files left. Keep **shadowing** him.': 'Plus que deux colonnes. Continue à **le suivre de près**.',
    "He steps, you follow at a **knight's jump**.": 'Il avance d’un pas, tu suis à un **saut de cavalier**.',
    "One file left. He's **on the edge**.": 'Plus qu’une colonne. Il est **au bord**.',
    "**REMEMBER THIS, IT MATTERS!** This is the picture you want for every queen mate. The king has just **2 squares**, a7 and a8. Always leave him at least one, or it's **stalemate**. Now it's your king's turn. **King up!**":
      '**RETIENS ÇA, C’EST IMPORTANT !** C’est l’image que tu veux pour chaque mat avec la dame. Le roi n’a plus que **2 cases**, a7 et a8. Laisse-lui toujours au moins une case, sinon c’est **pat**. Maintenant, c’est au tour de ton roi. **Monte le roi !**',
    'The queen holds the box alone. Keep walking toward **c7**.':
      'La dame tient la boîte toute seule. Continue à marcher vers **c7**.',
    'Closer.': 'Plus près.',
    'One more step.': 'Encore un pas.',
    'Now the queen goes **right next to the king**, guarded by yours.':
      'Maintenant, la dame va **juste à côté du roi**, protégée par le tien.',
    'Checkmate with Queen + King': 'Échec et mat avec dame + roi',
    'No checks. The queen **boxes the king in**, step by step. Then your king comes up.':
      'Pas d’échecs. La dame **enferme le roi dans la boîte**, pas à pas. Ensuite, ton roi monte.',
    "Not that one. Follow the plan: **box first, no checks**, then bring your king. Hint's there.":
      'Pas celui-là. Suis le plan : **d’abord la boîte, sans échecs**, puis amène ton roi. L’Indice est là.',
    'Checkmate. The **kiss of death**: queen next to the king, guarded by yours.':
      'Échec et mat. Le **baiser de la mort** : la dame à côté du roi, protégée par le tien.',
    'Congrats! You just delivered a checkmate!': 'Bravo ! Tu viens de faire échec et mat !',
    'Repeat lesson': 'Recommencer la leçon',
    'You mastered the checkmate today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé l’échec et mat. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 21
  'l1-d21-opposition': {
    'King Opposition': 'L’opposition des rois',
    Opposition: 'Opposition',
    "Two kings, **one empty square** between them. Whoever has to move first **gives ground**. That's what decides who promotes a pawn, or who's shut out for good.":
      'Deux rois, **une case vide** entre eux. Celui qui doit jouer en premier **cède du terrain**. C’est ce qui décide qui promeut un pion, ou qui reste dehors pour de bon.',
    'This is **opposition**. Kings facing off, one empty square between them, **same file or rank**. Whoever has to move gives ground. That lost ground is what lets a pawn slip through, or keeps one shut out for good.':
      'C’est l’**opposition**. Les rois face à face, une case vide entre eux, **sur la même colonne ou rangée**. Celui qui doit jouer cède du terrain. C’est ce terrain perdu qui laisse passer un pion, ou qui le bloque pour de bon.',
    'Opposition: **one square** between, same file or rank.':
      'Opposition : **une case** entre eux, même colonne ou même rangée.',
    'Got it!': 'Compris !',
    'Take the Opposition': 'Prends l’opposition',
    'Play the move that takes the **opposition**.': 'Joue le coup qui prend l’**opposition**.',
    "That's it. Same file, **one square gap**, black has to move next.":
      'C’est ça. Même colonne, **une case d’écart**, et c’est aux Noirs de jouer.',
    'Not lined up yet. Same file or rank, **one square** between the kings.':
      'Pas encore alignés. Même colonne ou même rangée, **une case** entre les rois.',
    'Diagonal Opposition': 'Opposition diagonale',
    "Opposition doesn't need to be in a straight line. **Same diagonal**, one square between them, works exactly the same way.":
      'L’opposition n’a pas besoin d’être en ligne droite. **Sur la même diagonale**, avec une case entre eux, ça marche exactement pareil.',
    'Opposition works on the **diagonal** too.': 'L’opposition marche aussi en **diagonale**.',
    'Find the Diagonal': 'Trouve la diagonale',
    'Now find the **diagonal opposition**.': 'Maintenant, trouve l’**opposition diagonale**.',
    "Same idea, different angle. The gap's **on the diagonal** now. Black still has to give way.":
      'Même idée, autre angle. L’écart est maintenant **sur la diagonale**. Les Noirs doivent quand même céder.',
    'Not on the diagonal yet. Same distance from the corner square, **one gap** between the kings.':
      'Pas encore sur la diagonale. Même distance de la case du coin, **une case** entre les rois.',
    "Good, that's the other kind of opposition. We need **the parallel one** here to keep the king out.":
      'Bien, c’est l’autre type d’opposition. Ici, il nous faut l’**opposition directe** pour garder le roi dehors.',
    "That still keeps the win, just not the opposition trick we're drilling. Try the move that **takes the opposition**.":
      'Ça garde la victoire, mais ce n’est pas l’astuce de l’opposition qu’on travaille. Essaie le coup qui **prend l’opposition**.',
    'Opposition Earns the Win': 'L’opposition fait gagner',
    "Here's why opposition actually matters! You've got the technique. Now use it: an extra pawn, and **opposition gets it home**.":
      'Voilà pourquoi l’opposition compte vraiment ! Tu as la technique. Maintenant, utilise-la : un pion de plus, et **l’opposition l’emmène jusqu’au bout**.',
    "The king can't get back in front of the pawn now. **Attack c8** next. That's the square your pawn needs to promote. **Play Kd7**.":
      'Le roi ne peut plus revenir devant le pion. Ensuite, **attaque c8**. C’est la case dont ton pion a besoin pour être promu. **Joue Kd7**.',
    "Now there's a **clear path to promotion**. That's why opposition matters.":
      'Maintenant, il y a un **chemin libre vers la promotion**. Voilà pourquoi l’opposition compte.',
    'That lets the king back in front of the pawn. Look for the move that **takes the opposition** instead.':
      'Ça laisse le roi revenir devant le pion. Cherche plutôt le coup qui **prend l’opposition**.',
    "Good, that's the other kind of opposition. We need **the parallel one** here.":
      'Bien, c’est l’autre type d’opposition. Ici, il nous faut l’**opposition directe**.',
    'Opposition Works Both Ways': 'L’opposition marche dans les deux sens',
    'Same idea, other side. Find the move that boots the white king **off d1**.':
      'Même idée, de l’autre côté. Trouve le coup qui chasse le roi blanc **de d1**.',
    "Opposition doesn't care about color. Whoever takes it wins the tempo. **Attack d1** next. That's the square your pawn needs to promote. **Play Kc2**.":
      'L’opposition se moque de la couleur. Celui qui la prend gagne le temps. Ensuite, **attaque d1**. C’est la case dont ton pion a besoin pour être promu. **Joue Kc2**.',
    'That lets the white king slip back. Look for the move that **takes the opposition** instead.':
      'Ça laisse le roi blanc se faufiler. Cherche plutôt le coup qui **prend l’opposition**.',
    'Repeat lesson': 'Recommencer la leçon',
    'You mastered the opposition today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé l’opposition. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 22
  'l1-d22-material': {
    Material: 'Le matériel',
    "What's a position evaluation?": 'Qu’est-ce que l’évaluation d’une position ?',
    "Every position has a score. Part of that score is **material**: who's holding more piece value. Today you learn to count it. Get it right and **you'll know what to play for** before you make a move.":
      'Chaque position a un score. Une partie de ce score, c’est le **matériel** : qui a le plus de valeur en pièces. Aujourd’hui, tu apprends à le compter. Si tu y arrives, **tu sauras quoi viser** avant même de jouer un coup.',
    'Who has the material advantage?': 'Qui a l’avantage matériel ?',
    'Just pawns here. Count them.': 'Ici, il n’y a que des pions. Compte-les.',
    White: 'Blancs',
    Black: 'Noirs',
    "Count again. I'm not convinced Black's ahead there. **Pawn 1, knight 3, bishop 3, rook 5, queen 9.**":
      'Recompte. Je ne suis pas sûr que les Noirs mènent ici. **Pion 1, cavalier 3, fou 3, tour 5, dame 9.**',
    "Pawn: 1. Knight: 3. Bishop: 3. Rook: 5. Queen: 9. King: can't be traded. Now do the math. Simple math for you.":
      'Pion : 1. Cavalier : 3. Fou : 3. Tour : 5. Dame : 9. Roi : ne s’échange pas. Maintenant, fais le calcul. Des maths simples pour toi.',
    "That's the first read in every position, before a single move gets played. More material, you press it. Less material, you find another plan. This is where strategy starts.":
      'C’est la première chose à regarder dans chaque position, avant de jouer le moindre coup. Plus de matériel, tu pousses ton avantage. Moins de matériel, tu cherches un autre plan. C’est là que commence la stratégie.',
    'Quick refresher': 'Petit rappel',
    "Here's what each piece is **worth**:": 'Voici ce que **vaut** chaque pièce :',
    '♙ Pawn: 1': '♙ Pion : 1',
    '♘ Knight: 3': '♘ Cavalier : 3',
    '♗ Bishop: 3': '♗ Fou : 3',
    '♖ Rook: 5': '♖ Tour : 5',
    '♕ Queen: 9': '♕ Dame : 9',
    "♔ King: ∞ (can't be traded)": '♔ Roi : ∞ (ne s’échange pas)',
    "Let's Start": 'C’est parti',
    'One knight makes the difference. Spot it?': 'Un cavalier fait la différence. Tu le vois ?',
    "Count again. I'm not convinced White's ahead there. **Pawn 1, knight 3, bishop 3, rook 5, queen 9.**":
      'Recompte. Je ne suis pas sûr que les Blancs mènent ici. **Pion 1, cavalier 3, fou 3, tour 5, dame 9.**',
    'One rook says it all.': 'Une tour dit tout.',
    'One bishop tips the scale.': 'Un fou fait pencher la balance.',
    "Count the **rooks** first, this one's not close.":
      'Compte d’abord les **tours**, celle-ci n’est pas serrée.',
    "Don't just scan the center, check **every square**.":
      'Ne regarde pas seulement le centre, vérifie **chaque case**.',
    'A queen against two rooks. **Numbers over feelings**.':
      'Une dame contre deux tours. **Les chiffres avant les impressions**.',
    'Just **one extra pawn** can be the whole story.': 'Un seul **pion de plus** peut tout changer.',
    'Two bishops against one rook. **Add it up**.': 'Deux fous contre une tour. **Additionne**.',
    'You count material now.': 'Tu sais maintenant compter le matériel.',
    'Repeat lesson': 'Recommencer la leçon',
    'You mastered the material today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as appris à compter le matériel. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 23
  'l1-d23-bridge': {
    'Learn & Quiz Time': 'Apprendre et quiz',
    'Chess Essentials': 'Les bases des échecs',
    'Rule number 1: "Up material? Start trading."':
      'Règle numéro 1 : « Du matériel en plus ? Échange. »',
    "Fewer pieces on the board favors the side that's already ahead. Trade knights, bishops, rooks, queens. **Keep your pawns**, they're your endgame plan.":
      'Moins il y a de pièces sur l’échiquier, plus ça avantage le camp qui mène déjà. Échange cavaliers, fous, tours, dames. **Garde tes pions**, ce sont eux ton plan pour la finale.',
    'Start quiz': 'Commencer le quiz',
    'Question 1 of 10': 'Question 1 sur 10',
    "You're **ahead in material**. What's usually the smart plan?":
      'Tu as **plus de matériel**. Quel est en général le plan malin ?',
    'Trade pieces, keep your pawns': 'Échanger les pièces, garder les pions',
    'Trade pawns, keep your pieces': 'Échanger les pions, garder les pièces',
    'Avoid every trade': 'Éviter tous les échanges',
    "That's it.": 'C’est ça.',
    'Right.': 'Exact.',
    "That's the one.": 'C’est la bonne.',
    "Here's **how you did**.": 'Voici **ton résultat**.',
    'Question 2 of 10': 'Question 2 sur 10',
    'When does the king become a **fighting piece**?':
      'Quand le roi devient-il une **pièce de combat** ?',
    'The opening': 'Dans l’ouverture',
    'The middlegame': 'Dans le milieu de partie',
    'The endgame': 'Dans la finale',
    'Quick refresher': 'Petit rappel',
    "Here's what each piece is **worth**:": 'Voici ce que **vaut** chaque pièce :',
    '♙ Pawn: 1': '♙ Pion : 1',
    '♘ Knight: 3': '♘ Cavalier : 3',
    '♗ Bishop: 3': '♗ Fou : 3',
    '♖ Rook: 5': '♖ Tour : 5',
    '♕ Queen: 9': '♕ Dame : 9',
    "♔ King: ∞ (can't be traded)": '♔ Roi : ∞ (ne s’échange pas)',
    'Question 3 of 10': 'Question 3 sur 10',
    'Which piece is **worth the most**?': 'Quelle pièce **vaut le plus** ?',
    Rook: 'Tour',
    Queen: 'Dame',
    Bishop: 'Fou',
    'Question 4 of 10': 'Question 4 sur 10',
    'Where did chess **originally come from**?': 'D’où viennent **à l’origine** les échecs ?',
    India: 'Inde',
    Italy: 'Italie',
    China: 'Chine',
    'Question 5 of 10': 'Question 5 sur 10',
    'What do we call the rows that go **from 1 to 8** on the board?':
      'Comment appelle-t-on les lignes numérotées **de 1 à 8** sur l’échiquier ?',
    Files: 'Colonnes',
    Ranks: 'Rangées',
    Diagonals: 'Diagonales',
    'Question 6 of 10': 'Question 6 sur 10',
    'Which phase comes **right after the opening**?': 'Quelle phase vient **juste après l’ouverture** ?',
    Endgame: 'Finale',
    Middlegame: 'Milieu de partie',
    Checkmate: 'Échec et mat',
    'Question 7 of 10': 'Question 7 sur 10',
    "What's it called when your pawn **reaches the last rank** and becomes a queen?":
      'Comment s’appelle le moment où ton pion **atteint la dernière rangée** et devient une dame ?',
    'En passant': 'Prise en passant',
    Castling: 'Roque',
    Promotion: 'Promotion',
    'Castling: yes or no': 'Roque : oui ou non',
    "You can castle if **neither the king nor that rook has moved**, nothing sits between them, and the king isn't in check, doesn't pass through check, and doesn't land in check. Break any of those, it's off the table.":
      'Tu peux roquer si **ni le roi ni cette tour n’ont bougé**, s’il n’y a rien entre eux, et si le roi n’est pas en échec, ne traverse pas une case attaquée et n’arrive pas en échec. Une seule de ces conditions manque, et le roque est exclu.',
    'Question 8 of 10': 'Question 8 sur 10',
    "You **can't castle** if...": 'Tu **ne peux pas roquer** si...',
    'Your king has already moved': 'Ton roi a déjà bougé',
    'Your bishop already moved.': 'Ton fou a déjà bougé.',
    'You have more pawns than your opponent': 'Tu as plus de pions que ton adversaire',
    'Question 9 of 10': 'Question 9 sur 10',
    'How many **squares** are on a chessboard?': 'Combien de **cases** y a-t-il sur un échiquier ?',
    'Question 10 of 10': 'Question 10 sur 10',
    'How many **pawns** does each player start with?': 'Avec combien de **pions** chaque joueur commence-t-il ?',
    'Absolute genius': 'Génie absolu',
    'Absolute genius! Total chess mastery, **not a single wrong answer**!':
      'Génie absolu ! Maîtrise totale des échecs, **pas une seule mauvaise réponse** !',
    'So close': 'Si près du but',
    'So close! Just **one wrong answer** kept you from ultimate chess glory.':
      'Si près du but ! Une **seule mauvaise réponse** te sépare de la gloire suprême.',
    'Sharp mind': 'Esprit vif',
    "Sharp mind! That's a **serious display** of chess knowledge.":
      'Esprit vif ! C’est une **sacrée démonstration** de connaissances aux échecs.',
    'Solid score': 'Score solide',
    'Solid score! You clearly **know your chess stuff**, almost impressed!':
      'Score solide ! Tu **t’y connais** clairement aux échecs, j’en suis presque impressionné !',
    'Not bad': 'Pas mal',
    'Not bad! Your chess brain is definitely **starting to kick in**.':
      'Pas mal ! Ton cerveau d’échecs **commence vraiment à tourner**.',
    'Halfway there': 'À mi-chemin',
    'Halfway there! Average score, yet we both know you can **push higher**.':
      'À mi-chemin ! Un score moyen, mais on sait tous les deux que tu peux **viser plus haut**.',
    Ouch: 'Aïe',
    'Not a total disaster, yet your chess IQ is taking a hit. **Try again!**':
      'Pas une catastrophe totale, mais ton QI aux échecs en prend un coup. **Réessaie !**',
    'Keep practicing': 'Continue à t’entraîner',
    'Chess trivia is tough, yet you can definitely **do better** than this!':
      'Les questions sur les échecs, c’est difficile, mais tu peux sûrement **faire mieux** que ça !',
    'Needs work': 'À retravailler',
    "Well, at least it's not a 1/10... barely! **Hit retry** and test your brain again.":
      'Bon, au moins ce n’est pas 1/10... de justesse ! **Recommence** et remets ton cerveau à l’épreuve.',
    'Back to the books': 'Retour aux livres',
    'Ouch! Did you guess every answer with your eyes closed? Time to **open the books**!':
      'Aïe ! Tu as répondu à tout les yeux fermés ? C’est l’heure d’**ouvrir les livres** !',
    'Repeat Quiz': 'Recommencer le quiz',
    'You mastered the chess essentials today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as revu les bases des échecs. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 24 - treca partija protiv Pawnyja
  'l1-d24-third-game': {
    'Game 3.0': 'Partie 3.0',
    'Third game complete.': 'Troisième partie terminée.',
    'Pawny 3.0': 'Pawny 3.0',
    'Rated 200–400': 'Elo 200–400',
    'Time for Game 3': 'C’est l’heure de la partie 3',
    "Two games down against Pawny. This is the third, and **the sharpest yet**. Rated **200 to 400**. Let's see how close this one really is.":
      'Deux parties jouées contre Pawny. Voici la troisième, et **la plus relevée jusqu’ici**. Elo de **200 à 400**. Voyons à quel point celle-ci sera serrée.',
    Ready: 'On joue !',
    'Game 3': 'Partie 3',
    "Make your first move **whenever you're ready**.": 'Joue ton premier coup **quand tu veux**.',
    "Third real game down. Still no puzzles, still no hints. **Three in a row** now, that's the part that counts.":
      'Troisième vraie partie jouée. Toujours sans problèmes, toujours sans indices. **Trois d’affilée** maintenant, c’est ça qui compte.',
    "Third game. I'm basically a veteran now.": 'Troisième partie. Je suis presque un vétéran maintenant.',
    'I actually knew that opening had a name this time.':
      'Cette fois, je savais que cette ouverture avait un nom.',
    "Two games taught me a few things. Let's see if I actually learned them.":
      'Deux parties m’ont appris quelques trucs. Voyons si je les ai vraiment retenus.',
    "I still count on my fingers sometimes. Don't judge.":
      'Je compte encore sur mes doigts parfois. Ne me juge pas.',
    'This one I actually prepared for. Barely.': 'Celle-ci, je l’ai préparée. À peine.',
    "Whatever the score is between us, today's the one that matters.":
      'Quel que soit le score entre nous, c’est celle d’aujourd’hui qui compte.',
    'Someone told me castling early is good. I did it. Feels weird.':
      'On m’a dit que roquer tôt, c’était bien. Je l’ai fait. Ça fait bizarre.',
    "I've stopped hanging my queen in move ten. Progress.":
      'J’ai arrêté de laisser ma dame en prise au dixième coup. Un progrès.',
    "I've watched two of my own games back. Learned more than I expected.":
      'J’ai revu deux de mes parties. J’ai appris plus que prévu.',
    "This board doesn't scare me anymore. The position still does.":
      'Cet échiquier ne me fait plus peur. La position, si.',
    "I know what a fork is now. Doesn't mean I can dodge one.":
      'Je sais ce qu’est une fourchette maintenant. Ça ne veut pas dire que je sais l’éviter.',
    'Third game, same nerves, slightly better math.':
      'Troisième partie, même stress, calcul un peu meilleur.',
    "If this one goes sideways, I'm blaming the opening.":
      'Si celle-ci tourne mal, c’est la faute de l’ouverture.',
    "I've read about the endgame. Reading and playing are different things.":
      'J’ai lu des choses sur les finales. Lire et jouer, ce n’est pas pareil.',
    "Two games made me stubborn, not smart. Let's go.":
      'Deux parties m’ont rendu têtu, pas malin. Allons-y.',
    'You mastered the third game today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as joué ta troisième partie. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 25
  'l1-d25-mate-in-one': {
    'Checkmate in One with the Queen': 'Mat en un coup avec la dame',
    '5 for 5.': '5 sur 5.',
    'Mate in One': 'Mat en un coup',
    'Mate in one': 'Mat en un coup',
    "Five positions, **one move each**. Your job: **find checkmate**. Tap the piece, then tap the square it mates from. Stuck? The hint's always there.":
      'Cinq positions, **un coup chacune**. Ta mission : **trouver l’échec et mat**. Touche la pièce, puis la case d’où elle mate. Tu bloques ? L’Indice est toujours là.',
    'Deliver Mate!': 'Donne le mat !',
    'Queen mates on the back rank': 'La dame mate sur la dernière rangée',
    'Find the move that ends it. **His own pawns** are in the way.':
      'Trouve le coup qui termine tout. **Ses propres pions** le gênent.',
    "King's **out of moves**. Mate.": 'Le roi n’a **plus aucun coup**. Mat.',
    "Not yet. Look at what's **blocking his own escape**.":
      'Pas encore. Regarde ce qui **bloque sa propre fuite**.',
    'His pawns never left home. Now they\'re the trap. Check the **back rank**.':
      'Ses pions n’ont jamais quitté la maison. Maintenant, ce sont eux le piège. Regarde la **dernière rangée**.',
    'Queen mates with knight support': 'La dame mate avec l’appui du cavalier',
    "One move. Your knight's **already helping**.": 'Un coup. Ton cavalier **aide déjà**.',
    "Not one square left. **That's mate.**": 'Plus une seule case. **C’est mat.**',
    'Not that square. The **knight** already covers one side.':
      'Pas cette case. Le **cavalier** contrôle déjà un côté.',
    'The knight already covers his escape. Find the **queen move** that finishes it.':
      'Le cavalier contrôle déjà sa fuite. Trouve le **coup de dame** qui termine.',
    'Queen and bishop mate': 'Mat dame et fou',
    "One move finishes this. Your bishop's **lined up**.": 'Un coup suffit. Ton fou est **déjà aligné**.',
    'Queen and bishop **close the door**. Mate.': 'La dame et le fou **ferment la porte**. Mat.',
    'Not quite. Your **bishop** already does half the work.':
      'Pas tout à fait. Ton **fou** fait déjà la moitié du travail.',
    "Your bishop's already lined up. Bring the **queen in behind it**.":
      'Ton fou est déjà aligné. Amène la **dame juste derrière lui**.',
    'Queen and rook mate': 'Mat dame et tour',
    'One move. Your rook already **cuts off an escape**.':
      'Un coup. Ta tour **coupe déjà une fuite**.',
    'Rook cuts, **queen finishes**. Mate.': 'La tour coupe, **la dame termine**. Mat.',
    'Not that one. The **rook** already holds one side.': 'Pas celui-là. La **tour** tient déjà un côté.',
    'The rook already cut off one side. **Queen takes the other.**':
      'La tour a déjà coupé un côté. **La dame s’occupe de l’autre.**',
    'Queen and pawn mate': 'Mat dame et pion',
    "One move. That pawn's doing **more than you think**.":
      'Un coup. Ce pion fait **plus que tu ne le crois**.',
    'Five mates, five patterns, **one queen**. You found the move each time.':
      'Cinq mats, cinq motifs, **une seule dame**. Tu as trouvé le coup à chaque fois.',
    'Not yet. One **pawn** already does half the job.':
      'Pas encore. Un **pion** fait déjà la moitié du travail.',
    'One pawn, one queen, **nowhere for the king** to go.':
      'Un pion, une dame, et **aucune issue pour le roi**.',
    'You mastered the mate in one today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le mat en un coup. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 26
  'l1-d26-perpetual-check': {
    'Perpetual Check': 'L’échec perpétuel',
    "That's perpetual check.": 'C’est un échec perpétuel.',
    'Perpetual check': 'Échec perpétuel',
    'Check the king again and again. If it can never get away, **neither side can make progress**. That forces a draw. This is a **perpetual check**.':
      'Fais échec au roi encore et encore. S’il ne peut jamais s’échapper, **aucun camp ne peut progresser**. Ça force la nulle. C’est un **échec perpétuel**.',
    "Let's go": 'C’est parti',
    'The queen alone chases a king with nowhere to hide':
      'La dame seule poursuit un roi qui n’a nulle part où se cacher',
    "The queen alone chases this king, and **any check works**. Give check, over and over - that's the whole idea.":
      'La dame seule poursuit ce roi, et **n’importe quel échec convient**. Fais échec, encore et encore : c’est toute l’idée.',
    "Why perpetual check? When you're **down on material**, a draw is a good result. Now see it in real positions.":
      'Pourquoi l’échec perpétuel ? Quand tu as **moins de matériel**, une nulle est un bon résultat. Maintenant, vois-le dans des positions réelles.',
    "The point: **check the king again and again**. Press Hint if you're stuck.":
      'L’idée : **faire échec au roi encore et encore**. Appuie sur Indice si tu bloques.',
    "That's a check, just not the safe one. Find the check that keeps the king running forever.":
      'C’est un échec, mais pas le bon. Trouve l’échec qui fait courir le roi pour toujours.',
    'Any legal check works here. **Keep the king running.**':
      'Ici, n’importe quel échec légal convient. **Fais courir le roi.**',
    "Let's go!": 'C’est parti !',
    'Down material, saving half a point with a perpetual':
      'Moins de matériel, sauver un demi-point grâce à un échec perpétuel',
    "Black is up in material. You're not winning this one. **The draw is sitting right here**. Don't let the king breathe.":
      'Les Noirs ont plus de matériel. Celle-ci, tu ne la gagneras pas. **La nulle est juste là**. Ne laisse pas respirer le roi.',
    "Same two squares, over and over. Black can't stop it. **Draw by repetition.**":
      'Les deux mêmes cases, encore et encore. Les Noirs ne peuvent pas l’arrêter. **Nulle par répétition.**',
    "That's not check. Down this much material, **check is all you've got**. Try again, or use Hint.":
      'Ce n’est pas un échec. Avec autant de matériel en moins, **l’échec est ta seule arme**. Réessaie ou utilise l’Indice.',
    "That's a check, just not the one that holds the draw. Stick to the safe square.":
      'C’est un échec, mais pas celui qui assure la nulle. Reste sur la case sûre.',
    'One of **two squares** keeps this going. Hint shows you which.':
      'Une de ces **deux cases** permet de continuer. L’Indice te montre laquelle.',
    'A perpetual check along the 6th rank': 'Un échec perpétuel sur la 6e rangée',
    'Find the perpetual check along **the 6th rank**. Black is stronger on material here, and a draw would suit you. Just dance along the 6th rank.':
      'Trouve l’échec perpétuel sur la **6e rangée**. Ici, les Noirs ont plus de matériel, et une nulle t’arrangerait. Danse simplement le long de la 6e rangée.',
    'Check, check, check. The king **never gets a say**. Three examples, one pattern.':
      'Échec, échec, échec. Le roi **n’a jamais son mot à dire**. Trois exemples, un seul motif.',
    'Not check. Black is ahead on material. Stay on the **6th rank** and keep checking.':
      'Pas d’échec. Les Noirs ont plus de matériel. Reste sur la **6e rangée** et continue à faire échec.',
    "That's a check, just not the one that keeps the dance going. Find the safe square on the 6th rank.":
      'C’est un échec, mais pas celui qui continue la danse. Trouve la case sûre sur la 6e rangée.',
    'Stay on the **6th rank**. Hint shows you the exact square.':
      'Reste sur la **6e rangée**. L’Indice te montre la case exacte.',
    'You mastered the perpetual check today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé l’échec perpétuel. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 27
  'l1-d27-chess-notation': {
    'Chess Notation': 'La notation aux échecs',
    'You can read the board now.': 'Tu sais maintenant lire l’échiquier.',
    'Chess notation': 'La notation aux échecs',
    'The board is built from files, A to H, and ranks, 1 to 8. Put them together and every square gets its own name: **a first name** (the letter) and **a last name** (the number).':
      'L’échiquier est fait de colonnes, de A à H, et de rangées, de 1 à 8. Mets-les ensemble et chaque case a son propre nom : **un prénom** (la lettre) et **un nom de famille** (le chiffre).',
    "Let's learn!": 'Apprenons !',
    "Notation isn't just for writing moves down. It's how you **see the whole board in your head**, and count moves ahead before you touch a piece.":
      'La notation ne sert pas qu’à noter les coups. C’est comme ça que tu **vois tout l’échiquier dans ta tête** et que tu calcules des coups à l’avance avant de toucher une pièce.',
    "Let's get started.": 'Commençons.',
    "Let's go!": 'C’est parti !',
    'Name the square': 'Nomme la case',
    "What's this square **called**?": 'Comment s’**appelle** cette case ?',
    "Right. That's e4.": 'Exact. C’est e4.',
    'Read it in **two steps**: find the letter below the square, then the number beside it. That\'s your square.':
      'Lis-la en **deux étapes** : trouve la lettre sous la case, puis le chiffre à côté. Voilà ta case.',
    'Square named.': 'Case nommée.',
    "Right. That's a1.": 'Exact. C’est a1.',
    "Right. That's h8.": 'Exact. C’est h8.',
    "Right. That's c6.": 'Exact. C’est c6.',
    "Right. That's f2.": 'Exact. C’est f2.',
    'Find the square': 'Trouve la case',
    "Now I'll give you the square. Find it on the board and mark it for me, right-click it on desktop, or tap it if you're on mobile. Find **d5**.":
      'Maintenant, c’est moi qui te donne la case. Trouve-la sur l’échiquier et marque-la : clic droit sur ordinateur, ou touche-la sur mobile. Trouve **d5**.',
    "Let's read this one together. Follow the rank across, and the file up. Where they cross, that's your square.":
      'Lisons celle-ci ensemble. Suis la rangée à l’horizontale et la colonne vers le haut. Là où elles se croisent, c’est ta case.',
    "Here's **the square**. Take a look, then we move on.":
      'Voici **la case**. Regarde bien, puis on continue.',
    "That's it. **Next square.**": 'C’est ça. **Case suivante.**',
    'Find **b3**.': 'Trouve **b3**.',
    'Find **g7**.': 'Trouve **g7**.',
    'Find **a4**.': 'Trouve **a4**.',
    'Find **h1**.': 'Trouve **h1**.',
    'Now you learn how to **write moves**.': 'Maintenant, tu apprends à **noter les coups**.',
    'Yeah!': 'Ouais !',
    'Writing moves': 'Noter les coups',
    'In notation: King is **K**, Queen **Q**, Rook **R**, Bishop **B**, Knight **N**. Pawns get **no letter**, just the square they land on. Clear?':
      'En notation (avec les initiales anglaises) : le roi, c’est **K**, la dame **Q**, la tour **R**, le fou **B**, le cavalier **N**. Les pions n’ont **pas de lettre**, juste la case où ils arrivent. C’est clair ?',
    'Clear.': 'Clair.',
    'Got it!': 'Compris !',
    "Now that's clear, let's learn the order: first write the piece letter, then the file letter, then the rank number. An example is **Qd2**. Ready?":
      'Maintenant que c’est clair, apprenons l’ordre : d’abord la lettre de la pièce, puis la lettre de la colonne, puis le chiffre de la rangée. Par exemple **Qd2**. On y va ?',
    'Ready.': 'On y va.',
    'Yeap!': 'Oui !',
    'Write the move': 'Note le coup',
    'The knight just landed on f3. How would you write this move?':
      'Le cavalier vient d’arriver en f3. Comment noterais-tu ce coup ?',
    'Right.': 'Exact.',
    'Read it again: **letter below, number beside**. Where they cross is your square. Only one option matches.':
      'Relis : **la lettre en dessous, le chiffre à côté**. Là où ils se croisent, c’est ta case. Une seule option correspond.',
    'Move written.': 'Coup noté.',
    'The queen just landed on h3. How would you write this move?':
      'La dame vient d’arriver en h3. Comment noterais-tu ce coup ?',
    'The bishop just landed on g2. How would you write this move?':
      'Le fou vient d’arriver en g2. Comment noterais-tu ce coup ?',
    'With pawns, remember: you never write a letter first, just the square it lands on. How would you write this move?':
      'Avec les pions, souviens-toi : on n’écrit jamais de lettre devant, juste la case où il arrive. Comment noterais-tu ce coup ?',
    Pa4: 'Pa4',
    'Pawns **never get a letter** in notation, just their square.':
      'Les pions **n’ont jamais de lettre** en notation, juste leur case.',
    'The rook just landed on d1. How would you write this move?':
      'La tour vient d’arriver en d1. Comment noterais-tu ce coup ?',
    'The king just landed on g1. How would you write this move?':
      'Le roi vient d’arriver en g1. Comment noterais-tu ce coup ?',
    "Every square has a name. Every move has a notation. That's **the whole language**.":
      'Chaque case a un nom. Chaque coup a une notation. C’est **toute la langue**.',
    'You mastered the chess notation today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la notation aux échecs. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 28
  'l1-d28-first-opening-london': {
    'My First Opening with White - London': 'Ma première ouverture avec les Blancs : Londres',
    'You played your first opening! 🎉': 'Tu as joué ta première ouverture ! 🎉',
    'Your First Opening': 'Ta première ouverture',
    "Now you're a real Player. It's time to learn the first moves of **an opening**. Let's start with a simple one and learn step by step!":
      'Maintenant, tu joues pour de vrai. C’est l’heure d’apprendre les premiers coups d’**une ouverture**. Commençons par une ouverture simple et apprenons pas à pas !',
    Start: 'Commencer',
    'Your First Opening: The London System': 'Ta première ouverture : le Système de Londres',
    "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of Black.":
      'Jouons-la ensemble, **un coup à la fois**. Suis la flèche, je m’occupe des Noirs.',
    "Not quite. Follow **the London System's** plan.":
      'Pas tout à fait. Suis le plan du **Système de Londres**.',
    "That's an **illegal move**. Follow the London System line. Stuck? Tap **Hint**.":
      'C’est un **coup illégal**. Suis la ligne du Système de Londres. Tu bloques ? Appuie sur **Indice**.',
    '**The London System** starts in the center. Both sides grab a central pawn right away.':
      '**Le Système de Londres** commence au centre. Les deux camps y placent un pion tout de suite.',
    'Knights **develop** first, nothing fancy yet.':
      'Les cavaliers **se développent** d’abord, rien de spécial pour l’instant.',
    'The bishop leaves home for **f4** before the e-pawn can box it in. That\'s the whole point of the London. Black opens a path for the other bishop.':
      'Le fou sort vers **f4** avant que le pion e ne l’enferme. C’est toute l’idée du Londres. Les Noirs ouvrent un chemin pour l’autre fou.',
    'White **supports the center**. Black develops, eyeing the bishop on f4.':
      'Les Blancs **soutiennent le centre**. Les Noirs se développent en visant le fou f4.',
    'Rather than trade it off, the bishop steps back to **g3**. Black castles into safety.':
      'Plutôt que de l’échanger, le fou recule en **g3**. Les Noirs roquent et se mettent à l’abri.',
    'The last knight joins in. Black strikes back at the center with **c5**.':
      'Le dernier cavalier entre en jeu. Les Noirs contre-attaquent au centre avec **c5**.',
    'White **reinforces d4**. Black finishes developing.':
      'Les Blancs **renforcent d4**. Les Noirs terminent leur développement.',
    'The other bishop joins the game. Black **trades off** the one on g3.':
      'L’autre fou entre en jeu. Les Noirs **échangent** celui de g3.',
    "You just played a complete London System, from the first pawn move to a safe, developed position. **Castled king, solid center, every piece in play.** That's a real opening.":
      'Tu viens de jouer un Système de Londres complet, du premier coup de pion à une position sûre et développée. **Roi roqué, centre solide, toutes les pièces en jeu.** Ça, c’est une vraie ouverture.',
    "Now let's see if it stuck. Same opening, this time **from memory**.":
      'Voyons maintenant si tu as retenu. Même ouverture, cette fois **de mémoire**.',
    'Test Yourself: The London System': 'Teste-toi : le Système de Londres',
    "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of Black.":
      'Voyons si tu as retenu. Rejoue la même ouverture, cette fois **de mémoire**. Je m’occupe des Noirs.',
    'Think back to the **pattern** you just played.': 'Repense au **schéma** que tu viens de jouer.',
    'You know **the London System** now. That line is yours.':
      'Tu connais maintenant **le Système de Londres**. Cette ligne est à toi.',
    'Test Opening': 'Tester l’ouverture',
    'You mastered the the London System today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le Système de Londres. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 29
  'l1-d29-first-opening-caro-kann': {
    'My First Opening with Black - Caro-Kann': 'Ma première ouverture avec les Noirs : Caro-Kann',
    'You played your first opening as Black! 🎉': 'Tu as joué ta première ouverture avec les Noirs ! 🎉',
    'Your First Opening (Black)': 'Ta première ouverture (Noirs)',
    'Your First Opening with Black': 'Ta première ouverture avec les Noirs',
    "You've learned your first moves with White, but now let's do **Black**. Easy and simple, as always!":
      'Tu as appris tes premiers coups avec les Blancs, passons maintenant aux **Noirs**. Facile et simple, comme toujours !',
    Start: 'Commencer',
    'Your First Opening: The Caro-Kann Defense': 'Ta première ouverture : la défense Caro-Kann',
    "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of White.":
      'Jouons-la ensemble, **un coup à la fois**. Suis la flèche, je m’occupe des Blancs.',
    "Not quite. Follow **the Caro-Kann's** plan.": 'Pas tout à fait. Suis le plan de la **Caro-Kann**.',
    "That's an **illegal move**. Follow the Caro-Kann line. Stuck? Tap **Hint**.":
      'C’est un **coup illégal**. Suis la ligne de la Caro-Kann. Tu bloques ? Appuie sur **Indice**.',
    '**The Caro-Kann** starts with c6, preparing ...d5 without blocking the light-squared bishop, the usual problem in the French. White claims more center with d4.':
      '**La Caro-Kann** commence par c6, qui prépare ...d5 sans enfermer le fou de cases blanches, le problème habituel de la Française. Les Blancs prennent plus de centre avec d4.',
    'Black strikes the center with **d5**. White develops a knight, adding pressure on that pawn.':
      'Les Noirs frappent au centre avec **d5**. Les Blancs développent un cavalier et mettent plus de pression sur ce pion.',
    'Black trades on e4. White recaptures with the knight, **centralizing** it.':
      'Les Noirs échangent en e4. Les Blancs reprennent avec le cavalier, en le **centralisant**.',
    "The whole point of the Caro-Kann: the bishop gets out to **f5** before e6 locks it in. White's knight hops to g3, eyeing the bishop.":
      'Toute l’idée de la Caro-Kann : le fou sort en **f5** avant que e6 ne l’enferme. Le cavalier blanc saute en g3 et vise le fou.',
    'The bishop tucks back to g6, out of reach. White starts **pushing the h-pawn**, gaining space and eyeing the bishop.':
      'Le fou se replie en g6, hors de portée. Les Blancs commencent à **pousser le pion h**, pour gagner de l’espace et viser le fou.',
    "Black plays h6, a useful little move that keeps White's pieces out of g5. White develops the other knight.":
      'Les Noirs jouent h6, un petit coup utile qui empêche les pièces blanches de venir en g5. Les Blancs développent l’autre cavalier.',
    'Black brings out a knight. White pushes the h-pawn again, **attacking the bishop**.':
      'Les Noirs sortent un cavalier. Les Blancs poussent encore le pion h et **attaquent le fou**.',
    'The bishop retreats once more, to h7. White develops the last bishop, eyeing it right back.':
      'Le fou recule encore une fois, en h7. Les Blancs développent leur dernier fou, qui le vise à son tour.',
    "You just played a complete Caro-Kann Defense as Black, trading when it helped and keeping your position solid the whole way. **That's a real opening, from the other side of the board.**":
      'Tu viens de jouer une défense Caro-Kann complète avec les Noirs, en échangeant quand c’était utile et en gardant une position solide tout du long. **Ça, c’est une vraie ouverture, de l’autre côté de l’échiquier.**',
    "Now let's see if it stuck. Same opening, this time **from memory**.":
      'Voyons maintenant si tu as retenu. Même ouverture, cette fois **de mémoire**.',
    'Test Yourself: The Caro-Kann Defense': 'Teste-toi : la défense Caro-Kann',
    "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of White.":
      'Voyons si tu as retenu. Rejoue la même ouverture, cette fois **de mémoire**. Je m’occupe des Blancs.',
    'Think back to the **pattern** you just played.': 'Repense au **schéma** que tu viens de jouer.',
    'You know **the Caro-Kann** now. That line is yours.':
      'Tu connais maintenant **la Caro-Kann**. Cette ligne est à toi.',
    'Test Opening': 'Tester l’ouverture',
    'You mastered the the Caro-Kann Defense today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la défense Caro-Kann. Reviens demain pour la prochaine leçon !',
  },

  // Lessons Day 30 - prva zavrsna provera
  'l1-d30-graduation-test-1': {
    'Graduation Checkpoint 1': 'Examen final : étape 1',
    'Graduation Test 1': 'Examen final 1',
    'Graduation Test 1 of 2': 'Examen final : épreuve 1 sur 2',
    "**Sixteen questions**, everything you've learned so far. First eight are on **a real board**. Play the actual move. Last eight are **quick-fire**. Get **60%** and you move on.":
      '**Seize questions**, tout ce que tu as appris jusqu’ici. Les huit premières se jouent **sur l’échiquier** : joue le vrai coup. Les huit dernières sont **rapides**. Obtiens **60 %** et tu passes à la suite.',
    'Start test': 'Commencer l’examen',
    'Piece Moves': 'Le déplacement des pièces',
    'Show me how the rook moves. Play **any 3 legal rook moves** in a row.':
      'Montre-moi comment se déplace la tour. Joue **3 coups de tour légaux, n’importe lesquels**, à la suite.',
    "Hold on. The rook only moves straight, along a rank or a file. It doesn't jump like the knight, and it doesn't move diagonally like the bishop.":
      'Attends. La tour ne se déplace qu’en ligne droite, sur une rangée ou une colonne. Elle ne saute pas comme le cavalier et ne va pas en diagonale comme le fou.',
    "That's the rook. **Straight lines, any distance.**":
      'Voilà la tour. **Lignes droites, n’importe quelle distance.**',
    'Now the bishop. Play **any 3 legal bishop moves** in a row.':
      'Maintenant le fou. Joue **3 coups de fou légaux, n’importe lesquels**, à la suite.',
    'Hold on. The bishop only moves diagonally. Never straight up a file, never across a rank.':
      'Attends. Le fou ne se déplace qu’en diagonale. Jamais tout droit sur une colonne, jamais le long d’une rangée.',
    "That's the bishop. **Diagonals only, any distance.**":
      'Voilà le fou. **Uniquement en diagonale, n’importe quelle distance.**',
    'Now the king. Play **any 3 legal king moves** in a row.':
      'Maintenant le roi. Joue **3 coups de roi légaux, n’importe lesquels**, à la suite.',
    'Hold on. The king moves one square at a time, in any direction. Never two, never a jump.':
      'Attends. Le roi se déplace d’une case à la fois, dans n’importe quelle direction. Jamais deux, jamais de saut.',
    "That's the king. **One square, any direction.**": 'Voilà le roi. **Une case, n’importe quelle direction.**',
    'Now the knight. Play **any 3 legal knight moves** in a row.':
      'Maintenant le cavalier. Joue **3 coups de cavalier légaux, n’importe lesquels**, à la suite.',
    "Hold on. The knight moves in an L: two squares one way, one square the other. It's the only piece that jumps over anything in its path.":
      'Attends. Le cavalier se déplace en L : deux cases dans un sens, une case dans l’autre. C’est la seule pièce qui saute par-dessus tout ce qui est sur son chemin.',
    "That's the knight. **The only piece that jumps.**": 'Voilà le cavalier. **La seule pièce qui saute.**',
    'Now the queen. Play **any 3 legal queen moves** in a row.':
      'Maintenant la dame. Joue **3 coups de dame légaux, n’importe lesquels**, à la suite.',
    'Hold on. The queen moves any direction, any distance. Ranks, files, or diagonals. But always in a straight line.':
      'Attends. La dame se déplace dans n’importe quelle direction, à n’importe quelle distance. Rangées, colonnes ou diagonales. Mais toujours en ligne droite.',
    "That's the queen. **Every direction, every distance.**":
      'Voilà la dame. **Toutes les directions, toutes les distances.**',
    'Pawn Double Step': 'Le double pas du pion',
    'Pawns get one special move: **two squares forward**, but only from their starting square. Play it.':
      'Les pions ont un coup spécial : **deux cases en avant**, mais seulement depuis leur case de départ. Joue-le.',
    'A pawn moves two squares only from its **starting square**. Push it: a2 to a4.':
      'Un pion n’avance de deux cases que depuis sa **case de départ**. Pousse-le : de a2 à a4.',
    "That's the pawn's double step. **One-time offer, starting square only.**":
      'Voilà le double pas du pion. **Offre unique, seulement depuis la case de départ.**',
    'Pawn Capture': 'La prise du pion',
    "Pawns don't capture the way they move. Find **the diagonal capture**.":
      'Les pions ne prennent pas comme ils avancent. Trouve **la prise en diagonale**.',
    'A pawn moves straight but **captures diagonally**. Look one square diagonally ahead.':
      'Un pion avance tout droit mais **prend en diagonale**. Regarde une case en diagonale devant lui.',
    "That's how a pawn eats. **Straight to move, diagonal to capture.**":
      'C’est comme ça qu’un pion mange. **Tout droit pour avancer, en diagonale pour prendre.**',
    'Pawn Promotion Race': 'La course à la promotion',
    'Play as many moves as you need, but get this pawn to **a queen** as fast as possible.':
      'Joue autant de coups qu’il le faut, mais transforme ce pion en **dame** le plus vite possible.',
    "That's not how a pawn moves. Straight ahead, one square, or **two only on its first move**.":
      'Ce n’est pas comme ça qu’un pion avance. Tout droit, une case, ou **deux seulement à son premier coup**.',
    "That's a queen. The fastest path used the **double-step**. Did you catch it?":
      'Voilà une dame. Le chemin le plus rapide utilisait le **double pas**. Tu l’as vu ?',
    'Quick one': 'Question rapide',
    'Where did **chess** come from?': 'D’où viennent les **échecs** ?',
    China: 'Chine',
    Persia: 'Perse',
    India: 'Inde',
    Egypt: 'Égypte',
    'Right. **India**, around the 6th century. It spread from there.':
      'Exact. L’**Inde**, vers le VIe siècle. Le jeu s’est répandu à partir de là.',
    'It started in **India**, around the 6th century, then spread through Persia and beyond.':
      'Tout a commencé en **Inde**, vers le VIe siècle, puis le jeu s’est répandu par la Perse et au-delà.',
    'The Board': 'L’échiquier',
    'What does the **chessboard** consist of?': 'De quoi est composé l’**échiquier** ?',
    'Ranks and files': 'Rangées et colonnes',
    'Ranks, files, and diagonals': 'Rangées, colonnes et diagonales',
    'Right. Every line on the board is **one of those three**.':
      'Exact. Chaque ligne de l’échiquier est **l’une de ces trois**.',
    'Ranks, files and diagonals. **Diagonals** are the one people forget.':
      'Rangées, colonnes et diagonales. Les **diagonales**, c’est ce qu’on oublie.',
    'Piece Values': 'La valeur des pièces',
    'How many points is the **queen** worth?': 'Combien de points vaut la **dame** ?',
    'Right. The **most powerful piece** on the board.': 'Exact. La **pièce la plus puissante** de l’échiquier.',
    'The queen is worth **9 points**.': 'La dame vaut **9 points**.',
    'How many points is the **knight** worth?': 'Combien de points vaut le **cavalier** ?',
    'Right. Same as the **bishop**.': 'Exact. Autant que le **fou**.',
    'The knight is worth **3 points**.': 'Le cavalier vaut **3 points**.',
    'How many points is the **rook** worth?': 'Combien de points vaut la **tour** ?',
    'Right. Worth more than a **minor piece**, less than the queen.':
      'Exact. Plus qu’une **pièce mineure**, moins que la dame.',
    'The rook is worth **5 points**.': 'La tour vaut **5 points**.',
    'How many points is a **pawn** worth?': 'Combien de points vaut un **pion** ?',
    'Right. The smallest value, **never worthless**.':
      'Exact. La plus petite valeur, mais **jamais sans valeur**.',
    'A pawn is worth **1 point**.': 'Un pion vaut **1 point**.',
    'Checkmate or Stalemate?': 'Échec et mat ou pat ?',
    'Look at this position. **Black to move.** Checkmate, or stalemate?':
      'Regarde cette position. **Les Noirs jouent.** Échec et mat ou pat ?',
    Checkmate: 'Échec et mat',
    Stalemate: 'Pat',
    "Right. The king's in check, and there's **no way out**.":
      'Exact. Le roi est en échec, et il n’y a **aucune issue**.',
    'This is **checkmate**. The king is in check, with nowhere to go and nothing to block or capture with.':
      'C’est un **échec et mat**. Le roi est en échec, sans case où aller et sans rien pour s’interposer ou prendre.',
    'Same question, different position. **Black to move.** Checkmate, or stalemate?':
      'Même question, autre position. **Les Noirs jouent.** Échec et mat ou pat ?',
    "Right. No legal moves, but no check either. **That's a draw.**":
      'Exact. Aucun coup légal, mais pas d’échec non plus. **C’est nulle.**',
    "This is **stalemate**. The king has no legal moves and isn't in check. That makes it a **draw**, not a loss.":
      'C’est un **pat**. Le roi n’a aucun coup légal et n’est pas en échec. C’est donc **nulle**, pas une défaite.',
    'Test 1 passed': 'Épreuve 1 réussie',
    'Every piece, every rule, right on the board. **One more test between you and graduation.**':
      'Chaque pièce, chaque règle, directement sur l’échiquier. **Plus qu’une épreuve avant de valider le niveau.**',
    'Start Test 2': 'Commencer l’épreuve 2',
    'Not quite there': 'Pas encore',
    'You need **60%** to move on. Go back through whatever tripped you up and try again.':
      'Il te faut **60 %** pour passer. Revois ce qui t’a posé problème et réessaie.',
  },

  // Lessons Day 31 - druga zavrsna provera
  'l1-d31-graduation-test-2': {
    'Graduation Test 2 (Final)': 'Examen final : épreuve 2 (la dernière)',
    'Graduation Test 2': 'Examen final 2',
    '**Last one.** Sixteen more questions, mixed board play and quick-fire quiz. Get **60%** and you graduate.':
      '**La dernière.** Seize questions de plus, entre coups sur l’échiquier et questions rapides. Obtiens **60 %** et tu valides le niveau.',
    'Start test': 'Commencer l’examen',
    'Queen + King vs King': 'Dame + roi contre roi',
    'In a king and queen versus king endgame, which piece do you need on the board with your **queen** to deliver checkmate?':
      'Dans une finale roi et dame contre roi, de quelle pièce as-tu besoin sur l’échiquier avec ta **dame** pour faire échec et mat ?',
    'Queen alone': 'La dame seule',
    'Your king': 'Ton roi',
    'Right. The queen can trap the enemy king. She always needs **her own king close by** to finish the mate.':
      'Exact. La dame peut piéger le roi adverse, mais elle a toujours besoin de **son propre roi tout près** pour finir le mat.',
    'The queen alone can never force checkmate. She needs **support from her own king**.':
      'La dame seule ne peut jamais forcer l’échec et mat. Elle a besoin du **soutien de son propre roi**.',
    'Opening Principles': 'Les principes de l’ouverture',
    'The opening is the start of the game. Which **two** of these actually matter? Pick both.':
      'L’ouverture, c’est le début de la partie. Quels sont les **deux** points qui comptent vraiment ? Choisis-les tous les deux.',
    'Put your pieces in the corner': 'Mettre ses pièces dans le coin',
    'Control the center': 'Contrôler le centre',
    'Bring your queen out early': 'Sortir sa dame tôt',
    'Develop your pieces': 'Développer ses pièces',
    'Right. **Center and development.** Everything else in the opening serves those two.':
      'Exact. **Le centre et le développement.** Tout le reste de l’ouverture est au service de ces deux idées.',
    'The two that matter: **control the center** and **develop your pieces**.':
      'Les deux qui comptent : **contrôler le centre** et **développer ses pièces**.',
    'Castling Rights': 'Le droit de roquer',
    "Look at this position. White's king has already moved once. Which **two** of these make you lose castling rights? Pick both.":
      'Regarde cette position. Le roi blanc a déjà bougé une fois. Quels sont les **deux** cas qui font perdre le droit de roquer ? Choisis-les tous les deux.',
    'Your bishop has moved': 'Ton fou a bougé',
    'Your king has moved': 'Ton roi a bougé',
    'You traded your knights': 'Tu as échangé tes cavaliers',
    "That side's rook has moved": 'La tour de ce côté a bougé',
    'Right. Move your king and castling is **gone for good**. Move a rook and you lose it **only on that side**.':
      'Exact. Bouge ton roi et le roque est **perdu pour de bon**. Bouge une tour et tu le perds **seulement de ce côté**.',
    'You lose castling when **your king moves**, or when that specific rook moves.':
      'Tu perds le roque quand **ton roi bouge**, ou quand cette tour-là bouge.',
    'What Is a Puzzle?': 'Qu’est-ce qu’un problème ?',
    "What is a **puzzle** in chess? Pick the one that's true.":
      'Qu’est-ce qu’un **problème** aux échecs ? Choisis la bonne réponse.',
    'A type of chess opening': 'Un type d’ouverture',
    'A position where you have to find the best move or sequence of moves':
      'Une position où il faut trouver le meilleur coup ou la meilleure suite de coups',
    'A position where any legal move works fine': 'Une position où n’importe quel coup légal convient',
    "Right. A puzzle gives you a position and asks for the **best move**. It's practice, not a live game.":
      'Exact. Un problème te donne une position et te demande le **meilleur coup**. C’est de l’entraînement, pas une partie en direct.',
    "A puzzle is a position where you find the **best move**. It's practice, not a real game.":
      'Un problème, c’est une position où tu cherches le **meilleur coup**. C’est de l’entraînement, pas une vraie partie.',
    'One Move to Mate': 'Un coup pour mater',
    'One move to **checkmate**. Find it.': 'Un coup pour faire **échec et mat**. Trouve-le.',
    'Not mate yet. Look at the **back rank**. Your king already covers the squares next to it.':
      'Pas encore mat. Regarde la **dernière rangée**. Ton roi contrôle déjà les cases voisines.',
    "That's mate. The queen controls the **whole back rank**, and your king cuts off every escape.":
      'C’est mat. La dame contrôle **toute la dernière rangée**, et ton roi coupe toutes les fuites.',
    'Promote the Pawn': 'Promeus le pion',
    'Promote this pawn. Which piece should it **become**?':
      'Promeus ce pion. Quelle pièce doit-il **devenir** ?',
    'Remember the piece values. Which one is **strongest**?':
      'Souviens-toi de la valeur des pièces. Laquelle est la **plus forte** ?',
    'Right. The queen is the strongest piece, almost always your **best promotion**.':
      'Exact. La dame est la pièce la plus forte, presque toujours ta **meilleure promotion**.',
    'King Standoff': 'Rois face à face',
    'What does this **standoff between the two kings** show?':
      'Que montre ce **face-à-face entre les deux rois** ?',
    Castling: 'Roque',
    Opposition: 'Opposition',
    Zugzwang: 'Zugzwang',
    'Right. This is **opposition**. Whoever is forced to move first has to give ground.':
      'Exact. C’est l’**opposition**. Celui qui est obligé de jouer en premier doit céder du terrain.',
    'This is **opposition**. The kings face off, and whoever has to move first is at a disadvantage.':
      'C’est l’**opposition**. Les rois sont face à face, et celui qui doit jouer en premier est désavantagé.',
    'Material Count': 'Le décompte du matériel',
    'Who has the **material advantage** here?': 'Qui a l’**avantage matériel** ici ?',
    White: 'Blancs',
    Black: 'Noirs',
    Equal: 'Égalité',
    'Right. **White** is ahead.': 'Exact. Les **Blancs** mènent.',
    'White is ahead here. Count again: **bishop and three pawns** against knight and two pawns.':
      'Ici, ce sont les Blancs qui mènent. Recompte : **fou et trois pions** contre cavalier et deux pions.',
    'By **how many points** is White ahead?': 'Les Blancs mènent de **combien de points** ?',
    'Right. **One point.** The bishop and extra pawn edge out the knight.':
      'Exact. **Un point.** Le fou et le pion de plus l’emportent de peu sur le cavalier.',
    'White is ahead by exactly **1 point**. Bishop plus three pawns is 6, knight plus two pawns is 5.':
      'Les Blancs mènent d’exactement **1 point**. Fou plus trois pions, ça fait 6 ; cavalier plus deux pions, 5.',
    'New position. Who has the **material advantage** here, White or Black?':
      'Nouvelle position. Qui a l’**avantage matériel** ici, les Blancs ou les Noirs ?',
    'Right. Black is ahead. The **queen** is worth more than White\'s rook.':
      'Exact. Les Noirs mènent. La **dame** vaut plus que la tour blanche.',
    'Black is ahead here. Compare **the queen to the rook**.':
      'Ici, ce sont les Noirs qui mènent. Compare **la dame et la tour**.',
    'By **how many points**?': 'De **combien de points** ?',
    'Right. **4 points.** A queen is worth 9, a rook 5, and the pawns are even.':
      'Exact. **4 points.** Une dame vaut 9, une tour 5, et les pions sont à égalité.',
    'Black is ahead by **4 points**. Queen plus six pawns is 15, rook plus six pawns is 11.':
      'Les Noirs mènent de **4 points**. Dame plus six pions, ça fait 15 ; tour plus six pions, 11.',
    'Perpetual Check': 'L’échec perpétuel',
    'What is **perpetual check**?': 'Qu’est-ce que l’**échec perpétuel** ?',
    'When a king is checkmated multiple times in the same game':
      'Quand un roi est maté plusieurs fois dans la même partie',
    'When one side keeps checking the king over and over, and the game ends in a draw by repetition':
      'Quand un camp fait échec au roi encore et encore, et que la partie se termine par une nulle par répétition',
    'Right. Neither side can escape it, so the game ends in a **draw**.':
      'Exact. Aucun camp ne peut y échapper, donc la partie se termine par une **nulle**.',
    'Perpetual check is one side **giving check over and over**. It never stops, so the game ends in a draw by repetition.':
      'L’échec perpétuel, c’est un camp qui **fait échec encore et encore**. Ça ne s’arrête jamais, donc la partie se termine par une nulle par répétition.',
    'Find the Square': 'Trouve la case',
    'Find and click on **e4**.': 'Trouve **e4** et clique dessus.',
    'Not e4. Count the files from the left (a-h) and the ranks from the bottom (1-8). See where they cross.':
      'Ce n’est pas e4. Compte les colonnes depuis la gauche (a-h) et les rangées depuis le bas (1-8). Regarde où elles se croisent.',
    "That's **e4**.": 'C’est bien **e4**.',
    'Name the Square': 'Nomme la case',
    'Which square is **highlighted**?': 'Quelle case est **en surbrillance** ?',
    'Right. **g5.**': 'Exact. **g5.**',
    "It's **g5**. Letter below, number beside. Where they cross is your square.":
      'C’est **g5**. La lettre en dessous, le chiffre à côté. Là où ils se croisent, c’est ta case.',
    'Your Opening (White)': 'Ton ouverture (Blancs)',
    'Which opening have you started learning to play with **White**, just the first few moves so far?':
      'Quelle ouverture as-tu commencé à apprendre avec les **Blancs**, juste les premiers coups pour l’instant ?',
    'Italian Game': 'Partie italienne',
    'London System': 'Système de Londres',
    "Queen's Gambit": 'Gambit dame',
    'Right. The **London System**. Just the opening moves so far. That\'s the start.':
      'Exact. Le **Système de Londres**. Seulement les premiers coups pour l’instant. C’est un début.',
    "You've been learning the **London System** with White, just the first few moves so far.":
      'Tu as appris le **Système de Londres** avec les Blancs, juste les premiers coups pour l’instant.',
    'Your Opening (Black)': 'Ton ouverture (Noirs)',
    'And which opening have you started learning to play with **Black**, again, just the first few moves?':
      'Et quelle ouverture as-tu commencé à apprendre avec les **Noirs**, là aussi juste les premiers coups ?',
    'Sicilian Defense': 'Défense sicilienne',
    'French Defense': 'Défense française',
    'Caro-Kann': 'Caro-Kann',
    'Right. The **Caro-Kann**. A solid start for Black.':
      'Exact. La **Caro-Kann**. Un début solide pour les Noirs.',
    "You've been learning the **Caro-Kann** with Black, just the first few moves so far.":
      'Tu as appris la **Caro-Kann** avec les Noirs, juste les premiers coups pour l’instant.',
    'Test 2 passed': 'Épreuve 2 réussie',
    'Score locked in. **Make sure Test 1 is done too.** Both are needed to graduate.':
      'Score enregistré. **Vérifie que l’épreuve 1 est faite aussi.** Il faut les deux pour valider le niveau.',
    'Not quite there': 'Pas encore',
    'You need **60%** to move on. Go back through whatever tripped you up and try again.':
      'Il te faut **60 %** pour passer. Revois ce qui t’a posé problème et réessaie.',
    'Level 1 Graduate': 'Niveau 1 validé',
    "Every piece, every rule, both tests. **You're not a beginner anymore.**":
      'Chaque pièce, chaque règle, les deux épreuves. **Le niveau débutant, c’est derrière toi.**',
  },

  // Lessons 2 Day 1
  'l2-d1-pin': {
    Pin: 'Le clouage',
    "That's the pin.": 'Ça, c’est le clouage.',
    "A piece that can't move, or shouldn't, is a piece you can **build an attack around**. You'll be finding these every game from now on.":
      'Une pièce qui ne peut pas bouger, ou qui ne devrait pas, c’est une pièce autour de laquelle tu peux **construire une attaque**. Désormais, tu en trouveras dans chaque partie.',
    "A pinned piece **can't move without exposing something bigger** behind it. Sometimes that something is the king. Then it's **illegal to move at all**.":
      'Une pièce clouée **ne peut pas bouger sans découvrir quelque chose de plus précieux** derrière elle. Parfois, c’est le roi. Alors, **la bouger est carrément illégal**.',
    "Your piece attacks along a line. An enemy piece stands in front of a **more valuable one**. If that's the **king**, the pinned piece **can't legally move**. Anything else, it can. It **shouldn't**.":
      'Ta pièce attaque le long d’une ligne. Une pièce adverse se trouve devant une **pièce plus précieuse**. Si c’est le **roi**, la pièce clouée **ne peut pas bouger légalement**. Si c’est autre chose, elle peut. Mais elle **ne devrait pas**.',
    'Find the pin!': 'Trouve le clouage !',
    PINNED: 'CLOUÉE',
    'Bishop pins knight to king': 'Le fou cloue le cavalier au roi',
    'Play the move that **pins the knight to the king**.':
      'Joue le coup qui **cloue le cavalier au roi**.',
    "That knight isn't going anywhere. It's **pinned to the king**. Moving it would be illegal.":
      'Ce cavalier ne va nulle part. Il est **cloué au roi**. Le bouger serait illégal.',
    'Hold on. Line your bishop up with the **knight and the king**, all on the same diagonal.':
      'Attends. Aligne ton fou avec **le cavalier et le roi**, tous sur la même diagonale.',
    'Rook pins knight to king': 'La tour cloue le cavalier au roi',
    'Now with the rook. **Find the pin.**': 'Maintenant avec la tour. **Trouve le clouage.**',
    'Same idea, different piece. The rook pins in **straight lines**: files and ranks.':
      'Même idée, autre pièce. La tour cloue en **ligne droite** : colonnes et rangées.',
    'Hold on. Find the file with the **knight and the king** on it. Put your rook there.':
      'Attends. Trouve la colonne où se trouvent **le cavalier et le roi**. Mets ta tour dessus.',
    'Bishop pins knight to queen': 'Le fou cloue le cavalier à la dame',
    "This one's different. The knight isn't pinned to the king this time. **Find the pin anyway.**":
      'Celui-ci est différent. Cette fois, le cavalier n’est pas cloué au roi. **Trouve quand même le clouage.**',
    "This knight **could** legally move. If it does, the **queen behind it falls**. That's a relative pin. Still very good for you.":
      'Ce cavalier **pourrait** bouger légalement. S’il le fait, **la dame derrière lui tombe**. C’est un clouage relatif. Toujours très bon pour toi.',
    "Hold on. The king isn't on this diagonal. **Something else valuable** is. Find it.":
      'Attends. Le roi n’est pas sur cette diagonale. **Une autre pièce précieuse**, si. Trouve-la.',
    'Queen pins knight to king': 'La dame cloue le cavalier au roi',
    'The queen pins too. She can do **everything the rook and bishop can**.':
      'La dame cloue aussi. Elle peut faire **tout ce que font la tour et le fou**.',
    "Pinned. The knight can't leave this diagonal without **walking the king into check**.":
      'Cloué. Le cavalier ne peut pas quitter cette diagonale sans **mettre son roi en échec**.',
    'Hold on. Find the diagonal with the **knight and the king** both on it.':
      'Attends. Trouve la diagonale où se trouvent **le cavalier et le roi**.',
    'Queen pins rook to king': 'La dame cloue la tour au roi',
    "Last one. This time it's a **rook** in the way.":
      'Dernier. Cette fois, c’est une **tour** qui est sur le chemin.',
    'Pinned along the diagonal. Five pins, three pieces. Now you **see them before your opponent does**.':
      'Clouée sur la diagonale. Cinq clouages, trois pièces. Maintenant, tu **les vois avant ton adversaire**.',
    'Hold on. Find the diagonal with both the **rook and the king** on it.':
      'Attends. Trouve la diagonale où se trouvent **la tour et le roi**.',
    'Real game: use the pin': 'Partie réelle : utilise le clouage',
    'Pins from real games': 'Des clouages tirés de vraies parties',
    'Clean drills are done. Now **two real games**. Messier boards. Same weapon.':
      'Fini les exercices bien propres. Maintenant, **deux vraies parties**. Des échiquiers plus chargés. La même arme.',
    "Let's go!": 'C’est parti !',
    "You're Black. **Use the power of the pin.**":
      'Tu joues les Noirs. **Utilise la force du clouage.**',
    "Checkmate. The g2 pawn **can't take**. It's pinned to the king by your bishop.":
      'Échec et mat. Le pion g2 **ne peut pas prendre**. Il est cloué au roi par ton fou.',
    'Hold on. Look at the **g2 pawn**. Can it really move? Then hit what it guards.':
      'Attends. Regarde le **pion g2**. Peut-il vraiment bouger ? Alors frappe ce qu’il protège.',
    '**Use the power of the pin.** Win something big.':
      '**Utilise la force du clouage.** Gagne quelque chose de gros.',
    "Queen won. g7 couldn't take the knight. It's **pinned to the king** by your queen.":
      'Dame gagnée. Le pion g7 ne pouvait pas prendre le cavalier. Il est **cloué au roi** par ta dame.',
    'Hold on. Your queen pins the **g7 pawn**. Which square can it no longer guard?':
      'Attends. Ta dame cloue le **pion g7**. Quelle case ne peut-il plus protéger ?',
    'The king ran. **Now take what the knight attacks.**':
      'Le roi s’est enfui. **Maintenant, prends ce que le cavalier attaque.**',
    'You mastered the pin today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le clouage. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 2
  'l2-d2-back-rank-mate': {
    'Back Rank Mate': 'Le mat du couloir',
    "That's the back rank mate.": 'Ça, c’est le mat du couloir.',
    'One of the most common ways games end, for you or against you. Give your own king **a little room to breathe**, and this never happens to you.':
      'L’une des façons les plus courantes de finir une partie, pour toi ou contre toi. Donne à ton roi **un peu d’air pour respirer**, et ça ne t’arrivera jamais.',
    'Back rank mate': 'Mat du couloir',
    "A king **trapped behind its own pawns**, with nowhere to run on its own back rank. One rook or queen sliding all the way in, and **it's over**.":
      'Un roi **coincé derrière ses propres pions**, sans fuite possible sur sa propre rangée du fond. Une tour ou une dame qui glisse jusqu’au bout, et **c’est fini**.',
    'A king **trapped behind its own pawns**. Nothing guards its row. One rook or queen slides all the way in. **Checkmate.**':
      'Un roi **coincé derrière ses propres pions**. Rien ne protège sa rangée. Une tour ou une dame glisse jusqu’au bout. **Échec et mat.**',
    'Find the mate!': 'Trouve le mat !',
    MATE: 'MAT',
    'Rook mates on the back rank': 'La tour mate sur la dernière rangée',
    '**Find the mate.**': '**Trouve le mat.**',
    "Nowhere to go. **That's the back rank mate.**": 'Aucune issue. **Ça, c’est le mat du couloir.**',
    'Hold on. **His own pawns** are his problem. Put your rook all the way down his row.':
      'Attends. **Ses propres pions** sont son problème. Envoie ta tour jusqu’au bout de sa rangée.',
    "You're Black: check first, then mate": 'Tu joues les Noirs : d’abord échec, puis mat',
    "You're Black. White's king is stuck behind **its own pawns**. **Find the mate.**":
      'Tu joues les Noirs. Le roi blanc est coincé derrière **ses propres pions**. **Trouve le mat.**',
    'Check, block, take. The blocker was **the only guard** of that row.':
      'Échec, interposition, prise. La pièce interposée était **le seul gardien** de cette rangée.',
    "Hold on. Get your queen to **White's back rank** with check.":
      'Attends. Amène ta dame sur la **dernière rangée des Blancs** avec échec.',
    'He blocked with the queen. **Take it. Mate.**': 'Il s’est interposé avec la dame. **Prends-la. Mat.**',
    "You're Black: take with check": 'Tu joues les Noirs : prends avec échec',
    'Black again. Your rook stares down **the d-file**. **Find the mate.**':
      'Encore les Noirs. Ta tour fixe **la colonne d**. **Trouve le mat.**',
    "His queen fell with check. The rook block didn't help. **Same row, same trap.**":
      'Sa dame est tombée avec échec. L’interposition de la tour n’a servi à rien. **Même rangée, même piège.**',
    'Hold on. What sits at the **end of your d-file**? Take it.':
      'Attends. Qu’y a-t-il au **bout de ta colonne d** ? Prends-le.',
    'He blocked with the rook. **Take it. Mate.**': 'Il s’est interposé avec la tour. **Prends-la. Mat.**',
    "You're Black: check, trade, mate": 'Tu joues les Noirs : échec, échange, mat',
    "White's king sits in **the corner**. Pawns on a2 and b2 lock it in. **Find the mate.**":
      'Le roi blanc est dans **le coin**. Les pions a2 et b2 l’enferment. **Trouve le mat.**',
    'Queens off, rook in. **The corner king had no air.**':
      'Les dames s’échangent, la tour entre. **Le roi dans le coin n’avait pas d’air.**',
    'He blocked with the queen. **Take it, with check.**':
      'Il s’est interposé avec la dame. **Prends-la, avec échec.**',
    'His rook took back. **Now yours finishes it.**':
      'Sa tour a repris. **Maintenant, la tienne termine.**',
    "You're Black: queen mates on the back rank": 'Tu joues les Noirs : la dame mate sur la dernière rangée',
    "Quick one. White's king has **the exact same problem**. Finish it.":
      'Rapide. Le roi blanc a **exactement le même problème**. Termine.',
    "Same pattern, either color. That's the point. **It'll happen to you too** if you're not careful.":
      'Même motif, quelle que soit la couleur. C’est tout l’intérêt. **Ça t’arrivera aussi** si tu ne fais pas attention.',
    "Hold on. Look at **White's back rank**. Slide your queen all the way down.":
      'Attends. Regarde la **dernière rangée des Blancs**. Fais glisser ta dame jusqu’en bas.',
    "You're Black: take the defended rook": 'Tu joues les Noirs : prends la tour défendue',
    "Looks complex. It isn't. White's king has **the same problem**. Capture and finish it!":
      'Ça a l’air compliqué. Ça ne l’est pas. Le roi blanc a **le même problème**. Prends et termine !',
    'He has to take back. **Now finish it.**': 'Il doit reprendre. **Maintenant, termine.**',
    "Two rooks on one file beat one defender. **It'll happen to you too** if you're not careful.":
      'Deux tours sur une colonne battent un seul défenseur. **Ça t’arrivera aussi** si tu ne fais pas attention.',
    'Hold on. Your rooks are **stacked on the d-file**. Start by taking on d1.':
      'Attends. Tes tours sont **doublées sur la colonne d**. Commence par prendre en d1.',
    'Real game: back rank mate': 'Partie réelle : mat du couloir',
    'Back rank mates from real games': 'Des mats du couloir tirés de vraies parties',
    'Easy ones done. Now **two real games**. Longer lines. **Play them to mate.**':
      'Les faciles, c’est fait. Maintenant, **deux vraies parties**. Des variantes plus longues. **Joue-les jusqu’au mat.**',
    "Let's go!": 'C’est parti !',
    "You're Black. **Find the mate.** It takes three moves.":
      'Tu joues les Noirs. **Trouve le mat.** Il faut trois coups.',
    'Queen sacrifice, then the rook walks in. **His back rank had one guard.** You removed it.':
      'Sacrifice de dame, puis la tour entre. **Sa dernière rangée n’avait qu’un gardien.** Tu l’as éliminé.',
    'Hold on. Start with **check**. Look at f2.': 'Attends. Commence par un **échec**. Regarde f2.',
    'King in the corner. Now **give up the queen** on his back rank.':
      'Le roi est dans le coin. Maintenant, **sacrifie la dame** sur sa dernière rangée.',
    'His rook took. **Finish it.**': 'Sa tour a pris. **Termine.**',
    "Last one. You're Black. **Find the mate.** Three moves again.":
      'Dernier. Tu joues les Noirs. **Trouve le mat.** Encore trois coups.',
    'Same trick, other side of the board. **Sacrifice, recapture, mate.**':
      'Même astuce, de l’autre côté de l’échiquier. **Sacrifice, reprise, mat.**',
    'Hold on. Your rook is on the **c-file**. Bring the queen there with check.':
      'Attends. Ta tour est sur la **colonne c**. Amène la dame dessus avec échec.',
    'King in the corner. **Give up the queen** on his back rank.':
      'Le roi est dans le coin. **Sacrifie la dame** sur sa dernière rangée.',
    'You mastered the back rank mate today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le mat du couloir. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 3
  'l2-d3-rule-of-the-square': {
    'Rule of the Square': 'La règle du carré',
    "That's the rule of the square.": 'Ça, c’est la règle du carré.',
    'No calculating required. Just **the box, and whose move it is**. Especially that last part.':
      'Pas besoin de calculer. Juste **le carré, et qui a le trait**. Surtout ce dernier point.',
    "**Don't calculate every move.** Draw a diagonal from the pawn to the edge, drop a line to the pawn's rank, and form a square. If the king's inside it (or can step in), **it catches the pawn**. If not, **the pawn queens**.":
      '**Ne calcule pas chaque coup.** Trace une diagonale du pion jusqu’au bord, redescends jusqu’à la rangée du pion et forme un carré. Si le roi est dedans (ou peut y entrer), **il rattrape le pion**. Sinon, **le pion fait dame**.',
    "**Don't calculate every move.** Draw the pawn's square to the edge. King inside it, or stepping in: **he catches the pawn**. Outside: **the pawn queens**.":
      '**Ne calcule pas chaque coup.** Trace le carré du pion jusqu’au bord. Roi dedans, ou qui y entre : **il rattrape le pion**. Dehors : **le pion fait dame**.',
    'Quiz me': 'Teste-moi',
    'Black to move': 'Les Noirs jouent',
    'Black to move. Does the king **catch this pawn**, or does it **queen**?':
      'Les Noirs jouent. Le roi **rattrape-t-il ce pion**, ou le pion **fait-il dame** ?',
    'King catches it': 'Le roi le rattrape',
    'Pawn queens': 'Le pion fait dame',
    "Right. That king's **nowhere close**. The pawn walks home.":
      'Exact. Ce roi est **bien trop loin**. Le pion arrive tranquillement.',
    "Draw the square from **h5 to h8** (e8 and e5). The king on a8 isn't anywhere near it, even moving first. **The pawn queens.**":
      'Trace le carré de **h5 à h8** (e8 et e5). Le roi a8 n’en est pas proche du tout, même en jouant en premier. **Le pion fait dame.**',
    'Next one.': 'Suivant.',
    'White to move': 'Les Blancs jouent',
    "**White to move** this time. Does Black's king catch the pawn?":
      'Cette fois, **les Blancs jouent**. Le roi noir rattrape-t-il le pion ?',
    "Right. Even with White pushing first, that king's **close enough** to walk into the square and catch it.":
      'Exact. Même si les Blancs avancent en premier, ce roi est **assez proche** pour entrer dans le carré et le rattraper.',
    'The king on f8 is **well inside the square** from c4 to c8. It catches the pawn even though White moves first.':
      'Le roi f8 est **bien à l’intérieur du carré** de c4 à c8. Il rattrape le pion même si les Blancs jouent en premier.',
    'Unmoved pawn': 'Pion qui n’a pas bougé',
    "This pawn hasn't moved yet. It can **push two squares** on its first move. That changes where you draw the square from. Does the king catch it?":
      'Ce pion n’a pas encore bougé. Il peut **avancer de deux cases** à son premier coup. Ça change l’endroit d’où tu traces le carré. Le roi le rattrape-t-il ?',
    'Right. The king is **close enough**.': 'Exact. Le roi est **assez proche**.',
    'An unmoved pawn can push two squares at once, so its square starts **one rank ahead**. Count from **e3, not e2**. This king is close enough to reach it.':
      'Un pion qui n’a pas bougé peut avancer de deux cases d’un coup, donc son carré commence **une rangée plus loin**. Compte depuis **e3, pas e2**. Ce roi est assez proche pour l’atteindre.',
    'Black to move. Same rule as last time. **Is the king in the square?**':
      'Les Noirs jouent. Même règle que la dernière fois. **Le roi est-il dans le carré ?**',
    "Right. This king **can't make it in time**. He's not inside the square.":
      'Exact. Ce roi **n’arrive pas à temps**. Il n’est pas dans le carré.',
    "Remember: if the king **isn't in the square** and can't step in, there's no way to catch it.":
      'Souviens-toi : si le roi **n’est pas dans le carré** et ne peut pas y entrer, impossible de rattraper le pion.',
    'Look closely. **How about now?**': 'Regarde bien. **Et maintenant ?**',
    "It does. One **two-square jump** isn't enough. The king gets into the square.":
      'Oui, il le rattrape. Un **saut de deux cases** ne suffit pas. Le roi entre dans le carré.',
    "The pawn isn't fast enough. Count from **a3**: the king is **already inside** the square.":
      'Le pion n’est pas assez rapide. Compte depuis **a3** : le roi est **déjà dans** le carré.',
    'No calculating required. Just **the box, and whose move it is**.':
      'Pas besoin de calculer. Juste **le carré, et qui a le trait**.',
    'You mastered the rule of the square today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la règle du carré. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 4
  'l2-d4-center-control': {
    'Center Control': 'Le contrôle du centre',
    "That's center control.": 'Ça, c’est le contrôle du centre.',
    'Occupy it, or attack it from the side. Either counts. From now on, ask **what a move does for the center** before you play it.':
      'Occupe-le, ou attaque-le de côté. Les deux comptent. Désormais, demande-toi **ce qu’un coup fait pour le centre** avant de le jouer.',
    'Center control': 'Contrôle du centre',
    'Four squares matter more than the rest of the board combined: **d4, d5, e4, e5**. Every good opening move is fighting for **at least one of them**.':
      'Quatre cases comptent plus que tout le reste de l’échiquier réuni : **d4, d5, e4, e5**. Tout bon coup d’ouverture se bat pour **au moins l’une d’elles**.',
    'Four squares matter most: **d4, d5, e4, e5**. Every good opening move **fights for at least one of them**.':
      'Quatre cases comptent le plus : **d4, d5, e4, e5**. Tout bon coup d’ouverture **se bat pour au moins l’une d’elles**.',
    'Quiz me': 'Teste-moi',
    'Fight for the center': 'Bats-toi pour le centre',
    'Which of these **fights for the center**? Tap it, or play it on the board.':
      'Lequel de ces coups **se bat pour le centre** ? Touche-le ou joue-le sur l’échiquier.',
    'Right. e4 or d4 **plants a pawn on a central square** and opens lines for your bishop and queen. a3 does nothing for the center at all.':
      'Exact. e4 ou d4 **installe un pion sur une case centrale** et ouvre des lignes pour ton fou et ta dame. a3 ne fait rien du tout pour le centre.',
    "e4 or d4 puts a pawn **directly on a central square**. a3 doesn't touch the center in any way.":
      'e4 ou d4 place un pion **directement sur une case centrale**. a3 ne touche le centre d’aucune façon.',
    'Next one.': 'Suivant.',
    'Same idea, **next pawn**.': 'Même idée, **pion suivant**.',
    "Right. d4 **takes a central square**. h4 grabs space on the edge of the board. Doesn't fight for the center.":
      'Exact. d4 **prend une case centrale**. h4 gagne de l’espace au bord de l’échiquier. Il ne se bat pas pour le centre.',
    "d4 **occupies a central square** directly. h4 is all the way on the edge. It isn't part of this fight.":
      'd4 **occupe directement une case centrale**. h4 est tout au bord. Il ne participe pas à cette bataille.',
    'Knights fight from the side': 'Les cavaliers se battent de côté',
    "Knights don't have to land **on** a center square to fight for it. They just need to **attack one**. Which knight move does that?":
      'Les cavaliers n’ont pas besoin d’aller **sur** une case centrale pour se battre pour elle. Il leur suffit d’en **attaquer une**. Quel coup de cavalier fait ça ?',
    'Right. Nf3 **eyes d4 and e5** from the side. Nh3 stares at the edge of the board.':
      'Exact. Nf3 **vise d4 et e5** de côté. Nh3 regarde le bord de l’échiquier.',
    "Nf3 **attacks d4 and e5** without even moving there. Nh3 doesn't touch the center, and it's usually just a bad square for the knight.":
      'Nf3 **attaque d4 et e5** sans même y aller. Nh3 ne touche pas le centre, et c’est en général une mauvaise case pour le cavalier.',
    'One more **knight pair**.': 'Encore une **paire de coups de cavalier**.',
    'Right. Nc3 **covers d5 and e4**. Real central pressure. Na3 does nothing useful and sits stuck on the edge.':
      'Exact. Nc3 **contrôle d5 et e4**. Une vraie pression au centre. Na3 ne sert à rien et reste coincé au bord.',
    'Nc3 **covers d5 and e4** from a good square. Na3 is a textbook example of a knight going nowhere.':
      'Nc3 **contrôle d5 et e4** depuis une bonne case. Na3, c’est l’exemple type du cavalier qui ne va nulle part.',
    'Bishops fight from afar': 'Les fous se battent de loin',
    'This pair **looks similar** at first glance.': 'À première vue, ces deux coups **se ressemblent**.',
    "Right. Bc4 **hits d5** from afar. That's why it's a real opening: **the Italian**. Be2 doesn't touch a single central square.":
      'Exact. Bc4 **frappe d5** de loin. C’est pour ça que c’est une vraie ouverture : **l’Italienne**. Be2 ne touche aucune case centrale.',
    'Bc4 **hits the center** through d5. This bishop is the active one.':
      'Bc4 **frappe le centre** via d5. C’est ce fou-là qui est actif.',
    'Occupy it, or attack it from the side. Either counts.':
      'Occupe-le, ou attaque-le de côté. Les deux comptent.',
    'In a game: grab the center': 'En partie : prends le centre',
    'Now in a real game. Black played **g6** and left the center alone. **Grab it.**':
      'Maintenant, dans une vraie partie. Les Noirs ont joué **g6** et laissé le centre tranquille. **Prends-le.**',
    '**d4.** Two pawns side by side. Whenever the opponent lets you, **take the center with both pawns**.':
      '**d4.** Deux pions côte à côte. Chaque fois que l’adversaire te laisse faire, **prends le centre avec les deux pions**.',
    'Hold on. You already have e4. **Put the second pawn next to it.**':
      'Attends. Tu as déjà e4. **Mets le deuxième pion à côté.**',
    'You played **c3** for a reason. **Grab the center.**':
      'Tu as joué **c3** pour une raison. **Prends le centre.**',
    '**d4.** c3 was there to support it. Now if Black takes, **c3 takes back** and you keep two pawns in the middle.':
      '**d4.** c3 était là pour le soutenir. Maintenant, si les Noirs prennent, **c3 reprend** et tu gardes deux pions au centre.',
    'Hold on. Your c3 pawn guards **one central square**. Put a pawn there.':
      'Attends. Ton pion c3 protège **une case centrale**. Mets un pion dessus.',
    "You're Black: fight back": 'Tu joues les Noirs : riposte',
    "Switch sides. You're Black now. White owns **two central pawns**. **How do you fight for the center?**":
      'On change de camp. Maintenant, tu joues les Noirs. Les Blancs ont **deux pions centraux**. **Comment te bats-tu pour le centre ?**',
    "**d5.** Hit the center with a pawn of your own. **Don't hand it over for free.**":
      '**d5.** Frappe le centre avec ton propre pion. **Ne le laisse pas gratuitement.**',
    'Hold on. Your e6 pawn already supports **one central square**. Strike at e4 from there.':
      'Attends. Ton pion e6 soutient déjà **une case centrale**. Frappe e4 depuis là.',
    'You mastered the center today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le centre. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 5
  'l2-d5-opening-mistakes': {
    'Common Opening Mistakes': 'Les erreurs d’ouverture courantes',
    "That's how you punish a slow opening.": 'Voilà comment on punit une ouverture trop lente.',
    "A move that doesn't develop, defend, or attack something real is a move **you get to use against your opponent**. Now you know what to look for, from both sides of the board.":
      'Un coup qui ne développe pas, ne défend pas et n’attaque rien de concret, c’est un coup **que tu peux retourner contre ton adversaire**. Maintenant, tu sais quoi chercher, des deux côtés de l’échiquier.',
    'Opening Mistakes': 'Erreurs d’ouverture',
    'Common opening mistakes': 'Les erreurs d’ouverture courantes',
    "Two habits quietly lose more opening games than any trap does: **bringing the queen out too soon**, and **spending moves on a piece you've already developed** instead of a new one. Learn to spot them. Then punish them.":
      'Deux habitudes font perdre en silence plus de parties dans l’ouverture que n’importe quel piège : **sortir la dame trop tôt** et **dépenser des coups avec une pièce déjà développée** au lieu d’une nouvelle. Apprends à les repérer. Ensuite, punis-les.',
    'Show me': 'Montre-moi',
    'The early queen': 'La dame sortie trop tôt',
    "1.e4 e5 2.Qh5. White's queen looks aggressive, **attacking e5** along the rank. 2...Nc6 defends it. 3.Bc4, going for **a quick attack on f7**. Black has one move that does two jobs. Play it.":
      '1.e4 e5 2.Qh5. La dame blanche a l’air agressive, elle **attaque e5** le long de la rangée. 2...Nc6 le défend. 3.Bc4, pour **une attaque rapide sur f7**. Les Noirs ont un coup qui fait deux choses à la fois. Joue-le.',
    "3...g6! **Attacks the queen** AND blocks the diagonal she was using to eye f7. 4.Qf3, and she's on f7 again: Qxf7 would be mate. So Black plays Nf6, **developing and blocking** in one move. White's queen keeps moving. Black keeps developing. **That's the tempo** you're about to learn to take.":
      '3...g6 ! **Attaque la dame** ET bloque la diagonale qu’elle utilisait pour viser f7. 4.Qf3, et elle vise de nouveau f7 : Qxf7 serait mat. Alors les Noirs jouent Nf6, **développent et bloquent** en un seul coup. La dame blanche n’arrête pas de bouger. Les Noirs n’arrêtent pas de se développer. **C’est ce temps-là** que tu vas apprendre à gagner.',
    'Your turn.': 'À toi.',
    'Quiz me': 'Teste-moi',
    'Punish the early queen': 'Punis la dame sortie trop tôt',
    "White's queen came out early and **isn't doing much**. What's Black's best response? Tap it, or play it on the board.":
      'La dame blanche est sortie tôt et **ne fait pas grand-chose**. Quelle est la meilleure réponse des Noirs ? Touche-la ou joue-la sur l’échiquier.',
    "Right. Nf6 **attacks the queen** directly. She has to move again next turn, and you didn't spend a single extra move to make that happen.":
      'Exact. Nf6 **attaque directement la dame**. Elle doit encore bouger au coup suivant, et tu n’as pas dépensé un seul coup de plus pour ça.',
    "b6 is a fine move in general. It ignores **a free shot at the queen**. Nf6 attacks her and forces her to move again. That's a tempo (extra move) you get for nothing.":
      'b6 est un coup correct en général. Mais il ignore **une attaque gratuite sur la dame**. Nf6 l’attaque et l’oblige à bouger encore. C’est un temps (un coup en plus) que tu gagnes pour rien.',
    'Next one.': 'Suivant.',
    "Same idea, different setup. Which move **punishes White's queen**?":
      'Même idée, autre position. Quel coup **punit la dame blanche** ?',
    'Right. Bf5 **develops a piece AND attacks the queen** on d3 at the same time. The g6 pawn guards the bishop, so Qxf5 just loses her. She has to move again.':
      'Exact. Bf5 **développe une pièce ET attaque la dame** d3 en même temps. Le pion g6 protège le fou, donc Qxf5 perd simplement la dame. Elle doit encore bouger.',
    "c6 doesn't do anything about the queen on d3. Bf5 **develops and attacks** in one move. Always look for that combination first.":
      'c6 ne fait rien contre la dame d3. Bf5 **développe et attaque** en un seul coup. Cherche toujours cette combinaison en premier.',
    'Theory check': 'Petit point théorie',
    'Quick theory check. Why is bringing the queen out early **usually a mistake**, even when nothing gets captured?':
      'Petit point théorie. Pourquoi sortir la dame tôt est-il **en général une erreur**, même quand rien n’est pris ?',
    'Moving the queen before move 10 is illegal': 'Bouger la dame avant le 10e coup est illégal',
    'The opponent develops a piece while attacking it, gaining a free move':
      'L’adversaire développe une pièce en l’attaquant et gagne un coup gratuit',
    'The queen is too weak to move safely in the opening':
      'La dame est trop faible pour bouger sans danger dans l’ouverture',
    "Exactly. It's not about danger to the queen itself. It's about **handing your opponent a free developing move**, like you just did twice.":
      'Exactement. Ce n’est pas une question de danger pour la dame elle-même. C’est que tu **offres à ton adversaire un coup de développement gratuit**, comme tu viens de le faire deux fois.',
    'The real problem is **tempo** (a free move): your opponent develops a piece AND attacks your queen in the same move, so you fall behind in development for nothing.':
      'Le vrai problème, c’est le **temps** (un coup gratuit) : ton adversaire développe une pièce ET attaque ta dame dans le même coup, et tu prends du retard dans ton développement pour rien.',
    "White's last move": 'Le dernier coup des Blancs',
    "Look at White's last move: the knight went **from f3 back to g1**. Good move or bad move?":
      'Regarde le dernier coup des Blancs : le cavalier est revenu **de f3 en g1**. Bon ou mauvais coup ?',
    'Bad move': 'Mauvais coup',
    'Good move': 'Bon coup',
    "Bad, for three reasons at once: it **wastes a whole move**, it breaks the \"don't move the same piece twice early\" rule, and it **undoes the one piece of progress** White had made. The knight is back exactly where it started.":
      'Mauvais, pour trois raisons à la fois : il **gaspille un coup entier**, il enfreint la règle « ne pas jouer deux fois la même pièce au début », et il **annule le seul progrès** que les Blancs avaient fait. Le cavalier est revenu exactement à son point de départ.',
    'This is as bad as opening moves get. The knight already reached a good square on f3, and this move **throws that away**. No capture, no threat, no development. Just backwards.':
      'Difficile de faire pire dans l’ouverture. Le cavalier avait déjà atteint une bonne case en f3, et ce coup **gâche tout**. Pas de prise, pas de menace, pas de développement. Juste un pas en arrière.',
    'Develop and attack': 'Développe et attaque',
    'Qh5, **attacking the central pawn** on d5. Which move for Black completely neutralizes this queen move?':
      'Qh5, qui **attaque le pion central** d5. Quel coup des Noirs neutralise complètement ce coup de dame ?',
    'Right. You **attacked the queen while defending the pawn**. Her move now makes no sense.':
      'Exact. Tu as **attaqué la dame tout en défendant le pion**. Son coup n’a maintenant plus aucun sens.',
    'Be6 defends d5. It also blocks your e-pawn and **ignores the queen**. Nf6 defends the pawn AND attacks her.':
      'Be6 défend d5. Mais il bloque aussi ton pion e et **ignore la dame**. Nf6 défend le pion ET l’attaque.',
    'Develop, defend, attack. One move, three jobs.':
      'Développer, défendre, attaquer. Un coup, trois missions.',
    "Black's last move": 'Le dernier coup des Noirs',
    "Last one. Look at Black's last move: the knight went **from c6 to a5**. Good move or bad move?":
      'Dernière. Regarde le dernier coup des Noirs : le cavalier est allé **de c6 en a5**. Bon ou mauvais coup ?',
    'Right. Bad. The knight runs **to the edge**. And it moves **twice** in the opening. **Two principles broken** in one move.':
      'Exact. Mauvais. Le cavalier part **au bord**. Et il bouge **deux fois** dans l’ouverture. **Deux principes enfreints** en un seul coup.',
    "It's bad. The knight runs **to the edge**, where it does little. And it moves **twice** while other pieces sit at home. **Two principles broken.**":
      'C’est mauvais. Le cavalier part **au bord**, où il ne sert pas à grand-chose. Et il bouge **deux fois** pendant que d’autres pièces restent à la maison. **Deux principes enfreints.**',
    'Edge knight, same piece twice. **Spot it, then punish it.**':
      'Cavalier au bord, même pièce deux fois. **Repère-le, puis punis-le.**',
    'You mastered the opening mistakes today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé les erreurs d’ouverture. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 6
  'l2-d6-fork': {
    Fork: 'La fourchette',
    "That's the fork.": 'Ça, c’est la fourchette.',
    "Two targets, one move, **opponent picks which one to lose**. You'll be looking for this every single game now.":
      'Deux cibles, un coup, et **l’adversaire choisit ce qu’il perd**. Désormais, tu chercheras ça dans chaque partie.',
    "**One piece, two targets, one move.** If a single piece attacks two things at once and the opponent can only save one, that's a fork.":
      '**Une pièce, deux cibles, un coup.** Si une seule pièce attaque deux choses à la fois et que l’adversaire ne peut en sauver qu’une, c’est une fourchette.',
    '**One piece, two targets, one move.** Your opponent saves one. **You take the other.**':
      '**Une pièce, deux cibles, un coup.** Ton adversaire en sauve une. **Tu prends l’autre.**',
    "Let's fork!": 'À la fourchette !',
    FORK: 'FOURCHETTE',
    'Knight forks two rooks': 'Le cavalier fourchette deux tours',
    'Find the move that **hits both rooks** at once.':
      'Trouve le coup qui **attaque les deux tours** à la fois.',
    "**Both rooks, one knight.** Black saved one. You ate the other. That's the fork.":
      '**Deux tours, un cavalier.** Les Noirs en ont sauvé une. Tu as mangé l’autre. Ça, c’est la fourchette.',
    'Hold on. A fork is **one piece attacking two targets** at the same time. This move hits one thing, or nothing. Find the knight jump that lands on a square attacking both rooks.':
      'Attends. Une fourchette, c’est **une pièce qui attaque deux cibles** en même temps. Ce coup attaque une seule chose, ou rien. Trouve le saut de cavalier qui atterrit sur une case d’où il attaque les deux tours.',
    'Black saved the f-rook. **Take the other one.**':
      'Les Noirs ont sauvé la tour f. **Prends l’autre.**',
    'Pawn forks two pieces': 'Le pion fourchette deux pièces',
    'Even a pawn can fork. Find the push that **attacks both pieces**.':
      'Même un pion peut faire une fourchette. Trouve l’avance qui **attaque les deux pièces**.',
    'A pawn forked **a knight and a bishop**, then took the bishop. Small piece, same idea: two targets, one move.':
      'Un pion a fait une fourchette sur **un cavalier et un fou**, puis a pris le fou. Petite pièce, même idée : deux cibles, un coup.',
    'Hold on. A fork is **one piece hitting two targets** at once. A pawn attacks diagonally. Find the square where both of its diagonal attacks land on an enemy piece.':
      'Attends. Une fourchette, c’est **une pièce qui frappe deux cibles** à la fois. Un pion attaque en diagonale. Trouve la case d’où ses deux attaques en diagonale tombent sur une pièce adverse.',
    'The knight ran. **Take the bishop.**': 'Le cavalier s’est enfui. **Prends le fou.**',
    'Knight forks king and rook': 'Le cavalier fourchette le roi et la tour',
    'This one **gives check** too. Find the fork.': 'Celle-ci **fait aussi échec**. Trouve la fourchette.',
    'Check first, rook next. When a fork includes **the king**, the other piece is already lost. The king **has to move first**.':
      'D’abord l’échec, ensuite la tour. Quand une fourchette touche **le roi**, l’autre pièce est déjà perdue. Le roi **doit bouger en premier**.',
    "Hold on. A fork hits **two targets at once**. Find a knight move that gives check AND attacks something else valuable. That's what makes it a fork, not just a check.":
      'Attends. Une fourchette frappe **deux cibles à la fois**. Trouve un coup de cavalier qui fait échec ET attaque autre chose de précieux. C’est ça qui en fait une fourchette, et pas un simple échec.',
    'The king moved. **Now take the rook.**': 'Le roi a bougé. **Maintenant, prends la tour.**',
    'Bishop forks rook and knight': 'Le fou fourchette la tour et le cavalier',
    'Bishops fork too. Along diagonals instead of knight jumps. **Find it.**':
      'Les fous font aussi des fourchettes. Sur les diagonales au lieu des sauts de cavalier. **Trouve-la.**',
    'One bishop, two diagonals: **the knight on b7 and the rook on g2**. The rook ran. The knight paid. Same fork, different shape.':
      'Un fou, deux diagonales : **le cavalier b7 et la tour g2**. La tour s’est enfuie. Le cavalier a payé. Même fourchette, autre forme.',
    'Hold on. A fork is **one piece, two targets**. Find the square where your bishop sits on one diagonal to an enemy piece AND on a different diagonal to another.':
      'Attends. Une fourchette, c’est **une pièce, deux cibles**. Trouve la case d’où ton fou vise une pièce adverse sur une diagonale ET une autre sur une autre diagonale.',
    'The rook ran. **Take the knight.**': 'La tour s’est enfuie. **Prends le cavalier.**',
    'Knight forks queen and rook': 'Le cavalier fourchette la dame et la tour',
    'This fork **wins the most material** of the set.':
      'Cette fourchette **gagne le plus de matériel** de toute la série.',
    "**The queen on d8 and the rook on h8**, both hit by one knight. The king couldn't take it: your bishop on b3 guards f7. Black saved the queen. **The rook is yours.**":
      '**La dame d8 et la tour h8**, toutes les deux attaquées par un seul cavalier. Le roi ne pouvait pas le prendre : ton fou b3 protège f7. Les Noirs ont sauvé la dame. **La tour est à toi.**',
    "Hold on. A fork is **one piece attacking two targets** the opponent can't both save. Find the knight move that hits two pieces, and one of them is worth going out of your way for.":
      'Attends. Une fourchette, c’est **une pièce qui attaque deux cibles** que l’adversaire ne peut pas sauver toutes les deux. Trouve le coup de cavalier qui attaque deux pièces, dont une vaut vraiment le détour.',
    'The queen escaped. **Take the rook.**': 'La dame s’est échappée. **Prends la tour.**',
    'Real problem: find the fork': 'Problème réel : trouve la fourchette',
    'Time to shine': 'À toi de briller',
    '**Three real problems.** No labels, no hand-holding. Solve all three and you can call yourself a **fork master**.':
      '**Trois vrais problèmes.** Pas d’étiquettes, pas d’aide. Résous-les tous les trois et la **fourchette n’aura plus de secret pour toi**.',
    "Let's go!": 'C’est parti !',
    '**Find the fork.** Then collect.': '**Trouve la fourchette.** Puis encaisse.',
    'Check plus a hanging bishop. **The king moves, the bishop falls.**':
      'Échec plus un fou en prise. **Le roi bouge, le fou tombe.**',
    'Hold on. Look for a knight jump that **checks the king** and hits something else.':
      'Attends. Cherche un saut de cavalier qui **fait échec au roi** et frappe autre chose.',
    'The king moved. **Take the bishop.**': 'Le roi a bougé. **Prends le fou.**',
    'Busy board. **Find the fork** anyway.': 'Échiquier chargé. **Trouve quand même la fourchette.**',
    "Check and the b7 bishop in one jump. Bxd6 wasn't an option: **your g5 bishop takes the queen**.":
      'Échec et le fou b7 en un seul saut. Bxd6 n’était pas possible : **ton fou g5 prend la dame**.',
    'Hold on. Which knight jump **checks the king**? Look what else it hits.':
      'Attends. Quel saut de cavalier **fait échec au roi** ? Regarde ce qu’il frappe d’autre.',
    'The king stepped aside. **Take the bishop.**': 'Le roi s’est écarté. **Prends le fou.**',
    'Last one. The biggest prize of the day. **Find the fork.**':
      'Dernier. Le plus gros butin du jour. **Trouve la fourchette.**',
    "Check, queen, bishop. **Three targets.** h7 couldn't take: it's **pinned by your queen**. That's a fork master.":
      'Échec, dame, fou. **Trois cibles.** Le pion h7 ne pouvait pas prendre : il est **cloué par ta dame**. Ça, c’est maîtriser la fourchette.',
    'Hold on. Your knight can take a pawn **with check**. Can the h7 pawn really take back?':
      'Attends. Ton cavalier peut prendre un pion **avec échec**. Le pion h7 peut-il vraiment reprendre ?',
    'The king ran. **Take the queen.**': 'Le roi s’est enfui. **Prends la dame.**',
    'You mastered the fork today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la fourchette. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 7 - partija protiv Mie
  'l2-pawny-4-game': {
    'Game vs Mia': 'Partie contre Mia',
    'Game over vs. Mia ({rating})': 'Partie terminée contre Mia ({rating})',
    'Rated 700–950': 'Elo 700–950',
    'Meet Mia': 'Voici Mia',
    "**Mia plays fast and loves tactics.** Leave one piece loose and she'll find it. Today's rating: **{rating}**. Full game, no hints.":
      '**Mia joue vite et adore la tactique.** Laisse une pièce sans défense et elle la trouvera. Elo du jour : **{rating}**. Partie complète, sans indices.',
    Ready: 'On joue !',
    Tactician: 'Tacticienne',
    "Make your first move **whenever you're ready**.": 'Joue ton premier coup **quand tu veux**.',
    "Another real game down. **No puzzles, no hints, just you.** That's the part that counts.":
      'Encore une vraie partie de jouée. **Pas de problèmes, pas d’indices, juste toi.** C’est ça qui compte.',
    'I like sharp positions. Hope you do too.':
      'J’aime les positions tranchantes. J’espère que toi aussi.',
    'Careful. I see forks before I see anything else.':
      'Attention. Je vois les fourchettes avant tout le reste.',
    'Your move took a while. Thinking hard or hoping?':
      'Ton coup a pris du temps. Tu réfléchis fort ou tu pries ?',
    "I'd take that pawn. Then again, I take everything.":
      'Moi, je prendrais ce pion. Mais bon, moi, je prends tout.',
    "Fast is fine. Accurate is better. I'm working on it.":
      'Vite, c’est bien. Juste, c’est mieux. J’y travaille.',
    "Nice. I didn't see that one coming.": 'Joli. Celle-là, je ne l’ai pas vue venir.',
    'One loose piece is all I need.': 'Une pièce sans défense, c’est tout ce qu’il me faut.',
    'I learned what a pin is. I plan to use it on you.':
      'J’ai appris ce qu’est un clouage. Je compte bien l’utiliser contre toi.',
    "You're making me think. I don't love it.": 'Tu m’obliges à réfléchir. Je n’adore pas.',
    'Good game so far. I mean that.': 'Belle partie jusqu’ici. Je le pense vraiment.',
    'You mastered the mia today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as affronté Mia. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 8
  'l2-d7-ladder-mate': {
    'Ladder Mate': 'Le mat de l’escalier',
    "That's the ladder mate.": 'Ça, c’est le mat de l’escalier.',
    'Two rooks, no other pieces needed, no calculation required. **Just the pattern**, repeated until the king runs out of board.':
      'Deux tours, pas besoin d’autres pièces, pas besoin de calcul. **Juste le motif**, répété jusqu’à ce que le roi n’ait plus d’échiquier.',
    'Ladder mate': 'Mat de l’escalier',
    "Two rooks, taking turns. One **checks along the king's row** while the other **guards the row behind**, so the king only has one direction to go. Walk him to the edge, and the last check is mate.":
      'Deux tours, chacune à son tour. L’une **fait échec sur la rangée du roi** pendant que l’autre **garde la rangée derrière**, donc le roi n’a qu’une direction possible. Pousse-le jusqu’au bord, et le dernier échec est mat.',
    "Two rooks take turns. One **checks along the king's row**. The other **guards the row behind**. Walk him to the edge. **The last check is mate.**":
      'Deux tours jouent à tour de rôle. L’une **fait échec sur la rangée du roi**. L’autre **garde la rangée derrière**. Pousse-le jusqu’au bord. **Le dernier échec est mat.**',
    "Let's go": 'C’est parti',
    MATE: 'MAT',
    'Ladder mate: 2 checks, then mate': 'Mat de l’escalier : 2 échecs, puis mat',
    "White to move. Check with the rook that's **aligned with the king's row**.":
      'Les Blancs jouent. Fais échec avec la tour qui est **alignée sur la rangée du roi**.',
    'One row closer to the edge. Same idea again: **the other rook takes its turn**.':
      'Une rangée plus près du bord. Même idée encore : **c’est au tour de l’autre tour**.',
    "He's **out of rows**. One more check and there's nowhere left.":
      'Il n’a **plus de rangées**. Encore un échec et il n’a plus nulle part où aller.',
    WALL: 'MUR',
    CHECK: 'ÉCHEC',
    "**That's the ladder.** Two rooks, taking turns, and the king runs out of board.":
      '**Ça, c’est l’escalier.** Deux tours à tour de rôle, et le roi n’a plus d’échiquier.',
    "Hold on. Check with the rook that's **already lined up** with the king's row. The other rook's job right now is just to **guard the row behind him**.":
      'Attends. Fais échec avec la tour qui est **déjà alignée** sur la rangée du roi. Pour l’instant, le travail de l’autre tour, c’est juste de **garder la rangée derrière lui**.',
    'Ladder mate: 3 checks, then mate': 'Mat de l’escalier : 3 échecs, puis mat',
    'One row further this time. Same pattern. **Find the checking rook.**':
      'Une rangée de plus cette fois. Même motif. **Trouve la tour qui fait échec.**',
    "Up one row. **Other rook's turn.**": 'Une rangée plus haut. **Au tour de l’autre tour.**',
    "Same ladder, **one extra rung**. You'll barely need the hints by the next one.":
      'Même escalier, **avec une marche de plus**. Au prochain, tu n’auras presque plus besoin des indices.',
    "Hold on. Same rule as before: **the rook that's already on the king's row** is the one that checks. The other one just watches the row behind.":
      'Attends. Même règle qu’avant : **la tour qui est déjà sur la rangée du roi** est celle qui fait échec. L’autre surveille juste la rangée derrière.',
    'Ladder mate: 4 checks, then mate': 'Mat de l’escalier : 4 échecs, puis mat',
    'Longest version. Your rooks start **below the king**. Check, he steps up, **other rook checks**. All the way to mate.':
      'La version la plus longue. Tes tours partent **en dessous du roi**. Échec, il monte, **l’autre tour fait échec**. Jusqu’au mat.',
    "Four checks, one pattern, repeated. **That's the whole technique.** You can do this with any two rooks, anywhere on the board.":
      'Quatre échecs, un seul motif, répété. **C’est toute la technique.** Tu peux le faire avec deux tours, n’importe où sur l’échiquier.',
    "Hold on. The rook on the row **right below the king** is your guard. It stays put. **The other rook checks** on the king's row.":
      'Attends. La tour sur la rangée **juste en dessous du roi**, c’est ta sentinelle. Elle ne bouge pas. **L’autre tour fait échec** sur la rangée du roi.',
    'What if Black plays tricky?': 'Et si les Noirs jouent malin ?',
    'Same position as before. This time **Black defends better**. Start the ladder.':
      'Même position qu’avant. Cette fois, **les Noirs défendent mieux**. Lance l’escalier.',
    'The king steps **toward your rook**. Keep going.': 'Le roi va **vers ta tour**. Continue.',
    'Aha! The king **guards h7** now. Check there and he takes your rook. What now?':
      'Aha ! Le roi **protège h7** maintenant. Fais échec là et il prend ta tour. Et maintenant ?',
    "Now the rook is **far enough**. The king is slow, it can't catch it. Back to the ladder.":
      'Maintenant, la tour est **assez loin**. Le roi est lent, il ne peut pas la rattraper. Retour à l’escalier.',
    'One more.': 'Encore un.',
    GUARDED: 'PROTÉGÉE',
    'MOVE ME': 'BOUGE-MOI',
    "Move the rook **along the same rank, as far as possible**, without sharing a file with the other rook. That's the solution!":
      'Déplace la tour **sur la même rangée, le plus loin possible**, sans te retrouver sur la même colonne que l’autre tour. C’est ça, la solution !',
    'Hold on. A check on h7 just hangs the rook. Move it **along its rank, as far away as possible**, without sharing a file with the other rook.':
      'Attends. Un échec en h7 laisse juste la tour en prise. Déplace-la **sur sa rangée, le plus loin possible**, sans te retrouver sur la même colonne que l’autre tour.',
    'FAR AWAY': 'TRÈS LOIN',
    'CHECK HERE': 'ÉCHEC ICI',
    "Well done! You made it even though **Black played the best defense possible**. When the king blocks your check, move the rook **as far away as possible**. Just don't bump into your other rook!":
      'Bravo ! Tu as réussi alors que **les Noirs ont joué la meilleure défense possible**. Quand le roi bloque ton échec, éloigne la tour **le plus loin possible**. Fais juste attention à ne pas percuter ton autre tour !',
    'You mastered the ladder mate today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le mat de l’escalier. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 9
  'l2-d8-opposition-2': {
    'Opposition 2.0: Winning': 'Opposition 2.0 : gagner',
    "That's applied opposition.": 'Ça, c’est l’opposition en pratique.',
    'King in front of the pawn, **take the opposition**, and the defender has to step aside. Get your king to the 6th rank and **the win is yours**.':
      'Le roi devant le pion, **prends l’opposition**, et le défenseur doit s’écarter. Amène ton roi sur la 6e rangée et **la victoire est à toi**.',
    "You already know what opposition is. Now let's **use it to win** a king and pawn endgame: push the defending king aside and walk your pawn home.":
      'Tu sais déjà ce qu’est l’opposition. Maintenant, **utilisons-la pour gagner** une finale roi et pion : écarte le roi qui défend et emmène ton pion jusqu’au bout.',
    'Kings face off with **one square between them**. The side to move has to step aside. **Take the opposition**, and your king walks your pawn home.':
      'Les rois sont face à face avec **une case entre eux**. Le camp qui a le trait doit s’écarter. **Prends l’opposition**, et ton roi emmène ton pion jusqu’au bout.',
    'Quiz me': 'Teste-moi',
    OPPOSITION: 'OPPOSITION',
    'White to move': 'Les Blancs jouent',
    "White to move. White's king **controls the pawn's path** to the promotion square. Black's king isn't anywhere near the action. Winning or drawing?":
      'Les Blancs jouent. Le roi blanc **contrôle le chemin du pion** vers la case de promotion. Le roi noir est loin de l’action. Gain ou nulle ?',
    'White wins': 'Les Blancs gagnent',
    Draw: 'Nulle',
    "Right. When the defending king is this far away, **it doesn't matter who has the move**. White walks the pawn home.":
      'Exact. Quand le roi qui défend est aussi loin, **peu importe qui a le trait**. Les Blancs emmènent le pion jusqu’au bout.',
    "Black's king is **completely out of the picture**. This one wins itself. The real skill comes in the next few questions.":
      'Le roi noir est **complètement hors jeu**. Celle-ci se gagne toute seule. Le vrai savoir-faire arrive dans les questions suivantes.',
    'Next one.': 'Suivant.',
    'Now you play it': 'À toi de jouer',
    'Now you play it. **King first**: grab the promotion square.':
      'À toi de jouer. **D’abord le roi** : prends la case de promotion.',
    '**Kd7.** Your king **guards e8**. He can never get in front of the pawn now.':
      '**Kd7.** Ton roi **protège e8**. Il ne pourra plus jamais se mettre devant le pion.',
    'The pawn walks. **The road is clear.**': 'Le pion avance. **La voie est libre.**',
    GUARDED: 'PROTÉGÉE',
    PATH: 'CHEMIN',
    '**Queen.** King first, pawn second. Every time.':
      '**Dame.** D’abord le roi, ensuite le pion. À chaque fois.',
    "That's legal. The **Queen** is always the strongest choice. **Promote to a Queen.**":
      'C’est légal. La **dame** est toujours le choix le plus fort. **Promeus en dame.**',
    'Hold on. Follow the plan: **opposition first**, then **guard the promotion square**, then push.':
      'Attends. Suis le plan : **d’abord l’opposition**, ensuite **protège la case de promotion**, puis avance.',
    'The 6th rank': 'La 6e rangée',
    "**Look at the diagram.** Whenever your king reaches **the 6th rank in front of your pawn** (the 3rd if you're Black), **you win**. Doesn't matter who's to move. Works for every pawn except the a- and h-pawns.":
      '**Regarde le diagramme.** Dès que ton roi atteint **la 6e rangée devant ton pion** (la 3e si tu joues les Noirs), **tu gagnes**. Peu importe qui a le trait. Ça marche pour tous les pions sauf les pions a et h.',
    "Black's king **sits on the promotion square**. Use the opposition to kick it off, then take that square with your own king. Winning or drawing?":
      'Le roi noir **est sur la case de promotion**. Utilise l’opposition pour l’en chasser, puis prends cette case avec ton propre roi. Gain ou nulle ?',
    'Right. Kc6 takes the opposition, the king **has to step off c8**, and Kb7 takes the square for good. Game over.':
      'Exact. Kc6 prend l’opposition, le roi **doit quitter c8**, et Kb7 prend la case pour de bon. Partie terminée.',
    'Use the opposition to **force the king off the promotion square**. Kc6, the king steps aside, Kb7. The pawn walks in.':
      'Utilise l’opposition pour **chasser le roi de la case de promotion**. Kc6, le roi s’écarte, Kb7. Le pion passe.',
    'Now you play it. **Take the opposition** first.': 'À toi de jouer. D’abord, **prends l’opposition**.',
    '**Opposition.** He has to step off c8.': '**Opposition.** Il doit quitter c8.',
    '**Kb7.** The promotion square **belongs to you**. Now the pawn runs.':
      '**Kb7.** La case de promotion **est à toi**. Maintenant, le pion file.',
    '**Queen.** Opposition first, then the square, then the pawn.':
      '**Dame.** D’abord l’opposition, ensuite la case, puis le pion.',
    'Same position as the demo. **White to move.** Can your king get to the 6th rank? Winning or drawing?':
      'Même position que dans la démo. **Les Blancs jouent.** Ton roi peut-il atteindre la 6e rangée ? Gain ou nulle ?',
    'Right. **Ke6 takes the opposition**, the black king steps aside, and White fights for the promotion square. Just as we learned.':
      'Exact. **Ke6 prend l’opposition**, le roi noir s’écarte, et les Blancs se battent pour la case de promotion. Comme on l’a appris.',
    'White moving first is **good news** here. Ke6 takes the opposition. A king on the 6th rank in front of its pawn wins.':
      'Ici, avoir le trait est **une bonne nouvelle** pour les Blancs. Ke6 prend l’opposition. Un roi sur la 6e rangée devant son pion, ça gagne.',
    'Now you play it. **King first.** Take the opposition.':
      'À toi de jouer. **D’abord le roi.** Prends l’opposition.',
    '**Ke6. Opposition**, and your king is on **the 6th rank**. Winning position.':
      '**Ke6. Opposition**, et ton roi est sur **la 6e rangée**. Position gagnante.',
    '**Kd7.** Your king **guards e8** and the whole road.':
      '**Kd7.** Ton roi **protège e8** et toute la route.',
    'Now the pawn moves. **The king leads, the pawn follows.**':
      'Maintenant, le pion avance. **Le roi ouvre la voie, le pion suit.**',
    '**Queen.** One opposition move decided all of it.':
      '**Dame.** Un seul coup d’opposition a tout décidé.',
    "Last one. The king isn't coming straight down the file this time. **It's coming from the side.** Winning or drawing?":
      'Dernière. Cette fois, le roi n’arrive pas tout droit par la colonne. **Il arrive par le côté.** Gain ou nulle ?',
    "That's right! Just as we learned: **use the opposition to push the king away** and support your pawn to promotion.":
      'C’est ça ! Comme on l’a appris : **utilise l’opposition pour repousser le roi** et accompagne ton pion jusqu’à la promotion.',
    "Take the opposition whenever you can. That's how you **force the king away** from the pawn's promotion square.":
      'Prends l’opposition chaque fois que tu peux. C’est comme ça que tu **éloignes le roi** de la case de promotion du pion.',
    'King in front, **opposition taken**, pawn walks home.':
      'Le roi devant, **l’opposition prise**, le pion arrive au bout.',
    'Now you play it. **Opposition from the side.**': 'À toi de jouer. **Opposition par le côté.**',
    '**Ke6. Opposition**, from the side this time.': '**Ke6. Opposition**, par le côté cette fois.',
    '**Kf7.** Your king **guards e8**. The pawn just keeps marching.':
      '**Kf7.** Ton roi **protège e8**. Le pion n’a plus qu’à avancer.',
    '**Queen.** Same idea, different direction.': '**Dame.** Même idée, autre direction.',
    'King or pawn first?': 'Le roi ou le pion d’abord ?',
    'King first, pawn second': 'D’abord le roi, ensuite le pion',
    'Push the pawn first and it runs ahead **alone**. His king steps in front of it. **Draw.** Your king goes first and clears the road. **The pawn follows.**':
      'Pousse d’abord le pion et il part **tout seul**. Son roi se met devant lui. **Nulle.** Ton roi passe en premier et dégage la route. **Le pion suit.**',
    ALONE: 'SEUL',
    BLOCKED: 'BLOQUÉ',
    'TOO FAR': 'TROP LOIN',
    'Which move **wins**? Tap it, or play it on the board.':
      'Quel coup **gagne** ? Touche-le ou joue-le sur l’échiquier.',
    'e4 (pawn first)': 'e4 (le pion d’abord)',
    'Kd2 (king first)': 'Kd2 (le roi d’abord)',
    'Right. **King first.** Kd2, Ke3, Ke4: your king walks in front of the pawn. Push e4 first and his king blocks it. **Draw.**':
      'Exact. **D’abord le roi.** Kd2, Ke3, Ke4 : ton roi marche devant le pion. Pousse e4 d’abord et son roi le bloque. **Nulle.**',
    'Not that one. **King first.** Push the pawn early and his king plants itself in front of it. **Draw.** Kd2 wins.':
      'Pas celui-là. **D’abord le roi.** Pousse le pion trop tôt et son roi se plante devant. **Nulle.** Kd2 gagne.',
    'Win it': 'Gagne-la',
    'Part 2: Win it': 'Partie 2 : gagne-la',
    "Now you play. **Win this endgame** against a defender that doesn't make mistakes. Queen the pawn and he can't take it: that's the win.":
      'À toi de jouer. **Gagne cette finale** contre un défenseur qui ne fait pas d’erreurs. Fais dame sans qu’il puisse la prendre : c’est gagné.',
    '**King first** into action.': '**D’abord le roi** entre en action.',
    '**Take the opposition** whenever you can.': '**Prends l’opposition** chaque fois que tu peux.',
    '**Take squares.** Reach the 6th rank in front of the pawn.':
      '**Gagne des cases.** Atteins la 6e rangée devant le pion.',
    'Stuck? **Hint** shows the move and why.':
      'Tu bloques ? L’**Indice** te montre le coup et pourquoi.',
    'White to move. The defender plays **the best defense there is**. Lead with the king, not the pawn.':
      'Les Blancs jouent. Le défenseur joue **la meilleure défense possible**. Avance avec le roi, pas avec le pion.',
    '**Winning position!** King on the 6th, in front of the pawn. Now walk it home.':
      '**Position gagnante !** Le roi sur la 6e, devant le pion. Maintenant, emmène-le au bout.',
    '**King first.** The pawn waits. Your king leads the way.':
      '**D’abord le roi.** Le pion attend. Ton roi ouvre la voie.',
    '**King into action.** Push the pawn early and his king blocks it.':
      '**Le roi entre en action.** Pousse le pion trop tôt et son roi le bloque.',
    'Pawn forward. **Your king already cleared the road.**':
      'Le pion avance. **Ton roi a déjà dégagé la route.**',
    '**Good.** The king leads, the pawn follows.': '**Bien.** Le roi ouvre la voie, le pion suit.',
    "**Take squares.** Every step forward is ground he can't have.":
      '**Gagne des cases.** Chaque pas en avant, c’est du terrain qu’il n’aura pas.',
    '**Gain ground.** Aim for the 6th rank in front of the pawn.':
      '**Gagne du terrain.** Vise la 6e rangée devant le pion.',
    '**Keep walking.** Your king in front, his king pushed back.':
      '**Continue d’avancer.** Ton roi devant, le sien repoussé.',
    '**Look for the opposition.** Kings face to face, one square apart, his move.':
      '**Cherche l’opposition.** Les rois face à face, une case entre eux, et c’est à lui de jouer.',
    '**Opposition first.** Make his king give way.': '**D’abord l’opposition.** Oblige son roi à céder.',
    '**Opposition.** His king has to step aside now.':
      '**Opposition.** Maintenant, son roi doit s’écarter.',
    "**You've got the opposition.** Now he's the one who has to give way.":
      '**Tu as l’opposition.** Maintenant, c’est lui qui doit céder.',
    "**Kings face to face, his move.** That's exactly where you want them.":
      '**Les rois face à face, à lui de jouer.** Exactement ce que tu veux.',
    "That's a draw. **The opposition slipped away.** Back to the start. Lead with the king this time.":
      'C’est nulle. **L’opposition t’a échappé.** Retour au début. Cette fois, avance avec le roi.',
    "**Queen.** You won it against the best defense. That's applied opposition.":
      '**Dame.** Tu l’as gagnée contre la meilleure défense. Ça, c’est l’opposition en pratique.',
    'You mastered the opposition today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé l’opposition. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 10
  'l2-d9-development': {
    'Piece Development': 'Le développement des pièces',
    "That's the development order.": 'Voilà l’ordre du développement.',
    "Knights toward the center, bishops where they're aimed, **king safe**, then rooks and queen join **a game that's already set up in your favor**.":
      'Les cavaliers vers le centre, les fous là où ils visent, **le roi à l’abri**, puis les tours et la dame rejoignent **une partie déjà bien partie pour toi**.',
    'Piece development': 'Développement des pièces',
    "Five habits that decide **who's ready to fight first**: knights toward the center, light pieces (bishops/knights) before heavy (rooks/queen) ones, the queen staying home a little longer, and rooks that end up **exactly where they're most useful**.":
      'Cinq habitudes qui décident **qui est prêt à se battre en premier** : les cavaliers vers le centre, les pièces mineures (fous/cavaliers) avant les lourdes (tours/dame), la dame qui reste un peu plus à la maison, et des tours qui finissent **exactement là où elles sont le plus utiles**.',
    '**Knights out first**, toward the center. **Bishops next. Castle.** Then rooks to open files. The queen joins **only with a real reason**.':
      '**D’abord les cavaliers**, vers le centre. **Ensuite les fous. Le roque.** Puis les tours sur les colonnes ouvertes. La dame entre **seulement avec une vraie raison**.',
    "Let's go": 'C’est parti',
    'Develop the knight': 'Développe le cavalier',
    'Develop the knight: **toward the center, not the edge**.':
      'Développe le cavalier : **vers le centre, pas vers le bord**.',
    "**c3 is a central square too.** Start with the other knight this time. You'll see why in a second.":
      '**c3 est aussi une case centrale.** Cette fois, commence par l’autre cavalier. Tu vas vite comprendre pourquoi.',
    "Right. **f3 hits e5 and d4**, and it's one step closer to castling. A knight on the rim is dim: h3 or a3 barely do anything.":
      'Exact. **f3 vise e5 et d4**, et te rapproche du roque. Cavalier au bord, cavalier mort : h3 ou a3 ne servent presque à rien.',
    'Hold on. **Knights want central squares**: f3 and c3 for White, f6 and c6 for Black. The edge of the board is the last place a knight wants to be.':
      'Attends. **Les cavaliers veulent des cases centrales** : f3 et c3 pour les Blancs, f6 et c6 pour les Noirs. Le bord de l’échiquier, c’est le dernier endroit où un cavalier veut être.',
    'Quick check': 'Petite vérification',
    'Quick check. Why do most players develop their **KINGSIDE knight** (f3 for White, f6 for Black) before almost anything else?':
      'Petite vérification. Pourquoi la plupart des joueurs développent-ils leur **cavalier de l’AILE ROI** (f3 pour les Blancs, f6 pour les Noirs) avant presque tout le reste ?',
    "Because it's usually the strongest piece on the board":
      'Parce que c’est en général la pièce la plus forte de l’échiquier',
    'Because it clears the way to castle quickly': 'Parce qu’il libère la voie pour roquer vite',
    'Because the rules require it to move first': 'Parce que les règles l’obligent à bouger en premier',
    "Exactly. Once that knight's off g1 (or g8), **only the bishop stands between your king and castling**. Getting your king safe early is one of the biggest priorities in the opening.":
      'Exactement. Une fois ce cavalier sorti de g1 (ou g8), **il ne reste que le fou entre ton roi et le roque**. Mettre ton roi à l’abri tôt, c’est l’une des grandes priorités de l’ouverture.',
    "The real reason is **castling**. With the knight off its home square, you're one bishop move away from getting your king safe.":
      'La vraie raison, c’est le **roque**. Avec le cavalier sorti de sa case de départ, tu es à un coup de fou de mettre ton roi à l’abri.',
    'Next one.': 'Suivant.',
    Bishops: 'Les fous',
    "Bishops are different from knights. There's **no single \"best square\"**, because it depends on your pawn structure and what opening you're playing. What's usually true: **the KING'S bishop tends to come out first**, because, like the knight, it's also standing between your king and castling.":
      'Les fous, ce n’est pas comme les cavaliers. Il n’y a **pas une seule « meilleure case »**, parce que ça dépend de ta structure de pions et de l’ouverture que tu joues. Ce qui est en général vrai : **le fou du ROI sort plutôt en premier**, parce que, comme le cavalier, il se trouve entre ton roi et le roque.',
    'See an example.': 'Voici un exemple.',
    'See example': 'Voir l’exemple',
    'The Italian Game': 'La partie italienne',
    '**The Italian Game**, 1.e4 e5 2.Nf3 Nc6 3.Bc4: the bishop **aims straight at f7**, and castling is one move away.':
      '**La partie italienne**, 1.e4 e5 2.Nf3 Nc6 3.Bc4 : le fou **vise directement f7**, et le roque est à un coup.',
    'Next example.': 'Exemple suivant.',
    'Next example': 'Exemple suivant',
    'The Ruy Lopez': 'La partie espagnole',
    '**The Ruy Lopez.** White plays 3.Bb5 instead, **pinning the knight on c6**. Different diagonal, same idea: the king\'s bishop leads, and it goes **where it does the most damage in THAT specific position**, not a fixed square you memorize. Both are fine.':
      '**La partie espagnole (Ruy Lopez).** Cette fois, les Blancs jouent 3.Bb5 et **clouent le cavalier c6**. Autre diagonale, même idée : le fou du roi sort en premier, et il va **là où il fait le plus de dégâts DANS CETTE position précise**, pas sur une case fixe apprise par cœur. Les deux sont bons.',
    'White to move': 'Les Blancs jouent',
    "Almost everything is developed. Castling or the bishop first? Let's stick with **what we know is solid for sure**, and we can choose the best square for the bishop later!":
      'Presque tout est développé. Le roque ou le fou d’abord ? Restons sur **ce qu’on sait être solide à coup sûr**, et on choisira la meilleure case pour le fou plus tard !',
    'Right. Castling is a move **we know is bound to happen**. A safe king is what matters most! We can pick a square for the bishop later.':
      'Exact. Le roque, c’est un coup **qu’on jouera de toute façon**. Un roi à l’abri, c’est ce qui compte le plus ! La case du fou, on la choisira plus tard.',
    "Rb1 doesn't accomplish anything here. **Think about the safety of your king.**":
      'Rb1 n’apporte rien ici. **Pense à la sécurité de ton roi.**',
    'Black to move': 'Les Noirs jouent',
    'Black to move. Which is **the better move** here?':
      'Les Noirs jouent. Quel est **le meilleur coup** ici ?',
    "Right. Nf6 **develops a piece toward the center**. Qe7 gets the queen out for no reason, and it **blocks Black's own bishop on f8** from getting out through e7.":
      'Exact. Nf6 **développe une pièce vers le centre**. Qe7 sort la dame sans raison et **bloque le propre fou noir f8**, qui ne peut plus sortir par e7.',
    "Qe7 doesn't threaten anything and **blocks your own bishop's diagonal**. Nf6 is a normal developing move that does real work.":
      'Qe7 ne menace rien et **bloque la diagonale de ton propre fou**. Nf6 est un coup de développement normal qui fait un vrai travail.',
    'Last one.': 'Dernier.',
    'Finish your development': 'Termine ton développement',
    'Both sides are castled. **One light piece is still at home.** Develop it with purpose.':
      'Les deux camps ont roqué. **Une pièce mineure est encore à la maison.** Développe-la avec un but.',
    '**Good move.** Rook to the open file. One **light piece is still at home**. Find it and develop it first.':
      '**Bon coup.** La tour sur la colonne ouverte. Une **pièce mineure est encore à la maison**. Trouve-la et développe-la d’abord.',
    '**Bg5.** Your last light piece is out, and it **pins the f6 knight** to the queen. Now every minor piece is working.':
      '**Bg5.** Ta dernière pièce mineure est sortie, et elle **cloue le cavalier f6** à la dame. Maintenant, toutes les pièces mineures travaillent.',
    'Hold on. Look at your back rank. **One bishop never moved.** Give it a good square.':
      'Attends. Regarde ta première rangée. **Un fou n’a jamais bougé.** Donne-lui une bonne case.',
    'You mastered the development today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le développement. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 11
  'l2-d10-opening-names': {
    'Basic Openings & Names': 'Les ouvertures de base et leurs noms',
    'Five openings, five names.': 'Cinq ouvertures, cinq noms.',
    "You'll see these constantly once you start looking: **the bishop's square, the extra pawn move, the knight count**. Small details, instant recognition.":
      'Tu les verras partout dès que tu commenceras à les chercher : **la case du fou, le coup de pion en plus, le nombre de cavaliers**. De petits détails, une reconnaissance immédiate.',
    'Basic openings & names': 'Ouvertures de base et leurs noms',
    'Five setups **every serious player recognizes on sight**. Learn to name them first. Then we test you.':
      'Cinq schémas que **tout joueur sérieux reconnaît au premier coup d’œil**. Apprends d’abord à les nommer. Ensuite, on te teste.',
    'Same first moves, **very different games**. Five setups every serious player **recognizes on sight**. Learn the names. Then we test you.':
      'Les mêmes premiers coups, **des parties très différentes**. Cinq schémas que tout joueur sérieux **reconnaît au premier coup d’œil**. Apprends les noms. Ensuite, on te teste.',
    'Show me': 'Montre-moi',
    'Italian Game': 'Partie italienne',
    "This is **the Italian Game**. The bishop goes to **c4**, aiming straight at f7, the weakest square in Black's camp. Every serious player knows this setup on sight.":
      'Voici **la partie italienne**. Le fou va en **c4** et vise directement f7, la case la plus faible du camp noir. Tout joueur sérieux reconnaît ce schéma au premier coup d’œil.',
    'Ruy Lopez': 'Partie espagnole',
    "This is **the Ruy Lopez**, or the Spanish. Same first moves. This time the bishop goes to **b5**, attacking the knight that's defending e5. Quieter-looking than the Italian, and **the most respected e4 opening there is**.":
      'Voici **la partie espagnole**, aussi appelée Ruy Lopez. Les mêmes premiers coups. Cette fois, le fou va en **b5** et attaque le cavalier qui défend e5. Plus calme en apparence que l’italienne, c’est **l’ouverture 1.e4 la plus respectée qui soit**.',
    'Scotch Game': 'Partie écossaise',
    'This is **the Scotch Game**. Instead of developing a bishop, White **strikes the center immediately with d4**, usually trading pawns right away and opening the position fast.':
      'Voici **la partie écossaise**. Au lieu de développer un fou, les Blancs **frappent le centre tout de suite avec d4**, échangent en général des pions immédiatement et ouvrent vite la position.',
    'Four Knights Game': 'Partie des quatre cavaliers',
    "This is **the Four Knights Game**, named for exactly what you'd guess. Both sides develop **both knights** before either bishop comes out. Simple, solid, symmetrical.":
      'Voici **la partie des quatre cavaliers**, et le nom dit exactement ce que tu imagines. Les deux camps développent **leurs deux cavaliers** avant de sortir le moindre fou. Simple, solide, symétrique.',
    "King's Gambit": 'Gambit du roi',
    "This is **the King's Gambit**. White **offers a pawn on move two** for faster development and an early attack. The boldest of the five. Rare at the top level now. Every player should still recognize it.":
      'Voici **le gambit du roi**. Les Blancs **offrent un pion dès le deuxième coup** pour se développer plus vite et attaquer tôt. La plus audacieuse des cinq. Rare au plus haut niveau aujourd’hui, mais tout joueur devrait la reconnaître.',
    Quiz: 'Quiz',
    "Five openings, five names, five setups. **Now let's see if they stuck.**":
      'Cinq ouvertures, cinq noms, cinq schémas. **Voyons maintenant si tu les as retenus.**',
    'Quiz me': 'Teste-moi',
    'Name the opening': 'Nomme l’ouverture',
    "What's this opening called?": 'Comment s’appelle cette ouverture ?',
    'Right, **the Ruy Lopez**. Bishop to b5, attacking the defender of e5.':
      'Exact, **la partie espagnole**. Le fou en b5, qui attaque le défenseur de e5.',
    "This is **the Ruy Lopez**. The giveaway is **the bishop on b5**, not c4. It's attacking Black's knight, not aiming at f7.":
      'C’est **la partie espagnole**. L’indice, c’est **le fou en b5**, pas en c4. Il attaque le cavalier noir, il ne vise pas f7.',
    'Next one.': 'Suivante.',
    'And this one?': 'Et celle-ci ?',
    'Right, **the Italian Game**. Bishop on c4, eyeing f7.':
      'Exact, **la partie italienne**. Le fou en c4, qui vise f7.',
    "This is **the Italian Game**. **The bishop on c4** aiming at f7 is the signature. Compare it to the Ruy Lopez's bishop on b5.":
      'C’est **la partie italienne**. **Le fou en c4** qui vise f7, c’est sa signature. Compare-le au fou en b5 de l’espagnole.',
    'This one looks different from the rest. What is it?':
      'Celle-ci ne ressemble pas aux autres. Qu’est-ce que c’est ?',
    "Right, **the King's Gambit**. A pawn offered on move two for speed and attack.":
      'Exact, **le gambit du roi**. Un pion offert au deuxième coup pour la vitesse et l’attaque.',
    "This is **the King's Gambit**. No knight has even moved yet. White's second move is **f4, offering a pawn**.":
      'C’est **le gambit du roi**. Aucun cavalier n’a encore bougé. Le deuxième coup des Blancs, c’est **f4, qui offre un pion**.',
    "What's this setup called?": 'Comment s’appelle ce schéma ?',
    'Right, **the Four Knights Game**. Count them: all four are already out.':
      'Exact, **la partie des quatre cavaliers**. Compte-les : les quatre sont déjà sortis.',
    'This is **the Four Knights Game**. The name is literal: **count the knights** on the board.':
      'C’est **la partie des quatre cavaliers**. Le nom dit tout : **compte les cavaliers** sur l’échiquier.',
    'Last one.': 'Dernière.',
    'Last one. What is this?': 'Dernière. Qu’est-ce que c’est ?',
    'Right, **the Scotch Game**. White strikes the center with d4 instead of developing a bishop first.':
      'Exact, **la partie écossaise**. Les Blancs frappent le centre avec d4 au lieu de développer d’abord un fou.',
    'This is **the Scotch Game**. No bishop has moved. White goes **straight for the center with d4**.':
      'C’est **la partie écossaise**. Aucun fou n’a bougé. Les Blancs vont **droit au centre avec d4**.',
    'Five for five on the names.': 'Cinq sur cinq pour les noms.',
    'Learn it: the Scotch Game': 'Apprends-la : la partie écossaise',
    'Play the Scotch': 'Joue l’écossaise',
    'You know the names. Now learn **one opening for real**: the first **six moves of the Scotch Game**, and why each one is played. Then you play it **from memory**.':
      'Tu connais les noms. Maintenant, apprends **une ouverture pour de vrai** : les **six premiers coups de la partie écossaise**, et pourquoi chacun est joué. Ensuite, tu la joueras **de mémoire**.',
    "Let's play": 'On joue',
    "**One move at a time.** Follow the arrow. I'll play Black.":
      '**Un coup à la fois.** Suis la flèche. Je joue les Noirs.',
    'Not quite. Follow **the Scotch** plan. The arrow shows the move.':
      'Pas tout à fait. Suis le plan de **l’écossaise**. La flèche te montre le coup.',
    "That's an **illegal move**. Follow the Scotch line. Stuck? Tap **Hint**.":
      'C’est un **coup illégal**. Suis la ligne de l’écossaise. Tu bloques ? Appuie sur **Indice**.',
    '**e4** takes a central square and opens lines for the queen and bishop. Black answers **e5**.':
      '**e4** prend une case centrale et ouvre des lignes pour la dame et le fou. Les Noirs répondent **e5**.',
    '**Nf3** develops and attacks e5. Black defends it with **Nc6**.':
      '**Nf3** développe et attaque e5. Les Noirs le défendent avec **Nc6**.',
    "**d4.** That's the Scotch: White hits the center **right away**. Black takes: **exd4**.":
      '**d4.** C’est ça, l’écossaise : les Blancs frappent le centre **tout de suite**. Les Noirs prennent : **exd4**.',
    '**Nxd4** takes back with a piece, now **in the center**. Black brings the bishop to **c5**, aiming at your knight.':
      '**Nxd4** reprend avec une pièce, maintenant **au centre**. Les Noirs amènent le fou en **c5** et visent ton cavalier.',
    '**Nb3** steps away from the attack and **hits the bishop**. Black keeps it safe on **b6**.':
      '**Nb3** s’éloigne de l’attaque et **frappe le fou**. Les Noirs le mettent à l’abri en **b6**.',
    '**Nc3** develops and guards e4. Black develops too: **Nf6** hits e4.':
      '**Nc3** développe et protège e4. Les Noirs se développent aussi : **Nf6** attaque e4.',
    'Six moves of a real opening. **Center first, pieces out, nothing wasted.**':
      'Six coups d’une vraie ouverture. **D’abord le centre, les pièces dehors, rien de gaspillé.**',
    "Now let's see if it stuck. Same line, **from memory**.":
      'Voyons maintenant si tu as retenu. Même ligne, **de mémoire**.',
    'Test yourself: the Scotch Game': 'Teste-toi : la partie écossaise',
    "Same six moves, **from memory**. No arrows. I'll play Black.":
      'Les mêmes six coups, **de mémoire**. Pas de flèches. Je joue les Noirs.',
    'Think back to **the line you just played**.': 'Repense à **la ligne que tu viens de jouer**.',
    '**The Scotch is yours.** Six moves, every one with a reason.':
      '**L’écossaise est à toi.** Six coups, chacun avec sa raison.',
    'You mastered the openings today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé les ouvertures. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 12
  'l2-d11-skewer': {
    Skewer: 'L’enfilade',
    "That's the skewer.": 'Ça, c’est l’enfilade.',
    "**Force the big piece to move, take what's behind it.** Same family as the pin, just pointed the other way.":
      '**Oblige la grosse pièce à bouger, prends ce qu’il y a derrière.** Même famille que le clouage, juste dans l’autre sens.',
    "**The opposite of a pin.** A pin traps the weaker piece in front. A skewer forces **the stronger piece in front to move**. Whatever's standing behind it is next.":
      '**L’inverse du clouage.** Le clouage piège la pièce la plus faible devant. L’enfilade oblige **la pièce la plus forte devant à bouger**. Ce qui se trouve derrière est la suivante.',
    '**The opposite of a pin.** You attack **the stronger piece in front**. It has to move. **Whatever stands behind it falls.**':
      '**L’inverse du clouage.** Tu attaques **la pièce la plus forte devant**. Elle doit bouger. **Ce qui est derrière tombe.**',
    "Let's skewer!": 'À l’enfilade !',
    CHECK: 'ÉCHEC',
    NEXT: 'ENSUITE',
    'Rook skewers king and rook': 'La tour enfile le roi et la tour',
    "His **king** and his **rook** stand on the same file. Check the king. Then see **what's standing behind it**.":
      'Son **roi** et sa **tour** sont sur la même colonne. Fais échec au roi. Puis regarde **ce qui se trouve derrière**.',
    KING: 'ROI',
    ROOK: 'TOUR',
    BEHIND: 'DERRIÈRE',
    SKEWER: 'ENFILADE',
    'TAKE IT': 'PRENDS-LA',
    WON: 'GAGNÉE',
    '**Check.** The king has to leave the a-file. Now look: **his rook was hiding behind him**, and nothing defends it.':
      '**Échec.** Le roi doit quitter la colonne a. Maintenant, regarde : **sa tour se cachait derrière lui**, et rien ne la défend.',
    'The king stepped aside. **Take the rook behind him.**':
      'Le roi s’est écarté. **Prends la tour derrière lui.**',
    "Check first, rook second. **That's a skewer**: the big piece in front has to move, the piece behind it falls.":
      'D’abord l’échec, ensuite la tour. **Ça, c’est une enfilade** : la grosse pièce devant doit bouger, la pièce derrière tombe.',
    "Hold on. Line your rook up with **his king on the a-file**. Check him, and see what's behind.":
      'Attends. Aligne ta tour avec **son roi sur la colonne a**. Fais-lui échec et regarde ce qu’il y a derrière.',
    'Rook skewers king and queen': 'La tour enfile le roi et la dame',
    "Check again. Look **what's behind the king** this time.":
      'Encore un échec. Regarde **ce qu’il y a derrière le roi** cette fois.',
    "Check. His king moved off the rank, and **his queen, his QUEEN**, was sitting right behind it. Now she's yours. **That's about as good as a skewer gets.**":
      'Échec. Son roi a quitté la rangée, et **sa dame, sa DAME**, était juste derrière. Maintenant, elle est à toi. **Difficile de faire une meilleure enfilade.**',
    "Hold on. Same idea as Puzzle 1. Look carefully at **what's lined up behind his king** this time before you decide where to check from.":
      'Attends. Même idée que dans le problème 1. Regarde bien **ce qui est aligné derrière son roi** cette fois avant de choisir d’où faire échec.',
    'The king moved. **Take the queen behind him.**': 'Le roi a bougé. **Prends la dame derrière lui.**',
    'Bishop skewers queen and rook': 'Le fou enfile la dame et la tour',
    "Skewers don't only happen in straight lines. Find this one **on the diagonal**.":
      'Les enfilades ne se font pas qu’en ligne droite. Trouve celle-ci **sur la diagonale**.',
    'Same principle, **different geometry**. His queen was attacked on the diagonal and had to move. **His rook on a8** was right behind her. Rook for bishop: **you win the exchange**.':
      'Même principe, **autre géométrie**. Sa dame a été attaquée sur la diagonale et a dû bouger. **Sa tour a8** était juste derrière. Une tour contre un fou : **tu gagnes la qualité**.',
    "Hold on. This one's **on a diagonal**, not a file or rank. A bishop skewer works exactly the same way, just along the bishop's own lines. Find the square that **lines up his queen and his rook**.":
      'Attends. Celle-ci est **sur une diagonale**, pas sur une colonne ou une rangée. Une enfilade de fou marche exactement pareil, juste sur les lignes du fou. Trouve la case qui **aligne sa dame et sa tour**.',
    'The queen ran to defend. **Take the rook anyway.**':
      'La dame s’est enfuie pour défendre. **Prends quand même la tour.**',
    'Bishop skewer, once again': 'Enfilade de fou, encore une fois',
    'It looks complicated. **The bishop can land an awesome skewer** on the queen and rook. Try to find it!':
      'Ça a l’air compliqué. **Le fou peut réussir une superbe enfilade** sur la dame et la tour. Essaie de la trouver !',
    'Bravo! The bishop **attacked the queen** with **the rook right behind her**. The queen ran. **The rook is yours.**':
      'Bravo ! Le fou **a attaqué la dame** avec **la tour juste derrière elle**. La dame s’est enfuie. **La tour est à toi.**',
    "Wait. Look at the whole board and **the c1 bishop's diagonal**. Can it attack something valuable?":
      'Attends. Regarde tout l’échiquier et **la diagonale du fou c1**. Peut-il attaquer quelque chose de précieux ?',
    'The queen stepped away. **Take the rook behind her.**':
      'La dame s’est écartée. **Prends la tour derrière elle.**',
    'Queen skewer': 'Enfilade de dame',
    'The queen can also be **powerful in a skewer**!': 'La dame aussi peut être **redoutable en enfilade** !',
    "That's it! The queen made **a long journey**: check on the back rank, the king steps aside, **the g8 rook falls**.":
      'C’est ça ! La dame a fait **un long voyage** : échec sur la dernière rangée, le roi s’écarte, **la tour g8 tombe**.',
    "Not quite. I know it's a long way. Try to spot **the queen's longest diagonal**.":
      'Pas tout à fait. Je sais, c’est loin. Essaie de repérer **la plus longue diagonale de la dame**.',
    'The king moved. **Take the rook behind him.**': 'Le roi a bougé. **Prends la tour derrière lui.**',
    'Harder one: find the skewer': 'Plus difficile : trouve l’enfilade',
    'Let me see you': 'Montre-moi ce que tu sais faire',
    '**Two harder ones.** Busy boards, same idea: hit the big piece, **take what stands behind it**.':
      '**Deux plus difficiles.** Des échiquiers chargés, même idée : frappe la grosse pièce, **prends ce qu’il y a derrière**.',
    "Let's go!": 'C’est parti !',
    '**Find the skewer.** Then collect.': '**Trouve l’enfilade.** Puis encaisse.',
    'The queen ran. **The bishop behind her fell.** Same line, two targets.':
      'La dame s’est enfuie. **Le fou derrière elle est tombé.** Même ligne, deux cibles.',
    'Hold on. Look at the **diagonal through f6**. What sits behind the queen?':
      'Attends. Regarde la **diagonale qui passe par f6**. Qu’y a-t-il derrière la dame ?',
    'The queen stepped away. **Take what was behind her.**':
      'La dame s’est écartée. **Prends ce qu’il y avait derrière elle.**',
    'Last one. **Check first.** Then see what was hiding.':
      'Dernier. **D’abord l’échec.** Puis regarde ce qui se cachait.',
    "Check on the 4th rank, the king steps aside, **the knight is yours**. That's a skewer with check.":
      'Échec sur la 4e rangée, le roi s’écarte, **le cavalier est à toi**. Ça, c’est une enfilade avec échec.',
    'Hold on. Which rook check puts the king **in front of another piece**?':
      'Attends. Quel échec de tour place le roi **devant une autre pièce** ?',
    'The king moved. **Take the knight behind it.**': 'Le roi a bougé. **Prends le cavalier derrière lui.**',
    'You mastered the skewer today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé l’enfilade. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 13
  'l2-d12-smothered-mate': {
    'Smothered Mate': 'Le mat étouffé',
    'You smothered him.': 'Tu l’as étouffé.',
    "Two mates you just had to spot, **five you had to build yourself**. Same knight, same idea: **box the king in with its own pieces**, then strike from the one square it can't touch.":
      'Deux mats qu’il suffisait de voir, **cinq que tu as dû construire toi-même**. Même cavalier, même idée : **enferme le roi avec ses propres pièces**, puis frappe depuis la seule case qu’il ne peut pas toucher.',
    'Smothered mate': 'Mat étouffé',
    "The king is **trapped by its own pieces**: no square to run to. A knight delivers the final blow from a square the king can't touch. Watch **how the pattern gets set up**, not just how it ends.":
      'Le roi est **piégé par ses propres pièces** : aucune case où fuir. Un cavalier porte le coup final depuis une case que le roi ne peut pas toucher. Regarde **comment le motif se met en place**, pas seulement comment il se termine.',
    'Find the Mate!': 'Trouve le mat !',
    'Smothered mate in one': 'Mat étouffé en un coup',
    'His king is **boxed in by his own pieces**. Find the knight move that mates.':
      'Son roi est **enfermé par ses propres pièces**. Trouve le coup de cavalier qui mate.',
    'Rook and pawns box him in. **Knight closes it.** Mate.':
      'La tour et les pions l’enferment. **Le cavalier ferme.** Mat.',
    "Not that one. **Only a knight check** works here: he can't block it and has nowhere to run.":
      'Pas celui-là. **Seul un échec de cavalier** marche ici : il ne peut pas s’interposer et n’a nulle part où fuir.',
    'Rook, both pawns, **no escape square left**. Your knight just needs the right square.':
      'La tour, les deux pions, **plus aucune case de fuite**. Ton cavalier n’a besoin que de la bonne case.',
    'Other corner. **Same trap.** Find the mate.': 'Autre coin. **Même piège.** Trouve le mat.',
    '**No square in the corner.** Mate.': '**Aucune case dans le coin.** Mat.',
    "Not that one. Look for **the knight check** from a square he can't take.":
      'Pas celui-là. Cherche **l’échec de cavalier** depuis une case qu’il ne peut pas prendre.',
    'Same trap, other corner. **His knight and pawns** already did the work.':
      'Même piège, autre coin. **Son cavalier et ses pions** ont déjà fait le travail.',
    "Philidor's Legacy": 'Le legs de Philidor',
    "**Philidor's Legacy.** His king isn't smothered yet. **Make it happen**, then mate.":
      '**Le legs de Philidor.** Son roi n’est pas encore étouffé. **Fais en sorte qu’il le soit**, puis mate.',
    '**His own rook just sealed the exit.**': '**Sa propre tour vient de fermer la sortie.**',
    "The queen walks into the rook's capture **on purpose**. Look for a check the king can't take because **your knight's watching that square**.":
      'La dame se jette sous la tour **exprès**. Cherche un échec que le roi ne peut pas prendre parce que **ton cavalier surveille cette case**.',
    "Not yet. A quiet move gives him time. **Start with a check** he can't answer by taking with the king.":
      'Pas encore. Un coup tranquille lui laisse du temps. **Commence par un échec** auquel il ne peut pas répondre en prenant avec le roi.',
    'The rook you forced there is **now in the way**. Same knight move as before.':
      'La tour que tu as forcée à venir là **gêne maintenant**. Même coup de cavalier qu’avant.',
    'Not that one. **His rook now blocks g8.** Finish it with the knight.':
      'Pas celui-là. **Sa tour bloque maintenant g8.** Termine avec le cavalier.',
    "The queen sac wasn't a blunder. **It was the setup.** Mate.":
      'Le sacrifice de dame n’était pas une gaffe. **C’était la préparation.** Mat.',
    "Philidor's Legacy, mirrored": 'Le legs de Philidor, en miroir',
    'Same combination, **other side of the board**. Build the smother, then mate.':
      'Même combinaison, **de l’autre côté de l’échiquier**. Prépare l’étouffement, puis mate.',
    'Same trick, same result: **his rook boxed him in.**':
      'Même astuce, même résultat : **sa tour l’a enfermé.**',
    'Same idea as last time, other side of the board. **Which check can the king not take?**':
      'Même idée que la dernière fois, de l’autre côté de l’échiquier. **Quel échec le roi ne peut-il pas prendre ?**',
    "Not yet. **Start with a check** he can't answer by taking with the king.":
      'Pas encore. **Commence par un échec** auquel il ne peut pas répondre en prenant avec le roi.',
    'The knight that **guarded the queen** now delivers the mate.':
      'Le cavalier qui **protégeait la dame** donne maintenant le mat.',
    'Not that one. **His rook now blocks b8.** Finish it with the knight.':
      'Pas celui-là. **Sa tour bloque maintenant b8.** Termine avec le cavalier.',
    "Twice in a row. **That's the pattern, not a coincidence.** Mate.":
      'Deux fois de suite. **C’est le motif, pas une coïncidence.** Mat.',
    'Smothered mate in two': 'Mat étouffé en deux coups',
    'Part 2: Real games': 'Partie 2 : vraies parties',
    'Now for **positions from real games**. Find the mate. **Play like a real chess player.**':
      'Place maintenant à des **positions tirées de vraies parties**. Trouve le mat. **Joue comme en vraie partie.**',
    "Let's go": 'C’est parti',
    "White to move. His king's **almost smothered already**. Find the sacrifice that finishes the job.":
      'Les Blancs jouent. Son roi est **déjà presque étouffé**. Trouve le sacrifice qui termine le travail.',
    '**His queen took the bait** and now blocks h7. His own pieces fill every square around him.':
      '**Sa dame a mordu à l’appât** et bloque maintenant h7. Ses propres pièces occupent toutes les cases autour de lui.',
    "Your knight on g5 **guards h7**. A check there can't be answered by the king.":
      'Ton cavalier g5 **protège h7**. Le roi ne peut pas répondre à un échec là.',
    "Not yet. **Start with a check.** Look at h7: who's guarding it?":
      'Pas encore. **Commence par un échec.** Regarde h7 : qui la protège ?',
    'Same target square as **the very first example**.': 'Même case cible que dans **le tout premier exemple**.',
    'Not that one. **Every square around his king is full.** One knight check finishes it.':
      'Pas celui-là. **Toutes les cases autour de son roi sont occupées.** Un échec de cavalier termine tout.',
    'Queen sac, queen recapture, **smothered**. Mate.':
      'Sacrifice de dame, la dame reprend, **étouffé**. Mat.',
    'Smothered mate in two, as Black': 'Mat étouffé en deux coups, avec les Noirs',
    "This time **you're Black**. White's king is tucked in the corner behind his own pawns. Find the mate.":
      'Cette fois, **tu joues les Noirs**. Le roi blanc est rangé dans le coin derrière ses propres pions. Trouve le mat.',
    '**His rook had to take.** Now it blocks g1.': '**Sa tour a dû prendre.** Maintenant, elle bloque g1.',
    'Your knight on h3 covers a key square next to his king. **Check him there with the queen.**':
      'Ton cavalier h3 contrôle une case clé à côté de son roi. **Fais-lui échec là avec la dame.**',
    "Not yet. **Start with a check** his king can't answer by taking.":
      'Pas encore. **Commence par un échec** auquel son roi ne peut pas répondre en prenant.',
    'Rook, pawns, no exits left. **One knight check.**':
      'Tour, pions, plus aucune sortie. **Un échec de cavalier.**',
    'Not that one. **Every square around his king is full.** Check with the knight.':
      'Pas celui-là. **Toutes les cases autour de son roi sont occupées.** Fais échec avec le cavalier.',
    "Philidor's Legacy, **from Black's side**. Mate.": 'Le legs de Philidor, **côté Noirs**. Mat.',
    'Smothered mate with a rook sac': 'Mat étouffé avec un sacrifice de tour',
    'Black to move. No queen this time. **A rook does the sacrificing.**':
      'Les Noirs jouent. Pas de dame cette fois. **C’est une tour qui se sacrifie.**',
    "**His knight had to take.** Now it's plugging h2, his king's last exit.":
      '**Son cavalier a dû prendre.** Maintenant, il bouche h2, la dernière sortie de son roi.',
    "Your bishop on b8 **covers h2** from across the board. Check there, and the king can't take.":
      'Ton fou b8 **contrôle h2** depuis l’autre bout de l’échiquier. Fais échec là, et le roi ne peut pas prendre.',
    'Not yet. Look at h2. **Your bishop on b8 is watching it.**':
      'Pas encore. Regarde h2. **Ton fou b8 la surveille.**',
    'Rook on g1, pawn on g2, knight on h2. **Find the knight check.**':
      'Tour en g1, pion en g2, cavalier en h2. **Trouve l’échec de cavalier.**',
    "Not that one. **Find the knight check** he can't capture.":
      'Pas celui-là. **Trouve l’échec de cavalier** qu’il ne peut pas prendre.',
    "That's check, and his bishop on e3 takes it. **Find the knight check he can't capture.**":
      'C’est échec, mais son fou e3 le prend. **Trouve l’échec de cavalier qu’il ne peut pas prendre.**',
    '**A rook sac and a long bishop** set it up. Knight finishes. Mate.':
      '**Un sacrifice de tour et un fou à longue portée** l’ont préparé. Le cavalier termine. Mat.',
    'You mastered the smothered mate today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le mat étouffé. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 14 - partija protiv Alexa
  'l2-pawny-5-game': {
    'Game vs Alex': 'Partie contre Alex',
    'Game over vs. Alex ({rating})': 'Partie terminée contre Alex ({rating})',
    'Rated 950–1150': 'Elo 950–1150',
    'Meet Alex': 'Voici Alex',
    "**Alex plays solid and waits for your mistakes.** No cheap tricks. Today's rating: **{rating}**. Full game, no hints. Use everything you've learned since.":
      '**Alex joue solide et attend tes erreurs.** Pas de pièges faciles. Elo du jour : **{rating}**. Partie complète, sans indices. Utilise tout ce que tu as appris depuis.',
    Ready: 'On joue !',
    Positional: 'Positionnel',
    "Make your first move **whenever you're ready**.": 'Joue ton premier coup **quand tu veux**.',
    "Another real game down. **No puzzles, no hints, just you.** That's the part that counts.":
      'Encore une vraie partie de jouée. **Pas de problèmes, pas d’indices, juste toi.** C’est ça qui compte.',
    "No rush. I'll wait for your mistake.": 'Rien ne presse. J’attendrai ton erreur.',
    "Solid position. Let's see who blinks first.": 'Position solide. Voyons qui cligne des yeux en premier.',
    'Every pawn counts in my games.': 'Dans mes parties, chaque pion compte.',
    "I'd rather be slow than sorry.": 'Mieux vaut lent que désolé.',
    'You attacked. I defended. Your turn again.': 'Tu as attaqué. J’ai défendu. À toi de nouveau.',
    'Endgames are where I win. Just saying.': 'C’est en finale que je gagne. Je dis ça, je dis rien.',
    "That move made sense. I'm almost annoyed.": 'Ce coup était logique. Ça m’agace presque.',
    'I counted the material twice. Still close.': 'J’ai compté le matériel deux fois. C’est toujours serré.',
    'Patience wins more games than brilliance.': 'La patience gagne plus de parties que le génie.',
    'Good game. Keep it clean.': 'Belle partie. Continue à jouer proprement.',
    'You mastered the alex today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as affronté Alex. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 15
  'l2-d13-decoy': {
    'Decoy: The Outside Passed Pawn': 'Le leurre : le pion passé éloigné',
    "You don't need a bigger army.": 'Pas besoin d’une plus grosse armée.',
    'Five positions, same idea every time: **a pawn far from home is a job for the enemy king**, not yours. Send it, and **go get what it leaves behind**.':
      'Cinq positions, la même idée à chaque fois : **un pion loin de chez lui, c’est du travail pour le roi adverse**, pas pour le tien. Envoie-le, et **va chercher ce qu’il laisse derrière**.',
    'Decoy!': 'Leurre !',
    "A pawn far from the action, with nothing left to stop it, is **worth more than it looks**. It doesn't win by promoting. **It wins by pulling the enemy king away** from everything else. Watch what happens while he's gone.":
      'Un pion loin de l’action, que plus rien n’arrête, **vaut plus qu’il n’y paraît**. Il ne gagne pas en étant promu. **Il gagne en attirant le roi adverse loin** de tout le reste. Regarde ce qui se passe pendant son absence.',
    Start: 'Commencer',
    'Win or draw?': 'Gain ou nulle ?',
    'Black to move. What do you think? **Win or draw?**':
      'Les Noirs jouent. Qu’en penses-tu ? **Gain ou nulle ?**',
    Win: 'Gain',
    Draw: 'Nulle',
    'Look at **the a-pawn**. Nobody can stop it except the black king.':
      'Regarde **le pion a**. Personne ne peut l’arrêter à part le roi noir.',
    DECOY: 'LEURRE',
    PRIZE: 'BUTIN',
    "True. The black king can catch it. Here we're learning what **a decoy** really means: even after he catches it, **we still have a prize on the other side** that secures the win!":
      'C’est vrai, le roi noir peut le rattraper. Ici, on apprend ce que veut vraiment dire **un leurre** : même après l’avoir rattrapé, **il nous reste un butin de l’autre côté** qui assure la victoire !',
    "Even if he catches the pawn, it's not a draw. **That's the magic of a decoy!** It acts as bait, sacrificed for a much bigger win!":
      'Même s’il rattrape le pion, ce n’est pas nulle. **C’est toute la magie du leurre !** Il sert d’appât, sacrifié pour un gain bien plus gros !',
    'Your move': 'À toi',
    '1...Kd6. **The king has to chase the pawn**, or it will promote to a queen. Your move.':
      '1...Kd6. **Le roi doit courir après le pion**, sinon il fera dame. À toi.',
    '**Decoy!** It lures the king in and acts like a magnet, giving your king **a clear and easy path**.':
      '**Leurre !** Il attire le roi comme un aimant et ouvre à ton roi **un chemin libre et facile**.',
    'His king is busy on the queenside. **Yours heads the other way.**':
      'Son roi est occupé sur l’aile dame. **Le tien part de l’autre côté.**',
    'Every step he takes toward the a-pawn is **a step away from g5**.':
      'Chaque pas qu’il fait vers le pion a, c’est **un pas de plus loin de g5**.',
    'Go get the prize.': 'Va chercher le butin.',
    "The decoy pawn **sacrificed itself** for the greater good! Now the pawn on the kingside falls, and with the king's support, **it's smooth sailing toward promotion**.":
      'Le pion leurre **s’est sacrifié** pour la bonne cause ! Maintenant, le pion de l’aile roi tombe, et avec l’appui du roi, **la route vers la promotion est toute tracée**.',
    "Let's play it out **all the way to the queen**.": 'Jouons-la **jusqu’à la dame**.',
    '**Queen.** The decoy pawn did its job.': '**Dame.** Le pion leurre a fait son travail.',
    'Do you see **a decoy pawn** anywhere now? It looks like everything on the kingside is completely locked up. What do you think about this position?':
      'Tu vois **un pion leurre** quelque part maintenant ? On dirait que tout est complètement bloqué sur l’aile roi. Que penses-tu de cette position ?',
    'Look for a pawn **far from everything else**. Is there one?':
      'Cherche un pion **loin de tout le reste**. Y en a-t-il un ?',
    "That's right! You can try various tricks. Even if you lose the pawn, **you'll hold the draw using the opposition**.":
      'C’est ça ! Tu peux tenter différentes astuces. Même si tu perds le pion, **tu tiendras la nulle grâce à l’opposition**.',
    "No, nobody can break through here, and **we don't have a decoy pawn** to drag the king to the other side so we can capture this pawn.":
      'Non, personne ne peut percer ici, et **on n’a pas de pion leurre** pour attirer le roi de l’autre côté et prendre ce pion.',
    'Who wins?': 'Qui gagne ?',
    'Who do you think wins? **White, or is it a draw?**':
      'D’après toi, qui gagne ? **Les Blancs, ou c’est nulle ?**',
    'White wins': 'Les Blancs gagnent',
    'Which pawn is **far from everything else**?': 'Quel pion est **loin de tout le reste** ?',
    "Yes, **there's a decoy**, and White will win the game! Just like we saw earlier.":
      'Oui, **il y a un leurre**, et les Blancs vont gagner la partie ! Comme on l’a vu tout à l’heure.',
    "Nope, this is a winning position! It's won by **luring the Black king toward the decoy pawn**, allowing us to pick up the prize on the other side.":
      'Non, c’est une position gagnante ! On la gagne en **attirant le roi noir vers le pion leurre**, ce qui nous permet de ramasser le butin de l’autre côté.',
    "Let's prove it.": 'Prouvons-le.',
    "**Opposition** and control of key central squares! Black's king must keep an eye on the h-pawn, otherwise it will promote to a queen.":
      '**Opposition** et contrôle des cases centrales clés ! Le roi noir doit surveiller le pion h, sinon il fera dame.',
    'Head for the prize.': 'Fonce vers le butin.',
    'White gets closer to the prize while **Black stays stretched thin**.':
      'Les Blancs se rapprochent du butin pendant que **les Noirs sont débordés**.',
    'Take it.': 'Prends-le.',
    "...and from here, **it's a smooth path to promoting a queen**!":
      '...et à partir d’ici, **la route vers la dame est toute tracée** !',
    '**Queen.** He ate the bait. You got the queen.': '**Dame.** Il a mordu à l’appât. Tu as eu la dame.',
    'What kind of position is this?': 'Quel genre de position est-ce ?',
    '**The a-pawn** has no black pawn anywhere near it.': '**Le pion a** n’a aucun pion noir près de lui.',
    "That's right! You've already mastered the decoy: **you spot the bait and know you're winning**. Bravo!":
      'C’est ça ! Tu maîtrises déjà le leurre : **tu repères l’appât et tu sais que tu gagnes**. Bravo !',
    "You have a decoy. **Use it to win the game**, just like in the previous examples. It's the exact same principle!":
      'Tu as un leurre. **Utilise-le pour gagner la partie**, comme dans les exemples précédents. C’est exactement le même principe !',
    "Let's prove it. King first.": 'Prouvons-le. D’abord le roi.',
    "Don't forget: it's crucial to **put your king on the best possible square first**! You can always push the decoy pawn later.":
      'N’oublie pas : il est essentiel de **mettre d’abord ton roi sur la meilleure case possible** ! Tu pourras toujours pousser le pion leurre plus tard.',
    'Keep walking.': 'Continue d’avancer.',
    'Your king **stays one step ahead** of his.': 'Ton roi **garde un pas d’avance** sur le sien.',
    'One more king move.': 'Encore un coup de roi.',
    "Now that the king is on the ideal square, **it's time to think about the decoy!**":
      'Maintenant que le roi est sur la case idéale, **c’est le moment de penser au leurre !**',
    'Now the pawn.': 'Maintenant, le pion.',
    'The decoy **starts its march**.': 'Le leurre **se met en marche**.',
    'Keep pushing.': 'Continue de pousser.',
    '**And here it is: the decoy in action!**': '**Et le voilà : le leurre en action !**',
    'His king went after the pawn. **Your king goes after everything else.**':
      'Son roi est parti après le pion. **Ton roi part chercher tout le reste.**',
    'Thanks to the decoy pawn, **we gained crucial space**. Now we capture the key pawns, promote to a queen, and secure the victory!':
      'Grâce au pion leurre, **on a gagné un espace décisif**. Maintenant, on prend les pions clés, on fait dame et on assure la victoire !',
    '**Queen.** One pawn sacrificed, one queen made.': '**Dame.** Un pion sacrifié, une dame obtenue.',
    'White to play': 'Les Blancs jouent',
    "One final example. You've got the hang of this. White to play: **draw, or White wins?**":
      'Un dernier exemple. Tu as pris le coup de main. Les Blancs jouent : **nulle, ou les Blancs gagnent ?**',
    'Four pawns against three. **Which pawn has no opponent on its side of the board?**':
      'Quatre pions contre trois. **Quel pion n’a pas d’adversaire de son côté de l’échiquier ?**',
    "That's right! White wins, and **it's all thanks to the decoy pawn**. The Black king is forced to chase it, leaving **all the kingside pawns wide open** for taking!":
      'C’est ça ! Les Blancs gagnent, et **c’est entièrement grâce au pion leurre**. Le roi noir est obligé de lui courir après, et laisse **tous les pions de l’aile roi sans défense**, à prendre !',
    'Remember, the decoy is the one that gets sacrificed to decide the game, leaving **your king completely free** to sweep up all the pawns on the kingside!':
      'Souviens-toi : le leurre, c’est celui qu’on sacrifie pour décider la partie, ce qui laisse **ton roi totalement libre** de ramasser tous les pions de l’aile roi !',
    'You mastered the decoy today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le leurre. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 16
  'l2-d14-hangs': {
    'Hangs or Safe?': 'En prise ou en sécurité ?',
    'The habit is the win.': 'C’est l’habitude qui fait gagner.',
    'Five moves, one question every time: **what does this actually leave behind?** Ask it before you play, not after.':
      'Cinq coups, une question à chaque fois : **qu’est-ce que ce coup laisse derrière lui ?** Pose-la avant de jouer, pas après.',
    'Hangs / Safe': 'En prise / Sûr',
    "Does this move hang anything? Let's play Hangs / Safe!":
      'Ce coup laisse-t-il quelque chose en prise ? On joue à « En prise / Sûr » !',
    "Before you play a move, ask one question: **what am I attacking, and what am I leaving behind?** Five positions, five candidate moves. Some are fine, some aren't. **Find out which is which** before your opponent does.":
      'Avant de jouer un coup, pose-toi une question : **qu’est-ce que j’attaque, et qu’est-ce que je laisse derrière moi ?** Cinq positions, cinq coups candidats. Certains sont bons, d’autres non. **Trouve lesquels** avant ton adversaire.',
    Start: 'Commencer',
    'Candidate move: Nd5': 'Coup candidat : Nd5',
    '**Nd5.** Before you play it: **does it hang anything?**':
      '**Nd5.** Avant de le jouer : **laisse-t-il quelque chose en prise ?**',
    Hangs: 'En prise',
    Safe: 'Sûr',
    'What was the knight on c3 **doing before it moved**?': 'Que faisait le cavalier c3 **avant de bouger** ?',
    'Right. **Hangs.** The knight on c3 was **the only thing defending e4**. Now Black just takes it: Nxe4.':
      'Exact. **En prise.** Le cavalier c3 était **le seul à défendre e4**. Maintenant, les Noirs le prennent tout simplement : Nxe4.',
    "It's not safe. That knight was **the only defender of the pawn on e4**. Try to spot it on the board and **mark the undefended piece**. Everything gets much clearer once you see it.":
      'Ce n’est pas sûr. Ce cavalier était **le seul défenseur du pion e4**. Essaie de le repérer sur l’échiquier et **marque la pièce sans défense**. Tout devient bien plus clair quand tu le vois.',
    'Find what hangs': 'Trouve ce qui est en prise',
    "**Mark the piece** that's left hanging. **Right-click** it on desktop or tap it on mobile.":
      '**Marque la pièce** qui reste en prise. Fais un **clic droit** dessus sur ordinateur ou touche-la sur mobile.',
    'Which of your pieces did the knight **stop protecting**?':
      'Laquelle de tes pièces le cavalier **a-t-il cessé de protéger** ?',
    "That's it. **One pawn, gone for nothing.**": 'C’est ça. **Un pion perdu pour rien.**',
    "When we move the knight, **the pawn is left undefended**. That's the whole philosophy!":
      'Quand on bouge le cavalier, **le pion reste sans défense**. C’est toute la philosophie !',
    'Candidate move: Ne4': 'Coup candidat : Ne4',
    '**Ne4.** Before you play it: **does it hang anything?**':
      '**Ne4.** Avant de le jouer : **laisse-t-il quelque chose en prise ?**',
    'The knight on d2 was covering **one square that matters a lot** right now. Which one?':
      'Le cavalier d2 couvrait **une case qui compte beaucoup** en ce moment. Laquelle ?',
    "Right. **Hangs.** That knight was **the only defender of your bishop on c4**. Bxc4 next and it's just gone.":
      'Exact. **En prise.** Ce cavalier était **le seul défenseur de ton fou c4**. Bxc4 ensuite, et il disparaît.',
    'Nope! Try to locate the hanging piece and mark it. P.S. **The knight is the only defender of your bishop!**':
      'Non ! Essaie de trouver la pièce en prise et marque-la. P.-S. : **le cavalier est le seul défenseur de ton fou !**',
    'Which piece **lost its only defender**?': 'Quelle pièce **a perdu son seul défenseur** ?',
    "**A whole bishop**, for a knight hop that didn't even threaten anything.":
      '**Un fou entier**, pour un saut de cavalier qui ne menaçait même rien.',
    "Moving the knight leaves **the bishop totally undefended**. That's the whole story!":
      'Bouger le cavalier laisse **le fou complètement sans défense**. Toute l’histoire est là !',
    'Candidate move: Bc4': 'Coup candidat : Bc4',
    '**Bc4.** Before you play it: **does it hang anything?**':
      '**Bc4.** Avant de le jouer : **laisse-t-il quelque chose en prise ?**',
    '**Count.** How many black pieces attack c4? How many white pieces defend it?':
      '**Compte.** Combien de pièces noires attaquent c4 ? Combien de pièces blanches la défendent ?',
    "Right. **Safe.** One attacker (the knight), one defender (your b3 pawn). If he takes, you recapture and **it's an even trade**. That's not a blunder, that's just chess.":
      'Exact. **Sûr.** Un attaquant (le cavalier), un défenseur (ton pion b3). S’il prend, tu reprends et **c’est un échange égal**. Ce n’est pas une gaffe, ce sont juste les échecs.',
    "No, the piece isn't hanging. **Look at what's defending it!** It's right next to it, so it's practically a trade.":
      'Non, la pièce n’est pas en prise. **Regarde ce qui la défend !** C’est juste à côté, donc c’est pratiquement un échange.',
    'Your move!': 'À toi !',
    'He takes on c4. **Take back.**': 'Il prend en c4. **Reprends.**',
    '**Bravo!** Even trade, nothing hangs.': '**Bravo !** Échange égal, rien en prise.',
    'Not that one. **Recapture on c4.** That keeps the trade even.':
      'Pas celui-là. **Reprends en c4.** Comme ça, l’échange reste égal.',
    'Candidate move: Qh3': 'Coup candidat : Qh3',
    '**Qh3.** Before you play it: **does it hang anything?**':
      '**Qh3.** Avant de le jouer : **laisse-t-il quelque chose en prise ?**',
    "Your queen was **the only thing covering the back rank**. What's sitting on the d-file, aimed right at your king?":
      'Ta dame était **la seule à couvrir la dernière rangée**. Qu’y a-t-il sur la colonne d, pointé droit sur ton roi ?',
    "Right. **Hangs**, and it's the worst kind: **Rd1 is mate.** Your own pawns on f2, g2 and h2 box your king in, and nothing's left to block or capture on the back rank.":
      'Exact. **En prise**, et du pire genre : **Rd1 est mat.** Tes propres pions f2, g2 et h2 enferment ton roi, et plus rien ne peut s’interposer ou prendre sur la dernière rangée.',
    "Oh, not safe at all. In fact, **you're done in one move!** That's a back-rank mate.":
      'Oh, pas sûr du tout. En fait, **c’est fini en un coup !** C’est un mat du couloir.',
    "**Mark what's in danger**: your king, or the mate square. **Right-click** on desktop, tap on mobile. Or just **play Black's move**.":
      '**Marque ce qui est en danger** : ton roi, ou la case du mat. **Clic droit** sur ordinateur, toucher sur mobile. Ou alors **joue simplement le coup des Noirs**.',
    "It's not a pawn or a piece this time. **What's the most valuable thing on the board?**":
      'Cette fois, ce n’est ni un pion ni une pièce. **Qu’est-ce qui a le plus de valeur sur l’échiquier ?**',
    "That's the one habit that matters more than any other: **check the back rank before every quiet move.**":
      'C’est l’habitude qui compte plus que toutes les autres : **vérifie ta dernière rangée avant chaque coup tranquille.**',
    "Nope. **Your king** is the one in danger. Rd1 and it's mate.":
      'Non. C’est **ton roi** qui est en danger. Rd1 et c’est mat.',
    'Candidate move: Rbe8': 'Coup candidat : Rbe8',
    '**Rbe8.** Before you play it: **does it hang anything?**':
      '**Rbe8.** Avant de le jouer : **laisse-t-il quelque chose en prise ?**',
    "**Never leave your pieces undefended**, just like that key pawn that's about to be left alone.":
      '**Ne laisse jamais tes pièces sans défense**, comme ce pion clé qui va se retrouver tout seul.',
    'Right. If Black moves the rook, **that important b7 pawn is lost**. Always stay alert to threats!':
      'Exact. Si les Noirs bougent la tour, **cet important pion b7 est perdu**. Reste toujours attentif aux menaces !',
    "Not safe. The rook on b8 was **the only defender of b7**, and White's queen is already looking at it.":
      'Pas sûr. La tour b8 était **le seul défenseur de b7**, et la dame blanche le vise déjà.',
    "Follow **White's queen** along the diagonal.": 'Suis la **dame blanche** le long de la diagonale.',
    '**Free pawns** are the ones worth checking twice. You got this!':
      'Les **pions gratuits**, ce sont ceux qu’il vaut la peine de vérifier deux fois. Tu vas y arriver !',
    "Take a look at what **White's queen** is attacking diagonally, and it'll be much easier to see. Try again.":
      'Regarde ce que la **dame blanche** attaque en diagonale, et ce sera beaucoup plus facile à voir. Réessaie.',
    'You mastered the hang check today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la vérification des pièces en prise. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 17
  'l2-d15-opening-traps': {
    'Opening Trap Checkmates': 'Les mats pièges de l’ouverture',
    'Now you know the trap.': 'Maintenant, tu connais le piège.',
    "Three games, three quick mates, and every one came from **a move that looked completely normal**. That's the lesson: **normal isn't always safe.**":
      'Trois parties, trois mats rapides, et chacun est venu d’**un coup qui avait l’air tout à fait normal**. Voilà la leçon : **normal ne veut pas toujours dire sûr.**',
    "Three famous games, three quick checkmates. Each one grew out of **a trap in the opening**. Watch how it happens, move by move. Then, right before the finish, **it's your move**.":
      'Trois parties célèbres, trois échecs et mats rapides. Chacun est né d’**un piège dans l’ouverture**. Regarde comment ça se passe, coup par coup. Puis, juste avant la fin, **c’est à toi de jouer**.',
    'Watch & Solve': 'Regarde et résous',
    '**Game 1 of 3: the Caro-Kann trap.** Center pawn. It opens lines for the bishop and queen. A standard, strong start.':
      '**Partie 1 sur 3 : le piège de la Caro-Kann.** Pion au centre. Il ouvre des lignes pour le fou et la dame. Un début classique et solide.',
    'Next move': 'Coup suivant',
    '**The Caro-Kann.** Solid. It prepares ...d5 without boxing in the light-squared bishop.':
      '**La Caro-Kann.** Solide. Elle prépare ...d5 sans enfermer le fou de cases blanches.',
    'White claims **the full center**.': 'Les Blancs prennent **tout le centre**.',
    'Black challenges it right away. **Main line.**': 'Les Noirs le contestent tout de suite. **Ligne principale.**',
    'Defends e4 and develops a piece. Natural.': 'Défend e4 et développe une pièce. Naturel.',
    'A trade in the center. **Completely normal** Caro-Kann.':
      'Un échange au centre. Une Caro-Kann **tout à fait normale**.',
    'Recaptures. The knight lands **in the middle of the board**.':
      'Reprise. Le cavalier atterrit **au milieu de l’échiquier**.',
    'Looks like ordinary development. It quietly takes **d7, a square the king will need later**.':
      'Ça ressemble à un développement ordinaire. Mais il prend discrètement **d7, une case dont le roi aura besoin plus tard**.',
    "Quiet-looking. This is the real threat: once the knight leaves e4, **the queen stares straight down the e-file** at Black's king. Black won't see it coming.":
      'Ça a l’air calme. Voilà la vraie menace : dès que le cavalier quitte e4, **la dame vise tout droit le long de la colonne e** le roi noir. Les Noirs ne le verront pas venir.',
    '**The blunder.** Developing the other knight looks completely natural. It does nothing about the threat: **d7 is still blocked**, so the king has no square to run to.':
      '**La gaffe.** Développer l’autre cavalier a l’air tout à fait naturel. Mais ça ne fait rien contre la menace : **d7 est toujours bloquée**, donc le roi n’a aucune case où fuir.',
    'Your move': 'À toi',
    'Caro-Kann Smothered Mate Trap': 'Le piège du mat étouffé dans la Caro-Kann',
    '**Can you find the mate?**': '**Trouves-tu le mat ?**',
    "**Smothered.** The king can't move, the e7 pawn can't take because **your queen pins it**, nothing can block. That's the whole trap: two normal-looking knight moves and Black boxed in his own king.":
      '**Étouffé.** Le roi ne peut pas bouger, le pion e7 ne peut pas prendre parce que **ta dame le cloue**, rien ne peut s’interposer. C’est tout le piège : deux coups de cavalier d’apparence normale, et les Noirs ont enfermé leur propre roi.',
    'There it is. **Nd6#.** Smothered mate.': 'Le voilà. **Nd6#.** Mat étouffé.',
    "Not mate yet. Look for **the move that doesn't let his king move at all**.":
      'Pas encore mat. Cherche **le coup qui ne laisse plus du tout bouger son roi**.',
    'Still looking? **Same knight, different square.**': 'Tu cherches encore ? **Même cavalier, autre case.**',
    "**Game 2 of 3: Légal's Mate.** Center pawn.": '**Partie 2 sur 3 : le mat de Légal.** Pion au centre.',
    'Mirrors it. **An open game.**': 'Réponse en miroir. **Une partie ouverte.**',
    'Attacks e5 and develops.': 'Attaque e5 et développe.',
    'Defends e5 passively. Playable, and already **a small concession**.':
      'Défend e5 passivement. Jouable, mais déjà **une petite concession**.',
    "Eyes **f7, the weakest square** in Black's camp from the very first moves.":
      'Vise **f7, la case la plus faible** du camp noir dès les tout premiers coups.',
    "Pins the knight to the queen. Looks strong. **It's about to backfire.**":
      'Cloue le cavalier à la dame. Ça a l’air fort. **Ça va se retourner contre eux.**',
    "Develops and ignores the pin. **The king isn't behind that knight**, only the queen. So the knight is still free to move.":
      'Développe et ignore le clouage. **Le roi n’est pas derrière ce cavalier**, seulement la dame. Donc le cavalier peut toujours bouger.',
    "A slow move that does nothing about what's coming. **This is the losing move.**":
      'Un coup lent qui ne fait rien contre ce qui arrive. **C’est le coup perdant.**',
    'The point. **White gives up the queen** for a pawn, because that "pinned" knight was never really pinned.':
      'L’idée. **Les Blancs donnent la dame** contre un pion, parce que ce cavalier « cloué » ne l’a jamais vraiment été.',
    'Black grabs the queen and **walks straight into it**.':
      'Les Noirs prennent la dame et **tombent en plein dans le piège**.',
    'Check. It **drags the king into the open**.': 'Échec. Il **attire le roi à découvert**.',
    'Forced. **The only legal move.**': 'Forcé. **Le seul coup légal.**',
    "Légal's Mate": 'Le mat de Légal',
    "Two knights and a bishop finish it with the king stuck in the middle of the board. **The queen sac wasn't a blunder. It was the whole plan.**":
      'Deux cavaliers et un fou terminent le travail avec le roi coincé au milieu de l’échiquier. **Le sacrifice de dame n’était pas une gaffe. C’était tout le plan.**',
    '**Nd5#.** Checkmate. Everything since move 5 led here.':
      '**Nd5#.** Échec et mat. Tout ce qui s’est passé depuis le 5e coup menait ici.',
    'You need **the move that leaves him with nowhere to go at all**.':
      'Il te faut **le coup qui ne lui laisse plus aucune issue**.',
    'That knight has **exactly one square** that ends this.':
      'Ce cavalier a **exactement une case** qui met fin à tout ça.',
    "**Game 3 of 3: Scholar's Mate.** Center pawn.": '**Partie 3 sur 3 : le coup du berger.** Pion au centre.',
    'Symmetric reply.': 'Réponse symétrique.',
    "An early queen move. Not textbook development. It's **a direct threat on f7 and e5**, and Black has to notice.":
      'Une sortie de dame précoce. Ce n’est pas le développement des manuels. C’est **une menace directe sur f7 et e5**, et les Noirs doivent la voir.',
    'A natural developing move. It defends e5 and **ignores what the queen is actually doing**.':
      'Un coup de développement naturel. Il défend e5 et **ignore ce que fait vraiment la dame**.',
    '**Second attacker on f7.** Two pieces now aim at a square only the king defends.':
      '**Deuxième attaquant sur f7.** Deux pièces visent maintenant une case que seul le roi défend.',
    "Develops and even attacks the queen. Looks active. **It doesn't defend f7, and it's already too late.**":
      'Développe et attaque même la dame. Ça a l’air actif. **Ça ne défend pas f7, et il est déjà trop tard.**',
    "Scholar's Mate": 'Le coup du berger',
    'f7 was only ever defended once, by the king. **Two attackers beat one defender**, and the king has nowhere to run. The most famous quick mate in chess, and now you know exactly why it works.':
      'f7 n’avait qu’un seul défenseur : le roi. **Deux attaquants battent un défenseur**, et le roi n’a nulle part où fuir. Le mat rapide le plus célèbre des échecs, et maintenant tu sais exactement pourquoi il marche.',
    '**Qxf7#.** Checkmate.': '**Qxf7#.** Échec et mat.',
    'Nope. **Find the piece that actually ends it.**': 'Non. **Trouve la pièce qui termine vraiment.**',
    "She's been sitting there the whole game, **waiting for this**.":
      'Elle est restée là toute la partie, **à attendre ce moment**.',
    'Come back tomorrow for the next one. One lesson at a time.':
      'Reviens demain pour la suivante. Une leçon à la fois.',
    'You mastered the opening traps today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé les pièges d’ouverture. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 18
  'l2-d16-discovered-attack': {
    'Discovered Attack': 'L’attaque à la découverte',
    'The real threat was never the piece that moved.':
      'La vraie menace n’a jamais été la pièce qui a bougé.',
    'Every time, the trick was the same: **something was hiding behind a piece of your own**. Move it, and the ambush was already loaded.':
      'À chaque fois, l’astuce était la même : **quelque chose se cachait derrière l’une de tes pièces**. Tu la bouges, et l’embuscade était déjà prête.',
    'Discovered attack': 'Attaque à la découverte',
    "Move one piece, and **a completely different piece suddenly opens fire**. That's the trick: the danger was never the piece that moved. **It's the one hiding behind it.**":
      'Tu bouges une pièce, et **une tout autre pièce ouvre soudain le feu**. C’est ça, l’astuce : le danger n’a jamais été la pièce qui a bougé. **C’est celle qui se cachait derrière.**',
    'Start Discovering': 'À la découverte',
    'How it works': 'Comment ça marche',
    'Your **bishop blocks your own rook** on the d-file. Behind it: **his queen**. Move the bishop **with a threat of its own**.':
      'Ton **fou bloque ta propre tour** sur la colonne d. Derrière : **sa dame**. Bouge le fou **avec une menace à lui**.',
    ROOK: 'TOUR',
    BLOCKER: 'OBSTACLE',
    QUEEN: 'DAME',
    CHECK: 'ÉCHEC',
    ATTACKED: 'ATTAQUÉE',
    'TAKE IT': 'PRENDS-LA',
    WON: 'GAGNÉE',
    '**Two attacks in one move.** The bishop gives check, and the rook behind it **now sees the queen**. Black has to answer the check first.':
      '**Deux attaques en un coup.** Le fou fait échec, et la tour derrière lui **voit maintenant la dame**. Les Noirs doivent d’abord parer l’échec.',
    'He took the bishop. **Now the rook takes the queen.**':
      'Il a pris le fou. **Maintenant, la tour prend la dame.**',
    "Bishop for a queen. That's a **discovered attack**: the piece that moves makes one threat, **the piece behind it makes the other**.":
      'Un fou contre une dame. Ça, c’est une **attaque à la découverte** : la pièce qui bouge crée une menace, **la pièce derrière elle crée l’autre**.',
    'Hold on. Move the **bishop off the d-file**, and do it **with check**. Then look at your rook.':
      'Attends. Sors le **fou de la colonne d**, et fais-le **avec échec**. Puis regarde ta tour.',
    'The mechanism': 'Le mécanisme',
    'Something of yours is **hiding behind your own piece**. Find the move that lets it out.':
      'Quelque chose à toi **se cache derrière ta propre pièce**. Trouve le coup qui le libère.',
    "Your knight is standing **right in your own bishop's way**. What happens the moment it steps aside?":
      'Ton cavalier est **en plein sur le chemin de ton propre fou**. Que se passe-t-il dès qu’il s’écarte ?',
    'Not that one. **What is your knight blocking?**': 'Pas celui-là. **Qu’est-ce que ton cavalier bloque ?**',
    "**Knight takes on c6.** That clears the bishop's line.":
      '**Le cavalier prend en c6.** Ça libère la ligne du fou.',
    "He had to run. **Now look at your knight on c6.** What's it hitting that nothing defends?":
      'Il a dû fuir. **Maintenant, regarde ton cavalier c6.** Qu’attaque-t-il que rien ne défend ?',
    'Your knight on c6 is **hitting something nothing defends**.':
      'Ton cavalier c6 **attaque quelque chose que rien ne défend**.',
    'Not that. **What is your knight on c6 attacking?**': 'Pas ça. **Qu’attaque ton cavalier c6 ?**',
    '**Knight takes on a7.**': '**Le cavalier prend en a7.**',
    "Right. The knight didn't attack anything itself. **It just got out of the bishop's way**, and the bishop was already aimed at something undefended. Free pawn, and now look what your bishop's staring at.":
      'Exact. Le cavalier n’a rien attaqué lui-même. **Il s’est juste écarté du chemin du fou**, et le fou visait déjà quelque chose sans défense. Un pion gratuit, et regarde maintenant ce que vise ton fou.',
    "**A whole rook, for free.** The knight opened the bishop's line, then cashed in on its own.":
      '**Une tour entière, gratuitement.** Le cavalier a ouvert la ligne du fou, puis a encaissé tout seul.',
    'Check first, then the queen': 'D’abord l’échec, ensuite la dame',
    '**Win the queen.** One move does two jobs here.': '**Gagne la dame.** Ici, un coup fait deux choses.',
    'Your own knight is standing **between your queen and his**. What happens if you move it, with check?':
      'Ton propre cavalier se trouve **entre ta dame et la sienne**. Que se passe-t-il si tu le bouges, avec échec ?',
    "That's not check, so he doesn't have to deal with anything first. **Find the check that also opens the e-file.**":
      'Ce n’est pas échec, donc il n’a rien à régler d’abord. **Trouve l’échec qui ouvre aussi la colonne e.**',
    "**Knight check.** The one that gets out of your queen's way.":
      '**Échec de cavalier.** Celui qui libère le chemin de ta dame.',
    'Your queen is **staring straight down the e-file**.': 'Ta dame **vise tout droit le long de la colonne e**.',
    'Not that. **Look down the e-file.**': 'Pas ça. **Regarde le long de la colonne e.**',
    '**Take his queen.**': '**Prends sa dame.**',
    'Right. **Nf6+ is check**, and it clears your own knight out of the way at the same time. Whatever he plays now has to deal with the king first.':
      'Exact. **Nf6+ fait échec**, et dégage ton propre cavalier en même temps. Quoi qu’il joue maintenant, il doit d’abord s’occuper du roi.',
    "Didn't matter which one he picked. **Your queen was already staring straight down the e-file** the second your knight got out of the way.":
      'Peu importe ce qu’il a choisi. **Ta dame visait déjà tout droit le long de la colonne e** dès que ton cavalier s’est écarté.',
    "That's not check. **Find the check that also opens the e-file.**":
      'Ce n’est pas échec. **Trouve l’échec qui ouvre aussi la colonne e.**',
    'The knight jumps, the queen opens fire': 'Le cavalier saute, la dame ouvre le feu',
    "You're Black. **Win the queen.**": 'Tu joues les Noirs. **Gagne la dame.**',
    'Again, your own knight is sitting **right on the diagonal between your queen and his**. What happens if you move it, with check?':
      'Encore une fois, ton propre cavalier se trouve **en plein sur la diagonale entre ta dame et la sienne**. Que se passe-t-il si tu le bouges, avec échec ?',
    "That's not check, so he gets a free move to save his queen. You're giving up the one thing that would've forced him. **Look at what your knight is blocking.**":
      'Ce n’est pas échec, donc il a un coup libre pour sauver sa dame. Tu renonces à la seule chose qui l’aurait forcé. **Regarde ce que bloque ton cavalier.**',
    '**Knight check** from the square that clears the d8 to g5 diagonal.':
      '**Échec de cavalier** depuis la case qui libère la diagonale d8-g5.',
    'Your queen and his are **on the same diagonal now**.':
      'Ta dame et la sienne sont **maintenant sur la même diagonale**.',
    'Not that. **His queen is right there.**': 'Pas ça. **Sa dame est juste là.**',
    '**Queen takes queen.**': '**Dame prend dame.**',
    'Right. **Ng4+ is check**, and it clears your own knight off the d8 to g5 diagonal at the same moment. Whatever he plays now, your queen is already staring straight at his.':
      'Exact. **Ng4+ fait échec**, et sort ton propre cavalier de la diagonale d8-g5 au même moment. Quoi qu’il joue maintenant, ta dame vise déjà directement la sienne.',
    'However he took the knight, your queen was already lined up on his. **A full queen for a knight.**':
      'Quelle que soit sa façon de prendre le cavalier, ta dame était déjà alignée sur la sienne. **Une dame entière contre un cavalier.**',
    "That's not check. **Look at what your knight is blocking.**":
      'Ce n’est pas échec. **Regarde ce que bloque ton cavalier.**',
    'The knight that was in the way': 'Le cavalier qui gênait',
    "You're Black. **Two knights can take on d4.** Pick the right one.":
      'Tu joues les Noirs. **Deux cavaliers peuvent prendre en d4.** Choisis le bon.',
    "Two of your knights can take on d4. **Only one of them is standing on your queen's diagonal.**":
      'Deux de tes cavaliers peuvent prendre en d4. **Un seul d’entre eux se trouve sur la diagonale de ta dame.**',
    "Wrong one. **That piece wasn't blocking anything.** The rook's still safe.":
      'Mauvais cavalier. **Cette pièce ne bloquait rien.** La tour est toujours à l’abri.',
    'Not that one. **Which of your pieces is blocking your queen?**':
      'Pas celui-là. **Laquelle de tes pièces bloque ta dame ?**',
    "**The c2 knight takes on d4.** That opens your queen's diagonal.":
      '**Le cavalier c2 prend en d4.** Ça ouvre la diagonale de ta dame.',
    "Right. **That knight was sitting on your queen's diagonal** the whole time. Rook's hanging now.":
      'Exact. **Ce cavalier était sur la diagonale de ta dame** depuis le début. Maintenant, la tour est en prise.',
    'Rook had to run. **Free pawn**, and your knight on d4 is untouchable: e6 backs it up.':
      'La tour a dû fuir. **Pion gratuit**, et ton cavalier d4 est intouchable : e6 le soutient.',
    'You mastered the discovered attack today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé l’attaque à la découverte. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 19
  'l2-d17-anastasia-mate': {
    "Anastasia's Mate": 'Le mat d’Anastasia',
    'Shut the doors. Then knock.': 'Ferme les portes. Puis frappe.',
    'Every mate today started the same way: **his escape squares were already gone**. After that, one check was enough.':
      'Chaque mat d’aujourd’hui a commencé de la même façon : **ses cases de fuite avaient déjà disparu**. Ensuite, un seul échec suffisait.',
    "A knight and a rook, working as a pair. The knight parks right beside a cornered king and **shuts down both of his escape squares**. Then the rook checks him along the file or rank he can never leave. Once the knight's in place, the king is already dead. **He just doesn't know it yet.**":
      'Un cavalier et une tour qui font équipe. Le cavalier se gare juste à côté d’un roi acculé et **lui ferme ses deux cases de fuite**. Ensuite, la tour lui fait échec sur la colonne ou la rangée qu’il ne peut jamais quitter. Une fois le cavalier en place, le roi est déjà perdu. **Il ne le sait juste pas encore.**',
    'Deliver mate': 'Donne le mat',
    'Spot the pattern': 'Repère le motif',
    "You're Black. **Your knight on e2 is already doing its job.** It covers **g1 and g3**, the only squares his king could run to. He's stuck on the **h-file**. Finish it.":
      'Tu joues les Noirs. **Ton cavalier e2 fait déjà son travail.** Il contrôle **g1 et g3**, les seules cases où son roi pourrait fuir. Il est coincé sur la **colonne h**. Termine.',
    "Your knight already took **g1 and g3**. His king can't leave the **h-file**. Which of your pieces can check him there?":
      'Ton cavalier a déjà pris **g1 et g3**. Son roi ne peut pas quitter la **colonne h**. Laquelle de tes pièces peut lui faire échec là ?',
    "That doesn't force anything. His king's stuck on an open file with nowhere to go. **Is there a check that uses that?**":
      'Ça ne force rien. Son roi est coincé sur une colonne ouverte, sans issue. **Y a-t-il un échec qui en profite ?**',
    'Only one piece could even get in the way.': 'Une seule pièce pouvait encore s’interposer.',
    'Not that. **His bishop just stepped onto your file.**': 'Pas ça. **Son fou vient d’entrer sur ta colonne.**',
    '**Take the bishop.**': '**Prends le fou.**',
    "Right. **Rh8+.** Open file, and your knight already owns g1 and g3. He's got exactly one way to survive this check.":
      'Exact. **Rh8+.** Colonne ouverte, et ton cavalier tient déjà g1 et g3. Il n’a qu’une seule façon de survivre à cet échec.',
    'He had to block with the bishop, and taking it is mate. **Your knight never let him near g1 or g3.**':
      'Il a dû s’interposer avec le fou, et le prendre, c’est mat. **Ton cavalier ne l’a jamais laissé approcher de g1 ou g3.**',
    "That doesn't force anything. **Look at the h-file.**": 'Ça ne force rien. **Regarde la colonne h.**',
    'Same pattern, straight to mate': 'Même motif, droit au mat',
    "You're Black. **Mate in one.**": 'Tu joues les Noirs. **Mat en un coup.**',
    "Your knight's already locking down g1 again. **What check lands on his king right now?**":
      'Ton cavalier verrouille déjà g1 encore une fois. **Quel échec tombe sur son roi tout de suite ?**',
    "Not that. It doesn't need to be complicated. **Look at the h-file.**":
      'Pas ça. Pas besoin de compliquer. **Regarde la colonne h.**',
    'Right. **Rh4#.** No second move needed this time. Your knight owns g1, his own pawn blocks g2, and the rook takes care of the rest.':
      'Exact. **Rh4#.** Pas besoin d’un deuxième coup cette fois. Ton cavalier tient g1, son propre pion bloque g2, et la tour s’occupe du reste.',
    'Not that. **Look at the h-file.**': 'Pas ça. **Regarde la colonne h.**',
    'Mate in two: force the recapture first': 'Mat en deux : force d’abord la reprise',
    '**Mate in two.** Make him take first.': '**Mat en deux.** Oblige-le d’abord à prendre.',
    "There's a capture that gives check and leaves him **only one legal reply**. Find it, and the mate is already set up.":
      'Il y a une prise qui fait échec et ne lui laisse **qu’une seule réponse légale**. Trouve-la, et le mat est déjà prêt.',
    "That doesn't force his hand. He's got options. **You need a move that gives check AND takes away his choices.**":
      'Ça ne le force à rien. Il a des options. **Il te faut un coup qui fait échec ET lui retire ses choix.**',
    "He had to take. **Now his king's standing right where you want it.**":
      'Il a dû prendre. **Maintenant, son roi est exactement là où tu le veux.**',
    'Your knight on e7 already covers g8 and g6. **Bring the queen.**':
      'Ton cavalier e7 contrôle déjà g8 et g6. **Amène la dame.**',
    'Not that. **Your queen has a straight road to his king.**':
      'Pas ça. **Ta dame a une route directe vers son roi.**',
    '**Queen to h5.**': '**La dame en h5.**',
    '**Right. Rxh7+.** He has to recapture with the king. Nothing else is legal.':
      '**Exact. Rxh7+.** Il doit reprendre avec le roi. Rien d’autre n’est légal.',
    "That's why the rook sac worked. **His king had nowhere else to be.**":
      'C’est pour ça que le sacrifice de tour a marché. **Son roi ne pouvait être nulle part ailleurs.**',
    "That doesn't force his hand. **Find the check that takes away his choices.**":
      'Ça ne le force à rien. **Trouve l’échec qui lui retire ses choix.**',
    'The pawn sets it up this time': 'Cette fois, c’est le pion qui prépare',
    '**Mate in two.** Forget the pieces for a second.': '**Mat en deux.** Oublie les pièces une seconde.',
    'Forget the pieces for a second. **What can your g-pawn do to his king right now?**':
      'Oublie les pièces une seconde. **Que peut faire ton pion g à son roi tout de suite ?**',
    "Not yet. There's a much more direct way to shove his king toward the rim first. **Move the pawn and open the rank for your rook.**":
      'Pas encore. Il y a une façon bien plus directe de pousser d’abord son roi vers le bord. **Bouge le pion et ouvre la rangée pour ta tour.**',
    "He picked one. **Doesn't matter which.** Watch what your rook does now.":
      'Il en a choisi une. **Peu importe laquelle.** Regarde ce que fait ta tour maintenant.',
    'Not that. **The third rank is open now.**': 'Pas ça. **La troisième rangée est ouverte maintenant.**',
    '**Rook to h3.**': '**La tour en h3.**',
    "Right. **g4+.** Doesn't matter which way he goes, you've got him either way. **The rank is open for the rook.**":
      'Exact. **g4+.** Peu importe où il va, tu l’as dans tous les cas. **La rangée est ouverte pour la tour.**',
    "Same mate either way. **The pawn just decided which square he'd die on.**":
      'Même mat dans tous les cas. **Le pion a juste décidé sur quelle case il tomberait.**',
    'Not yet. **Move the pawn and open the rank for your rook.**':
      'Pas encore. **Bouge le pion et ouvre la rangée pour ta tour.**',
    'Hardest: the queen decoys the king': 'Le plus dur : la dame attire le roi',
    "**Mate in two.** It's going to cost you something.": '**Mat en deux.** Ça va te coûter quelque chose.',
    'Your queen has a check that **sacrifices itself**. However he answers, you mate next move. Find it.':
      'Ta dame a un échec où **elle se sacrifie**. Quelle que soit sa réponse, tu mates au coup suivant. Trouve-le.',
    "That doesn't force anything yet. You need a check he can't just ignore. **One that costs you material but decides the game.**":
      'Ça ne force encore rien. Il te faut un échec qu’il ne peut pas ignorer. **Un échec qui te coûte du matériel mais décide la partie.**',
    "**Find a square where your queen can sacrifice itself** and drag the king into an Anastasia's mate.":
      '**Trouve une case où ta dame peut se sacrifier** et entraîner le roi dans un mat d’Anastasia.',
    'Not that. **Your knight already covers e7 and g7.**': 'Pas ça. **Ton cavalier contrôle déjà e7 et g7.**',
    '**Rook to d8.**': '**La tour en d8.**',
    "Right. **Qf8+.** He's got two ways to answer, and both of them lose.":
      'Exact. **Qf8+.** Il a deux façons de répondre, et les deux perdent.',
    "That's the move. **Queen for a checkmate.**": 'C’est le coup. **La dame contre un échec et mat.**',
    "That doesn't force anything yet. **Find a check he can't ignore.**":
      'Ça ne force encore rien. **Trouve un échec qu’il ne peut pas ignorer.**',
    "You mastered the Anastasia's mate today. Come back tomorrow for the next lesson!":
      'Aujourd’hui, tu as maîtrisé le mat d’Anastasia. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 20
  'l2-d18-passed-pawn': {
    'Passed Pawn': 'Le pion passé',
    'Nothing in front. Nothing stopping it.': 'Rien devant. Rien pour l’arrêter.',
    'You now know **what makes a pawn passed**, how to spot one at a glance, and two ways to push one home: **a check for tempo**, or **a decoy to clear its path**.':
      'Tu sais maintenant **ce qui rend un pion passé**, comment le repérer d’un coup d’œil, et deux façons de l’emmener jusqu’au bout : **un échec pour gagner un temps**, ou **un leurre pour lui dégager la voie**.',
    'Passed pawn': 'Pion passé',
    "A passed pawn has **no enemy pawn in front of it**, on its own file or on either neighboring file. No enemy pawn can block it or capture it on the way. That makes it one of the most dangerous pieces on the board: **if it can't be stopped, it becomes a queen.**":
      'Un pion passé n’a **aucun pion adverse devant lui**, ni sur sa colonne ni sur les colonnes voisines. Aucun pion adverse ne peut le bloquer ou le prendre en chemin. Ça en fait l’une des pièces les plus dangereuses de l’échiquier : **si personne ne l’arrête, il devient dame.**',
    'Start now': 'Commencer',
    'What a passed pawn looks like': 'À quoi ressemble un pion passé',
    "Look at the **e5-pawn**. Check the d, e and f files: **no black pawn ahead of it** that could block or capture it. That's what makes it passed. Every other pawn on this board still has an enemy pawn in its way. **This one doesn't.**":
      'Regarde le **pion e5**. Vérifie les colonnes d, e et f : **aucun pion noir devant lui** qui pourrait le bloquer ou le prendre. C’est ça qui le rend passé. Tous les autres pions de l’échiquier ont encore un pion adverse sur leur route. **Pas celui-là.**',
    'Spot the passed pawn': 'Repère le pion passé',
    '**Click the passed pawn.**': '**Clique sur le pion passé.**',
    "Not that one. **Check its file and the files next to it** for enemy pawns. If one's still ahead of it, it isn't passed.":
      'Pas celui-là. **Vérifie sa colonne et les colonnes voisines** pour trouver des pions adverses. S’il y en a encore un devant lui, il n’est pas passé.',
    'Exactly. **d6.** Nothing on the c, d or e files stands in its way anymore. One step from the 7th rank.':
      'Exactement. **d6.** Plus rien sur les colonnes c, d ou e ne lui barre la route. À un pas de la 7e rangée.',
    'Good start. **Four more to go.**': 'Bon début. **Encore quatre.**',
    "Not quite. **Check that file and the two next to it** for enemy pawns. If any of them can still block or capture it, it isn't passed yet.":
      'Pas tout à fait. **Vérifie cette colonne et les deux voisines** pour trouver des pions adverses. Si l’un d’eux peut encore le bloquer ou le prendre, il n’est pas encore passé.',
    'Exactly. **h7.** No black pawns on the g or h files to stop it.':
      'Exactement. **h7.** Aucun pion noir sur les colonnes g ou h pour l’arrêter.',
    'Nice. **Over halfway.**': 'Bien. **Plus de la moitié.**',
    "Look again. Most of these pawns have an enemy pawn **on their file or a neighboring file**, ready to block or trade. One doesn't.":
      'Regarde encore. La plupart de ces pions ont un pion adverse **sur leur colonne ou une colonne voisine**, prêt à bloquer ou à échanger. Un seul n’en a pas.',
    "That's it. **a2.** Nothing on the a or b files can stop it. This one's dangerous, and **you'll get to push it home in a minute.**":
      'C’est ça. **a2.** Rien sur les colonnes a ou b ne peut l’arrêter. Celui-là est dangereux, et **tu vas l’emmener jusqu’au bout dans une minute.**',
    "Two left, and **the next one's got a trick to it.**": 'Plus que deux, et **le prochain cache une astuce.**',
    "Not that one. **Trace its file and both neighbors** for enemy pawns. If you find one ahead of it, it's not passed.":
      'Pas celui-là. **Parcours sa colonne et les deux voisines** pour trouver des pions adverses. Si tu en trouves un devant lui, il n’est pas passé.',
    "Correct. **c2.** The White knight can annoy it. **No pawn can block or take it.** This one comes back later, and you'll push it all the way.":
      'Juste. **c2.** Le cavalier blanc peut l’embêter. **Aucun pion ne peut le bloquer ni le prendre.** Celui-là reviendra plus tard, et tu l’emmèneras jusqu’au bout.',
    "One left. **It's the tricky one.**": 'Plus qu’un. **C’est le plus piégeux.**',
    'This one has **two passed pawns, one for each side.** Click both.':
      'Ici, il y a **deux pions passés, un pour chaque camp.** Clique sur les deux.',
    'Not that one. **Passed pawns can belong to either player.** Check both sides of the board.':
      'Pas celui-là. **Un pion passé peut appartenir à l’un ou l’autre joueur.** Vérifie les deux côtés de l’échiquier.',
    "Both. White's c7-pawn is one square from queening, and Black's a5-pawn is just as free: **no enemy pawn ahead of either one.** When both sides have a passed pawn, **the race is on.**":
      'Les deux. Le pion blanc c7 est à une case de la promotion, et le pion noir a5 est tout aussi libre : **aucun pion adverse devant l’un ou l’autre.** Quand les deux camps ont un pion passé, **la course commence.**',
    "Recognition done. **Now let's actually push one of these home.**":
      'Repérage terminé. **Maintenant, emmenons vraiment l’un d’eux jusqu’au bout.**',
    "You've found one. **There's a second.** Check the other side of the board too.":
      'Tu en as trouvé un. **Il y en a un deuxième.** Vérifie aussi l’autre côté de l’échiquier.',
    'Push with tempo': 'Pousse en gagnant un temps',
    'You already spotted this pawn: **a2**. Now push it home. Tip: **look for a move that gives check first.** That way your rook backs up the promotion.':
      'Tu as déjà repéré ce pion : **a2**. Maintenant, emmène-le jusqu’au bout. Astuce : **cherche d’abord un coup qui fait échec.** Comme ça, ta tour soutient la promotion.',
    '**Check first.** A move that forces the king to react buys the pawn the time it needs to queen safely.':
      '**D’abord l’échec.** Un coup qui force le roi à réagir donne au pion le temps dont il a besoin pour faire dame en toute sécurité.',
    "That doesn't give check. White's king or rook gets time to deal with the a-pawn. **Check first**, so the king has to react.":
      'Ce n’est pas échec. Le roi ou la tour blancs ont le temps de s’occuper du pion a. **D’abord l’échec**, pour que le roi doive réagir.',
    '**Rook to b1, with check.**': '**La tour en b1, avec échec.**',
    'Your rook covers a1 now. **Push the pawn.**': 'Ta tour contrôle a1 maintenant. **Pousse le pion.**',
    'Not that. **Your rook already covers a1.** Push the pawn.':
      'Pas ça. **Ta tour contrôle déjà a1.** Pousse le pion.',
    '**Pawn to a1, make a queen.**': '**Le pion en a1, fais dame.**',
    'Not that. **His rook just took your queen.**': 'Pas ça. **Sa tour vient de prendre ta dame.**',
    '**Rook takes on a1.**': '**La tour prend en a1.**',
    '**Check.** The king has to move.': '**Échec.** Le roi doit bouger.',
    'He had to take the queen. **Now take back.**': 'Il a dû prendre la dame. **Maintenant, reprends.**',
    "And the rook takes back. **You're up a full rook.**":
      'Et la tour reprend. **Tu as une tour entière de plus.**',
    "That doesn't give check. **Check first.**": 'Ce n’est pas échec. **D’abord l’échec.**',
    '**One more push to go.**': '**Encore une avance.**',
    'Push with a decoy': 'Pousse avec un leurre',
    "This one's trickier. **The White knight is guarding the queening square.** Find a bishop move that covers c1 too.":
      'Celui-là est plus délicat. **Le cavalier blanc garde la case de promotion.** Trouve un coup de fou qui contrôle aussi c1.',
    '**Put your bishop where it covers c1** and the knight can take it. Force the knight to make a decision.':
      '**Place ton fou là où il contrôle c1** et où le cavalier peut le prendre. Force le cavalier à choisir.',
    "The knight's still covering c1. **This lets White keep control of the queening square.**":
      'Le cavalier contrôle toujours c1. **Comme ça, les Blancs gardent le contrôle de la case de promotion.**',
    '**Bishop to b2.** It covers c1 and dares the knight to take it.':
      '**Le fou en b2.** Il contrôle c1 et met le cavalier au défi de le prendre.',
    'It took the bait. **Now queen, with check.**': 'Il a mordu à l’appât. **Maintenant, fais dame, avec échec.**',
    'Not that. **Nothing guards c1 anymore.**': 'Pas ça. **Plus rien ne garde c1.**',
    '**Pawn to c1, make a queen.**': '**Le pion en c1, fais dame.**',
    'Great idea. **The knight had to choose**: take the bishop, or watch the c-pawn become a queen.':
      'Excellente idée. **Le cavalier a dû choisir** : prendre le fou, ou regarder le pion c devenir dame.',
    'You won material by **forcing the piece that guarded your pawn to give it up.**':
      'Tu as gagné du matériel en **forçant la pièce qui surveillait ton pion à lâcher prise.**',
    "The knight's still covering c1. **Give it something to take.**":
      'Le cavalier contrôle toujours c1. **Donne-lui quelque chose à prendre.**',
    'You mastered the passed pawn today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le pion passé. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 21
  'l2-d19-pawn-islands': {
    'Pawn Islands': 'Les îlots de pions',
    'Count files. Not pawns.': 'Compte les colonnes. Pas les pions.',
    'Pawn islands are counted by **files**, not by touching pawns. **The fewer islands you have, the stronger and easier to defend your structure is.** Keep it in mind every time you push a pawn or make a trade.':
      'Les îlots de pions se comptent par **colonnes**, pas par pions qui se touchent. **Moins tu as d’îlots, plus ta structure est solide et facile à défendre.** Garde ça en tête chaque fois que tu pousses un pion ou que tu fais un échange.',
    'Pawn islands': 'Îlots de pions',
    "A pawn island is a group of your pawns on **consecutive files**, not consecutive squares. No completely empty file between two pawns, same island, no matter what rank they're on. **Fewer islands, stronger structure**: your pawns defend each other and your pieces have fewer weak points to babysit. **More islands, weaker structure**: every island is a separate target, and one-pawn islands are the easiest things to pick off in the endgame.":
      'Un îlot de pions, c’est un groupe de tes pions sur des **colonnes qui se suivent**, pas sur des cases qui se suivent. S’il n’y a pas de colonne complètement vide entre deux pions, c’est le même îlot, quelle que soit leur rangée. **Moins d’îlots, structure plus solide** : tes pions se défendent entre eux et tes pièces ont moins de points faibles à surveiller. **Plus d’îlots, structure plus faible** : chaque îlot est une cible à part, et les îlots d’un seul pion sont les plus faciles à cueillir en finale.',
    'Start counting': 'Commence à compter',
    'One island': 'Un îlot',
    "Look at White's pawns: b2, c2, d2, e2. **Four files in a row, no gap.** That's one pawn island. Doesn't matter that there are four of them. As long as the files are unbroken, **they count as a single group.**":
      'Regarde les pions blancs : b2, c2, d2, e2. **Quatre colonnes à la suite, sans trou.** C’est un seul îlot de pions. Peu importe qu’ils soient quatre. Tant que les colonnes se suivent, **ils comptent comme un seul groupe.**',
    'Two islands': 'Deux îlots',
    'Pawns on a2, b2, f2, g2, h2. The a and b pawns are neighbors: one island. Then a gap, **no pawns on c, d or e.** Then f, g, h pick back up as a second group. **Two islands.** Count the gaps in the files, not the pawns.':
      'Des pions en a2, b2, f2, g2, h2. Les pions a et b sont voisins : un îlot. Puis un trou, **aucun pion sur c, d ou e.** Puis f, g, h forment un deuxième groupe. **Deux îlots.** Compte les trous entre les colonnes, pas les pions.',
    'Files, not squares': 'Les colonnes, pas les cases',
    "**This is the part people get wrong.** White has two pawns, b2 and c6, nowhere near each other on the board. Look at the files: **b and c are neighbors.** One pawn way up, one way down, doesn't matter. Islands are about unbroken files, not pawns touching. **Still one island.**":
      '**C’est là que tout le monde se trompe.** Les Blancs ont deux pions, b2 et c6, loin l’un de l’autre sur l’échiquier. Regarde les colonnes : **b et c sont voisines.** Un pion tout en haut, l’autre tout en bas, peu importe. Les îlots, c’est une question de colonnes qui se suivent, pas de pions qui se touchent. **C’est toujours un seul îlot.**',
    'Three islands': 'Trois îlots',
    'Pawns on a2, c2, d2, f2. **a2 is alone**, no pawn on b, so it is its own island. **c2 and d2 are neighbors**, one island together. **f2 is alone again**, with a gap on e. Three groups, **three islands.**':
      'Des pions en a2, c2, d2, f2. **a2 est seul**, pas de pion sur b, donc c’est un îlot à lui tout seul. **c2 et d2 sont voisins**, ils forment un îlot ensemble. **f2 est seul aussi**, avec un trou sur e. Trois groupes, **trois îlots.**',
    'Four islands': 'Quatre îlots',
    'Every other file has a pawn, and every pawn is cut off by an empty file. a2, c2, e2, g2: **four pawns, four islands.** About as weak as a pawn structure gets. **Four separate targets, none of them able to protect each other.**':
      'Un pion une colonne sur deux, et chaque pion est coupé des autres par une colonne vide. a2, c2, e2, g2 : **quatre pions, quatre îlots.** Difficile de faire plus faible comme structure. **Quatre cibles séparées, aucune ne peut protéger les autres.**',
    'Count the islands': 'Compte les îlots',
    'How many pawn islands does **White** have?': 'Combien d’îlots de pions ont les **Blancs** ?',
    'Recount the files with at least one White pawn, and look for the gaps. **There are two separate groups here.**':
      'Recompte les colonnes qui ont au moins un pion blanc, et cherche les trous. **Il y a deux groupes séparés ici.**',
    'Right. **Two.** a2 and b2 are connected, then a gap on c and d, then e2, f2, g2. **Two islands.**':
      'Exact. **Deux.** a2 et b2 sont reliés, puis un trou sur c et d, puis e2, f2, g2. **Deux îlots.**',
    'How many pawn islands does **Black** have?': 'Combien d’îlots de pions ont les **Noirs** ?',
    "Look for **every gap** in Black's files. There are more breaks here than it looks like at first glance.":
      'Cherche **tous les trous** dans les colonnes des Noirs. Il y a plus de coupures qu’on ne le croit au premier coup d’œil.',
    "Exactly. **Four.** a7 alone, c7 alone, e7 and f7 together, h7 alone. **Black's structure is a lot more scattered than White's.**":
      'Exactement. **Quatre.** a7 seul, c7 seul, e7 et f7 ensemble, h7 seul. **La structure noire est bien plus éparpillée que celle des Blancs.**',
    'Every White pawn here is separated from the others by an empty file. **Check each one on its own.**':
      'Ici, chaque pion blanc est séparé des autres par une colonne vide. **Vérifie-les un par un.**',
    'Correct. **Three.** a2, c2 and e2 are all cut off from each other. **Three separate islands.**':
      'Juste. **Trois.** a2, c2 et e2 sont tous coupés les uns des autres. **Trois îlots séparés.**',
    "Black's pawns bunch up more than White's. **Find the one gap.**":
      'Les pions noirs sont plus groupés que les blancs. **Trouve le seul trou.**',
    'Right. **Two.** b7, c7, d7 are one block, f7 and g7 a second, **split by the gap on e.**':
      'Exact. **Deux.** b7, c7, d7 forment un bloc, f7 et g7 un deuxième, **séparés par le trou sur e.**',
    'Files, not ranks': 'Les colonnes, pas les rangées',
    "Don't be fooled by the pawn on c4 sitting one rank ahead. **Check the files, not the ranks.**":
      'Ne te laisse pas piéger par le pion c4 une rangée plus haut. **Vérifie les colonnes, pas les rangées.**',
    "Exactly. **One.** b3, c4 and d3 cover three unbroken files. **c4 being a rank further up doesn't split the island.**":
      'Exactement. **Un.** b3, c4 et d3 occupent trois colonnes qui se suivent. **Que c4 soit une rangée plus haut ne coupe pas l’îlot.**',
    "Two of Black's pawns share a file. **That doesn't make an extra island**, it just means the file is doubled. Count files, not pawns.":
      'Deux pions noirs partagent une colonne. **Ça ne fait pas un îlot de plus**, ça veut juste dire que les pions sont doublés. Compte les colonnes, pas les pions.',
    'Right. **Two.** The b-file, with two pawns on it, is one island. g7 and h7 are the second, **with a gap in between.**':
      'Exact. **Deux.** La colonne b, avec ses deux pions, forme un îlot. g7 et h7 sont le deuxième, **avec un trou entre les deux.**',
    'White has two solid blocks with **one big gap in the middle.** How many blocks do you count?':
      'Les Blancs ont deux blocs solides avec **un grand trou au milieu.** Combien de blocs comptes-tu ?',
    'Correct. **Two.** a2, b2, c2 is one island, f2, g2, h2 the other, **split by the empty d and e files.**':
      'Juste. **Deux.** a2, b2, c2 forment un îlot, f2, g2, h2 l’autre, **séparés par les colonnes d et e vides.**',
    "Find **every empty file** between Black's pawns. There's more than one gap.":
      'Trouve **toutes les colonnes vides** entre les pions noirs. Il y a plus d’un trou.',
    'Right. **Three.** a7 and b7 together, d7 and e7 together, h7 on its own. **Three islands.**':
      'Exact. **Trois.** a7 et b7 ensemble, d7 et e7 ensemble, h7 tout seul. **Trois îlots.**',
    'Worst case, both sides': 'Le pire cas, des deux côtés',
    'Check every single White pawn. **Is there a neighbor on the very next file** for any of them?':
      'Vérifie chaque pion blanc. **L’un d’eux a-t-il un voisin sur la colonne d’à côté** ?',
    'Right. **Four.** Every White pawn is cut off from every other one. **Worst-case structure: four one-pawn islands.**':
      'Exact. **Quatre.** Chaque pion blanc est coupé de tous les autres. **La pire structure possible : quatre îlots d’un seul pion.**',
    "Same idea for Black. **Check each pawn's neighboring files.**":
      'Même idée pour les Noirs. **Vérifie les colonnes voisines de chaque pion.**',
    "Exactly. **Four.** Black's pawns are just as scattered. **Whoever has to defend all four of these in an endgame is in serious trouble.**":
      'Exactement. **Quatre.** Les pions noirs sont tout aussi éparpillés. **Celui qui doit défendre ces quatre-là en finale a de gros soucis.**',
    'The hardest one': 'Le plus difficile',
    "Look at e2 and f4. **They're not directly connected, the fact that they can connect makes them one island.** Count the files, not the gaps between pawns.":
      'Regarde e2 et f4. **Ils ne sont pas reliés directement, mais le fait qu’ils puissent se relier en fait un seul îlot.** Compte les colonnes, pas l’écart entre les pions.',
    "Right. **Two.** a2, b3, c4 on a, b, c, and e2, f4, g5 on e, f, g. e2 doesn't touch f4. **Unbroken files mean they can connect, and that makes them one island.** The empty d-file splits the two.":
      'Exact. **Deux.** a2, b3, c4 sur a, b, c, et e2, f4, g5 sur e, f, g. e2 ne touche pas f4. **Des colonnes qui se suivent veulent dire qu’ils peuvent se relier, et ça en fait un seul îlot.** La colonne d vide sépare les deux.',
    "Same trick for Black. Look at c7, far from b5. **They're not directly connected, the fact that they can connect makes them one island.** Check the files.":
      'Même astuce pour les Noirs. Regarde c7, loin de b5. **Ils ne sont pas reliés directement, mais le fait qu’ils puissent se relier en fait un seul îlot.** Vérifie les colonnes.',
    'Exactly. **Two.** a6, b5, c7 on a, b, c, and f7, g6, h7 on f, g, h. c7 is nowhere near b5. **Scattered across the ranks, still two islands.** The empty d and e files split them.':
      'Exactement. **Deux.** a6, b5, c7 sur a, b, c, et f7, g6, h7 sur f, g, h. c7 est loin de b5. **Éparpillés sur les rangées, mais toujours deux îlots.** Les colonnes d et e vides les séparent.',
    'You mastered the pawn islands today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé les îlots de pions. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 22 - partija protiv Lea
  'l2-pawny-6-game': {
    'Game vs Leo': 'Partie contre Leo',
    'Game over vs. Leo ({rating})': 'Partie terminée contre Leo ({rating})',
    'Rated 1100–1300': 'Elo 1100–1300',
    'Meet Leo': 'Voici Leo',
    "**One more game before your two graduation tests.** Leo is the strongest yet: today's rating **{rating}**. Full game, no hints.":
      '**Encore une partie avant tes deux épreuves de l’examen final.** Leo est l’adversaire le plus fort jusqu’ici : Elo du jour **{rating}**. Partie complète, sans indices.',
    Ready: 'On joue !',
    'Endgame grinder': 'Spécialiste des finales',
    "Make your first move **whenever you're ready**.": 'Joue ton premier coup **quand tu veux**.',
    'Last game before Graduation, done. **No puzzles, no hints, just you.** Next up: the tests.':
      'Dernière partie avant l’examen final, c’est fait. **Pas de problèmes, pas d’indices, juste toi.** Prochaine étape : les épreuves.',
    "Last stop before graduation. I don't hand out passes.":
      'Dernier arrêt avant l’examen final. Ici, rien n’est offert.',
    "I've seen this opening a thousand times.": 'J’ai vu cette ouverture mille fois.',
    'Every piece of mine has a job. Does yours?': 'Chacune de mes pièces a un rôle. Et les tiennes ?',
    'Nice idea. Wrong move order.': 'Bonne idée. Mauvais ordre de coups.',
    'Pressure is a privilege. Enjoy it.': 'La pression est un privilège. Profites-en.',
    'Show me what you learned. All of it.': 'Montre-moi ce que tu as appris. Tout.',
    "I respect that move. I'll punish the next one.": 'Je respecte ce coup. Je punirai le suivant.',
    'One slow move and the endgame is mine.': 'Un coup trop lent et la finale est à moi.',
    "You've gotten sharper. So have I.": 'Tu as progressé. Moi aussi.',
    "Good game so far. Don't relax.": 'Belle partie jusqu’ici. Ne te relâche pas.',
    'You mastered the leo today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as affronté Leo. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 23
  'l2-d23-discovered-check': {
    'Discovered Check + Double Check': 'L’échec à la découverte + l’échec double',
    'No blocks. No captures. The king moves.': 'Pas d’interposition. Pas de prise. Le roi bouge.',
    'A discovered check lets **one piece move freely while another gives the check**. A double check does both on the same move, and **the only way out is a king move**. Every time.':
      'Un échec à la découverte permet à **une pièce de bouger librement pendant qu’une autre fait échec**. Un échec double fait les deux dans le même coup, et **la seule issue est un coup de roi**. À chaque fois.',
    'Discovered Check': 'Échec à la découverte',
    'Discovered check': 'Échec à la découverte',
    "One piece moves, and **the piece behind it gives check**. That's a discovered check. If the moving piece checks too, it's a **double check**. **Then the king has to move.**":
      'Une pièce bouge, et **la pièce derrière elle fait échec**. C’est un échec à la découverte. Si la pièce qui bouge fait aussi échec, c’est un **échec double**. **Alors le roi doit bouger.**',
    "One piece moves, and **the piece behind it gives check**: a discovered check. If the moving piece checks too, it's a **double check**. No block, no capture: **the king has to move.**":
      'Une pièce bouge, et **la pièce derrière elle fait échec** : un échec à la découverte. Si la pièce qui bouge fait aussi échec, c’est un **échec double**. Pas d’interposition, pas de prise : **le roi doit bouger.**',
    Start: 'Commencer',
    'Your **knight blocks your own rook** on the e-file. Behind it: **his king**. Move the knight, and **grab something on the way**.':
      'Ton **cavalier bloque ta propre tour** sur la colonne e. Derrière : **son roi**. Bouge le cavalier, et **prends quelque chose au passage**.',
    ROOK: 'TOUR',
    BLOCKER: 'OBSTACLE',
    KING: 'ROI',
    PRIZE: 'BUTIN',
    CHECK: 'ÉCHEC',
    WON: 'GAGNÉE',
    'Your knight on e5 is **standing between your rook and his king**. What happens to the e-file if it moves?':
      'Ton cavalier e5 se trouve **entre ta tour et son roi**. Que devient la colonne e s’il bouge ?',
    "Not that. **Look at your knight on e5.** It's standing between your rook and his king.":
      'Pas ça. **Regarde ton cavalier e5.** Il se trouve entre ta tour et son roi.',
    '**Knight takes on c6.** That opens the e-file.': '**Le cavalier prend en c6.** Ça ouvre la colonne e.',
    "**Nxc6+.** The knight grabs the bishop, and leaving e5 opens the e-file. **Your rook was aimed at his king the whole time.** That's a discovered check, and you're a whole piece up.":
      '**Nxc6+.** Le cavalier prend le fou, et en quittant e5, il ouvre la colonne e. **Ta tour visait son roi depuis le début.** C’est un échec à la découverte, et tu as une pièce entière de plus.',
    'Discovered check, winning a piece': 'Échec à la découverte qui gagne une pièce',
    "**Find White's best move.** Find a discovered check.":
      '**Trouve le meilleur coup des Blancs.** Trouve un échec à la découverte.',
    'Your bishop on a2 has been **aimed at his king the whole time**. What is in its way?':
      'Ton fou a2 **vise son roi depuis le début**. Qu’est-ce qui lui barre la route ?',
    'Not that. **Look at the a2 to g8 diagonal.** Your own knight is blocking it.':
      'Pas ça. **Regarde la diagonale a2-g8.** Ton propre cavalier la bloque.',
    '**Knight takes on b6.**': '**Le cavalier prend en b6.**',
    "**Nxb6+.** The knight wins his knight, and your bishop checks down the a2 to g8 diagonal. One move, two jobs. Notice one thing: **this check can be blocked.** Bd5 gets in the way, and then Bxd5+ takes that bishop too. **The next three can't be blocked at all.**":
      '**Nxb6+.** Le cavalier gagne son cavalier, et ton fou fait échec le long de la diagonale a2-g8. Un coup, deux missions. Remarque une chose : **cet échec peut être paré par une interposition.** Bd5 s’interpose, et Bxd5+ prend ce fou aussi. **Les trois suivants ne peuvent pas du tout être bloqués.**',
    'Double check': 'Échec double',
    "**Find White's best move.**": '**Trouve le meilleur coup des Blancs.**',
    'Your knight on e4 is **blocking your own rook**. It can also jump to a square that checks the king by itself. **Find the square that does both.**':
      'Ton cavalier e4 **bloque ta propre tour**. Il peut aussi sauter sur une case d’où il fait échec lui-même. **Trouve la case qui fait les deux.**',
    'Not that. **Your knight on e4 is blocking your rook.** Where can it go and check him too?':
      'Pas ça. **Ton cavalier e4 bloque ta tour.** Où peut-il aller pour faire échec lui aussi ?',
    '**Knight takes on f6.**': '**Le cavalier prend en f6.**',
    '**Nxf6+.** The knight takes the bishop and checks from f6. Leaving e4 also opens your rook on the e-file. **Two checkers at once: double check.** No block, no capture. His king just has to run.':
      '**Nxf6+.** Le cavalier prend le fou et fait échec depuis f6. En quittant e4, il ouvre aussi ta tour sur la colonne e. **Deux pièces font échec en même temps : échec double.** Pas d’interposition, pas de prise. Son roi n’a plus qu’à fuir.',
    'Double check, then the queen': 'Échec double, puis la dame',
    'Same idea. Your knight on g4 **blocks your rook on the g-file**. Find the square where it checks the king too.':
      'Même idée. Ton cavalier g4 **bloque ta tour sur la colonne g**. Trouve la case d’où il fait aussi échec au roi.',
    'Not that. **Your knight is blocking the g-file.** Which jump checks him too?':
      'Pas ça. **Ton cavalier bloque la colonne g.** Quel saut lui fait aussi échec ?',
    '**Knight to f6.**': '**Le cavalier en f6.**',
    'Kf8. **Kh8 was worse: Rg8 is mate there.** Now look at where your knight landed.':
      'Kf8. **Kh8 était pire : là, Rg8 est mat.** Maintenant, regarde où ton cavalier a atterri.',
    'Your knight on f6 is **hitting something nothing defends**.':
      'Ton cavalier f6 **attaque quelque chose que rien ne défend**.',
    'Not that. **What is your knight on f6 attacking?**': 'Pas ça. **Qu’attaque ton cavalier f6 ?**',
    '**Knight takes the queen.**': '**Le cavalier prend la dame.**',
    '**Nf6+.** Double check again: the knight hits g8, the rook hits down the g-file. **Only two squares left for his king.**':
      '**Nf6+.** Encore un échec double : le cavalier frappe g8, la tour frappe le long de la colonne g. **Il ne reste que deux cases à son roi.**',
    '**A whole queen.** The double check forced the king to move, and the same knight was already sitting on his queen.':
      '**Une dame entière.** L’échec double a forcé le roi à bouger, et le même cavalier attaquait déjà sa dame.',
    'Hardest: one legal reply': 'Le plus dur : une seule réponse légale',
    "You're Black. **Find your best move.**": 'Tu joues les Noirs. **Trouve ton meilleur coup.**',
    'Your bishop on a5 is **standing between your queen and his king** on the a-file. Where can it jump and check him too?':
      'Ton fou a5 se trouve **entre ta dame et son roi** sur la colonne a. Où peut-il aller pour lui faire aussi échec ?',
    'Not that. **Your bishop is blocking your queen on the a-file.** Find the diagonal check.':
      'Pas ça. **Ton fou bloque ta dame sur la colonne a.** Trouve l’échec en diagonale.',
    '**Bishop to c3.**': '**Le fou en c3.**',
    'Kb1, forced. **Now finish it.**': 'Kb1, forcé. **Maintenant, termine.**',
    'Your bishop on c3 **already covers a1**.': 'Ton fou c3 **contrôle déjà a1**.',
    'Not that. **Your queen still owns the a-file.**': 'Pas ça. **Ta dame tient toujours la colonne a.**',
    '**Queen to a1.**': '**La dame en a1.**',
    '**Bc3+.** The bishop checks on the long diagonal, and leaving a5 opens the a-file for your queen. Double check. **He has exactly one legal move.**':
      '**Bc3+.** Le fou fait échec sur la grande diagonale, et en quittant a5, il ouvre la colonne a à ta dame. Échec double. **Il n’a qu’un seul coup légal.**',
    '**Qa1#.** The double check left him one square, and your bishop was already guarding the mating square.':
      '**Qa1#.** L’échec double ne lui a laissé qu’une case, et ton fou gardait déjà la case du mat.',
    'Now deliver mate': 'Maintenant, donne le mat',
    'Same weapon, bigger prize. **Use a discovered or double check to mate the king.** Two moves each.':
      'Même arme, plus gros butin. **Utilise un échec à la découverte ou un échec double pour mater le roi.** Deux coups à chaque fois.',
    "Let's go!": 'C’est parti !',
    "**Mate in two.** Your knight is **blocking your queen's diagonal** to his king.":
      '**Mat en deux.** Ton cavalier **bloque la diagonale de ta dame** vers son roi.',
    '**Double check.** The knight and the queen both hit the king. **He has to move.**':
      '**Échec double.** Le cavalier et la dame frappent tous les deux le roi. **Il doit bouger.**',
    'Put your queen **right next to his king**. Your knight protects that square.':
      'Place ta dame **juste à côté de son roi**. Ton cavalier protège cette case.',
    '**Qg7#.** The double check forced the king to move, and the queen walked in. **The knight guards her.**':
      '**Qg7#.** L’échec double a forcé le roi à bouger, et la dame est entrée. **Le cavalier la protège.**',
    'Hold on. Move the knight **with check**, and open the **e5 to g7 diagonal** at the same time.':
      'Attends. Bouge le cavalier **avec échec**, et ouvre la **diagonale e5-g7** en même temps.',
    'Mate with the rook behind': 'Mat avec la tour derrière',
    '**Mate in two.** Your bishop is **blocking your rook** on the h-file.':
      '**Mat en deux.** Ton fou **bloque ta tour** sur la colonne h.',
    '**Double check.** Bishop on the diagonal, rook on the h-file. **Only g8 is left.**':
      '**Échec double.** Le fou sur la diagonale, la tour sur la colonne h. **Il ne reste que g8.**',
    'Move the bishop again **with check**. Your rook still keeps the h-file shut.':
      'Bouge encore le fou **avec échec**. Ta tour garde toujours la colonne h fermée.',
    '**Be6#.** The bishop checks, the rook keeps the h-file closed. **Nowhere to go.**':
      '**Be6#.** Le fou fait échec, la tour garde la colonne h fermée. **Aucune issue.**',
    'Hold on. Move the bishop **with check**. The rook behind it checks too.':
      'Attends. Bouge le fou **avec échec**. La tour derrière fait aussi échec.',
    'You mastered the discovered check today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé l’échec à la découverte. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 24
  'l2-d24-mate-in-two': {
    'Mate in Two': 'Le mat en deux coups',
    'Same patterns. One move further.': 'Les mêmes motifs. Un coup plus loin.',
    'Back rank, a piece cutting off a square, a protected queen next to the king. **The patterns never changed.** You just had to **check every reply** before you played.':
      'La dernière rangée, une pièce qui coupe une case, une dame protégée à côté du roi. **Les motifs n’ont jamais changé.** Il fallait juste **vérifier chaque réponse** avant de jouer.',
    'Mate in two': 'Mat en deux coups',
    'Mate in one is spotting a pattern. Mate in two is **calculation**: your move, every reply he has, then your mate. **Check every reply, not just the one you expect.**':
      'Le mat en un coup, c’est repérer un motif. Le mat en deux, c’est du **calcul** : ton coup, chacune de ses réponses, puis ton mat. **Vérifie chaque réponse, pas seulement celle que tu attends.**',
    'Start calculating': 'Commence à calculer',
    '**Find mate in two.**': '**Trouve le mat en deux.**',
    'Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?':
      'Ton cavalier g5 **vise déjà h7**. Et si ta dame prenait aussi ce pion ?',
    'Not that. Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?':
      'Pas ça. Ton cavalier g5 **vise déjà h7**. Et si ta dame prenait aussi ce pion ?',
    '**Queen takes on h7.**': '**La dame prend en h7.**',
    'His own rook and pawns **box the king in on f8**. Where does your queen mate?':
      'Sa propre tour et ses pions **enferment le roi en f8**. Où ta dame mate-t-elle ?',
    'Not that. The king ran to f8, and **his own pieces box him in**. Where does your queen mate?':
      'Pas ça. Le roi s’est enfui en f8, et **ses propres pièces l’enferment**. Où ta dame mate-t-elle ?',
    '**Queen to h8.**': '**La dame en h8.**',
    '**Qxh7+.** The knight protects her. **Only one square for the king.**':
      '**Qxh7+.** Le cavalier la protège. **Une seule case pour le roi.**',
    "**Qh8#.** That's your **Back Rank Mate**, just two moves deeper this time.":
      '**Qh8#.** C’est ton **mat du couloir**, juste deux coups plus loin cette fois.',
    'Name the pattern': 'Nomme le motif',
    "You've seen this one before. **What's it called?**": 'Tu as déjà vu celui-ci. **Comment s’appelle-t-il ?**',
    'Back Rank Mate': 'Mat du couloir',
    'Smothered Mate': 'Mat étouffé',
    'No. Smothered Mate is a **knight** mating a king buried in his own pieces. Here the **queen** checks along the back rank.':
      'Non. Le mat étouffé, c’est un **cavalier** qui mate un roi enfoui sous ses propres pièces. Ici, c’est la **dame** qui fait échec le long de la dernière rangée.',
    '**Back Rank Mate.** King stuck on the last rank, his own pieces block the way out, and **the queen checks along that rank**.':
      '**Mat du couloir.** Le roi coincé sur la dernière rangée, ses propres pièces lui bloquent la sortie, et **la dame fait échec le long de cette rangée**.',
    '**Qe8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**':
      '**Qe8#.** Dernière rangée, et ton fou contrôle toujours g8. **Qg8# marche aussi.**',
    '**Qf8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**':
      '**Qf8#.** Dernière rangée, et ton fou contrôle toujours g8. **Qg8# marche aussi.**',
    'Queen and bishop': 'Dame et fou',
    'Your bishop on c4 is **already aimed at g8**. What is in the way on f7?':
      'Ton fou c4 **vise déjà g8**. Qu’est-ce qui gêne en f7 ?',
    'Not that. Your bishop on c4 is **already aimed at g8**. What is in the way on f7?':
      'Pas ça. Ton fou c4 **vise déjà g8**. Qu’est-ce qui gêne en f7 ?',
    '**Queen takes on f7.**': '**La dame prend en f7.**',
    'His own pawns box him in. **Where does your queen land, protected by the bishop?**':
      'Ses propres pions l’enferment. **Où ta dame se pose-t-elle, protégée par le fou ?**',
    'Not that. His own pawns box him in. **Where does your queen land, protected by the bishop?**':
      'Pas ça. Ses propres pions l’enferment. **Où ta dame se pose-t-elle, protégée par le fou ?**',
    '**Queen to g8.**': '**La dame en g8.**',
    '**Qxf7+.** Clears the diagonal and checks at the same time. **One legal reply.**':
      '**Qxf7+.** Libère la diagonale et fait échec en même temps. **Une seule réponse légale.**',
    "**Qg8#.** The bishop on c4 guards your queen, so **the king can't take her**.":
      '**Qg8#.** Le fou c4 protège ta dame, donc **le roi ne peut pas la prendre**.',
    'Knight check, queen on the edge': 'Échec de cavalier, dame sur le bord',
    'Your knight can **check him and take away his escape squares** in one jump. Which square does that?':
      'Ton cavalier peut **lui faire échec et lui retirer ses cases de fuite** en un seul saut. Quelle case fait ça ?',
    'Not that. Your knight can **check him and take away his escape squares** in one jump.':
      'Pas ça. Ton cavalier peut **lui faire échec et lui retirer ses cases de fuite** en un seul saut.',
    '**Knight to e7.**': '**Le cavalier en e7.**',
    'Kh7. **Kh8 loses the same way.**': 'Kh7. **Kh8 perd de la même façon.**',
    'His own pawns trap him on the edge. **The h-file is wide open.**':
      'Ses propres pions le piègent sur le bord. **La colonne h est grande ouverte.**',
    'Not that. His own pawns trap him on the edge. **The h-file is wide open.**':
      'Pas ça. Ses propres pions le piègent sur le bord. **La colonne h est grande ouverte.**',
    '**Queen to h1.**': '**La dame en h1.**',
    '**Ne7+.** He gets pushed to the edge. **Two squares, both losing.**':
      '**Ne7+.** Il est repoussé sur le bord. **Deux cases, et les deux perdent.**',
    '**Qh1#.** Your knight holds g6 and g8, his own pawn blocks g7, and **the h-file is completely open**.':
      '**Qh1#.** Ton cavalier tient g6 et g8, son propre pion bloque g7, et **la colonne h est complètement ouverte**.',
    "Anastasia's Mate": 'Mat d’Anastasia',
    'No. In a Smothered Mate the **knight gives the check**. Here the knight only shuts the doors, and **the queen mates on the file**.':
      'Non. Dans un mat étouffé, c’est **le cavalier qui fait échec**. Ici, le cavalier ferme seulement les portes, et **la dame mate sur la colonne**.',
    "**Anastasia's Mate.** The knight shuts the escape squares, his own pawn blocks the rest, and **the queen mates down the h-file**.":
      '**Mat d’Anastasia.** Le cavalier ferme les cases de fuite, son propre pion bloque le reste, et **la dame mate le long de la colonne h**.',
    'The quiet check': 'L’échec discret',
    'This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**':
      'Ce coup ne prend rien. Il fait échec et **lui retire sa case de fuite**. **Regarde ton fou.**',
    'Not that. This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**':
      'Pas ça. Ce coup ne prend rien. Il fait échec et **lui retire sa case de fuite**. **Regarde ton fou.**',
    '**Bishop to f6.**': '**Le fou en f6.**',
    'He went to g8. **Your rook on h2 owns the whole h-file.**':
      'Il est allé en g8. **Ta tour h2 tient toute la colonne h.**',
    'Not that. **Your rook on h2 owns the whole h-file.**': 'Pas ça. **Ta tour h2 tient toute la colonne h.**',
    '**Rook to h8.**': '**La tour en h8.**',
    '**Bf6+.** Quiet-looking check. Your rook on f4 protects the bishop, and **from f6 it keeps watching g7**. One square left for the king.':
      '**Bf6+.** Un échec d’apparence discrète. Ta tour f4 protège le fou, et **depuis f6, il continue de surveiller g7**. Il ne reste qu’une case au roi.',
    '**Rh8#.** The bishop holds g7, the rook mates on the file.':
      '**Rh8#.** Le fou tient g7, la tour mate sur la colonne.',
    'Hardest: give up the queen': 'Le plus dur : sacrifie la dame',
    "You're Black. **Find mate in two.**": 'Tu joues les Noirs. **Trouve le mat en deux.**',
    "Hardest one. **It starts with giving up your queen.** Find the check he's forced to take.":
      'Le plus dur. **Ça commence par le sacrifice de ta dame.** Trouve l’échec qu’il est obligé de prendre.',
    "Not that. **It starts with giving up your queen.** Find the check he's forced to take.":
      'Pas ça. **Ça commence par le sacrifice de ta dame.** Trouve l’échec qu’il est obligé de prendre.',
    '**Queen to b2.**': '**La dame en b2.**',
    'His queen took yours. **Look what still hits b2.**':
      'Sa dame a pris la tienne. **Regarde ce qui frappe encore b2.**',
    'Not that. **Look what still hits b2.**': 'Pas ça. **Regarde ce qui frappe encore b2.**',
    '**Pawn takes on b2.**': '**Le pion prend en b2.**',
    "**Qb2+.** His king can't take, your c3 pawn guards b2. **He has to take with the queen.**":
      '**Qb2+.** Son roi ne peut pas prendre, ton pion c3 protège b2. **Il doit prendre avec la dame.**',
    '**cxb2#.** A pawn mates. Your knight covers b1, his own pawn blocks a2, and **your bishop on g7 guards the pawn**.':
      '**cxb2#.** Un pion fait mat. Ton cavalier contrôle b1, son propre pion bloque a2, et **ton fou g7 protège le pion**.',
    'You mastered the mate in two today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le mat en deux coups. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 25
  'l2-d25-pawn-races': {
    'Pawn Races': 'Les courses de pions',
    'Count it. Then look again.': 'Compte. Puis regarde encore.',
    "A race is calculation, not instinct. **Count the moves, see who queens first**, then check the position with both queens on the board. And sometimes the fastest way to win is to **give up a pawn on purpose. That's a breakthrough.**":
      'Une course, c’est du calcul, pas de l’instinct. **Compte les coups, regarde qui fait dame en premier**, puis vérifie la position avec les deux dames sur l’échiquier. Et parfois, le moyen le plus rapide de gagner, c’est de **sacrifier un pion exprès. Ça, c’est une percée.**',
    'Pawn races': 'Courses de pions',
    'Both sides push, and the kings are too far away to help. **Count the moves each pawn needs.** The side to move often wins. Then check one more thing: **what happens once both queens are on the board.**':
      'Les deux camps poussent, et les rois sont trop loin pour aider. **Compte les coups dont chaque pion a besoin.** Le camp qui a le trait gagne souvent. Puis vérifie une chose de plus : **ce qui se passe une fois les deux dames sur l’échiquier.**',
    'Start racing': 'Lance la course',
    'Predict the race': 'Prédis la course',
    'Both sides just push. White to move. **Who wins?**':
      'Les deux camps ne font que pousser. Les Blancs jouent. **Qui gagne ?**',
    White: 'Les Blancs',
    Black: 'Les Noirs',
    Draw: 'Nulle',
    'Count it out. White needs **5 moves** with the double step, and so does Black. **Who moves first?**':
      'Compte. Les Blancs ont besoin de **5 coups** avec le double pas, et les Noirs aussi. **Qui joue en premier ?**',
    '**White.** Same number of moves, and White moves first, so **White queens one tempo sooner**.':
      '**Les Blancs.** Même nombre de coups, et les Blancs jouent en premier, donc **ils font dame un temps plus tôt**.',
    'Legal, and maybe not even bad. **Always take the strongest piece: the Queen.**':
      'C’est légal, et peut-être même pas mauvais. **Prends toujours la pièce la plus forte : la dame.**',
    'Simple count': 'Simple calcul',
    '**Now play it out.**': '**Maintenant, joue-la jusqu’au bout.**',
    'Use the **double step**. Every tempo counts.': 'Utilise le **double pas**. Chaque temps compte.',
    'Not that. **Push the a-pawn two squares.** Every tempo counts.':
      'Pas ça. **Avance le pion a de deux cases.** Chaque temps compte.',
    'Not that. **Keep pushing the a-pawn.**': 'Pas ça. **Continue de pousser le pion a.**',
    '**Push the a-pawn.**': '**Pousse le pion a.**',
    '**a8=Q+.** You queen first, with check. He has to deal with the check, and **your queen already covers h1**.':
      '**a8=Q+.** Tu fais dame en premier, avec échec. Il doit parer l’échec, et **ta dame contrôle déjà h1**.',
    "You're Black, and it's your move. Count the moves. **Who wins?**":
      'Tu joues les Noirs, et c’est à toi. Compte les coups. **Qui gagne ?**',
    'Black needs **4 moves**, White needs **4 too**. Black moves first and queens one move sooner. **Does that actually win?**':
      'Les Noirs ont besoin de **4 coups**, les Blancs **aussi de 4**. Les Noirs jouent en premier et font dame un coup plus tôt. **Est-ce que ça gagne vraiment ?**',
    '**Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything. **Counting tells you who queens first. Not who wins.**':
      '**Nulle.** Les Noirs font dame en premier, et les Blancs **juste après**. Avec les deux dames sur l’échiquier, personne ne peut forcer quoi que ce soit. **Compter te dit qui fait dame en premier. Pas qui gagne.**',
    'The trap': 'Le piège',
    "You're Black. **Now play it out.**": 'Tu joues les Noirs. **Maintenant, joue-la jusqu’au bout.**',
    'Push the g-pawn. **Every tempo counts.**': 'Pousse le pion g. **Chaque temps compte.**',
    'Not that. **Push the g-pawn.**': 'Pas ça. **Pousse le pion g.**',
    'Not that. **Keep pushing the g-pawn.**': 'Pas ça. **Continue de pousser le pion g.**',
    '**Push the g-pawn.**': '**Pousse le pion g.**',
    "Both queens are on. **Equal material, nothing to force.** That's the trap: you queened first and still only got a draw.":
      'Les deux dames sont là. **Matériel égal, rien à forcer.** C’est ça, le piège : tu as fait dame en premier et tu n’as quand même obtenu que la nulle.',
    'This one starts with a trade. White to move. **Who wins?**':
      'Celle-ci commence par un échange. Les Blancs jouent. **Qui gagne ?**',
    "White trades on a5 first. Then **White's a-pawn races Black's g-pawn**. Count from there, and don't stop at who queens first.":
      'Les Blancs échangent d’abord en a5. Ensuite, **le pion a blanc fait la course contre le pion g noir**. Compte à partir de là, et ne t’arrête pas à qui fait dame en premier.',
    "**Draw again.** After the trade, both sides queen almost together. **Same trap as before:** finishing the count isn't the same as knowing who wins.":
      '**Encore nulle.** Après l’échange, les deux camps font dame presque en même temps. **Même piège qu’avant :** finir de compter, ce n’est pas savoir qui gagne.',
    'Trade first, then race': 'D’abord l’échange, ensuite la course',
    'Start with the **trade on a5**.': 'Commence par l’**échange en a5**.',
    'Not that. **Start with the trade: a5.**': 'Pas ça. **Commence par l’échange : a5.**',
    '**Take back on a5.**': '**Reprends en a5.**',
    'Not that. **Take back on a5.**': 'Pas ça. **Reprends en a5.**',
    '**b-pawn takes on a5.**': '**Le pion b prend en a5.**',
    "That draws too. **This one's about the race.** Push the a-pawn.":
      'Ça fait nulle aussi. **Ici, tout se joue sur la course.** Pousse le pion a.',
    'That draws too. **Queen first.**': 'Ça fait nulle aussi. **D’abord la dame.**',
    'Both queens are on, and his came **with check**. Still nothing to force. **Dead equal.**':
      'Les deux dames sont là, et la sienne est arrivée **avec échec**. Toujours rien à forcer. **Égalité parfaite.**',
    'White is about to **give up a pawn on purpose**. White to move. **Who wins?**':
      'Les Blancs vont **sacrifier un pion exprès**. Les Blancs jouent. **Qui gagne ?**',
    "White has **only one pawn move** here. It looks like it just loses a pawn. **It doesn't.**":
      'Ici, les Blancs n’ont **qu’un seul coup de pion**. On dirait qu’il perd juste un pion. **Ce n’est pas le cas.**',
    "**White wins.** That's a **pawn breakthrough**: c5 gives up a pawn to open the road for **b6**. Nothing stops the b-pawn after that.":
      '**Les Blancs gagnent.** C’est une **percée de pions** : c5 sacrifie un pion pour ouvrir la route à **b6**. Ensuite, plus rien n’arrête le pion b.',
    Breakthrough: 'Percée',
    'Your only pawn move is the one. **Give it up.**': 'Ton seul coup de pion est le bon. **Sacrifie-le.**',
    'Not that. **Sacrifice a pawn to open the way.**': 'Pas ça. **Sacrifie un pion pour ouvrir la voie.**',
    'His b-pawn is gone. **Nothing guards b6 now.**': 'Son pion b a disparu. **Plus rien ne garde b6.**',
    'Not that. **Push to b6.**': 'Pas ça. **Pousse en b6.**',
    "**c5.** He took. Now look: **his pawns on a5 and c5 can't touch b6.**":
      '**c5.** Il a pris. Maintenant, regarde : **ses pions a5 et c5 ne peuvent pas toucher b6.**',
    'That still wins, slower. **Find the breakthrough.**':
      'Ça gagne aussi, mais plus lentement. **Trouve la percée.**',
    'Not that. **Keep pushing the b-pawn.**': 'Pas ça. **Continue de pousser le pion b.**',
    '**Push the b-pawn.**': '**Pousse le pion b.**',
    "**b8=Q+.** One pawn given up, one queen made. **That's a breakthrough.**":
      '**b8=Q+.** Un pion sacrifié, une dame obtenue. **Ça, c’est une percée.**',
    "You're Black, **three pawns against two** on the kingside. Black to move. **Who wins?**":
      'Tu joues les Noirs, **trois pions contre deux** sur l’aile roi. Les Noirs jouent. **Qui gagne ?**',
    "Black has a push that **gives up a pawn on purpose**, to drag White's g-pawn off g3. **Look again.**":
      'Les Noirs ont une avance qui **sacrifie un pion exprès**, pour arracher le pion g blanc de g3. **Regarde encore.**',
    '**Black wins.** Another **breakthrough**: h4 lures the g3 pawn away, and **your g-pawn gets a clear road**.':
      '**Les Noirs gagnent.** Encore une **percée** : h4 attire le pion g3 ailleurs, et **ton pion g a la voie libre**.',
    'Hardest: breakthrough for Black': 'Le plus dur : la percée pour les Noirs',
    'Give up a pawn to **drag his g-pawn off g3**.': 'Sacrifie un pion pour **arracher son pion g de g3**.',
    'Not that. **Which push drags his g-pawn away?**': 'Pas ça. **Quelle avance éloigne son pion g ?**',
    '**g3 is empty.** Nothing stands in front of your g-pawn.':
      '**g3 est vide.** Plus rien devant ton pion g.',
    '**h4.** He took. **g3 is empty now.**': '**h4.** Il a pris. **g3 est vide maintenant.**',
    "**g1=Q.** You gave up a pawn, and **his king was never close enough**. Breakthrough, from Black's side this time.":
      '**g1=Q.** Tu as sacrifié un pion, et **son roi n’a jamais été assez proche**. Une percée, côté Noirs cette fois.',
    'You mastered the pawn races today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé les courses de pions. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 26
  'l2-d26-deflection': {
    Deflection: 'La déviation',
    'Find the only defender. Then move it.': 'Trouve le seul défenseur. Puis éloigne-le.',
    'Every time, one piece was **the only thing holding something together**. A check, a pawn push, a sacrifice: **make it leave, then take what it guarded.**':
      'À chaque fois, une pièce était **la seule à tout faire tenir**. Un échec, une avance de pion, un sacrifice : **oblige-la à partir, puis prends ce qu’elle gardait.**',
    '**Force a defender away from its post**, usually with a check, then take what it was guarding. Ask one question: **what is this piece the only defender of?**':
      '**Force un défenseur à quitter son poste**, en général avec un échec, puis prends ce qu’il gardait. Pose-toi une question : **de quoi cette pièce est-elle le seul défenseur ?**',
    Start: 'Commencer',
    'Worked example': 'Exemple commenté',
    "Let's walk through this one together. **Find the defender first.** His knight on c6 guards two squares: **a7 and d8**. Your bishop wants a7. Follow the arrow.":
      'Faisons celui-ci ensemble. **Trouve d’abord le défenseur.** Son cavalier c6 garde deux cases : **a7 et d8**. Ton fou veut a7. Suis la flèche.',
    'Check him on **d8**. The knight is the only piece that can take.':
      'Fais-lui échec en **d8**. Le cavalier est la seule pièce qui peut prendre.',
    'Not that. **Follow the arrow: Rd8+.**': 'Pas ça. **Suis la flèche : Rd8+.**',
    'He took with the knight. **Look what the knight just left behind: a7.**':
      'Il a pris avec le cavalier. **Regarde ce que le cavalier vient de laisser derrière lui : a7.**',
    'Your bishop can reach a7 now. **Nobody guards it.**':
      'Ton fou peut atteindre a7 maintenant. **Personne ne la garde.**',
    'Not that. **Follow the arrow: bishop to a7.**': 'Pas ça. **Suis la flèche : le fou en a7.**',
    '**Rd8+.** Your rook checks on the back rank. Blocking with Rc8 runs straight into bxc8=Q mate. **Taking with the knight is his only real try.**':
      '**Rd8+.** Ta tour fait échec sur la dernière rangée. S’interposer avec Rc8 mène tout droit à bxc8=Q mat. **Prendre avec le cavalier, c’est son seul vrai essai.**',
    '**Ba7#.** The knight guarded a7, your check dragged it to d8, and the bishop walked in. Your king and b7 pawn cover the rest. **Now you find them.**':
      '**Ba7#.** Le cavalier gardait a7, ton échec l’a attiré en d8, et le fou est entré. Ton roi et ton pion b7 couvrent le reste. **Maintenant, à toi de les trouver.**',
    'Drag the king away': 'Éloigne le roi',
    "**Find White's best move.**": '**Trouve le meilleur coup des Blancs.**',
    'Your passed pawn can **check the king twice in a row**. Keep checking until he has to let go of f8.':
      'Ton pion passé peut **faire échec au roi deux fois de suite**. Continue les échecs jusqu’à ce qu’il doive lâcher f8.',
    "Not that. **Your d-pawn can check the king.** What's he defending?":
      'Pas ça. **Ton pion d peut faire échec au roi.** Que défend-il ?',
    'Ke8. **Still guarding f8.** Check him again.': 'Ke8. **Il garde toujours f8.** Refais-lui échec.',
    '**Push again, with check.**': '**Pousse encore, avec échec.**',
    'Not that. **One more pawn check.**': 'Pas ça. **Encore un échec de pion.**',
    '**f8 has no defender.**': '**f8 n’a plus de défenseur.**',
    'Not that. **Nobody guards f8 anymore.**': 'Pas ça. **Plus personne ne garde f8.**',
    '**Rook takes on f8.**': '**La tour prend en f8.**',
    '**d6+.** He has to answer the check first.': '**d6+.** Il doit d’abord parer l’échec.',
    '**d7+.** He took the pawn, and **f8 is on its own now**.':
      '**d7+.** Il a pris le pion, et **f8 est maintenant toute seule**.',
    '**A whole rook for a pawn.** The checks dragged his king off f8. Any square he picked after d6+ loses the same way.':
      '**Une tour entière contre un pion.** Les échecs ont arraché son roi de f8. Quelle que soit la case choisie après d6+, il perd de la même façon.',
    'A knight defender': 'Un cavalier défenseur',
    'Your queen wants c3, and **a knight guards it**. Can you force that knight to move?':
      'Ta dame veut c3, et **un cavalier la garde**. Peux-tu forcer ce cavalier à bouger ?',
    'Not that. **The knight on d5 guards c3.** Make it move first.':
      'Pas ça. **Le cavalier d5 garde c3.** Oblige-le d’abord à bouger.',
    '**c3 is wide open now.**': '**c3 est grande ouverte maintenant.**',
    'Not that. **Nothing guards his queen now.**': 'Pas ça. **Plus rien ne garde sa dame.**',
    '**Queen takes on c3.**': '**La dame prend en c3.**',
    '**Re7+.** Only the knight could deal with this check. **It had to take.**':
      '**Re7+.** Seul le cavalier pouvait parer cet échec. **Il a dû prendre.**',
    '**His queen falls.** The knight was the only defender, and your check pulled it away.':
      '**Sa dame tombe.** Le cavalier était le seul défenseur, et ton échec l’a éloigné.',
    'Check the defender away': 'Éloigne le défenseur par un échec',
    "You're Black. **Find your best move.**": 'Tu joues les Noirs. **Trouve ton meilleur coup.**',
    'Your queen is staring at d4. **Something defends it.** Find the check that removes it.':
      'Ta dame fixe d4. **Quelque chose la défend.** Trouve l’échec qui l’élimine.',
    'Not that. **The rook on d1 guards his queen.** Check it away.':
      'Pas ça. **La tour d1 garde sa dame.** Éloigne-la par un échec.',
    '**d4 has no defender now.**': '**d4 n’a plus de défenseur.**',
    '**Queen takes on d4.**': '**La dame prend en d4.**',
    "**Re1+.** His rook had to take. Blocking with the queen on g1 loses her too: **you'd just take it with check.**":
      '**Re1+.** Sa tour a dû prendre. S’interposer avec la dame en g1 la perd aussi : **tu la prendrais simplement avec échec.**',
    '**Queen for a rook.** The d1 rook was the only defender, and one check pulled it off the file.':
      '**Une dame contre une tour.** La tour d1 était le seul défenseur, et un seul échec l’a arrachée de la colonne.',
    'Sacrifice the rook': 'Sacrifie la tour',
    'His king is **the only defender of his queen**. What if you gave up your rook to move it?':
      'Son roi est **le seul défenseur de sa dame**. Et si tu sacrifiais ta tour pour le déplacer ?',
    'Not that. **His king is the only thing guarding c7.**': 'Pas ça. **Son roi est le seul à garder c7.**',
    '**His king left c7 behind.**': '**Son roi a abandonné c7.**',
    '**Queen takes on c7.**': '**La dame prend en c7.**',
    "**Ra8+.** A real sacrifice. He took. If he'd run to b7 instead, **Ra7+ does the same job again**.":
      '**Ra8+.** Un vrai sacrifice. Il a pris. S’il avait fui en b7, **Ra7+ faisait encore le même travail**.',
    '**Rook for a queen.** You gave up the rook on purpose, and the king had to leave his queen.':
      '**Une tour contre une dame.** Tu as sacrifié la tour exprès, et le roi a dû abandonner sa dame.',
    'Hardest: two rooks, one defender': 'Le plus dur : deux tours, un seul défenseur',
    'Two rooks on the back rank, **only one of them can move**. Which one guards b2?':
      'Deux tours sur la dernière rangée, **une seule peut bouger**. Laquelle garde b2 ?',
    'Not that. **Which rook really guards b2?** Make it leave.':
      'Pas ça. **Quelle tour garde vraiment b2 ?** Oblige-la à partir.',
    '**b2 has no defender now.**': '**b2 n’a plus de défenseur.**',
    '**Queen takes on b2.**': '**La dame prend en b2.**',
    '**Rc8+.** The a8 rook is stuck behind b8, so **only b8 could answer**. It took, and left b2 behind.':
      '**Rc8+.** La tour a8 est coincée derrière b8, donc **seule b8 pouvait répondre**. Elle a pris, et a abandonné b2.',
    '**His queen falls.** Two rooks looked like two defenders. **Only one could move, and you pulled it away.**':
      '**Sa dame tombe.** Deux tours ressemblaient à deux défenseurs. **Une seule pouvait bouger, et tu l’as éloignée.**',
    'You mastered the deflection today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la déviation. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 27
  'l2-d27-decoy-pawn': {
    'Decoy Pawn': 'Le pion leurre',
    'Bait on one side. Win on the other.': 'L’appât d’un côté. La victoire de l’autre.',
    'Ask one question: **is this pawn doing anything right now, or is it just bait?** When it is bait, let it go. **The real win is happening on the other side of the board.**':
      'Pose-toi une question : **ce pion sert-il à quelque chose en ce moment, ou n’est-ce qu’un appât ?** Si c’est un appât, laisse-le partir. **La vraie victoire se joue de l’autre côté de l’échiquier.**',
    Decoy: 'Leurre',
    "A decoy is **a pawn you let go on purpose**. While he's busy collecting it, **you win somewhere else**. Ask yourself: is this pawn doing anything for me, or is it just bait?":
      'Un leurre, c’est **un pion que tu laisses partir exprès**. Pendant que l’adversaire s’occupe de le ramasser, **tu gagnes ailleurs**. Demande-toi : ce pion fait-il quelque chose pour moi, ou n’est-ce qu’un appât ?',
    'Start!': 'C’est parti !',
    'Watch the decoy': 'Regarde le leurre',
    'Just watch this one. **White lets the h-pawn go on purpose.** Click **Show me** to start.':
      'Regarde simplement celle-ci. **Les Blancs laissent partir le pion h exprès.** Clique sur **Montre-moi** pour commencer.',
    'Show me': 'Montre-moi',
    'Watch both sides.': 'Regarde les deux côtés.',
    DECOY: 'LEURRE',
    RUNNER: 'COUREUR',
    '**a5.** White pushes the a-pawn and ignores the h-pawn. **That h-pawn is the decoy.**':
      '**a5.** Les Blancs poussent le pion a et ignorent le pion h. **Ce pion h, c’est le leurre.**',
    "**Kf5.** Black's king heads for h5. A free pawn is hard to ignore.":
      '**Kf5.** Le roi noir file vers h5. Un pion gratuit, difficile de l’ignorer.',
    "**a6.** White keeps marching. **The plan doesn't change.**":
      '**a6.** Les Blancs continuent d’avancer. **Le plan ne change pas.**',
    '**Kg5.** One square closer to the bait.': '**Kg5.** Une case plus près de l’appât.',
    '**a7.** One step from queening. Black is about to spend a whole move on one pawn.':
      '**a7.** À un pas de faire dame. Les Noirs vont dépenser un coup entier pour un seul pion.',
    "**Kxh5.** He took the bait. It feels like winning a pawn. **It's the losing move: it did nothing to stop the real one.**":
      '**Kxh5.** Il a mordu à l’appât. On a l’impression de gagner un pion. **C’est le coup perdant : il n’a rien fait pour arrêter le vrai pion.**',
    'BAIT TAKEN': 'APPÂT PRIS',
    '**a8=Q.** While his king took a detour for one pawn, **this one walked in for free.**':
      '**a8=Q.** Pendant que son roi faisait un détour pour un seul pion, **celui-ci est passé gratuitement.**',
    QUEEN: 'DAME',
    "That's a decoy. **Now you try it.**": 'Ça, c’est un leurre. **À toi d’essayer.**',
    "Don't rescue the bait": 'Ne sauve pas l’appât',
    'Your turn. **Find the best move, then win it.** He plays the best defense there is. Ask yourself: **does your a-pawn need help right now?**':
      'À toi. **Trouve le meilleur coup, puis gagne la partie.** Il joue la meilleure défense possible. Demande-toi : **ton pion a a-t-il besoin d’aide en ce moment ?**',
    "**a6** looks natural. **bxa6** just takes it, and your extra pawn is gone. That's a draw. The a-pawn isn't in danger: **leave it alone.**":
      '**a6** a l’air naturel. **bxa6** le prend simplement, et ton pion de plus a disparu. C’est nulle. Le pion a n’est pas en danger : **laisse-le tranquille.**',
    "That lets the win slip. **It's not winning anymore.** Try another move.":
      'Avec ça, la victoire t’échappe. **Ce n’est plus gagnant.** Essaie un autre coup.',
    "That's a draw. Back to the start. **Leave the a-pawn alone and use your king.**":
      'C’est nulle. Retour au début. **Laisse le pion a tranquille et utilise ton roi.**',
    '**Queen.** You left the bait alone and won it against the best defense.':
      '**Dame.** Tu as laissé l’appât tranquille et tu as gagné contre la meilleure défense.',
    'Hardest: the decoy only works right now': 'Le plus dur : le leurre ne marche que maintenant',
    "Hardest one. **Find White's best move, and don't waste a tempo.**":
      'Le plus dur. **Trouve le meilleur coup des Blancs, et ne perds pas un seul temps.**',
    "Too slow. **That's only a draw:** his b-pawn and king get organized in time. The decoy has to go **now**.":
      'Trop lent. **Ce n’est que nulle :** son pion b et son roi s’organisent à temps. Le leurre doit partir **maintenant**.',
    "That's a draw. Back to the start. **The decoy has to go right away.**":
      'C’est nulle. Retour au début. **Le leurre doit partir tout de suite.**',
    "**Queen.** You sent the decoy right on time, and **his king couldn't cover both sides**.":
      '**Dame.** Tu as envoyé le leurre pile au bon moment, et **son roi ne pouvait pas couvrir les deux côtés**.',
    'You mastered the decoy pawn today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le pion leurre. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 28
  'l2-d28-double-attack': {
    'Double Attack': 'L’attaque double',
    'One move. Two threats.': 'Un coup. Deux menaces.',
    'He only gets to answer one. Watch for **knight forks, rooks on open lines, queens on two diagonals**. And sometimes a double attack is **the first move of a mate**.':
      'Il ne peut répondre qu’à une seule. Guette les **fourchettes de cavalier, les tours sur les lignes ouvertes, les dames sur deux diagonales**. Et parfois, une attaque double est **le premier coup d’un mat**.',
    'Double attack': 'Attaque double',
    'A double attack is **one move, two threats**. He can only answer one. Knights do it best, any piece can. **A double attack with check is the hardest to escape.**':
      'Une attaque double, c’est **un coup, deux menaces**. Il ne peut répondre qu’à une seule. Les cavaliers sont les meilleurs pour ça, mais toutes les pièces peuvent le faire. **Une attaque double avec échec est la plus difficile à éviter.**',
    Start: 'Commencer',
    'Knight fork with check': 'Fourchette de cavalier avec échec',
    "**Find White's best move.**": '**Trouve le meilleur coup des Blancs.**',
    'Your knight on e4 can **check the king on a6** and hit something else from the same square.':
      'Ton cavalier e4 peut **faire échec au roi en a6** et frapper autre chose depuis la même case.',
    'Not that. **Which knight jump checks a6 and hits e6?**':
      'Pas ça. **Quel saut de cavalier fait échec en a6 et frappe e6 ?**',
    'He had to move the king. **Now cash in.**': 'Il a dû bouger le roi. **Maintenant, encaisse.**',
    'Your knight on c5 is **still hitting the rook**.': 'Ton cavalier c5 **attaque toujours la tour**.',
    'Not that. **Take the rook.**': 'Pas ça. **Prends la tour.**',
    '**Knight takes on e6.**': '**Le cavalier prend en e6.**',
    '**Nc5+.** Check on the king, and the same knight **hits the rook on e6**. He has to answer the check first.':
      '**Nc5+.** Échec au roi, et le même cavalier **frappe la tour e6**. Il doit d’abord parer l’échec.',
    '**A whole rook.** The check came first, so he never had time to save it.':
      '**Une tour entière.** L’échec est venu en premier, donc il n’a jamais eu le temps de la sauver.',
    'Same fork, from Black': 'Même fourchette, côté Noirs',
    "You're Black. **Find your best move.**": 'Tu joues les Noirs. **Trouve ton meilleur coup.**',
    'Your knight on g4 can **check the king on g2** and hit his bishop on c4 at the same time.':
      'Ton cavalier g4 peut **faire échec au roi en g2** et frapper son fou c4 en même temps.',
    'Not that. **Which knight jump checks g2 and hits c4?**':
      'Pas ça. **Quel saut de cavalier fait échec en g2 et frappe c4 ?**',
    'His king moved. **The bishop is still hanging.**': 'Son roi a bougé. **Le fou est toujours en prise.**',
    'Your knight on e3 is **hitting the bishop on c4**.': 'Ton cavalier e3 **attaque le fou c4**.',
    'Not that. **Take the bishop.**': 'Pas ça. **Prends le fou.**',
    '**Knight takes on c4.**': '**Le cavalier prend en c4.**',
    '**Ne3+.** Check first, and the knight **already hits c4**. Same idea as before, from the other side.':
      '**Ne3+.** D’abord l’échec, et le cavalier **frappe déjà c4**. Même idée qu’avant, de l’autre côté.',
    '**A free bishop.** Wherever his king went, nothing was guarding c4.':
      '**Un fou gratuit.** Où que soit allé son roi, rien ne gardait c4.',
    'Fork without check': 'Fourchette sans échec',
    '**Nxa5?** Greedy. **Rxc1+** and your rook is gone. Look for a check first.':
      '**Nxa5 ?** Trop gourmand. **Rxc1+** et ta tour disparaît. Cherche d’abord un échec.',
    'No check this time. Find the square where your knight **hits two pieces that cannot protect each other**.':
      'Pas d’échec cette fois. Trouve la case d’où ton cavalier **frappe deux pièces qui ne peuvent pas se protéger l’une l’autre**.',
    'Not that. **Which knight jump hits both b8 and a5?**':
      'Pas ça. **Quel saut de cavalier frappe à la fois b8 et a5 ?**',
    'He moved the rook to c8. **Careful:** look at that rook before you grab anything.':
      'Il a joué la tour en c8. **Attention :** regarde cette tour avant de prendre quoi que ce soit.',
    'Your knight can **check the king and hit the rook on c8** in one jump.':
      'Ton cavalier peut **faire échec au roi et frapper la tour c8** en un seul saut.',
    'Not that. **Find the knight check.**': 'Pas ça. **Trouve l’échec de cavalier.**',
    '**The rook on c8 is hanging.**': '**La tour c8 est en prise.**',
    'Not that. **The rook on c8 is hanging.**': 'Pas ça. **La tour c8 est en prise.**',
    '**Take on c8.**': '**Prends en c8.**',
    '**Nc6!** The knight hits **the rook and the bishop** at once.':
      '**Nc6 !** Le cavalier frappe **la tour et le fou** à la fois.',
    '**Ne7+!** Check, and the knight **hits the rook on c8**. A second fork.':
      '**Ne7+ !** Échec, et le cavalier **frappe la tour c8**. Une deuxième fourchette.',
    '**A whole rook.** Two forks in a row: rook and bishop, then king and rook. His best try was **Bd2** right after Nc6, hitting your rook. Even then you stand better.':
      '**Une tour entière.** Deux fourchettes de suite : tour et fou, puis roi et tour. Son meilleur essai était **Bd2** juste après Nc6, en attaquant ta tour. Même là, tu es mieux.',
    'Rook fork, win it back': 'Fourchette de tour, récupère la pièce',
    "**Find White's best move.** You're **down a piece** here. Win it back.":
      '**Trouve le meilleur coup des Blancs.** Ici, tu as **une pièce de moins**. Récupère-la.',
    'The **f-file is wide open**. Where does your rook land with check and line up with something on the same rank?':
      'La **colonne f est grande ouverte**. Où ta tour se pose-t-elle avec échec en s’alignant sur quelque chose sur la même rangée ?',
    'Not that. **Use the open f-file.**': 'Pas ça. **Utilise la colonne f ouverte.**',
    'He dealt with the check. **The 7th rank is still yours.**':
      'Il a paré l’échec. **La 7e rangée est toujours à toi.**',
    'Your rook on f7 is **looking straight down the 7th rank**.':
      'Ta tour f7 **vise tout droit le long de la 7e rangée**.',
    '**Rook takes on b7.**': '**La tour prend en b7.**',
    '**Rf7+.** Check on the king, and the rook **lines up with the bishop on b7**.':
      '**Rf7+.** Échec au roi, et la tour **s’aligne sur le fou b7**.',
    '**Piece back.** You started a piece down. **The fork is what won it back.**':
      '**Pièce récupérée.** Tu as commencé avec une pièce de moins. **C’est la fourchette qui l’a regagnée.**',
    'Queen on two diagonals': 'La dame sur deux diagonales',
    'Your queen can **check along one diagonal** and sit on another one pointing at his rook.':
      'Ta dame peut **faire échec sur une diagonale** et se placer sur une autre qui vise sa tour.',
    'Not that. **Find the queen check that also looks at a8.**':
      'Pas ça. **Trouve l’échec de dame qui vise aussi a8.**',
    '**The a8 rook is still on your diagonal.**': '**La tour a8 est toujours sur ta diagonale.**',
    '**Queen takes on a8.**': '**La dame prend en a8.**',
    '**Qc6+.** His only legal move is to block with the queen. **Your queen is still looking at a8.**':
      '**Qc6+.** Son seul coup légal est de s’interposer avec la dame. **Ta dame vise toujours a8.**',
    '**Qxa8+.** A whole rook, **with check again**. He never got a move to save it.':
      '**Qxa8+.** Une tour entière, **encore avec échec**. Il n’a jamais eu un coup pour la sauver.',
    'Hardest: double attack into mate': 'Le plus dur : l’attaque double qui mène au mat',
    "Hardest one. **Find White's best move.** It's forced mate if you find the idea.":
      'Le plus dur. **Trouve le meilleur coup des Blancs.** C’est un mat forcé si tu trouves l’idée.',
    "That's also mate in five. **This lesson starts with the queen.** Find the queen check.":
      'Ça fait aussi mat en cinq. **Cette leçon commence par la dame.** Trouve l’échec de dame.',
    'Your queen on h3 is **lined up with his king on h7**. What if you take the pawn in the way, with check?':
      'Ta dame h3 est **alignée sur son roi h7**. Et si tu prenais le pion qui gêne, avec échec ?',
    'Not that. **Open the h-file, with check.**': 'Pas ça. **Ouvre la colonne h, avec échec.**',
    '**Queen takes on h5.**': '**La dame prend en h5.**',
    'He blocked with the knight. **Now tear it open.**':
      'Il s’est interposé avec le cavalier. **Maintenant, fais tout sauter.**',
    'Give the queen back. **Take on h6, with check.**': 'Rends la dame. **Prends en h6, avec échec.**',
    'Not that. **Sacrifice the queen on h6.**': 'Pas ça. **Sacrifie la dame en h6.**',
    '**Queen takes on h6.**': '**La dame prend en h6.**',
    'His king had to take. **Now bring a rook to the h-file.**':
      'Son roi a dû prendre. **Maintenant, amène une tour sur la colonne h.**',
    'Your d1 rook can **reach the h-file in two moves**. Start with d2.':
      'Ta tour d1 peut **atteindre la colonne h en deux coups**. Commence par d2.',
    'Not that. **Get a rook to the h-file.**': 'Pas ça. **Amène une tour sur la colonne h.**',
    '**Rook to d2.**': '**La tour en d2.**',
    'Nothing stops it. **Check him on the h-file.**': 'Rien ne l’arrête. **Fais-lui échec sur la colonne h.**',
    '**Rook to h2, with check.**': '**La tour en h2, avec échec.**',
    'Not that. **Check on the h-file.**': 'Pas ça. **Échec sur la colonne h.**',
    'He blocked with the queen. **Finish it.**': 'Il s’est interposé avec la dame. **Termine.**',
    '**Take the queen on h4.** That is mate.': '**Prends la dame en h4.** C’est mat.',
    'Not that. **Take on h4.**': 'Pas ça. **Prends en h4.**',
    '**Qxh5+.** Check, and the **h-file is open now**.': '**Qxh5+.** Échec, et la **colonne h est ouverte maintenant**.',
    '**Qxh6+.** The queen goes, and his king is **dragged out to h6**.':
      '**Qxh6+.** La dame disparaît, et son roi est **attiré dehors en h6**.',
    '**Rd2.** Quiet, and **every answer loses**. The rook is coming to h2.':
      '**Rd2.** Un coup tranquille, et **toutes les réponses perdent**. La tour arrive en h2.',
    '**Rh2+.** Only a block is left.': '**Rh2+.** Il ne reste qu’à s’interposer.',
    '**Rxh4#.** One check opened the file, one sacrifice pulled the king out, and the rook did the rest.':
      '**Rxh4#.** Un échec a ouvert la colonne, un sacrifice a sorti le roi, et la tour a fait le reste.',
    'You mastered the double attack today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé l’attaque double. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 29
  'l2-d29-box-method': {
    'The One-Rook Mate': 'Le mat avec une tour',
    'Box closed.': 'Boîte fermée.',
    "Four pictures, every time: **the L approach, the face-off, the rook switching sides** when it's attacked, and **handing over the move** when you can't advance. That's the whole technique. Next lesson, you run it yourself.":
      'Quatre images, à chaque fois : **l’approche en L, le face-à-face, la tour qui change de côté** quand elle est attaquée, et **passer le trait** quand tu ne peux pas avancer. C’est toute la technique. À la prochaine leçon, c’est toi qui la mènes.',
    "King and rook against a lone king always wins. **Your rook cuts off a rank or a file. Your king walks in to shrink the space.** Four pictures do all the work here: the knight's-move approach, the face-off, the rook switching sides when it's attacked, and handing over the move when you can't advance. Watch for all four. You'll see each one more than once.":
      'Roi et tour contre roi seul, ça gagne toujours. **Ta tour coupe une rangée ou une colonne. Ton roi s’approche pour réduire l’espace.** Quatre images font tout le travail : l’approche en saut de cavalier, le face-à-face, la tour qui change de côté quand elle est attaquée, et passer le trait quand tu ne peux pas avancer. Guette les quatre. Tu verras chacune plus d’une fois.',
    'Start!': 'C’est parti !',
    'Play each move as it shows up. **Drag it, or tap it below.**':
      'Joue chaque coup quand il apparaît. **Fais-le glisser, ou touche-le en dessous.**',
    "Might not be a bad move. **We're drilling one exact method right now.** Play the highlighted move.":
      'Ce n’est peut-être pas un mauvais coup. **On travaille une méthode bien précise pour l’instant.** Joue le coup en surbrillance.',
    'Build the box': 'Construis la boîte',
    "**Ra5.** The rook seals off the whole 5th rank. The king can't cross it. **That's the box.**":
      '**Ra5.** La tour ferme toute la 5e rangée. Le roi ne peut pas la franchir. **Voilà la boîte.**',
    '**Kd3.** Now the king walks in.': '**Kd3.** Maintenant, le roi s’approche.',
    "**Kd4.** See the shape between the kings? **A knight's jump. An L.**":
      '**Kd4.** Tu vois la forme entre les rois ? **Un saut de cavalier. Un L.**',
    'Kd6. **Nowhere to go except deeper into the box.**':
      'Kd6. **Nulle part où aller, sauf plus loin dans la boîte.**',
    "Ke6. Won't retreat. **Retreat and the rook shrinks the box another row.**":
      'Ke6. Il ne veut pas reculer. **S’il recule, la tour réduit la boîte d’une rangée de plus.**',
    'CUT OFF': 'COUPÉE',
    "Kf6. Running from the face-off. **It knows what's coming if it stays.**":
      'Kf6. Il fuit le face-à-face. **Il sait ce qui l’attend s’il reste.**',
    'Keep making **the L**.': 'Continue de faire **le L**.',
    "I 'L' you": 'Le coup du L',
    "I 'L' you with my King": 'Le coup du L avec mon roi',
    "See the shape between the two kings? **That's a knight's jump. An L.** Keep making that shape, one step at a time, until the kings end up face to face. **That face-off is the next picture you need to remember.**":
      'Tu vois la forme entre les deux rois ? **C’est un saut de cavalier. Un L.** Continue de faire cette forme, pas à pas, jusqu’à ce que les rois se retrouvent face à face. **Ce face-à-face, c’est la prochaine image à retenir.**',
    'Got it!': 'Compris !',
    '**Ke4.** Same shape, new square.': '**Ke4.** Même forme, nouvelle case.',
    'Kg6. Still running.': 'Kg6. Il fuit toujours.',
    "Kh6. **Corner's getting close.**": 'Kh6. **Le coin se rapproche.**',
    'FACE-OFF': 'FACE-À-FACE',
    'Kg6. Out of room. **This is the face-off.**': 'Kg6. Plus de place. **Voilà le face-à-face.**',
    'Face-off on the board. **Time for the side check.**':
      'Face-à-face sur l’échiquier. **C’est l’heure de l’échec latéral.**',
    'Face to face': 'Face à face',
    "Kings lined up, one square apart, same file or rank. **Whenever you see this picture, it's time for a side check.** It pushes the king down another row.":
      'Les rois alignés, une case entre eux, sur la même colonne ou rangée. **Chaque fois que tu vois cette image, c’est l’heure de l’échec latéral.** Il repousse le roi d’une rangée de plus.',
    '**Ra6+.** Side check. **Down you go.**': '**Ra6+.** Échec latéral. **Et on recule.**',
    '**Kg5.** Here we go again.': '**Kg5.** C’est reparti.',
    'Kf7. Forced back a row. **The box just got smaller.**':
      'Kf7. Repoussé d’une rangée. **La boîte vient de rétrécir.**',
    CHECK: 'ÉCHEC',
    ATTACKED: 'ATTAQUÉE',
    "Kb7. Not running anymore. **It's going after your rook.**":
      'Kb7. Il ne fuit plus. **Il s’en prend à ta tour.**',
    '**Your rook is attacked.** Switch sides.': '**Ta tour est attaquée.** Change de côté.',
    'Rook switches sides': 'La tour change de côté',
    'Rook under attack? **It just slides to the far end of the same line it is already holding.** Same cutoff. Zero risk.':
      'La tour est attaquée ? **Elle glisse simplement à l’autre bout de la ligne qu’elle tient déjà.** Même barrière. Zéro risque.',
    "**Rh6!** Rook's safe. **The box didn't move an inch.**":
      '**Rh6 !** La tour est à l’abri. **La boîte n’a pas bougé d’un millimètre.**',
    "Kc7. Smart. **Making sure you can't play the L move this time.**":
      'Kc7. Malin. **Il s’assure que tu ne puisses pas jouer le coup en L cette fois.**',
    '**No L move available.** Hand over the move.': '**Pas de coup en L possible.** Passe le trait.',
    MATE: 'MAT',
    'Hand over the move': 'Passe le trait',
    "No L move on the board? **Shift the rook one square along the same line instead.** You're not gaining ground, you're passing the move, so the king has to walk into the face-off on its own next turn.":
      'Pas de coup en L sur l’échiquier ? **Décale plutôt la tour d’une case sur la même ligne.** Tu ne gagnes pas de terrain, tu passes le trait, donc le roi doit entrer de lui-même dans le face-à-face au coup suivant.',
    PASS: 'PASSE',
    "**Rg6!** That's the pass. **Watch what it walks into.**":
      '**Rg6 !** Voilà la passe. **Regarde dans quoi il se jette.**',
    "**Kc5.** L move's back on.": '**Kc5.** Le coup en L est de retour.',
    '**Rg7+.** You know this picture by now.': '**Rg7+.** Tu connais cette image maintenant.',
    'Kb7. Had to move somewhere. **Right back into range.**':
      'Kb7. Il devait bien aller quelque part. **Retour à portée.**',
    "Kb7. Last row's getting close. **Nowhere left to hide.**":
      'Kb7. La dernière rangée se rapproche. **Plus nulle part où se cacher.**',
    'Kb8. One row from the edge.': 'Kb8. À une rangée du bord.',
    'Kb8. **Only square left.**': 'Kb8. **La seule case qui reste.**',
    "**Rg8#.** That's the technique. **Start to finish.**":
      '**Rg8#.** Voilà la technique. **Du début à la fin.**',
    'You mastered the box method today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé la méthode de la boîte. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 30
  'l2-d30-rook-mate-practice': {
    'Rook Mate: Try It Yourself': 'Mat avec une tour : à toi de jouer',
    'Congrats!': 'Bravo !',
    'You just delivered a checkmate!': 'Tu viens de faire échec et mat !',
    'Try it yourself': 'À toi de jouer',
    'Same position as last lesson. **Same method, this time you play it.** Box, L, face-off, switch sides, hand over the move. Stuck? **Hint 1** shows the piece, **Hint 2** shows the move.':
      'Même position qu’à la dernière leçon. **Même méthode, mais cette fois, c’est toi qui joues.** La boîte, le L, le face-à-face, le changement de côté, passer le trait. Tu bloques ? L’**indice 1** montre la pièce, l’**indice 2** montre le coup.',
    "Let's Start": 'C’est parti',
    'Deliver the mate': 'Donne le mat',
    'Your rook and king against the lone king. **Cut it off, box it in, finish it.**':
      'Ta tour et ton roi contre le roi seul. **Coupe-le, enferme-le, termine.**',
    "That's OK. **You're still winning.** We're learning one exact technique here. **Follow the method.**":
      'Pas grave. **Tu gagnes toujours.** Ici, on apprend une technique bien précise. **Suis la méthode.**',
    'That hangs the rook. **No rook, no mate.** Try another move.':
      'Ça laisse la tour en prise. **Pas de tour, pas de mat.** Essaie un autre coup.',
    "That's **stalemate**. No check, and no legal move left. **A draw, not a win.** Try another move.":
      'C’est **pat**. Pas d’échec, et plus aucun coup légal. **Une nulle, pas une victoire.** Essaie un autre coup.',
    'CUT OFF': 'COUPÉE',
    MATE: 'MAT',
    CHECK: 'ÉCHEC',
    PASS: 'PASSE',
    "**Cut off.** The 5th rank is sealed. **That's the box.**":
      '**Coupé.** La 5e rangée est fermée. **Voilà la boîte.**',
    '**Kd3.** King walks in.': '**Kd3.** Le roi s’approche.',
    "**I 'L' you.** Knight's jump between the kings.": '**Le coup du L.** Un saut de cavalier entre les rois.',
    '**L** again.': 'Encore le **L**.',
    '**Side check.** Down a row.': '**Échec latéral.** Une rangée plus bas.',
    '**Rook switches sides.** Same box, zero risk.': '**La tour change de côté.** Même boîte, zéro risque.',
    '**Hand over the move.** He has to walk into it.': '**Passe le trait.** Il doit s’y jeter tout seul.',
    "**L** move's back on.": 'Le coup en **L** est de retour.',
    '**Side check.** One row left.': '**Échec latéral.** Plus qu’une rangée.',
    '**Cut it off first.** Which rank can your rook seal?':
      '**Coupe-le d’abord.** Quelle rangée ta tour peut-elle fermer ?',
    '**Bring your king in.** Toward the box.': '**Rapproche ton roi.** Vers la boîte.',
    "**Make the L.** A knight's jump from his king.": '**Fais le L.** À un saut de cavalier de son roi.',
    'Kg6. **Face-off. Opposition.** You know what comes next.':
      'Kg6. **Face-à-face. Opposition.** Tu sais ce qui vient ensuite.',
    'FACE-OFF': 'FACE-À-FACE',
    '**Kings face to face.** Time for the side check.':
      '**Les rois face à face.** C’est l’heure de l’échec latéral.',
    "Kb7. **Your rook's attacked.**": 'Kb7. **Ta tour est attaquée.**',
    ATTACKED: 'ATTAQUÉE',
    "**Rook's attacked.** Slide it along the same line, far away.":
      '**La tour est attaquée.** Fais-la glisser sur la même ligne, loin.',
    "Kc7. **He's making the L now.** No L move for you.":
      'Kc7. **C’est lui qui fait le L maintenant.** Pas de coup en L pour toi.',
    '**No L move.** Shift the rook one square. Hand over the move.':
      '**Pas de coup en L.** Décale la tour d’une case. Passe le trait.',
    'Kb7. **Face-off. Opposition.**': 'Kb7. **Face-à-face. Opposition.**',
    'Kb8. **Face-off.** Last row.': 'Kb8. **Face-à-face.** Dernière rangée.',
    '**Finish it.** Side check on the last row.': '**Termine.** Échec latéral sur la dernière rangée.',
    '**Rg8#.** No script on the board. **Your technique.**':
      '**Rg8#.** Pas de script sur l’échiquier. **Ta technique à toi.**',
    'Repeat Lesson': 'Recommencer la leçon',
    'You mastered the rook mate today. Come back tomorrow for the next lesson!':
      'Aujourd’hui, tu as maîtrisé le mat avec la tour. Reviens demain pour la prochaine leçon !',
  },

  // Lessons 2 Day 31 - prva zavrsna provera
  'l2-d31-graduation-test-1': {
    'Graduation 2.0: Test 1': 'Examen final 2.0 : épreuve 1',
    'Graduation 2.0 · Test 1': 'Examen final 2.0 · Épreuve 1',
    'Graduation Test 1 of 2': 'Examen final : épreuve 1 sur 2',
    'Everything from Course 2 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.':
      'Tout le Cours 2 jusqu’ici, en une seule épreuve. **Quinze questions**, entre coups sur l’échiquier et quiz. Obtiens **60 %** pour passer à la dernière épreuve.',
    'Start test': 'Commencer l’examen',
    'Smothered mate': 'Mat étouffé',
    'What actually makes a mate **smothered**?': 'Qu’est-ce qui rend vraiment un mat **étouffé** ?',
    'Two rooks mate the king': 'Deux tours matent le roi',
    'Its own pieces block every escape': 'Ses propres pièces bloquent toutes les fuites',
    "The king hasn't moved yet": 'Le roi n’a pas encore bougé',
    "Right. **Its own pieces box it in.** That's why a knight can mate from a square the king can't even touch.":
      'Exact. **Ses propres pièces l’enferment.** C’est pour ça qu’un cavalier peut mater depuis une case que le roi ne peut même pas toucher.',
    "Smothered mate means **the king's own pieces trap it** with no legal escape square. Then a knight mates from right next to it.":
      'Le mat étouffé, c’est quand **les propres pièces du roi le piègent**, sans aucune case de fuite légale. Ensuite, un cavalier le mate juste à côté de lui.',
    "The king's already smothered by its own pieces. **Find mate in one.**":
      'Le roi est déjà étouffé par ses propres pièces. **Trouve le mat en un coup.**',
    'Not mate yet. **The rook and both pawns already block every escape square.** Your knight just needs the right square.':
      'Pas encore mat. **La tour et les deux pions bloquent déjà toutes les cases de fuite.** Ton cavalier n’a besoin que de la bonne case.',
    "**Nf7#.** No square to run, nothing to block with. **That's smothered mate.**":
      '**Nf7#.** Aucune case pour fuir, rien pour s’interposer. **Ça, c’est le mat étouffé.**',
    'Outside passed pawn': 'Pion passé éloigné',
    "White's a-pawn has nothing left in front of it. **Win or Draw?**":
      'Plus rien ne se trouve devant le pion a blanc. **Gain ou nulle ?**',
    Win: 'Gain',
    Draw: 'Nulle',
    "Right. **Win.** That a-pawn has nobody left to stop it, and **chasing it costs Black's king everything.**":
      'Exact. **Gain.** Plus personne ne peut arrêter ce pion a, et **le poursuivre coûte tout au roi noir.**',
    "This is a **Win**. Count Black's king's round trip to stop the a-pawn. **By the time it gets back, White's king has already cleaned up.**":
      'C’est un **gain**. Compte l’aller-retour du roi noir pour arrêter le pion a. **Le temps qu’il revienne, le roi blanc a déjà tout nettoyé.**',
    'Same shape as the last position. **Win or Draw?**': 'Même forme que la position précédente. **Gain ou nulle ?**',
    'Right. **Draw.** Both pawns are stuck facing each other. **No outside passed pawn** to pull a king away.':
      'Exact. **Nulle.** Les deux pions sont bloqués face à face. **Pas de pion passé éloigné** pour attirer un roi au loin.',
    "This is a **Draw**. Neither pawn is passed, so **there's nothing to decoy either king with.**":
      'C’est **nulle**. Aucun des deux pions n’est passé, donc **il n’y a rien pour servir de leurre à l’un ou l’autre roi.**',
    'Pawn race': 'Course de pions',
    '**Black to move.** Count the moves to promotion for both pawns. Who wins the race?':
      '**Les Noirs jouent.** Compte les coups jusqu’à la promotion pour les deux pions. Qui gagne la course ?',
    White: 'Les Blancs',
    Black: 'Les Noirs',
    'Right. **Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything.':
      'Exact. **Nulle.** Les Noirs font dame en premier, et les Blancs **juste après**. Avec les deux dames sur l’échiquier, personne ne peut forcer quoi que ce soit.',
    "It's a **Draw**. Black does queen first. **Counting tells you who queens first. Not who wins.** White queens right after.":
      'C’est **nulle**. Les Noirs font bien dame en premier. **Compter te dit qui fait dame en premier. Pas qui gagne.** Les Blancs font dame juste après.',
    'Passed pawn': 'Pion passé',
    'A pawn is **passed** when...': 'Un pion est **passé** quand...',
    "It's on the 6th rank": 'Il est sur la 6e rangée',
    "It's defended by a pawn": 'Il est défendu par un pion',
    'No enemy pawn ahead on its file or the files next to it':
      'Aucun pion adverse devant lui sur sa colonne ou les colonnes voisines',
    'Right. **Check its own file and both neighbors.** Nothing there, nothing stops it.':
      'Exact. **Vérifie sa colonne et les deux voisines.** Rien là-dessus, rien ne l’arrête.',
    "A pawn is passed when **no enemy pawn on its file or either neighboring file** can block or capture it. Rank and support don't matter.":
      'Un pion est passé quand **aucun pion adverse sur sa colonne ou les colonnes voisines** ne peut le bloquer ou le prendre. La rangée et le soutien ne comptent pas.',
    '**Black to move.** You know this pawn is passed. Now push it home. Tip: **look for a move that gives check first.**':
      '**Les Noirs jouent.** Tu sais que ce pion est passé. Maintenant, emmène-le jusqu’au bout. Astuce : **cherche d’abord un coup qui fait échec.**',
    "That doesn't give check. **White gets time to deal with the a-pawn.** A move that forces the king to react buys the pawn its tempo.":
      'Ce n’est pas échec. **Les Blancs ont le temps de s’occuper du pion a.** Un coup qui force le roi à réagir fait gagner au pion le temps dont il a besoin.',
    "**Rxa1.** The pawn cost White its rook. **That's the tempo paying off.**":
      '**Rxa1.** Le pion a coûté sa tour aux Blancs. **C’est le temps gagné qui paie.**',
    "**Rb1+.** Check first. **White's king has to answer you.**":
      '**Rb1+.** D’abord l’échec. **Le roi blanc doit te répondre.**',
    '**Push the pawn.** Your rook already covers a1.': '**Pousse le pion.** Ta tour contrôle déjà a1.',
    '**Take back on a1.**': '**Reprends en a1.**',
    'Pawn islands': 'Îlots de pions',
    'How many **pawn islands** does White have?': 'Combien d’**îlots de pions** ont les Blancs ?',
    'Right. **3.** a2, c2 and e2, each cut off by an empty file.':
      'Exact. **3.** a2, c2 et e2, chacun coupé par une colonne vide.',
    "It's **3**. Every White pawn here is cut off from the others by a gap. **Check each one.**":
      'C’est **3**. Ici, chaque pion blanc est séparé des autres par un trou. **Vérifie-les un par un.**',
    "Same idea, Black's side this time. How many **pawn islands** does Black have?":
      'Même idée, côté Noirs cette fois. Combien d’**îlots de pions** ont les Noirs ?',
    'Right. **3.** a7-b7, d7-e7, and h7 on its own.': 'Exact. **3.** a7-b7, d7-e7, et h7 tout seul.',
    "It's **3**. Find every empty file between Black's pawns. **There's more than one gap.**":
      'C’est **3**. Trouve toutes les colonnes vides entre les pions noirs. **Il y a plus d’un trou.**',
    'Discovered attack': 'Attaque à la découverte',
    'In a discovered attack, **the piece that moves...**': 'Dans une attaque à la découverte, **la pièce qui bouge...**',
    'Must give check': 'Doit faire échec',
    'Can do anything it wants': 'Peut faire ce qu’elle veut',
    'Must capture something': 'Doit prendre quelque chose',
    'Right. **The moving piece is free to do its own thing.** The danger is the piece that was waiting behind it.':
      'Exact. **La pièce qui bouge est libre de faire ce qu’elle veut.** Le danger, c’est la pièce qui attendait derrière elle.',
    'The piece that moves **can do anything at all**. The real attack comes from the piece it was blocking.':
      'La pièce qui bouge **peut faire absolument n’importe quoi**. La vraie attaque vient de la pièce qu’elle bloquait.',
    "Your knight is standing right in your own bishop's way. **Find White's best move.**":
      'Ton cavalier est en plein sur le chemin de ton propre fou. **Trouve le meilleur coup des Blancs.**',
    "Look at the knight on d4. **It's blocking your own bishop's diagonal.** What happens when it steps aside and grabs something on the way?":
      'Regarde le cavalier d4. **Il bloque la diagonale de ton propre fou.** Que se passe-t-il quand il s’écarte en prenant quelque chose au passage ?',
    '**Nxa7.** Two rooks attacked, one saved. **The other one is yours.**':
      '**Nxa7.** Deux tours attaquées, une sauvée. **L’autre est à toi.**',
    '**Nxc6.** The bishop hits the rook on e5, and **the knight hits a7.**':
      '**Nxc6.** Le fou frappe la tour e5, et **le cavalier frappe a7.**',
    'The rook on e5 got away. **Which rook is still hanging?**':
      'La tour e5 s’est échappée. **Quelle tour est encore en prise ?**',
    'Discovered check': 'Échec à la découverte',
    "Your knight is sitting between your rook and the black king. **Find White's best move.**":
      'Ton cavalier se trouve entre ta tour et le roi noir. **Trouve le meilleur coup des Blancs.**',
    "The knight on e5 is **in your own rook's way** on the e-file. What happens when it steps off, picking something up too?":
      'Le cavalier e5 est **sur le chemin de ta propre tour** sur la colonne e. Que se passe-t-il quand il s’écarte en prenant aussi quelque chose ?',
    '**Knight safe from the b7 pawn.** Discovered check, **a whole piece up.**':
      '**Cavalier à l’abri du pion b7.** Échec à la découverte, **une pièce entière de plus.**',
    '**Nxc6+.** Bishop gone, and **the rook checks down the open e-file.**':
      '**Nxc6+.** Le fou disparaît, et **la tour fait échec le long de la colonne e ouverte.**',
    'Your knight on c6 is attacked by the b7 pawn. **Get it to a safe square.**':
      'Ton cavalier c6 est attaqué par le pion b7. **Mets-le sur une case sûre.**',
    'Double check': 'Échec double',
    'Why can a double check **never be blocked or captured away**?':
      'Pourquoi un échec double **ne peut-il jamais être paré par une interposition ou une prise** ?',
    'Two checkers. One move stops only one': 'Deux pièces font échec. Un coup n’en arrête qu’une',
    "The king's on the back rank": 'Le roi est sur la dernière rangée',
    'Only a queen and knight can do it': 'Seuls une dame et un cavalier peuvent le faire',
    'Right. **One move blocks one line, or captures one piece.** Never both. The king has to move.':
      'Exact. **Un coup bloque une ligne, ou prend une pièce.** Jamais les deux. Le roi doit bouger.',
    '**Two separate pieces attack at once.** Block or capture one, and the other checker is still there.':
      '**Deux pièces différentes attaquent en même temps.** Bloque ou prends l’une, et l’autre fait toujours échec.',
    'Your knight on e4 blocks your own rook. **It can also jump somewhere that attacks the king directly.** Find the move.':
      'Ton cavalier e4 bloque ta propre tour. **Il peut aussi sauter sur une case d’où il attaque directement le roi.** Trouve le coup.',
    'This needs a square that does two things at once: **attacks the king itself, and clears the e-file** for your rook.':
      'Il te faut une case qui fait deux choses à la fois : **attaquer le roi lui-même, et libérer la colonne e** pour ta tour.',
    "**Nxh5.** Bishop and rook back for one knight. **That's what a double check buys.**":
      '**Nxh5.** Fou et tour récupérés pour un seul cavalier. **Voilà ce que rapporte un échec double.**',
    '**Nxf6+.** Double check. **The king has to move.**': '**Nxf6+.** Échec double. **Le roi doit bouger.**',
    'The king moved. **What can your knight grab now?**':
      'Le roi a bougé. **Que peut prendre ton cavalier maintenant ?**',
    'Attackers vs defenders': 'Attaquants contre défenseurs',
    'White plays **Nxd5**. Count the attackers and defenders on d5. **Good move or bad?**':
      'Les Blancs jouent **Nxd5**. Compte les attaquants et les défenseurs de d5. **Bon ou mauvais coup ?**',
    Good: 'Bon',
    Bad: 'Mauvais',
    'Right. **3 attackers** on d5 (Nc3, the c4 pawn, Qd1) against **2 defenders** (Nf6, Qd8). One extra attacker wins the pawn.':
      'Exact. **3 attaquants** sur d5 (Nc3, le pion c4, Qd1) contre **2 défenseurs** (Nf6, Qd8). Un attaquant de plus gagne le pion.',
    "It's **good**. Count again: **3 attackers** on d5, only **2 defenders**. More attackers than defenders wins material.":
      'C’est **bon**. Recompte : **3 attaquants** sur d5, seulement **2 défenseurs**. Plus d’attaquants que de défenseurs, ça gagne du matériel.',
    'Test 1 passed': 'Épreuve 1 réussie',
    'On to the final one.': 'Place à la dernière.',
    'Start Test 2': 'Commencer l’épreuve 2',
    'Not quite': 'Pas encore',
    'You need **60%** to move on. **Give it another run.**': 'Il te faut **60 %** pour passer. **Refais un essai.**',
  },

  // Lessons 2 Day 32 - druga zavrsna provera
  'l2-d32-graduation-test-2': {
    'Graduation 2.0: Test 2 (Final)': 'Examen final 2.0 : épreuve 2 (la dernière)',
    'Graduation 2.0 · Final': 'Examen final 2.0 · Dernière épreuve',
    'Graduation Test 2 of 2: Final': 'Examen final : épreuve 2 sur 2, la dernière',
    '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 2.':
      '**La dernière.** Quinze questions de plus, entre coups sur l’échiquier et quiz. Obtiens **60 %** et tu valides le Cours 2.',
    'Start test': 'Commencer l’examen',
    'Double attack': 'Attaque double',
    'A **double attack** is...': 'Une **attaque double**, c’est...',
    'Two checks in a row': 'Deux échecs de suite',
    'One move, two threats': 'Un coup, deux menaces',
    'Two pieces hitting one square': 'Deux pièces qui frappent une case',
    'Right. **One move, two threats.** The defender only saves one.':
      'Exact. **Un coup, deux menaces.** Le défenseur n’en sauve qu’une.',
    "It's **one move that creates two threats** at once. The defender can only answer one.":
      'C’est **un coup qui crée deux menaces** à la fois. Le défenseur ne peut répondre qu’à une seule.',
    'Your knight on e4 can **check the king and attack something valuable** from the same square. Find the move.':
      'Ton cavalier e4 peut **faire échec au roi et attaquer quelque chose de précieux** depuis la même case. Trouve le coup.',
    'Look for a knight move that **checks the king on a6** and, from that same square, **hits the rook on e6**.':
      'Cherche un coup de cavalier qui **fait échec au roi en a6** et, depuis cette même case, **frappe la tour e6**.',
    "**Nxe6.** The rook falls. **That's a double attack.**": '**Nxe6.** La tour tombe. **Ça, c’est une attaque double.**',
    '**Nc5+.** Check first. **The king has to move.**': '**Nc5+.** D’abord l’échec. **Le roi doit bouger.**',
    'The king moved. **Now take what you were attacking.**':
      'Le roi a bougé. **Maintenant, prends ce que tu attaquais.**',
    'Mate in two': 'Mat en deux',
    "Find **mate in 2**. What's White's first move?": 'Trouve le **mat en 2**. Quel est le premier coup des Blancs ?',
    'Your knight on g5 already eyes h7. **What if your queen takes that pawn too?**':
      'Ton cavalier g5 vise déjà h7. **Et si ta dame prenait aussi ce pion ?**',
    '**Qh8#.** Mate in two.': '**Qh8#.** Mat en deux.',
    '**Qxh7+.** One square for the king.': '**Qxh7+.** Une seule case pour le roi.',
    'The king went to f8. **Your queen mates next move.**':
      'Le roi est allé en f8. **Ta dame mate au coup suivant.**',
    'Look for a knight move that **checks the king and takes away its best escape square**.':
      'Cherche un coup de cavalier qui **fait échec au roi et lui retire sa meilleure case de fuite**.',
    '**Qh1#.** Mate in two.': '**Qh1#.** Mat en deux.',
    '**Ne7+.** The king is pushed to the edge.': '**Ne7+.** Le roi est repoussé sur le bord.',
    'The king is on the h-file. **Your queen mates next move.**':
      'Le roi est sur la colonne h. **Ta dame mate au coup suivant.**',
    Deflection: 'Déviation',
    '**Deflection** means...': 'La **déviation**, c’est...',
    'Luring the king with a pawn': 'Attirer le roi avec un pion',
    'Attacking through a blocker': 'Attaquer à travers un obstacle',
    'Forcing a defender off its post': 'Forcer un défenseur à quitter son poste',
    'Right. **Force the defender off its post**, then take what it was guarding.':
      'Exact. **Force le défenseur à quitter son poste**, puis prends ce qu’il gardait.',
    'Deflection **forces a defender away** from what it guards, usually with a check. Pawn bait is decoy. Through a blocker is x-ray.':
      'La déviation **force un défenseur à s’éloigner** de ce qu’il garde, en général avec un échec. L’appât avec un pion, c’est le leurre. À travers un obstacle, ce sont les rayons X.',
    "**Black to move.** Your queen stares at White's queen on d4, and **something guards d4**. Find the move.":
      '**Les Noirs jouent.** Ta dame fixe la dame blanche en d4, et **quelque chose garde d4**. Trouve le coup.',
    "Find the check that **pulls away the one piece guarding d4**. It's a rook.":
      'Trouve l’échec qui **éloigne la seule pièce qui garde d4**. C’est une tour.',
    '**Qxd4.** d4 lost its only guard. **The queen falls.**':
      '**Qxd4.** d4 a perdu son seul gardien. **La dame tombe.**',
    '**Re1+.** The rook on d1 has to take.': '**Re1+.** La tour d1 doit prendre.',
    'The d1 rook is gone from d4. **Take the queen.**': 'La tour d1 ne garde plus d4. **Prends la dame.**',
    Decoy: 'Leurre',
    'A **decoy** move...': 'Un coup **leurre**...',
    'Offers bait while the real win happens elsewhere':
      'Offre un appât pendant que la vraie victoire se joue ailleurs',
    'Checks a defender off its square': 'Éloigne un défenseur de sa case par un échec',
    'Counts attackers and defenders': 'Compte les attaquants et les défenseurs',
    "Right. **Let them take the bait.** That's the point, not a mistake.":
      'Exact. **Laisse-les mordre à l’appât.** C’est tout l’intérêt, pas une erreur.',
    'A decoy **offers something tempting on purpose**. The real win happens elsewhere while they collect it.':
      'Un leurre **offre exprès quelque chose de tentant**. La vraie victoire se joue ailleurs pendant que l’adversaire le ramasse.',
    'Decoy pawn': 'Pion leurre',
    'Which White move **only draws** instead of winning? **Tap it, or play it on the board.**':
      'Quel coup des Blancs **ne fait que nulle** au lieu de gagner ? **Touche-le ou joue-le sur l’échiquier.**',
    'Right. **a6.** bxa6 just trades your extra pawn away. **That pawn was never in danger.**':
      'Exact. **a6.** bxa6 échange simplement ton pion de plus. **Ce pion n’a jamais été en danger.**',
    "It's **a6**. bxa6 trades the a-pawn off for nothing. **Leave it alone** and almost anything else wins.":
      'C’est **a6**. bxa6 échange le pion a pour rien. **Laisse-le tranquille** et presque tout le reste gagne.',
    'X-ray attack': 'Attaque aux rayons X',
    'An **x-ray attack** means...': 'Une **attaque aux rayons X**, c’est...',
    'Check from far away': 'Un échec de loin',
    'Rooks defending each other': 'Des tours qui se défendent l’une l’autre',
    'Right. **The attack was already there, just blocked.** Force the blocker onto that square.':
      'Exact. **L’attaque était déjà là, juste bloquée.** Force l’obstacle à aller sur cette case.',
    'X-ray is an attack **already lined up behind a blocker**. A forcing move clears the way.':
      'Les rayons X, c’est une attaque **déjà alignée derrière un obstacle**. Un coup forcé dégage la voie.',
    "Your rook on b8 aims down the 8th rank, **blocked only by Black's rook**. Find White's best move.":
      'Ta tour b8 vise le long de la 8e rangée, **bloquée seulement par la tour noire**. Trouve le meilleur coup des Blancs.',
    "Find a check that **forces Black's rook onto the square** your rook is already aiming at.":
      'Trouve un échec qui **force la tour noire à aller sur la case** que vise déjà ta tour.',
    "**Rxe8#.** Black's rook stepped right into your rook's line. **Mate.**":
      '**Rxe8#.** La tour noire est venue se placer pile sur la ligne de ta tour. **Mat.**',
    '**Qe8+.** Black has one answer.': '**Qe8+.** Les Noirs n’ont qu’une réponse.',
    'The rook took on e8. **Your rook on b8 is aiming right at it.**':
      'La tour a pris en e8. **Ta tour b8 la vise directement.**',
    'Rook mate': 'Mat avec la tour',
    'Rook mate technique: **kings face to face**, one square apart. What do you do?':
      'Technique du mat avec la tour : **les rois face à face**, une case entre eux. Que fais-tu ?',
    'Side check with the rook': 'Échec latéral avec la tour',
    'Step your king back': 'Reculer ton roi',
    'Trade the rook off': 'Échanger la tour',
    'Right. **The side check is what makes progress.** It pushes the king down a row.':
      'Exact. **C’est l’échec latéral qui fait progresser.** Il repousse le roi d’une rangée.',
    "Kings face to face means **side check**. That's what pushes the king down a row.":
      'Rois face à face, ça veut dire **échec latéral**. C’est ce qui repousse le roi d’une rangée.',
    "The enemy king **attacks your rook** while it's cutting off a line. What now?":
      'Le roi adverse **attaque ta tour** pendant qu’elle coupe une ligne. Et maintenant ?',
    'Move it to another file': 'La mettre sur une autre colonne',
    'Trade it off': 'L’échanger',
    'Slide it to the far end of its line': 'La faire glisser à l’autre bout de sa ligne',
    "Right. **Same cut-off, zero risk.** The box doesn't move an inch.":
      'Exact. **Même barrière, zéro risque.** La boîte ne bouge pas d’un millimètre.',
    'Slide it to the **far end of the same line**. Same cut-off, and the king never catches it.':
      'Fais-la glisser à **l’autre bout de la même ligne**. Même barrière, et le roi ne la rattrape jamais.',
    Stalemate: 'Pat',
    'True or false: the lone king on the edge, **zero legal moves, not in check**, is a win.':
      'Vrai ou faux : le roi seul sur le bord, **aucun coup légal, pas en échec**, c’est une victoire.',
    "True. That's checkmate": 'Vrai. C’est échec et mat',
    "False. That's stalemate": 'Faux. C’est pat',
    'Right. **No check plus no moves is stalemate.** Leave the king a move until the mating one.':
      'Exact. **Pas d’échec et pas de coup, c’est pat.** Laisse un coup au roi jusqu’à celui du mat.',
    "It's **false**. Zero moves without check is **stalemate, a draw**. A won position, thrown away.":
      'C’est **faux**. Aucun coup sans échec, c’est **pat, donc nulle**. Une position gagnée, gâchée.',
    'Deliver the mate': 'Donne le mat',
    'Your king on b6, rook on g7, his king **boxed in on b8**. **Finish it.**':
      'Ton roi en b6, ta tour en g7, son roi **enfermé en b8**. **Termine.**',
    "The king's already boxed in on the back rank. **Your rook just needs to get onto that rank.**":
      'Le roi est déjà enfermé sur la dernière rangée. **Ta tour n’a plus qu’à aller sur cette rangée.**',
    "**Rg8#.** Check along the back rank, and your king covers the rest. **That's the technique.**":
      '**Rg8#.** Échec le long de la dernière rangée, et ton roi couvre le reste. **Voilà la technique.**',
    'Name the tactic': 'Nomme la tactique',
    "A forcing move makes a defender step **onto the exact square** another of your pieces was already attacking. What's it called?":
      'Un coup forcé oblige un défenseur à aller **pile sur la case** qu’une autre de tes pièces attaquait déjà. Comment ça s’appelle ?',
    'Right. **X-ray.** The attack was already there, hidden behind the blocker.':
      'Exact. **Les rayons X.** L’attaque était déjà là, cachée derrière l’obstacle.',
    "It's **x-ray**. Your piece was **already lined up behind the blocker** the whole time.":
      'Ce sont les **rayons X**. Ta pièce était **déjà alignée derrière l’obstacle** depuis le début.',
    'Test 2 passed': 'Épreuve 2 réussie',
    '**Go finish Test 1** to graduate.': '**Va terminer l’épreuve 1** pour valider le cours.',
    'Not quite': 'Pas encore',
    'You need **60%** to pass. **Run it back.**': 'Il te faut **60 %** pour réussir. **Recommence.**',
    'Level 2 Graduate': 'Niveau 2 validé',
    '**Course 2 complete.** Tactics, endgames, the rook mate. All of it, on the board.':
      '**Cours 2 terminé.** Tactique, finales, le mat avec la tour. Tout ça, sur l’échiquier.',
  },
  'l3-d1-removing-the-defender': {
    'Removing the Defender': 'L’élimination du défenseur',
    'Lesson complete.': 'Leçon terminée.',
    'The piece defending the prize is rarely safe itself. **Deal with it first.**':
      'La pièce qui défend le butin est rarement en sécurité elle-même. **Occupe-toi d’elle d’abord.**',
    'Removing the defender': 'L’élimination du défenseur',
    "Before you grab the prize, check **who's guarding it**. Deal with the defender first. **The prize isn't going anywhere.**":
      'Avant de prendre le butin, regarde **qui le protège**. Occupe-toi d’abord du défenseur. **Le butin ne va nulle part.**',
    Start: 'Commencer',
    '**Bb5+.** Check on the diagonal. **Whatever answers it stops guarding something.**':
      '**Bb5+.** Échec sur la diagonale. **Ce qui pare l’échec cesse de protéger quelque chose.**',
    'He answered the check. **Now find what is loose.**':
      'Il a paré l’échec. **Maintenant, trouve ce qui est en prise.**',
    '**Something is loose now.** Take it.':
      '**Quelque chose est en prise maintenant.** Prends-le.',
    'Not that. **Find the piece with no guard.**':
      'Pas ça. **Trouve la pièce qui n’est pas protégée.**',
    '**Take what blocked the check.**': '**Prends ce qui a paré l’échec.**',
    '**That works too.** The check forced White to give up a guard, and **the material fell.**':
      '**Ça marche aussi.** L’échec a forcé les Blancs à lâcher un défenseur, et **le matériel est tombé.**',
    'Worked example': 'Exemple commenté',
    "Watch this one first. **White's king is the only defender of the rook on e1.** Hit the king with check, and **the rook loses its guard.** Follow the arrow.":
      'Regarde d’abord celui-ci. **Le roi blanc est le seul défenseur de la tour e1.** Fais échec au roi, et **la tour perd sa protection.** Suis la flèche.',
    DEFENDER: 'DÉFENSEUR',
    PRIZE: 'BUTIN',
    ATTACKER: 'ATTAQUANT',
    CHECK: 'ÉCHEC',
    '**Rxe1+ Kxe1** just trades rooks. **Hit the defender instead**, and the rook falls with nothing traded.':
      '**Rxe1+ Kxe1** ne fait qu’échanger les tours. **Attaque plutôt le défenseur**, et la tour tombe sans rien échanger.',
    "Look at what defends White's rook on e1. **Then look at what you can throw at it.**":
      'Regarde ce qui défend la tour blanche en e1. **Puis regarde ce que tu peux lui envoyer.**',
    'Not that. **Follow the arrow: Bxg2+.**':
      'Pas ça. **Suis la flèche : Bxg2+.**',
    '**Bxg2+.**': '**Bxg2+.**',
    'The king took the bishop. **e1 has no guard now.**':
      'Le roi a pris le fou. **e1 n’a plus de protection.**',
    '**Nothing guards e1.** Take it.':
      '**Plus rien ne protège e1.** Prends-la.',
    'Not that. **Take the rook.**': 'Pas ça. **Prends la tour.**',
    '**Rook takes on e1.**': '**La tour prend en e1.**',
    'PRIZE!': 'BUTIN !',
    '**Bxg2+.** The king is the only thing guarding the rook on e1. **Now it has to move.**':
      '**Bxg2+.** Le roi est la seule pièce qui protège la tour e1. **Maintenant, il doit bouger.**',
    "**A whole rook.** The king was the rook's only defender. **Chase the defender away, then take the prize.** Your turn from here.":
      '**Une tour entière.** Le roi était le seul défenseur de la tour. **Chasse le défenseur, puis prends le butin.** À toi de jouer à partir d’ici.',
    'Pull the first thread': 'Tire le premier fil',
    '**White to move.** Win material.':
      '**Les Blancs jouent.** Gagne du matériel.',
    'One knight guards the bishop. **The other knight guards that knight.** Pull the first thread.':
      'Un cavalier protège le fou. **L’autre cavalier protège ce cavalier.** Tire le premier fil.',
    'Not that. **A chain of defenders on the queenside.** Pull the first thread.':
      'Pas ça. **Une chaîne de défenseurs à l’aile dame.** Tire le premier fil.',
    '**Nxb4.**': '**Nxb4.**',
    'He took back with the c6 knight. **Look at what it stopped guarding.**':
      'Il a repris avec le cavalier c6. **Regarde ce qu’il ne protège plus.**',
    '**Nothing guards e7 now.**': '**Plus rien ne protège e7 maintenant.**',
    'Not that. **The knight on e7 is loose.**':
      'Pas ça. **Le cavalier e7 est en prise.**',
    '**Rook takes on e7.**': '**La tour prend en e7.**',
    '**Nxb4.** If the c6 knight takes back, **it stops guarding e7.**':
      '**Nxb4.** Si le cavalier c6 reprend, **il ne protège plus e7.**',
    "**Bishop and knight for one knight.** If he hadn't taken back, **you'd still have the bishop for free.**":
      '**Fou et cavalier contre un cavalier.** S’il n’avait pas repris, **tu aurais quand même eu le fou gratuitement.**',
    'Not that. **One knight guards the bishop, the other guards that knight.** Pull the first thread.':
      'Pas ça. **Un cavalier protège le fou, l’autre protège ce cavalier.** Tire le premier fil.',
    'Win the queen': 'Gagne la dame',
    '**White to move.** Win the queen.':
      '**Les Blancs jouent.** Gagne la dame.',
    '**Qxf8+ is a straight queen trade.** Nothing extra. Find what guards f8 and move that first.':
      '**Qxf8+ n’est qu’un simple échange de dames.** Rien de plus. Trouve ce qui protège f8 et déplace-le d’abord.',
    "Something guards Black's queen right now. **Move that something, not your queen.**":
      'Quelque chose protège la dame noire en ce moment. **Déplace ce quelque chose, pas ta dame.**',
    "Not that. **Something guards Black's queen.** Move that, not your queen.":
      'Pas ça. **Quelque chose protège la dame noire.** Déplace-le, pas ta dame.',
    '**Bh7+.**': '**Bh7+.**',
    'The king moved. **f8 has no guard.**':
      'Le roi a bougé. **f8 n’est plus protégée.**',
    '**Nothing guards f8 now.**': '**Plus rien ne protège f8 maintenant.**',
    'Not that. **Take the queen.**': 'Pas ça. **Prends la dame.**',
    '**Queen takes on f8.**': '**La dame prend en f8.**',
    '**Bh7+.** The king was the only guard on f8. **Takes the bishop or steps aside, f8 is left alone.**':
      '**Bh7+.** Le roi était le seul protecteur de f8. **Qu’il prenne le fou ou qu’il s’écarte, f8 se retrouve seule.**',
    '**A free queen.** One check pulled the guard off its post.':
      '**Une dame gratuite.** Un échec a arraché le défenseur à son poste.',
    "Not that. **Something guards Black's queen right now.** Move that something, not your queen.":
      'Pas ça. **Quelque chose protège la dame noire en ce moment.** Déplace ce quelque chose, pas ta dame.',
    'Give something first': 'Donne d’abord quelque chose',
    "**White to move.** Win the queen. **You'll have to give something up first.**":
      '**Les Blancs jouent.** Gagne la dame. **Tu vas devoir donner quelque chose d’abord.**',
    '**Qxd5 Rxd5** is just a queen trade, and Black stays 2 pawns up. **The rook on d8 is the only defender.** Remove it first.':
      '**Qxd5 Rxd5** n’est qu’un échange de dames, et les Noirs gardent 2 pions de plus. **La tour d8 est la seule défenseure.** Élimine-la d’abord.',
    "The rook on d8 is the queen's only defender. **Make it leave, even at a cost.**":
      'La tour d8 est la seule défenseure de la dame. **Force-la à partir, même si ça coûte quelque chose.**',
    "Not that. **The rook on d8 is the queen's only defender.** Remove it first.":
      'Pas ça. **La tour d8 est la seule défenseure de la dame.** Élimine-la d’abord.',
    '**Rc8+.**': '**Rc8+.**',
    'He took with the rook. **d5 has no defender now.**':
      'Il a pris avec la tour. **d5 n’a plus de défenseur.**',
    '**Nothing guards d5 now.**': '**Plus rien ne protège d5 maintenant.**',
    '**Queen takes on d5.**': '**La dame prend en d5.**',
    "**Rc8+.** You offer the rook. **The only piece that can take it is the queen's defender.**":
      '**Rc8+.** Tu offres la tour. **La seule pièce qui peut la prendre est la défenseure de la dame.**',
    '**Rook for a queen.** Ka7 instead drops the d8 rook to Rxd8. **Either way, the defender pays.**':
      '**Une tour contre une dame.** Si Ka7, la tour d8 tombe sur Rxd8. **Dans tous les cas, le défenseur paie.**',
    "Not that. **The rook on d8 is the queen's only defender.** Remove it first, even at a cost.":
      'Pas ça. **La tour d8 est la seule défenseure de la dame.** Élimine-la d’abord, même si ça coûte quelque chose.',
    'The forced win': 'Le gain forcé',
    '**White to move.** Find the forced win.':
      '**Les Blancs jouent.** Trouve le gain forcé.',
    "Queen trade again. **Same mistake as before, different position.** Your rook can do something the queen can't.":
      'Encore un échange de dames. **La même erreur qu’avant, dans une autre position.** Ta tour peut faire quelque chose que la dame ne peut pas faire.',
    "**Something only the rook can do here.** The queen can't.":
      '**Quelque chose que seule la tour peut faire ici.** La dame ne peut pas.',
    'NO ESCAPE': 'AUCUNE FUITE',
    "Not that. **Something only the rook can do here.** The queen can't.":
      'Pas ça. **Quelque chose que seule la tour peut faire ici.** La dame ne peut pas.',
    '**Rh8+.**': '**Rh8+.**',
    'He had to take. **The king just left f8 alone.**':
      'Il a dû prendre. **Le roi vient de laisser f8 seule.**',
    '**Take the queen, with check.**': '**Prends la dame, avec échec.**',
    '**Rh8+.** No escape square, nothing to block. **Kxh8 is forced.**':
      '**Rh8+.** Aucune case de fuite, rien pour s’interposer. **Kxh8 est forcé.**',
    '**Qxf8+, and White is winning.** Same idea as the third puzzle. **This time Black had no choice at all.**':
      '**Qxf8+, et les Blancs gagnent.** La même idée que dans le troisième problème. **Cette fois, les Noirs n’avaient aucun choix.**',
    'Real example 1': 'Exemple réel 1',
    'Now the real ones': 'Maintenant, les vrais',
    'Real positions now. **No labels, no arrows.** Find the defender yourself, then take the prize.':
      'Des positions réelles maintenant. **Pas d’étiquettes, pas de flèches.** Trouve toi-même le défenseur, puis prends le butin.',
    "Let's go": 'C’est parti',
    '**Rxb4 Bxb4** and your rook is gone. **The bishop guards b4.** Deal with it first.':
      '**Rxb4 Bxb4** et ta tour a disparu. **Le fou protège b4.** Occupe-toi de lui d’abord.',
    'The knight on b4 has one guard: **the bishop on e7.**':
      'Le cavalier b4 a un seul protecteur : **le fou e7.**',
    'Not that. **What guards the knight on b4?**':
      'Pas ça. **Qu’est-ce qui protège le cavalier b4 ?**',
    '**Rxe7.**': '**Rxe7.**',
    'He took back. **b4 has no guard now.**':
      'Il a repris. **b4 n’a plus de protection.**',
    '**Nothing guards b4 now.**': '**Plus rien ne protège b4 maintenant.**',
    'Not that. **Take the knight.**': 'Pas ça. **Prends le cavalier.**',
    '**Rook takes on b4.**': '**La tour prend en b4.**',
    '**Rxe7.** You give a rook for the bishop. **The knight on b4 just lost its only guard.**':
      '**Rxe7.** Tu donnes une tour pour le fou. **Le cavalier b4 vient de perdre son seul protecteur.**',
    '**Bishop and knight for one rook.** Removing the defender cost you something. **You still came out ahead.**':
      '**Fou et cavalier contre une tour.** Éliminer le défenseur t’a coûté quelque chose. **Tu t’en sors quand même gagnant.**',
    'Real example 2': 'Exemple réel 2',
    '**Nxa7+** wins too. Here, look at **what guards the rook on f7.**':
      '**Nxa7+** gagne aussi. Ici, regarde **ce qui protège la tour f7.**',
    'The rook on f7 has one guard: **the knight on d6.**':
      'La tour f7 a un seul protecteur : **le cavalier d6.**',
    'Not that. **What guards the rook on f7?**':
      'Pas ça. **Qu’est-ce qui protège la tour f7 ?**',
    '**Rxd6.**': '**Rxd6.**',
    'He took back. **Nothing guards f7 now.**':
      'Il a repris. **Plus rien ne protège f7 maintenant.**',
    '**Nothing guards f7 now.** Take it.':
      '**Plus rien ne protège f7 maintenant.** Prends-la.',
    'Not that. **Take the rook on f7.**': 'Pas ça. **Prends la tour f7.**',
    '**Qxf7.**': '**Qxf7.**',
    '**Rxd6.** The knight was the only guard of f7.':
      '**Rxd6.** Le cavalier était le seul protecteur de f7.',
    '**Knight and rook for your rook.** Remove the guard, then **take what it guarded.**':
      '**Cavalier et tour contre ta tour.** Élimine le protecteur, puis **prends ce qu’il protégeait.**',
  },
  'l3-d2-bodens-mate': {
    "Boden's Mate": 'Le mat de Boden',
    'Lesson complete.': 'Leçon terminée.',
    'Two bishops on crossing diagonals can trap a king completely. **Sometimes they need a sacrifice to clear the last square first.**':
      'Deux fous sur des diagonales croisées peuvent emprisonner complètement un roi. **Parfois, ils ont besoin d’un sacrifice pour libérer d’abord la dernière case.**',
    "Boden's mate": 'Le mat de Boden',
    'Two bishops on crossing diagonals can box a king in. **Its own pieces block the rest.** Spot the box, then find the move that closes it.':
      'Deux fous sur des diagonales croisées peuvent enfermer un roi. **Ses propres pièces bloquent le reste.** Repère la boîte, puis trouve le coup qui la ferme.',
    Start: 'Commencer',
    'Worked example': 'Exemple commenté',
    "Watch this one first. **The bishop on d3 covers b1 and c2.** White's own knight and rook block d1 and d2. Check from a3 with the other bishop, and **the king has nowhere to go.** Follow the arrow.":
      'Regarde d’abord celui-ci. **Le fou d3 contrôle b1 et c2.** Le cavalier et la tour des Blancs bloquent eux-mêmes d1 et d2. Fais échec depuis a3 avec l’autre fou, et **le roi n’a nulle part où aller.** Suis la flèche.',
    KING: 'ROI',
    BOX: 'BOÎTE',
    COVERED: 'CONTRÔLÉE',
    BLOCKED: 'BLOQUÉ',
    ATTACKER: 'ATTAQUANT',
    'Follow the arrow: **bishop to a3.**': 'Suis la flèche : **fou en a3.**',
    'Not that. **Follow the arrow: Ba3#.**':
      'Pas ça. **Suis la flèche : Ba3#.**',
    '**Ba3#.**': '**Ba3#.**',
    "**Ba3#.** One bishop seals the escape squares, the other gives check. **That's Boden's mate.** Your turn from here.":
      '**Ba3#.** Un fou ferme les cases de fuite, l’autre fait échec. **C’est le mat de Boden.** À toi de jouer à partir d’ici.',
    'Mate in 1': 'Mat en 1',
    '**Black to move.** Find mate in 1.':
      '**Les Noirs jouent.** Trouve le mat en 1.',
    '**Bxd2+** is check, not mate. **Kxd2** gets out.':
      '**Bxd2+** est un échec, pas un mat. **Kxd2** s’échappe.',
    'Your bishops already box the king in. **The finishing piece does not have to be a bishop.**':
      'Tes fous enferment déjà le roi. **La pièce qui conclut n’a pas besoin d’être un fou.**',
    'Not mate. **The bishops do the boxing.** Something else can give the check.':
      'Pas mat. **Les fous font l’enfermement.** Une autre pièce peut donner l’échec.',
    '**Qxa3#.**': '**Qxa3#.**',
    '**Qxa3#.** The f5 bishop covers b1 and c2. **The queen just delivers the check.** Same box, different finisher.':
      '**Qxa3#.** Le fou f5 contrôle b1 et c2. **La dame ne fait que donner l’échec.** La même boîte, une autre pièce pour conclure.',
    'Not mate. **Your bishops already cover the escape squares.** Something else can give the check.':
      'Pas mat. **Tes fous contrôlent déjà les cases de fuite.** Une autre pièce peut donner l’échec.',
    'Mate in 2': 'Mat en 2',
    '**White to move.** Find mate in 2.':
      '**Les Blancs jouent.** Trouve le mat en 2.',
    'Your f1 bishop wants **a6**. The b7 pawn guards it. **Remove the guard, even at a cost.**':
      'Ton fou f1 veut aller en **a6**. Le pion b7 la protège. **Élimine le protecteur, même si ça coûte quelque chose.**',
    GUARD: 'PROTECTEUR',
    PRIZE: 'BUTIN',
    'No mate there. **The b7 pawn is the only thing stopping mate.**':
      'Pas de mat ici. **Le pion b7 est la seule chose qui empêche le mat.**',
    '**Rxc6+.**': '**Rxc6+.**',
    'Forced. **a6 is open now.**': 'Forcé. **a6 est libre maintenant.**',
    '**Your f1 bishop can reach a6.**': '**Ton fou f1 peut atteindre a6.**',
    'Not that. **Bishop to a6.**': 'Pas ça. **Fou en a6.**',
    '**Ba6#.**': '**Ba6#.**',
    '**Rxc6+.** bxc6 is the only legal reply. **That pulls the pawn off b7.**':
      '**Rxc6+.** bxc6 est la seule réponse légale. **Ça déloge le pion de b7.**',
    '**Ba6#.** The g3 bishop covers c7 and b8, the a6 bishop gives check. **A rook for mate.**':
      '**Ba6#.** Le fou g3 contrôle c7 et b8, le fou a6 fait échec. **Une tour pour le mat.**',
    'No mate there. **Something guards the square your bishop needs.**':
      'Pas de mat ici. **Quelque chose protège la case dont ton fou a besoin.**',
    'Same square as before: **a6**, guarded by b7. **This time the queen opens it.**':
      'La même case qu’avant : **a6**, protégée par b7. **Cette fois, c’est la dame qui l’ouvre.**',
    'No mate there. **Your queen can force open the square your bishop needs.**':
      'Pas de mat ici. **Ta dame peut forcer l’ouverture de la case dont ton fou a besoin.**',
    '**Qxc6+.**': '**Qxc6+.**',
    'Forced again. **a6 is open.**': 'Encore forcé. **a6 est libre.**',
    '**Your e2 bishop can reach a6.**': '**Ton fou e2 peut atteindre a6.**',
    '**Qxc6+.** The queen goes. bxc6 is forced.':
      '**Qxc6+.** La dame se sacrifie. bxc6 est forcé.',
    "**Ba6#.** The f4 bishop covers c7 and b8. **That's the textbook Boden's mate, queen sacrifice and all.**":
      '**Ba6#.** Le fou f4 contrôle c7 et b8. **C’est le mat de Boden des manuels, sacrifice de dame compris.**',
    '**Black to move.** Find mate in 2.':
      '**Les Noirs jouent.** Trouve le mat en 2.',
    'The first puzzle, with one change: **a pawn on b2.** Get it off that square.':
      'Le premier problème, avec un changement : **un pion en b2.** Fais-le quitter cette case.',
    'IN THE WAY': 'SUR LE CHEMIN',
    'No mate yet. **Same idea as the first puzzle.** The b2 pawn is in the way.':
      'Pas encore mat. **La même idée que dans le premier problème.** Le pion b2 gêne.',
    '**Rxc3+.**': '**Rxc3+.**',
    'Forced. **b2 is empty now.**': 'Forcé. **b2 est vide maintenant.**',
    '**Same finish as the first puzzle.**':
      '**La même conclusion que dans le premier problème.**',
    'Not that. **Bishop to a3.**': 'Pas ça. **Fou en a3.**',
    '**Rxc3+.** bxc3 is the only reply. **The pawn leaves b2.**':
      '**Rxc3+.** bxc3 est la seule réponse. **Le pion quitte b2.**',
    '**Ba3#.** Same finish as the first puzzle. **You just had to pay a rook to get there.**':
      '**Ba3#.** La même conclusion que dans le premier problème. **Tu as juste dû payer une tour pour y arriver.**',
    'No mate yet. **Same idea as the first puzzle.** Something is in the way.':
      'Pas encore mat. **La même idée que dans le premier problème.** Quelque chose gêne.',
    'Bonus: forced mate': 'Bonus : mat forcé',
    "**White to move.** Find the forced mate. **Fair warning: this one's long.**":
      '**Les Blancs jouent.** Trouve le mat forcé. **Attention : celui-ci est long.**',
    'Bonus round': 'Manche bonus',
    'One more, for the strongest players. **Optional, and long.** It does not count toward the lesson.':
      'Un de plus, pour les joueurs les plus forts. **Facultatif, et long.** Il ne compte pas pour la leçon.',
    "I'm in": 'J’en suis',
    'Your rook can **force the position open.** Start with a check.':
      'Ta tour peut **forcer l’ouverture de la position.** Commence par un échec.',
    'Not the start. **Find the check that forces it open.**':
      'Ce n’est pas le bon début. **Trouve l’échec qui force l’ouverture.**',
    '**Rxe6+.**': '**Rxe6+.**',
    'He took the rook. **Now the light squares around his king are open.**':
      'Il a pris la tour. **Maintenant, les cases blanches autour de son roi sont ouvertes.**',
    '**Check from h5.**': '**Échec depuis h5.**',
    'Not that. **Queen check.**': 'Pas ça. **Échec de la dame.**',
    '**Qh5+.**': '**Qh5+.**',
    'g6. **His only move.**': 'g6. **Son seul coup.**',
    '**Take on g6, with check.**':
      '**Prends en g6, avec échec.**',
    'Not that. **Take on g6.**':
      'Pas ça. **Prends en g6.**',
    '**Bxg6+.**': '**Bxg6+.**',
    'hxg6. **Forced again.**': 'hxg6. **Encore forcé.**',
    '**Mate on g6.**': '**Mat en g6.**',
    'Not that. **Take back on g6.**':
      'Pas ça. **Reprends en g6.**',
    '**Qxg6#.**': '**Qxg6#.**',
    '**Rxe6+.** Every reply loses by force.':
      '**Rxe6+.** Toutes les réponses perdent de force.',
    '**Sacrifice on g6, with check.** The king loses its last cover.':
      '**Sacrifice en g6, avec échec.** Le roi perd sa dernière protection.',
    '**Qxg6#.** Rook, then bishop, given up to open the king. **Every Black move was forced.**':
      '**Qxg6#.** La tour, puis le fou, sacrifiés pour ouvrir le roi. **Tous les coups noirs étaient forcés.**',
    '**Your other piece aimed at g6 takes it. Mate.**':
      '**Ta autre pièce qui vise g6 prend. Mat.**',
    '**Bxg6#.** Rook, then queen, given up to open the king. **Every Black move was forced.**':
      '**Bxg6#.** La tour, puis la dame, sacrifiées pour ouvrir le roi. **Tous les coups noirs étaient forcés.**',
  },
  'l3-d3-lucena': {
    'Lucena Position': 'La position de Lucena',
    'Lesson complete.': 'Leçon terminée.',
    'When your king needs to step aside for the pawn, **build the bridge first.** Your rook on the 4th rank blocks every check the defense has left.':
      'Quand ton roi doit s’écarter pour laisser passer le pion, **construis d’abord le pont.** Ta tour sur la 4e rangée bloque tous les échecs qui restent à la défense.',
    'Building the Bridge': 'Construire le pont',
    'Lucena position': 'La position de Lucena',
    "When your king steps aside for the pawn, the other rook checks you the whole way. **The fix: put your rook on the 4th rank first, so it blocks every check.** That's building the bridge.":
      'Quand ton roi s’écarte pour laisser passer le pion, l’autre tour te fait échec tout le long. **La solution : place d’abord ta tour sur la 4e rangée, pour qu’elle bloque tous les échecs.** C’est ça, construire le pont.',
    Start: 'Commencer',
    'Learn it: the textbook line': 'Apprends-la : la ligne de référence',
    "Your king already reached the queening square. **Now it has to get out of the pawn's way.** Play each move on the board or tap it here.":
      'Ton roi a déjà atteint la case de promotion. **Maintenant, il doit s’écarter du chemin du pion.** Joue chaque coup sur l’échiquier ou touche-le ici.',
    CHECK: 'ÉCHEC',
    BRIDGE: 'PONT',
    QUEEN: 'DAME',
    'Follow the arrow: **Rd1+.**': 'Suis la flèche : **Rd1+.**',
    'Ke7. **The king steps away from the wall.**':
      'Ke7. **Le roi s’éloigne du mur.**',
    'Follow the arrow: **Rd4.**': 'Suis la flèche : **Rd4.**',
    "Ra1. **Black's rook gets ready to check from behind.**":
      'Ra1. **La tour noire se prépare à faire échec par-derrière.**',
    'Follow the arrow: **Kc7.**': 'Suis la flèche : **Kc7.**',
    'Rc1+. **The king is on the c-file, so the rook checks from there.**':
      'Rc1+. **Le roi est sur la colonne c, alors la tour fait échec de là.**',
    'Follow the arrow: **Kb6.**': 'Suis la flèche : **Kb6.**',
    'Rb1+. **Same trick:** the rook switches to whatever file the king stands on.':
      'Rb1+. **Même astuce :** la tour passe sur la colonne où se trouve le roi.',
    'Follow the arrow: **Kc6.**': 'Suis la flèche : **Kc6.**',
    'Rc1+. Check again.': 'Rc1+. Encore échec.',
    'Follow the arrow: **Kb5.**': 'Suis la flèche : **Kb5.**',
    "Rb1+. **Every time the king comes close, the rook checks from behind.** That's what the bridge is for.":
      'Rb1+. **Chaque fois que le roi s’approche, la tour fait échec par-derrière.** C’est à ça que sert le pont.',
    'Follow the arrow: **Rb4.**': 'Suis la flèche : **Rb4.**',
    'Rg1. **No check left to give.** Whatever Black tries here changes nothing.':
      'Rg1. **Plus aucun échec à donner.** Quoi que tentent les Noirs ici, ça ne change rien.',
    'Follow the arrow: **b8=Q.**': 'Suis la flèche : **b8=Q.**',
    '**Rd1+.** The rook takes the d-file. **That whole file is a wall** the king cannot stand on.':
      '**Rd1+.** La tour prend la colonne d. **Toute cette colonne est un mur** sur lequel le roi ne peut pas se placer.',
    '**Rd4.** The key regroup. **The rook heads for the 4th rank**, where the bridge gets built later.':
      '**Rd4.** Le regroupement clé. **La tour file vers la 4e rangée**, où le pont sera construit plus tard.',
    "**Kc7.** The king steps out beside the pawn, **onto a file Black's rook can reach.**":
      '**Kc7.** Le roi sort à côté du pion, **sur une colonne que la tour noire peut atteindre.**',
    '**Kb6.** Out of check, still close to the pawn.':
      '**Kb6.** Hors d’échec, toujours près du pion.',
    '**Kc6.** Still working toward the pawn.':
      '**Kc6.** Il continue vers le pion.',
    '**Kb5.** One more step.': '**Kb5.** Encore un pas.',
    '**Rb4.** The bridge. **Your rook stands between his rook and your king**, so the checks are over.':
      '**Rb4.** Le pont. **Ta tour se place entre sa tour et ton roi**, donc les échecs sont terminés.',
    '**b8=Q.** The pawn promotes and White is winning. **Rook to the 4th rank, king steps out, every check runs into the bridge.**':
      '**b8=Q.** Le pion est promu et les Blancs gagnent. **Tour sur la 4e rangée, le roi sort, chaque échec bute sur le pont.**',
    "We're learning this exact technique first. **Follow it through once**, then you try it yourself.":
      'On apprend d’abord exactement cette technique. **Suis-la une fois jusqu’au bout**, puis tu l’essaies toi-même.',
    'Now you try it': 'À toi d’essayer',
    '**Same position. You play the whole line.** Stuck? Hit **Hint**.':
      '**La même position. Tu joues toute la ligne.** Tu bloques ? Appuie sur **Indice**.',
    'Your turn': 'À toi',
    'Same position, the whole line, **on your own.** Black answers the same way. **Stuck? Hit Hint.**':
      'La même position, toute la ligne, **tout seul.** Les Noirs répondent de la même façon. **Tu bloques ? Appuie sur Indice.**',
    "Let's go": 'C’est parti',
    '**Check from the d-file.** Cut the king off.':
      '**Échec par la colonne d.** Coupe le roi.',
    NEXT: 'ENSUITE',
    '**Rook to the 4th rank.** The bridge gets built there later.':
      '**Tour sur la 4e rangée.** Le pont y sera construit plus tard.',
    '**The king steps out beside the pawn.**':
      '**Le roi sort à côté du pion.**',
    '**Out of check, staying close to the pawn.**':
      '**Hors d’échec, en restant près du pion.**',
    '**Out of check again.**': '**Encore hors d’échec.**',
    '**One more step, toward your rook.**': '**Encore un pas, vers ta tour.**',
    '**Build the bridge.** Block the check with the rook.':
      '**Construis le pont.** Bloque l’échec avec la tour.',
    '**Promote.**': '**Promeus.**',
    '**Rb4.** The bridge. **No more checks.**':
      '**Rb4.** Le pont. **Fini les échecs.**',
    '**b8=Q.** The whole Lucena, on your own. **Rook to the 4th rank, king steps out, the bridge stops the checks.**':
      '**b8=Q.** Toute la Lucena, tout seul. **Tour sur la 4e rangée, le roi sort, le pont arrête les échecs.**',
    'Not this line. **Think back to the moves you just played.**':
      'Ce n’est pas la bonne ligne. **Repense aux coups que tu viens de jouer.**',
  },
  'l3-d4-good-bad-bishop': {
    'Good Bishop vs. Bad Bishop': 'Bon fou contre mauvais fou',
    'Lesson complete.': 'Leçon terminée.',
    'A bishop is only as good as the diagonal its own pawns leave open. **Count the squares, not just the piece.**':
      'Un fou ne vaut que ce que vaut la diagonale que ses propres pions lui laissent ouverte. **Compte les cases, pas seulement la pièce.**',
    'Good vs. Bad Bishop': 'Bon fou contre mauvais fou',
    'Good bishop, bad bishop': 'Bon fou, mauvais fou',
    "A bishop's value isn't fixed. **It depends on whether its own pawns block its diagonals or leave them open.**":
      'La valeur d’un fou n’est pas fixe. **Elle dépend de ses propres pions : bloquent-ils ses diagonales ou les laissent-ils ouvertes ?**',
    Start: 'Commencer',
    "Same color bishops, different jobs. **White's bishop on c1 is stuck behind its own pawns: one square, d2.** Black's on d6 sits outside its pawns, **9 squares, including h2 next to White's king.** It's never about the bishop. **It's about whether its own pawns let it work.**":
      'Des fous de même couleur, des rôles différents. **Le fou blanc c1 est coincé derrière ses propres pions : une case, d2.** Le noir en d6 est sorti de ses pions, **9 cases, dont h2, à côté du roi blanc.** Ce n’est jamais une question de fou. **C’est une question de pions qui le laissent travailler ou non.**',
    GOOD: 'BON',
    BAD: 'MAUVAIS',
    BLOCKS: 'BLOQUE',
    'Which bishop is better?': 'Quel fou est le meilleur ?',
    "Two bishops, two diagonals. **Which one's actually earning its keep:** White's on d3, or Black's still at home on c8?":
      'Deux fous, deux diagonales. **Lequel mérite vraiment sa place :** le blanc en d3, ou le noir, encore chez lui en c8 ?',
    "White's bishop": 'Le fou blanc',
    "Black's bishop": 'Le fou noir',
    "Right. **White's bishop reaches 10 squares, all the way to h7 next to Black's king.** Black's is boxed in on c8 by its own pawns on b7 and e6: **one square.**":
      'Exact. **Le fou blanc atteint 10 cases, jusqu’à h7, à côté du roi noir.** Le noir est enfermé en c8 par ses propres pions b7 et e6 : **une case.**',
    "Not this one. **Count how far each diagonal really goes.** White's bishop reaches 10 squares, up to h7 next to Black's king. Black's reaches one, d7, boxed in by its own pawns on b7 and e6.":
      'Pas celui-ci. **Compte jusqu’où va vraiment chaque diagonale.** Le fou blanc atteint 10 cases, jusqu’à h7, à côté du roi noir. Le noir en atteint une, d7, enfermé par ses propres pions b7 et e6.',
    "Same question, different position. These bishops run on different colors, so **judge each one by its own pawns.** Which one is working: White's on d2, or Black's on f5?":
      'Même question, autre position. Ces fous circulent sur des couleurs différentes, alors **juge chacun d’après ses propres pions.** Lequel travaille : le blanc en d2, ou le noir en f5 ?',
    "Right. **Black's bishop sits outside its pawns and reaches 7 squares**, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: **two squares, both useless.**":
      'Exact. **Le fou noir est sorti de ses pions et atteint 7 cases**, sur la grande diagonale jusqu’à b1. Le blanc est coincé par son propre roi en e3 et son pion c3 : **deux cases, toutes deux inutiles.**',
    "Not this time. **Count the squares, don't assume.** Black's bishop reaches 7, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: two squares.":
      'Pas cette fois. **Compte les cases, ne suppose rien.** Le fou noir en atteint 7, sur la grande diagonale jusqu’à b1. Le blanc est coincé par son propre roi en e3 et son pion c3 : deux cases.',
    'Fix the bad bishop': 'Répare le mauvais fou',
    '**Black to move.** The bishop on c8 is doing nothing. **Find the 3-move plan that makes it a good bishop.**':
      '**Les Noirs jouent.** Le fou c8 ne fait rien. **Trouve le plan en 3 coups qui en fait un bon fou.**',
    'Now fix it': 'Maintenant, répare-le',
    "You can spot a bad bishop. **Now's the time to fix one and find the plan.** Two positions, both count.":
      'Tu sais repérer un mauvais fou. **Il est temps d’en réparer un et de trouver le plan.** Deux positions, les deux comptent.',
    "Let's go": 'C’est parti',
    'First stop: **d7.**': 'Première étape : **d7.**',
    'NEXT STOP': 'ÉTAPE SUIVANTE',
    'Not part of the plan. **First stop: d7.**':
      'Ça ne fait pas partie du plan. **Première étape : d7.**',
    '**Bd7.**': '**Bd7.**',
    'Next stop: **e8.**': 'Étape suivante : **e8.**',
    'Not part of the plan. **Next stop: e8.**':
      'Ça ne fait pas partie du plan. **Étape suivante : e8.**',
    '**Be8.**': '**Be8.**',
    'Last stop: **g6.**': 'Dernière étape : **g6.**',
    'Not part of the plan. **Last stop: g6.**':
      'Ça ne fait pas partie du plan. **Dernière étape : g6.**',
    '**Bg6.**': '**Bg6.**',
    '**Bd7.** Step one. Off c8, out from behind the pawns.':
      '**Bd7.** Premier pas. Il quitte c8 et sort de derrière les pions.',
    '**Be8.** Step two. Looks strange. **It clears the way to swing out to the kingside.**':
      '**Be8.** Deuxième pas. Ça a l’air bizarre. **Ça lui ouvre la voie pour basculer vers l’aile roi.**',
    '**Bg6.** From here the bishop finally has a real diagonal, all the way to b1. **Same piece, different job.**':
      '**Bg6.** D’ici, le fou a enfin une vraie diagonale, jusqu’à b1. **La même pièce, un autre rôle.**',
    'Not part of the plan. **The bishop needs three moves to reach a good diagonal.**':
      'Ça ne fait pas partie du plan. **Le fou a besoin de trois coups pour atteindre une bonne diagonale.**',
    'Make it dangerous': 'Rends-le dangereux',
    '**White to move.** Your bishop on b3 only bites into its own pawn chain. **Find the move that makes it dangerous.**':
      '**Les Blancs jouent.** Ton fou b3 ne fait que mordre dans sa propre chaîne de pions. **Trouve le coup qui le rend dangereux.**',
    'The diagonal to **h7** opens the moment your queen leaves d3.':
      'La diagonale vers **h7** s’ouvre dès que ta dame quitte d3.',
    TARGET: 'CIBLE',
    "That doesn't change what the bishop's doing. **It needs the diagonal your queen is standing on.**":
      'Ça ne change pas ce que fait le fou. **Il lui faut la diagonale sur laquelle se trouve ta dame.**',
    '**Bc2.**': '**Bc2.**',
    'Qh7#?': 'Qh7# ?',
    '**Bc2.** Quiet, and dangerous. **The threat is Qh7#**: the queen leaves d3, the diagonal opens, and the king cannot take on h7. Black has to answer with f5 or f6.':
      '**Bc2.** Calme, et dangereux. **La menace est Qh7#** : la dame quitte d3, la diagonale s’ouvre et le roi ne peut pas prendre en h7. Les Noirs doivent répondre par f5 ou f6.',
  },
  'l3-d5-sicilian-dragon': {
    'Sicilian Defense: Dragon': 'Défense sicilienne : le Dragon',
    'Lesson complete.': 'Leçon terminée.',
    "The Sicilian is Black's most popular answer to 1.e4, and the Dragon is one of its sharpest forms. **Opposite-side castling means both kings are racing, not hiding.**":
      'La Sicilienne est la réponse la plus populaire des Noirs à 1.e4, et le Dragon en est l’une des formes les plus tranchantes. **Avec des roques opposés, les deux rois font la course, ils ne se cachent pas.**',
    'Sicilian Dragon': 'Sicilienne Dragon',
    'Sicilian Defense': 'Défense sicilienne',
    'The Sicilian is the most popular answer to 1.e4, at every level up to the very top. Today you play one real, standard line: **the Dragon.** Watch for two things: **the kings castle on opposite sides**, and that turns the game into a race.':
      'La Sicilienne est la réponse la plus populaire à 1.e4, à tous les niveaux, jusqu’au plus haut. Aujourd’hui, tu joues une ligne réelle et standard : **le Dragon.** Surveille deux choses : **les rois roquent de côtés opposés**, et ça transforme la partie en course.',
    Start: 'Commencer',
    'Learn it: the Dragon': 'Apprends-la : le Dragon',
    "You're Black. **White opens 1.e4**, the most popular first move in chess, grabbing the center with the king's pawn. Play each move on the board or tap it here.":
      'Tu as les Noirs. **Les Blancs ouvrent par 1.e4**, le premier coup le plus populaire aux échecs, qui prend le centre avec le pion roi. Joue chaque coup sur l’échiquier ou touche-le ici.',
    TARGET: 'CIBLE',
    DRAGON: 'DRAGON',
    PRESSURE: 'PRESSION',
    KING: 'ROI',
    '**c5. This is the Sicilian Defense**, the most popular reply to 1.e4. Instead of mirroring White in the center, **Black strikes from the side.**':
      '**c5. C’est la Défense sicilienne**, la réponse la plus populaire à 1.e4. Au lieu d’imiter les Blancs au centre, **les Noirs frappent par le côté.**',
    '**d6.** A quiet support move. It holds e5 and opens a path for the dark-squared bishop later.':
      '**d6.** Un coup de soutien tranquille. Il tient e5 et ouvre la voie au fou de cases noires pour plus tard.',
    "**cxd4.** The point of c5: **trade a wing pawn for one of White's central pawns.**":
      '**cxd4.** Le but de c5 : **échanger un pion d’aile contre l’un des pions centraux blancs.**',
    '**Nf6.** Development, and **it hits e4 right away.** White has to deal with that.':
      '**Nf6.** Développement, et **il attaque e4 tout de suite.** Les Blancs doivent s’en occuper.',
    "**g6. This is the move that names the line.** The bishop goes to g7 next. The pawns on f7, g6, h7 are said to look like a **dragon's back.**":
      '**g6. C’est le coup qui donne son nom à la ligne.** Le fou va ensuite en g7. On dit que les pions f7, g6 et h7 ressemblent au **dos d’un dragon.**',
    "**Bg7.** The fianchetto is done. **This bishop aims down the long diagonal**, one of Black's main weapons in the Dragon.":
      '**Bg7.** Le fianchetto est fait. **Ce fou vise la grande diagonale**, l’une des armes principales des Noirs dans le Dragon.',
    '**O-O.** Black castles kingside. The king looks safe, for now.':
      '**O-O.** Les Noirs roquent côté roi. Le roi a l’air à l’abri, pour l’instant.',
    "**Nc6.** Development, and **a second attacker on White's knight on d4.**":
      '**Nc6.** Développement, et **un deuxième attaquant contre le cavalier blanc d4.**',
    '**Bd7.** The last minor piece out, keeping options open.':
      '**Bd7.** La dernière pièce mineure sort, en gardant les options ouvertes.',
    "**Rc8.** Black's side of the race: **the rook takes the c-file, pointed at White's king.** Both sides now attack where the other castled. That's the Dragon.":
      '**Rc8.** La part des Noirs dans la course : **la tour prend la colonne c, pointée vers le roi blanc.** Les deux camps attaquent maintenant là où l’autre a roqué. C’est ça, le Dragon.',
    'Follow the arrow: **c5.**': 'Suis la flèche : **c5.**',
    'Nf3. White develops toward the center, **eyeing d4 and e5.**':
      'Nf3. Les Blancs développent vers le centre, **en visant d4 et e5.**',
    'Follow the arrow: **d6.**': 'Suis la flèche : **d6.**',
    'd4. White offers a trade **right in the center.**':
      'd4. Les Blancs proposent un échange **en plein centre.**',
    TRADE: 'ÉCHANGE',
    'Follow the arrow: **cxd4.**': 'Suis la flèche : **cxd4.**',
    'Nxd4. The knight lands in the center. **This is the Open Sicilian**, the sharpest version of this opening.':
      'Nxd4. Le cavalier arrive au centre. **C’est la Sicilienne ouverte**, la version la plus tranchante de cette ouverture.',
    'Follow the arrow: **Nf6.**': 'Suis la flèche : **Nf6.**',
    'Nc3. **Defends e4**, standard in this whole family of Sicilians.':
      'Nc3. **Défend e4**, un classique dans toute cette famille de Siciliennes.',
    DEFENDED: 'DÉFENDU',
    'Follow the arrow: **g6.**': 'Suis la flèche : **g6.**',
    'Be3. Supports the knight on d4 and **clears d2 for the queen.**':
      'Be3. Soutient le cavalier d4 et **libère d2 pour la dame.**',
    'Follow the arrow: **Bg7.**': 'Suis la flèche : **Bg7.**',
    "f3. Quiet-looking. **It's the first sign of White's plan:** a pawn storm on the kingside, right where Black's king is going.":
      'f3. Ça a l’air calme. **C’est le premier signe du plan blanc :** une avalanche de pions à l’aile roi, justement là où va aller le roi noir.',
    'Follow the arrow: **castle kingside.**':
      'Suis la flèche : **petit roque.**',
    "Qd2. **This is the real signal.** The queen steps aside so White's king can go queenside next.":
      'Qd2. **Voilà le vrai signal.** La dame s’écarte pour que le roi blanc puisse ensuite aller à l’aile dame.',
    'KING NEXT': 'LE ROI ENSUITE',
    'Follow the arrow: **Nc6.**': 'Suis la flèche : **Nc6.**',
    "O-O-O. **There it is: opposite-side castling.** White's king goes queenside, Black's is kingside. **Both sides can throw pawns at the other king** without weakening their own. That's why the Sicilian turns into a race.":
      'O-O-O. **Le voilà : roques opposés.** Le roi blanc va à l’aile dame, le noir est à l’aile roi. **Les deux camps peuvent lancer leurs pions contre l’autre roi** sans affaiblir le leur. C’est pour ça que la Sicilienne devient une course.',
    'Follow the arrow: **Bd7.**': 'Suis la flèche : **Bd7.**',
    "Kb1. A safety move: **White's king steps off the c-file** before the real fight starts.":
      'Kb1. Un coup de sécurité : **le roi blanc quitte la colonne c** avant que la vraie bataille commence.',
    SAFE: 'À L’ABRI',
    'Follow the arrow: **Rc8.**': 'Suis la flèche : **Rc8.**',
    "**That's the Dragon.** Popular, sharp, opposite-side castling. **Now play it yourself.**":
      '**C’est ça, le Dragon.** Populaire, tranchant, roques opposés. **À toi de le jouer maintenant.**',
    "We're learning this exact line first. **Follow it through once**, then branch out later.":
      'On apprend d’abord exactement cette ligne. **Suis-la une fois jusqu’au bout**, puis explore d’autres pistes plus tard.',
    'Now you try it': 'À toi d’essayer',
    "Same line, the Dragon. **This time you find Black's moves.**":
      'La même ligne, le Dragon. **Cette fois, c’est toi qui trouves les coups noirs.**',
    'Your turn': 'À toi',
    "Same line, no explanations. **You find Black's moves.** Hints are there if you get stuck.":
      'La même ligne, sans explications. **C’est toi qui trouves les coups noirs.** Les indices sont là si tu bloques.',
    "Let's go": 'C’est parti',
    '**The move that makes it a Sicilian.**':
      '**Le coup qui en fait une Sicilienne.**',
    SICILIAN: 'SICILIENNE',
    '**Support a central square, free a bishop later.**':
      '**Soutiens une case centrale, libère un fou pour plus tard.**',
    '**These two pawns can trade.**': '**Ces deux pions peuvent s’échanger.**',
    "**Develop a piece that hits White's last central pawn.**":
      '**Développe une pièce qui attaque le dernier pion central blanc.**',
    '**The move that names the whole variation.**':
      '**Le coup qui donne son nom à toute la variante.**',
    '**Finish the fianchetto.**': '**Termine le fianchetto.**',
    '**Get the king safe, kingside.**': '**Mets le roi à l’abri, côté roi.**',
    "**A second piece on White's knight.**":
      '**Une deuxième pièce contre le cavalier blanc.**',
    KNIGHT: 'CAVALIER',
    '**Last minor piece out.**': '**La dernière pièce mineure sort.**',
    "**Point a rook down the c-file, at White's king.**":
      '**Pointe une tour sur la colonne c, vers le roi blanc.**',
    '**The whole Dragon, from memory.** Opposite-side castling, and both sides already aiming at the other king.':
      '**Tout le Dragon, de mémoire.** Roques opposés, et les deux camps qui visent déjà l’autre roi.',
    'Not this line. **Think back to the moves you just played.**':
      'Ce n’est pas la bonne ligne. **Repense aux coups que tu viens de jouer.**',
  },
  'l3-d6-trapped-piece': {
    'Trapped Piece': 'La pièce piégée',
    'Lesson complete.': 'Leçon terminée.',
    "A piece doesn't need to be attacked to be lost. **Check if it has anywhere left to run.**":
      'Une pièce n’a pas besoin d’être attaquée pour être perdue. **Vérifie s’il lui reste un endroit où fuir.**',
    'Trapped piece': 'Pièce piégée',
    "A piece can be lost before it's even attacked. **If it has nowhere safe left to go, it's already trapped.**":
      'Une pièce peut être perdue avant même d’être attaquée. **Si elle n’a plus aucune case sûre, elle est déjà piégée.**',
    Start: 'Commencer',
    'Worked example': 'Exemple commenté',
    "Watch this one first. **Black's knight on a5 has four squares, and you cover all of them**: b3 and c4 with pawns, b7 and c6 with your bishop. It's trapped. **Now aim a rook at it.** Follow the arrow.":
      'Regarde d’abord celui-ci. **Le cavalier noir a5 a quatre cases, et tu les contrôles toutes** : b3 et c4 avec des pions, b7 et c6 avec ton fou. Il est piégé. **Maintenant, vise-le avec une tour.** Suis la flèche.',
    TRAPPED: 'PIÉGÉ',
    COVERED: 'CONTRÔLÉE',
    'Follow the arrow: **Ra1.**': 'Suis la flèche : **Ra1.**',
    'Not that. **Follow the arrow: Ra1.**': 'Pas ça. **Suis la flèche : Ra1.**',
    '**Ra1.**': '**Ra1.**',
    'Rb8. **The knight still has nowhere to go.**':
      'Rb8. **Le cavalier n’a toujours nulle part où aller.**',
    '**Take the knight.**': '**Prends le cavalier.**',
    PRIZE: 'BUTIN',
    'Not that. **Take the knight.**': 'Pas ça. **Prends le cavalier.**',
    '**Rxa5.**': '**Rxa5.**',
    'PRIZE!': 'BUTIN !',
    '**Ra1.** The rook sees straight down to a5. **Whatever Black plays, the knight falls.**':
      '**Ra1.** La tour voit directement jusqu’en a5. **Quoi que jouent les Noirs, le cavalier tombe.**',
    "**Rxa5.** The knight wasn't attacked at first. **It just had nowhere to run.** Your turn from here.":
      '**Rxa5.** Au départ, le cavalier n’était pas attaqué. **Il n’avait simplement nulle part où fuir.** À toi de jouer à partir d’ici.',
    'Trap it': 'Piège-la',
    "**White to move.** Black's queen on c7 is about to get trapped.":
      '**Les Blancs jouent.** La dame noire c7 est sur le point d’être piégée.',
    '**Attack the queen along the 7th rank.**':
      '**Attaque la dame par la 7e rangée.**',
    QUEEN: 'DAME',
    "The queen's still safe. **You haven't attacked it yet.**":
      'La dame est encore en sécurité. **Tu ne l’as pas encore attaquée.**',
    '**Ra7.**': '**Ra7.**',
    'Qxa7. She had to.': 'Qxa7. Elle n’avait pas le choix.',
    '**Take the queen back.**': '**Reprends la dame.**',
    'Not that. **Take it.**': 'Pas ça. **Prends-la.**',
    '**Ra7.** The queen has no good square. **Taking the rook is her best try.**':
      '**Ra7.** La dame n’a aucune bonne case. **Prendre la tour est sa meilleure tentative.**',
    '**Qxa7.** Rook for a queen. **She had nowhere else to go.**':
      '**Qxa7.** Une tour contre une dame. **Elle n’avait nulle part où aller.**',
    "**White to move.** Black's rook on h4 is boxed in by its own pawns, and yours. **Bring the king.**":
      '**Les Blancs jouent.** La tour noire h4 est enfermée par ses propres pions, et par les tiens. **Fais venir le roi.**',
    '**The rook has no safe square.** Your king closes the box.':
      '**La tour n’a aucune case sûre.** Ton roi ferme la boîte.',
    'The rook can still hold on. **It needs your king to close in.**':
      'La tour peut encore tenir. **Il faut que ton roi se rapproche.**',
    '**Kg3.**': '**Kg3.**',
    'Kg6. Nothing saves it.': 'Kg6. Rien ne la sauve.',
    '**Take the rook.**': '**Prends la tour.**',
    '**Kg3.** Now the rook has no safe square. **It is lost, whatever Black tries.**':
      '**Kg3.** Maintenant, la tour n’a aucune case sûre. **Elle est perdue, quoi que tentent les Noirs.**',
    '**Kxh4.** Your king did the trapping and the taking.':
      '**Kxh4.** Ton roi l’a piégée, puis prise.',
    "**White to move.** Black's own pieces box in their queen. **Find the move that finishes it.**":
      '**Les Blancs jouent.** Les propres pièces noires enferment leur dame. **Trouve le coup qui l’achève.**',
    '**Attack the queen on her one open diagonal.**':
      '**Attaque la dame sur sa seule diagonale ouverte.**',
    "The queen's still breathing. **Attack it on its one open diagonal.**":
      'La dame respire encore. **Attaque-la sur sa seule diagonale ouverte.**',
    '**Bc7.**': '**Bc7.**',
    'Qxc7. Forced.': 'Qxc7. Forcé.',
    '**Take the queen.**': '**Prends la dame.**',
    '**Bc7.** Her own pieces block every other square. **Qxc7 is her only move.**':
      '**Bc7.** Ses propres pièces bloquent toutes les autres cases. **Qxc7 est son seul coup.**',
    '**Qxc7.** Bishop for a queen. **Her own pieces did the trapping.**':
      '**Qxc7.** Un fou contre une dame. **Ce sont ses propres pièces qui l’ont piégée.**',
    "**Black to move.** White's queen grabbed a pawn on h7 and **now it's stuck.**":
      '**Les Noirs jouent.** La dame blanche a raflé un pion en h7 et **maintenant, elle est coincée.**',
    '**Attack the queen directly.**': '**Attaque directement la dame.**',
    'The queen can still get away. **Attack it directly first.**':
      'La dame peut encore s’échapper. **Attaque-la d’abord directement.**',
    '**Rh8.**': '**Rh8.**',
    'Qxh8+. She had to.': 'Qxh8+. Elle n’avait pas le choix.',
    '**Rh8.** The queen has no square. **Taking the rook is her best try.**':
      '**Rh8.** La dame n’a aucune case. **Prendre la tour est sa meilleure tentative.**',
    '**Bxh8.** Rook for a queen. **Greedy queens get trapped.**':
      '**Bxh8.** Une tour contre une dame. **Les dames gourmandes finissent piégées.**',
    "**White to move.** Black's queen looks safe on a5. **It isn't.** Find the pawn move that traps it.":
      '**Les Blancs jouent.** La dame noire a l’air en sécurité en a5. **Elle ne l’est pas.** Trouve le coup de pion qui la piège.',
    '**Attack the queen with a pawn.**': '**Attaque la dame avec un pion.**',
    "The queen's not under pressure yet. **Attack it with the pawn.**":
      'La dame n’est pas encore sous pression. **Attaque-la avec le pion.**',
    '**b4.**': '**b4.**',
    'Qxb4. She had to.': 'Qxb4. Elle n’avait pas le choix.',
    '**Take the queen with your pawn.**': '**Prends la dame avec ton pion.**',
    '**b4.** The queen has no good square. **Taking the pawn is her best try.**':
      '**b4.** La dame n’a aucune bonne case. **Prendre le pion est sa meilleure tentative.**',
    '**axb4.** A pawn for a queen. **She had nowhere good to go.**':
      '**axb4.** Un pion contre une dame. **Elle n’avait aucune bonne case où aller.**',
    "**Black to move.** White's queen sits deep on b7. **Attack it, and there's no good square left.**":
      '**Les Noirs jouent.** La dame blanche est enfoncée en b7. **Attaque-la, et il ne lui reste aucune bonne case.**',
    '**Attack the queen with the bishop.**': '**Attaque la dame avec le fou.**',
    "The queen's still comfortable. **Attack it with the bishop.**":
      'La dame est encore à l’aise. **Attaque-la avec le fou.**',
    '**Bd5.**': '**Bd5.**',
    'The rook to d1 hits your queen back. **Take first.**':
      'La tour en d1 attaque ta dame en retour. **Prends d’abord.**',
    '**Bd5.** Every square the queen tries still loses material.':
      '**Bd5.** Toutes les cases que tente la dame perdent quand même du matériel.',
    '**Bxb7.** The queen went too deep. **No way back.**':
      '**Bxb7.** La dame s’est trop avancée. **Pas de retour possible.**',
  },
  'l3-d7-game-vs-ben': {
    'Game vs Ben': 'Partie contre Ben',
    'Game over vs. Ben ({rating})': 'Partie terminée contre Ben ({rating})',
    'Ben ({rating})': 'Ben ({rating})',
    'Rated 1150–1350': 'Elo 1150–1350',
    'Meet Ben': 'Voici Ben',
    "**Your first game at the 1200-1600 level.** Ben knows his openings and checks every line. Today's rating: **{rating}**. Full game, no hints.":
      '**Ta première partie au niveau 1200-1600.** Ben connaît ses ouvertures et vérifie chaque ligne. Elo du jour : **{rating}**. Partie complète, sans indices.',
    Ready: 'On joue !',
    Theorist: 'Théoricien',
    "Make your first move **whenever you're ready**.":
      'Joue ton premier coup **quand tu veux**.',
    'First game at this level, done. **No puzzles, no hints, just you.**':
      'Première partie à ce niveau, c’est fait. **Pas de problèmes, pas d’indices, juste toi.**',
    "First game at this level. Let's see where you're at.":
      'Première partie à ce niveau. Voyons où tu en es.',
    'I know this opening. Do you?': 'Je connais cette ouverture. Et toi ?',
    "That's a book move. I've read the book.":
      'C’est un coup de théorie. J’ai lu le livre.',
    'Every tempo counts at this level.': 'À ce niveau, chaque temps compte.',
    'Interesting. Not what the engine would play.':
      'Intéressant. Ce n’est pas ce que jouerait le moteur.',
    "You're thinking longer. Good. Me too.":
      'Tu réfléchis plus longtemps. Bien. Moi aussi.',
    "Loose pieces don't last long here.":
      'Ici, les pièces en prise ne durent pas longtemps.',
    "Fine move. I'll find the reply.": 'Joli coup. Je vais trouver la réponse.',
    'The theory runs out in the middlegame. Welcome.':
      'La théorie s’arrête au milieu de partie. Bienvenue.',
    'Still level. For now.': 'Toujours égal. Pour l’instant.',
  },
  'l3-d8-what-rooks-love': {
    'What Rooks Love': 'Ce que les tours adorent',
    'Lesson complete.': 'Leçon terminée.',
    'A rook wants **an open file, a partner, the rank behind the enemy pawns, or a lift into the attack.** Give it one of those and it stops being a back-rank piece.':
      'Une tour veut **une colonne ouverte, une partenaire, la rangée derrière les pions adverses, ou un lift vers l’attaque.** Donne-lui l’une de ces choses et ce n’est plus une pièce de dernière rangée.',
    'What rooks love': 'Ce que les tours adorent',
    'A rook is only as good as the line in front of it. **Open file, doubled up, deep in the enemy camp, or lifted into the attack.** That is what a rook is always looking for.':
      'Une tour ne vaut que ce que vaut la ligne devant elle. **Colonne ouverte, tours doublées, au fond du camp adverse, ou levée vers l’attaque.** C’est ce qu’une tour cherche toujours.',
    Start: 'Commencer',
    'The open file': 'La colonne ouverte',
    "**Rc1.** No pawns on the c-file for anyone. **This rook sees all the way down the board.** That's an open file: nothing in the way.":
      '**Rc1.** Aucun pion sur la colonne c, d’aucun camp. **Cette tour voit tout l’échiquier.** C’est ça, une colonne ouverte : rien sur le chemin.',
    'OPEN FILE': 'COLONNE OUVERTE',
    'Doubling up': 'Doubler les tours',
    '**Rfa8.** Two rooks, one file. **Whatever happens on the a-file, they back each other up.** A rook gets much stronger when its partner joins it.':
      '**Rfa8.** Deux tours, une colonne. **Quoi qu’il se passe sur la colonne a, elles se soutiennent.** Une tour devient bien plus forte quand sa partenaire la rejoint.',
    DOUBLED: 'DOUBLÉES',
    'Behind the pawns': 'Derrière les pions',
    "**Rd7.** This rank sits right behind Black's pawns. **The rook hits them from the side**, where they can't fight back. A rook loves getting there.":
      '**Rd7.** Cette rangée se trouve juste derrière les pions noirs. **La tour les attaque par le côté**, là où ils ne peuvent pas riposter. Une tour adore arriver là.',
    DEEP: 'AU FOND',
    'Doubled on that rank': 'Doublées sur cette rangée',
    "**Rdd2.** Same idea as doubling on a file, on that dangerous rank instead. **Two rooks deep in White's camp, side by side.** That's about as dangerous as a rook pair gets.":
      '**Rdd2.** La même idée que doubler sur une colonne, mais sur cette rangée dangereuse. **Deux tours au fond du camp blanc, côte à côte.** Une paire de tours ne peut guère être plus dangereuse.',
    'The lift': 'Le lift',
    "**Ra4.** First the rook climbs off the back rank. **It isn't attacking yet**, it just gets to a rank where it can swing sideways.":
      '**Ra4.** D’abord, la tour quitte la dernière rangée. **Elle n’attaque pas encore**, elle rejoint juste une rangée d’où elle peut basculer sur le côté.',
    LIFT: 'LIFT',
    'The swing': 'La bascule',
    "**Rxh4+.** That's the point of the lift. **One move up, one move sideways**, and the rook from a1 gives check next to the king.":
      '**Rxh4+.** C’est tout l’intérêt du lift. **Un coup vers le haut, un coup sur le côté**, et la tour partie de a1 fait échec à côté du roi.',
    SWING: 'BASCULE',
    CHECK: 'ÉCHEC',
    'Find the rook move': 'Trouve le coup de tour',
    "**Black to move.** Double your rooks on White's 2nd rank.":
      '**Les Noirs jouent.** Double tes tours sur la 2e rangée des Blancs.',
    'Your rook is already on **c2**. Put the other one next to it.':
      'Ta tour est déjà en **c2**. Place l’autre à côté.',
    ROOK: 'TOUR',
    "That doesn't put your rooks together. **Where's the other rook already sitting?**":
      'Ça ne réunit pas tes tours. **Où se trouve déjà l’autre tour ?**',
    "**Rdd2.** Both rooks, same rank, right in White's camp.":
      '**Rdd2.** Les deux tours, sur la même rangée, en plein camp blanc.',
    'Now you find it': 'À toi de trouver',
    'Same five ideas, one move earlier, in a new order. **Find the rook move.** Hints are there if you need them.':
      'Les mêmes cinq idées, un coup plus tôt, dans un nouvel ordre. **Trouve le coup de tour.** Les indices sont là si tu en as besoin.',
    "Let's go": 'C’est parti',
    '**White to move.** Put your rook on the file that is completely open.':
      '**Les Blancs jouent.** Place ta tour sur la colonne complètement ouverte.',
    '**The c-file** has no pawns on it.': '**La colonne c** n’a aucun pion.',
    "That rook's still on the side. **Which file has no pawns on it at all?**":
      'Cette tour est encore sur le côté. **Quelle colonne n’a aucun pion ?**',
    '**Rc1.** Straight onto the one file nothing blocks.':
      '**Rc1.** Directement sur la seule colonne que rien ne bloque.',
    '**White to move.** Lift the rook off the back rank. **It is about to swing into the attack.**':
      '**Les Blancs jouent.** Fais sortir la tour de la dernière rangée. **Elle est sur le point de basculer vers l’attaque.**',
    '**Climb up the a-file first.**': '**Monte d’abord par la colonne a.**',
    "That rook's still stuck on the back rank. **Climb it up the file first.**":
      'Cette tour est encore coincée sur la dernière rangée. **Fais-la d’abord monter par la colonne.**',
    'Kh7. **Now swing.**': 'Kh7. **Maintenant, bascule.**',
    '**The 4th rank is open all the way to h4.**':
      '**La 4e rangée est ouverte jusqu’en h4.**',
    KING: 'ROI',
    "The rook's in position. **Swing it all the way across the open rank.**":
      'La tour est en place. **Fais-la traverser toute la rangée ouverte.**',
    '**Ra4.** Up off the back rank. Now it can go sideways.':
      '**Ra4.** Sortie de la dernière rangée. Maintenant, elle peut aller sur le côté.',
    '**Rxh4+.** One lift, one swing, check next to the king.':
      '**Rxh4+.** Un lift, une bascule, échec à côté du roi.',
    '**Black to move.** Bring the other rook to join the one on the a-file.':
      '**Les Noirs jouent.** Fais venir l’autre tour pour rejoindre celle de la colonne a.',
    'Your rook on **a6** owns the a-file. Join it.':
      'Ta tour en **a6** tient la colonne a. Rejoins-la.',
    "That doesn't connect your rooks. **Where's your other rook headed?**":
      'Ça ne relie pas tes tours. **Où va ton autre tour ?**',
    '**Rfa8.** Both rooks, one file, backing each other up.':
      '**Rfa8.** Les deux tours, une colonne, qui se soutiennent.',
    "**White to move.** Get a rook onto the rank right behind Black's pawns.":
      '**Les Blancs jouent.** Place une tour sur la rangée juste derrière les pions noirs.',
    "**The 7th rank**, right behind Black's pawns.":
      '**La 7e rangée**, juste derrière les pions noirs.',
    "That rook's still on the back rank. **One rank deeper, and it's in Black's camp.**":
      'Cette tour est encore sur la dernière rangée. **Une rangée plus loin, et elle est dans le camp noir.**',
    '**Rd7.** Right behind the pawns, attacking from the side.':
      '**Rd7.** Juste derrière les pions, en attaquant par le côté.',
  },
  'l3-d9-philidor': {
    'The Philidor Position': 'La position de Philidor',
    'Lesson complete.': 'Leçon terminée.',
    'Rook vs. rook and pawn: **rook on the rank between king and pawn**, hold it as long as you can, **then check from behind.** A draw you can hold with your eyes closed.':
      'Tour contre tour et pion : **la tour sur la rangée entre le roi et le pion**, tiens-la aussi longtemps que possible, **puis fais échec par-derrière.** Une nulle que tu peux tenir les yeux fermés.',
    'Philidor Draw': 'Nulle de Philidor',
    'The Philidor drawing position': 'La position de nulle de Philidor',
    'Rook and pawn vs. rook is one of the most common endgames there is. **Down the pawn, you can still hold the draw.** It starts with one move: **your rook on the rank between their king and their pawn.** Watch what that one move does.':
      'Tour et pion contre tour, c’est l’une des finales les plus fréquentes qui soient. **Avec un pion de moins, tu peux encore tenir la nulle.** Tout commence par un coup : **ta tour sur la rangée entre son roi et son pion.** Regarde ce que fait ce seul coup.',
    Start: 'Commencer',
    'Key moment 1 of 3': 'Moment clé 1 sur 3',
    "**Ra3! This is the core of the whole defense.** Your rook takes the 3rd rank, and **Black's king must never step onto it.** (Defending with Black, it's the 6th rank.) Hold that rank and the king can never get in front of its pawn.":
      '**Ra3 ! C’est le cœur de toute la défense.** Ta tour prend la 3e rangée, et **le roi noir ne doit jamais y mettre le pied.** (En défendant avec les Noirs, c’est la 6e rangée.) Tiens cette rangée et le roi ne pourra jamais passer devant son pion.',
    KEY: 'CLÉ',
    'NO ENTRY': 'ACCÈS INTERDIT',
    'Black tries something': 'Les Noirs tentent quelque chose',
    "**Rh2.** Black's rook moves around. **It doesn't touch the real problem:** the king still can't set foot on the 3rd rank.":
      '**Rh2.** La tour noire se déplace. **Elle ne touche pas au vrai problème :** le roi ne peut toujours pas mettre le pied sur la 3e rangée.',
    'White waits': 'Les Blancs attendent',
    '**Kd1.** Nothing urgent to do. **While the rook holds the 3rd rank, White just waits.** Black has no way to make progress.':
      '**Kd1.** Rien d’urgent à faire. **Tant que la tour tient la 3e rangée, les Blancs attendent.** Les Noirs n’ont aucun moyen de progresser.',
    'The king creeps closer': 'Le roi s’approche',
    '**Kf4.** The king creeps closer. **f3 and g3 are still on the guarded rank**, still off-limits.':
      '**Kf4.** Le roi s’approche petit à petit. **f3 et g3 sont toujours sur la rangée surveillée**, toujours interdites.',
    'Still waiting': 'Toujours en attente',
    '**Ke1.** Still no need to commit. **The rook alone does all the defending.**':
      '**Ke1.** Toujours pas besoin de s’engager. **La tour fait toute la défense à elle seule.**',
    'The pawn steps onto the rank': 'Le pion met le pied sur la rangée',
    '**e3.** This changes everything. **The pawn just stepped onto the rank your rook was guarding.** Something has to give.':
      '**e3.** Ça change tout. **Le pion vient de mettre le pied sur la rangée que surveillait ta tour.** Quelque chose doit céder.',
    PAWN: 'PION',
    'Key moment 2 of 3': 'Moment clé 2 sur 3',
    "**Ra8! Remember this picture too.** The moment the pawn steps onto that rank, **don't stay and don't grab it. Swing the rook behind the pawn.** Pawn steps onto the rank, rook goes behind it.":
      '**Ra8 ! Retiens aussi cette image.** Dès que le pion met le pied sur cette rangée, **ne reste pas et ne le prends pas. Fais passer la tour derrière le pion.** Le pion arrive sur la rangée, la tour passe derrière lui.',
    TRIGGER: 'DÉCLENCHEUR',
    BEHIND: 'DERRIÈRE',
    'The king joins the pawn': 'Le roi rejoint le pion',
    "**Kf3.** The rank is clear, so the king joins the pawn. **It doesn't matter. The checks are coming.**":
      '**Kf3.** La rangée est libre, alors le roi rejoint le pion. **Peu importe. Les échecs arrivent.**',
    'The first check': 'Le premier échec',
    '**Rf8+.** Check from behind. **The king has to move**, and it never gets comfortable enough to push the pawn.':
      '**Rf8+.** Échec par-derrière. **Le roi doit bouger**, et il n’est jamais assez tranquille pour pousser le pion.',
    CHECK: 'ÉCHEC',
    'Key moment 3 of 3': 'Moment clé 3 sur 3',
    "**Re8+, Rf8+, Re8+. Remember this picture.** The rook follows the king and keeps checking. **The king never gets close enough to chase it, and can't leave its pawn to try.** That's a draw.":
      '**Re8+, Rf8+, Re8+. Retiens cette image.** La tour suit le roi et continue de faire échec. **Le roi ne s’approche jamais assez pour la chasser, et il ne peut pas abandonner son pion pour essayer.** C’est nulle.',
    'TOO FAR': 'TROP LOIN',
    ALONE: 'SEUL',
    'Now you hold the draw': 'À toi de tenir la nulle',
    '**Same position, you play White.** Black answers the same way. Stuck? Hit **Hint**.':
      '**La même position, tu as les Blancs.** Les Noirs répondent de la même façon. Tu bloques ? Appuie sur **Indice**.',
    'Three pictures': 'Trois images',
    '**Remember these three, and this endgame is always a draw:**':
      '**Retiens ces trois-là, et cette finale est toujours nulle :**',
    'Rook on the 3rd rank (the 6th if you defend with Black). **The enemy king must never step onto it.**':
      'Tour sur la 3e rangée (la 6e si tu défends avec les Noirs). **Le roi adverse ne doit jamais y mettre le pied.**',
    'The moment the pawn steps onto that rank, rook goes behind it.':
      'Dès que le pion met le pied sur cette rangée, la tour passe derrière lui.',
    'Then check forever. The king can never get close enough to stop it.':
      'Ensuite, échec à perpétuité. Le roi ne s’approche jamais assez pour l’arrêter.',
    "Let's go": 'C’est parti',
    "**Rxe3?? Kxe3** and your rook is gone. **Don't grab it. Swing behind the pawn.**":
      '**Rxe3?? Kxe3** et ta tour a disparu. **Ne le prends pas. Passe derrière le pion.**',
    '**The rank between the king and the pawn.**':
      '**La rangée entre le roi et le pion.**',
    "That doesn't block anything yet. **Which rank is between Black's king and pawn?**":
      'Ça ne bloque encore rien. **Quelle rangée se trouve entre le roi noir et son pion ?**',
    "**Don't touch the rook.** Just move your king.":
      '**Ne touche pas à la tour.** Bouge juste ton roi.',
    "Don't move the rook off the 3rd rank. **Move the king instead.**":
      'Ne sors pas la tour de la 3e rangée. **Bouge plutôt le roi.**',
    '**Still nothing to do.** Another quiet king move.':
      '**Toujours rien à faire.** Encore un coup de roi tranquille.',
    'The rook stays on the 3rd rank until the pawn forces it. **Move the king.**':
      'La tour reste sur la 3e rangée jusqu’à ce que le pion l’oblige à partir. **Bouge le roi.**',
    '**The pawn stepped onto your rank.** Get behind it.':
      '**Le pion a mis le pied sur ta rangée.** Passe derrière lui.',
    "Don't grab it, don't stay. **Get your rook behind the pawn.**":
      'Ne le prends pas, ne reste pas. **Fais passer ta tour derrière le pion.**',
    '**Check from behind.**': '**Échec par-derrière.**',
    "You're lined up behind the pawn. **Check the king from the back rank.**":
      'Tu es aligné derrière le pion. **Fais échec au roi depuis la dernière rangée.**',
    '**Follow the king. Check again.**': '**Suis le roi. Encore échec.**',
    '**Follow the king and check it again.**':
      '**Suis le roi et fais-lui encore échec.**',
    '**Keep checking.**': '**Continue de faire échec.**',
    '**Keep checking from behind.**':
      '**Continue de faire échec par-derrière.**',
    '**One more check. This is the draw.**':
      '**Encore un échec. C’est la nulle.**',
    '**One more check from behind.**': '**Encore un échec par-derrière.**',
    '**Ra3.** Key moment 1, the core: **the king must never step onto the 3rd rank.**':
      '**Ra3.** Moment clé 1, le cœur : **le roi ne doit jamais mettre le pied sur la 3e rangée.**',
    '**Ra8.** Key moment 2. Pawn on the rank, rook behind it.':
      '**Ra8.** Moment clé 2. Pion sur la rangée, tour derrière lui.',
    "**Re8+. Draw held.** Key moment 3: the king can't escape the checks and can't leave its pawn. **Rank, behind, check forever.**":
      '**Re8+. Nulle assurée.** Moment clé 3 : le roi n’échappe pas aux échecs et ne peut pas quitter son pion. **Rangée, par-derrière, échec à perpétuité.**',
    'Not this line. **Think back to the three pictures.**':
      'Ce n’est pas la bonne ligne. **Repense aux trois images.**',
  },
  'l3-d10-overloading': {
    Overloading: 'La surcharge',
    'Lesson complete.': 'Leçon terminée.',
    'A piece defending two things at once can only save one. **Attack the first, and the second one is yours.**':
      'Une pièce qui défend deux choses à la fois ne peut en sauver qu’une. **Attaque la première, et la seconde est à toi.**',
    'A piece defending two things at once is one hit away from failing at both. **Take the first thing. The trade drags the defender away from the second, and that one is free.**':
      'Une pièce qui défend deux choses à la fois est à un coup d’échouer sur les deux. **Prends la première. L’échange éloigne le défenseur de la seconde, qui devient gratuite.**',
    Start: 'Commencer',
    'Worked example': 'Exemple commenté',
    "Watch this one first. **Black's rook on d5 guards two things: the rook on d8 and the knight on h5.** Take on d8 with check. When it recaptures, h5 is left alone. Follow the arrow.":
      'Regarde d’abord celui-ci. **La tour noire d5 protège deux choses : la tour d8 et le cavalier h5.** Prends en d8 avec échec. Quand elle reprend, h5 se retrouve seul. Suis la flèche.',
    OVERLOADED: 'SURCHARGÉE',
    'JOB 1': 'MISSION 1',
    'JOB 2': 'MISSION 2',
    'Follow the arrow: **Rxd8+.**': 'Suis la flèche : **Rxd8+.**',
    'Not that. **Follow the arrow: Rxd8+.**':
      'Pas ça. **Suis la flèche : Rxd8+.**',
    'Rxd8, his only move. **The rook just left h5 alone.**':
      'Rxd8, son seul coup. **La tour vient de laisser h5 seul.**',
    '**Take the knight.**': '**Prends le cavalier.**',
    PRIZE: 'BUTIN',
    'Not that. **Take the knight on h5.**':
      'Pas ça. **Prends le cavalier h5.**',
    'PRIZE!': 'BUTIN !',
    '**Rxd8+.** Check. **Black has exactly one reply.**':
      '**Rxd8+.** Échec. **Les Noirs ont exactement une réponse.**',
    "**Bxh5.** An even trade, then a free knight. **The rook couldn't be in two places at once.** Your turn from here.":
      '**Bxh5.** Un échange égal, puis un cavalier gratuit. **La tour ne pouvait pas être à deux endroits à la fois.** À toi de jouer à partir d’ici.',
    'Overload it': 'Surcharge-le',
    "**White to move.** Black's e6 pawn guards two pieces at once. **Trade the first one off.**":
      '**Les Blancs jouent.** Le pion noir e6 protège deux pièces à la fois. **Échange la première.**',
    '**The e6 pawn guards d5 and f5.** Take one of them.':
      '**Le pion e6 protège d5 et f5.** Prends l’une des deux.',
    'Not yet. **Take one of the pieces that pawn guards.**':
      'Pas encore. **Prends l’une des pièces que protège ce pion.**',
    'exd5. **The pawn left e6.**': 'exd5. **Le pion a quitté e6.**',
    '**Nothing guards f5 now.**': '**Plus rien ne protège f5 maintenant.**',
    'Not that. **Take the bishop on f5.**': 'Pas ça. **Prends le fou f5.**',
    '**Bxd5.** An even trade. If the pawn takes back, **it stops guarding f5.**':
      '**Bxd5.** Un échange égal. Si le pion reprend, **il ne protège plus f5.**',
    '**Nxf5.** One pawn, two jobs. **It could only keep one.**':
      '**Nxf5.** Un pion, deux missions. **Il ne pouvait en remplir qu’une.**',
    "**White to move.** Black's queen on e8 guards two things: **the knight on e7 and the rook on a8.** Start unraveling it.":
      '**Les Blancs jouent.** La dame noire e8 protège deux choses : **le cavalier e7 et la tour a8.** Commence à démêler tout ça.',
    '**The queen guards e7 and a8.** Take the knight first.':
      '**La dame protège e7 et a8.** Prends d’abord le cavalier.',
    'Not yet. **Take the piece the queen guards on the e-file.**':
      'Pas encore. **Prends la pièce que la dame protège sur la colonne e.**',
    'Qxe7. **The queen left the 8th rank.**':
      'Qxe7. **La dame a quitté la 8e rangée.**',
    '**Nothing guards a8 now.** Take it, with check.':
      '**Plus rien ne protège a8 maintenant.** Prends-la, avec échec.',
    'Not that. **Take the rook on a8.**': 'Pas ça. **Prends la tour a8.**',
    'Qf8, the only block that is not mate. **Look what it walked into.**':
      'Qf8, la seule interposition qui n’est pas mat. **Regarde où elle s’est jetée.**',
    '**Take the queen.**': '**Prends la dame.**',
    'Not that. **Take the queen on f8.**': 'Pas ça. **Prends la dame en f8.**',
    "**Rxe7.** Looks like a rook for a knight. **It isn't.**":
      '**Rxe7.** On dirait une tour contre un cavalier. **Ce n’en est pas une.**',
    '**Qxa8+.** The rook falls with check.':
      '**Qxa8+.** La tour tombe avec échec.',
    '**Qxf8+.** Rook, then queen. **The queen could guard the knight or the rook, never both.**':
      '**Qxf8+.** La tour, puis la dame. **La dame pouvait protéger le cavalier ou la tour, jamais les deux.**',
    "**White to move.** Black's queen on a8 does two jobs: **guards the bishop on d5 and blocks your a-pawn.** Attack the bishop.":
      '**Les Blancs jouent.** La dame noire a8 a deux missions : **protéger le fou d5 et bloquer ton pion a.** Attaque le fou.',
    '**The queen guards d5 and blocks a8.** Take the bishop.':
      '**La dame protège d5 et bloque a8.** Prends le fou.',
    'Not yet. **Attack what the queen guards on the long diagonal.**':
      'Pas encore. **Attaque ce que la dame protège sur la grande diagonale.**',
    'Qxd5. **The queen left a8.**': 'Qxd5. **La dame a quitté a8.**',
    '**Promote.**': '**Promeus.**',
    'Not that. **Push the pawn and promote.**':
      'Pas ça. **Pousse le pion et va à dame.**',
    '**Nxd5.** If the queen takes back, **a8 is free.**':
      '**Nxd5.** Si la dame reprend, **a8 est libre.**',
    '**a8=Q.** A brand new queen. **One queen, two jobs, and she could only keep one.**':
      '**a8=Q.** Une toute nouvelle dame. **Une dame, deux missions, et elle ne pouvait en remplir qu’une.**',
    'From a real game': 'D’une vraie partie',
    "**White to move.** Black's queen on d8 has two jobs. **Find them, then hit the first one.**":
      '**Les Blancs jouent.** La dame noire d8 a deux missions. **Trouve-les, puis frappe la première.**',
    'From real games': 'De vraies parties',
    'Now two positions from real games. **Same idea: one defender, two jobs.** Both count.':
      'Maintenant, deux positions tirées de vraies parties. **Même idée : un défenseur, deux missions.** Les deux comptent.',
    "Let's go": 'C’est parti',
    '**The queen guards the bishop on e7 and the back rank.**':
      '**La dame protège le fou e7 et la dernière rangée.**',
    'Not yet. **Take the piece the queen guards.**':
      'Pas encore. **Prends la pièce que protège la dame.**',
    'Qxe7. **The queen left the back rank.**':
      'Qxe7. **La dame a quitté la dernière rangée.**',
    '**The back rank has no guard now.**':
      '**La dernière rangée n’a plus de protection.**',
    'Not that. **Check on the back rank.**':
      'Pas ça. **Échec sur la dernière rangée.**',
    'Qd8, the only block.': 'Qd8, la seule interposition.',
    '**Take the queen. It is mate.**': '**Prends la dame. C’est mat.**',
    'Not that. **Take on d8.**': 'Pas ça. **Prends en d8.**',
    '**Rxe7!** If the queen takes back, **the back rank is empty.**':
      '**Rxe7 !** Si la dame reprend, **la dernière rangée est vide.**',
    '**Qc8+.** Check on the rank the queen just left.':
      '**Qc8+.** Échec sur la rangée que la dame vient de quitter.',
    '**Qxd8#.** The queen guarded the bishop and the back rank. **She could only keep one.**':
      '**Qxd8#.** La dame protégeait le fou et la dernière rangée. **Elle ne pouvait remplir qu’une mission.**',
    '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**':
      '**Les Blancs jouent.** Un pion noir protège deux pièces. **Trouve-le, puis prends la première pièce.**',
    '**The c6 pawn guards the knight on b5 and the bishop on d5.**':
      '**Le pion c6 protège le cavalier b5 et le fou d5.**',
    'cxb5. **The pawn left c6.**': 'cxb5. **Le pion a quitté c6.**',
    '**Nothing guards d5 now.**': '**Plus rien ne protège d5 maintenant.**',
    'Not that. **Take the bishop on d5.**': 'Pas ça. **Prends le fou d5.**',
    '**Rxb5!** If the pawn takes back, **it stops guarding d5.**':
      '**Rxb5 !** Si le pion reprend, **il ne protège plus d5.**',
    '**Qxd5+.** The bishop falls with check. **One pawn, two pieces to guard. It could only keep one.**':
      '**Qxd5+.** Le fou tombe avec échec. **Un pion, deux pièces à protéger. Il ne pouvait en garder qu’une.**',
  },
  'l3-d11-opposition-draw': {
    'King vs. Pawn: Opposition Draw':
      'Roi contre pion : la nulle par l’opposition',
    'Lesson complete.': 'Leçon terminée.',
    "A lone king holds king and pawn: **never let the enemy king get ahead of its pawn**, take the opposition when it's offered, **use the waiting move when it isn't.** Every move exact, and it's a draw.":
      'Un roi seul tient contre roi et pion : **ne laisse jamais le roi adverse passer devant son pion**, prends l’opposition quand elle s’offre, **utilise le coup d’attente sinon.** Chaque coup exact, et c’est nulle.',
    'Opposition Draw': 'La nulle par l’opposition',
    'The opposition draw': 'La nulle par l’opposition',
    "Never let the enemy king get in front of its pawn. **Push it back with opposition**, and the pawn has to advance to get anywhere. **That's a draw, only if you play it exactly right.** One wrong move can turn it into a loss.":
      'Ne laisse jamais le roi adverse se placer devant son pion. **Repousse-le avec l’opposition**, et le pion doit avancer pour aller quelque part. **C’est nulle, à condition de jouer exactement juste.** Un seul mauvais coup peut la transformer en défaite.',
    'Learn the draw': 'Apprends la nulle',
    Opposition: 'Opposition',
    "**Ke6. Opposition!** Don't let the king get ahead of its pawn. **Face it, two squares apart on the same file.** Hold this and White can't make progress.":
      '**Ke6. Opposition !** Ne laisse pas le roi passer devant son pion. **Fais-lui face, à deux cases, sur la même colonne.** Tiens ça et les Blancs ne peuvent pas progresser.',
    OPPOSITION: 'OPPOSITION',
    'White tests you': 'Les Blancs te testent',
    'Kd3. White steps back instead of pushing. **Still a draw.**':
      'Kd3. Les Blancs reculent au lieu d’avancer. **C’est toujours nulle.**',
    "**Kd5.** Same idea, new file. **Kings facing each other with White to move: you're fine.**":
      '**Kd5.** Même idée, autre colonne. **Rois face à face avec les Blancs au trait : tout va bien.**',
    'Kc3. White tries the other side.': 'Kc3. Les Blancs tentent l’autre côté.',
    'The waiting move': 'Le coup d’attente',
    "**Kd6! Remember this one: the waiting move.** Don't chase the king sideways. **Step back onto the pawn's file and wait.** Wherever White goes next, you meet it with opposition.":
      '**Kd6 ! Retiens celui-ci : le coup d’attente.** Ne poursuis pas le roi sur le côté. **Reviens sur la colonne du pion et attends.** Où que les Blancs aillent ensuite, tu réponds par l’opposition.',
    'WAITING MOVE': 'COUP D’ATTENTE',
    'Kd2. White tests whether you know this.':
      'Kd2. Les Blancs vérifient si tu connais ça.',
    "**Kd5!** Back into opposition. **Take it every time it's offered.**":
      '**Kd5 !** De retour en opposition. **Prends-la chaque fois qu’elle s’offre.**',
    'Kd3. Same test, different square.': 'Kd3. Même test, autre case.',
    '**Kd6! The waiting move again.** Whichever side White tries, you have the same answer.':
      '**Kd6 ! Encore le coup d’attente.** Quel que soit le côté que tentent les Blancs, tu as la même réponse.',
    'Ke4. White finally picks a side.':
      'Ke4. Les Blancs choisissent enfin un côté.',
    '**Ke6. Opposition, right on time.** The waiting move set it up.':
      '**Ke6. L’opposition, pile au bon moment.** Le coup d’attente l’a préparée.',
    'The pawn pushes': 'Le pion avance',
    '**d5+.** White has no useful king moves left, so **the pawn has to push.** Every push, you meet it again one rank closer.':
      '**d5+.** Les Blancs n’ont plus de coups de roi utiles, alors **le pion doit avancer.** À chaque poussée, tu lui refais face une rangée plus près.',
    PUSH: 'POUSSÉE',
    'Hold the line': 'Tiens la ligne',
    '**Kd6.** Same setup, one rank closer to the queening square.':
      '**Kd6.** Même dispositif, une rangée plus près de la case de promotion.',
    'Kd4.': 'Kd4.',
    '**Kd7! The waiting move.** Closer to the edge, same technique.':
      '**Kd7 ! Le coup d’attente.** Plus près du bord, même technique.',
    'Kc5.': 'Kc5.',
    '**Kc7. Opposition!** Every flank try gets the same answer.':
      '**Kc7. Opposition !** Chaque tentative par le côté reçoit la même réponse.',
    '**d6+.** Forced again. You know what to do.':
      '**d6+.** Encore forcé. Tu sais quoi faire.',
    'Kd7.': 'Kd7.',
    'Kd5.': 'Kd5.',
    '**Kd8! The waiting move**, on the back rank. **The technique holds all the way to the edge.**':
      '**Kd8 ! Le coup d’attente**, sur la dernière rangée. **La technique tient jusqu’au bord.**',
    'Ke6.': 'Ke6.',
    '**Ke8. Opposition!** Last rank, same idea.':
      '**Ke8. Opposition !** Dernière rangée, même idée.',
    "**d7+.** One square from queening, and **it still doesn't matter.**":
      '**d7+.** À une case de la promotion, et **ça ne change toujours rien.**',
    '**Kd8! The waiting move, one last time.** Right in front of the pawn, blocking the queening square.':
      '**Kd8 ! Le coup d’attente, une dernière fois.** Juste devant le pion, en bloquant la case de promotion.',
    Stalemate: 'Pat',
    "Kd6. **Stalemate. Draw!** Black's king has no legal move and isn't in check. **Play it exactly like this.** One wrong move anywhere can turn it into a loss.":
      'Kd6. **Pat. Nulle !** Le roi noir n’a aucun coup légal et n’est pas en échec. **Joue-le exactement comme ça.** Un seul mauvais coup, n’importe où, peut la transformer en défaite.',
    STALEMATE: 'PAT',
    '**Opposition!** Kings face to face, and Black has to give way.':
      '**Opposition !** Rois face à face, et les Noirs doivent céder.',
    '**Opposition.** That is the move.': '**Opposition.** C’est le coup.',
    "**Opposition!** Black's king can't get past.":
      '**Opposition !** Le roi noir ne peut pas passer.',
    "**The waiting move.** Back on the pawn's file. Now meet whatever comes.":
      '**Le coup d’attente.** De retour sur la colonne du pion. Maintenant, réponds à ce qui vient.',
    '**Waiting move.** Stay in front of the pawn and let Black commit.':
      '**Coup d’attente.** Reste devant le pion et laisse les Noirs s’engager.',
    "That lets Black's king get ahead of the pawn. **Stay in its path:** opposition when it's offered, the waiting move when it isn't.":
      'Ça laisse le roi noir passer devant le pion. **Reste sur son chemin :** l’opposition quand elle s’offre, le coup d’attente sinon.',
    'Now you hold the draw': 'À toi de tenir la nulle',
    "**You're White now, the lone king.** Same technique, mirrored. Hold the draw until the game ends.":
      '**Tu as maintenant les Blancs, le roi seul.** Même technique, en miroir. Tiens la nulle jusqu’à la fin de la partie.',
    'Your turn': 'À toi',
    "Same idea, mirrored. **You're White now, the lone king.** A move that loses gets taken back. Stuck? Hit **Hint**. Hold it until the draw.":
      'Même idée, en miroir. **Tu as maintenant les Blancs, le roi seul.** Un coup perdant est annulé. Tu bloques ? Appuie sur **Indice**. Tiens jusqu’à la nulle.',
    "Let's go": 'C’est parti',
    "**Draw held.** Opposition when it's offered, the waiting move when it isn't.":
      '**Nulle assurée.** L’opposition quand elle s’offre, le coup d’attente sinon.',
  },
  'l3-d12-queens-gambit': {
    "Queen's Gambit": 'Gambit dame',
    'Lesson complete.': 'Leçon terminée.',
    "The Queen's Gambit isn't about keeping the pawn. **It's about trading on d5 and using the open files that trade leaves behind.** 15 moves deep, both times.":
      'Le gambit Dame, ce n’est pas garder le pion. **C’est échanger en d5 et profiter des colonnes ouvertes que laisse cet échange.** 15 coups de profondeur, les deux fois.',
    'One of the most played, most respected ways to open as White. **Despite the name, you almost never give the pawn away for good.** Today: the first 15 moves of the main line. Watch the plan: **trade on d5, then pile rooks and queen onto the open files.**':
      'L’une des façons d’ouvrir avec les Blancs les plus jouées et les plus respectées. **Malgré son nom, tu ne lâches presque jamais le pion pour de bon.** Aujourd’hui : les 15 premiers coups de la ligne principale. Surveille le plan : **échanger en d5, puis empiler tours et dame sur les colonnes ouvertes.**',
    Start: 'Commencer',
    "Learn it: the Queen's Gambit": 'Apprends-la : le gambit Dame',
    "You're White. **Play each move on the board or tap it here.** Black answers with the main line.":
      'Tu as les Blancs. **Joue chaque coup sur l’échiquier ou touche-le ici.** Les Noirs répondent avec la ligne principale.',
    GAMBIT: 'GAMBIT',
    PINNED: 'CLOUÉE',
    'STILL PINNED': 'TOUJOURS CLOUÉ',
    'THE TRADE': 'L’ÉCHANGE',
    'OPEN FILE': 'COLONNE OUVERTE',
    "**d4.** The queen's pawn takes the center. It opens the door for the whole plan.":
      '**d4.** Le pion dame prend le centre. Il ouvre la porte à tout le plan.',
    "**c4. This is the Queen's Gambit.** You offer the c-pawn. **It almost always comes back**, so the name is a bit of a lie.":
      '**c4. C’est le gambit Dame.** Tu offres le pion c. **Il revient presque toujours**, donc le nom ment un peu.',
    '**Nc3.** Development, and **more pressure on d5.**':
      '**Nc3.** Développement, et **plus de pression sur d5.**',
    '**Bg5.** The move that names the line. **It pins the knight to the queen on d8.**':
      '**Bg5.** Le coup qui donne son nom à la ligne. **Il cloue le cavalier sur la dame d8.**',
    '**e3.** Supports d4 and **opens a path for your other bishop.**':
      '**e3.** Soutient d4 et **ouvre la voie à ton autre fou.**',
    '**Nf3.** A second defender for d4.':
      '**Nf3.** Un deuxième défenseur pour d4.',
    '**Bh4.** You keep the bishop and **keep the pin alive.**':
      '**Bh4.** Tu gardes le fou et **tu maintiens le clouage.**',
    '**cxd5.** The gambit pawn does its job. **You resolve the center on your terms.**':
      '**cxd5.** Le pion du gambit remplit son rôle. **Tu règles le centre à tes conditions.**',
    '**Bxe7.** The bishop cashes in the pin it held since move 4.':
      '**Bxe7.** Le fou encaisse le clouage qu’il tenait depuis le 4e coup.',
    '**Nxd5! The key moment.** A second trade right on d5. **This is what the opening was building toward.**':
      '**Nxd5 ! Le moment clé.** Un deuxième échange, juste en d5. **C’est vers ça que menait toute l’ouverture.**',
    '**Rc1! The plan pays off.** The trades opened the c-file, and **your rook takes it first.**':
      '**Rc1 ! Le plan porte ses fruits.** Les échanges ont ouvert la colonne c, et **ta tour la prend en premier.**',
    "**Bd3.** The last bishop comes out, **aiming at Black's kingside** and watching d5.":
      '**Bd3.** Le dernier fou sort, **en visant l’aile roi noire** et en surveillant d5.',
    "**O-O.** Development done, king safe. **Now it's all about the open files.**":
      '**O-O.** Développement terminé, roi à l’abri. **Maintenant, tout se joue sur les colonnes ouvertes.**',
    '**Qb3.** The queen hits **two weaknesses at once: d5 and b6.**':
      '**Qb3.** La dame frappe **deux faiblesses à la fois : d5 et b6.**',
    "**Rfd1.** Both rooks on the two open files, the queen on two weaknesses. **That's the Queen's Gambit Declined in one picture.**":
      '**Rfd1.** Les deux tours sur les deux colonnes ouvertes, la dame sur deux faiblesses. **C’est le gambit Dame refusé en une image.**',
    'd5. Black meets the center head on. **Now White has an idea ready.**':
      'd5. Les Noirs affrontent le centre de face. **Maintenant, les Blancs ont une idée toute prête.**',
    "e6. **This is the Declined part.** Black doesn't take, just supports d5 and opens a path for the bishop.":
      'e6. **C’est la partie « refusé ».** Les Noirs ne prennent pas, ils soutiennent d5 et ouvrent la voie au fou.',
    'Nf6. Black develops and **adds a defender to d5.**':
      'Nf6. Les Noirs développent et **ajoutent un défenseur à d5.**',
    'Be7. Black takes the sting out of the pin and **gets ready to castle.**':
      'Be7. Les Noirs désamorcent le clouage et **se préparent à roquer.**',
    'O-O. Black tucks the king away kingside.':
      'O-O. Les Noirs mettent le roi à l’abri à l’aile roi.',
    'h6. **A direct question to your bishop:** trade, or step back?':
      'h6. **Une question directe à ton fou :** échanger, ou reculer ?',
    'b6. Black prepares Bb7, **aiming down the long diagonal.**':
      'b6. Les Noirs préparent Bb7, **en visant la grande diagonale.**',
    'Nxd5. Black takes back with the knight, back in the center.':
      'Nxd5. Les Noirs reprennent avec le cavalier, de retour au centre.',
    'Qxe7. Black takes back with the queen.':
      'Qxe7. Les Noirs reprennent avec la dame.',
    'exd5. **This is the structure for the rest of the game:** a lonely pawn on d5, **open c- and d-files on both sides of it.**':
      'exd5. **C’est la structure pour le reste de la partie :** un pion isolé en d5, **avec les colonnes c et d ouvertes de chaque côté.**',
    TARGET: 'CIBLE',
    'Bb7. Black finally develops the last bishop, following through on b6.':
      'Bb7. Les Noirs développent enfin le dernier fou, dans la logique de b6.',
    "Nd7. Black's last piece comes out, ready to fight for the open files.":
      'Nd7. La dernière pièce noire sort, prête à se battre pour les colonnes ouvertes.',
    'Rac8. **Black contests the c-file** instead of handing it over.':
      'Rac8. **Les Noirs disputent la colonne c** au lieu de la céder.',
    'a5. Holds b6 in place and **gains a little queenside space.**':
      'a5. Fixe b6 sur place et **gagne un peu d’espace à l’aile dame.**',
    'Qd6. **Black adds a direct defender to d5.** The position is balanced, and **White has the easier plan.**':
      'Qd6. **Les Noirs ajoutent un défenseur direct à d5.** La position est équilibrée, et **les Blancs ont le plan le plus simple.**',
    "**That's the Queen's Gambit Declined.** Trade on d5, take the open files. **Now play it yourself.**":
      '**C’est le gambit Dame refusé.** Échange en d5, prends les colonnes ouvertes. **À toi de le jouer maintenant.**',
    "We're learning this exact line first. **Follow it through once**, then branch out later.":
      'On apprend d’abord exactement cette ligne. **Suis-la une fois jusqu’au bout**, puis explore d’autres pistes plus tard.',
    'Opening test': 'Test d’ouverture',
    "Same line, the Queen's Gambit Declined. **This time you find White's moves.**":
      'La même ligne, le gambit Dame refusé. **Cette fois, c’est toi qui trouves les coups blancs.**',
    "Same line, no explanations. **You find White's moves.** Hints are there if you get stuck.":
      'La même ligne, sans explications. **C’est toi qui trouves les coups blancs.** Les indices sont là si tu bloques.',
    "Let's go": 'C’est parti',
    '**One of the two most popular first moves.**':
      '**L’un des deux premiers coups les plus populaires.**',
    "**The move that makes it the Queen's Gambit.**":
      '**Le coup qui en fait le gambit Dame.**',
    "**Develop, and add pressure on Black's center pawn.**":
      '**Développe, et ajoute de la pression sur le pion central noir.**',
    '**Pin the knight to the queen.**': '**Cloue le cavalier sur la dame.**',
    '**Support d4 and free the other bishop.**':
      '**Soutiens d4 et libère l’autre fou.**',
    '**A second defender for the center.**':
      '**Un deuxième défenseur pour le centre.**',
    '**Keep the pin alive.**': '**Maintiens le clouage.**',
    '**The gambit pawn finally does its job.**':
      '**Le pion du gambit remplit enfin son rôle.**',
    '**Cash in the pin from move 4.**': '**Encaisse le clouage du 4e coup.**',
    '**The key central trade.**': '**L’échange central clé.**',
    '**The c-file is wide open. Claim it first.**':
      '**La colonne c est grande ouverte. Prends-la en premier.**',
    '**The last bishop, aiming at the kingside.**':
      '**Le dernier fou, qui vise l’aile roi.**',
    '**Development done. Get the king safe.**':
      '**Développement terminé. Mets le roi à l’abri.**',
    '**Hit d5 and b6 at the same time.**': '**Frappe d5 et b6 en même temps.**',
    '**The second open file. Double up on it.**':
      '**La deuxième colonne ouverte. Double tes tours dessus.**',
    '**The whole line, from memory.** Trade on d5, take the c- and d-files, hit d5 and b6.':
      '**Toute la ligne, de mémoire.** Échange en d5, prends les colonnes c et d, frappe d5 et b6.',
    'Not this line. **Think back to the moves you just played.**':
      'Ce n’est pas la bonne ligne. **Repense aux coups que tu viens de jouer.**',
  },
  'l3-d13-outposts': {
    Outposts: 'Les avant-postes',
    'Lesson complete.': 'Leçon terminée.',
    'An outpost is a square the enemy pawns can never reach, guarded by one of yours. **Remove the guard before you land, use the holes their pawns leave, and check every route.**':
      'Un avant-poste est une case que les pions adverses ne peuvent jamais atteindre, protégée par l’un des tiens. **Élimine le protecteur avant de t’y installer, utilise les trous que laissent leurs pions et vérifie chaque itinéraire.**',
    "Rooks want open files. Bishops want open diagonals. **A knight wants an outpost:** a square on the enemy side that their pawns can never attack, guarded by one of yours. **Park a knight there and it's a monster for the rest of the game.**":
      'Les tours veulent des colonnes ouvertes. Les fous veulent des diagonales ouvertes. **Un cavalier veut un avant-poste :** une case dans le camp adverse que leurs pions ne pourront jamais attaquer, protégée par l’un des tiens. **Installe un cavalier là et il devient un monstre pour le reste de la partie.**',
    Start: 'Commencer',
    'What counts as an outpost': 'Ce qui compte comme avant-poste',
    "**c5 and e6 are outposts for White.** No black pawn can ever attack them, and a white pawn already guards each one: d4 guards c5, f5 guards e6. **e4 is an outpost for Black**, guarded by d5. Two things, every time: **their pawns can't touch it, and one of yours defends it.**":
      '**c5 et e6 sont des avant-postes pour les Blancs.** Aucun pion noir ne pourra jamais les attaquer, et un pion blanc protège déjà chacune : d4 protège c5, f5 protège e6. **e4 est un avant-poste pour les Noirs**, protégé par d5. Deux conditions, à chaque fois : **leurs pions ne peuvent pas l’atteindre, et l’un des tiens le défend.**',
    OUTPOST: 'AVANT-POSTE',
    'BLACK OUTPOST': 'AVANT-POSTE NOIR',
    "Don't land too early": 'Ne t’installe pas trop tôt',
    '**d5 is a great outpost for your knight.** Jump there now, though, and Black just trades it off: **Nxd5, exd5, and your knight is gone from it.** The guard has to go first.':
      '**d5 est un excellent avant-poste pour ton cavalier.** Mais si tu sautes dessus maintenant, les Noirs l’échangent tout simplement : **Nxd5, exd5, et ton cavalier n’y est plus.** Le protecteur doit partir d’abord.',
    GUARD: 'PROTECTEUR',
    'Remove the guard': 'Élimine le protecteur',
    '**Bxf6!** Trade off the piece that guards the outpost, **not the piece you want sitting there.**':
      '**Bxf6 !** Échange la pièce qui protège l’avant-poste, **pas celle que tu veux y installer.**',
    'Bxf6. Black takes back. **Now nothing can ever challenge d5.**':
      'Bxf6. Les Noirs reprennent. **Maintenant, plus rien ne pourra jamais contester d5.**',
    'Now land': 'Maintenant, installe-toi',
    '**Nd5!** Guarded by e4, untouchable by any black pawn, nothing left to trade it off. **Same square as before, and this time the knight stays.**':
      '**Nd5 !** Protégé par e4, intouchable pour tout pion noir, plus rien pour l’échanger. **La même case qu’avant, et cette fois, le cavalier reste.**',
    'OUTPOST!': 'AVANT-POSTE !',
    'Doubled pawns leave a hole': 'Les pions doublés laissent un trou',
    "**White's doubled f-pawns leave a hole on f4.** Neither can ever cover it, and White has no e- or g-pawn to do it either. **That square will never be contested by a pawn.**":
      '**Les pions f doublés des Blancs laissent un trou en f4.** Aucun des deux ne pourra jamais le couvrir, et les Blancs n’ont pas de pion e ni de pion g pour le faire. **Aucun pion ne disputera jamais cette case.**',
    DOUBLED: 'DOUBLÉES',
    HOLE: 'TROU',
    'Head for the hole': 'Cap sur le trou',
    '**Nh5.** The knight heads for the hole: **f6, h5, f4. Two jumps.**':
      '**Nh5.** Le cavalier file vers le trou : **f6, h5, f4. Deux sauts.**',
    'Land on it': 'Installe-toi dessus',
    "**Nf4!** The outpost, guarded by your e5 pawn, right in the middle of White's camp. **A doubled pawn isn't abstract. It's a square with your name on it.**":
      '**Nf4 !** L’avant-poste, protégé par ton pion e5, en plein milieu du camp blanc. **Un pion doublé, ce n’est pas abstrait. C’est une case à ton nom.**',
    'Two routes': 'Deux itinéraires',
    '**e5 is your outpost:** Black has no f-pawn, so no black pawn can ever attack it, and d4 guards it. The knight on f2 can get there **through d3 or through g4.** Check both first.':
      '**e5 est ton avant-poste :** les Noirs n’ont pas de pion f, donc aucun pion noir ne pourra jamais l’attaquer, et d4 le protège. Le cavalier f2 peut y aller **par d3 ou par g4.** Vérifie d’abord les deux.',
    'One road is closed': 'Une route est fermée',
    "**Black's bishop on a6 covers d3.** Play Nd3 and the bishop just takes it. **One road is closed.**":
      '**Le fou noir a6 contrôle d3.** Joue Nd3 et le fou le prend tout simplement. **Une route est fermée.**',
    COVERED: 'CONTRÔLÉE',
    'Take the other road': 'Prends l’autre route',
    "**Ng4!** This route doesn't cross the bishop's diagonal at all.":
      '**Ng4 !** Cet itinéraire ne croise pas du tout la diagonale du fou.',
    'Safe on the outpost': 'En sécurité sur l’avant-poste',
    '**Ne5!** Safe on the outpost. **Check both routes before you commit.** If they can only block one, the other is yours.':
      '**Ne5 !** En sécurité sur l’avant-poste. **Vérifie les deux itinéraires avant de t’engager.** S’ils ne peuvent en bloquer qu’un, l’autre est à toi.',
    'Find the outpost move': 'Trouve le coup d’avant-poste',
    "**White to move.** d5 is the outpost. **Don't jump there yet.** Deal with its guard first.":
      '**Les Blancs jouent.** d5 est l’avant-poste. **N’y saute pas encore.** Occupe-toi d’abord de son protecteur.',
    'Now you play it': 'À toi de jouer',
    'The same three ideas, plus one new position. **No explanations. Find the moves.** Hints are there if you need them.':
      'Les trois mêmes idées, plus une nouvelle position. **Pas d’explications. Trouve les coups.** Les indices sont là si tu en as besoin.',
    "Let's go": 'C’est parti',
    'Not yet. **Nxd5 exd5** and your knight is traded off the outpost. **Remove the guard first.**':
      'Pas encore. **Nxd5 exd5** et ton cavalier est échangé sur l’avant-poste. **Élimine d’abord le protecteur.**',
    '**The knight on f6 is the only piece that can ever take on d5.**':
      '**Le cavalier f6 est la seule pièce qui puisse jamais prendre en d5.**',
    'Not yet. **Trade off the piece guarding d5 first.**':
      'Pas encore. **Échange d’abord la pièce qui protège d5.**',
    '**Now land on the outpost.**':
      '**Maintenant, installe-toi sur l’avant-poste.**',
    'Not that. **The knight goes to d5.**': 'Pas ça. **Le cavalier va en d5.**',
    '**Nd5.** Trade the guard, then land. **The knight stays for good.**':
      '**Nd5.** Échange le protecteur, puis installe-toi. **Le cavalier reste pour de bon.**',
    "**Black to move.** White's doubled f-pawns left a hole. **Find your knight's path to it.**":
      '**Les Noirs jouent.** Les pions f doublés des Blancs ont laissé un trou. **Trouve le chemin de ton cavalier jusqu’à lui.**',
    '**f4: no white pawn can ever cover it.**':
      '**f4 : aucun pion blanc ne pourra jamais la couvrir.**',
    "Not the right direction. **Where's the square White's pawns can never cover?**":
      'Pas la bonne direction. **Quelle case les pions blancs ne pourront-ils jamais couvrir ?**',
    '**Land in the hole.**': '**Installe-toi dans le trou.**',
    'Not that. **The knight goes to f4.**': 'Pas ça. **Le cavalier va en f4.**',
    '**Nf4.** Parked in the hole, guarded by your e5 pawn.':
      '**Nf4.** Installé dans le trou, protégé par ton pion e5.',
    '**White to move.** e5 is the outpost. **There are two ways there, and one is closed.** Find the other.':
      '**Les Blancs jouent.** e5 est l’avant-poste. **Il y a deux chemins pour y aller, et l’un est fermé.** Trouve l’autre.',
    "That hangs the knight. **Black's bishop on a6 covers d3.** Use the other route.":
      'Ça met le cavalier en prise. **Le fou noir a6 contrôle d3.** Prends l’autre itinéraire.',
    "**The a6 bishop's diagonal runs through d3.**":
      '**La diagonale du fou a6 passe par d3.**',
    'Not this path. **The knight has two routes to e5, and one is blocked.**':
      'Pas ce chemin. **Le cavalier a deux itinéraires vers e5, et l’un est bloqué.**',
    '**Land on the outpost.**': '**Installe-toi sur l’avant-poste.**',
    'Not that. **The knight goes to e5.**': 'Pas ça. **Le cavalier va en e5.**',
    '**Ne5.** Safe on the outpost, through the road that stayed open.':
      '**Ne5.** En sécurité sur l’avant-poste, par la route restée ouverte.',
    'New position': 'Nouvelle position',
    '**White to move.** No hint about the square this time. **Find the best outpost for your knight, then the path there.**':
      '**Les Blancs jouent.** Cette fois, aucun indice sur la case. **Trouve le meilleur avant-poste pour ton cavalier, puis le chemin pour y aller.**',
    '**d5: no black pawn can ever attack it, and your e4 pawn guards it.**':
      '**d5 : aucun pion noir ne pourra jamais l’attaquer, et ton pion e4 la protège.**',
    "Not yet. **Find a square Black's pawns can never attack that one of yours guards.** Then the path.":
      'Pas encore. **Trouve une case que les pions noirs ne pourront jamais attaquer et que l’un des tiens protège.** Puis le chemin.',
    '**Nd5.** You found the square and the road. **Nothing can ever touch it there.**':
      '**Nd5.** Tu as trouvé la case et la route. **Là, rien ne pourra jamais l’atteindre.**',
  },
  'l3-d14-game-vs-lara': {
    'Game vs Lara': 'Partie contre Lara',
    'Game over vs. Lara ({rating})': 'Partie terminée contre Lara ({rating})',
    'Lara ({rating})': 'Lara ({rating})',
    'Rated 1300–1500': 'Elo 1300–1500',
    'Meet Lara': 'Voici Lara',
    "**A step up from Ben.** Lara attacks first and asks questions later. Today's rating: **{rating}**. Full game, no hints.":
      '**Une marche au-dessus de Ben.** Lara attaque d’abord et pose les questions ensuite. Elo du jour : **{rating}**. Partie complète, sans indices.',
    Ready: 'On joue !',
    Attacker: 'Attaquante',
    "Make your first move **whenever you're ready**.":
      'Joue ton premier coup **quand tu veux**.',
    'Second game at this level, done. **No puzzles, no hints, just you.**':
      'Deuxième partie à ce niveau, c’est fait. **Pas de problèmes, pas d’indices, juste toi.**',
    'This one bites back a little harder. Stay sharp.':
      'Celle-ci mord un peu plus fort. Reste vigilant.',
    "I don't hang pieces. Let's see if you do.":
      'Je ne laisse pas de pièces en prise. Voyons si toi, oui.',
    'Every loose square is a target.': 'Chaque case faible est une cible.',
    'Nice. I had that one prepared too.':
      'Joli. Celle-là aussi, je l’avais préparée.',
    'You think, I calculate. Fair fight.':
      'Tu réfléchis, je calcule. Combat équitable.',
    "I like this position. You shouldn't.":
      'J’aime cette position. Toi, tu ne devrais pas.',
    'Tempo matters more than material. Remember that.':
      'Le temps compte plus que le matériel. Retiens-le.',
    'Still standing. Good.': 'Toujours debout. Bien.',
    "That move has a hole in it. I'm looking.":
      'Ce coup a une faille. Je la cherche.',
    "You've improved since Ben. So have I.":
      'Tu as progressé depuis Ben. Moi aussi.',
  },
  'l3-d15-hook-mate': {
    'Hook Mate': 'Le mat du crochet',
    'Lesson complete.': 'Leçon terminée.',
    "Hook mate: **box the king with its own pawns, let the knight cover what's left, then bring the rook in.** Six real puzzles down. The pattern is yours.":
      'Le mat du crochet : **enferme le roi avec ses propres pions, laisse le cavalier couvrir le reste, puis fais entrer la tour.** Six vrais problèmes résolus. Le motif est à toi.',
    'Hook mate': 'Mat du crochet',
    "A king boxed in by its own pawns, **a knight covering the escape squares**, and a rook finishing it from a distance. **The knight's L-shaped reach is the hook** that closes the last way out.":
      'Un roi enfermé par ses propres pions, **un cavalier qui couvre les cases de fuite** et une tour qui conclut de loin. **La portée en L du cavalier, c’est le crochet** qui ferme la dernière sortie.',
    Start: 'Commencer',
    'The box': 'La boîte',
    "**Look at the king first.** g7 is its own pawn. **The knight on f6 reaches both g8 and h7 at once.** That's the hook: one knight, two escape squares.":
      '**Regarde d’abord le roi.** g7 est son propre pion. **Le cavalier f6 atteint g8 et h7 à la fois.** C’est ça, le crochet : un cavalier, deux cases de fuite.',
    KING: 'ROI',
    'OWN PAWN': 'SON PION',
    HOOK: 'CROCHET',
    'The rook finishes': 'La tour conclut',
    '**Ra8#.** The rook checks from across the board, and every square around the king is already covered. **The knight does the quiet work, the rook just shows up.**':
      '**Ra8#.** La tour fait échec depuis l’autre bout de l’échiquier, et toutes les cases autour du roi sont déjà couvertes. **Le cavalier fait le travail discret, la tour n’a qu’à se montrer.**',
    'The other corner': 'L’autre coin',
    '**a7 and b7 are its own pawns.** The knight on c6 reaches **b8, the only square left.** Boxed in, same as before.':
      '**a7 et b7 sont ses propres pions.** Le cavalier c6 atteint **b8, la seule case qui reste.** Enfermé, comme avant.',
    '**Rd8#.** Two boards, two corners, one mechanism: **pawns box the king, the knight covers the rest, the rook comes in from far away.**':
      '**Rd8#.** Deux échiquiers, deux coins, un seul mécanisme : **les pions enferment le roi, le cavalier couvre le reste, la tour arrive de loin.**',
    'Mate in 2': 'Mat en 2',
    "**Black to move. Mate in 2.** White's king is short on room. **Find the check that drives it to a worse square.**":
      '**Les Noirs jouent. Mat en 2.** Le roi blanc manque de place. **Trouve l’échec qui le pousse vers une case pire.**',
    'Now you find it': 'À toi de trouver',
    'Six real Hook mates. **Each one ends only when the mate lands.** Hints are there if you need them.':
      'Six vrais mats du crochet. **Chacun ne se termine que quand le mat tombe.** Les indices sont là si tu en as besoin.',
    "Let's go": 'C’est parti',
    '**The first rank is open.** Check along it.':
      '**La première rangée est ouverte.** Fais échec par là.',
    "Not forcing enough. **Check along the back rank, where the king can't block or take.**":
      'Pas assez forçant. **Fais échec par la dernière rangée, là où le roi ne peut ni s’interposer ni prendre.**',
    'Kg2. **The king stepped onto the g-file.**':
      'Kg2. **Le roi a mis le pied sur la colonne g.**',
    '**Use the g-file.**': '**Utilise la colonne g.**',
    'The king just stepped onto the g-file. **Use it.**':
      'Le roi vient de mettre le pied sur la colonne g. **Profites-en.**',
    '**Rd1+.** Check along the first rank. The king has to move.':
      '**Rd1+.** Échec par la première rangée. Le roi doit bouger.',
    '**Rg1#.** Your knight on f3 covers the squares next to the king, and **the rook finishes it.**':
      '**Rg1#.** Ton cavalier f3 couvre les cases à côté du roi, et **la tour conclut.**',
    '**Black to move. Mate in 2.** The king is boxed in by its own pawns. **Find the check that leaves it one square.**':
      '**Les Noirs jouent. Mat en 2.** Le roi est enfermé par ses propres pions. **Trouve l’échec qui ne lui laisse qu’une case.**',
    "**A knight check the king can't walk away from.**":
      '**Un échec de cavalier auquel le roi ne peut pas se soustraire.**',
    'ONLY SQUARE': 'SEULE CASE',
    "Not quite. **Look for a knight check the king can't just walk away from.**":
      'Pas tout à fait. **Cherche un échec de cavalier auquel le roi ne peut pas simplement échapper.**',
    'Kg4, his only move.': 'Kg4, son seul coup.',
    '**Take the pawn right next to the king.**':
      '**Prends le pion juste à côté du roi.**',
    'The king is cornered. **One of your pieces can capture right next to it.**':
      'Le roi est acculé. **L’une de tes pièces peut prendre juste à côté de lui.**',
    '**Nf5+.** Check, and **the king has exactly one square.**':
      '**Nf5+.** Échec, et **le roi a exactement une case.**',
    "**Rxg3#.** The rook takes the king's last cover, and **the knight on f5 seals the rest.**":
      '**Rxg3#.** La tour prend la dernière protection du roi, et **le cavalier f5 ferme le reste.**',
    "**White to move. Mate in 2.** Black's king is still in the center. **Find the knight check that drives it where your rook already aims.**":
      '**Les Blancs jouent. Mat en 2.** Le roi noir est encore au centre. **Trouve l’échec de cavalier qui le pousse là où ta tour vise déjà.**',
    '**Your rook already looks down the f-file.**':
      '**Ta tour regarde déjà le long de la colonne f.**',
    'Not this one. **Look for a knight check.** Then look at the f-file.':
      'Pas celui-ci. **Cherche un échec de cavalier.** Puis regarde la colonne f.',
    'Kf8.': 'Kf8.',
    '**Look at what your rook on f1 already sees.**':
      '**Regarde ce que voit déjà ta tour f1.**',
    '**Nd6+.** Check, and **the f-file is about to matter.**':
      '**Nd6+.** Échec, et **la colonne f va compter.**',
    '**Rxf7#.** The knight on d6 and the pawn on e5 cover everything else. **The rook just had to arrive.** Ke7 instead ends the same way.':
      '**Rxf7#.** Le cavalier d6 et le pion e5 couvrent tout le reste. **La tour n’avait qu’à arriver.** Si Ke7, ça se termine de la même façon.',
    'Mate in 3': 'Mat en 3',
    '**Black to move. Mate in 3**, the longest one here. **Start with a knight check and keep the pressure on.**':
      '**Les Noirs jouent. Mat en 3**, le plus long ici. **Commence par un échec de cavalier et garde la pression.**',
    '**A knight check that also opens the first rank for your rook.**':
      '**Un échec de cavalier qui ouvre aussi la première rangée pour ta tour.**',
    'Not forcing. **Find a knight check that also opens a line for your rook.**':
      'Pas forçant. **Trouve un échec de cavalier qui ouvre aussi une ligne pour ta tour.**',
    'Kh1.': 'Kh1.',
    '**Move the same knight again, with check.**':
      '**Rejoue le même cavalier, avec échec.**',
    'Keep going. **Move the same knight again.**':
      'Continue. **Rejoue le même cavalier.**',
    'Kh2, forced.': 'Kh2, forcé.',
    '**Bring the rook to the file the king just landed on.**':
      '**Amène la tour sur la colonne où le roi vient d’atterrir.**',
    'One more. **Bring the rook down to the king.**':
      'Encore un. **Descends la tour jusqu’au roi.**',
    '**Nf1+.** Check, and **the rook on a1 now sees down the first rank.**':
      '**Nf1+.** Échec, et **la tour a1 voit maintenant toute la première rangée.**',
    '**Ng3+.** The knight keeps checking and **covers the escape squares.**':
      '**Ng3+.** Le cavalier continue de faire échec et **couvre les cases de fuite.**',
    '**Rh1#.** One knight doing all the forcing, the rook finishing from across the board. **Same hook, one extra step.**':
      '**Rh1#.** Un cavalier qui force tout, la tour qui conclut depuis l’autre bout. **Le même crochet, avec une étape de plus.**',
    '**White to move. Mate in 3.** Your knight on f6 is already in place. **Clear the back rank for your rook.**':
      '**Les Blancs jouent. Mat en 3.** Ton cavalier f6 est déjà en place. **Dégage la dernière rangée pour ta tour.**',
    '**The back rank is the road.** Start with a capture that gives check.':
      '**La dernière rangée est la route.** Commence par une prise avec échec.',
    'Not forcing. **Start with a rook capture that gives check.**':
      'Pas forçant. **Commence par une prise de tour avec échec.**',
    'Bf8, the only block.': 'Bf8, la seule interposition.',
    '**Take the blocker, with check again.**':
      '**Prends la pièce qui s’interpose, encore avec échec.**',
    '**Take the bishop on f8.**': '**Prends le fou f8.**',
    'Kg7, forced.': 'Kg7, forcé.',
    '**The knight guards g8.** Put the rook there.':
      '**Le cavalier protège g8.** Place la tour là.',
    'One more. **The knight on f6 protects the mating square.**':
      'Encore un. **Le cavalier f6 protège la case du mat.**',
    '**Rxd8+!** Check along the back rank.':
      '**Rxd8+ !** Échec par la dernière rangée.',
    '**Rxf8+.** The blocker is gone. **The king has to step out.**':
      '**Rxf8+.** La pièce qui s’interposait a disparu. **Le roi doit sortir.**',
    "**Rg8#.** The knight guards the rook and h7, the g5 pawn covers f6 and h6, and f7 and g6 are the king's own pawns. **The hook, closed.**":
      '**Rg8#.** Le cavalier protège la tour et h7, le pion g5 couvre f6 et h6, et f7 et g6 sont des pions du roi lui-même. **Le crochet, refermé.**',
    "**White to move. Mate in 3.** Black's king is out on f5, **and your knight on g4 already guards squares around it.**":
      '**Les Blancs jouent. Mat en 3.** Le roi noir est sorti en f5, **et ton cavalier g4 protège déjà des cases autour de lui.**',
    '**Check the king along its own rank.**':
      '**Fais échec au roi sur sa propre rangée.**',
    'Not forcing. **Check the king along the 5th rank.**':
      'Pas forçant. **Fais échec au roi par la 5e rangée.**',
    'Rc5. **Black blocks with the rook.**':
      'Rc5. **Les Noirs s’interposent avec la tour.**',
    '**Take the blocker, with check.**':
      '**Prends la pièce qui s’interpose, avec échec.**',
    '**Take the rook on c5.**': '**Prends la tour c5.**',
    'e5, the only block left.': 'e5, la seule interposition qui reste.',
    '**Take on e5. The knight guards it.**':
      '**Prends en e5. Le cavalier la protège.**',
    'One more. **Take the pawn that just blocked.**':
      'Encore un. **Prends le pion qui vient de s’interposer.**',
    '**Rb5+!** Check along the 5th rank.': '**Rb5+ !** Échec par la 5e rangée.',
    '**Rxc5+.** One blocker gone. **Black has one left.**':
      '**Rxc5+.** Une pièce d’interposition en moins. **Il en reste une aux Noirs.**',
    '**Rxe5#.** The knight on g4 guards the rook and f6, your h-pawn takes g5 and your king takes f4. **Hook mate, in the middle of the board.**':
      '**Rxe5#.** Le cavalier g4 protège la tour et f6, ton pion h couvre g5 et ton roi couvre f4. **Mat du crochet, en plein milieu de l’échiquier.**',
  },
  'l3-d16-zugzwang': {
    Zugzwang: 'Zugzwang',
    'Lesson complete.': 'Leçon terminée.',
    "Zugzwang: every move they have makes things worse, and chess never lets them pass. **Spot it, then don't rush.** Put every piece on its best square first.":
      'Zugzwang : chaque coup qu’ils ont aggrave les choses, et les échecs ne les laissent jamais passer leur tour. **Repère-le, puis ne te presse pas.** Place d’abord chaque pièce sur sa meilleure case.',
    'Every move hurts': 'Chaque coup fait mal',
    "In chess you always have to move. **You can never pass.** Zugzwang is when every move you have makes things worse. Spot it, and **don't rush:** get every piece to its best square first, because the opponent is stuck either way.":
      'Aux échecs, tu dois toujours jouer. **Tu ne peux jamais passer ton tour.** Le zugzwang, c’est quand chaque coup que tu as aggrave les choses. Repère-le et **ne te presse pas :** amène d’abord chaque pièce sur sa meilleure case, parce que l’adversaire est coincé de toute façon.',
    Start: 'Commencer',
    'You have to move': 'Tu dois jouer',
    "**You're White, and it's your move. That's the problem.** The king can't take the pawn: Black's king guards it. **Your only legal move is a bad one.** You're in zugzwang: you have to move, and every move hurts.":
      '**Tu as les Blancs, et c’est à toi de jouer. C’est bien là le problème.** Le roi ne peut pas prendre le pion : le roi noir le protège. **Ton seul coup légal est mauvais.** Tu es en zugzwang : tu dois jouer, et chaque coup fait mal.',
    ZUGZWANG: 'ZUGZWANG',
    GUARDED: 'PROTÉGÉE',
    'The only move': 'Le seul coup',
    "**Play it.** Follow the arrow. **It's the only legal move you have.**":
      '**Joue-le.** Suis la flèche. **C’est le seul coup légal que tu as.**',
    'ONLY MOVE': 'SEUL COUP',
    'Follow the arrow: **Kd2.**': 'Suis la flèche : **Kd2.**',
    '**Kd2** is the only legal move.': '**Kd2** est le seul coup légal.',
    "Kf2. **Now e1 is covered, and nothing can stop the pawn.** It's queening.":
      'Kf2. **Maintenant, e1 est couverte, et rien ne peut arrêter le pion.** Il va à dame.',
    QUEENS: 'VA À DAME',
    SUPPORT: 'SOUTIEN',
    "**Kf2.** Now e1 is covered and nothing can stop the pawn. **It's queening, and Black wins**, only because you had to move. If you could pass, it's a draw. **That's zugzwang.**":
      '**Kf2.** Maintenant, e1 est couverte et rien ne peut arrêter le pion. **Il va à dame, et les Noirs gagnent**, uniquement parce que tu devais jouer. Si tu pouvais passer, ce serait nulle. **C’est ça, le zugzwang.**',
    'Your task': 'Ta mission',
    "**Your job: drive Black's king into the corner.** The moment it's there, you can put Black in zugzwang and win the game. **Look for a brilliant sacrifice.** Stuck? Tap **Hint**.":
      '**Ta mission : pousser le roi noir dans le coin.** Dès qu’il y est, tu peux mettre les Noirs en zugzwang et gagner la partie. **Cherche un sacrifice brillant.** Tu bloques ? Appuie sur **Indice**.',
    'BOXED IN': 'ENFERMÉ',
    CORNER: 'COIN',
    STUCK: 'COINCÉ',
    "Kc1 boxes the king in too. **Black's g-pawn queens on g1 later, and on the first rank that's check.** On c2 your king is safe from it. **Play Kc2.**":
      'Kc1 enferme aussi le roi. **Le pion g noir va à dame en g1 plus tard, et sur la première rangée, c’est échec.** En c2, ton roi est à l’abri de ça. **Joue Kc2.**',
    '**Give up the rook.** Drag the king into the corner.':
      '**Sacrifie la tour.** Attire le roi dans le coin.',
    'Not that. **A rook sacrifice drags the king into the corner.**':
      'Pas ça. **Un sacrifice de tour attire le roi dans le coin.**',
    "Kxa1. **Black's king lands on a1**, the worst square on the board for it.":
      'Kxa1. **Le roi noir atterrit en a1**, la pire case de l’échiquier pour lui.',
    '**Kc2.** Take away b1 and b2, and keep your king off the first rank.':
      '**Kc2.** Prends-lui b1 et b2, et garde ton roi hors de la première rangée.',
    'Not that. **Kc2** takes away b1 and b2, and keeps your king off the first rank.':
      'Pas ça. **Kc2** lui prend b1 et b2, et garde ton roi hors de la première rangée.',
    "h5. **The only legal move Black has, and it helps you.** That's zugzwang.":
      'h5. **Le seul coup légal des Noirs, et il t’aide.** C’est ça, le zugzwang.',
    '**Take on h5.** Your pawn runs from there.':
      '**Prends en h5.** Ton pion file à partir de là.',
    '**Take the pawn on h5.**': '**Prends le pion h5.**',
    'g4. Black has nothing else.': 'g4. Les Noirs n’ont rien d’autre.',
    '**Push the h-pawn.**': '**Pousse le pion h.**',
    '**Keep pushing the h-pawn.**': '**Continue de pousser le pion h.**',
    'g3.': 'g3.',
    '**One more step.**': '**Encore un pas.**',
    '**Push it to h7.**': '**Pousse-le jusqu’en h7.**',
    'g2. Too slow.': 'g2. Trop lent.',
    "**Promote to a queen. It's mate.**": '**Promeus en dame. C’est mat.**',
    '**h8=Q#.**': '**h8=Q#.**',
    '**Ra1!!** A rook sacrifice, and **the only move that wins.**':
      '**Ra1 !!** Un sacrifice de tour, et **le seul coup qui gagne.**',
    "**Kc2! This is zugzwang.** Black's king can't move, and Black still has to play something. **Every move it has works against it.** Kc2, not Kc1: when Black's g-pawn queens on g1, a king on the first rank is in check. **On c2 it's safe.**":
      '**Kc2 ! C’est le zugzwang.** Le roi noir ne peut pas bouger, et les Noirs doivent quand même jouer quelque chose. **Chaque coup qu’ils ont joue contre eux.** Kc2, pas Kc1 : quand le pion g noir va à dame en g1, un roi sur la première rangée est en échec. **En c2, il est à l’abri.**',
    '**h8=Q#.** After Kc2, Black never got one useful move. **No flashy attack. The other side just ran out of moves.**':
      '**h8=Q#.** Après Kc2, les Noirs n’ont jamais eu un seul coup utile. **Aucune attaque spectaculaire. L’autre camp a simplement manqué de coups.**',
    'Quick check': 'Petite vérification',
    'In your own words: **what is zugzwang?**':
      'Avec tes propres mots : **qu’est-ce que le zugzwang ?**',
    'Every legal move makes your position worse, and you still have to move':
      'Chaque coup légal aggrave ta position, et tu dois quand même jouer',
    'You have no legal moves at all, and it is a draw':
      'Tu n’as aucun coup légal, et c’est nulle',
    "A forced checkmate that can't be avoided":
      'Un échec et mat forcé qu’on ne peut pas éviter',
    "Right. **Zugzwang isn't about having no moves.** It's about every move you do have being bad, and chess never lets you pass.":
      'Exact. **Le zugzwang, ce n’est pas ne plus avoir de coups.** C’est quand tous les coups que tu as sont mauvais, et que les échecs ne te laissent jamais passer ton tour.',
    'Not quite. **No legal moves at all is stalemate.** Zugzwang is when you must move and every option makes things worse.':
      'Pas tout à fait. **N’avoir aucun coup légal, c’est le pat.** Le zugzwang, c’est quand tu dois jouer et que chaque option aggrave les choses.',
    "Your opponent is already in zugzwang, and you haven't struck yet. **What's the smart move first?**":
      'Ton adversaire est déjà en zugzwang, et tu n’as pas encore frappé. **Quel est le coup malin d’abord ?**',
    'Take your time and put every piece on its best square':
      'Prendre ton temps et placer chaque pièce sur sa meilleure case',
    'Attack right away with the most forcing move':
      'Attaquer tout de suite avec le coup le plus forçant',
    'Trade pieces as fast as possible':
      'Échanger les pièces le plus vite possible',
    "Right. **There's no rush.** They're stuck whatever they play, so use the free moves to make your position as strong as it gets.":
      'Exact. **Rien ne presse.** Ils sont coincés quoi qu’ils jouent, alors utilise les coups gratuits pour rendre ta position la plus forte possible.',
    "Not the idea. **When they're in zugzwang, time is on your side.** Spend a few moves making your pieces as strong as possible first.":
      'Ce n’est pas l’idée. **Quand ils sont en zugzwang, le temps joue pour toi.** Prends d’abord quelques coups pour rendre tes pièces les plus fortes possible.',
    'Total zugzwang': 'Zugzwang total',
    "**White to move.** Black's king is stuck between its own pieces. **Find the rook move that leaves Black no useful move anywhere.**":
      '**Les Blancs jouent.** Le roi noir est coincé entre ses propres pièces. **Trouve le coup de tour qui ne laisse aux Noirs aucun coup utile, nulle part.**',
    'Now you find it': 'À toi de trouver',
    'Two positions. **Spot the zugzwang, then finish it.** Each one ends only when the mate lands.':
      'Deux positions. **Repère le zugzwang, puis conclus.** Chacune ne se termine que quand le mat tombe.',
    "Let's go": 'C’est parti',
    "**The king can't move at all.** Take away every other piece's safe option too.":
      '**Le roi ne peut pas bouger du tout.** Enlève aussi à chaque autre pièce son option sûre.',
    "CAN'T MOVE": 'IMMOBILE',
    "Not forcing enough. **Find a rook move that takes away the bishop's and the pawn's safe options too.**":
      'Pas assez forçant. **Trouve un coup de tour qui enlève aussi au fou et au pion leurs options sûres.**',
    '**Every move Black has loses.** Find the mate.':
      '**Chaque coup noir perd.** Trouve le mat.',
    '**Mate in one.** Look at what Black just gave up.':
      '**Mat en un.** Regarde ce que les Noirs viennent d’abandonner.',
    'Not mate. **Look at what Black just gave up.**':
      'Pas mat. **Regarde ce que les Noirs viennent d’abandonner.**',
    '**Ra6! Zugzwang.** Any bishop move allows Rxa7#, and bxa6 allows b7#.':
      '**Ra6 ! Zugzwang.** N’importe quel coup de fou permet Rxa7#, et bxa6 permet b7#.',
    "**Mate.** It didn't matter what Black played. **Every move lost the same way.**":
      '**Mat.** Peu importait ce que jouaient les Noirs. **Chaque coup perdait de la même façon.**',
    'Squeeze to mate': 'Serre jusqu’au mat',
    "**White to move.** This one's tricky. **Try it yourself first.** Stuck? Hit **Hint** any time.":
      '**Les Blancs jouent.** Celui-ci est piégeux. **Essaie d’abord toi-même.** Tu bloques ? Appuie sur **Indice** quand tu veux.',
    '**The pawn on g7 is one square from queening.** What if you promote it, even as a sacrifice?':
      '**Le pion g7 est à une case de la promotion.** Et si tu le promouvais, même en sacrifice ?',
    PROMOTE: 'PROMEUS',
    'Not yet. **The g7 pawn can promote right now, with check.**':
      'Pas encore. **Le pion g7 peut être promu tout de suite, avec échec.**',
    'Kxg8, forced.': 'Kxg8, forcé.',
    '**Walk your king toward the corner.**': '**Avance ton roi vers le coin.**',
    "Keep squeezing. **Bring your king in. There's nowhere to hide.**":
      'Continue de serrer. **Fais venir ton roi. Il n’y a nulle part où se cacher.**',
    'Kh8, the only square left.': 'Kh8, la seule case qui reste.',
    '**One more step. Close the net.**': '**Encore un pas. Referme le filet.**',
    'One more step. **Close the net completely.**':
      'Encore un pas. **Referme complètement le filet.**',
    "**Zugzwang.** The king can't move, only the e-pawn can.":
      '**Zugzwang.** Le roi ne peut pas bouger, seul le pion e le peut.',
    '**The bishop covers the last square.**':
      '**Le fou couvre la dernière case.**',
    'Finish it. **Bring the bishop to the square that covers every escape.**':
      'Conclus. **Amène le fou sur la case qui couvre toutes les fuites.**',
    '**g8=Q+!** A queen sacrifice. **Black has to take.**':
      '**g8=Q+ !** Un sacrifice de dame. **Les Noirs doivent prendre.**',
    '**Ke6.** The king is pushed toward the corner.':
      '**Ke6.** Le roi est repoussé vers le coin.',
    "**Kf7! Pure zugzwang.** Black's king is boxed into the corner.":
      '**Kf7 ! Zugzwang pur.** Le roi noir est enfermé dans le coin.',
    "**Bg7#.** You gave up a queen to drag the king into the corner. **Zugzwang doesn't care about material**, only whether the other side has a move that doesn't hurt.":
      '**Bg7#.** Tu as donné une dame pour attirer le roi dans le coin. **Le zugzwang se moque du matériel**, il ne regarde que si l’autre camp a un coup qui ne fait pas mal.',
  },
  'l3-d17-pawn-structures': {
    'Pawn Structures: Basics': 'Structures de pions : les bases',
    'Lesson complete.': 'Leçon terminée.',
    'Center, chain, isolated, doubled, double-isolated, tripled, passed, protected passed, decoy, hanging, backward. **You can name them on sight now.** Next comes what to do with each one.':
      'Centre, chaîne, isolé, doublés, doublés isolés, triplés, passé, passé protégé, leurre, pendants, arriéré. **Tu sais maintenant les nommer au premier coup d’œil.** Ensuite, ce qu’il faut faire avec chacun.',
    'Pawn Structure Types': 'Types de structures de pions',
    'The shape your pawns make **decides what your pieces can do** for the rest of the game. Today: 11 structures, one at a time, then a short quiz.':
      'La forme de tes pions **décide de ce que tes pièces peuvent faire** pour le reste de la partie. Aujourd’hui : 11 structures, une à la fois, puis un petit quiz.',
    Start: 'Commencer',
    'Pawn center': 'Le centre de pions',
    '**Two pawns side by side in the middle**, here d4 and e4. Together they **control c5, d5, e5 and f5.** That is the strongest center you can build. Fewer good squares for the opponent, more for you.':
      '**Deux pions côte à côte au centre**, ici d4 et e4. Ensemble, ils **contrôlent c5, d5, e5 et f5.** C’est le centre le plus fort que tu puisses construire. Moins de bonnes cases pour l’adversaire, plus pour toi.',
    CENTER: 'CENTRE',
    'Pawn chain': 'Chaîne de pions',
    '**Pawns on a diagonal, each one protecting the pawn in front.** f2 guards e3, e3 guards d4, d4 guards c5. Very hard to break through the middle. **The weak link is the base, f2:** nobody protects it. Attacking a chain? **Aim at the base.**':
      '**Des pions en diagonale, chacun protégeant celui de devant.** f2 protège e3, e3 protège d4, d4 protège c5. Très difficile à percer par le milieu. **Le maillon faible, c’est la base, f2 :** personne ne la protège. Tu attaques une chaîne ? **Vise la base.**',
    BASE: 'BASE',
    'Isolated pawn': 'Pion isolé',
    "**No friendly pawn on either neighboring file.** Nothing on c, nothing on e, so **no pawn can ever protect d4.** Only pieces can, and pieces hate babysitting. Not fatal. **A long-term weakness you'll be watching all game.**":
      '**Aucun pion ami sur les colonnes voisines.** Rien en c, rien en e, donc **aucun pion ne pourra jamais protéger d4.** Seules les pièces le peuvent, et les pièces détestent jouer les nounous. Ce n’est pas fatal. **C’est une faiblesse à long terme que tu surveilleras toute la partie.**',
    Understood: 'Compris',
    ISOLATED: 'ISOLÉ',
    'Doubled pawns': 'Pions doublés',
    "**Two pawns of the same color on one file**, here c4 and c3. Could go either way. They can cover extra squares. **They're also slow, can't protect each other, and make easy targets.** Don't create them for no reason. Don't panic when you get them.":
      '**Deux pions de la même couleur sur une colonne**, ici c4 et c3. Ça peut tourner dans un sens ou dans l’autre. Ils peuvent couvrir des cases en plus. **Ils sont aussi lents, ne peuvent pas se protéger l’un l’autre et font des cibles faciles.** Ne les crée pas sans raison. Ne panique pas quand tu en as.',
    Onward: 'On continue',
    DOUBLED: 'DOUBLÉES',
    'Double-isolated pawns': 'Pions doublés isolés',
    '**Doubled and isolated at once.** d4 and d3, with nothing on c or e to help. Slow, easy to hit, and **they can never form a chain.** As pawn weaknesses go, this is close to the worst.':
      '**Doublés et isolés à la fois.** d4 et d3, sans rien en c ni en e pour aider. Lents, faciles à attaquer, et **ils ne peuvent jamais former de chaîne.** Parmi les faiblesses de pions, c’est presque la pire.',
    'Tripled pawns': 'Pions triplés',
    '**Three pawns on one file.** Same problem as doubled pawns, only bigger. **Three pawns that could cover three files, stuck fighting over one.** You will rarely see it. When you do, **that file is a target for the rest of the game.**':
      '**Trois pions sur une colonne.** Le même problème que les pions doublés, en plus grave. **Trois pions qui pourraient couvrir trois colonnes, coincés à se disputer une seule.** Tu le verras rarement. Quand ça arrive, **cette colonne est une cible pour le reste de la partie.**',
    Noted: 'Noté',
    TRIPLED: 'TRIPLÉS',
    'Passed pawn': 'Pion passé',
    "**No enemy pawn ahead of it, on its own file or the files next to it.** Only the king or pieces can stop it. **Black's a6 and White's g3 are both passed.** c3 and d3 are not: d6 blocks d3 and covers c5. **The closer a passed pawn gets to queening, the more it's worth.**":
      '**Aucun pion adverse devant lui, ni sur sa colonne ni sur les colonnes voisines.** Seuls le roi ou les pièces peuvent l’arrêter. **Le a6 noir et le g3 blanc sont tous deux passés.** c3 et d3 ne le sont pas : d6 bloque d3 et contrôle c5. **Plus un pion passé approche de la promotion, plus il vaut cher.**',
    PASSED: 'PASSÉ',
    'Protected passed pawn': 'Pion passé protégé',
    '**The strongest pawn there is.** d5 is passed: nothing stops it on the way to d1. **And c6 protects it.** A free road plus a bodyguard. **It does its job just standing there.** Push it when the moment is right, not before.':
      '**Le pion le plus fort qui soit.** d5 est passé : rien ne l’arrête sur la route de d1. **Et c6 le protège.** Une route libre plus un garde du corps. **Il fait son travail rien qu’en restant là.** Pousse-le au bon moment, pas avant.',
    Clear: 'Clair',
    PROTECTED: 'PROTÉGÉ',
    'Decoy pawn': 'Pion leurre',
    "**A passed pawn far away from the other pawns**, like a3 here. The opponent can't ignore it, or it queens. **So their king has to go chase it**, far from where the real fight is. Often the pawn falls anyway. **The win is what their king left behind.**":
      '**Un pion passé loin des autres pions**, comme a3 ici. L’adversaire ne peut pas l’ignorer, sinon il va à dame. **Alors son roi doit aller le chasser**, loin de là où se joue la vraie bataille. Souvent, le pion tombe quand même. **Le gain, c’est ce que son roi a laissé derrière lui.**',
    DECOY: 'LEURRE',
    'Hanging pawns': 'Pions pendants',
    '**Two pawns side by side, no friendly pawns on the files next to them.** c4 and d4, nothing on b or e. **They can be a strength or a weakness.** They grab central space and can push together. They can also become two fixed targets. **For now, just recognize them.** When they are good and when they are bad comes in a later lesson.':
      '**Deux pions côte à côte, sans pions amis sur les colonnes voisines.** c4 et d4, rien en b ni en e. **Ils peuvent être une force ou une faiblesse.** Ils prennent de l’espace au centre et peuvent avancer ensemble. Ils peuvent aussi devenir deux cibles fixes. **Pour l’instant, apprends juste à les reconnaître.** Quand ils sont bons et quand ils sont mauvais, ce sera pour une prochaine leçon.',
    HANGING: 'PENDANTS',
    'Backward pawn': 'Pion arriéré',
    "**A pawn left behind by its neighbor.** d4 is behind c5, and no pawn can protect it anymore. **The square in front, d5, is covered by Black's c6 pawn**, so pushing just loses it. **A fixed target that can't move forward.**":
      '**Un pion laissé en arrière par son voisin.** d4 est derrière c5, et plus aucun pion ne peut le protéger. **La case devant lui, d5, est contrôlée par le pion noir c6**, donc avancer le perd tout simplement. **Une cible fixe qui ne peut pas avancer.**',
    "Let's go": 'C’est parti',
    BACKWARD: 'ARRIÉRÉ',
    'NO GO': 'INTERDIT',
    'Name it': 'Nomme-la',
    '**Name this structure.** Pick the most precise name.':
      '**Nomme cette structure.** Choisis le nom le plus précis.',
    '**Pawn center.** Two pawns side by side in the middle, controlling four central squares.':
      '**Centre de pions.** Deux pions côte à côte au centre, qui contrôlent quatre cases centrales.',
    "That's a **pawn center.** Giveaway: **two pawns side by side** on d4 and e4, not on a diagonal.":
      'C’est un **centre de pions.** L’indice : **deux pions côte à côte** en d4 et e4, pas en diagonale.',
    '**Pawn chain.** A diagonal of pawns, each protecting the one in front. The base is the weak link.':
      '**Chaîne de pions.** Une diagonale de pions, chacun protégeant celui de devant. La base est le maillon faible.',
    "That's a **pawn chain.** Giveaway: **one diagonal line**, each pawn protecting the next.":
      'C’est une **chaîne de pions.** L’indice : **une seule ligne en diagonale**, chaque pion protégeant le suivant.',
    '**Isolated pawn.** No friendly pawn on either neighboring file, so only pieces can defend it.':
      '**Pion isolé.** Aucun pion ami sur les colonnes voisines, donc seules les pièces peuvent le défendre.',
    "That's an **isolated pawn.** Giveaway: **the c-file and e-file are empty**, so no pawn can ever protect d4.":
      'C’est un **pion isolé.** L’indice : **les colonnes c et e sont vides**, donc aucun pion ne pourra jamais protéger d4.',
    '**Doubled pawns.** Two pawns of the same color on one file.':
      '**Pions doublés.** Deux pions de la même couleur sur une colonne.',
    "That's **doubled pawns.** Giveaway: **two pawns on the c-file**, and b2 next to them, so they're not isolated.":
      'Ce sont des **pions doublés.** L’indice : **deux pions sur la colonne c**, et b2 à côté, donc ils ne sont pas isolés.',
    '**Double-isolated pawns.** Doubled, with no friendly pawns on the files next to them.':
      '**Pions doublés isolés.** Doublés, sans pions amis sur les colonnes voisines.',
    "That's **double-isolated pawns.** Giveaway: **two pawns on the d-file and nothing on c or e.** Doubled and isolated at once.":
      'Ce sont des **pions doublés isolés.** L’indice : **deux pions sur la colonne d et rien en c ni en e.** Doublés et isolés à la fois.',
    '**Tripled pawns.** Three pawns of the same color on one file.':
      '**Pions triplés.** Trois pions de la même couleur sur une colonne.',
    "That's **tripled pawns.** Giveaway: **count them. Three pawns on the d-file**, not two.":
      'Ce sont des **pions triplés.** L’indice : **compte-les. Trois pions sur la colonne d**, pas deux.',
    '**Passed pawns.** a6 and g3 have no enemy pawn ahead of them on their own file or the files next to it.':
      '**Pions passés.** a6 et g3 n’ont aucun pion adverse devant eux, ni sur leur colonne ni sur les colonnes voisines.',
    "That's **passed pawns.** Giveaway: **a6 and g3 have a free road**, and no pawn protects either of them.":
      'Ce sont des **pions passés.** L’indice : **a6 et g3 ont la voie libre**, et aucun pion ne protège l’un ou l’autre.',
    '**Protected passed pawn.** d5 has a free road to d1, and c6 guards it.':
      '**Pion passé protégé.** d5 a la voie libre jusqu’en d1, et c6 le protège.',
    "That's a **protected passed pawn.** Giveaway: d5 is passed **and c6 protects it.** That makes it more than just passed.":
      'C’est un **pion passé protégé.** L’indice : d5 est passé **et c6 le protège.** Ça en fait plus qu’un simple pion passé.',
    '**Decoy pawn.** A passed pawn far from the rest, there to drag the enemy king away.':
      '**Pion leurre.** Un pion passé loin des autres, là pour attirer le roi adverse au loin.',
    "That's a **decoy pawn.** Giveaway: **a3 is alone on the other wing**, far from every other pawn, with nothing protecting it.":
      'C’est un **pion leurre.** L’indice : **a3 est seul sur l’autre aile**, loin de tous les autres pions, sans rien pour le protéger.',
    '**Hanging pawns.** Two pawns side by side with no friendly pawns on the files next to them.':
      '**Pions pendants.** Deux pions côte à côte, sans pions amis sur les colonnes voisines.',
    "That's **hanging pawns.** Giveaway: **c4 and d4 side by side, nothing on b or e** to support them.":
      'Ce sont des **pions pendants.** L’indice : **c4 et d4 côte à côte, rien en b ni en e** pour les soutenir.',
    '**Backward pawn.** Left behind by its neighbor, with the square in front covered by an enemy pawn.':
      '**Pion arriéré.** Laissé en arrière par son voisin, avec la case devant lui contrôlée par un pion adverse.',
    "That's a **backward pawn**, not isolated. Giveaway: **c5 is right next to it**, already past it, and Black's c6 covers d5.":
      'C’est un **pion arriéré**, pas isolé. L’indice : **c5 est juste à côté de lui**, déjà plus avancé, et le c6 noir contrôle d5.',
  },
  'l3-d18-opening-principles': {
    'Opening Principles': 'Les principes de l’ouverture',
    'Lesson complete.': 'Leçon terminée.',
    "Develop with purpose, fight for the center, get your king safe, **and don't move the same piece twice without a reason, especially the queen.** Break those rules and nobody needs a trick to punish you. **The position does it.**":
      'Développe avec un but, bats-toi pour le centre, mets ton roi à l’abri, **et ne joue pas deux fois la même pièce sans raison, surtout la dame.** Enfreins ces règles et personne n’a besoin d’un piège pour te punir. **La position s’en charge.**',
    'The four rules': 'Les quatre règles',
    'No new opening today. **Two games: one side follows the rules, the other breaks them.** Every move gets a verdict.':
      'Pas de nouvelle ouverture aujourd’hui. **Deux parties : un camp suit les règles, l’autre les enfreint.** Chaque coup reçoit un verdict.',
    'Control the center': 'Contrôler le centre',
    'Develop your pieces fast': 'Développe vite tes pièces',
    'Get your king safe': 'Mets ton roi à l’abri',
    "Don't waste moves": 'Ne gaspille pas de coups',
    Start: 'Commencer',
    '1.e4': '1.e4',
    '**Good.** Grabs a central square on move one and **opens lines for the bishop and the queen.** The most principled first move there is.':
      '**Bon.** Prend une case centrale dès le premier coup et **ouvre des lignes pour le fou et la dame.** Le premier coup le plus fidèle aux principes qui soit.',
    GOOD: 'BON',
    '1...e5': '1...e5',
    '**Good.** Black claims the center right back. **Equal and balanced.**':
      '**Bon.** Les Noirs revendiquent aussitôt le centre. **Égal et équilibré.**',
    '2.Nf3': '2.Nf3',
    '**Good.** A piece comes out **with a threat:** e5 is attacked. Develop with purpose.':
      '**Bon.** Une pièce sort **avec une menace :** e5 est attaqué. Développe avec un but.',
    '2...d6': '2...d6',
    '**Mistake.** It defends e5 **with a pawn instead of a piece.** Nc6 or Nf6 do the same job and develop. **Still zero black pieces out.**':
      '**Erreur.** Défend e5 **avec un pion au lieu d’une pièce.** Nc6 ou Nf6 font le même travail et développent. **Toujours aucune pièce noire sortie.**',
    MISTAKE: 'ERREUR',
    '3.Bc4': '3.Bc4',
    '**Good.** Second piece out, on its best diagonal, **aimed at f7.** Right now only the king defends that square.':
      '**Bon.** Deuxième pièce sortie, sur sa meilleure diagonale, **en visant f7.** Pour l’instant, seul le roi défend cette case.',
    WEAK: 'FAIBLE',
    '3...Be7': '3...Be7',
    "**Passive.** A piece is out, finally. **On a square that attacks nothing.** Black is already a tempo behind, and this doesn't close the gap.":
      '**Passif.** Une pièce sort enfin. **Sur une case qui n’attaque rien.** Les Noirs ont déjà un temps de retard, et ça ne comble pas l’écart.',
    PASSIVE: 'PASSIF',
    '4.O-O': '4.O-O',
    '**Good.** King safe, **castled before the center opens.**':
      '**Bon.** Roi à l’abri, **roqué avant l’ouverture du centre.**',
    '4...h6': '4...h6',
    '**Mistake.** It stops Ng5. **The e7 bishop already covers g5.** Both knights still at home, king still in the center. **Second wasted pawn move.**':
      '**Erreur.** Empêche Ng5. **Le fou e7 contrôle déjà g5.** Les deux cavaliers encore à la maison, le roi encore au centre. **Deuxième coup de pion gaspillé.**',
    '5.d4': '5.d4',
    "**Good.** Ahead in development, **White opens the center now**, while Black's pieces are still at home.":
      '**Bon.** En avance de développement, **les Blancs ouvrent le centre maintenant**, pendant que les pièces noires sont encore à la maison.',
    '5...a6': '5...a6',
    '**Mistake, the clearest one yet.** Nothing is aimed at b5. **Three pawn moves: d6, h6, a6.** Zero knights out, king still on e8.':
      '**Erreur, la plus nette jusqu’ici.** Rien ne vise b5. **Trois coups de pion : d6, h6, a6.** Aucun cavalier sorti, le roi toujours en e8.',
    '6.dxe5': '6.dxe5',
    '**Good.** The center opens **exactly when the lead in development hurts most.**':
      '**Bon.** Le centre s’ouvre **exactement quand l’avance de développement fait le plus mal.**',
    '6...dxe5': '6...dxe5',
    "**Forced.** The natural recapture. **The center is wide open now**, and Black's king is still on e8.":
      '**Forcé.** La reprise naturelle. **Le centre est maintenant grand ouvert**, et le roi noir est toujours en e8.',
    FORCED: 'FORCÉ',
    '7.Qxd8+': '7.Qxd8+',
    '**Good.** Queens come off with check. **Black has to recapture on d8**, and after that nothing defends e5.':
      '**Bon.** Les dames s’échangent avec échec. **Les Noirs doivent reprendre en d8**, et après ça, plus rien ne défend e5.',
    '7...Kxd8': '7...Kxd8',
    '**Mistake.** Bxd8 was there, and it kept castling rights. **Kxd8 gives them up for good.** The king is stuck in the middle of an open board.':
      '**Erreur.** Bxd8 était possible et gardait le droit de roquer. **Kxd8 y renonce pour de bon.** Le roi est coincé au milieu d’un échiquier ouvert.',
    'Your move': 'À toi',
    '**Your move.** Good play from you, bad play from Black. **Now grab your gift.** Stuck? Tap **Hint**.':
      '**À toi.** Du bon jeu de ta part, du mauvais jeu des Noirs. **Maintenant, récupère ton cadeau.** Tu bloques ? Appuie sur **Indice**.',
    '**e5 has no defender left.** Take it.':
      '**e5 n’a plus de défenseur.** Prends-le.',
    'Not that. **e5 has no defender left.**':
      'Pas ça. **e5 n’a plus de défenseur.**',
    '+1 PAWN': '+1 PION',
    '**Nxe5.** A free pawn. **And Nxf7+ is coming next**, forking king and rook.':
      '**Nxe5.** Un pion gratuit. **Et Nxf7+ arrive ensuite**, une fourchette sur le roi et la tour.',
    Verdict: 'Verdict',
    '**White was winning before move 10.** No trick, just the rules: **pieces out with purpose** (Nf3 with a threat, Bc4 on its best diagonal), **the center opened at the right moment** (d4, dxe5), **the king safe early** (O-O). Black spent three moves on pawns (d6, h6, a6) and paid: **a pawn down, no castling, king stuck in the center.**':
      '**Les Blancs gagnaient avant le 10e coup.** Aucun piège, juste les règles : **des pièces sorties avec un but** (Nf3 avec une menace, Bc4 sur sa meilleure diagonale), **le centre ouvert au bon moment** (d4, dxe5), **le roi mis à l’abri tôt** (O-O). Les Noirs ont dépensé trois coups en coups de pion (d6, h6, a6) et l’ont payé : **un pion de moins, plus de roque, le roi coincé au centre.**',
    'NO CASTLING': 'PLUS DE ROQUE',
    '1.d4': '1.d4',
    '**Good.** Center control, and **the c1 bishop gets a line.**':
      '**Bon.** Contrôle du centre, et **le fou c1 obtient une ligne.**',
    'Now the colors flip': 'Maintenant, on inverse les couleurs',
    'This time **Black plays by the rules.** White wastes moves on pawns and the queen. **Watch who pays for it.**':
      'Cette fois, **les Noirs respectent les règles.** Les Blancs gaspillent des coups en coups de pion et de dame. **Regarde qui le paie.**',
    "Let's go": 'C’est parti',
    '1...d5': '1...d5',
    '**Good.** Black meets the center head-on. **Balanced.**':
      '**Bon.** Les Noirs affrontent le centre de face. **Équilibré.**',
    '2.f3': '2.f3',
    "**Mistake.** No piece out, no fight for the center, **and it takes f3, the knight's best square.** It also loosens the squares around White's king.":
      '**Erreur.** Aucune pièce sortie, aucune lutte pour le centre, **et il prend f3, la meilleure case du cavalier.** Il affaiblit aussi les cases autour du roi blanc.',
    '2...Nf6': '2...Nf6',
    '**Good.** A knight toward the center on move 2. **Black is already playing the better chess.**':
      '**Bon.** Un cavalier vers le centre au 2e coup. **Les Noirs jouent déjà les meilleurs échecs.**',
    '3.Bg5': '3.Bg5',
    '**Okay.** The bishop develops. Not bad.':
      '**Correct.** Le fou se développe. Pas mal.',
    '3...e6': '3...e6',
    '**Good.** A solid center **and a way out for the f8 bishop.** The knight is pinned now, and Be7 can break that any time.':
      '**Bon.** Un centre solide **et une sortie pour le fou f8.** Le cavalier est maintenant cloué, et Be7 peut défaire ça à tout moment.',
    '4.Bh4': '4.Bh4',
    "**Passive.** The pin stays. **Same bishop, second move**, while the g1 knight and the king haven't moved.":
      '**Passif.** Le clouage reste. **Le même fou, deuxième coup**, alors que le cavalier g1 et le roi n’ont pas bougé.',
    '4...c5': '4...c5',
    "**Good, and sharp.** Black hits White's center **instead of developing quietly.**":
      '**Bon, et tranchant.** Les Noirs frappent le centre blanc **au lieu de se développer tranquillement.**',
    '5.c3': '5.c3',
    '**OK.** It connects the pawns: c3 supports d4.':
      '**OK.** Relie les pions : c3 soutient d4.',
    '5...Nc6': '5...Nc6',
    '**Good.** Second knight out, **more pressure on d4.** Black has two pieces out, White has one.':
      '**Bon.** Deuxième cavalier sorti, **plus de pression sur d4.** Les Noirs ont deux pièces sorties, les Blancs une.',
    '6.Qa4': '6.Qa4',
    '**Mistake, a classic one.** The queen comes out with one minor piece developed and the king in the center. **Every hit on the queen is a free tempo for Black.**':
      '**Erreur, un grand classique.** La dame sort avec une seule pièce mineure développée et le roi au centre. **Chaque attaque contre la dame est un temps gratuit pour les Noirs.**',
    '6...cxd4': '6...cxd4',
    '**Good.** Black settles the center on its own terms **and opens the c-file** for a rook later.':
      '**Bon.** Les Noirs règlent le centre à leurs conditions **et ouvrent la colonne c** pour une tour plus tard.',
    '7.cxd4': '7.cxd4',
    '**Forced.** The natural recapture. **d4 is loose now**, and White still has one piece out.':
      '**Forcé.** La reprise naturelle. **d4 est maintenant en prise**, et les Blancs n’ont toujours qu’une pièce sortie.',
    '7...Qb6': '7...Qb6',
    '**Excellent.** Develop with a threat, in its purest form: **the queen hits b2 and d4 at once.**':
      '**Excellent.** Se développer avec une menace, dans sa forme la plus pure : **la dame frappe b2 et d4 à la fois.**',
    'DOUBLE ATTACK': 'ATTAQUE DOUBLE',
    '8.Qc2': '8.Qc2',
    "**Mistake.** The queen's second move. It covers b2. **d4 is still loose**, and the g1 knight, the f1 bishop and the king haven't moved.":
      '**Erreur.** Deuxième coup de la dame. Elle couvre b2. **d4 est toujours en prise**, et le cavalier g1, le fou f1 et le roi n’ont pas bougé.',
    "**Your move.** White's queen just walked away from d4. **Take what's loose.** Stuck? Tap **Hint**.":
      '**À toi.** La dame blanche vient de s’éloigner de d4. **Prends ce qui est en prise.** Tu bloques ? Appuie sur **Indice**.',
    '**d4 is loose.** Take it with a piece that also hits the queen.':
      '**d4 est en prise.** Prends-le avec une pièce qui attaque aussi la dame.',
    'Not that. **d4 is loose.** Take it.':
      'Pas ça. **d4 est en prise.** Prends-le.',
    "Qxd4 wins the pawn too. **Nxd4 is stronger: the knight also hits White's queen.**":
      'Qxd4 gagne aussi le pion. **Nxd4 est plus fort : le cavalier attaque aussi la dame blanche.**',
    '**Nxd4. Black cashes in.** A pawn up, **the knight hits the queen**, and nothing White has attacks d4.':
      '**Nxd4. Les Noirs encaissent.** Un pion de plus, **le cavalier attaque la dame**, et rien chez les Blancs n’attaque d4.',
    '9.Qc1': '9.Qc1',
    "**Mistake.** The queen's third move, **almost back where it started.** Still no castling, one minor piece out, a pawn down.":
      '**Erreur.** Troisième coup de la dame, **presque revenue à son point de départ.** Toujours pas roqué, une pièce mineure sortie, un pion de moins.',
    '9...Bc5': '9...Bc5',
    '**Good.** The last bishop comes out **and backs up the knight on d4.** More pressure while White is still untangling.':
      '**Bon.** Le dernier fou sort **et soutient le cavalier d4.** Encore plus de pression pendant que les Blancs se démêlent.',
    '10.Nc3': '10.Nc3',
    'A second piece out, **on move 10.** No castling, a pawn down, and the knight on d4 still untouched.':
      'Une deuxième pièce sortie, **au 10e coup.** Pas de roque, un pion de moins, et le cavalier d4 toujours intact.',
    '10...Bd7': '10...Bd7',
    '**Good.** Development done. **Black can castle on either side** whenever it wants. Not one wasted move.':
      '**Bon.** Développement terminé. **Les Noirs peuvent roquer d’un côté ou de l’autre** quand ils veulent. Pas un seul coup gaspillé.',
    '**Same story, colors flipped.** Black played every move with a purpose: **hit the center** (c5), **develop with threats** (Qb6 on two pawns), **never move a piece twice for nothing.** White wasted a move on f3 and three on the queen (Qa4, Qc2, Qc1). **Result: a pawn down, king still in the center, and a black knight on d4 that nothing attacks.**':
      '**Même histoire, couleurs inversées.** Les Noirs ont joué chaque coup avec un but : **frapper le centre** (c5), **se développer avec des menaces** (Qb6 sur deux pions), **ne jamais jouer deux fois une pièce pour rien.** Les Blancs ont gaspillé un coup sur f3 et trois avec la dame (Qa4, Qc2, Qc1). **Résultat : un pion de moins, le roi toujours au centre et un cavalier noir en d4 que rien n’attaque.**',
    Finish: 'Terminer',
    '3 QUEEN MOVES': '3 COUPS DE DAME',
  },
  'l3-d19-intermezzo': {
    Intermezzo: 'Le coup intermédiaire',
    'Lesson complete.': 'Leçon terminée.',
    "Before the obvious move, a recapture, a trade, a hanging piece, **ask if there's a forcing move first.** They have to answer it. **By the time they do, there's more on the board for you.**":
      'Avant le coup évident, une reprise, un échange, une pièce en prise, **demande-toi s’il n’y a pas d’abord un coup forçant.** Ils doivent y répondre. **Le temps qu’ils le fassent, il y a plus à prendre pour toi sur l’échiquier.**',
    'The in-between move': 'Le coup intermédiaire',
    "There's always a move that looks obvious: a recapture, a trade, a hanging piece. **Before you play it, ask if there's a stronger move right now**, one your opponent has to answer first. That's the **intermezzo**, the in-between move. Check is the most common one. **Any big enough threat works.** Play that first. Collect the rest after.":
      'Il y a toujours un coup qui semble évident : une reprise, un échange, une pièce en prise. **Avant de le jouer, demande-toi s’il existe un coup plus fort tout de suite**, un coup auquel l’adversaire doit d’abord répondre. C’est le **coup intermédiaire**. L’échec est le plus fréquent. **N’importe quelle menace assez grosse fait l’affaire.** Joue-la d’abord. Encaisse le reste ensuite.',
    "There's always an **obvious move**. A recapture. A trade. A hanging piece.":
      'Il y a toujours un **coup évident**. Une reprise. Un échange. Une pièce en prise.',
    '**Before you play it, look for a stronger move.** One they have to answer first.':
      '**Avant de le jouer, cherche un coup plus fort.** Un coup auquel ils doivent d’abord répondre.',
    "That's the **intermezzo**. Usually a check. **Play it first. Collect the rest after.**":
      'C’est le **coup intermédiaire**. Souvent un échec. **Joue-le d’abord. Encaisse le reste ensuite.**',
    'Go!': 'C’est parti !',
    'Worked example': 'Exemple commenté',
    'Watch this one first. **The rooks on d8 and f8 face each other.** Rxd8 is right there. **Before you take it, look for a check:** Nxf3+ takes a rook with check. Follow the arrow.':
      'Regarde d’abord celui-ci. **Les tours d8 et f8 se font face.** Rxd8 est là. **Avant de prendre, cherche un échec :** Nxf3+ prend une tour avec échec. Suis la flèche.',
    PRIZE: 'BUTIN',
    LATER: 'PLUS TARD',
    'Follow the arrow: **Nxf3+.**': 'Suis la flèche : **Nxf3+.**',
    "Not yet. **The rook trade isn't going anywhere.** Check first: **Nxf3+.**":
      'Pas encore. **L’échange de tours ne va nulle part.** L’échec d’abord : **Nxf3+.**',
    '**White has to answer the check.** Nothing else matters to them right now.':
      '**Les Blancs doivent parer l’échec.** Rien d’autre ne compte pour eux en ce moment.',
    '**Now take the rook on d8.**': '**Maintenant, prends la tour d8.**',
    '**Rxd8.** The second rook is still there.':
      '**Rxd8.** La deuxième tour est toujours là.',
    'That wins one rook. **Check first and you get both.** Follow the arrow: **Nxf3+.**':
      'Ça gagne une tour. **L’échec d’abord, et tu prends les deux.** Suis la flèche : **Nxf3+.**',
    CHECK: 'ÉCHEC',
    'PRIZE!': 'BUTIN !',
    '**Nxf3+!** A whole rook, **with check.**':
      '**Nxf3+ !** Une tour entière, **avec échec.**',
    '**Rxd8.** Two rooks instead of one. **Rxd8 right away wins one rook. Check first got you both.** Your turn from here.':
      '**Rxd8.** Deux tours au lieu d’une. **Rxd8 tout de suite gagne une tour. L’échec d’abord t’a donné les deux.** À toi de jouer à partir d’ici.',
    'The queen can wait': 'La dame peut attendre',
    "**Black to move.** White's queen on d7 is hanging. **Tempting. Don't grab it yet.** There's something better first.":
      '**Les Noirs jouent.** La dame blanche d7 est en prise. **Tentant. Ne la prends pas encore.** Il y a mieux d’abord.',
    '**A check hides here. The queen can wait.**':
      '**Un échec se cache ici. La dame peut attendre.**',
    '**Look for a check first.** It wins material on its own.':
      '**Cherche d’abord un échec.** Il gagne du matériel à lui seul.',
    '**White has to answer the check.** No time to save the queen.':
      '**Les Blancs doivent parer l’échec.** Pas le temps de sauver la dame.',
    '**Now the queen.**': '**Maintenant, la dame.**',
    '**Take the queen now.**': '**Prends la dame maintenant.**',
    'That wins the queen. **Check first: White never gets a move to save her**, and you take a rook on the way.':
      'Ça gagne la dame. **L’échec d’abord : les Blancs n’ont jamais le temps de la sauver**, et tu prends une tour au passage.',
    '**Nxf3+!** A free rook, **with check.**':
      '**Nxf3+ !** Une tour gratuite, **avec échec.**',
    '**Nxd7.** A rook and a queen. **Grab the queen first and you only get the queen.**':
      '**Nxd7.** Une tour et une dame. **Prends la dame d’abord, et tu n’as que la dame.**',
    'Bigger than a capture': 'Plus fort qu’une prise',
    "**Black to move.** dxe5 takes White's queen right now. **Make sure it's the best move.** Is there something that wins more?":
      '**Les Noirs jouent.** dxe5 prend la dame blanche tout de suite. **Assure-toi que c’est le meilleur coup.** Y a-t-il quelque chose qui gagne plus ?',
    '**Not a capture. A mate threat.** Look at g2.':
      '**Pas une prise. Une menace de mat.** Regarde g2.',
    'MATE?': 'MAT ?',
    'Not that. **Find a move that threatens mate.**':
      'Pas ça. **Trouve un coup qui menace de mat.**',
    "**Qxf4.** White's best try: grab the knight before **Qxg2#** lands.":
      '**Qxf4.** La meilleure tentative des Blancs : prendre le cavalier avant que **Qxg2#** ne tombe.',
    "**White's queen just walked into your queen's path.**":
      '**La dame blanche vient de se placer sur le chemin de ta dame.**',
    '**Take the queen.**': '**Prends la dame.**',
    'Careful. **dxe5 opens the d-file onto your own queen**, and Rxd7 takes her right back. **Find a mate threat first.**':
      'Attention. **dxe5 ouvre la colonne d sur ta propre dame**, et Rxd7 la reprend aussitôt. **Trouve d’abord une menace de mat.**',
    '**Qg4!** Threatens **Qxg2#.**': '**Qg4 !** Menace **Qxg2#.**',
    '**Qxf4.** A queen for a knight. **dxe5 looked like it won a queen. It only traded one.**':
      '**Qxf4.** Une dame contre un cavalier. **dxe5 semblait gagner une dame. Ça n’en échangeait qu’une.**',
    'Remove the defender': 'Élimine le défenseur',
    "**White to move.** Your rook on c3 and Black's rook on c4 attack each other. **Something quietly defends Black's rook.** Deal with that first.":
      '**Les Blancs jouent.** Ta tour c3 et la tour noire c4 s’attaquent mutuellement. **Quelque chose défend discrètement la tour noire.** Occupe-t’en d’abord.',
    '**This knight is the only thing defending c4.**':
      '**Ce cavalier est la seule chose qui défend c4.**',
    DEFENDER: 'DÉFENSEUR',
    '**Attack the defender, not the rook.**':
      '**Attaque le défenseur, pas la tour.**',
    "Rxc3. **Black takes your rook.** Don't recapture on autopilot.":
      'Rxc3. **Les Noirs prennent ta tour.** Ne reprends pas en pilote automatique.',
    '**Your rook on d6 hangs to the c7 pawn.** Get it out, with check.':
      '**Ta tour d6 est en prise face au pion c7.** Sors-la, avec échec.',
    HANGING: 'PENDANTS',
    '**Save the d6 rook first, with check.**':
      '**Sauve d’abord la tour d6, avec échec.**',
    'Kg7, forced.': 'Kg7, forcé.',
    '**Now take the rook back.**': '**Maintenant, reprends la tour.**',
    '**Recapture on c3.**': '**Reprends en c3.**',
    "That's an even trade. **Nxc4 takes back and nothing's gained.** Hit the defender, not the rook.":
      'C’est un échange égal. **Nxc4 reprend et on ne gagne rien.** Attaque le défenseur, pas la tour.',
    '**Then cxd6 takes your other rook.** Another in-between move first: **save the d6 rook with check.**':
      '**Alors cxd6 prend ton autre tour.** Encore un coup intermédiaire d’abord : **sauve la tour d6 avec échec.**',
    '**Rxd6!** The defender goes first.':
      '**Rxd6 !** Le défenseur part en premier.',
    '**Rd8+!** A second intermezzo. **The rook escapes with check.**':
      '**Rd8+ !** Un deuxième coup intermédiaire. **La tour s’échappe avec échec.**',
    '**bxc3.** A knight up. **Two in-between moves in one combination.** Trading on c4 right away wins nothing.':
      '**bxc3.** Un cavalier de plus. **Deux coups intermédiaires dans une seule combinaison.** Échanger tout de suite en c4 ne gagne rien.',
    'Check your own pieces': 'Vérifie tes propres pièces',
    "**White to move.** Black's knight on a5 hangs to your bishop. **Before you take it, check what happens to your own queen.**":
      '**Les Blancs jouent.** Le cavalier noir a5 est en prise face à ton fou. **Avant de le prendre, vérifie ce qui arrive à ta propre dame.**',
    '**Your bishop on c3 is shielding your queen.** Move it and Bxa1 follows.':
      '**Ton fou c3 protège ta dame en faisant écran.** Bouge-le et Bxa1 suit.',
    'IN DANGER': 'EN DANGER',
    '**Get your queen off that diagonal, with check.**':
      '**Sors ta dame de cette diagonale, avec échec.**',
    'Qf7. **Black blocks and offers a trade.**':
      'Qf7. **Les Noirs s’interposent et proposent l’échange.**',
    '**Trade queens.**': '**Échange les dames.**',
    '**Take the queen on f7.**': '**Prends la dame f7.**',
    'Kxf7.': 'Kxf7.',
    '**Now the knight is free.**': '**Maintenant, le cavalier est gratuit.**',
    '**Take the knight now.**': '**Prends le cavalier maintenant.**',
    'Careful. **Bxa5 opens the long diagonal and Bxa1 takes your queen.** Get the queen out first, with check.':
      'Attention. **Bxa5 ouvre la grande diagonale et Bxa1 prend ta dame.** Sors d’abord la dame, avec échec.',
    '**Qf1+!** The queen leaves the diagonal, **with check.**':
      '**Qf1+ !** La dame quitte la diagonale, **avec échec.**',
    "**Bxa5.** Now it's free. **The knight hung all along. Your queen hung the moment you took it.** Check your own pieces before you cash in.":
      '**Bxa5.** Maintenant, il est gratuit. **Le cavalier était en prise depuis le début. Ta dame l’était dès que tu le prenais.** Vérifie tes propres pièces avant d’encaisser.',
  },
  'l3-d20-epaulette-mate': {
    'Epaulette Mate': 'Le mat des épaulettes',
    'Lesson complete.': 'Leçon terminée.',
    "Epaulette mate: **the king's own pieces sit on both sides of it on the back rank**, and they block its way out. **Check from the front, cover what's left, it's over.**":
      'Le mat des épaulettes : **les propres pièces du roi se trouvent de chaque côté de lui sur la dernière rangée**, et elles lui bloquent la sortie. **Échec de face, couvre le reste, c’est fini.**',
    'Epaulette mate': 'Mat des épaulettes',
    "You know a king trapped by its own pawns. **Now meet one trapped by its own rooks.** A king on the back rank with a rook on each side is wearing **epaulettes**, and it can't step sideways onto either one.":
      'Tu connais le roi piégé par ses propres pions. **Voici maintenant celui piégé par ses propres tours.** Un roi sur la dernière rangée avec une tour de chaque côté porte des **épaulettes**, et il ne peut aller sur aucune des deux en se décalant.',
    Start: 'Commencer',
    'What it looks like': 'À quoi il ressemble',
    "**Look at the king's own rooks first.** f8 and h8 aren't protecting it. **They box it in, like epaulettes on its shoulders.** The rook on e7 covers f7, g7 and h7. So the check from g6 leaves nowhere to go. **That's an Epaulette mate.**":
      '**Regarde d’abord les propres tours du roi.** f8 et h8 ne le protègent pas. **Elles l’enferment, comme des épaulettes sur ses épaules.** La tour e7 couvre f7, g7 et h7. Donc l’échec depuis g6 ne laisse aucune issue. **C’est un mat des épaulettes.**',
    KING: 'ROI',
    EPAULETTE: 'ÉPAULETTE',
    COVERED: 'CONTRÔLÉE',
    'Mate in 2': 'Mat en 2',
    '**White to move. Mate in 2.** The king is already boxed in by its own rooks on f8 and h8. **Find the queen move that forces its hand.**':
      '**Les Blancs jouent. Mat en 2.** Le roi est déjà enfermé par ses propres tours en f8 et h8. **Trouve le coup de dame qui lui force la main.**',
    'Now you find it': 'À toi de trouver',
    'Five real Epaulette mates, all mate in 2. **Each one ends only when the mate lands.** Hints are there if you need them.':
      'Cinq vrais mats des épaulettes, tous des mats en 2. **Chacun ne se termine que quand le mat tombe.** Les indices sont là si tu en as besoin.',
    "Let's go": 'C’est parti',
    '**No sideways escape.** Look for a capture with check on the g-file.':
      '**Aucune fuite sur le côté.** Cherche une prise avec échec sur la colonne g.',
    'OWN ROOK': 'SA TOUR',
    'Not forcing enough. **Look for a queen capture with check on the g-file.**':
      'Pas assez forçant. **Cherche une prise de la dame avec échec sur la colonne g.**',
    'hxg6, the only legal move.': 'hxg6, le seul coup légal.',
    '**Something else is lined up on the g-file.**':
      '**Quelque chose d’autre est aligné sur la colonne g.**',
    '**One more capture on g6 finishes it.**':
      '**Une prise de plus en g6 conclut.**',
    '**Qxg6+!** A queen sacrifice. **Black has exactly one legal reply.**':
      '**Qxg6+ !** Un sacrifice de dame. **Les Noirs ont exactement une réponse légale.**',
    "**Rxg6#.** Check up the g-file, and the king's own rooks seal both sides. **Classic Epaulette mate.**":
      '**Rxg6#.** Échec par la colonne g, et les propres tours du roi ferment les deux côtés. **Le mat des épaulettes classique.**',
    '**White to move. Mate in 2.** The king on c8 has its own rooks on b8 and d8. **Find the queen move that forces the only recapture.**':
      '**Les Blancs jouent. Mat en 2.** Le roi c8 a ses propres tours en b8 et d8. **Trouve le coup de dame qui force la seule reprise.**',
    '**Same shape, other side of the board.** A queen capture with check on the c-file.':
      '**La même forme, de l’autre côté de l’échiquier.** Une prise de la dame avec échec sur la colonne c.',
    "Not quite. **A queen capture with check on the king's file.**":
      'Pas tout à fait. **Une prise de la dame avec échec sur la colonne du roi.**',
    'Bxc6, the only legal move.': 'Bxc6, le seul coup légal.',
    '**The rook on c1 reaches the same square.**':
      '**La tour c1 atteint la même case.**',
    '**Recapture on c6 with the rook.**': '**Reprends en c6 avec la tour.**',
    '**Qxc6+!** Only the bishop can take back.':
      '**Qxc6+ !** Seul le fou peut reprendre.',
    '**Rxc6#.** Up the c-file, and the rooks on b8 and d8 seal both sides. **Same pattern, mirrored.**':
      '**Rxc6#.** Par la colonne c, et les tours b8 et d8 ferment les deux côtés. **Le même motif, en miroir.**',
    '**White to move. Mate in 2.** This time the king is boxed in by **its own queen on f8 and rook on h8.** Find the bishop check, then finish it however Black answers.':
      '**Les Blancs jouent. Mat en 2.** Cette fois, le roi est enfermé par **sa propre dame en f8 et sa tour en h8.** Trouve l’échec de fou, puis conclus quelle que soit la réponse des Noirs.',
    '**Check with the bishop.** It takes a pawn on the way.':
      '**Fais échec avec le fou.** Il prend un pion au passage.',
    'OWN QUEEN': 'SA DAME',
    '**Look for a bishop check.** It takes a pawn on the way.':
      '**Cherche un échec de fou.** Il prend un pion au passage.',
    '**Black has two answers. Both lose.**':
      '**Les Noirs ont deux réponses. Les deux perdent.**',
    '**Mate in one.** Blocked with the rook? Take it. Lost the bishop? **The queen on a6 finishes.**':
      '**Mat en un.** Ils se sont interposés avec la tour ? Prends-la. Tu as perdu le fou ? **La dame a6 conclut.**',
    '**Mate in one.** Look at your bishop and the queen on a6.':
      '**Mat en un.** Regarde ton fou et la dame a6.',
    "**Bxd5+!** Check, and the king can't move.":
      '**Bxd5+ !** Échec, et le roi ne peut pas bouger.',
    "**Mate.** The king's own queen and rook boxed it in. **Any two of its own pieces make the epaulettes.**":
      '**Mat.** La propre dame et la tour du roi l’ont enfermé. **N’importe quelles deux de ses pièces font des épaulettes.**',
    "**Black to move. Mate in 2.** You're on the other side now. **White's king on g1 has its own rooks on f1 and h1.**":
      '**Les Noirs jouent. Mat en 2.** Te voilà de l’autre côté. **Le roi blanc g1 a ses propres tours en f1 et h1.**',
    '**A rook capture with check on the g-file.**':
      '**Une prise de tour avec échec sur la colonne g.**',
    'Look for a **rook capture with check on the g-file.**':
      'Cherche une **prise de tour avec échec sur la colonne g.**',
    "hxg3. **f2 can't take: your bishop on c5 pins it.**":
      'hxg3. **f2 ne peut pas prendre : ton fou c5 le cloue.**',
    '**Your queen reaches the same square.**':
      '**Ta dame atteint la même case.**',
    '**Recapture on g3 with the queen.**': '**Reprends en g3 avec la dame.**',
    '**Rxg3+!** Only the h-pawn can take back.':
      '**Rxg3+ !** Seul le pion h peut reprendre.',
    "**Qxg3#.** Up the g-file, and the king's own rooks on f1 and h1 seal both exits. **Same shape, other side of the board.**":
      '**Qxg3#.** Par la colonne g, et les propres tours du roi en f1 et h1 ferment les deux sorties. **La même forme, de l’autre côté de l’échiquier.**',
    "**Black to move. Mate in 2.** White's king on e1 has a rook on f1 and a knight on d1. **Find the check that puts a second rook next to the king.**":
      '**Les Noirs jouent. Mat en 2.** Le roi blanc e1 a une tour en f1 et un cavalier en d1. **Trouve l’échec qui place une deuxième tour à côté du roi.**',
    '**A rook capture with check, right next to the king.**':
      '**Une prise de tour avec échec, juste à côté du roi.**',
    'Look for a **rook capture with check next to the king.**':
      'Cherche une **prise de tour avec échec à côté du roi.**',
    'Rxd1, the only legal move. **Now the king has a rook on each side.**':
      'Rxd1, le seul coup légal. **Maintenant, le roi a une tour de chaque côté.**',
    '**Your queen has been watching e3 from the start.**':
      '**Ta dame surveille e3 depuis le début.**',
    '**Look down the e-file at e3.**':
      '**Regarde le long de la colonne e jusqu’en e3.**',
    '**Rxd1+!** White has to take back with the rook.':
      '**Rxd1+ !** Les Blancs doivent reprendre avec la tour.',
    "**Qxe3#.** Up the e-file, rooks on d1 and f1, and **f2 can't take: your bishop on h4 pins it.** The hardest one, same idea underneath.":
      '**Qxe3#.** Par la colonne e, tours en d1 et f1, et **f2 ne peut pas prendre : ton fou h4 le cloue.** Le plus difficile, avec la même idée au fond.',
  },
  'l3-d21-wrong-bishop': {
    'Wrong Bishop, Right Bishop': 'Fou de la mauvaise couleur, fou de la bonne',
    'Lesson complete.': 'Leçon terminée.',
    "Same king, bishop and pawn, opposite result. **Does the bishop's color match the queening square?** Wrong bishop: the defender builds a fortress in the corner. **Right bishop: there's no fortress at all.**":
      'Même roi, même fou, même pion, résultat opposé. **La couleur du fou correspond-elle à la case de promotion ?** Mauvais fou : le défenseur bâtit une forteresse dans le coin. **Bon fou : pas de forteresse du tout.**',
    'Wrong bishop, right bishop': 'Le mauvais fou, le bon fou',
    '**King, bishop and pawn against a lone king** in both positions coming up. Draw or win depends on one thing: **does the bishop control the square the pawn promotes on.**':
      '**Roi, fou et pion contre roi seul** dans les deux positions qui arrivent. Nulle ou gain, tout dépend d’une chose : **le fou contrôle-t-il la case où le pion est promu.**',
    Start: 'Commencer',
    'How are you doing?': 'Où en es-tu ?',
    "**You're Black.** Down a bishop and a pawn, no pieces at all. **How are you doing here?**":
      '**Tu as les Noirs.** Un fou et un pion de moins, plus aucune pièce. **Où en es-tu ici ?**',
    "You're losing. White's a bishop and a pawn up.":
      'Tu perds. Les Blancs ont un fou et un pion de plus.',
    "It's a draw, whatever White tries.":
      'C’est nulle, quoi que tentent les Blancs.',
    "You're winning somehow.": 'Tu gagnes, d’une façon ou d’une autre.',
    'DARK SQUARE': 'CASE NOIRE',
    'LIGHT BISHOP': 'FOU DE CASES BLANCHES',
    '**Dead draw.** The bishop on g6 runs on light squares. The pawn promotes on **h8, a dark square.** The bishop can never check you there or take it away, so **your king sits in the corner forever.**':
      '**Nulle sèche.** Le fou g6 circule sur les cases blanches. Le pion est promu en **h8, une case noire.** Le fou ne peut jamais t’y faire échec ni te la prendre, donc **ton roi reste dans le coin pour toujours.**',
    "**It's a draw.** The pawn promotes on **h8, a dark square**, and White's bishop only covers light ones. It can never drive your king out of that corner. **Wrong-colored bishop, no win.**":
      '**C’est nulle.** Le pion est promu en **h8, une case noire**, et le fou blanc ne couvre que les cases blanches. Il ne pourra jamais déloger ton roi de ce coin. **Fou de la mauvaise couleur, pas de gain.**',
    'Hold the draw': 'Tiens la nulle',
    '**Now prove it.** Hold the draw for **10 moves** against the engine. **Keep your king in the corner.**':
      '**Maintenant, prouve-le.** Tiens la nulle pendant **10 coups** contre le moteur. **Garde ton roi dans le coin.**',
    'That walks out of the corner. **Once the king leaves, the fortress is gone.** Stay on g8, h8, g7 or h7.':
      'Ça sort du coin. **Dès que le roi part, la forteresse disparaît.** Reste en g8, h8, g7 ou h7.',
    '**Still a fortress.** Nothing White does changes it while you stay put.':
      '**Toujours une forteresse.** Rien de ce que font les Blancs n’y change quoi que ce soit tant que tu restes en place.',
    "**Corner held.** The bishop can't touch h8.":
      '**Coin tenu.** Le fou ne peut pas toucher h8.',
    "**Keep shuffling.** That's all a fortress needs.":
      '**Continue de faire des allers-retours.** C’est tout ce dont une forteresse a besoin.',
    "**Draw held.** A bishop and a pawn up, and White still can't win. **That's the wrong bishop.**":
      '**Nulle assurée.** Un fou et un pion de plus, et les Blancs ne peuvent toujours pas gagner. **C’est ça, le mauvais fou.**',
    'And this one?': 'Et celle-ci ?',
    'Part 2: The right bishop': 'Partie 2 : le bon fou',
    'Same shape, other side. **This time you have the bishop and the pawn.** Win it.':
      'La même forme, de l’autre côté. **Cette fois, le fou et le pion sont à toi.** Gagne.',
    "Let's go": 'C’est parti',
    '**New position, same shape.** King, bishop and pawn against a lone king. **Look at the bishop. How are you doing as White?**':
      '**Nouvelle position, même forme.** Roi, fou et pion contre roi seul. **Regarde le fou. Où en es-tu avec les Blancs ?**',
    'Losing.': 'Je perds.',
    'Drawn, same as the last one.': 'Nulle, comme la précédente.',
    'Winning, completely.': 'Je gagne, sans discussion.',
    'LIGHT SQUARE': 'CASE BLANCHE',
    '**Winning.** The pawn promotes on **a8, a light square**, and the bishop on d3 is light-squared too. **It controls the corner**, so Black has no fortress to hide in.':
      '**Gain.** Le pion est promu en **a8, une case blanche**, et le fou d3 est lui aussi de cases blanches. **Il contrôle le coin**, donc les Noirs n’ont aucune forteresse où se cacher.',
    "**This one's a win.** The pawn promotes on **a8, a light square**, same color as your bishop. **Right bishop: the corner is yours.** That's the only difference from Part 1.":
      '**Celle-ci est gagnante.** Le pion est promu en **a8, une case blanche**, de la même couleur que ton fou. **Bon fou : le coin est à toi.** C’est la seule différence avec la partie 1.',
    'a4!': 'a4 !',
    "**a4!** First job: put the pawn where the bishop can protect it, **before your king is anywhere near.** Kb6: Black's king heads for the pawn.":
      '**a4 !** Première tâche : mets le pion là où le fou peut le protéger, **avant que ton roi soit dans les parages.** Kb6 : le roi noir file vers le pion.',
    "**Bb5.** The bishop guards the pawn, and the pawn guards the bishop. **Black's king can't take either one.** Kc5.":
      '**Bb5.** Le fou protège le pion, et le pion protège le fou. **Le roi noir ne peut prendre ni l’un ni l’autre.** Kc5.',
    'Bring it home': 'Ramène-le à la maison',
    '**Your turn.** Walk your king over to the queenside, then push the pawn home with king and bishop behind it. **Promote, or mate the king if it blocks the corner.**':
      '**À toi.** Amène ton roi vers l’aile dame, puis pousse le pion jusqu’au bout avec le roi et le fou derrière lui. **Va à dame, ou mate le roi s’il bloque le coin.**',
    "Careful. **That lets Black's king back into the game.** Keep the pawn protected and walk your king over.":
      'Attention. **Ça laisse le roi noir revenir dans la partie.** Garde le pion protégé et amène ton roi.',
    '**Every step closer helps.** Keep the king walking.':
      '**Chaque pas de plus aide.** Continue d’avancer le roi.',
    '**Still winning cleanly.** Same plan.':
      '**Toujours gagnant, proprement.** Le même plan.',
    '**King and bishop escort, the pawn walks.** That is the method.':
      '**Le roi et le fou escortent, le pion avance.** C’est la méthode.',
    "That threw the win away. **Let's reset and try again.**":
      'Ça a gâché le gain. **On recommence et on réessaie.**',
    '**Done.** Right bishop, no fortress. **The corner was yours the whole time.**':
      '**Terminé.** Bon fou, pas de forteresse. **Le coin était à toi depuis le début.**',
  },
  'l3-d22-mate-in-three': {
    'Mate in Three': 'Mat en trois',
    'Lesson complete.': 'Leçon terminée.',
    "Mate in 3 is mate in 2, one layer deeper. **Find the forcing move, check every reply, keep going until it's mate.** The defender's best try only changes the path.":
      'Le mat en 3, c’est le mat en 2 avec une couche de plus. **Trouve le coup forçant, vérifie chaque réponse, continue jusqu’au mat.** La meilleure tentative de la défense ne change que le chemin.',
    'Three moves deep': 'Trois coups de profondeur',
    'Mate in 2 was two moves deep. **Now go one further.**':
      'Le mat en 2 avait deux coups de profondeur. **Maintenant, va un coup plus loin.**',
    "Find the forcing move. **Check every reply.** Don't stop until it's mate.":
      'Trouve le coup forçant. **Vérifie chaque réponse.** Ne t’arrête pas avant le mat.',
    'Go!': 'C’est parti !',
    'Worked example': 'Exemple commenté',
    'Watch this one first. **Every move is a check, and Black never gets a choice.** Follow the arrows.':
      'Regarde d’abord celui-ci. **Chaque coup est un échec, et les Noirs n’ont jamais le choix.** Suis les flèches.',
    KING: 'ROI',
    PRIZE: 'BUTIN',
    NEXT: 'ENSUITE',
    'Follow the arrow: **Qxb8+.**': 'Suis la flèche : **Qxb8+.**',
    'Not forcing. **Follow the arrow: Qxb8+.**':
      'Pas forçant. **Suis la flèche : Qxb8+.**',
    'Kxb8, the only legal move.': 'Kxb8, le seul coup légal.',
    'Follow the arrow: **Rd8+.**': 'Suis la flèche : **Rd8+.**',
    '**Rd8+.** Check from the back rank.':
      '**Rd8+.** Échec depuis la dernière rangée.',
    'Kb7, the only square left.': 'Kb7, la seule case qui reste.',
    'Follow the arrow: **Rb8#.**': 'Suis la flèche : **Rb8#.**',
    '**Rb8#.** The rook is already on the back rank.':
      '**Rb8#.** La tour est déjà sur la dernière rangée.',
    '**Qxb8+!** A queen sacrifice. **Black has one legal reply.**':
      '**Qxb8+ !** Un sacrifice de dame. **Les Noirs ont une seule réponse légale.**',
    '**Rd8+.** Check again, and again only one square.':
      '**Rd8+.** Encore échec, et encore une seule case.',
    '**Rb8#.** Your bishop on g3 guards the rook, the b5 pawn takes a6 and c6. **Three forcing moves, zero choices for Black.** Your turn from here.':
      '**Rb8#.** Ton fou g3 protège la tour, le pion b5 couvre a6 et c6. **Trois coups forçants, zéro choix pour les Noirs.** À toi de jouer à partir d’ici.',
    'Mate in 3': 'Mat en 3',
    '**Black to move. Mate in 3.** It starts with a sacrifice.':
      '**Les Noirs jouent. Mat en 3.** Ça commence par un sacrifice.',
    '**A knight check that forces the bishop to take.**':
      '**Un échec de cavalier qui oblige le fou à prendre.**',
    'Not forcing. **A knight check comes first.**':
      'Pas forçant. **Un échec de cavalier d’abord.**',
    'Bxf2, the only legal move.': 'Bxf2, le seul coup légal.',
    '**Check the king with your queen.** Only the bishop can block.':
      '**Fais échec au roi avec ta dame.** Seul le fou peut s’interposer.',
    '**Queen check, now.**': '**Échec de la dame, maintenant.**',
    'Bg1, the only block.': 'Bg1, la seule interposition.',
    '**One more queen move, on the long diagonal.**':
      '**Encore un coup de dame, sur la grande diagonale.**',
    '**Finish it on the long diagonal.**':
      '**Conclus sur la grande diagonale.**',
    '**Nf2+!** A knight sacrifice. **The bishop has to take.**':
      '**Nf2+ !** Un sacrifice de cavalier. **Le fou doit prendre.**',
    '**Qf1+.** Check, and the bishop goes back to block.':
      '**Qf1+.** Échec, et le fou revient s’interposer.',
    "**Qf3#.** The king's own bishop and pawn box it in, and your queen covers g2. **The sacrifice pulled the bishop away and back.**":
      '**Qf3#.** Le propre fou et le pion du roi l’enferment, et ta dame couvre g2. **Le sacrifice a fait partir le fou, puis l’a fait revenir.**',
    '**White to move. Mate in 3.** It starts with a queen offer.':
      '**Les Blancs jouent. Mat en 3.** Ça commence par une offre de dame.',
    '**A queen check next to the king.** It also hits g8.':
      '**Un échec de dame à côté du roi.** Il attaque aussi g8.',
    'Not forcing. **Check with the queen first.**':
      'Pas forçant. **Fais d’abord échec avec la dame.**',
    'Rxg6. **Black takes the queen.**': 'Rxg6. **Les Noirs prennent la dame.**',
    '**Take back on g6, with check.**': '**Reprends en g6, avec échec.**',
    '**Recapture on g6 with the pawn.**': '**Reprends en g6 avec le pion.**',
    'Kh8, the only square.': 'Kh8, la seule case.',
    '**Your knight on e5 is one jump from mate.**':
      '**Ton cavalier e5 est à un saut du mat.**',
    '**The knight jump from e5.**': '**Le saut du cavalier depuis e5.**',
    '**Qg6+!** A queen offer, with check.':
      '**Qg6+ !** Une offre de dame, avec échec.',
    '**hxg6+.** The pawn takes back with check.':
      '**hxg6+.** Le pion reprend avec échec.',
    "**Nf7#.** The king's own rook on g8 and pawn on g7 box it in, and the g6 pawn covers h7. **The queen was a gift that paid off.**":
      '**Nf7#.** La propre tour du roi en g8 et son pion g7 l’enferment, et le pion g6 couvre h7. **La dame était un cadeau qui a payé.**',
    '**White to move. Mate in 3.** Two different defenses, **two different finishes.**':
      '**Les Blancs jouent. Mat en 3.** Deux défenses différentes, **deux conclusions différentes.**',
    '**A rook check right next to the king.**':
      '**Un échec de tour juste à côté du roi.**',
    'Not forcing. **A rook check next to the king.**':
      'Pas forçant. **Un échec de tour à côté du roi.**',
    '**Black has two answers.** Both lose.':
      '**Les Noirs ont deux réponses.** Les deux perdent.',
    '**Rg8+!** A rook sacrifice, with check.':
      '**Rg8+ !** Un sacrifice de tour, avec échec.',
    '**Your other rook swings to the g-file, with check.**':
      '**Ton autre tour bascule sur la colonne g, avec échec.**',
    '**Check with the rook on d1.**': '**Fais échec avec la tour d1.**',
    '**The bishop has the long diagonal.**':
      '**Le fou a la grande diagonale.**',
    '**Bishop check on the long diagonal.**':
      '**Échec de fou sur la grande diagonale.**',
    "**Bf6#.** The rook on g1 covers g8 and g7, and h7 is the king's own pawn.":
      '**Bf6#.** La tour g1 couvre g8 et g7, et h7 est un pion du roi lui-même.',
    '**Bishop check. Only the rook can block.**':
      '**Échec de fou. Seule la tour peut s’interposer.**',
    '**Check with the bishop.**': '**Fais échec avec le fou.**',
    'Rg7, the only block.': 'Rg7, la seule interposition.',
    '**The back rank is empty now.**':
      '**La dernière rangée est vide maintenant.**',
    '**Your d1 rook to the back rank.**':
      '**Ta tour d1 sur la dernière rangée.**',
    '**Rd8#.** The rook on g7 blocks its own king, h7 is a pawn. **Back rank, no way out.**':
      '**Rd8#.** La tour g7 bloque son propre roi, h7 est un pion. **Dernière rangée, aucune issue.**',
    '**Mate.**': '**Mat.**',
    "**White to move. Mate in 3.** The hardest one. **It starts with a move that doesn't capture anything.**":
      '**Les Blancs jouent. Mat en 3.** Le plus difficile. **Ça commence par un coup qui ne prend rien.**',
    '**A quiet knight check.** Watch what it takes away.':
      '**Un échec de cavalier tranquille.** Regarde ce qu’il enlève au roi.',
    'Not that. **Your knight on b8 has a check.**':
      'Pas ça. **Ton cavalier b8 a un échec.**',
    '**Black has three answers.** All of them lose.':
      '**Les Noirs ont trois réponses.** Toutes perdent.',
    '**Na6+!** A quiet knight check.':
      '**Na6+ !** Un échec de cavalier tranquille.',
    '**Queen check. Only one piece can take it.**':
      '**Échec de la dame. Une seule pièce peut la prendre.**',
    '**Queen check on b8.**': '**Échec de la dame en b8.**',
    'Rxb8, forced.': 'Rxb8, forcé.',
    '**The knight finishes it.**': '**Le cavalier conclut.**',
    '**A knight jump from a6.**': '**Un saut de cavalier depuis a6.**',
    "**Nc7#.** The king's own rook, pawn and bishop box it in. **The longest line, and it still ends in mate.**":
      '**Nc7#.** La propre tour, le pion et le fou du roi l’enferment. **La ligne la plus longue, et elle finit quand même par un mat.**',
    "**Your queen has a check the bishop can't stop.**":
      '**Ta dame a un échec que le fou ne peut pas arrêter.**',
    '**Queen to b8.**': '**Dame en b8.**',
    '**Qb8#.** The knight on a6 guards the queen. **The bishop blocked the wrong square.**':
      '**Qb8#.** Le cavalier a6 protège la dame. **Le fou s’est interposé sur la mauvaise case.**',
    "**Your queen has a check the knight can't stop.**":
      '**Ta dame a un échec que le cavalier ne peut pas arrêter.**',
    '**Qb8#.** Same finish. **The knight blocked the wrong square too.**':
      '**Qb8#.** La même conclusion. **Le cavalier s’est lui aussi interposé sur la mauvaise case.**',
  },
  'l3-d23-minority-attack': {
    'Minority Attack': 'L’attaque de minorité',
    'Lesson complete.': 'Leçon terminée.',
    'A minority attack trades fewer pawns for more on purpose. **Not to win material: to leave a pawn no other pawn can ever defend.** Then the plan is simple. Never stop attacking it.':
      'Une attaque de minorité échange volontairement moins de pions contre plus. **Pas pour gagner du matériel : pour laisser un pion qu’aucun autre pion ne pourra jamais défendre.** Ensuite, le plan est simple. Ne jamais arrêter de l’attaquer.',
    '2 against 3': '2 contre 3',
    "Fewer pawns attacking more pawns. That's called a **minority attack**.":
      'Moins de pions qui en attaquent plus. On appelle ça une **attaque de minorité**.',
    'MINORITY (2)': 'MINORITÉ (2)',
    'MAJORITY (3)': 'MAJORITÉ (3)',
    "It's one of the most reliable plans in chess. **Watch 2 pawns go after 3.**":
      'C’est l’un des plans les plus fiables des échecs. **Regarde 2 pions s’attaquer à 3.**',
    'Go!': 'C’est parti !',
    'Fewer pawns': 'Moins de pions',
    "**White has 2 pawns on the queenside, Black has 3.** Fewer pawns attacking more: that's the **minority attack.** Sounds like a disadvantage. It isn't.":
      '**Les Blancs ont 2 pions à l’aile dame, les Noirs en ont 3.** Moins de pions qui en attaquent plus : c’est l’**attaque de minorité.** Ça ressemble à un désavantage. Ce n’en est pas un.',
    'b4!': 'b4 !',
    '**b4!** First step. The pawn heads for b5, **where it hits c6.**':
      '**b4 !** Première étape. Le pion file vers b5, **où il attaque c6.**',
    "**Ng6.** Black regroups. **It doesn't stop what's coming.**":
      '**Ng6.** Les Noirs se regroupent. **Ça n’arrête pas ce qui arrive.**',
    'b5!': 'b5 !',
    '**b5!** The strike. c6 is attacked, and **every way Black handles it leaves a weak pawn behind.**':
      '**b5 !** La frappe. c6 est attaqué, et **quelle que soit la façon dont les Noirs gèrent ça, un pion faible reste derrière.**',
    TARGET: 'CIBLE',
    "**Rb8.** Black lines up on the b-file. **It doesn't change the outcome.**":
      '**Rb8.** Les Noirs s’alignent sur la colonne b. **Ça ne change pas le résultat.**',
    'bxc6 bxc6': 'bxc6 bxc6',
    "**bxc6, bxc6.** The trade happens. **The b-pawn that guarded c6 is gone**, and d5 can't defend backward. c6 is weak for good.":
      '**bxc6, bxc6.** L’échange a lieu. **Le pion b qui protégeait c6 a disparu**, et d5 ne peut pas défendre en arrière. c6 est faible pour de bon.',
    WEAK: 'FAIBLE',
    'The plan': 'Le plan',
    "**Now there's one plan: attack c6.** A rook on the open c-file. A knight on **c5**, where no black pawn can ever kick it. Pile up until c6 falls, or until defending it breaks something else. **Create the weakness first, then never let go.**":
      '**Maintenant, il n’y a qu’un plan : attaquer c6.** Une tour sur la colonne c ouverte. Un cavalier en **c5**, d’où aucun pion noir ne pourra jamais le chasser. Accumule jusqu’à ce que c6 tombe, ou jusqu’à ce que le défendre casse autre chose. **Crée d’abord la faiblesse, puis ne la lâche jamais.**',
    OUTPOST: 'AVANT-POSTE',
    'Now you play it': 'À toi de jouer',
    'Same structure, new board. **You play every White move.** Follow the arrows.':
      'La même structure, un nouvel échiquier. **Tu joues tous les coups blancs.** Suis les flèches.',
    "Let's go": 'C’est parti',
    '**White to move.** Same plan as the demo. **Start the minority attack.**':
      '**Les Blancs jouent.** Le même plan que dans la démonstration. **Lance l’attaque de minorité.**',
    'Follow the arrow: **b4.**': 'Suis la flèche : **b4.**',
    'a6. Black tries to keep the structure solid.':
      'a6. Les Noirs essaient de garder une structure solide.',
    'Follow the arrow: **a4.**': 'Suis la flèche : **a4.**',
    "Nd7. Black regroups. **It doesn't change what's coming.**":
      'Nd7. Les Noirs se regroupent. **Ça ne change pas ce qui arrive.**',
    'Follow the arrow: **b5.**': 'Suis la flèche : **b5.**',
    'axb5. Black releases the tension.':
      'axb5. Les Noirs relâchent la tension.',
    'Follow the arrow: **axb5.**': 'Suis la flèche : **axb5.**',
    'Qc8. The queen regroups. **The queenside problem is still there.**':
      'Qc8. La dame se replace. **Le problème à l’aile dame est toujours là.**',
    'Follow the arrow: **bxc6.**': 'Suis la flèche : **bxc6.**',
    '**b4!** Same idea you just watched.':
      '**b4 !** La même idée que tu viens de voir.',
    "**a4!** Support the push. **The b-pawn doesn't go alone.**":
      '**a4 !** Soutiens la poussée. **Le pion b ne part pas seul.**',
    '**b5!** The minority strike.': '**b5 !** La frappe de la minorité.',
    "**axb5.** Material is even. **Watch Black's structure.**":
      '**axb5.** Le matériel est égal. **Regarde la structure noire.**',
    '**bxc6!** The trade that creates the weakness.':
      '**bxc6 !** L’échange qui crée la faiblesse.',
    '**bxc6.** Black takes back.': '**bxc6.** Les Noirs reprennent.',
    'Follow the arrow.': 'Suis la flèche.',
    'We learned this': 'On a appris ça',
    '**We learned this.** What do you call the pawn on c6?':
      '**On a appris ça.** Comment s’appelle le pion c6 ?',
    'Isolated pawn': 'Pion isolé',
    'Backward pawn': 'Pion arriéré',
    'Doubled pawns': 'Pions doublés',
    "Right. **A backward pawn.** The b-pawn is gone and d5 can't come back to defend it.":
      'Exact. **Un pion arriéré.** Le pion b a disparu et d5 ne peut pas revenir le défendre.',
    "It's a **backward pawn.** It still has a neighbor on d5, but that pawn is ahead of it and **can never come back to defend c6.**":
      'C’est un **pion arriéré.** Il a encore un voisin en d5, mais ce pion est devant lui et **ne pourra jamais revenir défendre c6.**',
    'Activate the rook': 'Active la tour',
    "**The weakness is on c6 now.** Time to activate a rook. **What's the right move?**":
      '**La faiblesse est en c6 maintenant.** Il est temps d’activer une tour. **Quel est le bon coup ?**',
    ROOK: 'TOUR',
    'Rbc1 works too. **Use the f1 rook** and keep the b1 rook on the open b-file.':
      'Rbc1 marche aussi. **Utilise la tour f1** et garde la tour b1 sur la colonne b ouverte.',
    '**Which file has the weak pawn on it?** Put a rook there.':
      '**Sur quelle colonne se trouve le pion faible ?** Mets une tour dessus.',
    '**Look at the c-file.** Bring a rook to it.':
      '**Regarde la colonne c.** Amène une tour dessus.',
    '**Rfc1!** The rook lines up on the c-file, **straight at the weak pawn on c6.**':
      '**Rfc1 !** La tour s’aligne sur la colonne c, **droit sur le pion faible c6.**',
    'The result': 'Le résultat',
    '**Look what you did.** Same structure as the demo: **c6 can never be defended by a pawn again.** Now the plan is simple: attack it until it falls.':
      '**Regarde ce que tu as fait.** La même structure que dans la démonstration : **c6 ne pourra plus jamais être défendu par un pion.** Maintenant, le plan est simple : l’attaquer jusqu’à ce qu’il tombe.',
    Finish: 'Terminer',
  },
  'l3-d24-game-vs-zakinho': {
    'Game vs Zakinho': 'Partie contre Zakinho',
    'Game over vs. Zakinho ({rating})':
      'Partie terminée contre Zakinho ({rating})',
    'Zakinho ({rating})': 'Zakinho ({rating})',
    'Rated 1450–1650': 'Elo 1450–1650',
    'Meet Zakinho': 'Voici Zakinho',
    "**The last game before graduation.** Zakinho is patient, solid and stronger than anyone you've played here. Today's rating: **{rating}**. Full game, no hints.":
      '**La dernière partie avant l’examen final.** Zakinho est patient, solide et plus fort que tous ceux que tu as affrontés ici. Elo du jour : **{rating}**. Partie complète, sans indices.',
    Ready: 'On joue !',
    'Final boss': 'Boss final',
    "Make your first move **whenever you're ready**.":
      'Joue ton premier coup **quand tu veux**.',
    'Last game of the course, done. **Everything you learned, one board.**':
      'Dernière partie du cours, c’est fait. **Tout ce que tu as appris, sur un seul échiquier.**',
    'Last game before graduation. Make it count.':
      'Dernière partie avant l’examen final. Fais qu’elle compte.',
    'Ben and Lara warned you about me, right?':
      'Ben et Lara t’ont prévenu à mon sujet, non ?',
    "Slow cooking. I'm in no hurry.": 'Cuisson lente. Je ne suis pas pressé.',
    'Every piece has a job. Some of yours look unemployed.':
      'Chaque pièce a un travail. Certaines des tiennes ont l’air au chômage.',
    'Good move. I saw it too.': 'Bon coup. Je l’avais vu aussi.',
    'One loose pawn is all I need.':
      'Un seul pion faible, c’est tout ce qu’il me faut.',
    "You're still here. Respect.": 'Tu es toujours là. Respect.',
    "I've tasted that plan before.": 'J’ai déjà goûté à ce plan.',
    "Patience. That's the whole recipe.":
      'La patience. C’est toute la recette.',
    'Show me what this course taught you.':
      'Montre-moi ce que ce cours t’a appris.',
  },
  'l3-d25-backward-pawn': {
    'The Backward Pawn': 'Le pion arriéré',
    'Lesson complete.': 'Leçon terminée.',
    "A backward pawn can only be defended by pieces, and pieces get traded or outnumbered. **Attack it, or sit on the square in front of it.** And if it's yours, get rid of it before it's permanent.":
      'Un pion arriéré ne peut être défendu que par des pièces, et les pièces finissent échangées ou en infériorité. **Attaque-le, ou installe-toi sur la case devant lui.** Et si c’est le tien, débarrasse-t’en avant qu’il devienne permanent.',
    'The weakest pawn': 'Le pion le plus faible',
    'The backward pawn is the weakest pawn in any structure. **It fell behind its neighbors, and no pawn can ever defend it again.** You created one in the last lesson. Your pieces now have two jobs:':
      'Le pion arriéré est le pion le plus faible de toute structure. **Il est resté derrière ses voisins, et aucun pion ne pourra plus jamais le défendre.** Tu en as créé un dans la dernière leçon. Tes pièces ont maintenant deux missions :',
    'The backward pawn **fell behind its neighbors.** No pawn can ever come back to defend it.':
      'Le pion arriéré **est resté derrière ses voisins.** Aucun pion ne peut revenir le défendre.',
    'Your pieces get two jobs: **sit on the square in front of it**, or **attack the pawn itself.**':
      'Tes pièces ont deux missions : **s’installer sur la case devant lui**, ou **attaquer le pion lui-même.**',
    'Got one yourself? **Get rid of it before it sticks.**':
      'Tu en as un toi-même ? **Débarrasse-t’en avant qu’il ne s’installe.**',
    'Go!': 'C’est parti !',
    'Remember me?': 'Tu te souviens de moi ?',
    "**This is where the minority attack left off.** The pawn on c6 can never be defended by another pawn again. **That's a backward pawn.** Now put it to work.":
      '**C’est là que l’attaque de minorité s’est arrêtée.** Le pion c6 ne pourra plus jamais être défendu par un autre pion. **C’est un pion arriéré.** Maintenant, exploite-le.',
    'BACKWARD PAWN': 'PION ARRIÉRÉ',
    'Aim at it': 'Vise-le',
    '**Point your pieces at the weakness.** Find the move.':
      '**Pointe tes pièces sur la faiblesse.** Trouve le coup.',
    '**Which file has the weak pawn on it?** Put a rook there.':
      '**Sur quelle colonne se trouve le pion faible ?** Mets une tour dessus.',
    '**Look at the c-file.** Which piece belongs there, aimed at the weak pawn?':
      '**Regarde la colonne c.** Quelle pièce doit s’y trouver, pointée sur le pion faible ?',
    '**Rc1.** The rook joins the c-file and c6 is under pressure. **Job one against a backward pawn: attack it directly.** Either rook works.':
      '**Rc1.** La tour rejoint la colonne c et c6 est sous pression. **Première mission contre un pion arriéré : l’attaquer directement.** Les deux tours conviennent.',
    'Find it': 'Trouve-le',
    "**Tap Black's backward pawn.** The one no other pawn can ever defend.":
      '**Touche le pion arriéré noir.** Celui qu’aucun autre pion ne pourra jamais défendre.',
    'Not that one. **Which black pawn has no pawn beside it that could come back to defend it?**':
      'Pas celui-là. **Quel pion noir n’a à côté de lui aucun pion capable de revenir le défendre ?**',
    "It's **d6**.": 'C’est **d6**.',
    "**d6.** There's no c-pawn, and the e-pawn already went past it to e5. **Backward pawn.**":
      '**d6.** Il n’y a pas de pion c, et le pion e l’a déjà dépassé jusqu’en e5. **Pion arriéré.**',
    'Hit it': 'Frappe-le',
    "**Only pieces can guard d6 now.** Black's bishop on e7 does the job. **Find the move that hits d6.**":
      '**Seules des pièces peuvent protéger d6 maintenant.** Le fou noir e7 s’en charge. **Trouve le coup qui attaque d6.**',
    DEFENDER: 'DÉFENSEUR',
    '**Your dark-squared bishop on c1.** Which diagonal runs through d6 and e7?':
      '**Ton fou de cases noires en c1.** Quelle diagonale passe par d6 et e7 ?',
    '**Think diagonals.** Which piece can line up on d6 and the bishop behind it?':
      '**Pense diagonales.** Quelle pièce peut s’aligner sur d6 et le fou derrière ?',
    '**Ba3!** Now d6 is attacked, and **only the bishop on e7 holds it.** Trade that bishop off and the pawn falls.':
      '**Ba3 !** Maintenant, d6 est attaqué, et **seul le fou e7 le tient.** Échange ce fou et le pion tombe.',
    'Create one': 'Crées-en un',
    '**Capture on c5, and leave Black with a backward pawn.**':
      '**Prends en c5, et laisse les Noirs avec un pion arriéré.**',
    BACKWARD: 'ARRIÉRÉ',
    "dxc5? **That lets Black off the hook.** Black doesn't have to take back, and your d4 pawn is gone. **Take with the rook.**":
      'dxc5 ? **Ça libère les Noirs.** Ils n’ont pas à reprendre, et ton pion d4 a disparu. **Prends avec la tour.**',
    '**Capture on c5 with the rook.**': '**Prends en c5 avec la tour.**',
    '**Capture on c5.** Which piece should take?':
      '**Prends en c5.** Quelle pièce doit prendre ?',
    "**Rxc5!** A pawn up. Black answers Qc7, since Qxc5 dxc5 would cost the queen. **And c6 is backward:** no b-pawn, and the d5 pawn can't come back to defend it.":
      '**Rxc5 !** Un pion de plus. Les Noirs répondent Qc7, puisque Qxc5 dxc5 coûterait la dame. **Et c6 est arriéré :** pas de pion b, et le pion d5 ne peut pas revenir le défendre.',
    "**Now you're Black.** Tap your own pawn that's about to become a problem.":
      '**Maintenant, tu as les Noirs.** Touche ton propre pion qui est sur le point de devenir un problème.',
    '**Look at your own pawns.** Which one has no pawn beside it that could ever defend it?':
      '**Regarde tes propres pions.** Lequel n’a à côté de lui aucun pion capable de le défendre un jour ?',
    'YOUR BACKWARD PAWN': 'TON PION ARRIÉRÉ',
    "**d6.** No c-pawn, your knight is on c6, and e5 already went past it. **Unless you act now, it's weak for good.**":
      '**d6.** Pas de pion c, ton cavalier est en c6, et e5 l’a déjà dépassé. **Si tu n’agis pas maintenant, il sera faible pour de bon.**',
    'Fix it': 'Répare-le',
    "**You move first.** A backward pawn you still control doesn't have to stay backward. **Get rid of the weakness.**":
      '**Tu joues en premier.** Un pion arriéré que tu contrôles encore n’a pas à rester arriéré. **Débarrasse-toi de la faiblesse.**',
    '**The pawn on d6 can still move.** Can it just go forward?':
      '**Le pion d6 peut encore bouger.** Peut-il simplement avancer ?',
    '**The pawn itself can still move.** Push it.':
      '**Le pion lui-même peut encore bouger.** Pousse-le.',
    "**d5!** It isn't backward anymore. **It traded its weakness for activity**, while it still had the chance. One more move and White could have clamped down on d6.":
      '**d5 !** Il n’est plus arriéré. **Il a échangé sa faiblesse contre de l’activité**, tant qu’il en avait encore l’occasion. Un coup de plus et les Blancs auraient pu bloquer d6.',
    Capture: 'Prends',
    "**Black's knight sits deep in your position on d4.** Take it.":
      '**Le cavalier noir est enfoncé dans ta position, en d4.** Prends-le.',
    '**A pawn can take on d4.**': '**Un pion peut prendre en d4.**',
    '**Something of Black’s sits on d4. What can take it?**':
      '**Une pièce noire se trouve en d4. Qu’est-ce qui peut la prendre ?**',
    "h6. A waiting move. **It doesn't change what just happened on the queenside.**":
      'h6. Un coup d’attente. **Ça ne change rien à ce qui vient de se passer à l’aile dame.**',
    '**cxd4.** And the c-file just opened for your rook.':
      '**cxd4.** Et la colonne c vient de s’ouvrir pour ta tour.',
    "**Which of Black's pawns is backward now?** Tap it.":
      '**Quel pion noir est arriéré maintenant ?** Touche-le.',
    '**Check the b-file and the d-file.** Which black pawn has both neighbors ahead of it?':
      '**Regarde la colonne b et la colonne d.** Quel pion noir a ses deux voisins devant lui ?',
    "It's **c7**.": 'C’est **c7**.',
    '**c7.** The b-pawn is already on b5 and the d-pawn on d5, both ahead of it. **No pawn can ever defend c7.**':
      '**c7.** Le pion b est déjà en b5 et le pion d en d5, tous deux devant lui. **Aucun pion ne pourra jamais défendre c7.**',
    'Double up': 'Double',
    '**You already have a rook on the open c-file.** Now double up.':
      '**Tu as déjà une tour sur la colonne c ouverte.** Maintenant, double.',
    "That's the rook already on the file. **Bring the e3 rook over and double up.**":
      'C’est la tour qui est déjà sur la colonne. **Amène la tour e3 et double.**',
    '**Your e3 rook can reach the c-file too.**':
      '**Ta tour e3 peut aussi atteindre la colonne c.**',
    '**A second rook on the c-file.** Which rook gets there, and where?':
      '**Une deuxième tour sur la colonne c.** Quelle tour y arrive, et où ?',
    '**Rec3!** Two rooks on the open file, both aimed at c7. **Job two: pile on until it falls.**':
      '**Rec3 !** Deux tours sur la colonne ouverte, toutes deux pointées sur c7. **Deuxième mission : empiler jusqu’à ce qu’il tombe.**',
  },
  'l3-d26-interference': {
    Interference: 'L’interception',
    'Lesson complete.': 'Leçon terminée.',
    'A defender only works while its line is open. **Drop anything onto that line, even a piece you expect to lose, and the defense is gone.** Sometimes it wins material. Sometimes the game.':
      'Un défenseur ne fonctionne que tant que sa ligne est ouverte. **Pose n’importe quoi sur cette ligne, même une pièce que tu t’attends à perdre, et la défense disparaît.** Parfois, ça gagne du matériel. Parfois, la partie.',
    'Block the line': 'Coupe la ligne',
    'A defender only works while **its line stays open**.':
      'Un défenseur ne fonctionne que tant que **sa ligne reste ouverte**.',
    'A defender only works while **its line stays open**. A file, a rank, a diagonal.':
      'Un défenseur ne fonctionne que tant que **sa ligne reste ouverte**. Une colonne, une rangée, une diagonale.',
    "**Drop any piece onto that line**, even one you'll lose, and the defense is gone.":
      '**Pose n’importe quelle pièce sur cette ligne**, même une que tu vas perdre, et la défense disparaît.',
    'Go!': 'C’est parti !',
    'Jakovenko vs Nepomniachtchi, 2011': 'Jakovenko vs Nepomniachtchi, 2011',
    "**White's queen eyes g8.** It only needs support there to mate. And look at Black's bishop on e7: **only the queen on e5 defends it, along the e-file.**":
      '**La dame blanche vise g8.** Il ne lui manque qu’un soutien là-bas pour mater. Et regarde le fou noir e7 : **seule la dame e5 le défend, par la colonne e.**',
    'MATE SQUARE': 'CASE DE MAT',
    PRIZE: 'BUTIN',
    'Be6!!': 'Be6 !!',
    '**Be6!!** Two jobs at once. **It supports Qg8#**, and it lands on the e-file, **cutting the queen off from the bishop on e7.**':
      '**Be6 !!** Deux missions à la fois. **Il soutient Qg8#**, et il se pose sur la colonne e, **coupant la dame du fou e7.**',
    'BLOCKS THE E-FILE': 'COUPE LA COLONNE E',
    'If the bishop runs': 'Si le fou s’enfuit',
    'Move the e7 bishop to any square, **and Qg8# lands anyway.** Black needs something that stops the mate itself.':
      'Déplace le fou e7 sur n’importe quelle case, **et Qg8# tombe quand même.** Les Noirs ont besoin de quelque chose qui arrête le mat lui-même.',
    MATE: 'MAT',
    'Qxe6 Qxe6': 'Qxe6 Qxe6',
    "**Qxe6, Qxe6.** Taking the bishop doesn't help: White's queen was watching e6 too, and **the bishop on e7 still hangs.** Black's best try, Qg7, loses as well.":
      '**Qxe6, Qxe6.** Prendre le fou n’aide pas : la dame blanche surveillait aussi e6, et **le fou e7 reste en prise.** La meilleure tentative des Noirs, Qg7, perd aussi.',
    'Fink vs Alekhine, 1932': 'Fink vs Alekhine, 1932',
    'Now you find it': 'À toi de trouver',
    'Real games. **Find the move that blocks the line.** Hints are there if you need them.':
      'De vraies parties. **Trouve le coup qui coupe la ligne.** Les indices sont là si tu en as besoin.',
    "Let's go": 'C’est parti',
    "**Black to move.** White's queen on a6 defends something far away. **Cut that line.**":
      '**Les Noirs jouent.** La dame blanche a6 défend quelque chose de loin. **Coupe cette ligne.**',
    '**The queen on a6 guards e2 along one diagonal.** Put a piece in the middle of it.':
      '**La dame a6 protège e2 par une diagonale.** Pose une pièce au milieu.',
    '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?':
      '**Regarde la diagonale a6-e2.** Que peux-tu poser juste au milieu ?',
    'Qxb5. White takes the bishop.': 'Qxb5. Les Blancs prennent le fou.',
    '**Take back on b5 with the rook.**': '**Reprends en b5 avec la tour.**',
    '**Recapture on b5.**': '**Reprends en b5.**',
    'axb5. White takes back too.': 'axb5. Les Blancs reprennent aussi.',
    '**e2 has no defender now.**': '**e2 n’a plus de défenseur.**',
    '**Your queen sees e2.**': '**Ta dame voit e2.**',
    "**Bb5!!** Right onto the a6-e2 diagonal. **The queen can't see e2 anymore.**":
      '**Bb5 !!** En plein sur la diagonale a6-e2. **La dame ne voit plus e2.**',
    '**Rxb5.** One piece for another so far.':
      '**Rxb5.** Une pièce contre une autre, pour l’instant.',
    "**Qxe2#.** And Qa5 instead of Qxb5 gets mated the same way. **White's only way out was giving up the queen**, so White resigned.":
      '**Qxe2#.** Et Qa5 au lieu de Qxb5 se fait mater de la même façon. **La seule issue des Blancs était de lâcher la dame**, alors les Blancs ont abandonné.',
    'Maroczy vs Vidmar, 1922': 'Maroczy vs Vidmar, 1922',
    '**White to move.** Three black pieces guard e7. **Find the move that blocks their defense of f7.**':
      '**Les Blancs jouent.** Trois pièces noires protègent e7. **Trouve le coup qui coupe leur défense de f7.**',
    '**Put a rook on e7 anyway.** Whatever takes it blocks the defense of f7.':
      '**Pose quand même une tour en e7.** Ce qui la prend coupe la défense de f7.',
    'TRIPLE DEFENDED': 'TRIPLEMENT DÉFENDUE',
    '**Look at e7.** Three pieces guard it. What happens if one of them has to take there?':
      '**Regarde e7.** Trois pièces la protègent. Que se passe-t-il si l’une d’elles doit prendre là ?',
    'Qxe7. **The queen takes, and now she blocks her own defense of f7.**':
      'Qxe7. **La dame prend, et maintenant elle coupe sa propre défense de f7.**',
    '**Queen check on the diagonal to the king.**':
      '**Échec de la dame sur la diagonale du roi.**',
    '**Check the king with your queen.**':
      '**Fais échec au roi avec ta dame.**',
    'Qf7, the only block.': 'Qf7, la seule interposition.',
    '**Take on f7.**': '**Prends en f7.**',
    '**One more capture finishes it.**': '**Une prise de plus conclut.**',
    '**Re7!!** Right into three defenders.':
      '**Re7 !!** En plein milieu de trois défenseurs.',
    '**Qd5+.** Check, and the queen has to come back to block.':
      '**Qd5+.** Échec, et la dame doit revenir s’interposer.',
    "**Qxf7#.** Whatever takes on e7 blocks Black's own defense: **Bxe7 or Nxe7 allow Qf7# at once.** Only Ne5 avoided mate, and Rxd7 still won the queen.":
      '**Qxf7#.** Ce qui prend en e7 coupe la propre défense noire : **Bxe7 ou Nxe7 permettent Qf7# tout de suite.** Seul Ne5 évitait le mat, et Rxd7 gagnait quand même la dame.',
    'The hardest one': 'Le plus difficile',
    "**White to move.** Black's queen on c5 looks safe: **the rook on c7 guards it down the c-file.** Fix that.":
      '**Les Blancs jouent.** La dame noire c5 a l’air en sécurité : **la tour c7 la protège par la colonne c.** Règle ça.',
    '**A check that lands on the c-file.** Between the rook and the queen.':
      '**Un échec qui tombe sur la colonne c.** Entre la tour et la dame.',
    '**The queen is guarded only along the c-file.** What can land on c6, with check?':
      '**La dame n’est protégée que par la colonne c.** Qu’est-ce qui peut tomber en c6, avec échec ?',
    "bxc6. **Black's own pawn now blocks the rook's view of c5.**":
      'bxc6. **Le propre pion noir bouche maintenant la vue de la tour sur c5.**',
    'BLOCKS THE C-FILE': 'COUPE LA COLONNE C',
    '**The queen on c5 has no defender now.**':
      '**La dame c5 n’a plus de défenseur.**',
    '**Take the queen.**': '**Prends la dame.**',
    '**Nc6+!** Check, and the knight sits right on the c-file.':
      '**Nc6+ !** Échec, et le cavalier se pose en plein sur la colonne c.',
    "**Qxc5.** A knight for a queen. **Black's own recapture blocked its own defense.** A king move instead loses the queen the same way.":
      '**Qxc5.** Un cavalier contre une dame. **La propre reprise des Noirs a coupé leur défense.** Un coup de roi à la place perd la dame de la même façon.',
    'Two more': 'Encore deux',
    '**Two more positions.** Same idea: find the square that cuts the line.':
      '**Encore deux positions.** Même idée : trouve la case qui coupe la ligne.',
    "**White to move.** Black's rook on a8 guards the queen on d8 along the back rank. **Cut that line.**":
      '**Les Blancs jouent.** La tour noire a8 protège la dame d8 par la dernière rangée. **Coupe cette ligne.**',
    '**Drop a piece between a8 and d8.** Your bishop can get there.':
      '**Pose une pièce entre a8 et d8.** Ton fou peut y aller.',
    '**Look at the back rank.** What guards the queen on d8, and how can you block it?':
      '**Regarde la dernière rangée.** Qu’est-ce qui protège la dame d8, et comment peux-tu le bloquer ?',
    'Rxb8. The rook takes the bishop.': 'Rxb8. La tour prend le fou.',
    '**Take back on b8 with the queen.**': '**Reprends en b8 avec la dame.**',
    '**Recapture on b8.**': '**Reprends en b8.**',
    '**Bb8!** Right between the rook and the queen.':
      '**Bb8 !** Juste entre la tour et la dame.',
    '**Qxb8.** A bishop for a rook, and **your queen now hits d8.** Black loses more material.':
      '**Qxb8.** Un fou contre une tour, et **ta dame attaque maintenant d8.** Les Noirs perdent encore du matériel.',
    'The last one': 'Le dernier',
    "**Black to move.** White's queen on h5 guards the rook on d1 along one diagonal. **Cut it, with check.**":
      '**Les Noirs jouent.** La dame blanche h5 protège la tour d1 par une diagonale. **Coupe-la, avec échec.**',
    '**A knight check that lands on the h5-d1 diagonal.**':
      '**Un échec de cavalier qui tombe sur la diagonale h5-d1.**',
    '**Look at the h5-d1 diagonal.** What can you drop on it, with check?':
      '**Regarde la diagonale h5-d1.** Que peux-tu y poser, avec échec ?',
    'Qxf3. White takes with the queen. **gxf3 runs into Qxd1+.**':
      'Qxf3. Les Blancs prennent avec la dame. **gxf3 se heurte à Qxd1+.**',
    '**Your rook sees f3.**': '**Ta tour voit f3.**',
    '**Nf3+!** Check, and the knight sits right on the diagonal.':
      '**Nf3+ !** Échec, et le cavalier se pose en plein sur la diagonale.',
    '**Rxf3.** A knight for a queen. And if White had taken with the pawn, **Qxd1+ and the d-pawn queens.**':
      '**Rxf3.** Un cavalier contre une dame. Et si les Blancs avaient pris avec le pion, **Qxd1+ et le pion d va à dame.**',
  },
  'l3-d27-greco-mate': {
    "Greco's Mate": 'Le mat de Greco',
    'Lesson complete.': 'Leçon terminée.',
    "Greco's mate: **a king behind its own pawns is only as safe as the squares they leave open.** Own the diagonal, open the file, and the king's own pawns do the rest.":
      'Le mat de Greco : **un roi derrière ses propres pions n’est pas plus en sécurité que les cases qu’ils laissent ouvertes.** Prends la diagonale, ouvre la colonne, et les propres pions du roi font le reste.',
    'The pawn shelter trap': 'Le piège de l’abri de pions',
    'Castled kings feel safe behind their pawns. **Until the pawns become the trap.**':
      'Les rois roqués se sentent à l’abri derrière leurs pions. **Jusqu’à ce que les pions deviennent le piège.**',
    'The bishop already owns the diagonal to g8. **The rook swings to the open h-file: Rh3+.**':
      'Le fou tient déjà la diagonale vers g8. **La tour bascule sur la colonne h ouverte : Rh3+.**',
    "**Qh4** is the only block. **Rxh4#.** The king's own g7 pawn leaves it nowhere to go.":
      '**Qh4** est la seule interposition. **Rxh4#.** Le propre pion g7 du roi ne lui laisse aucune issue.',
    Start: 'Commencer',
    MATE: 'MAT',
    'The pattern': 'Le motif',
    "**The bishop covers g8. The h-file is open.** One move ends it: **Rxh5#.** g8 is covered, g7 is the king's own pawn, and the rook covers h7.":
      '**Le fou couvre g8. La colonne h est ouverte.** Un seul coup conclut : **Rxh5#.** g8 est couverte, g7 est un pion du roi lui-même, et la tour couvre h7.',
    COVERED: 'CONTRÔLÉE',
    'OWN PAWN': 'SON PION',
    'Mate in 2': 'Mat en 2',
    'Now you find it': 'À toi de trouver',
    '**Each one ends only when the mate lands.** Hints are there if you need them.':
      '**Chacun ne se termine que quand le mat tombe.** Les indices sont là si tu en as besoin.',
    "Let's go": 'C’est parti',
    "**White to move. Mate in 2.** The king's own pawns are the trap. **Drag the king out first.**":
      '**Les Blancs jouent. Mat en 2.** Les propres pions du roi sont le piège. **Fais d’abord sortir le roi.**',
    '**A queen check right next to the king.** The king has to take.':
      '**Un échec de dame juste à côté du roi.** Le roi doit prendre.',
    'Not forcing. **Find a queen check next to the king.**':
      'Pas forçant. **Trouve un échec de dame à côté du roi.**',
    'Kxh7, the only legal move.': 'Kxh7, le seul coup légal.',
    '**Move the bishop off h5 and the rook on h1 gives check.** Where does the bishop go?':
      '**Retire le fou de h5 et la tour h1 fait échec.** Où va le fou ?',
    '**Move the bishop. Open the h-file for the rook.**':
      '**Bouge le fou. Ouvre la colonne h pour la tour.**',
    '**Qh7+!** A queen sacrifice. **The king has to take.**':
      '**Qh7+ !** Un sacrifice de dame. **Le roi doit prendre.**',
    '**Bxf7#.** The bishop steps off the h-file, **the rook on h1 gives check**, and the bishop on f7 covers g6 and g8.':
      '**Bxf7#.** Le fou quitte la colonne h, **la tour h1 fait échec**, et le fou f7 couvre g6 et g8.',
    'Mate in 3': 'Mat en 3',
    '**Black to move.** Your queen does more given away than kept. **Take on g3.**':
      '**Les Noirs jouent.** Ta dame fait plus de travail sacrifiée que gardée. **Prends en g3.**',
    "**Take the rook on g3.** It's defended. Take it anyway.":
      '**Prends la tour g3.** Elle est défendue. Prends-la quand même.',
    '**Look at what your queen can take on the g-file.**':
      '**Regarde ce que ta dame peut prendre sur la colonne g.**',
    'fxg3. White takes the queen.': 'fxg3. Les Blancs prennent la dame.',
    '**Your bishop on h6 has a check.**': '**Ton fou h6 a un échec.**',
    '**Check the king with your bishop.**':
      '**Fais échec au roi avec ton fou.**',
    '**The king has two squares.** Both lose.':
      '**Le roi a deux cases.** Les deux perdent.',
    '**The rook on d6 swings to the h-file.**':
      '**La tour d6 bascule sur la colonne h.**',
    '**Bring the d6 rook to the h-file.**':
      '**Amène la tour d6 sur la colonne h.**',
    '**Qxg3!** The queen for a rook. **There is more coming.**':
      '**Qxg3 !** La dame contre une tour. **Ce n’est pas fini.**',
    '**Be3+!** Check, and the bishop covers g1.':
      '**Be3+ !** Échec, et le fou couvre g1.',
    "**Rh6#.** The rook comes down the h-file, your bishop covers the escape square, **and White's own g-pawns block the rest.**":
      '**Rh6#.** La tour descend la colonne h, ton fou couvre la case de fuite, **et les propres pions g des Blancs bloquent le reste.**',
    'The quiet move': 'Le coup tranquille',
    '**Black to move.** Not a one-shot mate. **A knight check, then a quiet move that makes the mate unstoppable.**':
      '**Les Noirs jouent.** Ce n’est pas un mat en un coup. **Un échec de cavalier, puis un coup tranquille qui rend le mat imparable.**',
    '**A knight check first.** White has only one answer.':
      '**D’abord un échec de cavalier.** Les Blancs n’ont qu’une réponse.',
    KING: 'ROI',
    '**Look for a knight check first.**':
      '**Cherche d’abord un échec de cavalier.**',
    'axb3, the only legal move.': 'axb3, le seul coup légal.',
    '**No check, no capture.** A quiet pawn move that clears the 6th rank for your rook.':
      '**Pas d’échec, pas de prise.** Un coup de pion tranquille qui dégage la 6e rangée pour ta tour.',
    "**This one isn't a check.** Clear the 6th rank for your rook.":
      '**Celui-ci n’est pas un échec.** Dégage la 6e rangée pour ta tour.',
    '**White can play anything.** Ra6 is coming no matter what.':
      '**Les Blancs peuvent jouer n’importe quoi.** Ra6 arrive quoi qu’il arrive.',
    '**The rook all the way across the 6th rank.**':
      '**La tour traverse toute la 6e rangée.**',
    '**Bring the rook to the a-file.**': '**Amène la tour sur la colonne a.**',
    '**Nb3+!** Check, and the a-pawn has to take.':
      '**Nb3+ !** Échec, et le pion a doit prendre.',
    '**b5!** Quiet. **No check, no capture**, and nothing White does stops Ra6.':
      '**b5 !** Tranquille. **Pas d’échec, pas de prise**, et rien de ce que font les Blancs n’arrête Ra6.',
    "**Ra6#.** The same shape on the other side: **White's own pawn on b2 boxes the king in**, and your bishop on f5 covers b1.":
      '**Ra6#.** La même forme de l’autre côté : **le propre pion blanc b2 enferme le roi**, et ton fou f5 couvre b1.',
    'Mate in 4': 'Mat en 4',
    '**White to move. Mate in 4.** The pieces are almost there. **The queen has to go first.**':
      '**Les Blancs jouent. Mat en 4.** Les pièces y sont presque. **La dame doit partir en premier.**',
    "**A queen sacrifice with check, on the king's back rank.**":
      '**Un sacrifice de dame avec échec, sur la dernière rangée du roi.**',
    '**Look for a queen sacrifice with check.**':
      '**Cherche un sacrifice de dame avec échec.**',
    'Kxg8, the only legal move.': 'Kxg8, le seul coup légal.',
    '**Your bishop checks on the diagonal the queen just opened.**':
      '**Ton fou fait échec sur la diagonale que la dame vient d’ouvrir.**',
    '**Bishop check on the long diagonal.**':
      '**Échec de fou sur la grande diagonale.**',
    '**Swing the rook to the open h-file.**':
      '**Fais basculer la tour sur la colonne h ouverte.**',
    '**Rook to the h-file, with check.**':
      '**Tour sur la colonne h, avec échec.**',
    'Qh4, the only block.': 'Qh4, la seule interposition.',
    '**Take the blocker.**': '**Prends la pièce qui s’interpose.**',
    '**One more capture on h4.**': '**Encore une prise en h4.**',
    '**Qg8+!!** The whole queen. **The king has to take.**':
      '**Qg8+ !!** La dame entière. **Le roi doit prendre.**',
    '**Bd5+!** Now the bishop owns the diagonal to g8.':
      '**Bd5+ !** Maintenant, le fou tient la diagonale vers g8.',
    '**Rh3+!** Down the h-file.': '**Rh3+ !** Par la colonne h.',
    '**Rxh4#.** The bishop on d5 still covers g8. **The same mate as the intro**, two moves later.':
      '**Rxh4#.** Le fou d5 couvre toujours g8. **Le même mat que dans l’introduction**, deux coups plus tard.',
  },
  'l3-d28-isolated-queen-pawn': {
    'Isolated Queen Pawn': 'Le pion dame isolé',
    'Lesson complete.': 'Leçon terminée.',
    "The isolated pawn does two different jobs. **Fuel for an attack while the board is full, a target once it's empty.** Know which game you're in, and play it that way.":
      'Le pion isolé fait deux métiers différents. **Du carburant pour l’attaque tant que l’échiquier est plein, une cible une fois qu’il est vide.** Sache dans quelle partie tu es, et joue-la en conséquence.',
    'Weapon or weakness': 'Arme ou faiblesse',
    'An isolated pawn has **no pawn beside it.**':
      'Un pion isolé n’a **aucun pion à côté de lui.**',
    'An isolated pawn has **no pawn beside it.** No pawn can ever come to defend it.':
      'Un pion isolé n’a **aucun pion à côté de lui.** Aucun pion ne pourra jamais venir le défendre.',
    'Weapon or weakness? **It depends on what else is still on the board.**':
      'Arme ou faiblesse ? **Ça dépend de ce qui reste encore sur l’échiquier.**',
    'Go!': 'C’est parti !',
    'Spot it': 'Repère-le',
    "**Look at White's pawns.** Nothing on the c-file, nothing on the e-file. **d4 stands alone**, and no pawn can ever come to defend it. **That's an isolated pawn.**":
      '**Regarde les pions blancs.** Rien sur la colonne c, rien sur la colonne e. **d4 est seul**, et aucun pion ne pourra jamais venir le défendre. **C’est un pion isolé.**',
    'ISOLATED PAWN': 'PION ISOLÉ',
    'Two faces': 'Deux visages',
    "**Remember this: it cuts both ways.** Sometimes it's an advantage, sometimes a weakness. **The rest of this lesson is telling the two apart.**":
      '**Retiens ceci : ça coupe dans les deux sens.** Parfois c’est un avantage, parfois une faiblesse. **Le reste de cette leçon consiste à les distinguer.**',
    'The advantage case': 'Le cas de l’avantage',
    '**The board is still full of pieces**, and the space behind d4 fuels a real attack. Black plays a6, a quiet move. **Find the winning strike.**':
      '**L’échiquier est encore plein de pièces**, et l’espace derrière d4 nourrit une vraie attaque. Les Noirs jouent a6, un coup tranquille. **Trouve le coup gagnant.**',
    '**One black piece guards h7 alone.** Remove it.':
      '**Une seule pièce noire protège h7.** Élimine-la.',
    DEFENDER: 'DÉFENSEUR',
    "**What's guarding h7?** Remove it.":
      '**Qu’est-ce qui protège h7 ?** Élimine-le.',
    'gxf6. Taking back opens the king even more.':
      'gxf6. Reprendre ouvre encore plus le roi.',
    '**Your queen has a clear diagonal to h7.**':
      '**Ta dame a une diagonale libre jusqu’en h7.**',
    '**h7 just lost its guard.**': '**h7 vient de perdre son protecteur.**',
    '**Bxf6!** The knight was the only guard on h7.':
      '**Bxf6 !** Le cavalier était le seul protecteur de h7.',
    "**Qxh7#.** Lots of pieces and a target: **the isolated pawn gave you the space to set this up.** Black's best try was g6, and it still loses.":
      '**Qxh7#.** Beaucoup de pièces et une cible : **le pion isolé t’a donné l’espace pour monter ça.** La meilleure tentative des Noirs était g6, et elle perd quand même.',
    'Quick check': 'Petite vérification',
    '**With this many pieces on the board**, what should the side with the isolated pawn do?':
      '**Avec autant de pièces sur l’échiquier**, que doit faire le camp qui a le pion isolé ?',
    'Keep the pieces on and attack': 'Garder les pièces et attaquer',
    'Trade pieces as fast as possible':
      'Échanger les pièces le plus vite possible',
    "**Don't trade, attack.** More pieces, more ways to use the space the pawn gives you.":
      '**N’échange pas, attaque.** Plus de pièces, plus de façons d’utiliser l’espace que te donne le pion.',
    '**Other way around.** With this many pieces on, trading just hands the advantage away. **Keep them and come forward.**':
      '**C’est l’inverse.** Avec autant de pièces sur l’échiquier, échanger ne fait que donner l’avantage. **Garde-les et avance.**',
    'The weakness case': 'Le cas de la faiblesse',
    '**Now the other face.** Most pieces are gone. **No attack left**, and d4 is just a target the opponent can lean on, with no counterplay to worry about.':
      '**Maintenant, l’autre visage.** La plupart des pièces ont disparu. **Plus d’attaque possible**, et d4 n’est qu’une cible sur laquelle l’adversaire peut peser, sans contre-jeu à craindre.',
    "ALL THAT'S LEFT": 'C’EST TOUT CE QUI RESTE',
    TARGET: 'CIBLE',
    '**Nd5.** The knight parks right in front of the isolated pawn, **on a square no white pawn can ever attack.** From here Black leans on d4 and waits.':
      '**Nd5.** Le cavalier s’installe juste devant le pion isolé, **sur une case qu’aucun pion blanc ne pourra jamais attaquer.** D’ici, les Noirs pèsent sur d4 et attendent.',
    BLOCKADE: 'BLOCUS',
    '**So when does the isolated pawn become a real weakness?**':
      '**Alors, quand le pion isolé devient-il une vraie faiblesse ?**',
    'In a simple position, most pieces traded':
      'Dans une position simple, avec la plupart des pièces échangées',
    'In a complex position, full of pieces':
      'Dans une position complexe, pleine de pièces',
    "**Right: simple positions.** No attack to make up for the weakness. **Lots of pieces: keep them and attack. Pieces gone: it's a target.**":
      '**Exact : dans les positions simples.** Aucune attaque pour compenser la faiblesse. **Beaucoup de pièces : garde-les et attaque. Plus de pièces : c’est une cible.**',
    "**The other way around.** Full of pieces, the isolated pawn's side is the dangerous one. **Simplified, it's just a target.**":
      '**C’est l’inverse.** Avec un échiquier plein, c’est le camp du pion isolé qui est dangereux. **Une fois simplifié, ce n’est qu’une cible.**',
    'Your turn': 'À toi',
    'One more test': 'Un test de plus',
    "**You've seen this attacking idea once already.** Now find it yourself.":
      '**Tu as déjà vu cette idée d’attaque une fois.** Maintenant, trouve-la toi-même.',
    "Let's go": 'C’est parti',
    '**White to move.** Find the move that sets up the attack on h7.':
      '**Les Blancs jouent.** Trouve le coup qui prépare l’attaque sur h7.',
    '**Pin the knight on f6.** It is the only guard of h7.':
      '**Cloue le cavalier f6.** C’est le seul protecteur de h7.',
    '**Not that one.** Which bishop move puts pressure on the f6 knight, the guard of h7?':
      '**Pas celui-là.** Quel coup de fou met la pression sur le cavalier f6, le protecteur de h7 ?',
    'h6. Black asks the bishop what it wants.':
      'h6. Les Noirs demandent au fou ce qu’il veut.',
    '**Remove the defender of h7.**': '**Élimine le défenseur de h7.**',
    '**Take the piece that guards h7.**': '**Prends la pièce qui protège h7.**',
    'Bxf6. Black takes back.': 'Bxf6. Les Noirs reprennent.',
    '**h7 has no guard left.**': '**h7 n’a plus de protecteur.**',
    '**Bg5!** Same idea as before: pin the knight and aim at h7.':
      '**Bg5 !** La même idée qu’avant : cloue le cavalier et vise h7.',
    '**Bxf6!** The guard of h7 is gone.':
      '**Bxf6 !** Le protecteur de h7 a disparu.',
    '**Qh7#. Well found.** Same pattern as the lesson: **remove the guard of h7, then mate.**':
      '**Qh7#. Bien trouvé.** Le même motif que dans la leçon : **élimine le protecteur de h7, puis mate.**',
  },
  'l3-d29-two-bishops-mate': {
    'Two Bishops Mate': 'Le mat des deux fous',
    'Lesson complete.': 'Leçon terminée.',
    'Two bishops mate every time, **but only with your king doing real work**, and only in a corner, never just the edge. **Build the fence, bring the king up, finish it there.**':
      'Deux fous matent à tous les coups, **mais seulement si ton roi fait un vrai travail**, et seulement dans un coin, jamais simplement au bord. **Construis la clôture, fais monter le roi, conclus là.**',
    'Into the corner': 'Dans le coin',
    'Two bishops vs. a lone king': 'Deux fous contre un roi seul',
    "Two bishops always mate a lone king. **They can't do it alone.** Watch for three pictures:":
      'Deux fous matent toujours un roi seul. **Ils ne peuvent pas le faire seuls.** Retiens trois images :',
    '**Your king joins the fight.**': '**Ton roi rejoint le combat.**',
    "**The bishops build a fence** the king can't cross.":
      '**Les fous construisent une clôture** que le roi ne peut pas franchir.',
    '**Only a corner finishes it.** Not just any edge.':
      '**Seul un coin permet de conclure.** Pas n’importe quel bord.',
    'Start!': 'C’est parti !',
    'Play each move as it shows up. **Drag it, or tap it below.**':
      'Joue chaque coup quand il apparaît. **Fais-le glisser, ou touche-le en dessous.**',
    "We're learning this exact mate right now. **Follow along**, and once you've got the pattern, add your own flair.":
      'On apprend exactement ce mat maintenant. **Suis le déroulé**, et une fois que tu as le motif, ajoute ta touche personnelle.',
    'Two bishops': 'Deux fous',
    '**Bf2.** A small repositioning move. This bishop is getting ready to join the fence.':
      '**Bf2.** Un petit coup de replacement. Ce fou se prépare à rejoindre la clôture.',
    'Kd7. The lone king has one job: **stay central and free as long as it can.**':
      'Kd7. Le roi seul n’a qu’une mission : **rester central et libre aussi longtemps que possible.**',
    '**Bring your king forward.**': '**Avance ton roi.**',
    'The king joins the fight': 'Le roi rejoint le combat',
    'Two bishops alone **can never** force mate. **Your own king has to walk forward** and do real work: cover squares, cut off escapes, stand next to the enemy king at the finish.':
      'Deux fous seuls ne peuvent **jamais** forcer le mat. **Ton propre roi doit avancer** et faire un vrai travail : couvrir des cases, couper des fuites, se placer à côté du roi adverse à la fin.',
    'Got it!': 'Compris !',
    '**Kd5.** The king comes forward. **From here on it works as hard as the bishops.**':
      '**Kd5.** Le roi avance. **À partir d’ici, il travaille autant que les fous.**',
    '**Kd6.** Keep marching.': '**Kd6.** Continue d’avancer.',
    'Kd8. Still looking for room.': 'Kd8. Il cherche encore de la place.',
    "Ke8. **It's running out of central squares.**":
      'Ke8. **Il manque de cases centrales.**',
    '**Build the fence**, then walk the king up behind it.':
      '**Construis la clôture**, puis fais monter le roi derrière elle.',
    'The bishop fence': 'La clôture des fous',
    "One bishop on light squares, one on dark, side by side: **together they build a wall the king can't step through.** Push that wall forward one step at a time and the king's space keeps shrinking.":
      'Un fou sur les cases blanches, un sur les noires, côte à côte : **ensemble, ils forment un mur que le roi ne peut pas traverser.** Pousse ce mur d’un pas à la fois et l’espace du roi ne cesse de se réduire.',
    FENCE: 'CLÔTURE',
    '**Bh4.** Both bishops now cut off the kingside. **That is where this king gets trapped.**':
      '**Bh4.** Les deux fous coupent maintenant l’aile roi. **C’est là que ce roi va se faire piéger.**',
    '**Ke5.** The king closes the distance.':
      '**Ke5.** Le roi réduit la distance.',
    '**Kf6.** Right behind the fence.': '**Kf6.** Juste derrière la clôture.',
    '**Kg6.** Close enough to help finish it.':
      '**Kg6.** Assez près pour aider à conclure.',
    'Kf7. Trying for the center. **The fence already closes it off.**':
      'Kf7. Il tente de rejoindre le centre. **La clôture le lui ferme déjà.**',
    'Kg8. Pushed toward the corner.': 'Kg8. Repoussé vers le coin.',
    'Kf8. Shuffling along the back rank.':
      'Kf8. Des allers-retours sur la dernière rangée.',
    'Kg8. **Stuck on the back rank, one corner away.**':
      'Kg8. **Coincé sur la dernière rangée, à un pas du coin.**',
    '**Steer the king into h8**, then finish it.':
      '**Pousse le roi en h8**, puis conclus.',
    'Only a corner finishes it': 'Seul un coin permet de conclure',
    'With a rook you can mate on any edge square. **With two bishops, only in a corner.** It takes a light and a dark diagonal covering the escape squares at once, and **only a corner gives that geometry.**':
      'Avec une tour, tu peux mater sur n’importe quelle case du bord. **Avec deux fous, seulement dans un coin.** Il faut une diagonale blanche et une noire qui couvrent les cases de fuite en même temps, et **seul un coin offre cette géométrie.**',
    CORNER: 'COIN',
    '**Be7.** f8 is cut off. **Only the h8 corner is left.**':
      '**Be7.** f8 est coupée. **Il ne reste que le coin h8.**',
    '**Bg4.** The second bishop heads for the mating diagonal.':
      '**Bg4.** Le deuxième fou file vers la diagonale du mat.',
    '**Be6+!** Check, and one square left.':
      '**Be6+ !** Échec, et il reste une case.',
    'Kh8. **Exactly where this has been heading.**':
      'Kh8. **Exactement là où tout cela menait.**',
    'Kg8, the only legal square.': 'Kg8, la seule case légale.',
    'Kh8. Forced. **The net is set.**': 'Kh8. Forcé. **Le filet est tendu.**',
    '**Bf6#.** Your king covers g7 and h7, the f6 bishop gives check, **the e6 bishop covers g8.** King in, fence built, corner reached.':
      '**Bf6#.** Ton roi couvre g7 et h7, le fou f6 fait échec, **le fou e6 couvre g8.** Roi entré, clôture construite, coin atteint.',
  },
  'l3-d30-graduation-test-1': {
    'Graduation 3.0: Test 1': 'Examen final 3.0 : épreuve 1',
    'Graduation 3.0 · Test 1': 'Examen final 3.0 · Épreuve 1',
    'Graduation Test 1 of 2': 'Examen final : épreuve 1 sur 2',
    'Everything from Course 3 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.':
      'Tout le Cours 3 jusqu’ici, en un seul test. **Quinze questions**, entre jeu sur l’échiquier et quiz. Obtiens **60 %** pour passer à l’épreuve finale.',
    'Start test': 'Commencer l’examen',
    'Removing the defender': 'L’élimination du défenseur',
    "**Black to move.** White's king is the only defender of the rook on e1. **Win material.**":
      '**Les Noirs jouent.** Le roi blanc est le seul défenseur de la tour e1. **Gagne du matériel.**',
    'Not the strongest shot. **Look at what defends the e1 rook**, then at what you can throw at it.':
      'Ce n’est pas le coup le plus fort. **Regarde ce qui défend la tour e1**, puis ce que tu peux lui envoyer.',
    '**Rxe1.** Bxg2+ dragged the king away from e1. **The rook was left with no defender.**':
      '**Rxe1.** Bxg2+ a éloigné le roi de e1. **La tour s’est retrouvée sans défenseur.**',
    "Boden's mate": 'Le mat de Boden',
    "**Black to move.** Two bishops already aim at the squares around White's king. **Mate in 1.**":
      '**Les Noirs jouent.** Deux fous visent déjà les cases autour du roi blanc. **Mat en 1.**',
    'Not mate. **Count every square around the king.** One bishop already covers b1.':
      'Pas mat. **Compte chaque case autour du roi.** Un fou contrôle déjà b1.',
    "**Ba3#.** The d3 bishop covers b1, Ba3 checks from the other side. **That's Boden's mate.**":
      '**Ba3#.** Le fou d3 contrôle b1, Ba3 fait échec de l’autre côté. **C’est le mat de Boden.**',
    'The Lucena bridge': 'Le pont de Lucena',
    "**White to move. You're in check.** Escape it and win.":
      '**Les Blancs jouent. Tu es en échec.** Sors-en et gagne.',
    'That gets you out of check. **Look at what happens to the pawn** once the king steps away.':
      'Ça te sort de l’échec. **Regarde ce qui arrive au pion** quand le roi s’écarte.',
    '**Rb4!** Blocks the check and builds the bridge. **Nothing stops b8=Q now.**':
      '**Rb4 !** Pare l’échec et construit le pont. **Plus rien n’empêche b8=Q.**',
    'Good vs bad bishop': 'Bon fou contre mauvais fou',
    "Two bishops. **Which one is earning its keep:** White's on d3 or Black's on c8?":
      'Deux fous. **Lequel mérite sa place :** le blanc en d3, ou le noir en c8 ?',
    "White's bishop": 'Le fou blanc',
    "Black's bishop": 'Le fou noir',
    "Right. **White's bishop has an open road to h7.** Black's is boxed in on c8 behind its own pawns.":
      'Exact. **Le fou blanc a la voie libre jusqu’en h7.** Le noir est enfermé en c8 derrière ses propres pions.',
    "It's **White's bishop.** Its diagonal runs all the way to h7. **Black's barely has a square to go to.**":
      'C’est le **fou blanc.** Sa diagonale va jusqu’en h7. **Le noir a à peine une case où aller.**',
    BISHOP: 'FOU',
    'Trapped piece': 'Pièce piégée',
    "**White to move.** Black's rook on h4 is boxed in by pawns. **Bring the king.**":
      '**Les Blancs jouent.** La tour noire h4 est enfermée par des pions. **Fais venir le roi.**',
    '**The rook can still hold on.** Your king has to close in.':
      '**La tour peut encore tenir.** Ton roi doit se rapprocher.',
    '**Kxh4.** The rook had no safe square anywhere. **It was lost the moment your king came.**':
      '**Kxh4.** La tour n’avait aucune case sûre nulle part. **Elle était perdue dès que ton roi est arrivé.**',
    'The Philidor position': 'La position de Philidor',
    "**White to move.** Put your rook on the rank between Black's king and pawn.":
      '**Les Blancs jouent.** Place ta tour sur la rangée entre le roi noir et son pion.',
    "That doesn't block anything yet. **Which rank is between the king and the pawn?**":
      'Ça ne bloque encore rien. **Quelle rangée se trouve entre le roi et le pion ?**',
    "**Ra3!** The king can't cross that rank. **One move sets up the whole Philidor defense.**":
      '**Ra3 !** Le roi ne peut pas franchir cette rangée. **Un seul coup installe toute la défense Philidor.**',
    Outposts: 'Les avant-postes',
    'A square is a real **outpost** for your knight when...':
      'Une case est un vrai **avant-poste** pour ton cavalier quand...',
    'Enemy pawns can never attack it, and your own pawn guards it':
      'Les pions adverses ne peuvent jamais l’attaquer, et l’un de tes pions la protège',
    "It's on the opponent's half of the board":
      'Elle se trouve dans la moitié adverse de l’échiquier',
    "It's defended by two of your pieces":
      'Elle est défendue par deux de tes pièces',
    'Right. **Both have to be true:** no enemy pawn can reach it, and one of yours guards it.':
      'Exact. **Les deux doivent être vraies :** aucun pion adverse ne peut l’atteindre, et l’un des tiens la protège.',
    'An outpost needs **both**: enemy pawns can never attack it, **and one of your own pawns guards it.** Being far up the board is not enough.':
      'Un avant-poste a besoin des **deux** : les pions adverses ne peuvent jamais l’attaquer, **et l’un de tes propres pions le protège.** Être loin sur l’échiquier ne suffit pas.',
    OUTPOST: 'AVANT-POSTE',
    'Hook mate': 'Mat du crochet',
    "**Black to move. Mate in 2.** White's king is boxed in by its own pawns. **Find the check that leaves it one square.**":
      '**Les Noirs jouent. Mat en 2.** Le roi blanc est enfermé par ses propres pions. **Trouve l’échec qui ne lui laisse qu’une case.**',
    "Not quite. **Look for a knight check the king can't walk away from.**":
      'Pas tout à fait. **Cherche un échec de cavalier auquel le roi ne peut pas se soustraire.**',
    '**Rxg3#.** Nf5+ left the king one square, and **the rook took the last pawn guarding it.**':
      '**Rxg3#.** Nf5+ n’a laissé qu’une case au roi, et **la tour a pris le dernier pion qui le protégeait.**',
    'Pawn structures': 'Structures de pions',
    'What **pawn structure** is this?':
      'Quelle est cette **structure de pions** ?',
    'Doubled pawns': 'Pions doublés',
    'Tripled pawns': 'Pions triplés',
    'Double-isolated pawns': 'Pions doublés isolés',
    'Hanging pawns': 'Pions pendants',
    'Right. **Tripled pawns.** Three pawns stuck on the d-file.':
      'Exact. **Des pions triplés.** Trois pions coincés sur la colonne d.',
    "It's **tripled pawns.** Count the pawns on the d-file: **three, not two.**":
      'Ce sont des **pions triplés.** Compte les pions sur la colonne d : **trois, pas deux.**',
    'Opening principles': 'Principes d’ouverture',
    "White's queen moved **three times** before White developed. The queen was never lost. **What was the real problem?**":
      'La dame blanche a bougé **trois fois** avant que les Blancs se développent. La dame n’a jamais été perdue. **Quel était le vrai problème ?**',
    'Every queen move was a tempo that should have gone to development and king safety':
      'Chaque coup de dame était un temps qui aurait dû servir au développement et à la sécurité du roi',
    "You can't move the queen more than once before move 10":
      'On ne peut pas bouger la dame plus d’une fois avant le 10e coup',
    'A queen that moves twice always gets trapped':
      'Une dame qui bouge deux fois finit toujours piégée',
    "Right. **The problem was time.** Every extra queen move is a move another piece didn't get.":
      'Exact. **Le problème, c’était le temps.** Chaque coup de dame en plus est un coup qu’une autre pièce n’a pas eu.',
    'The cost was **tempo, not safety.** Three queen moves meant three moves that did nothing for development or the king.':
      'Le coût, c’était **du temps, pas de la sécurité.** Trois coups de dame, ce sont trois coups qui n’ont rien fait pour le développement ni pour le roi.',
    QUEEN: 'DAME',
    HOME: 'MAISON',
    Intermezzo: 'Le coup intermédiaire',
    '**Black to move.** The rooks on d8 and f8 face each other. **Before you trade, look for a check.**':
      '**Les Noirs jouent.** Les tours d8 et f8 se font face. **Avant d’échanger, cherche un échec.**',
    "Not yet. **The rook trade isn't going anywhere.** Check first, it wins something extra.":
      'Pas encore. **L’échange de tours ne va nulle part.** L’échec d’abord, il gagne quelque chose en plus.',
    '**Rxd8.** Nxf3+ took a rook with check. **Two rooks instead of one.**':
      '**Rxd8.** Nxf3+ a pris une tour avec échec. **Deux tours au lieu d’une.**',
    'Epaulette mate': 'Mat des épaulettes',
    "**White to move. Mate in 2.** Black's own rooks box the king in. **Find the queen move that forces its hand.**":
      '**Les Blancs jouent. Mat en 2.** Les propres tours noires enferment le roi. **Trouve le coup de dame qui lui force la main.**',
    'Not forcing enough. **A queen capture with check the king cannot ignore.**':
      'Pas assez forçant. **Une prise de la dame avec échec que le roi ne peut pas ignorer.**',
    "**Rxg6#.** Qxg6+ forced hxg6, then the rook mated. **The king's own rooks sealed both sides.**":
      '**Rxg6#.** Qxg6+ a forcé hxg6, puis la tour a maté. **Les propres tours du roi ont fermé les deux côtés.**',
    'The wrong bishop': 'Le mauvais fou',
    'Black has only a king, down a bishop and a pawn. **How is Black doing?**':
      'Les Noirs n’ont que leur roi, avec un fou et un pion de moins. **Où en sont les Noirs ?**',
    Losing: 'Ils perdent',
    'Draw, whatever White tries': 'Nulle, quoi que tentent les Blancs',
    Winning: 'Ils gagnent',
    'Right. **Dead draw.** The light-squared bishop can never control h8, a dark square.':
      'Exact. **Nulle sèche.** Le fou de cases blanches ne pourra jamais contrôler h8, une case noire.',
    "It's a **draw.** The pawn queens on h8, a dark square, and **the bishop only covers light ones.**":
      'C’est **nulle.** Le pion va à dame en h8, une case noire, et **le fou ne couvre que les cases blanches.**',
    DARK: 'NOIRE',
    'Minority attack': 'Attaque de minorité',
    'In a minority attack you trade off your own queenside pawns on purpose. **What is the goal?**':
      'Dans une attaque de minorité, tu échanges volontairement tes propres pions de l’aile dame. **Quel est le but ?**',
    'Win material from the pawn trade':
      'Gagner du matériel avec l’échange de pions',
    'Leave a pawn that no other pawn can ever defend':
      'Laisser un pion qu’aucun autre pion ne pourra jamais défendre',
    'Open your own king for an attack':
      'Ouvrir ton propre roi pour une attaque',
    'Right. **The trade is even.** The prize is the pawn it leaves behind, weak for good.':
      'Exact. **L’échange est égal.** Le butin, c’est le pion qu’il laisse derrière lui, faible pour de bon.',
    "It's about **a permanent weakness**, not material. The prize is the pawn left behind that **no other pawn can ever defend.**":
      'Il s’agit d’**une faiblesse permanente**, pas de matériel. Le butin, c’est le pion laissé derrière qu’**aucun autre pion ne pourra jamais défendre.**',
    WEAK: 'FAIBLE',
    Interference: 'L’interception',
    "**Black to move.** White's queen on a6 guards something far away, along one diagonal. **Cut that line.**":
      '**Les Noirs jouent.** La dame blanche a6 protège quelque chose de loin, par une diagonale. **Coupe cette ligne.**',
    '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?':
      '**Regarde la diagonale a6-e2.** Que peux-tu poser juste au milieu ?',
    "**Bb5!** Right onto the a6-e2 diagonal. **The queen can't guard e2 anymore**, and White has to give her up to avoid mate there.":
      '**Bb5 !** En plein sur la diagonale a6-e2. **La dame ne peut plus protéger e2**, et les Blancs doivent la lâcher pour éviter le mat là.',
    'Test 1 passed': 'Épreuve 1 réussie',
    'On to the final one.': 'Place à la dernière.',
    'Start Test 2': 'Commencer l’épreuve 2',
    'Not quite': 'Pas encore',
    'You need **60%** to move on. **Give it another run.**':
      'Il te faut **60 %** pour passer. **Refais un essai.**',
  },
  'l3-d31-graduation-test-2': {
    'Graduation 3.0: Test 2 (Final)':
      'Examen final 3.0 : épreuve 2 (la dernière)',
    'Graduation 3.0 · Final': 'Examen final 3.0 · Dernière épreuve',
    'Graduation Test 2 of 2: Final':
      'Examen final : épreuve 2 sur 2, la dernière',
    '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 3.':
      '**La dernière.** Encore quinze questions, entre jeu sur l’échiquier et quiz. Réussis-la à **60 %** et tu valides le Cours 3.',
    'Start test': 'Commencer l’examen',
    "Greco's mate": 'Le mat de Greco',
    '**White to move.** The bishop covers g8, the h-file is open. **One move ends it.**':
      '**Les Blancs jouent.** Le fou couvre g8, la colonne h est ouverte. **Un seul coup conclut.**',
    'Not mate yet. **Look at what the c4 bishop covers**, and at what stands on the h-file.':
      'Pas encore mat. **Regarde ce que couvre le fou c4**, et ce qui se trouve sur la colonne h.',
    "**Rxh5#.** g8 is covered, g7 is the king's own pawn, the rook covers h7. **Greco's mate.**":
      '**Rxh5#.** g8 est couverte, g7 est un pion du roi lui-même, la tour couvre h7. **Le mat de Greco.**',
    'The quiet move': 'Le coup tranquille',
    "**Black to move. Mate in 2.** No check, no capture. **Find the quiet move that sets up Greco's mate.**":
      '**Les Noirs jouent. Mat en 2.** Pas d’échec, pas de prise. **Trouve le coup tranquille qui prépare le mat de Greco.**',
    '**Your own b6 pawn blocks the 6th rank.** Clear it for the rook.':
      '**Ton propre pion b6 bloque la 6e rangée.** Dégage-la pour la tour.',
    "**Ra6#.** b5 cleared the 6th rank. **The b2 pawn boxes the king in, your f5 bishop covers b1.** Greco's mate.":
      '**Ra6#.** b5 a dégagé la 6e rangée. **Le pion b2 enferme le roi, ton fou f5 couvre b1.** Le mat de Greco.',
    'Mate in three': 'Mat en trois',
    '**Black to move. Mate in 3.** It starts with a sacrifice.':
      '**Les Noirs jouent. Mat en 3.** Ça commence par un sacrifice.',
    'Not forcing. **A knight check that forces the bishop to take.**':
      'Pas forçant. **Un échec de cavalier qui oblige le fou à prendre.**',
    '**Qf3#.** The knight sacrifice pulled the bishop away, and the queen check sent it back. **Three forcing moves.**':
      '**Qf3#.** Le sacrifice de cavalier a fait partir le fou, et l’échec de la dame l’a fait revenir. **Trois coups forçants.**',
    'The backward pawn': 'Le pion arriéré',
    "**You're Black.** Your d6 pawn is about to become backward for good. **Get rid of the weakness.**":
      '**Tu as les Noirs.** Ton pion d6 est sur le point de devenir arriéré pour de bon. **Débarrasse-toi de la faiblesse.**',
    '**The d6 pawn can still move.** What if it just goes forward?':
      '**Le pion d6 peut encore bouger.** Et s’il avançait simplement ?',
    "**d5!** It isn't backward anymore. **Fix your own weakness while you still can.**":
      '**d5 !** Il n’est plus arriéré. **Répare ta propre faiblesse tant que tu le peux encore.**',
    'Isolated pawn': 'Pion isolé',
    "Look at White's pawn on d4. **What makes it isolated?**":
      'Regarde le pion blanc d4. **Qu’est-ce qui le rend isolé ?**',
    'No white pawn on the c-file or the e-file':
      'Aucun pion blanc sur la colonne c ni sur la colonne e',
    "It's on the 4th rank": 'Il est sur la 4e rangée',
    "It's the only central pawn on the board":
      'C’est le seul pion central de l’échiquier',
    'Right. **Nothing on c or e**, so no pawn can ever defend it.':
      'Exact. **Rien en c ni en e**, donc aucun pion ne pourra jamais le défendre.',
    "It's isolated because **there's no white pawn on the c-file or the e-file.** The neighboring files decide it, not the rank.":
      'Il est isolé parce qu’**il n’y a aucun pion blanc sur la colonne c ni sur la colonne e.** Ce sont les colonnes voisines qui décident, pas la rangée.',
    'THIS PAWN': 'CE PION',
    'Isolated pawn: attack': 'Pion isolé : l’attaque',
    '**White to move.** Your pieces are aimed at the king. **Find the winning strike.**':
      '**Les Blancs jouent.** Tes pièces visent le roi. **Trouve le coup gagnant.**',
    "**What's guarding h7?** Remove it.":
      '**Qu’est-ce qui protège h7 ?** Élimine-le.',
    '**Qxh7#.** Bxf6 removed the only guard of h7. **The isolated pawn gave you the space for this.**':
      '**Qxh7#.** Bxf6 a éliminé le seul protecteur de h7. **Le pion isolé t’a donné l’espace pour ça.**',
    'The Dragon': 'Le Dragon',
    "**You're Black.** 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3. **Play the move that names the Dragon.**":
      '**Tu as les Noirs.** 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3. **Joue le coup qui donne son nom au Dragon.**',
    '**The bishop wants the long diagonal.** Make room for it on g7.':
      '**Le fou veut la grande diagonale.** Fais-lui de la place en g7.',
    "**g6!** The bishop goes to g7 next. **That's the Dragon.**":
      '**g6 !** Le fou va ensuite en g7. **C’est ça, le Dragon.**',
    "Queen's Gambit": 'Gambit dame',
    "**White to move.** Queen's Gambit Declined, move 4. **Pin the f6 knight to the queen.**":
      '**Les Blancs jouent.** Gambit Dame refusé, 4e coup. **Cloue le cavalier f6 sur la dame.**',
    "**The f6 knight stands in front of Black's queen.** Which bishop move pins it?":
      '**Le cavalier f6 se trouve devant la dame noire.** Quel coup de fou le cloue ?',
    "**Bg5!** The knight can't move without losing the queen. **The main line of the Queen's Gambit.**":
      '**Bg5 !** Le cavalier ne peut pas bouger sans perdre la dame. **La ligne principale du gambit Dame.**',
    'The opposition': 'L’opposition',
    "**Black to move.** Only one move holds the draw. **Don't let the white king get ahead of its pawn.**":
      '**Les Noirs jouent.** Un seul coup tient la nulle. **Ne laisse pas le roi blanc passer devant son pion.**',
    '**That one loses.** Face the white king on the same file, two squares apart.':
      '**Celui-là perd.** Fais face au roi blanc sur la même colonne, à deux cases.',
    '**Ke6. Opposition.** Every other move lets the king through and loses.':
      '**Ke6. Opposition.** Tous les autres coups laissent passer le roi et perdent.',
    Zugzwang: 'Zugzwang',
    "**White to move.** Black's king can't move. **Find the rook move that leaves Black no safe move anywhere.**":
      '**Les Blancs jouent.** Le roi noir ne peut pas bouger. **Trouve le coup de tour qui ne laisse aux Noirs aucun coup sûr, nulle part.**',
    "Not forcing enough. **Take away the bishop's and the pawn's safe moves too.**":
      'Pas assez forçant. **Enlève aussi au fou et au pion leurs coups sûrs.**',
    '**Mate.** After Ra6 every Black move lost. **That is zugzwang.**':
      '**Mat.** Après Ra6, chaque coup noir perdait. **C’est ça, le zugzwang.**',
    Interference: 'L’interception',
    "**White to move.** Black's queen on d8 guards the a8 rook. **Cut the line.**":
      '**Les Blancs jouent.** La dame noire d8 protège la tour a8. **Coupe la ligne.**',
    '**Drop a piece between the d8 queen and the a8 rook.**':
      '**Pose une pièce entre la dame d8 et la tour a8.**',
    "**Qxb8.** Bb8 cut the queen off from a8. **The rook couldn't be guarded anymore.**":
      '**Qxb8.** Bb8 a coupé la dame de a8. **La tour ne pouvait plus être protégée.**',
    Overloading: 'La surcharge',
    '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**':
      '**Les Blancs jouent.** Un pion noir protège deux pièces. **Trouve-le, puis prends la première pièce.**',
    '**Which black pawn is doing two jobs?** Make it choose.':
      '**Quel pion noir remplit deux missions ?** Force-le à choisir.',
    '**Qxd5+.** The c6 pawn could only guard one piece. **Overloaded.**':
      '**Qxd5+.** Le pion c6 ne pouvait protéger qu’une pièce. **Surchargé.**',
    'What rooks love': 'Ce que les tours adorent',
    'Where does a rook do its best work?':
      'Où une tour fait-elle son meilleur travail ?',
    'On open files and the 7th rank':
      'Sur les colonnes ouvertes et la 7e rangée',
    'Behind its own pawns, guarding them':
      'Derrière ses propres pions, à les protéger',
    'In the corner, next to the king': 'Dans le coin, à côté du roi',
    "Right. **Open files and the 7th rank.** That's where a rook has room to attack.":
      'Exact. **Les colonnes ouvertes et la 7e rangée.** C’est là qu’une tour a de la place pour attaquer.',
    'Rooks love **open files and the 7th rank.** Behind pawns or in the corner, they do nothing.':
      'Les tours adorent **les colonnes ouvertes et la 7e rangée.** Derrière les pions ou dans le coin, elles ne font rien.',
    ROOK: 'TOUR',
    'Finish it': 'Conclus',
    '**White to move.** The net is set. **Finish it.**':
      '**Les Blancs jouent.** Le filet est tendu. **Conclus.**',
    '**Your king already covers g7 and h7.** Which bishop can check along the long diagonal?':
      '**Ton roi couvre déjà g7 et h7.** Quel fou peut faire échec sur la grande diagonale ?',
    '**Bf6#.** King covers g7 and h7, the f6 bishop checks, the e6 bishop covers g8. **The whole technique.**':
      '**Bf6#.** Le roi couvre g7 et h7, le fou f6 fait échec, le fou e6 couvre g8. **Toute la technique.**',
    'Minority attack': 'Attaque de minorité',
    '**White to move.** b4 and a4 are in. **Play the move that strikes the minority attack.**':
      '**Les Blancs jouent.** b4 et a4 sont déjà joués. **Joue le coup qui lance la frappe de l’attaque de minorité.**',
    '**Your b-pawn has one more step.** Aim it at c6.':
      '**Ton pion b a encore un pas à faire.** Vise c6.',
    '**b5!** It hits c6. **Every way Black answers leaves a weak pawn behind.**':
      '**b5 !** Il attaque c6. **Quelle que soit la réponse des Noirs, un pion faible reste derrière.**',
    'MINORITY (2)': 'MINORITÉ (2)',
    TARGET: 'CIBLE',
    'Test 2 passed': 'Épreuve 2 réussie',
    '**Go finish Test 1** to graduate.':
      '**Va terminer l’épreuve 1** pour valider le cours.',
    'Not quite': 'Pas encore',
    'You need **60%** to pass. **Run it back.**':
      'Il te faut **60 %** pour réussir. **Recommence.**',
    'Level 3 Graduate': 'Niveau 3 validé',
    '**Course 3 complete.** Tactics, mate patterns, endgames, strategy. All of it, on the board.':
      '**Cours 3 terminé.** Tactique, motifs de mat, finales, stratégie. Tout ça, sur l’échiquier.',
  },
};

// Ime figure i rod (true = zenski) za poruku o nelegalnom potezu.
const PIECE_NAMES_FR: Record<string, [string, boolean]> = {
  p: ['pion', false],
  n: ['cavalier', false],
  b: ['fou', false],
  r: ['tour', true],
  q: ['dame', true],
  k: ['roi', false],
};

function illegalMoveMessageFr(
  reason: IllegalMoveReason,
  pieceType: string,
  to: string,
  hasLegalTargets: boolean
): string {
  const [name, fem] = PIECE_NAMES_FR[pieceType] ?? ['pièce', true];
  const text: Record<IllegalMoveReason, string> = {
    ownPiece: `Il y a déjà une de tes pièces en ${to}. Tu ne peux pas prendre ton propre camp.`,
    castling:
      'Tu ne peux pas roquer ici. Le roi et la tour ne doivent pas avoir bougé, les cases entre eux doivent être vides et le roi ne peut pas passer par une case attaquée.',
    inCheck:
      'Ton roi est en échec. Règle ça d’abord : déplace le roi, interpose une pièce ou prends la pièce qui attaque.',
    kingIntoCheck: `${to} est attaquée. Ton roi ne peut pas se mettre en échec.`,
    pinned: `${fem ? 'Cette' : 'Ce'} ${name} est ${fem ? 'clouée' : 'cloué'}. Si tu ${
      fem ? 'la' : 'le'
    } déplaces, ton roi est exposé.`,
    blocked: `Il y a quelque chose sur le chemin. ${fem ? 'La' : 'Le'} ${name} ne peut pas sauter. Seul le cavalier le peut.`,
    pawnCaptureEmpty: `Le pion ne va en diagonale que pour prendre. La case ${to} est vide.`,
    pawnBlocked: `Le pion ne prend pas tout droit. Le chemin vers ${to} est bloqué.`,
    pawnDoubleStep: 'Le pion n’avance de 2 cases qu’à son premier coup.',
    pawnBackward: 'Le pion ne fait qu’avancer. Il ne peut pas reculer.',
    pieceShape:
      {
        p: 'Le pion avance de 1 case. De 2 à son premier coup.',
        n: 'Le cavalier se déplace en L : 2 cases dans une direction, puis 1 sur le côté.',
        b: 'Le fou se déplace en diagonale. Jamais en ligne droite.',
        r: 'La tour se déplace en ligne droite. En haut, en bas, sur les côtés. Jamais en diagonale.',
        q: 'La dame va en ligne droite ou en diagonale. Le L, c’est le cavalier.',
        k: 'Le roi se déplace d’une case à la fois. Dans n’importe quelle direction.',
      }[pieceType] ?? 'Cette pièce ne se déplace pas comme ça.',
  };
  const dots = hasLegalTargets ? ' Les points montrent les cases possibles.' : '';
  return `${text[reason]}${dots}`;
}

export const FR: LangPack = {
  ui: UI_FR,
  lessons: LESSONS_FR,
  coachLine:
    'The app is in French: the buttons are labeled Indice (Hint), Recommencer (Repeat) and Suivant (Next). When you reply in French, use French from France (address the user as "tu") and French chess terms (échec, échec et mat, pat, nulle, fou, roque, case).',
  illegalMove: illegalMoveMessageFr,
};
