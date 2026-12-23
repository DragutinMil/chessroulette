import type { IllegalMoveReason } from './lessonEngine';
import type { LangPack } from './lessonI18n';

// Brazilski portugalski: kljuc je engleski tekst iz lessonDatabase.ts, vrednost prevod.
// Kad se engleski tekst promeni, njegov prevod se vise ne nalazi i prikazuje se engleski.
// Ucitava se tek kad je izabran portugalski (vidi lessonI18n.ts).

// Fraze iz koda (dugmad, sistemske poruke), zajednicke za sve prevedene lekcije.
const UI_PT: Record<string, string> = {
  Hint: 'Dica',
  'Thinking...': 'Pensando...',
  Next: 'Próximo',
  Play: 'Jogar',
  Repeat: 'Repetir',
  Done: 'Concluir',
  Day: 'Dia',
  'Restart the whole lesson': 'Recomeçar a lição inteira',
  'Ask your coach...': 'Pergunte ao seu treinador...',
  'Voice input': 'Entrada de voz',
  'Stop listening': 'Parar de ouvir',
  'Play a move, make magic✨': 'Jogue um lance, faça mágica✨',
  'Not quite right.': 'Não é bem isso.',
  "Didn't catch that. Pick an answer above. **Right or wrong**, I'll explain it.":
    'Não entendi. Escolha uma resposta acima. **Certa ou errada**, eu explico.',
  "Didn't catch that. Stuck? Tap **Hint** below.":
    'Não entendi. Travou? Toque em **Dica** abaixo.',
  'Play the move above, or tap it in the chat.':
    'Jogue o lance acima ou toque nele no chat.',
  'Solve the quiz above first — the board comes right after! 👆':
    'Responda o quiz acima primeiro. O tabuleiro vem logo depois! 👆',
  'Lesson complete! 🎉': 'Lição concluída! 🎉',
  "Let's start": 'Vamos começar',
  hint: 'dica',
  hints: 'dicas',
  error: 'erro',
  errors: 'erros',
  'How stars work':
    'Como funcionam as estrelas',
  'No hints, no mistakes.':
    'Sem dicas, sem erros.',
  'Done with hints or mistakes.':
    'Concluída com dicas ou erros.',
  'Done after a restart.':
    'Concluída depois de recomeçar.',
  'Replay the lesson to raise your stars. Your best run counts.':
    'Refaça a lição para subir suas estrelas. Vale sua melhor tentativa.',
  "Didn't catch that. **Right-click** the squares you think are right (long-press on mobile). Stuck? Tap **Hint**.":
    'Não entendi. **Clique com o botão direito** nas casas que você acha certas (no celular, toque e segure). Travou? Toque em **Dica**.',
  'Got it': 'Entendi',
  'Next Lesson': 'Próxima lição',
  'Play again': 'Jogar de novo',
  'Game Review': 'Análise da partida',
  'Coming soon': 'Em breve',
  'More lessons coming soon': 'Mais lições em breve',
  Skip: 'Pular',
  'Your opponent': 'Seu adversário',
  'Meet Pawny': 'Conheça o Pawny',
  correct: 'certas',
  pts: 'pts',
  'Pass mark': 'Nota mínima',
  'First try': 'De primeira',
  'Missed or retried': 'Errou ou repetiu',
  'Draw?': 'Empate?',
  'Undo?': 'Desfazer?',
  'Resign?': 'Abandonar?',
  'Take Back': 'Voltar lance',
  'Outposty has more to say': 'O Outposty tem mais a dizer',
  'Unlock unlimited chat with your AI coach':
    'Desbloqueie o chat ilimitado com seu treinador de IA',

  // Opste poruke trenera (util.ts)
  'Nice — keep going!': 'Boa, siga em frente!',
  'Good move!': 'Bom lance!',
  "That's it!": 'É isso!',
  'Keep it up!': 'Continue assim!',
  'Well played!': 'Bem jogado!',
  'Sharp!': 'Preciso!',
  'Not quite — try again.': 'Ainda não. Tente de novo.',
  "Close, but that's not it.": 'Perto, mas não é isso.',
  'Give it another shot.': 'Tente mais uma vez.',
  'Not this time — look again.': 'Desta vez não. Olhe de novo.',
  "Almost — that's not the square.": 'Quase. Não é essa casa.',
  "Here's some help — take a look at the board!":
    'Uma ajudinha: dê uma olhada no tabuleiro!',
  "I've marked the move for you — check the board!":
    'Marquei o lance para você. Confira no tabuleiro!',
  'Look at the board, I highlighted it for you.':
    'Olhe o tabuleiro, destaquei para você.',
  'Here you go — follow the arrow!': 'Aqui está: siga a seta!',
  "Take a peek — I've shown you the way.": 'Dê uma espiada. Mostrei o caminho.',

  // Poruke iz DailyLessonActivity
  'Try again!': 'Tente de novo!',
  "That's a draw. Let's reset and try again.":
    'Isso é empate. Vamos recomeçar e tentar de novo.',
  "That's not checkmate yet - try a different move.":
    'Ainda não é xeque-mate. Tente outro lance.',
  'Promote to a **Queen**.': 'Promova a **dama**.',
  "Sure, let's call it a draw.": 'Tudo bem, vamos ficar no empate.',
  "That's the king. You can't capture it, not even here.":
    'Esse é o rei. Você não pode capturá-lo, nem aqui.',
  "That works, but you've got a stronger piece waiting. Promote to a queen instead.":
    'Funciona, mas tem uma peça mais forte esperando. Promova a dama.',
  "That's not the fastest start. From the starting square, you can push two. Get to a queen as fast as you can.":
    'Esse não é o começo mais rápido. Da casa inicial, você pode avançar duas. Chegue à dama o mais rápido possível.',
  'Just watch this one. Click **{option}** to start.':
    'Só observe esta. Clique em **{option}** para começar.',
  'Just watch for now.': 'Por enquanto, só observe.',
  'Nothing to play here, just look at the board.':
    'Nada para jogar aqui, só olhe o tabuleiro.',
  '{lead} Click **{next}** to keep going.':
    '{lead} Clique em **{next}** para continuar.',
  'Nothing to play here. Click **{next}** to keep going.':
    'Nada para jogar aqui. Clique em **{next}** para continuar.',
  'Time!': 'É hora!',
  'Play one of the two moves above, or tap it in the chat.':
    'Jogue um dos dois lances acima ou toque nele no chat.',
  'This is a static example — just look at the board and read the text, no need to play. Click Got it and let’s keep learning.':
    'Este é um exemplo estático: só olhe o tabuleiro e leia o texto, não precisa jogar. Clique em Entendi e vamos continuar aprendendo.',
  'The right answer: {answer}.': 'A resposta certa: {answer}.',
  "To mark a square: right-click it with your mouse on desktop — or tap it if you're on mobile. Give that a try!":
    'Para marcar uma casa: clique nela com o botão direito do mouse no computador, ou toque nela no celular. Experimente!',
  'To mark a square: right-click it on desktop, or tap it on mobile.':
    'Para marcar uma casa: clique com o botão direito no computador ou toque nela no celular.',
  "Couldn't reach the engine just now. Try Hint again in a moment.":
    'Não consegui falar com o motor agora. Tente a Dica de novo daqui a pouco.',
  'Try {san}. It boxes the king in further before your own king comes up.':
    'Tente {san}. Esse lance aperta ainda mais a caixa do rei antes de o seu rei subir.',
  "Try {san}. The king's boxed in now - bring your own king up to help.":
    'Tente {san}. O rei já está preso na caixa. Traga o seu rei para ajudar.',
  "Try {san}. That's checkmate.": 'Tente {san}. É xeque-mate.',
  'Try {san}. Keep your king in front of the pawn and take the opposition.':
    'Tente {san}. Mantenha o seu rei na frente do peão e tome a oposição.',
  "{fallback} I'm out of live explanations for today.":
    '{fallback} Acabaram minhas explicações ao vivo por hoje.',
  "You've used **both hints** for this move. Look at the board, you'll spot it.":
    'Você já usou **as duas dicas** neste lance. Olhe o tabuleiro, você vai encontrar.',
};

// Tekst lekcija po id-ju; lekcija koje nema ovde ostaje na engleskom.
const LESSONS_PT: Record<string, Record<string, string>> = {
  // Lessons Day 1
  'l1-d1-rook': {
    'Rook: How the Rook Moves': 'Torre: como a torre se move',
    'The rook moves in **straight lines**: left, right, up and down. As far as it likes. It can **never jump** over another piece.':
      'A torre anda em **linhas retas**: para a esquerda, para a direita, para cima e para baixo. Quantas casas quiser. Ela **nunca pode pular** outra peça.',
    'Capture all three pawns': 'Capture os três peões',
    'Your rook is on a4. Slide it **sideways** and capture every pawn on the row.':
      'Sua torre está em a4. Deslize-a **para o lado** e capture todos os peões da fileira.',
    'Good. **Keep going.**': 'Boa. **Continue.**',
    'All pawns gone. The rook owns the **whole row**.':
      'Todos os peões se foram. A torre domina a **fileira inteira**.',
    'The rook moves **straight only**: left, right, up or down.':
      'A torre anda **só em linha reta**: para a esquerda, para a direita, para cima ou para baixo.',
    'Now capture going up the board': 'Agora capture subindo o tabuleiro',
    'Same rook, new direction. Climb the **d-file** and take both pawns.':
      'A mesma torre, outra direção. Suba pela **coluna d** e capture os dois peões.',
    "That's it. **One more.**": 'É isso. **Mais um.**',
    'The rook goes **up and down** too.':
      'A torre também anda **para cima e para baixo**.',
    "The rook can't jump. Take the **closest pawn** first.":
      'A torre não pode pular. Capture primeiro o **peão mais próximo**.',
    'Mix it up: sideways, up and down': 'Misture: para o lado, para cima e para baixo',
    'Four pawns this time. Use **both directions** to collect them all.':
      'Quatro peões desta vez. Use **as duas direções** para pegar todos.',
    'Good. **Next pawn.**': 'Boa. **Próximo peão.**',
    'Four for four. You move the rook in **every direction** now.':
      'Quatro de quatro. Agora você move a torre em **todas as direções**.',
    "Straight lines only. Find a pawn on the rook's **row or column**.":
      'Só linhas retas. Encontre um peão na **fileira ou coluna** da torre.',
    "One move. It's checkmate. Find it.": 'Um lance. É xeque-mate. Encontre.',
    'The black king is trapped behind **its own pawns**. One rook move ends the game.':
      'O rei preto está preso atrás dos **próprios peões**. Um lance de torre termina a partida.',
    "Checkmate. 🎉 You know how the rook moves. That's a **real start**.":
      'Xeque-mate. 🎉 Você sabe como a torre se move. É um **começo de verdade**.',
    "The king can't breathe behind its own pawns. Take the **back rank**.":
      'O rei não consegue respirar atrás dos próprios peões. Tome a **última fileira**.',
    'White to play: mate in 1': 'Brancas jogam: mate em 1',
    'Same idea as before. The **back rank** is wide open.':
      'A mesma ideia de antes. A **última fileira** está totalmente aberta.',
    'Checkmate. **One down.**': 'Xeque-mate. **Um já foi.**',
    'Look at the open **d-file** and the black back rank.':
      'Olhe a **coluna d** aberta e a última fileira das pretas.',
    'White to play: mate in 2': 'Brancas jogam: mate em 2',
    'You have two rooks on the d-file. **Give the first one away** to open the door.':
      'Você tem duas torres na coluna d. **Entregue a primeira** para abrir a porta.',
    'Now **finish it**.': 'Agora **termine**.',
    'A **rook sacrifice** into mate. Clean.':
      'Um **sacrifício de torre** que vira mate. Limpo.',
    'Sacrifice on **d8** first. The second rook delivers mate.':
      'Primeiro sacrifique em **d8**. A segunda torre dá o mate.',
    'Black to play: win a piece': 'Pretas jogam: ganhe uma peça',
    'You are Black now. Both your rooks look down the e-file. **Count the attackers.**':
      'Agora você está de pretas. Suas duas torres miram a coluna e. **Conte os atacantes.**',
    'Good. Now **take it back**.': 'Boa. Agora **recapture**.',
    'A **whole knight** up.': 'Um **cavalo inteiro** a mais.',
    'Stack your rooks on the e-file and take on **e2** twice.':
      'Dobre suas torres na coluna e e capture em **e2** duas vezes.',
    'Black to play: mate in 2': 'Pretas jogam: mate em 2',
    'The white king is stuck on the **back rank** and your pawn on h3 covers g2.':
      'O rei branco está preso na **fileira de trás**, e seu peão em h3 controla g2.',
    'He blocked. Now **take it**.': 'Ele bloqueou. Agora **capture**.',
    'Checkmate. The **back rank** strikes again.':
      'Xeque-mate. O **mate do corredor** ataca de novo.',
    'Bring your rook to the **first rank** with check.':
      'Leve sua torre à **primeira fileira** com xeque.',
    'Two rooks, no king needed. Push the black king up **one rank at a time**.':
      'Duas torres, sem precisar do rei. Empurre o rei preto para cima, **uma fileira de cada vez**.',
    'Now the **other rook** finishes it.': 'Agora a **outra torre** termina.',
    'That is a **ladder mate**. Five puzzles, five solved. The rook is yours.':
      'Isso é um **mate da escada**. Cinco problemas, cinco resolvidos. A torre é sua.',
    'Check with one rook to push the king up, then **mate with the other**.':
      'Dê xeque com uma torre para empurrar o rei para cima e depois **dê mate com a outra**.',
    'You mastered the rook today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a torre. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 2
  'l1-d2-bishop': {
    'Bishop: How the Bishop Moves': 'Bispo: como o bispo se move',
    'The bishop moves **diagonally**, in all four corner directions. As far as it likes. It can **never jump** over another piece.':
      'O bispo anda **na diagonal**, nas quatro direções dos cantos. Quantas casas quiser. Ele **nunca pode pular** outra peça.',
    'Capture all three pawns': 'Capture os três peões',
    'Your bishop is on a1. Slide it along the **diagonal** and capture every pawn in its path.':
      'Seu bispo está em a1. Deslize-o pela **diagonal** e capture todos os peões no caminho.',
    'Good. **Keep going.**': 'Boa. **Continue.**',
    'All pawns gone. One **diagonal**, three captures.':
      'Todos os peões se foram. Uma **diagonal**, três capturas.',
    'The bishop moves **diagonally only**, like a slanted line.':
      'O bispo anda **só na diagonal**, como uma linha inclinada.',
    'Now capture along the other diagonal': 'Agora capture pela outra diagonal',
    'Same bishop, opposite corner. Climb the diagonal from **h1** and take both pawns.':
      'O mesmo bispo, canto oposto. Suba pela diagonal a partir de **h1** e capture os dois peões.',
    "That's it. **One more.**": 'É isso. **Mais um.**',
    'The bishop goes diagonally in **every direction**.':
      'O bispo anda na diagonal em **todas as direções**.',
    "The bishop can't jump. Take the **closest pawn** first.":
      'O bispo não pode pular. Capture primeiro o **peão mais próximo**.',
    'Mix it up: zigzag across the diagonals': 'Misture: zigue-zague pelas diagonais',
    'Three pawns, different directions. **Zigzag** across the board to collect them all.':
      'Três peões, direções diferentes. Faça **zigue-zague** pelo tabuleiro para pegar todos.',
    'Good. **Next pawn.**': 'Boa. **Próximo peão.**',
    'Three for three. You move the bishop in **every direction** now.':
      'Três de três. Agora você move o bispo em **todas as direções**.',
    'Diagonals only. Find a pawn on one of the **four diagonals**.':
      'Só diagonais. Encontre um peão numa das **quatro diagonais**.',
    "One move. It's checkmate. Find it.": 'Um lance. É xeque-mate. Encontre.',
    'The black king is trapped in the corner by **its own pawns**. Your king cuts off the escape. One bishop move ends it.':
      'O rei preto está preso no canto pelos **próprios peões**. Seu rei corta a fuga. Um lance de bispo termina.',
    "Checkmate. 🎉 You know how the bishop moves. That's a **real start**.":
      'Xeque-mate. 🎉 Você sabe como o bispo se move. É um **começo de verdade**.',
    "The king can't breathe in the corner. **Take the pawn.**":
      'O rei não consegue respirar no canto. **Capture o peão.**',
    'White to play: mate in 1': 'Brancas jogam: mate em 1',
    'Same idea as before. Find the **diagonal** into the knight.':
      'A mesma ideia de antes. Encontre a **diagonal** até o cavalo.',
    'Checkmate. **One down.**': 'Xeque-mate. **Um já foi.**',
    'Look at both bishops. One of them reaches **d4** with mate.':
      'Olhe os dois bispos. Um deles chega a **d4** com mate.',
    'Two bishops, one king with **nowhere to go**.':
      'Dois bispos, um rei **sem para onde ir**.',
    'Checkmate. **Two down.**': 'Xeque-mate. **Dois já foram.**',
    'The king on g8 is boxed in. Find the **check that ends it**.':
      'O rei em g8 está cercado. Encontre o **xeque que termina**.',
    'The bishop has a **long, clear diagonal** into the black camp.':
      'O bispo tem uma **diagonal longa e livre** até o campo das pretas.',
    'Checkmate. Three puzzles, three solved. The **bishop** is yours.':
      'Xeque-mate. Três problemas, três resolvidos. O **bispo** é seu.',
    'Follow the long diagonal all the way to **f6**.':
      'Siga a diagonal longa até **f6**.',
    'You mastered the bishop today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o bispo. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 3
  'l1-d3-king': {
    'King: How the King Moves': 'Rei: como o rei se move',
    'The King moves **one square** at a time, in any direction. Up, down, left, right or diagonal. It can **never move into danger**.':
      'O rei anda **uma casa** por vez, em qualquer direção. Para cima, para baixo, para os lados ou na diagonal. Ele **nunca pode entrar em perigo**.',
    'Collect the pawns': 'Pegue os peões',
    'Your King is on d4. Step **one square at a time** to capture the pawns to the right.':
      'Seu rei está em d4. Ande **uma casa de cada vez** para capturar os peões à direita.',
    'Good. **Keep going.**': 'Boa. **Continue.**',
    'All pawns gone, **one step at a time**.':
      'Todos os peões se foram, **um passo de cada vez**.',
    'The King moves only **one square** at a time. Follow the arrows.':
      'O rei anda só **uma casa** por vez. Siga as setas.',
    'Up and sideways': 'Para cima e para o lado',
    'Same King, new directions. Step **forward**, then **sideways**. Either pawn first.':
      'O mesmo rei, novas direções. Ande **para a frente**, depois **para o lado**. Qualquer peão primeiro.',
    'The King walks forward and sideways. **One square, any direction.**':
      'O rei anda para a frente e para o lado. **Uma casa, qualquer direção.**',
    'Mix: all 8 directions': 'Misture: as 8 direções',
    'Now mix it up: diagonal, sideways and straight. Find the **fastest route** to all three pawns.':
      'Agora misture: diagonal, para o lado e reto. Encontre o **caminho mais rápido** até os três peões.',
    'Good. **Next pawn.**': 'Boa. **Próximo peão.**',
    'Three directions, three captures. The King goes **anywhere**, one step at a time.':
      'Três direções, três capturas. O rei vai **a qualquer lugar**, um passo de cada vez.',
    'Stop the pawn': 'Pare o peão',
    'That pawn is about to promote. **Stop it with your King.** Two moves.':
      'Esse peão está prestes a ser promovido. **Pare-o com o seu rei.** Dois lances.',
    'Your King **catches the pawn**.': 'Seu rei **alcança o peão**.',
    'Chase the pawn. Move your King **one square closer**.':
      'Persiga o peão. Mova seu rei **uma casa mais perto**.',
    'Castle king-side': 'Roque pela ala do rei',
    'Small castling is a special king move 👑. The king moves **2 squares toward the rook**, then the rook jumps next to the king.':
      'O roque pequeno é um lance especial do rei 👑. O rei anda **2 casas em direção à torre**, e depois a torre pula para o lado do rei.',
    'That is **king-side castling**, or small castling. It keeps the king safe and brings the rook into the game faster.':
      'Isso é o **roque pela ala do rei**, ou roque pequeno. Ele deixa o rei seguro e coloca a torre em jogo mais rápido.',
    "Move your King **two squares** toward the rook. That's castling.":
      'Mova seu rei **duas casas** em direção à torre. Isso é o roque.',
    "Let's learn castling": 'Vamos aprender o roque',
    "Time to learn **castling**, the king's favorite move.":
      'Hora de aprender o **roque**, o lance favorito do rei.',
    'Castling helps keep your **king safe**': 'O roque ajuda a deixar o seu **rei seguro**',
    'It **connects your rooks** and improves your position':
      'Ele **conecta suas torres** e melhora sua posição',
    'It is one of the **most important moves** in chess opening strategy':
      'É um dos **lances mais importantes** da estratégia de abertura',
    "Let's go!": 'Vamos lá!',
    'Castle queen-side': 'Roque pela ala da dama',
    'Big castling works the same way, on the other side of the board. Grab the king and move it **two squares toward the rook**. King e1 to **c1**, rook a1 to **d1**. This is queen-side castling, or big castling.':
      'O roque grande funciona do mesmo jeito, do outro lado do tabuleiro. Pegue o rei e mova-o **duas casas em direção à torre**. Rei de e1 para **c1**, torre de a1 para **d1**. Isso é o roque pela ala da dama, ou roque grande.',
    'Both castles done. **King lesson complete.** See you tomorrow.':
      'Os dois roques feitos. **Lição do rei concluída.** Até amanhã.',
    'Move your King **two squares** toward the a1 rook.':
      'Mova seu rei **duas casas** em direção à torre de a1.',
    "Let's learn queen-side castling": 'Vamos aprender o roque pela ala da dama',
    'This is **big castling**. Same idea, other side of the board.':
      'Este é o **roque grande**. A mesma ideia, do outro lado do tabuleiro.',
    'The king still moves just **two squares**':
      'O rei continua andando só **duas casas**',
    'This time it moves toward the **a1 rook**':
      'Desta vez ele vai em direção à **torre de a1**',
    'The rook lands right next to the king, on **d1**':
      'A torre cai bem ao lado do rei, em **d1**',
    'You mastered the king today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o rei. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 4
  'l1-d4-knight': {
    'Knight: How the Knight Moves': 'Cavalo: como o cavalo se move',
    "The Knight moves in an **L-shape**: 2 squares in one direction, then 1 to the side. It's the **only piece that can jump** over other pieces.":
      'O cavalo anda em **L**: 2 casas numa direção, depois 1 para o lado. É a **única peça que pode pular** outras peças.',
    'Collect the pawns': 'Pegue os peões',
    'Your Knight is on d4. Jump to each pawn. The L-shape can face **any of 8 directions**.':
      'Seu cavalo está em d4. Salte até cada peão. O L pode apontar para **qualquer uma das 8 direções**.',
    "That's it. **Two squares, then one** to the side.":
      'É isso. **Duas casas, depois uma** para o lado.',
    "Same **L-shape** every time. Two squares, then one. That's the Knight's signature.":
      'O mesmo **L** toda vez. Duas casas, depois uma. Essa é a marca registrada do cavalo.',
    'The Knight moves in an **L-shape**: two squares, then one to the side. Follow the arrows.':
      'O cavalo anda em **L**: duas casas, depois uma para o lado. Siga as setas.',
    'Find the safe square': 'Encontre a casa segura',
    'Every square around the Knight looks blocked. Find the **safe square** anyway.':
      'Todas as casas ao redor do cavalo parecem bloqueadas. Encontre a **casa segura** mesmo assim.',
    'The Knight ignores traffic. It **jumps over everything**. No other piece can.':
      'O cavalo ignora o trânsito. Ele **pula por cima de tudo**. Nenhuma outra peça consegue.',
    'Zigzag across the board': 'Zigue-zague pelo tabuleiro',
    'Now the Knight zigzags. Every capture faces a **different direction**.':
      'Agora o cavalo faz zigue-zague. Cada captura aponta para uma **direção diferente**.',
    "That's it. A **new direction** every jump.":
      'É isso. Uma **nova direção** a cada salto.',
    'The Knight zigzags like no other piece. The L-shape works in **8 directions**.':
      'O cavalo faz zigue-zague como nenhuma outra peça. O L funciona em **8 direções**.',
    "The Knight's march": 'A marcha do cavalo',
    'The Knight starts in the corner. Guide it **across the board**. Four captures.':
      'O cavalo começa no canto. Guie-o **pelo tabuleiro**. Quatro capturas.',
    'The Knight **keeps marching**.': 'O cavalo **continua marchando**.',
    "Corner to corner. 🐴 You've got the **L-shape** down.":
      'De canto a canto. 🐴 Você já domina o **L**.',
    'Follow the L: two squares then one, or **one then two**. Follow the arrows.':
      'Siga o L: duas casas e depois uma, ou **uma e depois duas**. Siga as setas.',
    'Single capture: warm up': 'Uma captura: aquecimento',
    'Test time. **Take the pawn** with the Knight.':
      'Hora do teste. **Capture o peão** com o cavalo.',
    'Got it. **Warm-up done.**': 'Feito. **Aquecimento concluído.**',
    "That's not an **L-shape**. Follow the arrows to where the Knight can land.":
      'Isso não é um **L**. Siga as setas até onde o cavalo pode cair.',
    'Two captures in sequence': 'Duas capturas seguidas',
    'Two pawns this time. **Plan your route.**':
      'Dois peões desta vez. **Planeje seu caminho.**',
    'Good. **One more.**': 'Boa. **Mais um.**',
    'Both pawns. **Route planned right.**': 'Os dois peões. **Caminho bem planejado.**',
    'Find the fork': 'Encontre o garfo',
    'One move. Find the **Knight fork**: one jump, two targets.':
      'Um lance. Encontre o **garfo de cavalo**: um salto, dois alvos.',
    "King and Rook, both attacked. That's a **fork**. 🐴 Knight lesson done, see you tomorrow.":
      'Rei e torre, os dois atacados. Isso é um **garfo**. 🐴 Lição do cavalo concluída, até amanhã.',
    'You mastered the knight today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o cavalo. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 5
  'l1-d5-queen': {
    'Queen: How the Queen Moves': 'Dama: como a dama se move',
    "The Queen is the **most powerful piece** on the board. She moves straight and diagonally, in all 8 directions, as far as she likes. She's the **Rook and Bishop combined**.":
      'A dama é a **peça mais poderosa** do tabuleiro. Ela anda em linha reta e na diagonal, nas 8 direções, quantas casas quiser. Ela é a **torre e o bispo juntos**.',
    'Wrong pawn. Capture them in an order that lets you take **every pawn in a row**, all the way to the end. Think again ;)':
      'Peão errado. Capture numa ordem que deixe você pegar **todos os peões em sequência**, até o fim. Pense de novo ;)',
    'Collect the pawns': 'Pegue os peões',
    'Every move must **capture a pawn**. Plan the route ahead.':
      'Cada lance tem que **capturar um peão**. Planeje o caminho antes.',
    'Straight line. **Good.**': 'Linha reta. **Boa.**',
    "The Queen moves straight: left, right, up, down. **Like a Rook**, and that's only half of her.":
      'A dama anda em linha reta: para a esquerda, para a direita, para cima, para baixo. **Como uma torre**, e isso é só metade dela.',
    'The Queen moves **straight or diagonally**. Every move must capture a pawn, so plan ahead.':
      'A dama anda **em linha reta ou na diagonal**. Cada lance tem que capturar um peão, então planeje antes.',
    'Collect the pawns diagonally': 'Pegue os peões na diagonal',
    'Good. **Diagonal** power.': 'Boa. Poder na **diagonal**.',
    'The Queen also moves diagonally, **like a Bishop**. Queen = Rook + Bishop.':
      'A dama também anda na diagonal, **como um bispo**. Dama = torre + bispo.',
    'The Queen moves **straight or diagonally**. Check the highlighted squares.':
      'A dama anda **em linha reta ou na diagonal**. Confira as casas destacadas.',
    'Mix: every direction': 'Misture: todas as direções',
    "Any direction. **That's the Queen.**": 'Qualquer direção. **Essa é a dama.**',
    'Straight and diagonal, **every direction**. No piece does more.':
      'Reta e diagonal, **todas as direções**. Nenhuma peça faz mais.',
    "The Queen's reign": 'O reinado da dama',
    'The Queen starts in the corner. Guide her **across the board**. Every move must capture a pawn.':
      'A dama começa no canto. Guie-a **pelo tabuleiro**. Cada lance tem que capturar um peão.',
    'Onward, **Your Majesty**.': 'Avante, **Vossa Majestade**.',
    "Up, down, sideways, diagonal. 👑 You've got the **most powerful piece** down.":
      'Para cima, para baixo, para os lados, na diagonal. 👑 Você já domina a **peça mais poderosa**.',
    'The Queen moves **straight or diagonally**. Follow the arrows.':
      'A dama anda **em linha reta ou na diagonal**. Siga as setas.',
    'Checkmate in one': 'Xeque-mate em um',
    'Test time, real game. White to play and **checkmate in one**.':
      'Hora do teste, partida real. Brancas jogam e **dão xeque-mate em um**.',
    'Checkmate. **Well spotted.**': 'Xeque-mate. **Bem visto.**',
    "That's not a **Queen move**. Follow the arrows to where she can go.":
      'Isso não é um **lance de dama**. Siga as setas até onde ela pode ir.',
    'Find the checkmate': 'Encontre o xeque-mate',
    'Black to move. Find **mate in one** with the Queen.':
      'Pretas jogam. Encontre o **mate em um** com a dama.',
    'Checkmate. The **Queen delivers**.': 'Xeque-mate. A **dama resolve**.',
    "The Queen's triumph": 'O triunfo da dama',
    'This is a real game. White to play, **checkmate in one**. Yes, really.':
      'Esta é uma partida real. Brancas jogam, **xeque-mate em um**. Sim, sério.',
    'Checkmate. 👑 **Queen lesson done.** See you tomorrow.':
      'Xeque-mate. 👑 **Lição da dama concluída.** Até amanhã.',
    'You mastered the queen today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a dama. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 6
  'l1-d6-pawn': {
    'Pawn: Small but Mighty': 'Peão: pequeno, mas poderoso',
    'The Pawn is the **only piece that can never move backward**. It also has a few **secret rules**. Here they are.':
      'O peão é a **única peça que nunca pode andar para trás**. Ele também tem algumas **regras secretas**. Aqui estão.',
    'Move the pawn forward': 'Avance o peão',
    "This pawn isn't on its starting square. Move it **forward**.":
      'Este peão não está na casa inicial. Mova-o **para a frente**.',
    "Right. **One square forward** is the pawn's everyday move.":
      'Isso. **Uma casa para a frente** é o lance de todo dia do peão.',
    'Only **one square**. This pawn left its starting square, so the two-square bonus is gone.':
      'Só **uma casa**. Este peão já saiu da casa inicial, então o bônus de duas casas acabou.',
    'Pawn Movement': 'Como o peão anda',
    "The Pawn moves **straight ahead**. There's a twist, depending on where it stands.":
      'O peão anda **reto para a frente**. Tem um detalhe, dependendo de onde ele está.',
    'Normally, it moves just **one square** forward':
      'Normalmente, ele anda só **uma casa** para a frente',
    'From its **starting square**, it gets a bonus: **one or two squares**, just this once':
      'Da **casa inicial**, ele ganha um bônus: **uma ou duas casas**, só dessa vez',
    "After that first move, it's **always one square** forever":
      'Depois desse primeiro lance, é **sempre uma casa**, para sempre',
    "Got it, let's go!": 'Entendi, vamos lá!',
    'Use the bonus: jump two': 'Use o bônus: pule duas',
    "This pawn hasn't moved yet. Jump it forward **two squares**.":
      'Este peão ainda não se moveu. Avance-o **duas casas**.',
    'Two squares at once. That bonus works **only once**.':
      'Duas casas de uma vez. Esse bônus funciona **só uma vez**.',
    'Jump **two squares**. This pawn is still on its starting square.':
      'Avance **duas casas**. Este peão ainda está na casa inicial.',
    'Find the pawn that can move': 'Encontre o peão que pode se mover',
    "Three pawns are stuck and can't move. Find the **free pawn** and move it.":
      'Três peões estão travados e não podem se mover. Encontre o **peão livre** e mova-o.',
    'One square or two, both work. You found the **free pawn**.':
      'Uma casa ou duas, as duas funcionam. Você encontrou o **peão livre**.',
    'This pawn is **blocked**: an enemy piece stands right in front of it. Try another pawn.':
      'Este peão está **bloqueado**: uma peça inimiga está bem na frente dele. Tente outro peão.',
    'Capture both pawns': 'Capture os dois peões',
    'Capture **diagonally** right, then diagonally left.':
      'Capture **na diagonal** para a direita, depois na diagonal para a esquerda.',
    'Good. Now capture diagonally to the **other side**.':
      'Boa. Agora capture na diagonal para o **outro lado**.',
    "Left and right, diagonally. That's the pawn's **only way to attack**.":
      'Esquerda e direita, na diagonal. Essa é a **única forma de o peão atacar**.',
    "The Pawn can't capture straight ahead. It captures **diagonally**. Check the highlighted squares.":
      'O peão não captura para a frente. Ele captura **na diagonal**. Confira as casas destacadas.',
    'How the Pawn Captures': 'Como o peão captura',
    'The Pawn moves straight, but **captures diagonally**.':
      'O peão anda reto, mas **captura na diagonal**.',
    'It can capture **one square diagonally forward**, left or right':
      'Ele pode capturar **uma casa na diagonal para a frente**, à esquerda ou à direita',
    'It can **never** capture straight ahead': 'Ele **nunca** pode capturar para a frente',
    'No target, no diagonal move. It steps diagonally **only onto an enemy piece**':
      'Sem alvo, sem lance na diagonal. Ele só anda na diagonal **para cima de uma peça inimiga**',
    'Show me!': 'Mostre!',
    'Find the en passant capture': 'Encontre a captura en passant',
    'A black pawn just jumped from h7 to h5. **Now or never**: only one of your pawns can capture it en passant. Which one?':
      'Um peão preto acabou de pular de h7 para h5. **Agora ou nunca**: só um dos seus peões pode capturá-lo en passant. Qual?',
    "g5×h6. The pawn on h5 is gone and yours lands on h6. That's **en passant**, the strangest move in chess.":
      'g5×h6. O peão em h5 sumiu e o seu cai em h6. Isso é o **en passant**, o lance mais estranho do xadrez.',
    'This pawn is blocked. En passant only works for the pawn **right beside** the black pawn that just jumped.':
      'Este peão está bloqueado. O en passant só funciona para o peão **bem ao lado** do peão preto que acabou de pular.',
    'En Passant: the Secret Capture': 'En passant: a captura secreta',
    "The pawn's strangest rule: a **capture nobody expects**.":
      'A regra mais estranha do peão: uma **captura que ninguém espera**.',
    'If an enemy pawn jumps **two squares** and lands right beside yours, you can capture it **as if it only moved one**':
      'Se um peão inimigo pular **duas casas** e cair bem ao lado do seu, você pode capturá-lo **como se ele tivesse andado só uma**',
    'You can only do this **immediately**, on your very next move':
      'Você só pode fazer isso **imediatamente**, no seu lance seguinte',
    'Wait even one move and the chance is **gone forever**':
      'Espere um lance que seja e a chance **some para sempre**',
    'Got it!': 'Entendi!',
    'Promote to a Queen': 'Promova a dama',
    'The pawn is one step from transforming. Move it to the **last rank** and choose a Queen.':
      'O peão está a um passo de se transformar. Leve-o até a **última fileira** e escolha a dama.',
    'Pawn to Queen. ♟️→♛ From the **weakest piece to the strongest** in one move.':
      'De peão a dama. ♟️→♛ Da **peça mais fraca à mais forte** num só lance.',
    "Good, that's a legal move. Still, the **Queen** is always the strongest choice. Promote to a Queen.":
      'Boa, é um lance legal. Mesmo assim, a **dama** é sempre a escolha mais forte. Promova a dama.',
    'The Pawn only moves forward. Get it to the **last rank**.':
      'O peão só anda para a frente. Leve-o até a **última fileira**.',
    "Promotion: The Pawn's Transformation": 'Promoção: a transformação do peão',
    'When a pawn reaches the last rank, it **transforms** into a new piece.':
      'Quando um peão chega à última fileira, ele **se transforma** numa nova peça.',
    'You can choose: **Queen**, Rook, Bishop, or Knight':
      'Você pode escolher: **dama**, torre, bispo ou cavalo',
    "⭐ Almost always choose the **Queen**. She's the most powerful":
      '⭐ Quase sempre escolha a **dama**. Ela é a mais poderosa',
    'This is how the weakest piece becomes the strongest, in a single move':
      'É assim que a peça mais fraca vira a mais forte, num só lance',
    "Let's try it!": 'Vamos tentar!',
    'How far can it go?': 'Até onde ele pode ir?',
    "Test time. Each puzzle checks one rule. This pawn isn't on e2. **How far** can it go?":
      'Hora do teste. Cada problema confere uma regra. Este peão não está em e2. **Até onde** ele pode ir?',
    'Right. **One square.**': 'Isso. **Uma casa.**',
    'This pawn is not on its starting square. The bonus only works from **e2 or e7**. From here, one square.':
      'Este peão não está na casa inicial. O bônus só funciona a partir de **e2 ou e7**. Daqui, uma casa.',
    'Find the capture': 'Encontre a captura',
    'This pawn is blocked straight ahead. It can still **capture diagonally**.':
      'Este peão está bloqueado à frente. Mesmo assim, ele pode **capturar na diagonal**.',
    'Diagonal capture. The **only way** a pawn attacks.':
      'Captura na diagonal. A **única forma** de um peão atacar.',
    "The Pawn can't capture straight ahead. Capturing is **always diagonal**.":
      'O peão não captura para a frente. A captura é **sempre na diagonal**.',
    'En passant: now or never': 'En passant: agora ou nunca',
    'The black pawn just jumped from e7 to e5. Your pawn on d5 is blocked. **En passant** is the only option.':
      'O peão preto acabou de pular de e7 para e5. Seu peão em d5 está bloqueado. O **en passant** é a única opção.',
    'd5×e6. The black pawn disappears and yours lands behind it. **En passant**, caught in the act.':
      'd5×e6. O peão preto desaparece e o seu cai atrás dele. **En passant**, pego no flagra.',
    'd6 is blocked. Look at the black pawn on **e5**. It just jumped two squares.':
      'd6 está bloqueada. Olhe o peão preto em **e5**. Ele acabou de pular duas casas.',
    'One step from transformation': 'A um passo da transformação',
    'The pawn is on d7, **one step** from becoming a Queen.':
      'O peão está em d7, a **um passo** de virar dama.',
    'Promoted. ♟️ **Pawn lesson done.** See you tomorrow.':
      'Promovido. ♟️ **Lição do peão concluída.** Até amanhã.',
    'The Pawn only moves forward. Get it to the **last rank** and choose your piece.':
      'O peão só anda para a frente. Leve-o até a **última fileira** e escolha sua peça.',
    'You mastered the pawn today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o peão. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 7
  'l1-d7-history': {
    'The History of Chess': 'A história do xadrez',
    'Chess History Time': 'Hora da história do xadrez',
    'Meet the game itself. A few **facts from history**, then a quick **board challenge**.':
      'Conheça o próprio jogo. Alguns **fatos da história** e depois um **desafio rápido no tabuleiro**.',
    'Question 1: Origin of Chess': 'Pergunta 1: a origem do xadrez',
    'Where did chess **originate**?': 'Onde o xadrez **surgiu**?',
    China: 'China',
    Persia: 'Pérsia',
    India: 'Índia',
    Egypt: 'Egito',
    'Chess traces back to **India**, where a game called **Chaturanga** appeared around the 6th century, during the Gupta Empire. From India it spread to Persia, then to the Arab world and Europe.':
      'O xadrez vem da **Índia**, onde um jogo chamado **Chaturanga** surgiu por volta do século 6, durante o Império Gupta. Da Índia ele se espalhou para a Pérsia, depois para o mundo árabe e para a Europa.',
    'Chess traces back to **India**, around the 6th century, as a game called Chaturanga.':
      'O xadrez vem da **Índia**, por volta do século 6, como um jogo chamado Chaturanga.',
    'Question 2: Original Name': 'Pergunta 2: o nome original',
    'What was chess **originally called**?': 'Qual era o **nome original** do xadrez?',
    Chaturanga: 'Chaturanga',
    Vizier: 'Vizir',
    Sultania: 'Sultânia',
    Shahinshah: 'Shahinshah',
    'In Sanskrit, "chaturanga" means **"four divisions of the army"**: infantry, cavalry, elephants and chariots. Those were the first four types of pieces. Through Persia it reached the Arabs as **"shatranj"**, because Arabic has no "ch" or "ng" sounds.':
      'Em sânscrito, "chaturanga" significa **"quatro divisões do exército"**: infantaria, cavalaria, elefantes e carros de guerra. Esses foram os quatro primeiros tipos de peças. Pela Pérsia, ele chegou aos árabes como **"shatranj"**, porque o árabe não tem os sons "ch" e "ng".',
    '"Chaturanga" means **"four divisions of the army"** in Sanskrit.':
      '"Chaturanga" significa **"quatro divisões do exército"** em sânscrito.',
    'Question 3: What Checkmate Really Means':
      'Pergunta 3: o que xeque-mate realmente significa',
    'What does **"checkmate"** actually mean?':
      'O que **"xeque-mate"** realmente significa?',
    '"The king has escaped"': '"O rei escapou"',
    '"The king is trapped / has no way out"': '"O rei está preso / não tem saída"',
    '"The king is captured"': '"O rei foi capturado"',
    '"The king changes places"': '"O rei troca de lugar"',
    'It comes from the Persian **"Shah Mat"**: "shah" means king, "mat" means helpless, **trapped, with no escape**. People later read it as "the king is dead". The accurate meaning is a king with no way out. That\'s why the king is never actually captured: the game ends the moment there\'s no escape.':
      'Vem do persa **"Shah Mat"**: "shah" significa rei, "mat" significa indefeso, **preso, sem escapatória**. Mais tarde, as pessoas leram como "o rei está morto". O significado correto é um rei sem saída. Por isso o rei nunca é capturado de verdade: a partida termina no momento em que não há escapatória.',
    '"Shah Mat" means the king is **trapped, with no escape**. That\'s checkmate.':
      '"Shah Mat" significa que o rei está **preso, sem escapatória**. Isso é xeque-mate.',
    'Question 4: Number of Squares': 'Pergunta 4: número de casas',
    'How many **squares** does a chessboard have?':
      'Quantas **casas** tem um tabuleiro de xadrez?',
    'The board has 8 rows and 8 columns: 8×8 = **64 squares**, alternating light and dark.':
      'O tabuleiro tem 8 fileiras e 8 colunas: 8×8 = **64 casas**, alternando claras e escuras.',
    'The board has 8×8 = **64 squares**, alternating light and dark.':
      'O tabuleiro tem 8×8 = **64 casas**, alternando claras e escuras.',
    'Question 5: Number of Pieces': 'Pergunta 5: número de peças',
    'How many **pieces** does each player start with?':
      'Com quantas **peças** cada jogador começa?',
    'Each player starts with 8 pawns and 8 other pieces (2 rooks, 2 knights, 2 bishops, a queen and a king): **16 in total**.':
      'Cada jogador começa com 8 peões e 8 outras peças (2 torres, 2 cavalos, 2 bispos, uma dama e um rei): **16 no total**.',
    'Each player starts with **16 pieces**: 8 pawns and 8 others.':
      'Cada jogador começa com **16 peças**: 8 peões e 8 outras.',
    'Question 6: Players in the Earliest Version':
      'Pergunta 6: jogadores na primeira versão',
    'How many **players** took part when chess was first invented?':
      'Quantos **jogadores** participavam quando o xadrez foi inventado?',
    'The earliest known version in India, **Chaturaji** ("four kings"), was played by **four people**, each with an army, moves decided by dice. The two-player game came later.':
      'A versão mais antiga conhecida na Índia, o **Chaturaji** ("quatro reis"), era jogada por **quatro pessoas**, cada uma com um exército, e os lances eram decididos por dados. O jogo de dois jogadores veio depois.',
    'The earliest version, Chaturaji ("four kings"), was played by **four people** at once.':
      'A versão mais antiga, o Chaturaji ("quatro reis"), era jogada por **quatro pessoas** ao mesmo tempo.',
    'Question 7: Correctly Set Up Board': 'Pergunta 7: tabuleiro montado corretamente',
    'The board is **set up correctly** when:':
      'O tabuleiro está **montado corretamente** quando:',
    "There's a light square in the bottom-left corner":
      'Há uma casa clara no canto inferior esquerdo',
    "There's a dark square in the bottom-left corner":
      'Há uma casa escura no canto inferior esquerdo',
    "It doesn't matter, any square works": 'Não importa, qualquer casa serve',
    'The queen is always on a dark square regardless of the corner':
      'A dama fica sempre numa casa escura, não importa o canto',
    'The rule: **dark corner on the left**. Your bottom-left square must be dark. It stops the most common beginner mistake: a board set up backwards.':
      'A regra: **canto escuro à esquerda**. A casa do seu canto inferior esquerdo tem que ser escura. Isso evita o erro mais comum de iniciante: o tabuleiro montado ao contrário.',
    'The rule to remember: **dark corner on the left**.':
      'A regra para lembrar: **canto escuro à esquerda**.',
    'Mark one row': 'Marque uma fileira',
    'Drag the Queen straight across the board, **same number** the whole way. From a1 to h1.':
      'Arraste a dama reto pelo tabuleiro, **com o mesmo número** o caminho todo. De a1 até h1.',
    "That's a **row**: 8 squares running left to right.":
      'Isso é uma **fileira**: 8 casas da esquerda para a direita.',
    'A row runs left to right, all on the **same number**. Follow the arrow.':
      'Uma fileira vai da esquerda para a direita, toda com o **mesmo número**. Siga a seta.',
    'Row, File, Diagonal': 'Fileira, coluna, diagonal',
    'The board has **three basic lines**. Here they are.':
      'O tabuleiro tem **três linhas básicas**. Aqui estão.',
    '**Row (rank)**: 8 squares running left to right, numbered 1-8':
      '**Fileira**: 8 casas da esquerda para a direita, numeradas de 1 a 8',
    '**File**: 8 squares running bottom to top, labeled a-h':
      '**Coluna**: 8 casas de baixo para cima, identificadas de a a h',
    '**Diagonal**: same-colored squares running corner to corner':
      '**Diagonal**: casas da mesma cor, de canto a canto',
    "Let's try it": 'Vamos tentar',
    'Mark one file': 'Marque uma coluna',
    'Now drag the Queen straight up the board, **same letter** the whole way. From a1 to a8.':
      'Agora arraste a dama reto para cima, **com a mesma letra** o caminho todo. De a1 até a8.',
    "That's a **file**: 8 squares running bottom to top, same letter.":
      'Isso é uma **coluna**: 8 casas de baixo para cima, com a mesma letra.',
    'A file runs up and down, all on the **same letter**. Follow the arrow.':
      'Uma coluna vai de baixo para cima, toda com a **mesma letra**. Siga a seta.',
    'Mark one diagonal': 'Marque uma diagonal',
    'Last one. Drag the Queen along a diagonal: **corner to corner**, same-colored squares.':
      'Última. Arraste a dama por uma diagonal: **de canto a canto**, casas da mesma cor.',
    "That's a **diagonal**: same-colored squares, corner to corner.":
      'Isso é uma **diagonal**: casas da mesma cor, de canto a canto.',
    'A diagonal cuts across the board, **corner to corner**. Follow the arrow.':
      'Uma diagonal corta o tabuleiro, **de canto a canto**. Siga a seta.',
    'You mastered the history today. Come back tomorrow for the next lesson!':
      'Hoje você conheceu a história do xadrez. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 8
  'l1-d8-piece-values': {
    'Piece Values': 'Valor das peças',
    "Chess has a little math in it. Simple math. Every piece has a **point value**, like a score, and you add them up. That tells you if a **trade is a good deal**. You guess each value, I tell you if you're right. 🎯":
      'O xadrez tem um pouco de matemática. Matemática simples. Cada peça tem um **valor em pontos**, como um placar, e você soma tudo. Isso mostra se uma **troca é um bom negócio**. Você chuta cada valor, e eu digo se acertou. 🎯',
    'Chess mathematician': 'Mestre da matemática do xadrez',
    'Nothing gets **past you**.': 'Nada **escapa de você**.',
    'Almost there': 'Quase lá',
    "A bit more practice and it's **perfect**.":
      'Mais um pouco de prática e fica **perfeito**.',
    'Good start': 'Bom começo',
    'Check the **table** one more time and try again.':
      'Confira a **tabela** mais uma vez e tente de novo.',
    'Not yet': 'Ainda não',
    'Piece values are easy to learn. Give it **another shot**.':
      'O valor das peças é fácil de aprender. **Tente mais uma vez**.',
    'How much is a Pawn worth?': 'Quanto vale um peão?',
    'Start with the humblest piece: the **pawn**. ♟️ How much is one pawn worth?':
      'Comece pela peça mais humilde: o **peão**. ♟️ Quanto vale um peão?',
    '0 points': '0 pontos',
    '1 point': '1 ponto',
    '2 points': '2 pontos',
    '3 points': '3 pontos',
    '4 points': '4 pontos',
    '5 points': '5 pontos',
    '6 points': '6 pontos',
    '7 points': '7 pontos',
    '8 points': '8 pontos',
    '9 points': '9 pontos',
    '10 points': '10 pontos',
    '12 points': '12 pontos',
    'Correct. A pawn is worth **1 point**. Small, and you have 8 of them. Reach the other end and it **becomes a queen**. 👑':
      'Correto. Um peão vale **1 ponto**. Pequeno, e você tem 8 deles. Se chegar ao outro lado, ele **vira dama**. 👑',
    "The pawn is the weakest piece: **1 point**. Don't underestimate it. You have 8, and they can become queens. 👑":
      'O peão é a peça mais fraca: **1 ponto**. Não o subestime. Você tem 8, e eles podem virar damas. 👑',
    'A pawn is worth **1 point**. Small, and there are 8 of them.':
      'Um peão vale **1 ponto**. Pequeno, e são 8 deles.',
    'How much is a Knight worth?': 'Quanto vale um cavalo?',
    'The **knight**. 🐴 It jumps in an L-shape and leaps over pieces. How much is it worth?':
      'O **cavalo**. 🐴 Ele salta em L e pula por cima das peças. Quanto ele vale?',
    "Correct. The knight is worth **3 points**. It's the only piece that **jumps over others**.":
      'Correto. O cavalo vale **3 pontos**. É a única peça que **pula por cima das outras**.',
    'The knight is worth **3 points**. More than a pawn, less than a rook or queen. Its secret weapon: it **jumps over others**. 🐴':
      'O cavalo vale **3 pontos**. Mais que um peão, menos que uma torre ou uma dama. Sua arma secreta: ele **pula por cima das outras peças**. 🐴',
    "The knight is worth **3 points**, and it's the only piece that jumps.":
      'O cavalo vale **3 pontos**, e é a única peça que pula.',
    'How much is a Bishop worth?': 'Quanto vale um bispo?',
    'The **bishop**. ⚡ It slides along diagonals, fast and far. How much is it worth?':
      'O **bispo**. ⚡ Ele desliza pelas diagonais, rápido e longe. Quanto ele vale?',
    'Correct. The bishop is worth **3 points**, same as the knight. Same value, different style: the knight jumps, the bishop glides.':
      'Correto. O bispo vale **3 pontos**, igual ao cavalo. Mesmo valor, estilo diferente: o cavalo salta, o bispo desliza.',
    'The bishop is worth **3 points**, same as the knight. They are "value twins": same score, different moves.':
      'O bispo vale **3 pontos**, igual ao cavalo. Eles são "gêmeos de valor": mesma pontuação, movimentos diferentes.',
    'The bishop is worth **3 points**, same as the knight. The "value twins".':
      'O bispo vale **3 pontos**, igual ao cavalo. Os "gêmeos de valor".',
    'How much is a Rook worth?': 'Quanto vale uma torre?',
    'The **rook**. 🏰 It controls entire rows and columns. How many points is it worth?':
      'A **torre**. 🏰 Ela controla fileiras e colunas inteiras. Quantos pontos ela vale?',
    'Correct. The rook is worth **5 points**, more than a knight or bishop. Trade a knight for a rook and you **win the exchange**. ♜':
      'Correto. A torre vale **5 pontos**, mais que um cavalo ou um bispo. Troque um cavalo por uma torre e você **ganha a qualidade**. ♜',
    'The rook is worth **5 points**, more than a knight or bishop. Getting a rook for one of them is called **winning the exchange**. ♜':
      'A torre vale **5 pontos**, mais que um cavalo ou um bispo. Ganhar uma torre por um deles se chama **ganhar a qualidade**. ♜',
    'The rook is worth **5 points**, more than a knight or bishop.':
      'A torre vale **5 pontos**, mais que um cavalo ou um bispo.',
    'How much is the King worth?': 'Quanto vale o rei?',
    'The **king**. 👑 How much is it worth?': 'O **rei**. 👑 Quanto ele vale?',
    "No price. It's worth everything": 'Não tem preço. Vale tudo',
    'Exactly. The king is **priceless**. ∞ Lose the king and you **lose the game**. It can never be traded. 👑':
      'Exatamente. O rei **não tem preço**. ∞ Perca o rei e você **perde a partida**. Ele nunca pode ser trocado. 👑',
    "The king has no point value. It's worth **∞**, because when the king falls, the **game is over**. It can fight, never be traded. 👑":
      'O rei não tem valor em pontos. Ele vale **∞**, porque quando o rei cai, **a partida acaba**. Ele pode lutar, mas nunca ser trocado. 👑',
    'The king is **priceless**. Lose it and you lose the game.':
      'O rei **não tem preço**. Perca-o e você perde a partida.',
    'How much is the Queen worth?': 'Quanto vale a dama?',
    'Last one: the **queen**. ⭐ Any direction, any number of squares. How many points is she worth?':
      'Última: a **dama**. ⭐ Qualquer direção, quantas casas quiser. Quantos pontos ela vale?',
    "Correct. 🎉 The queen is worth **9 points**. That's nine pawns, almost two rooks, or three knights. That's why everyone **guards the queen**.":
      'Correto. 🎉 A dama vale **9 pontos**. São nove peões, quase duas torres ou três cavalos. É por isso que todo mundo **protege a dama**.',
    'The queen is worth **9 points**, the most of any piece. Lose her and you **lose 9 points** at once. 🛡️':
      'A dama vale **9 pontos**, mais que qualquer outra peça. Perca-a e você **perde 9 pontos** de uma vez. 🛡️',
    'The queen is worth **9 points**, the most of any piece.':
      'A dama vale **9 pontos**, mais que qualquer outra peça.',
    "Mixed Position 1: White's material": 'Posição mista 1: o material das brancas',
    'White has a rook and a bishop. Black has two knights. How many points does **white** have?':
      'As brancas têm uma torre e um bispo. As pretas têm dois cavalos. Quantos pontos as **brancas** têm?',
    'Correct. Rook (5) + Bishop (3) = **8 points** for white. ✅ Now black.':
      'Correto. Torre (5) + Bispo (3) = **8 pontos** para as brancas. ✅ Agora as pretas.',
    "Rook = 5, Bishop = 3. Together that's **8 points**. Now black.":
      'Torre = 5, Bispo = 3. Juntos, são **8 pontos**. Agora as pretas.',
    'White has **8 points**: Rook (5) + Bishop (3).':
      'As brancas têm **8 pontos**: Torre (5) + Bispo (3).',
    'Piece Values: Quick Recap': 'Valor das peças: resumo rápido',
    'All values in one place. Next, the real challenge: **add it all up** on the board. 🧮':
      'Todos os valores num só lugar. Agora, o desafio de verdade: **somar tudo** no tabuleiro. 🧮',
    '♟️ **Pawn**: 1 point': '♟️ **Peão**: 1 ponto',
    '🐴 **Knight**: 3 points': '🐴 **Cavalo**: 3 pontos',
    '⚡ **Bishop**: 3 points': '⚡ **Bispo**: 3 pontos',
    '🏰 **Rook**: 5 points': '🏰 **Torre**: 5 pontos',
    '⭐ **Queen**: 9 points': '⭐ **Dama**: 9 pontos',
    '👑 **King**: ∞ (never traded)': '👑 **Rei**: ∞ (nunca é trocado)',
    Ready: 'Vamos lá',
    "Mixed Position 1: Black's material": 'Posição mista 1: o material das pretas',
    "Black has **two knights**. What's the total?":
      'As pretas têm **dois cavalos**. Qual é o total?',
    'Correct. Knight (3) + Knight (3) = **6 points** for black. ✅ White 8, black 6.':
      'Correto. Cavalo (3) + Cavalo (3) = **6 pontos** para as pretas. ✅ Brancas 8, pretas 6.',
    'Knight + knight = 3 + 3 = **6 points** for black. White 8, black 6.':
      'Cavalo + cavalo = 3 + 3 = **6 pontos** para as pretas. Brancas 8, pretas 6.',
    'Black has **6 points**: Knight (3) + Knight (3).':
      'As pretas têm **6 pontos**: Cavalo (3) + Cavalo (3).',
    'Mixed Position 1: Who is ahead?': 'Posição mista 1: quem está na frente?',
    'White has 8, black has 6. **Who is ahead?**':
      'As brancas têm 8, as pretas têm 6. **Quem está na frente?**',
    'White is winning': 'As brancas estão ganhando',
    'Black is winning': 'As pretas estão ganhando',
    "It's equal": 'Está igual',
    'Correct. 🎉 White is **2 points ahead**. That is called a **material advantage**. ♟️':
      'Correto. 🎉 As brancas estão **2 pontos na frente**. Isso se chama **vantagem material**. ♟️',
    'White 8, black 6. White is ahead by **2 points**: a material advantage. 🧮':
      'Brancas 8, pretas 6. As brancas estão **2 pontos** na frente: uma vantagem material. 🧮',
    'White is ahead by 2 points: a **material advantage**.':
      'As brancas estão 2 pontos na frente: uma **vantagem material**.',
    "Mixed Position 2: Black's material": 'Posição mista 2: o material das pretas',
    'Next position. 👀 White has a queen. Black has a rook and a bishop. How many points does **black** have?':
      'Próxima posição. 👀 As brancas têm uma dama. As pretas têm uma torre e um bispo. Quantos pontos as **pretas** têm?',
    'Correct. Rook (5) + Bishop (3) = **8 points** for black. ✅ Now white.':
      'Correto. Torre (5) + Bispo (3) = **8 pontos** para as pretas. ✅ Agora as brancas.',
    'Rook (5) + Bishop (3) = **8 points** for black. Now white.':
      'Torre (5) + Bispo (3) = **8 pontos** para as pretas. Agora as brancas.',
    'Black has **8 points**: Rook (5) + Bishop (3).':
      'As pretas têm **8 pontos**: Torre (5) + Bispo (3).',
    "Mixed Position 2: White's material": 'Posição mista 2: o material das brancas',
    'White only has a **queen**. How much is that worth?':
      'As brancas só têm uma **dama**. Quanto isso vale?',
    'Right. Queen = **9 points**. ✅ White 9, black 8. Close.':
      'Isso. Dama = **9 pontos**. ✅ Brancas 9, pretas 8. Apertado.',
    'Queen = **9 points**. White 9, black 8. Close.':
      'Dama = **9 pontos**. Brancas 9, pretas 8. Apertado.',
    'White has **9 points**, all in the queen.':
      'As brancas têm **9 pontos**, todos na dama.',
    'Mixed Position 2: Who is ahead?': 'Posição mista 2: quem está na frente?',
    'White has 9, black has 8. **Who is ahead?**':
      'As brancas têm 9, as pretas têm 8. **Quem está na frente?**',
    "It's almost equal": 'Está quase igual',
    'Correct. White is ahead by **1 point**. Small, and real. A queen outweighs a **rook + bishop**. 👑':
      'Correto. As brancas estão **1 ponto** na frente. Pouco, mas real. Uma dama vale mais que **torre + bispo**. 👑',
    'White 9, black 8. White is ahead, barely. Queen (9) > Rook + Bishop (8). **1 point** is still an advantage.':
      'Brancas 9, pretas 8. As brancas estão na frente, por pouco. Dama (9) > Torre + Bispo (8). **1 ponto** ainda é uma vantagem.',
    'White is ahead by **1 point**. A queen edges out a rook + bishop.':
      'As brancas estão **1 ponto** na frente. Uma dama supera por pouco torre + bispo.',
    "Mixed Position 3: White's material": 'Posição mista 3: o material das brancas',
    "Last position, now with pawns. Each pawn is **1 point**. 🎯 White has a rook and two pawns. What's the total?":
      'Última posição, agora com peões. Cada peão vale **1 ponto**. 🎯 As brancas têm uma torre e dois peões. Qual é o total?',
    'Correct. Rook (5) + Pawn (1) + Pawn (1) = **7 points**. ✅ Now black.':
      'Correto. Torre (5) + Peão (1) + Peão (1) = **7 pontos**. ✅ Agora as pretas.',
    'Rook (5) + Pawn (1) + Pawn (1) = **7 points** for white. Now black.':
      'Torre (5) + Peão (1) + Peão (1) = **7 pontos** para as brancas. Agora as pretas.',
    'White has **7 points**: Rook (5) + Pawn (1) + Pawn (1).':
      'As brancas têm **7 pontos**: Torre (5) + Peão (1) + Peão (1).',
    "Mixed Position 3: Black's material": 'Posição mista 3: o material das pretas',
    'Black only has **one pawn**. How much is that worth?':
      'As pretas só têm **um peão**. Quanto isso vale?',
    'Correct. One pawn = **1 point**. ✅ White 7, black 1.':
      'Correto. Um peão = **1 ponto**. ✅ Brancas 7, pretas 1.',
    'One pawn = **1 point**. White 7, black 1.': 'Um peão = **1 ponto**. Brancas 7, pretas 1.',
    'Black has just **1 point**, a single pawn.':
      'As pretas têm só **1 ponto**, um único peão.',
    'Mixed Position 3: Who is ahead?': 'Posição mista 3: quem está na frente?',
    'White has 7, black has 1. **Who is ahead?**':
      'As brancas têm 7, as pretas têm 1. **Quem está na frente?**',
    'White is winning by a lot': 'As brancas estão ganhando por muito',
    'Correct. 🏆 White is **6 points** ahead. That is huge. In a real game, white almost always wins from here. The points tell you **who is ahead**, no guessing. 🧮':
      'Correto. 🏆 As brancas estão **6 pontos** na frente. Isso é enorme. Numa partida real, as brancas quase sempre vencem daqui. Os pontos mostram **quem está na frente**, sem chute. 🧮',
    'White 7, black 1. White is winning **by a lot**: 6 points ahead. 🧮':
      'Brancas 7, pretas 1. As brancas estão ganhando **por muito**: 6 pontos na frente. 🧮',
    "⭐ Piece values, done. Pawn = 1, Knight/Bishop = 3, Rook = 5, Queen = 9, King = ∞. Count both sides: more points means a **material advantage**. Chess isn't only math. **Position matters** too.":
      '⭐ Valor das peças, concluído. Peão = 1, Cavalo/Bispo = 3, Torre = 5, Dama = 9, Rei = ∞. Conte os dois lados: mais pontos significa **vantagem material**. O xadrez não é só matemática. **A posição também importa**.',
    'You mastered the piece values today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o valor das peças. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 9
  'l1-d9-checkmate-vs-stalemate': {
    'Checkmate vs Stalemate': 'Xeque-mate vs. afogamento',
    'Checkmate or Stalemate?': 'Xeque-mate ou afogamento?',
    'Two endings confuse beginners most: **Checkmate** and **Stalemate**. They look similar. One is a **win**, the other a **draw**. Real positions below.':
      'Dois finais confundem mais os iniciantes: **xeque-mate** e **afogamento**. Eles parecem iguais. Um é **vitória**, o outro é **empate**. Abaixo, posições reais.',
    'Is this Checkmate, Stalemate, or Neither?':
      'Isto é xeque-mate, afogamento ou nenhum dos dois?',
    "Look at Black's king on g8. Check **every square** it could move to before you decide.":
      'Olhe o rei preto em g8. Confira **todas as casas** para onde ele poderia ir antes de decidir.',
    Checkmate: 'Xeque-mate',
    Stalemate: 'Afogamento',
    Neither: 'Nenhum dos dois',
    "This is **Checkmate**. The rook on d8 checks the king on g8. f8 and h8 are covered by the same rook, and f7, g7, h7 are blocked by **Black's own pawns**. No escape, no block, no capture: game over.":
      'Isto é **xeque-mate**. A torre em d8 dá xeque no rei em g8. f8 e h8 são controladas pela mesma torre, e f7, g7, h7 estão bloqueadas pelos **próprios peões pretos**. Sem fuga, sem bloqueio, sem captura: fim de jogo.',
    "Look at the king's **escape squares**. Are they all blocked or covered?":
      'Olhe as **casas de fuga** do rei. Estão todas bloqueadas ou controladas?',
    'This is **Checkmate**. The king had nowhere to go.':
      'Isto é **xeque-mate**. O rei não tinha para onde ir.',
    'The white queen just moved right next to the black king. Can the king **capture it, block it, or run**?':
      'A dama branca acabou de parar bem ao lado do rei preto. O rei pode **capturá-la, bloquear ou fugir**?',
    "This is **Checkmate**. The queen on g7, protected by her king, gives check, and every square around the black king is covered. It's called the **Kiss of Death**: the queen sits right next to the king she mates.":
      'Isto é **xeque-mate**. A dama em g7, protegida pelo rei dela, dá xeque, e todas as casas ao redor do rei preto estão controladas. Isso se chama **beijo da morte**: a dama fica bem ao lado do rei que ela mata.',
    'Check every square around the black king. Is **even one** safe?':
      'Confira cada casa ao redor do rei preto. **Pelo menos uma** é segura?',
    'This is **Checkmate**: the Kiss of Death pattern.':
      'Isto é **xeque-mate**: o padrão do beijo da morte.',
    "Look carefully. Is Black's king **in check** right now? Always check that first.":
      'Olhe com atenção. O rei preto está **em xeque** agora? Confira isso sempre primeiro.',
    "This is **Stalemate**: a draw, not a win. Black's king is not in check and has no legal move. g8, g7 and h7 are all covered. No legal move and no check means an instant draw. It's the most common way winning players **throw away a win**.":
      'Isto é **afogamento**: empate, não vitória. O rei preto não está em xeque e não tem nenhum lance legal. g8, g7 e h7 estão todas controladas. Sem lance legal e sem xeque é empate na hora. É o jeito mais comum de quem está ganhando **jogar a vitória fora**.',
    'First: is the king **in check**? Then: does it have **any legal square**?':
      'Primeiro: o rei está **em xeque**? Depois: ele tem **alguma casa legal**?',
    'This is **Stalemate**: no check, no moves, a draw.':
      'Isto é **afogamento**: sem xeque, sem lances, empate.',
    "Check **both** of Black's pieces, not just the king. Does either one have a legal move?":
      'Confira **as duas** peças pretas, não só o rei. Alguma delas tem um lance legal?',
    "Also **Stalemate**. b7 and b8 are covered by White's king. a7 holds Black's own pawn, blocked by the pawn on a6. No check, no legal moves. In real games, **your own pawns** can trap your own king like this.":
      'Também é **afogamento**. b7 e b8 são controladas pelo rei branco. Em a7 está o próprio peão preto, bloqueado pelo peão em a6. Sem xeque, sem lances legais. Em partidas reais, **seus próprios peões** podem prender seu rei assim.',
    'Look at every Black piece. Does the **pawn** have a move? Does the king?':
      'Olhe cada peça preta. O **peão** tem lance? E o rei?',
    'This is **Stalemate**. The black pawn trapped its own king.':
      'Isto é **afogamento**. O peão preto prendeu o próprio rei.',
    'Part B: Play It': 'Parte B: jogue',
    'Your turn. You get a position and **find the move yourself**.':
      'Sua vez. Você recebe uma posição e **encontra o lance por conta própria**.',
    'Find the checkmate': 'Encontre o xeque-mate',
    'Black to move. Find **checkmate in one**.':
      'Pretas jogam. Encontre o **xeque-mate em um**.',
    'Checkmate. The white king is boxed in by its own pawns, and your rook mates on the **back rank**.':
      'Xeque-mate. O rei branco está preso pelos próprios peões, e sua torre dá mate na **última fileira**.',
    "The pawns on f2, g2 and h2 aren't protection here. **They're a trap.** Which file is open for your rook?":
      'Os peões em f2, g2 e h2 não são proteção aqui. **São uma armadilha.** Qual coluna está aberta para sua torre?',
    "That's not **checkmate** yet. Try again.":
      'Ainda não é **xeque-mate**. Tente de novo.',
    'Find the stalemate': 'Encontre o afogamento',
    'Heads up: stalemate turns a **winning position into a draw**. You learn it here so you can **avoid it**. White to move, way ahead in material. Find the queen move that would stalemate Black.':
      'Atenção: o afogamento transforma uma **posição ganha em empate**. Você aprende isso aqui para **evitá-lo**. Brancas jogam, com muito material a mais. Encontre o lance de dama que afogaria as pretas.',
    "That's Stalemate. No check, zero legal moves, instant draw. White was winning and this move **throws the win away**. Now you know the move to avoid.":
      'Isso é afogamento. Sem xeque, nenhum lance legal, empate na hora. As brancas estavam ganhando e este lance **joga a vitória fora**. Agora você sabe qual lance evitar.',
    'Stalemate = no legal moves and **no check**. Find the square where the queen covers **g7, g8 and h7** at once without giving check.':
      'Afogamento = nenhum lance legal e **nenhum xeque**. Encontre a casa onde a dama controla **g7, g8 e h7** ao mesmo tempo sem dar xeque.',
    'Not a **stalemate** yet. Try again.': 'Ainda não é **afogamento**. Tente de novo.',
    'Checkmate, Stalemate, or Neither?': 'Xeque-mate, afogamento ou nenhum dos dois?',
    'Black to move. Checkmate, Stalemate, or **Neither**?':
      'Pretas jogam. Xeque-mate, afogamento ou **nenhum dos dois**?',
    "Exactly. Black's king can go to **d8**. Not stuck, not in check. A normal position.":
      'Exatamente. O rei preto pode ir para **d8**. Não está preso, não está em xeque. Uma posição normal.',
    'Look again. Is the black king **in check**? Does it have anywhere to go?':
      'Olhe de novo. O rei preto está **em xeque**? Ele tem para onde ir?',
    'Check the **d8** square.': 'Confira a casa **d8**.',
    "That's **Neither**. A normal, ongoing position.":
      'Isso é **nenhum dos dois**. Uma posição normal, a partida continua.',
    "Next one. **What's happening** here?": 'Próxima. **O que está acontecendo** aqui?',
    'Correct. This is a **ladder mate**: two rooks climbing the board, cutting off the king rank by rank.':
      'Correto. Isto é um **mate da escada**: duas torres subindo o tabuleiro, cortando o rei fileira por fileira.',
    'Look at both rooks. One covers the **7th rank**, the other checks on the 8th. Any square left?':
      'Olhe as duas torres. Uma controla a **7ª fileira**, a outra dá xeque na 8ª. Sobrou alguma casa?',
    'Count the squares next to the black king. **Who covers each one?**':
      'Conte as casas ao lado do rei preto. **Quem controla cada uma?**',
    "That's **Checkmate**: a ladder mate.": 'Isso é **xeque-mate**: um mate da escada.',
    'Last one. The **trickiest** of the three.':
      'Última. A **mais traiçoeira** das três.',
    "Exactly. Black's king isn't in check, and every square is covered. A **draw**, even though White is clearly stronger.":
      'Exatamente. O rei preto não está em xeque, e todas as casas estão controladas. **Empate**, mesmo com as brancas claramente mais fortes.',
    'Check first: is the king **in check**? If not, and it has no moves, what does that mean?':
      'Confira primeiro: o rei está **em xeque**? Se não está e não tem lances, o que isso significa?',
    'Is the black king **in check** right now? Look closely.':
      'O rei preto está **em xeque** agora? Olhe com atenção.',
    'Checkmate is a **win**. Stalemate is a **draw**, no matter the material. Knowing the difference saves you points. See you next lesson.':
      'Xeque-mate é **vitória**. Afogamento é **empate**, não importa o material. Saber a diferença salva seus pontos. Até a próxima lição.',
    'You mastered the checkmate vs stalemate today. Come back tomorrow for the next lesson!':
      'Hoje você aprendeu a diferença entre xeque-mate e afogamento. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 10
  'l1-d10-checkmate-patterns': {
    'Checkmate Patterns': 'Padrões de xeque-mate',
    "Checkmate **ends the game**: the king is in check and can't escape, block, or capture. Today, **5 different pieces** deliver it, even the smallest one.":
      'O xeque-mate **termina a partida**: o rei está em xeque e não consegue fugir, bloquear nem capturar. Hoje, **5 peças diferentes** dão o mate, até a menor delas.',
    Start: 'Começar',
    'Example 1: Queen & Rook': 'Exemplo 1: dama e torre',
    "This is what checkmate looks like. The queen on e8 checks along the **back rank**, and the rook behind her means she **can't be captured**. f8 and h8 are covered, and Black's own pawns block the rest. No escape.":
      'É assim que um xeque-mate se parece. A dama em e8 dá xeque pela **última fileira**, e a torre atrás dela faz com que ela **não possa ser capturada**. f8 e h8 estão controladas, e os próprios peões pretos bloqueiam o resto. Sem saída.',
    "That's checkmate: **no escape, no block, no capture**. The king is never actually captured. The game ends right here.":
      'Isso é xeque-mate: **sem fuga, sem bloqueio, sem captura**. O rei nunca é capturado de verdade. A partida termina aqui.',
    'Example 2: Ladder Mate': 'Exemplo 2: mate da escada',
    "Now White's king is in trouble. The rook on b1 checks on the back rank, and the rook on a2 **seals off the escape**. Two rooks as a team. Checkmate.":
      'Agora é o rei branco que está em apuros. A torre em b1 dá xeque na primeira fileira, e a torre em a2 **fecha a fuga**. Duas torres em equipe. Xeque-mate.',
    'Two rooks, **ladder mate**. Textbook.': 'Duas torres, **mate da escada**. De livro.',
    'Find the checkmate: Queen': 'Encontre o xeque-mate: dama',
    'Your queen and king **team up** to trap the enemy king. Find mate in one.':
      'Sua dama e seu rei **formam uma dupla** para prender o rei inimigo. Encontre o mate em um.',
    'Put your queen right next to the black king, on a square **your king protects**.':
      'Coloque sua dama bem ao lado do rei preto, numa casa que **seu rei protege**.',
    "Qg7#. Your king on g6 protects the queen, so Black can't take her. Every square is covered. This is the **Kiss of Death**. You'll see it a lot.":
      'Qg7#. Seu rei em g6 protege a dama, então as pretas não podem capturá-la. Todas as casas estão controladas. Este é o **beijo da morte**. Você vai vê-lo muito.',
    "That's not checkmate. Give check so the king has **no escape at all**. There's more than one mate here.":
      'Isso não é xeque-mate. Dê um xeque que deixe o rei **sem nenhuma fuga**. Aqui há mais de um mate.',
    'Qa8#. Your queen checks along the back rank and your king on g6 covers the rest. A clean **back-rank mate**.':
      'Qa8#. Sua dama dá xeque pela última fileira e seu rei em g6 cobre o resto. Um **mate do corredor** limpo.',
    'Qb8#. Same idea, different square. The queen owns the back rank, your king seals the rest. **Back-rank mate**.':
      'Qb8#. A mesma ideia, outra casa. A dama domina a última fileira, seu rei fecha o resto. **Mate do corredor**.',
    'Qc8#. Your queen checks on the back rank, your king on g6 covers every escape. **Back-rank mate**.':
      'Qc8#. Sua dama dá xeque na última fileira, seu rei em g6 cobre todas as fugas. **Mate do corredor**.',
    'Find the checkmate: Rook': 'Encontre o xeque-mate: torre',
    'A rook alone can mate too, if the king has **nowhere to hide**. Find mate in one.':
      'Uma torre sozinha também pode dar mate, se o rei não tiver **onde se esconder**. Encontre o mate em um.',
    "White's pawns on g2 and h2 trap their own king. Which file is **open** for your rook?":
      'Os peões brancos em g2 e h2 prendem o próprio rei. Qual coluna está **aberta** para sua torre?',
    'Rb1#. The pawns on g2 and h2 look safe and **block their own king**. Your rook owns the back rank. This is a **back-rank mate**, one of the most common in chess.':
      'Rb1#. Os peões em g2 e h2 parecem seguros e **bloqueiam o próprio rei**. Sua torre domina a primeira fileira dele. Isto é um **mate do corredor**, um dos mais comuns do xadrez.',
    'Not **checkmate** yet. Try again.': 'Ainda não é **xeque-mate**. Tente de novo.',
    'Find the checkmate: Knight': 'Encontre o xeque-mate: cavalo',
    'Knights move like no other piece. Perfect for a **sneaky checkmate**. Find mate in one.':
      'Os cavalos se movem como nenhuma outra peça. Perfeitos para um **xeque-mate traiçoeiro**. Encontre o mate em um.',
    "White's own rook and pawns surround the king. Does it have **any square**? Now find a knight check.":
      'A própria torre e os peões brancos cercam o rei. Ele tem **alguma casa**? Agora encontre um xeque de cavalo.',
    "Nf7#. This is a **smothered mate**. White's own pieces box the king in, and your knight alone finishes it. Nobody can capture the knight.":
      'Nf7#. Este é um **mate sufocado**. As próprias peças brancas prendem o rei, e seu cavalo sozinho termina. Ninguém pode capturar o cavalo.',
    "That's not **checkmate**. Try again.": 'Isso não é **xeque-mate**. Tente de novo.',
    'Find the checkmate: Bishop': 'Encontre o xeque-mate: bispo',
    'Even a bishop, **diagonals only**, can deliver checkmate. Find mate in one.':
      'Até um bispo, **só com diagonais**, pode dar xeque-mate. Encontre o mate em um.',
    'Your bishop can **capture a pawn and check** at the same time. Which pawn sits on its diagonal?':
      'Seu bispo pode **capturar um peão e dar xeque** ao mesmo tempo. Qual peão está na diagonal dele?',
    "Bxg7#. The bishop captures and checks. Your king on f7 **protects it**, and h7 is blocked by Black's own pawn.":
      'Bxg7#. O bispo captura e dá xeque. Seu rei em f7 **o protege**, e h7 está bloqueada pelo próprio peão preto.',
    'Find the checkmate: Pawn': 'Encontre o xeque-mate: peão',
    'This one surprises everyone. Even a **pawn** can deliver checkmate. Find it.':
      'Este surpreende todo mundo. Até um **peão** pode dar xeque-mate. Encontre.',
    'Your pawn can **capture next to the black king**. What happens to the king after that?':
      'Seu peão pode **capturar ao lado do rei preto**. O que acontece com o rei depois disso?',
    'cxb7#. The pawn captures and checks. Your king on c8 protects it and covers b8, and a7 is blocked. The **smallest piece** just delivered mate.':
      'cxb7#. O peão captura e dá xeque. Seu rei em c8 o protege e controla b8, e a7 está bloqueada. A **menor peça** acabou de dar mate.',
    'Bonus 1: Queen & Knight': 'Bônus 1: dama e cavalo',
    'Your queen and knight **combine** for a clean checkmate. Find it.':
      'Sua dama e seu cavalo **se combinam** para um xeque-mate limpo. Encontre.',
    'Put your queen next to the black king, on a square **your knight defends**.':
      'Coloque sua dama ao lado do rei preto, numa casa que **seu cavalo defende**.',
    "Qg7#. Your knight on e6 defends the queen, so the king can't take her. A classic **queen-and-knight** mate.":
      'Qg7#. Seu cavalo em e6 defende a dama, então o rei não pode capturá-la. Um mate clássico de **dama e cavalo**.',
    'Qa8#. Queen on the back rank, knight covers g7, h7 is blocked. **Back-rank mate**.':
      'Qa8#. Dama na última fileira, o cavalo controla g7, h7 está bloqueada. **Mate do corredor**.',
    'Qb8#. Same idea, different square. Queen on the back rank, knight covers g7. **Back-rank mate**.':
      'Qb8#. A mesma ideia, outra casa. Dama na última fileira, o cavalo controla g7. **Mate do corredor**.',
    'Bonus 2: Rook & Bishop': 'Bônus 2: torre e bispo',
    'This time your rook needs **help from the bishop**. Find the checkmate.':
      'Desta vez sua torre precisa da **ajuda do bispo**. Encontre o xeque-mate.',
    'Move your rook all the way up its file to the **back rank**.':
      'Leve sua torre pela coluna até a **última fileira**.',
    'Ra8#. The rook checks on the back rank and the bishop on h6 **covers g7**. Teamwork.':
      'Ra8#. A torre dá xeque na última fileira e o bispo em h6 **controla g7**. Trabalho em equipe.',
    'Bonus 3: Epaulette Mate': 'Bônus 3: mate das dragonas',
    "Black's own rooks are about to become **the problem**. Find the checkmate.":
      'As próprias torres pretas estão prestes a virar **o problema**. Encontre o xeque-mate.',
    'One queen square checks along the file and covers **both diagonals** next to the king at once.':
      'Uma casa da dama dá xeque pela coluna e controla **as duas diagonais** ao lado do rei de uma vez.',
    "Qe6#. This is an **epaulette mate**. Black's own rooks block the sides, like epaulettes on a uniform, and your queen covers the rest.":
      'Qe6#. Este é um **mate das dragonas**. As próprias torres pretas bloqueiam os lados, como dragonas num uniforme, e sua dama cobre o resto.',
    'You mastered the checkmate patterns today. Come back tomorrow for the next lesson!':
      'Hoje você dominou os padrões de xeque-mate. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 11
  'l1-d11-meet-the-board': {
    'Meet the Chess Board': 'Conheça o tabuleiro',
    'Meet the Board': 'Conheça o tabuleiro',
    'Get to know the board itself: the **Kingside**, the **Queenside**, the **center**, and the lines every piece moves along.':
      'Conheça o próprio tabuleiro: a **ala do rei**, a **ala da dama**, o **centro** e as linhas por onde cada peça anda.',
    'The Kingside': 'A ala do rei',
    'This half, the e, f, g and h files, is the **Kingside**. Your king usually ends up here after castling.':
      'Esta metade, as colunas e, f, g e h, é a **ala do rei**. Seu rei costuma ficar aqui depois do roque.',
    "That's the **Kingside**: e, f, g, h.": 'Essa é a **ala do rei**: e, f, g, h.',
    'The Queenside': 'A ala da dama',
    "This half, a, b, c, d, is the **Queenside**. Castling here is a **long castle**: the king travels further. On the Kingside it's a **short castle**.":
      'Esta metade, a, b, c, d, é a **ala da dama**. O roque aqui é o **roque grande**: o rei anda mais. Na ala do rei é o **roque pequeno**.',
    "That's the **Queenside**: a, b, c, d.": 'Essa é a **ala da dama**: a, b, c, d.',
    'Good. **Next one.**': 'Boa. **Próxima.**',
    'Mark the Center': 'Marque o centro',
    'Find the heart of the board: the **4 most important squares** in the center. To mark a square, **right-click** it on desktop or tap it on mobile.':
      'Encontre o coração do tabuleiro: as **4 casas mais importantes** do centro. Para marcar uma casa, **clique com o botão direito** nela no computador ou toque nela no celular.',
    'The center is **d4, d5, e4 and e5**. Control them and you control the board. Every strong opening fights for them.':
      'O centro é **d4, d5, e4 e e5**. Controle essas casas e você controla o tabuleiro. Toda abertura forte luta por elas.',
    'These four, **d4, d5, e4, e5**, are the center. Control them, control the board.':
      'Estas quatro, **d4, d5, e4, e5**, são o centro. Controle-as e você controla o tabuleiro.',
    'Exactly: **d4, d5, e4, e5**. Control them and you control the board. Every strong opening fights for them.':
      'Exatamente: **d4, d5, e4, e5**. Controle essas casas e você controla o tabuleiro. Toda abertura forte luta por elas.',
    'Mark the Wide Center': 'Marque o centro ampliado',
    'The ring around the center matters too: the **wide center**. Same as before: right-click on desktop, tap on mobile. Mark it.':
      'O anel ao redor do centro também importa: o **centro ampliado**. Igual a antes: botão direito no computador, toque no celular. Marque.',
    'The wide center is this 16-square zone, **c3 to f6**. Pieces here have more room and more targets.':
      'O centro ampliado é esta zona de 16 casas, **de c3 a f6**. As peças aqui têm mais espaço e mais alvos.',
    'This whole zone, **c3 to f6**, is the wide center. More space, more targets.':
      'Toda esta zona, **de c3 a f6**, é o centro ampliado. Mais espaço, mais alvos.',
    'With the center, that makes a 16-square zone, **c3 to f6**. Pieces here have more room and more targets.':
      'Com o centro, isso forma uma zona de 16 casas, **de c3 a f6**. As peças aqui têm mais espaço e mais alvos.',
    'What kind of line is this?': 'Que tipo de linha é esta?',
    "Take a look. **What's drawn** here?": 'Dê uma olhada. **O que está desenhado** aqui?',
    'A Row': 'Uma fileira',
    'A File': 'Uma coluna',
    'A Diagonal': 'Uma diagonal',
    'This is a **Row**, also called a rank: 8 squares side to side. The **back row** matters most: castling happens there, and so do the checkmates from Day 10.':
      'Isto é uma **fileira**: 8 casas de um lado ao outro. A **fileira de trás** é a que mais importa: é lá que acontece o roque, e também os xeque-mates do dia 10.',
    "That's a **Row** (rank): 8 squares side to side.":
      'Isso é uma **fileira**: 8 casas de um lado ao outro.',
    'And **this one**?': 'E **esta**?',
    "This is a **Diagonal**. Bishops live here, it's the only line they move on. The queen uses diagonals too.":
      'Isto é uma **diagonal**. Os bispos vivem aqui, é a única linha por onde andam. A dama também usa diagonais.',
    "That's a **Diagonal**.": 'Isso é uma **diagonal**.',
    "Last one. **What's this?**": 'Última. **O que é isto?**',
    'This is a **File**. Rooks love files, especially **open files** with no pawns in the way. An open file for your rook is a big advantage.':
      'Isto é uma **coluna**. As torres adoram colunas, principalmente **colunas abertas**, sem peões no caminho. Uma coluna aberta para sua torre é uma grande vantagem.',
    "You've met the **whole board**: Kingside, Queenside, the center, and every line on it.":
      'Você conheceu o **tabuleiro inteiro**: ala do rei, ala da dama, o centro e todas as linhas dele.',
    'You mastered the the chess board today. Come back tomorrow for the next lesson!':
      'Hoje você conheceu o tabuleiro. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 12
  'l1-d12-checkmate-with-queen': {
    'Checkmate with Queen': 'Xeque-mate com a dama',
    'King + Queen Checkmate': 'Mate de rei e dama',
    "Your queen is the strongest piece on the board. She still **can't mate alone**: she needs **her own king's help**. Today you learn how they work together.":
      'Sua dama é a peça mais forte do tabuleiro. Mesmo assim, ela **não dá mate sozinha**: precisa da **ajuda do próprio rei**. Hoje você aprende como os dois trabalham juntos.',
    'Watch Out for Stalemate': 'Cuidado com o afogamento',
    "Remember this one? **Stalemate**, not checkmate. It's the most common way players ruin this ending. Rule: the king must **always have a legal move**, until the very last one.":
      'Lembra deste? **Afogamento**, não xeque-mate. É o jeito mais comum de estragar este final. Regra: o rei precisa **sempre ter um lance legal**, até o último.',
    'That is **stalemate**: no legal move, no check.':
      'Isso é **afogamento**: nenhum lance legal, nenhum xeque.',
    'The Plan': 'O plano',
    "The plan: **box the king in** with your queen, a knight's move away so she's safe. Then **walk your king in** and finish together.":
      'O plano: **prenda o rei numa caixa** com sua dama, a um salto de cavalo de distância para ela ficar segura. Depois **traga seu rei** e terminem juntos.',
    'The plan: **box the king in**, then bring your king up.':
      'O plano: **prenda o rei na caixa** e depois traga seu rei.',
    Ready: 'Vamos lá',
    'Bring It On': 'Pode vir',
    "Practice time. I'll **guide every move**. Follow along.":
      'Hora de praticar. Eu vou **guiar cada lance**. Acompanhe.',
    Start: 'Começar',
    'Move 1: Box the King In': 'Lance 1: prenda o rei na caixa',
    "The queen doesn't need to give check. She's **fencing in squares** around the king, not attacking him.":
      'A dama não precisa dar xeque. Ela está **cercando casas** ao redor do rei, não atacando.',
    'The king has **one square** left. Always leave at least one legal square. **Zero means stalemate**, not checkmate.':
      'O rei tem **uma casa** sobrando. Deixe sempre pelo menos uma casa legal. **Zero significa afogamento**, não xeque-mate.',
    "That's not the move. **Follow the arrow.**": 'Esse não é o lance. **Siga a seta.**',
    'Move 2: Pack Him Into the Corner': 'Lance 2: encurrale-o no canto',
    'Qg5. Pack the king into the corner so he has **only one square**.':
      'Qg5. Encurrale o rei no canto para ele ter **só uma casa**.',
    'Remember this position. **This is your goal.** From here, bring up your king and help the queen deliver the **Kiss of Death**.':
      'Lembre-se desta posição. **Este é o seu objetivo.** Daqui, traga seu rei e ajude a dama a dar o **beijo da morte**.',
    'Move 3: Bring the King In': 'Lance 3: traga o rei',
    'Your turn. The only piece that can help the queen now is **your king**.':
      'Sua vez. A única peça que pode ajudar a dama agora é **o seu rei**.',
    'Exactly. **King in place.**': 'Exatamente. **Rei no lugar.**',
    'Look where **your king** needs to go.': 'Veja para onde **o seu rei** precisa ir.',
    'Find the Checkmate': 'Encontre o xeque-mate',
    'Deliver the **Kiss of Death**.': 'Dê o **beijo da morte**.',
    'The **Kiss of Death**: the queen goes right in front of the king, protected by your king.':
      'O **beijo da morte**: a dama fica bem na frente do rei, protegida pelo seu rei.',
    "The **Kiss of Death**. The queen sits in front of the king, protected by yours. Checkmate. King and queen mate is a skill you'll use **in almost every game**.":
      'O **beijo da morte**. A dama fica na frente do rei, protegida pelo seu. Xeque-mate. O mate de rei e dama é uma habilidade que você vai usar **em quase toda partida**.',
    'Not **checkmate** yet. Try again.': 'Ainda não é **xeque-mate**. Tente de novo.',
    "That's checkmate. It's not the **Kiss of Death**, and that's the mate we're learning. Try again.":
      'Isso é xeque-mate. Mas não é o **beijo da morte**, e esse é o mate que estamos aprendendo. Tente de novo.',
    "Qh5#. Different square, same idea: the queen checks, your king protects. King and queen mate, a skill you'll use **in almost every game**.":
      'Qh5#. Outra casa, a mesma ideia: a dama dá xeque, seu rei protege. Mate de rei e dama, uma habilidade que você vai usar **em quase toda partida**.',
    "Qh4#. The queen checks on the h-file, your king backs her up. King and queen mate, a skill you'll use **in almost every game**.":
      'Qh4#. A dama dá xeque na coluna h, seu rei a apoia. Mate de rei e dama, uma habilidade que você vai usar **em quase toda partida**.',
    'You mastered the checkmate with queen today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o xeque-mate com a dama. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 13
  'l1-d13-openings': {
    'Openings: The Basics': 'Aberturas: o básico',
    'Opening Basics': 'Básico das aberturas',
    'The opening is the **first few moves** of a game, where both players set up their pieces. A good opening gets your pieces **ready to attack and defend** before the real fight.':
      'A abertura são os **primeiros lances** da partida, quando os dois jogadores organizam suas peças. Uma boa abertura deixa suas peças **prontas para atacar e defender** antes da luta de verdade.',
    'Principle 1 of 5: Control the Center': 'Princípio 1 de 5: controle o centro',
    'The middle of the board, **d4, d5, e4, e5**, is the most valuable real estate. Both sides are already **fighting for it** after move 1.':
      'O meio do tabuleiro, **d4, d5, e4, e5**, é o terreno mais valioso. Os dois lados já estão **lutando por ele** desde o primeiro lance.',
    'Control the center: the fight for **d4, d5, e4, e5**.':
      'Controle o centro: a luta por **d4, d5, e4, e5**.',
    'Principle 2 of 5: Develop Your Pieces': 'Princípio 2 de 5: desenvolva suas peças',
    'Bring your **knights and bishops out** before anything else. Both knights are already in the game here.':
      'Tire seus **cavalos e bispos** antes de qualquer coisa. Aqui, os dois cavalos já estão em jogo.',
    'Knights out first, **bishops next**.': 'Primeiro os cavalos, **depois os bispos**.',
    "Principle 3 of 5: Don't Move the Same Piece Twice":
      'Princípio 3 de 5: não mova a mesma peça duas vezes',
    "Every knight and bishop here moved **exactly once**. That's why development is this far ahead.":
      'Cada cavalo e bispo aqui se moveu **exatamente uma vez**. É por isso que o desenvolvimento está tão adiantado.',
    'Four pieces developed, each moved **only once**.':
      'Quatro peças desenvolvidas, cada uma movida **só uma vez**.',
    'Principle 4 of 5: Castle Early': 'Princípio 4 de 5: faça o roque cedo',
    'Get your **king to safety** as soon as you can. White just did: the king is tucked in the corner.':
      'Coloque seu **rei em segurança** o quanto antes. As brancas acabaram de fazer isso: o rei está guardado no canto.',
    'Castled. King **safe in the corner**.': 'Roque feito. Rei **seguro no canto**.',
    'Principle 5 of 5: Keep Your Queen Home for Now':
      'Princípio 5 de 5: deixe a dama em casa por enquanto',
    "Bring the queen out too early and your opponent **attacks her and gains time**. White's queen hasn't moved yet. That's fine this early.":
      'Tire a dama cedo demais e seu adversário **a ataca e ganha tempo**. A dama branca ainda não se moveu. Tudo bem, tão cedo assim.',
    'Both queens still home. **No rush.**': 'As duas damas ainda em casa. **Sem pressa.**',
    'Ready for Your First Opening?': 'Vamos para a sua primeira abertura?',
    'Next: the **London System**, one of the simplest and most popular openings for White.':
      'A seguir: o **Sistema Londres**, uma das aberturas mais simples e populares para as brancas.',
    'Time to see it **in action**.': 'Hora de vê-lo **em ação**.',
    'London System': 'Sistema Londres',
    'London S.': 'S. Londres',
    'Your First Opening: The London System': 'Sua primeira abertura: o Sistema Londres',
    'Play it together. **Follow the arrow** for each move. I play Black.':
      'Vamos jogar juntos. **Siga a seta** em cada lance. Eu jogo com as pretas.',
    "Follow the **London System's plan**.": 'Siga o **plano do Sistema Londres**.',
    'You just played the **first 5 moves** of the London System.':
      'Você acabou de jogar os **5 primeiros lances** do Sistema Londres.',
    'You mastered the opening today. Come back tomorrow for the next lesson!':
      'Hoje você aprendeu o básico das aberturas. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 14 - prva partija protiv Pawnyja
  'l1-d14-first-game': {
    'Game 1.0': 'Partida 1.0',
    'Your first game is complete! 🎉': 'Sua primeira partida está concluída! 🎉',
    'Meet Pawny': 'Conheça o Pawny',
    'Rated 100–300': 'Rating 100–300',
    'Time for your First game': 'Hora da sua primeira partida',
    'All the lessons led here. Meet **Pawny**, your first opponent. Rated 100 to 300, still figuring out how bishops move. **Loses pieces for fun.** Perfect for a real first game.':
      'Todas as lições levaram até aqui. Conheça o **Pawny**, seu primeiro adversário. Rating de 100 a 300, ainda descobrindo como os bispos se movem. **Perde peças por diversão.** Perfeito para uma primeira partida de verdade.',
    'Start Play': 'Começar a jogar',
    'Your First Game': 'Sua primeira partida',
    "Make your first move **whenever you're ready**.":
      'Faça seu primeiro lance **quando quiser**.',
    "Interesting game. Your **first real match**, no puzzles, no hints. That's chess now.":
      'Partida interessante. Sua **primeira partida de verdade**, sem quebra-cabeças, sem dicas. Agora isso é xadrez.',
    "I only just learned how bishops move. Don't tell anyone.":
      'Acabei de aprender como os bispos se movem. Não conta para ninguém.',
    'This is the first game where nobody yells at me for hanging my queen.':
      'É a primeira partida em que ninguém grita comigo por eu deixar a dama pendurada.',
    "My last training partner resigned on move 3. You're already ahead of him.":
      'Meu último parceiro de treino abandonou no lance 3. Você já está na frente dele.',
    "I'm still counting squares in my head. Don't rush me.":
      'Ainda estou contando casas de cabeça. Não me apresse.',
    "Neither of us fully knows what we're doing. That's the fun part.":
      'Nenhum de nós sabe direito o que está fazendo. Essa é a graça.',
    "I'd castle now if I remembered which side.":
      'Eu faria o roque agora se lembrasse de que lado.',
    "This is the longest I've survived all week.":
      'É o máximo que sobrevivi a semana toda.',
    "Every move you make, I'm taking notes.": 'A cada lance seu, estou anotando.',
    'Grandmasters probably started exactly like this. Probably.':
      'Os grandes mestres provavelmente começaram exatamente assim. Provavelmente.',
    'Still here. Still confused. Still fun.': 'Ainda aqui. Ainda confuso. Ainda divertido.',
    "You've got more of a plan than I do.": 'Você tem mais plano do que eu.',
    "This board's seen worse games. Mine, mostly.":
      'Este tabuleiro já viu partidas piores. As minhas, principalmente.',
    'I respect a player who thinks before moving. Unlike me.':
      'Respeito quem pensa antes de mexer. Diferente de mim.',
    'Real chess feels different than the puzzles.':
      'Xadrez de verdade é diferente dos quebra-cabeças.',
    'Whatever happens next, this counts as your first real game.':
      'Aconteça o que acontecer, esta conta como sua primeira partida de verdade.',
    'Nice and steady.': 'Firme e constante.',
    "You're reading the position well.": 'Você está lendo bem a posição.',
    'That was a thoughtful choice.': 'Essa foi uma escolha bem pensada.',
    'Keep that rhythm going.': 'Mantenha esse ritmo.',
    'Smart move.': 'Lance inteligente.',
    "You're finding your footing fast.": 'Você está pegando o jeito rápido.',
    "That's real progress.": 'Isso é progresso de verdade.',
    'Patient play like that pays off.': 'Jogar com paciência assim compensa.',
    "You're playing with real focus.": 'Você está jogando com muito foco.',
    'Nice instincts there.': 'Bom instinto aí.',
    'Every move like that adds up.': 'Cada lance assim faz diferença.',
    "You're getting the hang of this.": 'Você está pegando o jeito.',
    'Good sense on that one.': 'Boa leitura nesse.',
    "You're settling in nicely.": 'Você está se ambientando bem.',
    'That kind of focus wins games.': 'Esse tipo de foco ganha partidas.',
    'You mastered the first game today. Come back tomorrow for the next lesson!':
      'Hoje você jogou sua primeira partida. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 15
  'l1-d15-castling-rules': {
    'Castling Rules: When You Can’t Castle': 'Regras do roque: quando você não pode rocar',
    'Castling Rules': 'Regras do roque',
    "Castling isn't always allowed. First you'll learn **when you can't castle**. Then you'll use those rules to **stop your opponent from castling**.":
      'O roque nem sempre é permitido. Primeiro você vai aprender **quando não pode rocar**. Depois vai usar essas regras para **impedir o adversário de rocar**.',
    'Position 1: The King Has Already Moved': 'Posição 1: o rei já se moveu',
    "White's king is on e2, not e1. Rule #1: once your king moves, even one square, **you lose the right to castle** for the rest of the game, even if it comes back to e1. No castling for White, either side.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'O rei branco está em e2, não em e1. Regra nº 1: assim que seu rei se move, mesmo que uma casa, **você perde o direito de rocar** pelo resto da partida, mesmo que ele volte para e1. As brancas não podem rocar para nenhum lado.\n\nPor enquanto, estamos **só aprendendo**. Logo é a sua vez de tentar.',
    'The king moved. Castling rights are **gone for good**.':
      'O rei se moveu. O direito de rocar **acabou de vez**.',
    'Position 2: One Rook Has Moved': 'Posição 2: uma torre se moveu',
    "White's queenside rook already stepped from a1 to b1. A rook move only costs castling **on that rook's side**. Queenside (O-O-O) is gone for both sides. Kingside (O-O) is still legal: the h1 rook and the king never moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'A torre branca da ala da dama já foi de a1 para b1. Um lance de torre só tira o roque **do lado dessa torre**. O roque grande (O-O-O) acabou de vez. O roque pequeno (O-O) continua legal: a torre de h1 e o rei nunca se moveram.\n\nPor enquanto, estamos **só aprendendo**. Logo é a sua vez de tentar.',
    'Queenside rook moved. O-O-O is gone, **O-O is still fine**.':
      'A torre da ala da dama se moveu. O-O-O acabou, **O-O continua valendo**.',
    'Castle on the Side You Still Can': 'Faça o roque do lado que ainda pode',
    'Castle on the side where castling is **still legal**.':
      'Faça o roque do lado em que ele **ainda é legal**.',
    'O-O. Castled **kingside**, the side you still had.':
      'O-O. Roque **pela ala do rei**, o lado que ainda restava.',
    "We want **the castle** here. Other moves aren't the point right now.":
      'Aqui queremos **o roque**. Outros lances não são o foco agora.',
    'Position 3: The Other Rook Has Moved': 'Posição 3: a outra torre se moveu',
    "Now the other rook: White moved it from h1 to g1 to support the pawn storm. Same rule, mirrored. O-O is gone because **that rook moved**. O-O-O is still fine: the a1 rook and the king haven't moved.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Agora a outra torre: as brancas a levaram de h1 para g1 para apoiar o avanço dos peões. A mesma regra, espelhada. O-O acabou porque **essa torre se moveu**. O-O-O continua valendo: a torre de a1 e o rei não se moveram.\n\nPor enquanto, estamos **só aprendendo**. Logo é a sua vez de tentar.',
    'Kingside rook moved. O-O is gone, **O-O-O is still fine**.':
      'A torre da ala do rei se moveu. O-O acabou, **O-O-O continua valendo**.',
    "So, What's the Move?": 'Então, qual é o lance?',
    'O-O-O. Castled **queenside**, the only side left.':
      'O-O-O. Roque **pela ala da dama**, o único lado que restava.',
    "We want **a castle** here. Other moves aren't the point right now.":
      'Aqui queremos **um roque**. Outros lances não são o foco agora.',
    'Position 4: A Bishop Attacks the Crossing Square':
      'Posição 4: um bispo ataca a casa de passagem',
    "Having the right to castle isn't enough. The move must also be legal **right now**. The king can never cross a square that's **under attack**. Black's bishop covers f1, the square the king crosses to reach g1, so O-O is illegal this turn.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Ter o direito de rocar não basta. O lance também precisa ser legal **agora**. O rei nunca pode passar por uma casa **atacada**. O bispo preto controla f1, a casa por onde o rei passa para chegar a g1, então O-O é ilegal neste lance.\n\nPor enquanto, estamos **só aprendendo**. Logo é a sua vez de tentar.',
    "f1 is attacked. The king **can't cross it**, so O-O is out.":
      'f1 está atacada. O rei **não pode passar por ela**, então O-O está fora.',
    'Position 5: A Queen Attacks the Landing Square':
      'Posição 5: uma dama ataca a casa de chegada',
    "Same idea, different square. Now g1 itself, where the king would land, is covered by the black queen on the g-file. **Landing square attacked** means no castling to that side, even with no check and no king move.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'A mesma ideia, outra casa. Agora a própria g1, onde o rei chegaria, é controlada pela dama preta na coluna g. **Casa de chegada atacada** significa sem roque para esse lado, mesmo sem xeque e sem o rei ter se movido.\n\nPor enquanto, estamos **só aprendendo**. Logo é a sua vez de tentar.',
    'g1 is attacked. O-O is out, **O-O-O is still open**.':
      'g1 está atacada. O-O está fora, **O-O-O continua possível**.',
    'One Castle Is Still Possible Here': 'Ainda há um roque possível aqui',
    'Find the castle that is **still legal**.': 'Encontre o roque que **ainda é legal**.',
    'O-O-O. The **queenside castle** was still legal.':
      'O-O-O. O **roque pela ala da dama** ainda era legal.',
    "Position 6: The Trick, an Attacked Square That Doesn't Matter":
      'Posição 6: o truque, uma casa atacada que não importa',
    "The part almost nobody knows. Castling is only blocked by **squares the king itself touches**: where it starts, every square it crosses, and where it lands. For Black's queenside castle that's e8, d8 and c8 only. b8 doesn't count: the rook passes it, the king never does.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'A parte que quase ninguém sabe. O roque só é impedido pelas **casas que o próprio rei toca**: onde ele começa, cada casa por onde passa e onde chega. No roque grande das pretas, são só e8, d8 e c8. b8 não conta: a torre passa por ela, o rei nunca.\n\nPor enquanto, estamos **só aprendendo**. Logo é a sua vez de tentar.',
    'Only squares **the king itself touches** matter.':
      'Só importam as casas que **o próprio rei toca**.',
    'So: Is Black’s Queenside Castle Still Legal Here, Even With White’s Queen Attacking b8?':
      'Então: o roque grande das pretas ainda é legal aqui, mesmo com a dama branca atacando b8?',
    'Is Black’s queenside castle **still legal** here, with White’s queen on b1 attacking b8?':
      'O roque grande das pretas **ainda é legal** aqui, com a dama branca em b1 atacando b8?',
    Yes: 'Sim',
    No: 'Não',
    'Check which squares **the king** actually touches.':
      'Confira quais casas **o rei** realmente toca.',
    "Yes, it's legal. It doesn't look it. The queen attacks b8, a square the king **never crosses or lands on**, so it changes nothing. Only e8, d8 and c8 matter.":
      'Sim, é legal. Não parece. A dama ataca b8, uma casa por onde o rei **nunca passa nem onde chega**, então isso não muda nada. Só e8, d8 e c8 importam.',
    'One More Thing to Remember': 'Mais uma coisa para lembrar',
    "One more thing: castling is **a king move**. Over the board or online, you move the king two squares toward the rook. Never touch the rook first. That's the habit to build.\n\nFor now, we're **just learning**. You'll try it yourself soon.":
      'Mais uma coisa: o roque é **um lance de rei**. No tabuleiro ou online, você move o rei duas casas em direção à torre. Nunca toque na torre primeiro. Esse é o hábito a criar.\n\nPor enquanto, estamos **só aprendendo**. Logo é a sua vez de tentar.',
    'Castling is always **a king move**, two squares toward the rook.':
      'O roque é sempre **um lance de rei**, duas casas em direção à torre.',
    'Stop the Castle!': 'Impeça o roque!',
    "Now flip it around: you're the one trying to **stop your opponent** from castling. Find the move.":
      'Agora inverta: é você quem tenta **impedir o adversário** de rocar. Encontre o lance.',
    'Time to **take that option away** from your opponent.':
      'Hora de **tirar essa opção** do seu adversário.',
    "Let's Go": 'Vamos lá',
    'Puzzle 1: Cut It Off With a Bishop': 'Problema 1: corte com um bispo',
    'White to move. Black is ready to castle queenside. **Find the move** that stops it.':
      'Brancas jogam. As pretas estão prontas para o roque grande. **Encontre o lance** que impede isso.',
    "Which diagonal from your bishop reaches **Black's back rank**?":
      'Qual diagonal do seu bispo chega à **última fileira das pretas**?',
    "Exactly. Bf5 **covers c8**, the king's landing square. No legal O-O-O for Black now.":
      'Exatamente. Bf5 **controla c8**, a casa de chegada do rei. Agora as pretas não têm O-O-O legal.',
    "That doesn't **stop the castle**. Try again.":
      'Isso não **impede o roque**. Tente de novo.',
    'That stops the castle. It also leaves your bishop **stuck in the corner** for nothing. Find a square that does the same job.':
      'Isso impede o roque. Mas também deixa seu bispo **preso no canto** à toa. Encontre uma casa que faça o mesmo trabalho.',
    'Ba6 also covers c8, same as Bf5, from a **much less useful square**.':
      'Ba6 também controla c8, igual a Bf5, de uma **casa muito menos útil**.',
    "Check. Black can't block or capture, so the king must move, and then queenside castling is **gone for good** (remember Position 1).":
      'Xeque. As pretas não podem bloquear nem capturar, então o rei tem que se mover, e aí o roque grande **acaba de vez** (lembra da Posição 1).',
    "Got it, Qh3 **covers c8**, the king's landing square. Same result, different square.":
      'Isso, Qh3 **controla c8**, a casa de chegada do rei. O mesmo resultado, outra casa.',
    "That works too. It's **check**, so the king has to move. And once the king moves, castling is **gone for good**.":
      'Isso também funciona. É **xeque**, então o rei tem que se mover. E quando o rei se move, o roque **acaba de vez**.',
    "It's **check**, so no castling this turn. Your queen is **hanging**, though: Black takes it with bxc6.":
      'É **xeque**, então não há roque neste lance. Mas sua dama está **pendurada**: as pretas a capturam com bxc6.',
    'Puzzle 2: Cut It Off With a Queen': 'Problema 2: corte com a dama',
    'Same idea, bigger piece. **Find the queen move** that stops Black’s castle.':
      'A mesma ideia, peça maior. **Encontre o lance de dama** que impede o roque das pretas.',
    'Look at the diagonal from h4 or h3. Which back-rank square does it reach, and does **the king pass through it**?':
      'Olhe a diagonal a partir de h4 ou h3. Qual casa da última fileira ela alcança, e **o rei passa por ela**?',
    "Got it, Qh4 **hits d8**, the square the king has to pass through. Doesn't matter that c8 itself is totally safe.":
      'Isso, Qh4 **ataca d8**, a casa por onde o rei tem que passar. Não importa que a própria c8 esteja totalmente segura.',
    'Puzzle 3: Cut It Off With a Knight': 'Problema 3: corte com um cavalo',
    'One more, with a knight. **Find the move** that stops Black’s kingside castle.':
      'Mais um, com um cavalo. **Encontre o lance** que impede o roque pequeno das pretas.',
    "Which knight move attacks a **dark square** right next to Black's king?":
      'Qual lance de cavalo ataca uma **casa escura** bem ao lado do rei preto?',
    "Ne6! It **attacks f8**, right in the king's path. No legal O-O for Black now.":
      'Ne6! Ele **ataca f8**, bem no caminho do rei. Agora as pretas não têm O-O legal.',
    'Repeat Lesson': 'Repetir a lição',
    'You mastered the castling today. Come back tomorrow for the next lesson!':
      'Hoje você dominou as regras do roque. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 16
  'l1-d16-puzzle-time': {
    'Puzzle time!': 'Hora dos problemas!',
    '5 for 5.': '5 de 5.',
    'Puzzle Time!': 'Hora dos problemas!',
    'A puzzle is a chess position where you find the **best move** to win an advantage. This one is simple: one position, one move. Find the piece you can **take for free**. Tap it, then tap where it lands.':
      'Um problema é uma posição de xadrez em que você encontra o **melhor lance** para ganhar vantagem. Este é simples: uma posição, um lance. Encontre a peça que você pode **capturar de graça**. Toque na sua peça e depois na casa onde ela vai cair.',
    'Start Puzzling!': 'Começar os problemas!',
    'White to play: take the free piece': 'Brancas jogam: capture a peça de graça',
    'First one. Scan the board for anything **undefended**.':
      'Primeiro. Procure no tabuleiro algo **sem defesa**.',
    'Queen captured. **Nothing traded back.**': 'Dama capturada. **Nada em troca.**',
    'Not that one. Something here is **hanging**. Look again.':
      'Esse não. Tem algo **pendurado** aqui. Olhe de novo.',
    'Someone left their **queen** out in the open.': 'Alguém deixou a **dama** exposta.',
    "Same idea. Check what your **rook's file** actually covers.":
      'A mesma ideia. Confira o que a **coluna da sua torre** realmente controla.',
    'Rook takes **bishop**. On to the next.': 'Torre captura o **bispo**. Para o próximo.',
    'Not quite. Look at the **file** your rook sits on.':
      'Ainda não. Olhe a **coluna** em que sua torre está.',
    "A **bishop** wandered onto your rook's line.":
      'Um **bispo** entrou na linha da sua torre.',
    'Longer reach this time. Follow the **diagonal** all the way.':
      'Alcance maior desta vez. Siga a **diagonal** até o fim.',
    'All the way **across the board**.': 'Até o **outro lado do tabuleiro**.',
    'Try again. Your bishop sees **further** than it looks.':
      'Tente de novo. Seu bispo enxerga **mais longe** do que parece.',
    'Check the **far corner** of that diagonal.': 'Confira o **canto oposto** dessa diagonal.',
    "Different piece, same question: **what's hanging?**":
      'Outra peça, a mesma pergunta: **o que está pendurado?**',
    "Knight takes the **queen**. That's the whole move.":
      'Cavalo captura a **dama**. Esse é o lance inteiro.',
    "Not that move. Knights jump in an **L**. Check what's in range.":
      'Esse lance não. Cavalos saltam em **L**. Veja o que está ao alcance.',
    "Knights jump in an L. **Queens** don't always see it coming.":
      'Cavalos saltam em L. As **damas** nem sempre veem chegando.',
    'Last one. Find the **free piece** and close it out.':
      'Último. Encontre a **peça de graça** e feche a lição.',
    'Pawn does the work this time. Five puzzles, five pieces. Every one was **there for the taking**.':
      'Desta vez o peão faz o trabalho. Cinco problemas, cinco peças. Todas estavam **ali para serem capturadas**.',
    'Not this time. Pawns only capture **to the side**.':
      'Desta vez não. Peões só capturam **na diagonal**.',
    "Pawns capture **sideways**, not straight. This one's ready.":
      'Peões capturam **na diagonal**, não para a frente. Este está pronto.',
    'You mastered the puzzle solving today. Come back tomorrow for the next lesson!':
      'Hoje você praticou resolver problemas. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 17
  'l1-d17-two-rooks-checkmate': {
    'Two Rooks Checkmate': 'Xeque-mate com duas torres',
    'Two rooks and a lone king. **No king support needed.** Two rooks, working together, force the king to the **edge of the board**.':
      'Duas torres e um rei sozinho. **Não precisa da ajuda do rei.** Duas torres, trabalhando juntas, empurram o rei para a **borda do tabuleiro**.',
    'Spread your rooks out': 'Separe suas torres',
    "The goal: **cut off** the opponent's king. Move the rook to shrink the king's space by **one more line**.":
      'O objetivo: **cortar** o rei adversário. Mova a torre para diminuir o espaço do rei em **mais uma linha**.',
    'Line your rooks up **side by side**, not on the same file. Stacked, they block each other. Spread out, they cover the whole board.':
      'Coloque suas torres **lado a lado**, não na mesma coluna. Empilhadas, elas se bloqueiam. Separadas, cobrem o tabuleiro inteiro.',
    'Not that one. **Spread the rooks out**, not on top of each other.':
      'Esse não. **Separe as torres**, não uma em cima da outra.',
    'Got it!': 'Entendi!',
    'Cut off, then check': 'Corte, depois xeque',
    'Now the king is cut off. One rook holds it there, **the other delivers check**. Make the move.':
      'Agora o rei está cortado. Uma torre o segura ali, **a outra dá xeque**. Faça o lance.',
    "One rook **cuts off a rank** so the king can't cross it. The other checks and **pushes the king back**.":
      'Uma torre **corta uma fileira** para o rei não atravessar. A outra dá xeque e **empurra o rei para trás**.',
    'Not that one. **The other rook** delivers the check.':
      'Essa não. **A outra torre** dá o xeque.',
    'After every check, **the jobs swap**. The rook that just checked becomes the new cutoff. The other lines up the next check.':
      'Depois de cada xeque, **as funções se invertem**. A torre que acabou de dar xeque vira o novo corte. A outra prepara o próximo xeque.',
    'Keep your distance': 'Mantenha distância',
    'The king is closing in on your rook. Slide that rook **as far from the king as possible**, along the same rank.':
      'O rei está se aproximando da sua torre. Deslize essa torre **o mais longe possível do rei**, pela mesma fileira.',
    "Check too close and the king **captures your rook**. Keep the cutoff rook on the same rank, slid all the way across, **out of the king's reach**. Then you push it down another rank.":
      'Dê xeque perto demais e o rei **captura sua torre**. Mantenha a torre do corte na mesma fileira, deslizada até o outro lado, **fora do alcance do rei**. Depois você o empurra mais uma fileira.',
    'Not that one. Slide it all the way across the rank, **away from the king**.':
      'Esse não. Deslize-a até o outro lado da fileira, **longe do rei**.',
    'Now finish it yourself. Same idea, **five moves to mate**.':
      'Agora termine você. A mesma ideia, **cinco lances até o mate**.',
    'Mate in 5: finish it yourself': 'Mate em 5: termine você',
    'First, **cut off the king** when you can. Then split your rooks and **take turns checking**, all the way to mate.':
      'Primeiro, **corte o rei** quando puder. Depois separe as torres e **alterne os xeques** até o mate.',
    'That could work too. Learn the method that **always gets you there** first.':
      'Isso também pode funcionar. Primeiro aprenda o método que **sempre chega lá**.',
    "Ra5 cuts off rank 5. The king can't cross it. Fewer squares, no way back.":
      'Ra5 corta a 5ª fileira. O rei não consegue atravessá-la. Menos casas, sem volta.',
    "Rooks need room to move. Keep them off the same file, or they get in each other's way.":
      'As torres precisam de espaço. Não as deixe na mesma coluna, ou uma atrapalha a outra.',
    'One rook holds the rank. The other checks. Same two jobs, every time.':
      'Uma torre segura a fileira. A outra dá xeque. As mesmas duas funções, sempre.',
    "Same idea, roles swapped. This rook checks now, that one holds the line. The king's running out of board.":
      'A mesma ideia, papéis invertidos. Agora esta torre dá xeque, aquela segura a linha. O rei está ficando sem tabuleiro.',
    'You can checkmate with **two rooks** now. Every time.':
      'Agora você sabe dar xeque-mate com **duas torres**. Sempre.',
    'Repeat lesson': 'Repetir a lição',
    'You mastered the two rooks today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o mate com duas torres. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 18 - druga partija protiv Pawnyja
  'l1-d18-second-game': {
    'Game 2.0': 'Partida 2.0',
    'Second game complete.': 'Segunda partida concluída.',
    'Pawny 2.0': 'Pawny 2.0',
    'Rated 150–350': 'Rating 150–350',
    'Time for Game 2': 'Hora da partida 2',
    "You've covered a lot since your first game. Time to test it. Same Pawny, a little sharper this time. Rated **150 to 350**, and paying more attention. Let's see what stuck.":
      'Você aprendeu muito desde a primeira partida. Hora de testar. O mesmo Pawny, um pouco mais afiado desta vez. Rating de **150 a 350**, e prestando mais atenção. Vamos ver o que ficou.',
    Ready: 'Vamos jogar',
    'Your Second Game': 'Sua segunda partida',
    "Make your first move **whenever you're ready**.":
      'Faça seu primeiro lance **quando quiser**.',
    "Second **real game** down. Still no puzzles, still no hints. That's the part that counts.":
      'Segunda **partida de verdade** jogada. Ainda sem quebra-cabeças, ainda sem dicas. É isso que conta.',
    "I've been practicing since our last game. Don't get used to easy wins.":
      'Andei treinando desde a nossa última partida. Não se acostume com vitórias fáceis.',
    "Still can't tell you why the knight moves like that. Works though.":
      'Ainda não sei explicar por que o cavalo anda assim. Mas funciona.',
    "This one's tighter than our first game. I think.":
      'Esta está mais apertada que a primeira. Eu acho.',
    'I remember losing a piece right about here last time. Not today.':
      'Lembro de perder uma peça bem por aqui da última vez. Hoje não.',
    'Somebody taught me what a fork is. Watch out.':
      'Alguém me ensinou o que é um garfo. Cuidado.',
    'I used to hang my queen every game. Down to every other game now.':
      'Eu deixava a dama pendurada em toda partida. Agora é só em uma sim, outra não.',
    "You've gotten better since Game 1. Rude, honestly.":
      'Você melhorou desde a partida 1. Que falta de educação, sinceramente.',
    'This is the part where I usually panic. Not yet.':
      'Esta é a parte em que eu costumo entrar em pânico. Ainda não.',
    "I looked up 'good chess moves' before this game. Didn't help much.":
      "Pesquisei 'bons lances de xadrez' antes desta partida. Não ajudou muito.",
    "Two games in and I still don't trust my own rooks.":
      'Duas partidas e eu ainda não confio nas minhas torres.',
    "If I win this one, I'm retiring undefeated.":
      'Se eu ganhar esta, me aposento invicto.',
    "You're playing like you've actually done the lessons.":
      'Você está jogando como quem fez as lições de verdade.',
    'I upgraded from clueless to slightly less clueless.':
      'Passei de perdido para um pouco menos perdido.',
    "This board's seen one loss of mine already. Might see two.":
      'Este tabuleiro já viu uma derrota minha. Pode ver duas.',
    'Whatever happens, this one counts more than the first.':
      'Aconteça o que acontecer, esta vale mais que a primeira.',
    'You mastered the second game today. Come back tomorrow for the next lesson!':
      'Hoje você jogou sua segunda partida. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 19
  'l1-d19-pawn-promotion': {
    'Pawn Promotion': 'Promoção do peão',
    'A pawn that reaches the last rank **becomes a queen**. Racing to promote, or **stopping the other side** from doing it, decides plenty of endgames. Two racing drills, two defending.':
      'Um peão que chega à última fileira **vira dama**. Correr para promover, ou **impedir o outro lado** de fazer isso, decide muitos finais. Dois exercícios de corrida, dois de defesa.',
    'White to move: win the race': 'Brancas jogam: vença a corrida',
    'This looks like a real race. Who gets a queen first? **Move fast**.':
      'Parece uma corrida de verdade. Quem faz dama primeiro? **Corra**.',
    'You got there first. **Queen takes queen**, race won.':
      'Você chegou primeiro. **Dama captura dama**, corrida vencida.',
    "You have to be **fast** with your pawn. That's the only real way through.":
      'Seu peão precisa ser **rápido**. É o único caminho de verdade.',
    'Black to move: win the race': 'Pretas jogam: vença a corrida',
    'Your turn to race. **Push and promote** before White does.':
      'Sua vez de correr. **Avance e promova** antes das brancas.',
    'Queen takes queen. You **won the race**.':
      'Dama captura dama. Você **venceu a corrida**.',
    'This is a pawn race. **Whoever queens first wins**.':
      'É uma corrida de peões. **Quem fizer dama primeiro vence**.',
    'Black to move: catch the pawn': 'Pretas jogam: alcance o peão',
    "Stop. Don't just push blindly. Check if your king can **catch the pawn** first. Time to practice stopping a promotion.":
      'Pare. Não avance às cegas. Confira primeiro se seu rei consegue **alcançar o peão**. Hora de treinar como impedir uma promoção.',
    "You caught it. **That's a draw**. Your own pawn can't queen either, for the same reason.":
      'Você o alcançou. **Isso é empate**. Seu próprio peão também não consegue virar dama, pelo mesmo motivo.',
    "That doesn't keep you in the race. Try a square **closer to the pawn's path**.":
      'Isso não mantém você na corrida. Tente uma casa **mais perto do caminho do peão**.',
    'White to move: catch the pawn': 'Brancas jogam: alcance o peão',
    'Same idea, your turn to defend. **Catch the pawn** before it queens.':
      'A mesma ideia, sua vez de defender. **Alcance o peão** antes que ele vire dama.',
    'Pawn caught. You **stopped the promotion**.':
      'Peão alcançado. Você **impediu a promoção**.',
    "That doesn't get you **closer to the pawn**. Think again.":
      'Isso não deixa você **mais perto do peão**. Pense de novo.',
    'You are Pawn Promotion Master!': 'Você é mestre da promoção!',
    'Repeat lesson': 'Repetir a lição',
    'You mastered the pawn promotion today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a promoção do peão. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 20
  'l1-d20-deliver-mate': {
    'Promote & Checkmate': 'Promova e dê xeque-mate',
    'Deliver Mate': 'Dê o mate',
    'Time to deliver mate': 'Hora de dar o mate',
    "You know how to promote a pawn. Now finish the game. Race to a **queen** first, then **checkmate** the lone king with it. Stuck? Hint's got you.":
      'Você sabe promover um peão. Agora termine a partida. Corra para fazer **dama** primeiro e depois dê **xeque-mate** no rei sozinho com ela. Travou? A Dica ajuda.',
    "Let's Start": 'Vamos começar',
    "Take it. **Queen for queen**, and you're up a whole board.":
      'Capture. **Dama por dama**, e o tabuleiro todo fica a seu favor.',
    'White to move: win the race': 'Brancas jogam: vença a corrida',
    'Same idea as before. First queen wins the tempo. **Push**.':
      'A mesma ideia de antes. A primeira dama ganha o tempo. **Avance**.',
    "Now finish it. **Corner the king**. Hint's there if you want it.":
      'Agora termine. **Encurrale o rei**. A Dica está aí, se quiser.',
    'The only way to win this race: **push the pawn**.':
      'O único jeito de vencer esta corrida: **avance o peão**.',
    Start: 'Começar',
    'Bring your **king closer** to the enemy king. Any route works, as long as each step gets nearer.':
      'Traga seu **rei para mais perto** do rei inimigo. Qualquer caminho serve, desde que cada passo chegue mais perto.',
    "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square.":
      'Cuidado, isso é **afogamento**. O rei não tem lance e não está em xeque. Deixe uma casa para ele.',
    "Super, that's checkmate too. Today we're learning the **kiss of death**, though: queen right next to the king, guarded by yours.":
      'Ótimo, isso também é xeque-mate. Mas hoje estamos aprendendo o **beijo da morte**: a dama bem ao lado do rei, protegida pelo seu.',
    "Careful, that's **stalemate**. The king has no move and isn't in check. Leave him a square until the mate.":
      'Cuidado, isso é **afogamento**. O rei não tem lance e não está em xeque. Deixe uma casa para ele até o mate.',
    "No check, just a wall. Rank 4 is closed. The king **can't come down**.":
      'Sem xeque, só um muro. A 4ª fileira está fechada. O rei **não consegue descer**.',
    "The queen sits a **knight's jump** from the king. He's boxed in, a5 to d8.":
      'A dama fica a um **salto de cavalo** do rei. Ele está preso na caixa, de a5 a d8.',
    'Same trick, smaller box. Only **files a to c** left.':
      'O mesmo truque, caixa menor. Sobram só as **colunas de a a c**.',
    'Two files left. Keep **shadowing** him.':
      'Sobram duas colunas. Continue **seguindo** o rei.',
    "He steps, you follow at a **knight's jump**.":
      'Ele dá um passo, você segue a um **salto de cavalo**.',
    "One file left. He's **on the edge**.": 'Sobra uma coluna. Ele está **na borda**.',
    "**REMEMBER THIS, IT MATTERS!** This is the picture you want for every queen mate. The king has just **2 squares**, a7 and a8. Always leave him at least one, or it's **stalemate**. Now it's your king's turn. **King up!**":
      '**LEMBRE-SE DISTO, É IMPORTANTE!** Esta é a imagem que você quer em todo mate de dama. O rei tem só **2 casas**, a7 e a8. Deixe sempre pelo menos uma, senão é **afogamento**. Agora é a vez do seu rei. **Rei para cima!**',
    'The queen holds the box alone. Keep walking toward **c7**.':
      'A dama segura a caixa sozinha. Continue andando em direção a **c7**.',
    'Closer.': 'Mais perto.',
    'One more step.': 'Mais um passo.',
    'Now the queen goes **right next to the king**, guarded by yours.':
      'Agora a dama vai **bem ao lado do rei**, protegida pelo seu.',
    'Checkmate with Queen + King': 'Xeque-mate com dama + rei',
    'No checks. The queen **boxes the king in**, step by step. Then your king comes up.':
      'Sem xeques. A dama **prende o rei na caixa**, passo a passo. Depois seu rei se aproxima.',
    "Not that one. Follow the plan: **box first, no checks**, then bring your king. Hint's there.":
      'Esse não. Siga o plano: **primeiro a caixa, sem xeques**, depois traga seu rei. A Dica está aí.',
    'Checkmate. The **kiss of death**: queen next to the king, guarded by yours.':
      'Xeque-mate. O **beijo da morte**: a dama ao lado do rei, protegida pelo seu.',
    'Congrats! You just delivered a checkmate!':
      'Parabéns! Você acabou de dar xeque-mate!',
    'Repeat lesson': 'Repetir a lição',
    'You mastered the checkmate today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o xeque-mate. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 21
  'l1-d21-opposition': {
    'King Opposition': 'Oposição dos reis',
    Opposition: 'Oposição',
    "Two kings, **one empty square** between them. Whoever has to move first **gives ground**. That's what decides who promotes a pawn, or who's shut out for good.":
      'Dois reis, **uma casa vazia** entre eles. Quem tem que jogar primeiro **cede terreno**. É isso que decide quem promove um peão, ou quem fica de fora de vez.',
    'This is **opposition**. Kings facing off, one empty square between them, **same file or rank**. Whoever has to move gives ground. That lost ground is what lets a pawn slip through, or keeps one shut out for good.':
      'Isto é **oposição**. Reis frente a frente, uma casa vazia entre eles, **na mesma coluna ou fileira**. Quem tem que jogar cede terreno. Esse terreno perdido é o que deixa um peão passar, ou o mantém barrado de vez.',
    'Opposition: **one square** between, same file or rank.':
      'Oposição: **uma casa** entre eles, na mesma coluna ou fileira.',
    'Got it!': 'Entendi!',
    'Take the Opposition': 'Tome a oposição',
    'Play the move that takes the **opposition**.':
      'Jogue o lance que toma a **oposição**.',
    "That's it. Same file, **one square gap**, black has to move next.":
      'É isso. Mesma coluna, **uma casa de distância**, e as pretas têm que jogar.',
    'Not lined up yet. Same file or rank, **one square** between the kings.':
      'Ainda não estão alinhados. Mesma coluna ou fileira, **uma casa** entre os reis.',
    'Diagonal Opposition': 'Oposição diagonal',
    "Opposition doesn't need to be in a straight line. **Same diagonal**, one square between them, works exactly the same way.":
      'A oposição não precisa ser em linha reta. **Na mesma diagonal**, com uma casa entre eles, funciona exatamente do mesmo jeito.',
    'Opposition works on the **diagonal** too.':
      'A oposição também funciona na **diagonal**.',
    'Find the Diagonal': 'Encontre a diagonal',
    'Now find the **diagonal opposition**.': 'Agora encontre a **oposição diagonal**.',
    "Same idea, different angle. The gap's **on the diagonal** now. Black still has to give way.":
      'A mesma ideia, outro ângulo. A distância agora está **na diagonal**. As pretas continuam tendo que ceder.',
    'Not on the diagonal yet. Same distance from the corner square, **one gap** between the kings.':
      'Ainda não está na diagonal. A mesma distância da casa do canto, **uma casa** entre os reis.',
    "Good, that's the other kind of opposition. We need **the parallel one** here to keep the king out.":
      'Boa, esse é o outro tipo de oposição. Aqui precisamos da **oposição paralela** para manter o rei de fora.',
    "That still keeps the win, just not the opposition trick we're drilling. Try the move that **takes the opposition**.":
      'Isso ainda mantém a vitória, só não é o truque da oposição que estamos treinando. Tente o lance que **toma a oposição**.',
    'Opposition Earns the Win': 'A oposição garante a vitória',
    "Here's why opposition actually matters! You've got the technique. Now use it: an extra pawn, and **opposition gets it home**.":
      'Aqui está por que a oposição realmente importa! Você já tem a técnica. Agora use: um peão a mais, e **a oposição o leva até o fim**.',
    "The king can't get back in front of the pawn now. **Attack c8** next. That's the square your pawn needs to promote. **Play Kd7**.":
      'Agora o rei não consegue voltar para a frente do peão. Em seguida, **ataque c8**. É a casa de que seu peão precisa para ser promovido. **Jogue Kd7**.',
    "Now there's a **clear path to promotion**. That's why opposition matters.":
      'Agora há um **caminho livre até a promoção**. É por isso que a oposição importa.',
    'That lets the king back in front of the pawn. Look for the move that **takes the opposition** instead.':
      'Isso deixa o rei voltar para a frente do peão. Procure, em vez disso, o lance que **toma a oposição**.',
    "Good, that's the other kind of opposition. We need **the parallel one** here.":
      'Boa, esse é o outro tipo de oposição. Aqui precisamos da **oposição paralela**.',
    'Opposition Works Both Ways': 'A oposição funciona dos dois lados',
    'Same idea, other side. Find the move that boots the white king **off d1**.':
      'A mesma ideia, do outro lado. Encontre o lance que tira o rei branco **de d1**.',
    "Opposition doesn't care about color. Whoever takes it wins the tempo. **Attack d1** next. That's the square your pawn needs to promote. **Play Kc2**.":
      'A oposição não liga para a cor. Quem a toma ganha o tempo. Em seguida, **ataque d1**. É a casa de que seu peão precisa para ser promovido. **Jogue Kc2**.',
    'That lets the white king slip back. Look for the move that **takes the opposition** instead.':
      'Isso deixa o rei branco voltar. Procure, em vez disso, o lance que **toma a oposição**.',
    'Repeat lesson': 'Repetir a lição',
    'You mastered the opposition today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a oposição. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 22
  'l1-d22-material': {
    Material: 'Material',
    "What's a position evaluation?": 'O que é a avaliação de uma posição?',
    "Every position has a score. Part of that score is **material**: who's holding more piece value. Today you learn to count it. Get it right and **you'll know what to play for** before you make a move.":
      'Toda posição tem uma pontuação. Parte dela é o **material**: quem tem mais valor em peças. Hoje você aprende a contar isso. Acerte e **você vai saber pelo que jogar** antes de fazer um lance.',
    'Who has the material advantage?': 'Quem tem a vantagem material?',
    'Just pawns here. Count them.': 'Só peões aqui. Conte.',
    White: 'Brancas',
    Black: 'Pretas',
    "Count again. I'm not convinced Black's ahead there. **Pawn 1, knight 3, bishop 3, rook 5, queen 9.**":
      'Conte de novo. Não acho que as pretas estejam na frente aí. **Peão 1, cavalo 3, bispo 3, torre 5, dama 9.**',
    "Pawn: 1. Knight: 3. Bishop: 3. Rook: 5. Queen: 9. King: can't be traded. Now do the math. Simple math for you.":
      'Peão: 1. Cavalo: 3. Bispo: 3. Torre: 5. Dama: 9. Rei: não pode ser trocado. Agora faça a conta. Matemática simples para você.',
    "That's the first read in every position, before a single move gets played. More material, you press it. Less material, you find another plan. This is where strategy starts.":
      'Essa é a primeira leitura de qualquer posição, antes de um único lance. Mais material, você pressiona. Menos material, você procura outro plano. É aqui que a estratégia começa.',
    'Quick refresher': 'Revisão rápida',
    "Here's what each piece is **worth**:": 'Veja quanto cada peça **vale**:',
    '♙ Pawn: 1': '♙ Peão: 1',
    '♘ Knight: 3': '♘ Cavalo: 3',
    '♗ Bishop: 3': '♗ Bispo: 3',
    '♖ Rook: 5': '♖ Torre: 5',
    '♕ Queen: 9': '♕ Dama: 9',
    "♔ King: ∞ (can't be traded)": '♔ Rei: ∞ (não pode ser trocado)',
    "Let's Start": 'Vamos começar',
    'One knight makes the difference. Spot it?': 'Um cavalo faz a diferença. Consegue ver?',
    "Count again. I'm not convinced White's ahead there. **Pawn 1, knight 3, bishop 3, rook 5, queen 9.**":
      'Conte de novo. Não acho que as brancas estejam na frente aí. **Peão 1, cavalo 3, bispo 3, torre 5, dama 9.**',
    'One rook says it all.': 'Uma torre diz tudo.',
    'One bishop tips the scale.': 'Um bispo desequilibra a balança.',
    "Count the **rooks** first, this one's not close.":
      'Conte as **torres** primeiro, esta não está apertada.',
    "Don't just scan the center, check **every square**.":
      'Não olhe só o centro, confira **todas as casas**.',
    'A queen against two rooks. **Numbers over feelings**.':
      'Uma dama contra duas torres. **Números acima de impressões**.',
    'Just **one extra pawn** can be the whole story.':
      'Só **um peão a mais** pode ser a história toda.',
    'Two bishops against one rook. **Add it up**.':
      'Dois bispos contra uma torre. **Some**.',
    'You count material now.': 'Agora você sabe contar material.',
    'Repeat lesson': 'Repetir a lição',
    'You mastered the material today. Come back tomorrow for the next lesson!':
      'Hoje você aprendeu a contar material. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 23
  'l1-d23-bridge': {
    'Learn & Quiz Time': 'Hora de aprender e do quiz',
    'Chess Essentials': 'O essencial do xadrez',
    'Rule number 1: "Up material? Start trading."':
      'Regra número 1: "Com material a mais? Comece a trocar."',
    "Fewer pieces on the board favors the side that's already ahead. Trade knights, bishops, rooks, queens. **Keep your pawns**, they're your endgame plan.":
      'Menos peças no tabuleiro favorecem quem já está na frente. Troque cavalos, bispos, torres, damas. **Fique com seus peões**, eles são seu plano para o final.',
    'Start quiz': 'Começar o quiz',
    'Question 1 of 10': 'Pergunta 1 de 10',
    "You're **ahead in material**. What's usually the smart plan?":
      'Você está **com material a mais**. Qual costuma ser o plano inteligente?',
    'Trade pieces, keep your pawns': 'Trocar peças, ficar com os peões',
    'Trade pawns, keep your pieces': 'Trocar peões, ficar com as peças',
    'Avoid every trade': 'Evitar todas as trocas',
    "That's it.": 'É isso.',
    'Right.': 'Certo.',
    "That's the one.": 'Essa é a resposta.',
    "Here's **how you did**.": 'Veja **como você foi**.',
    'Question 2 of 10': 'Pergunta 2 de 10',
    'When does the king become a **fighting piece**?':
      'Quando o rei vira uma **peça de combate**?',
    'The opening': 'Na abertura',
    'The middlegame': 'No meio-jogo',
    'The endgame': 'No final',
    'Quick refresher': 'Revisão rápida',
    "Here's what each piece is **worth**:": 'Veja quanto cada peça **vale**:',
    '♙ Pawn: 1': '♙ Peão: 1',
    '♘ Knight: 3': '♘ Cavalo: 3',
    '♗ Bishop: 3': '♗ Bispo: 3',
    '♖ Rook: 5': '♖ Torre: 5',
    '♕ Queen: 9': '♕ Dama: 9',
    "♔ King: ∞ (can't be traded)": '♔ Rei: ∞ (não pode ser trocado)',
    'Question 3 of 10': 'Pergunta 3 de 10',
    'Which piece is **worth the most**?': 'Qual peça **vale mais**?',
    Rook: 'Torre',
    Queen: 'Dama',
    Bishop: 'Bispo',
    'Question 4 of 10': 'Pergunta 4 de 10',
    'Where did chess **originally come from**?': 'De onde o xadrez **veio originalmente**?',
    India: 'Índia',
    Italy: 'Itália',
    China: 'China',
    'Question 5 of 10': 'Pergunta 5 de 10',
    'What do we call the rows that go **from 1 to 8** on the board?':
      'Como se chamam as linhas numeradas **de 1 a 8** no tabuleiro?',
    Files: 'Colunas',
    Ranks: 'Fileiras',
    Diagonals: 'Diagonais',
    'Question 6 of 10': 'Pergunta 6 de 10',
    'Which phase comes **right after the opening**?':
      'Qual fase vem **logo depois da abertura**?',
    Endgame: 'Final',
    Middlegame: 'Meio-jogo',
    Checkmate: 'Xeque-mate',
    'Question 7 of 10': 'Pergunta 7 de 10',
    "What's it called when your pawn **reaches the last rank** and becomes a queen?":
      'Como se chama quando seu peão **chega à última fileira** e vira dama?',
    'En passant': 'En passant',
    Castling: 'Roque',
    Promotion: 'Promoção',
    'Castling: yes or no': 'Roque: sim ou não',
    "You can castle if **neither the king nor that rook has moved**, nothing sits between them, and the king isn't in check, doesn't pass through check, and doesn't land in check. Break any of those, it's off the table.":
      'Você pode rocar se **nem o rei nem aquela torre se moveram**, não há nada entre eles, e o rei não está em xeque, não passa por uma casa atacada e não termina em xeque. Quebre qualquer uma dessas regras e o roque está fora.',
    'Question 8 of 10': 'Pergunta 8 de 10',
    "You **can't castle** if...": 'Você **não pode rocar** se...',
    'Your king has already moved': 'Seu rei já se moveu',
    'Your bishop already moved.': 'Seu bispo já se moveu.',
    'You have more pawns than your opponent': 'Você tem mais peões que o adversário',
    'Question 9 of 10': 'Pergunta 9 de 10',
    'How many **squares** are on a chessboard?':
      'Quantas **casas** tem um tabuleiro de xadrez?',
    'Question 10 of 10': 'Pergunta 10 de 10',
    'How many **pawns** does each player start with?':
      'Com quantos **peões** cada jogador começa?',
    'Absolute genius': 'Genialidade total',
    'Absolute genius! Total chess mastery, **not a single wrong answer**!':
      'Genialidade total! Domínio completo do xadrez, **nenhuma resposta errada**!',
    'So close': 'Por muito pouco',
    'So close! Just **one wrong answer** kept you from ultimate chess glory.':
      'Por muito pouco! Só **uma resposta errada** separou você da glória máxima do xadrez.',
    'Sharp mind': 'Mente afiada',
    "Sharp mind! That's a **serious display** of chess knowledge.":
      'Mente afiada! Isso é uma **demonstração séria** de conhecimento de xadrez.',
    'Solid score': 'Pontuação sólida',
    'Solid score! You clearly **know your chess stuff**, almost impressed!':
      'Pontuação sólida! Você claramente **entende de xadrez**, quase impressionante!',
    'Not bad': 'Nada mal',
    'Not bad! Your chess brain is definitely **starting to kick in**.':
      'Nada mal! Seu cérebro enxadrístico definitivamente está **começando a funcionar**.',
    'Halfway there': 'Metade do caminho',
    'Halfway there! Average score, yet we both know you can **push higher**.':
      'Metade do caminho! Pontuação mediana, mas nós dois sabemos que você consegue **ir mais longe**.',
    Ouch: 'Ai',
    'Not a total disaster, yet your chess IQ is taking a hit. **Try again!**':
      'Não é um desastre total, mas seu QI de xadrez levou um golpe. **Tente de novo!**',
    'Keep practicing': 'Continue praticando',
    'Chess trivia is tough, yet you can definitely **do better** than this!':
      'Curiosidades de xadrez são difíceis, mas você com certeza consegue **fazer melhor** que isso!',
    'Needs work': 'Precisa melhorar',
    "Well, at least it's not a 1/10... barely! **Hit retry** and test your brain again.":
      'Bom, pelo menos não foi 1/10... por pouco! **Tente de novo** e teste seu cérebro outra vez.',
    'Back to the books': 'De volta aos livros',
    'Ouch! Did you guess every answer with your eyes closed? Time to **open the books**!':
      'Ai! Você chutou todas as respostas de olhos fechados? Hora de **abrir os livros**!',
    'Repeat Quiz': 'Repetir o quiz',
    'You mastered the chess essentials today. Come back tomorrow for the next lesson!':
      'Hoje você revisou o essencial do xadrez. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 24 - treca partija protiv Pawnyja
  'l1-d24-third-game': {
    'Game 3.0': 'Partida 3.0',
    'Third game complete.': 'Terceira partida concluída.',
    'Pawny 3.0': 'Pawny 3.0',
    'Rated 200–400': 'Rating 200–400',
    'Time for Game 3': 'Hora da partida 3',
    "Two games down against Pawny. This is the third, and **the sharpest yet**. Rated **200 to 400**. Let's see how close this one really is.":
      'Duas partidas jogadas contra o Pawny. Esta é a terceira, e **a mais afiada até agora**. Rating de **200 a 400**. Vamos ver o quanto esta vai ser equilibrada.',
    Ready: 'Vamos jogar',
    'Game 3': 'Partida 3',
    "Make your first move **whenever you're ready**.":
      'Faça seu primeiro lance **quando quiser**.',
    "Third real game down. Still no puzzles, still no hints. **Three in a row** now, that's the part that counts.":
      'Terceira partida de verdade jogada. Ainda sem quebra-cabeças, ainda sem dicas. **Três seguidas** agora, é isso que conta.',
    "Third game. I'm basically a veteran now.":
      'Terceira partida. Agora sou praticamente um veterano.',
    'I actually knew that opening had a name this time.':
      'Desta vez eu sabia que essa abertura tinha nome.',
    "Two games taught me a few things. Let's see if I actually learned them.":
      'Duas partidas me ensinaram algumas coisas. Vamos ver se eu aprendi mesmo.',
    "I still count on my fingers sometimes. Don't judge.":
      'Às vezes ainda conto nos dedos. Não me julgue.',
    'This one I actually prepared for. Barely.':
      'Para esta eu até me preparei. Mais ou menos.',
    "Whatever the score is between us, today's the one that matters.":
      'Seja qual for o placar entre nós, hoje é o que importa.',
    'Someone told me castling early is good. I did it. Feels weird.':
      'Alguém me disse que rocar cedo é bom. Fiz o roque. Parece estranho.',
    "I've stopped hanging my queen in move ten. Progress.":
      'Parei de deixar a dama pendurada no lance dez. Progresso.',
    "I've watched two of my own games back. Learned more than I expected.":
      'Revi duas das minhas partidas. Aprendi mais do que esperava.',
    "This board doesn't scare me anymore. The position still does.":
      'Este tabuleiro não me assusta mais. A posição ainda assusta.',
    "I know what a fork is now. Doesn't mean I can dodge one.":
      'Agora sei o que é um garfo. Não quer dizer que eu consiga escapar de um.',
    'Third game, same nerves, slightly better math.':
      'Terceira partida, o mesmo nervosismo, a matemática um pouco melhor.',
    "If this one goes sideways, I'm blaming the opening.":
      'Se esta der errado, a culpa é da abertura.',
    "I've read about the endgame. Reading and playing are different things.":
      'Já li sobre o final. Ler e jogar são coisas diferentes.',
    "Two games made me stubborn, not smart. Let's go.":
      'Duas partidas me deixaram teimoso, não esperto. Vamos lá.',
    'You mastered the third game today. Come back tomorrow for the next lesson!':
      'Hoje você jogou sua terceira partida. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 25
  'l1-d25-mate-in-one': {
    'Checkmate in One with the Queen': 'Xeque-mate em um com a dama',
    '5 for 5.': '5 de 5.',
    'Mate in One': 'Mate em um',
    'Mate in one': 'Mate em um',
    "Five positions, **one move each**. Your job: **find checkmate**. Tap the piece, then tap the square it mates from. Stuck? The hint's always there.":
      'Cinco posições, **um lance cada**. Sua tarefa: **encontrar o xeque-mate**. Toque na peça e depois na casa de onde ela dá mate. Travou? A Dica está sempre aí.',
    'Deliver Mate!': 'Dê o mate!',
    'Queen mates on the back rank': 'A dama dá mate na última fileira',
    'Find the move that ends it. **His own pawns** are in the way.':
      'Encontre o lance que termina. **Os próprios peões dele** estão no caminho.',
    "King's **out of moves**. Mate.": 'O rei está **sem lances**. Mate.',
    "Not yet. Look at what's **blocking his own escape**.":
      'Ainda não. Veja o que está **bloqueando a própria fuga dele**.',
    'His pawns never left home. Now they\'re the trap. Check the **back rank**.':
      'Os peões dele nunca saíram de casa. Agora eles são a armadilha. Confira a **última fileira**.',
    'Queen mates with knight support': 'A dama dá mate com apoio do cavalo',
    "One move. Your knight's **already helping**.": 'Um lance. Seu cavalo **já está ajudando**.',
    "Not one square left. **That's mate.**": 'Não sobrou nenhuma casa. **Isso é mate.**',
    'Not that square. The **knight** already covers one side.':
      'Essa casa não. O **cavalo** já controla um lado.',
    'The knight already covers his escape. Find the **queen move** that finishes it.':
      'O cavalo já controla a fuga dele. Encontre o **lance de dama** que termina.',
    'Queen and bishop mate': 'Mate de dama e bispo',
    "One move finishes this. Your bishop's **lined up**.":
      'Um lance termina isto. Seu bispo **já está alinhado**.',
    'Queen and bishop **close the door**. Mate.': 'Dama e bispo **fecham a porta**. Mate.',
    'Not quite. Your **bishop** already does half the work.':
      'Ainda não. Seu **bispo** já faz metade do trabalho.',
    "Your bishop's already lined up. Bring the **queen in behind it**.":
      'Seu bispo já está alinhado. Traga a **dama atrás dele**.',
    'Queen and rook mate': 'Mate de dama e torre',
    'One move. Your rook already **cuts off an escape**.':
      'Um lance. Sua torre já **corta uma fuga**.',
    'Rook cuts, **queen finishes**. Mate.': 'A torre corta, **a dama termina**. Mate.',
    'Not that one. The **rook** already holds one side.':
      'Esse não. A **torre** já segura um lado.',
    'The rook already cut off one side. **Queen takes the other.**':
      'A torre já cortou um lado. **A dama fica com o outro.**',
    'Queen and pawn mate': 'Mate de dama e peão',
    "One move. That pawn's doing **more than you think**.":
      'Um lance. Esse peão está fazendo **mais do que você pensa**.',
    'Five mates, five patterns, **one queen**. You found the move each time.':
      'Cinco mates, cinco padrões, **uma dama**. Você encontrou o lance todas as vezes.',
    'Not yet. One **pawn** already does half the job.':
      'Ainda não. Um **peão** já faz metade do trabalho.',
    'One pawn, one queen, **nowhere for the king** to go.':
      'Um peão, uma dama, **nenhum lugar para o rei** ir.',
    'You mastered the mate in one today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o mate em um. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 26
  'l1-d26-perpetual-check': {
    'Perpetual Check': 'Xeque perpétuo',
    "That's perpetual check.": 'Isso é xeque perpétuo.',
    'Perpetual check': 'Xeque perpétuo',
    'Check the king again and again. If it can never get away, **neither side can make progress**. That forces a draw. This is a **perpetual check**.':
      'Dê xeque no rei de novo e de novo. Se ele nunca consegue escapar, **nenhum dos lados consegue progredir**. Isso força o empate. Isto é um **xeque perpétuo**.',
    "Let's go": 'Vamos lá',
    'The queen alone chases a king with nowhere to hide':
      'A dama sozinha persegue um rei sem onde se esconder',
    "The queen alone chases this king, and **any check works**. Give check, over and over - that's the whole idea.":
      'A dama sozinha persegue este rei, e **qualquer xeque serve**. Dê xeque, de novo e de novo: essa é a ideia toda.',
    "Why perpetual check? When you're **down on material**, a draw is a good result. Now see it in real positions.":
      'Por que xeque perpétuo? Quando você está **com menos material**, um empate é um bom resultado. Agora veja em posições reais.',
    "The point: **check the king again and again**. Press Hint if you're stuck.":
      'A ideia: **dar xeque no rei de novo e de novo**. Toque em Dica se travar.',
    "That's a check, just not the safe one. Find the check that keeps the king running forever.":
      'Isso é xeque, mas não o seguro. Encontre o xeque que mantém o rei fugindo para sempre.',
    'Any legal check works here. **Keep the king running.**':
      'Aqui qualquer xeque legal serve. **Mantenha o rei fugindo.**',
    "Let's go!": 'Vamos lá!',
    'Down material, saving half a point with a perpetual':
      'Com menos material, salvando meio ponto com um xeque perpétuo',
    "Black is up in material. You're not winning this one. **The draw is sitting right here**. Don't let the king breathe.":
      'As pretas estão com mais material. Você não vai ganhar esta. **O empate está bem aqui**. Não deixe o rei respirar.',
    "Same two squares, over and over. Black can't stop it. **Draw by repetition.**":
      'As mesmas duas casas, de novo e de novo. As pretas não conseguem impedir. **Empate por repetição.**',
    "That's not check. Down this much material, **check is all you've got**. Try again, or use Hint.":
      'Isso não é xeque. Com tanto material a menos, **o xeque é tudo o que você tem**. Tente de novo ou use a Dica.',
    "That's a check, just not the one that holds the draw. Stick to the safe square.":
      'Isso é xeque, mas não o que segura o empate. Fique na casa segura.',
    'One of **two squares** keeps this going. Hint shows you which.':
      'Uma de **duas casas** mantém isso. A Dica mostra qual.',
    'A perpetual check along the 6th rank': 'Um xeque perpétuo pela 6ª fileira',
    'Find the perpetual check along **the 6th rank**. Black is stronger on material here, and a draw would suit you. Just dance along the 6th rank.':
      'Encontre o xeque perpétuo pela **6ª fileira**. Aqui as pretas têm mais material, e um empate é bom para você. É só dançar pela 6ª fileira.',
    'Check, check, check. The king **never gets a say**. Three examples, one pattern.':
      'Xeque, xeque, xeque. O rei **nunca tem vez**. Três exemplos, um padrão.',
    'Not check. Black is ahead on material. Stay on the **6th rank** and keep checking.':
      'Não é xeque. As pretas estão com mais material. Fique na **6ª fileira** e continue dando xeque.',
    "That's a check, just not the one that keeps the dance going. Find the safe square on the 6th rank.":
      'Isso é xeque, mas não o que mantém a dança. Encontre a casa segura na 6ª fileira.',
    'Stay on the **6th rank**. Hint shows you the exact square.':
      'Fique na **6ª fileira**. A Dica mostra a casa exata.',
    'You mastered the perpetual check today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o xeque perpétuo. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 27
  'l1-d27-chess-notation': {
    'Chess Notation': 'Notação de xadrez',
    'You can read the board now.': 'Agora você sabe ler o tabuleiro.',
    'Chess notation': 'Notação de xadrez',
    'The board is built from files, A to H, and ranks, 1 to 8. Put them together and every square gets its own name: **a first name** (the letter) and **a last name** (the number).':
      'O tabuleiro é formado por colunas, de A a H, e fileiras, de 1 a 8. Junte as duas e cada casa ganha seu próprio nome: **um nome** (a letra) e **um sobrenome** (o número).',
    "Let's learn!": 'Vamos aprender!',
    "Notation isn't just for writing moves down. It's how you **see the whole board in your head**, and count moves ahead before you touch a piece.":
      'A notação não serve só para anotar lances. É assim que você **vê o tabuleiro inteiro na cabeça** e calcula lances antes de tocar numa peça.',
    "Let's get started.": 'Vamos começar.',
    "Let's go!": 'Vamos lá!',
    'Name the square': 'Diga o nome da casa',
    "What's this square **called**?": 'Como se **chama** esta casa?',
    "Right. That's e4.": 'Isso. É e4.',
    'Read it in **two steps**: find the letter below the square, then the number beside it. That\'s your square.':
      'Leia em **dois passos**: encontre a letra abaixo da casa, depois o número ao lado. Essa é a sua casa.',
    'Square named.': 'Casa nomeada.',
    "Right. That's a1.": 'Isso. É a1.',
    "Right. That's h8.": 'Isso. É h8.',
    "Right. That's c6.": 'Isso. É c6.',
    "Right. That's f2.": 'Isso. É f2.',
    'Find the square': 'Encontre a casa',
    "Now I'll give you the square. Find it on the board and mark it for me, right-click it on desktop, or tap it if you're on mobile. Find **d5**.":
      'Agora eu digo a casa. Encontre-a no tabuleiro e marque para mim: clique com o botão direito no computador ou toque nela no celular. Encontre **d5**.',
    "Let's read this one together. Follow the rank across, and the file up. Where they cross, that's your square.":
      'Vamos ler esta juntos. Siga a fileira na horizontal e a coluna para cima. Onde elas se cruzam, essa é a sua casa.',
    "Here's **the square**. Take a look, then we move on.":
      'Aqui está **a casa**. Dê uma olhada e depois seguimos.',
    "That's it. **Next square.**": 'É isso. **Próxima casa.**',
    'Find **b3**.': 'Encontre **b3**.',
    'Find **g7**.': 'Encontre **g7**.',
    'Find **a4**.': 'Encontre **a4**.',
    'Find **h1**.': 'Encontre **h1**.',
    'Now you learn how to **write moves**.': 'Agora você aprende a **anotar lances**.',
    'Yeah!': 'Bora!',
    'Writing moves': 'Anotando lances',
    'In notation: King is **K**, Queen **Q**, Rook **R**, Bishop **B**, Knight **N**. Pawns get **no letter**, just the square they land on. Clear?':
      'Na notação (com as letras dos nomes em inglês): rei é **K**, dama **Q**, torre **R**, bispo **B**, cavalo **N**. Os peões **não têm letra**, só a casa onde chegam. Ficou claro?',
    'Clear.': 'Claro.',
    'Got it!': 'Entendi!',
    "Now that's clear, let's learn the order: first write the piece letter, then the file letter, then the rank number. An example is **Qd2**. Ready?":
      'Agora que ficou claro, vamos aprender a ordem: primeiro a letra da peça, depois a letra da coluna, depois o número da fileira. Um exemplo é **Qd2**. Vamos?',
    'Ready.': 'Vamos.',
    'Yeap!': 'Bora!',
    'Write the move': 'Anote o lance',
    'The knight just landed on f3. How would you write this move?':
      'O cavalo acabou de chegar em f3. Como você anotaria este lance?',
    'Right.': 'Isso.',
    'Read it again: **letter below, number beside**. Where they cross is your square. Only one option matches.':
      'Leia de novo: **letra embaixo, número ao lado**. Onde se cruzam é a sua casa. Só uma opção bate.',
    'Move written.': 'Lance anotado.',
    'The queen just landed on h3. How would you write this move?':
      'A dama acabou de chegar em h3. Como você anotaria este lance?',
    'The bishop just landed on g2. How would you write this move?':
      'O bispo acabou de chegar em g2. Como você anotaria este lance?',
    'With pawns, remember: you never write a letter first, just the square it lands on. How would you write this move?':
      'Com os peões, lembre-se: você nunca escreve uma letra antes, só a casa onde ele chega. Como você anotaria este lance?',
    Pa4: 'Pa4',
    'Pawns **never get a letter** in notation, just their square.':
      'Os peões **nunca têm letra** na notação, só a casa.',
    'The rook just landed on d1. How would you write this move?':
      'A torre acabou de chegar em d1. Como você anotaria este lance?',
    'The king just landed on g1. How would you write this move?':
      'O rei acabou de chegar em g1. Como você anotaria este lance?',
    "Every square has a name. Every move has a notation. That's **the whole language**.":
      'Cada casa tem um nome. Cada lance tem uma notação. Essa é **a linguagem inteira**.',
    'You mastered the chess notation today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a notação de xadrez. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 28
  'l1-d28-first-opening-london': {
    'My First Opening with White - London': 'Minha primeira abertura de brancas: Londres',
    'You played your first opening! 🎉': 'Você jogou sua primeira abertura! 🎉',
    'Your First Opening': 'Sua primeira abertura',
    "Now you're a real Player. It's time to learn the first moves of **an opening**. Let's start with a simple one and learn step by step!":
      'Agora você já joga de verdade. É hora de aprender os primeiros lances de **uma abertura**. Vamos começar com uma simples e aprender passo a passo!',
    Start: 'Começar',
    'Your First Opening: The London System': 'Sua primeira abertura: o Sistema Londres',
    "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of Black.":
      'Vamos jogar juntos, **um lance de cada vez**. Siga a seta, eu cuido das pretas.',
    "Not quite. Follow **the London System's** plan.":
      'Ainda não. Siga o plano do **Sistema Londres**.',
    "That's an **illegal move**. Follow the London System line. Stuck? Tap **Hint**.":
      'Esse é um **lance ilegal**. Siga a linha do Sistema Londres. Travou? Toque em **Dica**.',
    '**The London System** starts in the center. Both sides grab a central pawn right away.':
      '**O Sistema Londres** começa pelo centro. Os dois lados ocupam o centro com um peão logo de cara.',
    'Knights **develop** first, nothing fancy yet.':
      'Os cavalos **se desenvolvem** primeiro, nada de especial ainda.',
    'The bishop leaves home for **f4** before the e-pawn can box it in. That\'s the whole point of the London. Black opens a path for the other bishop.':
      'O bispo sai de casa para **f4** antes que o peão da coluna e o prenda. Essa é a ideia toda do Londres. As pretas abrem caminho para o outro bispo.',
    'White **supports the center**. Black develops, eyeing the bishop on f4.':
      'As brancas **apoiam o centro**. As pretas se desenvolvem, de olho no bispo em f4.',
    'Rather than trade it off, the bishop steps back to **g3**. Black castles into safety.':
      'Em vez de trocá-lo, o bispo recua para **g3**. As pretas rocam e ficam seguras.',
    'The last knight joins in. Black strikes back at the center with **c5**.':
      'O último cavalo entra no jogo. As pretas contra-atacam o centro com **c5**.',
    'White **reinforces d4**. Black finishes developing.':
      'As brancas **reforçam d4**. As pretas terminam o desenvolvimento.',
    'The other bishop joins the game. Black **trades off** the one on g3.':
      'O outro bispo entra no jogo. As pretas **trocam** o de g3.',
    "You just played a complete London System, from the first pawn move to a safe, developed position. **Castled king, solid center, every piece in play.** That's a real opening.":
      'Você acabou de jogar um Sistema Londres completo, do primeiro lance de peão até uma posição segura e desenvolvida. **Rei rocado, centro sólido, todas as peças em jogo.** Isso é uma abertura de verdade.',
    "Now let's see if it stuck. Same opening, this time **from memory**.":
      'Agora vamos ver se ficou na memória. A mesma abertura, desta vez **de memória**.',
    'Test Yourself: The London System': 'Teste-se: o Sistema Londres',
    "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of Black.":
      'Vamos ver se ficou na memória. Jogue a mesma abertura de novo, desta vez **de memória**. Eu cuido das pretas.',
    'Think back to the **pattern** you just played.':
      'Lembre-se do **padrão** que você acabou de jogar.',
    'You know **the London System** now. That line is yours.':
      'Agora você conhece **o Sistema Londres**. Essa linha é sua.',
    'Test Opening': 'Testar a abertura',
    'You mastered the the London System today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o Sistema Londres. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 29
  'l1-d29-first-opening-caro-kann': {
    'My First Opening with Black - Caro-Kann': 'Minha primeira abertura de pretas: Caro-Kann',
    'You played your first opening as Black! 🎉':
      'Você jogou sua primeira abertura de pretas! 🎉',
    'Your First Opening (Black)': 'Sua primeira abertura (pretas)',
    'Your First Opening with Black': 'Sua primeira abertura de pretas',
    "You've learned your first moves with White, but now let's do **Black**. Easy and simple, as always!":
      'Você já aprendeu seus primeiros lances de brancas, agora vamos às **pretas**. Fácil e simples, como sempre!',
    Start: 'Começar',
    'Your First Opening: The Caro-Kann Defense': 'Sua primeira abertura: a Defesa Caro-Kann',
    "Let's play it together, **one move at a time**. Follow the arrow, I'll take care of White.":
      'Vamos jogar juntos, **um lance de cada vez**. Siga a seta, eu cuido das brancas.',
    "Not quite. Follow **the Caro-Kann's** plan.": 'Ainda não. Siga o plano da **Caro-Kann**.',
    "That's an **illegal move**. Follow the Caro-Kann line. Stuck? Tap **Hint**.":
      'Esse é um **lance ilegal**. Siga a linha da Caro-Kann. Travou? Toque em **Dica**.',
    '**The Caro-Kann** starts with c6, preparing ...d5 without blocking the light-squared bishop, the usual problem in the French. White claims more center with d4.':
      '**A Caro-Kann** começa com c6, preparando ...d5 sem bloquear o bispo das casas claras, o problema comum da Francesa. As brancas tomam mais centro com d4.',
    'Black strikes the center with **d5**. White develops a knight, adding pressure on that pawn.':
      'As pretas atacam o centro com **d5**. As brancas desenvolvem um cavalo, aumentando a pressão sobre esse peão.',
    'Black trades on e4. White recaptures with the knight, **centralizing** it.':
      'As pretas trocam em e4. As brancas recapturam com o cavalo, **centralizando-o**.',
    "The whole point of the Caro-Kann: the bishop gets out to **f5** before e6 locks it in. White's knight hops to g3, eyeing the bishop.":
      'A ideia toda da Caro-Kann: o bispo sai para **f5** antes que e6 o prenda. O cavalo branco pula para g3, de olho no bispo.',
    'The bishop tucks back to g6, out of reach. White starts **pushing the h-pawn**, gaining space and eyeing the bishop.':
      'O bispo recua para g6, fora de alcance. As brancas começam a **avançar o peão da coluna h**, ganhando espaço e de olho no bispo.',
    "Black plays h6, a useful little move that keeps White's pieces out of g5. White develops the other knight.":
      'As pretas jogam h6, um lancinho útil que mantém as peças brancas fora de g5. As brancas desenvolvem o outro cavalo.',
    'Black brings out a knight. White pushes the h-pawn again, **attacking the bishop**.':
      'As pretas tiram um cavalo. As brancas avançam o peão da coluna h de novo, **atacando o bispo**.',
    'The bishop retreats once more, to h7. White develops the last bishop, eyeing it right back.':
      'O bispo recua mais uma vez, para h7. As brancas desenvolvem o último bispo, mirando de volta.',
    "You just played a complete Caro-Kann Defense as Black, trading when it helped and keeping your position solid the whole way. **That's a real opening, from the other side of the board.**":
      'Você acabou de jogar uma Defesa Caro-Kann completa de pretas, trocando quando ajudava e mantendo sua posição sólida o tempo todo. **Isso é uma abertura de verdade, do outro lado do tabuleiro.**',
    "Now let's see if it stuck. Same opening, this time **from memory**.":
      'Agora vamos ver se ficou na memória. A mesma abertura, desta vez **de memória**.',
    'Test Yourself: The Caro-Kann Defense': 'Teste-se: a Defesa Caro-Kann',
    "Let's see if it stuck. Play the same opening again, this time **from memory**. I'll take care of White.":
      'Vamos ver se ficou na memória. Jogue a mesma abertura de novo, desta vez **de memória**. Eu cuido das brancas.',
    'Think back to the **pattern** you just played.':
      'Lembre-se do **padrão** que você acabou de jogar.',
    'You know **the Caro-Kann** now. That line is yours.':
      'Agora você conhece **a Caro-Kann**. Essa linha é sua.',
    'Test Opening': 'Testar a abertura',
    'You mastered the the Caro-Kann Defense today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a Defesa Caro-Kann. Volte amanhã para a próxima lição!',
  },

  // Lessons Day 30 - prva zavrsna provera
  'l1-d30-graduation-test-1': {
    'Graduation Checkpoint 1': 'Prova final: etapa 1',
    'Graduation Test 1': 'Prova final 1',
    'Graduation Test 1 of 2': 'Prova final: teste 1 de 2',
    "**Sixteen questions**, everything you've learned so far. First eight are on **a real board**. Play the actual move. Last eight are **quick-fire**. Get **60%** and you move on.":
      '**Dezesseis perguntas**, tudo o que você aprendeu até aqui. As oito primeiras são **no tabuleiro**: jogue o lance de verdade. As oito últimas são **rápidas**. Faça **60%** e você segue.',
    'Start test': 'Começar o teste',
    'Piece Moves': 'Movimento das peças',
    'Show me how the rook moves. Play **any 3 legal rook moves** in a row.':
      'Mostre como a torre se move. Jogue **3 lances legais quaisquer de torre** seguidos.',
    "Hold on. The rook only moves straight, along a rank or a file. It doesn't jump like the knight, and it doesn't move diagonally like the bishop.":
      'Calma. A torre só anda em linha reta, por uma fileira ou coluna. Ela não pula como o cavalo e não anda na diagonal como o bispo.',
    "That's the rook. **Straight lines, any distance.**":
      'Essa é a torre. **Linhas retas, qualquer distância.**',
    'Now the bishop. Play **any 3 legal bishop moves** in a row.':
      'Agora o bispo. Jogue **3 lances legais quaisquer de bispo** seguidos.',
    'Hold on. The bishop only moves diagonally. Never straight up a file, never across a rank.':
      'Calma. O bispo só anda na diagonal. Nunca reto por uma coluna, nunca por uma fileira.',
    "That's the bishop. **Diagonals only, any distance.**":
      'Esse é o bispo. **Só diagonais, qualquer distância.**',
    'Now the king. Play **any 3 legal king moves** in a row.':
      'Agora o rei. Jogue **3 lances legais quaisquer de rei** seguidos.',
    'Hold on. The king moves one square at a time, in any direction. Never two, never a jump.':
      'Calma. O rei anda uma casa por vez, em qualquer direção. Nunca duas, nunca um salto.',
    "That's the king. **One square, any direction.**":
      'Esse é o rei. **Uma casa, qualquer direção.**',
    'Now the knight. Play **any 3 legal knight moves** in a row.':
      'Agora o cavalo. Jogue **3 lances legais quaisquer de cavalo** seguidos.',
    "Hold on. The knight moves in an L: two squares one way, one square the other. It's the only piece that jumps over anything in its path.":
      'Calma. O cavalo anda em L: duas casas numa direção, uma na outra. É a única peça que pula o que estiver no caminho.',
    "That's the knight. **The only piece that jumps.**":
      'Esse é o cavalo. **A única peça que pula.**',
    'Now the queen. Play **any 3 legal queen moves** in a row.':
      'Agora a dama. Jogue **3 lances legais quaisquer de dama** seguidos.',
    'Hold on. The queen moves any direction, any distance. Ranks, files, or diagonals. But always in a straight line.':
      'Calma. A dama anda em qualquer direção, qualquer distância. Fileiras, colunas ou diagonais. Mas sempre em linha reta.',
    "That's the queen. **Every direction, every distance.**":
      'Essa é a dama. **Todas as direções, todas as distâncias.**',
    'Pawn Double Step': 'Avanço duplo do peão',
    'Pawns get one special move: **two squares forward**, but only from their starting square. Play it.':
      'Os peões têm um lance especial: **duas casas para a frente**, mas só da casa inicial. Jogue.',
    'A pawn moves two squares only from its **starting square**. Push it: a2 to a4.':
      'Um peão só anda duas casas a partir da **casa inicial**. Avance: de a2 para a4.',
    "That's the pawn's double step. **One-time offer, starting square only.**":
      'Esse é o avanço duplo do peão. **Oferta única, só da casa inicial.**',
    'Pawn Capture': 'Captura do peão',
    "Pawns don't capture the way they move. Find **the diagonal capture**.":
      'Os peões não capturam do jeito que andam. Encontre **a captura na diagonal**.',
    'A pawn moves straight but **captures diagonally**. Look one square diagonally ahead.':
      'O peão anda reto, mas **captura na diagonal**. Olhe uma casa na diagonal à frente.',
    "That's how a pawn eats. **Straight to move, diagonal to capture.**":
      'É assim que o peão come. **Reto para andar, diagonal para capturar.**',
    'Pawn Promotion Race': 'Corrida até a promoção',
    'Play as many moves as you need, but get this pawn to **a queen** as fast as possible.':
      'Jogue quantos lances precisar, mas transforme este peão em **dama** o mais rápido possível.',
    "That's not how a pawn moves. Straight ahead, one square, or **two only on its first move**.":
      'Não é assim que o peão anda. Reto para a frente, uma casa, ou **duas só no primeiro lance**.',
    "That's a queen. The fastest path used the **double-step**. Did you catch it?":
      'Isso é uma dama. O caminho mais rápido usou o **avanço duplo**. Você percebeu?',
    'Quick one': 'Rapidinha',
    'Where did **chess** come from?': 'De onde veio o **xadrez**?',
    China: 'China',
    Persia: 'Pérsia',
    India: 'Índia',
    Egypt: 'Egito',
    'Right. **India**, around the 6th century. It spread from there.':
      'Isso. **Índia**, por volta do século 6. Ele se espalhou a partir de lá.',
    'It started in **India**, around the 6th century, then spread through Persia and beyond.':
      'Ele começou na **Índia**, por volta do século 6, e depois se espalhou pela Pérsia e além.',
    'The Board': 'O tabuleiro',
    'What does the **chessboard** consist of?': 'Do que é formado o **tabuleiro**?',
    'Ranks and files': 'Fileiras e colunas',
    'Ranks, files, and diagonals': 'Fileiras, colunas e diagonais',
    'Right. Every line on the board is **one of those three**.':
      'Isso. Cada linha do tabuleiro é **uma dessas três**.',
    'Ranks, files and diagonals. **Diagonals** are the one people forget.':
      'Fileiras, colunas e diagonais. As **diagonais** são as que as pessoas esquecem.',
    'Piece Values': 'Valor das peças',
    'How many points is the **queen** worth?': 'Quantos pontos vale a **dama**?',
    'Right. The **most powerful piece** on the board.':
      'Isso. A **peça mais poderosa** do tabuleiro.',
    'The queen is worth **9 points**.': 'A dama vale **9 pontos**.',
    'How many points is the **knight** worth?': 'Quantos pontos vale o **cavalo**?',
    'Right. Same as the **bishop**.': 'Isso. O mesmo que o **bispo**.',
    'The knight is worth **3 points**.': 'O cavalo vale **3 pontos**.',
    'How many points is the **rook** worth?': 'Quantos pontos vale a **torre**?',
    'Right. Worth more than a **minor piece**, less than the queen.':
      'Isso. Vale mais que uma **peça menor**, menos que a dama.',
    'The rook is worth **5 points**.': 'A torre vale **5 pontos**.',
    'How many points is a **pawn** worth?': 'Quantos pontos vale um **peão**?',
    'Right. The smallest value, **never worthless**.':
      'Isso. O menor valor, mas **nunca sem valor**.',
    'A pawn is worth **1 point**.': 'Um peão vale **1 ponto**.',
    'Checkmate or Stalemate?': 'Xeque-mate ou afogamento?',
    'Look at this position. **Black to move.** Checkmate, or stalemate?':
      'Olhe esta posição. **Pretas jogam.** Xeque-mate ou afogamento?',
    Checkmate: 'Xeque-mate',
    Stalemate: 'Afogamento',
    "Right. The king's in check, and there's **no way out**.":
      'Isso. O rei está em xeque e **não tem saída**.',
    'This is **checkmate**. The king is in check, with nowhere to go and nothing to block or capture with.':
      'Isto é **xeque-mate**. O rei está em xeque, sem para onde ir e sem nada para bloquear ou capturar.',
    'Same question, different position. **Black to move.** Checkmate, or stalemate?':
      'A mesma pergunta, outra posição. **Pretas jogam.** Xeque-mate ou afogamento?',
    "Right. No legal moves, but no check either. **That's a draw.**":
      'Isso. Nenhum lance legal, mas também nenhum xeque. **Isso é empate.**',
    "This is **stalemate**. The king has no legal moves and isn't in check. That makes it a **draw**, not a loss.":
      'Isto é **afogamento**. O rei não tem lances legais e não está em xeque. Isso é **empate**, não derrota.',
    'Test 1 passed': 'Teste 1 aprovado',
    'Every piece, every rule, right on the board. **One more test between you and graduation.**':
      'Todas as peças, todas as regras, direto no tabuleiro. **Só mais um teste para você concluir o nível.**',
    'Start Test 2': 'Começar o teste 2',
    'Not quite there': 'Ainda não',
    'You need **60%** to move on. Go back through whatever tripped you up and try again.':
      'Você precisa de **60%** para seguir. Revise o que te atrapalhou e tente de novo.',
  },

  // Lessons Day 31 - druga zavrsna provera
  'l1-d31-graduation-test-2': {
    'Graduation Test 2 (Final)': 'Prova final: teste 2 (último)',
    'Graduation Test 2': 'Prova final 2',
    '**Last one.** Sixteen more questions, mixed board play and quick-fire quiz. Get **60%** and you graduate.':
      '**O último.** Mais dezesseis perguntas, misturando jogadas no tabuleiro e perguntas rápidas. Faça **60%** e você conclui o nível.',
    'Start test': 'Começar o teste',
    'Queen + King vs King': 'Dama + rei contra rei',
    'In a king and queen versus king endgame, which piece do you need on the board with your **queen** to deliver checkmate?':
      'Num final de rei e dama contra rei, de qual peça você precisa no tabuleiro junto com a sua **dama** para dar xeque-mate?',
    'Queen alone': 'Só a dama',
    'Your king': 'O seu rei',
    'Right. The queen can trap the enemy king. She always needs **her own king close by** to finish the mate.':
      'Isso. A dama consegue prender o rei inimigo. Mas ela sempre precisa do **próprio rei por perto** para terminar o mate.',
    'The queen alone can never force checkmate. She needs **support from her own king**.':
      'A dama sozinha nunca consegue forçar o xeque-mate. Ela precisa do **apoio do próprio rei**.',
    'Opening Principles': 'Princípios de abertura',
    'The opening is the start of the game. Which **two** of these actually matter? Pick both.':
      'A abertura é o começo da partida. Quais **duas** destas coisas realmente importam? Escolha as duas.',
    'Put your pieces in the corner': 'Colocar suas peças no canto',
    'Control the center': 'Controlar o centro',
    'Bring your queen out early': 'Tirar a dama cedo',
    'Develop your pieces': 'Desenvolver suas peças',
    'Right. **Center and development.** Everything else in the opening serves those two.':
      'Isso. **Centro e desenvolvimento.** Todo o resto da abertura serve a esses dois.',
    'The two that matter: **control the center** and **develop your pieces**.':
      'As duas que importam: **controlar o centro** e **desenvolver suas peças**.',
    'Castling Rights': 'Direito de rocar',
    "Look at this position. White's king has already moved once. Which **two** of these make you lose castling rights? Pick both.":
      'Olhe esta posição. O rei branco já se moveu uma vez. Quais **duas** destas coisas fazem você perder o direito de rocar? Escolha as duas.',
    'Your bishop has moved': 'Seu bispo se moveu',
    'Your king has moved': 'Seu rei se moveu',
    'You traded your knights': 'Você trocou seus cavalos',
    "That side's rook has moved": 'A torre daquele lado se moveu',
    'Right. Move your king and castling is **gone for good**. Move a rook and you lose it **only on that side**.':
      'Isso. Mova o rei e o roque **acaba de vez**. Mova uma torre e você o perde **só daquele lado**.',
    'You lose castling when **your king moves**, or when that specific rook moves.':
      'Você perde o roque quando **seu rei se move**, ou quando aquela torre específica se move.',
    'What Is a Puzzle?': 'O que é um problema?',
    "What is a **puzzle** in chess? Pick the one that's true.":
      'O que é um **problema** no xadrez? Escolha a opção verdadeira.',
    'A type of chess opening': 'Um tipo de abertura de xadrez',
    'A position where you have to find the best move or sequence of moves':
      'Uma posição em que você precisa encontrar o melhor lance ou a melhor sequência de lances',
    'A position where any legal move works fine': 'Uma posição em que qualquer lance legal serve',
    "Right. A puzzle gives you a position and asks for the **best move**. It's practice, not a live game.":
      'Isso. Um problema dá uma posição e pede o **melhor lance**. É treino, não uma partida ao vivo.',
    "A puzzle is a position where you find the **best move**. It's practice, not a real game.":
      'Um problema é uma posição em que você encontra o **melhor lance**. É treino, não uma partida de verdade.',
    'One Move to Mate': 'Um lance para o mate',
    'One move to **checkmate**. Find it.': 'Um lance para o **xeque-mate**. Encontre.',
    'Not mate yet. Look at the **back rank**. Your king already covers the squares next to it.':
      'Ainda não é mate. Olhe a **última fileira**. Seu rei já controla as casas ao lado.',
    "That's mate. The queen controls the **whole back rank**, and your king cuts off every escape.":
      'Isso é mate. A dama controla **toda a última fileira**, e seu rei corta todas as fugas.',
    'Promote the Pawn': 'Promova o peão',
    'Promote this pawn. Which piece should it **become**?':
      'Promova este peão. Em que peça ele deve se **transformar**?',
    'Remember the piece values. Which one is **strongest**?':
      'Lembre-se do valor das peças. Qual é a **mais forte**?',
    'Right. The queen is the strongest piece, almost always your **best promotion**.':
      'Isso. A dama é a peça mais forte, quase sempre a sua **melhor promoção**.',
    'King Standoff': 'Reis frente a frente',
    'What does this **standoff between the two kings** show?':
      'O que este **frente a frente dos dois reis** mostra?',
    Castling: 'Roque',
    Opposition: 'Oposição',
    Zugzwang: 'Zugzwang',
    'Right. This is **opposition**. Whoever is forced to move first has to give ground.':
      'Isso. Isto é **oposição**. Quem é obrigado a jogar primeiro tem que ceder terreno.',
    'This is **opposition**. The kings face off, and whoever has to move first is at a disadvantage.':
      'Isto é **oposição**. Os reis ficam frente a frente, e quem tem que jogar primeiro fica em desvantagem.',
    'Material Count': 'Contagem de material',
    'Who has the **material advantage** here?': 'Quem tem a **vantagem material** aqui?',
    White: 'Brancas',
    Black: 'Pretas',
    Equal: 'Igual',
    'Right. **White** is ahead.': 'Isso. **As brancas** estão na frente.',
    'White is ahead here. Count again: **bishop and three pawns** against knight and two pawns.':
      'As brancas estão na frente aqui. Conte de novo: **bispo e três peões** contra cavalo e dois peões.',
    'By **how many points** is White ahead?': 'Por **quantos pontos** as brancas estão na frente?',
    'Right. **One point.** The bishop and extra pawn edge out the knight.':
      'Isso. **Um ponto.** O bispo e o peão a mais superam o cavalo por pouco.',
    'White is ahead by exactly **1 point**. Bishop plus three pawns is 6, knight plus two pawns is 5.':
      'As brancas estão exatamente **1 ponto** na frente. Bispo mais três peões dá 6, cavalo mais dois peões dá 5.',
    'New position. Who has the **material advantage** here, White or Black?':
      'Nova posição. Quem tem a **vantagem material** aqui, brancas ou pretas?',
    'Right. Black is ahead. The **queen** is worth more than White\'s rook.':
      'Isso. As pretas estão na frente. A **dama** vale mais que a torre branca.',
    'Black is ahead here. Compare **the queen to the rook**.':
      'As pretas estão na frente aqui. Compare **a dama com a torre**.',
    'By **how many points**?': 'Por **quantos pontos**?',
    'Right. **4 points.** A queen is worth 9, a rook 5, and the pawns are even.':
      'Isso. **4 pontos.** A dama vale 9, a torre 5, e os peões estão iguais.',
    'Black is ahead by **4 points**. Queen plus six pawns is 15, rook plus six pawns is 11.':
      'As pretas estão **4 pontos** na frente. Dama mais seis peões dá 15, torre mais seis peões dá 11.',
    'Perpetual Check': 'Xeque perpétuo',
    'What is **perpetual check**?': 'O que é **xeque perpétuo**?',
    'When a king is checkmated multiple times in the same game':
      'Quando um rei leva xeque-mate várias vezes na mesma partida',
    'When one side keeps checking the king over and over, and the game ends in a draw by repetition':
      'Quando um lado dá xeque no rei de novo e de novo, e a partida termina empatada por repetição',
    'Right. Neither side can escape it, so the game ends in a **draw**.':
      'Isso. Nenhum dos lados consegue escapar, então a partida termina em **empate**.',
    'Perpetual check is one side **giving check over and over**. It never stops, so the game ends in a draw by repetition.':
      'Xeque perpétuo é um lado **dando xeque de novo e de novo**. Isso nunca para, então a partida termina empatada por repetição.',
    'Find the Square': 'Encontre a casa',
    'Find and click on **e4**.': 'Encontre e clique em **e4**.',
    'Not e4. Count the files from the left (a-h) and the ranks from the bottom (1-8). See where they cross.':
      'Não é e4. Conte as colunas da esquerda (a-h) e as fileiras de baixo (1-8). Veja onde se cruzam.',
    "That's **e4**.": 'Essa é **e4**.',
    'Name the Square': 'Diga o nome da casa',
    'Which square is **highlighted**?': 'Qual casa está **destacada**?',
    'Right. **g5.**': 'Isso. **g5.**',
    "It's **g5**. Letter below, number beside. Where they cross is your square.":
      'É **g5**. Letra embaixo, número ao lado. Onde se cruzam é a sua casa.',
    'Your Opening (White)': 'Sua abertura (brancas)',
    'Which opening have you started learning to play with **White**, just the first few moves so far?':
      'Qual abertura você começou a aprender com as **brancas**, só os primeiros lances por enquanto?',
    'Italian Game': 'Abertura Italiana',
    'London System': 'Sistema Londres',
    "Queen's Gambit": 'Gambito da Dama',
    'Right. The **London System**. Just the opening moves so far. That\'s the start.':
      'Isso. O **Sistema Londres**. Só os primeiros lances por enquanto. Esse é o começo.',
    "You've been learning the **London System** with White, just the first few moves so far.":
      'Você está aprendendo o **Sistema Londres** com as brancas, só os primeiros lances por enquanto.',
    'Your Opening (Black)': 'Sua abertura (pretas)',
    'And which opening have you started learning to play with **Black**, again, just the first few moves?':
      'E qual abertura você começou a aprender com as **pretas**, de novo, só os primeiros lances?',
    'Sicilian Defense': 'Defesa Siciliana',
    'French Defense': 'Defesa Francesa',
    'Caro-Kann': 'Caro-Kann',
    'Right. The **Caro-Kann**. A solid start for Black.':
      'Isso. A **Caro-Kann**. Um começo sólido para as pretas.',
    "You've been learning the **Caro-Kann** with Black, just the first few moves so far.":
      'Você está aprendendo a **Caro-Kann** com as pretas, só os primeiros lances por enquanto.',
    'Test 2 passed': 'Teste 2 aprovado',
    'Score locked in. **Make sure Test 1 is done too.** Both are needed to graduate.':
      'Pontuação registrada. **Confira se o teste 1 também está feito.** Os dois são necessários para concluir o nível.',
    'Not quite there': 'Ainda não',
    'You need **60%** to move on. Go back through whatever tripped you up and try again.':
      'Você precisa de **60%** para seguir. Revise o que te atrapalhou e tente de novo.',
    'Level 1 Graduate': 'Nível 1 concluído',
    "Every piece, every rule, both tests. **You're not a beginner anymore.**":
      'Todas as peças, todas as regras, os dois testes. **Você não é mais iniciante.**',
  },

  // Lessons 2 Day 1
  'l2-d1-pin': {
    Pin: 'Cravada',
    "That's the pin.": 'Isso é a cravada.',
    "A piece that can't move, or shouldn't, is a piece you can **build an attack around**. You'll be finding these every game from now on.":
      'Uma peça que não pode se mover, ou não deveria, é uma peça em torno da qual você pode **montar um ataque**. A partir de agora, você vai encontrar isso em todas as partidas.',
    "A pinned piece **can't move without exposing something bigger** behind it. Sometimes that something is the king. Then it's **illegal to move at all**.":
      'Uma peça cravada **não pode se mover sem expor algo maior** atrás dela. Às vezes, esse algo é o rei. Aí **mover a peça é ilegal**.',
    "Your piece attacks along a line. An enemy piece stands in front of a **more valuable one**. If that's the **king**, the pinned piece **can't legally move**. Anything else, it can. It **shouldn't**.":
      'Sua peça ataca ao longo de uma linha. Uma peça inimiga está na frente de outra **mais valiosa**. Se for o **rei**, a peça cravada **não pode se mover legalmente**. Se for qualquer outra, ela pode. Mas **não deveria**.',
    'Find the pin!': 'Encontre a cravada!',
    PINNED: 'CRAVADA',
    'Bishop pins knight to king': 'Bispo crava o cavalo no rei',
    'Play the move that **pins the knight to the king**.':
      'Jogue o lance que **crava o cavalo no rei**.',
    "That knight isn't going anywhere. It's **pinned to the king**. Moving it would be illegal.":
      'Esse cavalo não vai a lugar nenhum. Ele está **cravado no rei**. Movê-lo seria ilegal.',
    'Hold on. Line your bishop up with the **knight and the king**, all on the same diagonal.':
      'Calma. Alinhe seu bispo com **o cavalo e o rei**, todos na mesma diagonal.',
    'Rook pins knight to king': 'Torre crava o cavalo no rei',
    'Now with the rook. **Find the pin.**':
      'Agora com a torre. **Encontre a cravada.**',
    'Same idea, different piece. The rook pins in **straight lines**: files and ranks.':
      'Mesma ideia, outra peça. A torre crava em **linhas retas**: colunas e fileiras.',
    'Hold on. Find the file with the **knight and the king** on it. Put your rook there.':
      'Calma. Encontre a coluna onde estão **o cavalo e o rei**. Coloque sua torre nela.',
    'Bishop pins knight to queen': 'Bispo crava o cavalo na dama',
    "This one's different. The knight isn't pinned to the king this time. **Find the pin anyway.**":
      'Esta é diferente. Desta vez o cavalo não está cravado no rei. **Encontre a cravada mesmo assim.**',
    "This knight **could** legally move. If it does, the **queen behind it falls**. That's a relative pin. Still very good for you.":
      'Este cavalo **poderia** se mover legalmente. Se ele se mover, **a dama atrás dele cai**. Isso é uma cravada relativa. Ainda é ótimo para você.',
    "Hold on. The king isn't on this diagonal. **Something else valuable** is. Find it.":
      'Calma. O rei não está nesta diagonal. **Outra peça valiosa** está. Encontre-a.',
    'Queen pins knight to king': 'Dama crava o cavalo no rei',
    'The queen pins too. She can do **everything the rook and bishop can**.':
      'A dama também crava. Ela faz **tudo o que a torre e o bispo fazem**.',
    "Pinned. The knight can't leave this diagonal without **walking the king into check**.":
      'Cravado. O cavalo não pode sair desta diagonal sem **deixar o rei em xeque**.',
    'Hold on. Find the diagonal with the **knight and the king** both on it.':
      'Calma. Encontre a diagonal onde estão **o cavalo e o rei**.',
    'Queen pins rook to king': 'Dama crava a torre no rei',
    "Last one. This time it's a **rook** in the way.":
      'Última. Desta vez é uma **torre** no caminho.',
    'Pinned along the diagonal. Five pins, three pieces. Now you **see them before your opponent does**.':
      'Cravada na diagonal. Cinco cravadas, três peças. Agora você **as enxerga antes do seu adversário**.',
    'Hold on. Find the diagonal with both the **rook and the king** on it.':
      'Calma. Encontre a diagonal onde estão **a torre e o rei**.',
    'Real game: use the pin': 'Partida real: use a cravada',
    'Pins from real games': 'Cravadas de partidas reais',
    'Clean drills are done. Now **two real games**. Messier boards. Same weapon.':
      'Os exercícios limpos acabaram. Agora, **duas partidas reais**. Tabuleiros mais bagunçados. A mesma arma.',
    "Let's go!": 'Vamos lá!',
    "You're Black. **Use the power of the pin.**":
      'Você está de pretas. **Use o poder da cravada.**',
    "Checkmate. The g2 pawn **can't take**. It's pinned to the king by your bishop.":
      'Xeque-mate. O peão de g2 **não pode capturar**. Ele está cravado no rei pelo seu bispo.',
    'Hold on. Look at the **g2 pawn**. Can it really move? Then hit what it guards.':
      'Calma. Olhe para o **peão de g2**. Ele pode mesmo se mover? Então ataque o que ele protege.',
    '**Use the power of the pin.** Win something big.':
      '**Use o poder da cravada.** Ganhe algo grande.',
    "Queen won. g7 couldn't take the knight. It's **pinned to the king** by your queen.":
      'Dama ganha. O peão de g7 não pôde capturar o cavalo. Ele está **cravado no rei** pela sua dama.',
    'Hold on. Your queen pins the **g7 pawn**. Which square can it no longer guard?':
      'Calma. Sua dama crava o **peão de g7**. Qual casa ele não consegue mais proteger?',
    'The king ran. **Now take what the knight attacks.**':
      'O rei fugiu. **Agora capture o que o cavalo ataca.**',
    'You mastered the pin today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a cravada. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 2
  'l2-d2-back-rank-mate': {
    'Back Rank Mate': 'Mate do corredor',
    "That's the back rank mate.": 'Isso é o mate do corredor.',
    'One of the most common ways games end, for you or against you. Give your own king **a little room to breathe**, and this never happens to you.':
      'Uma das formas mais comuns de uma partida terminar, a seu favor ou contra você. Dê ao seu rei **um pouco de espaço para respirar**, e isso nunca vai acontecer com você.',
    'Back rank mate': 'Mate do corredor',
    "A king **trapped behind its own pawns**, with nowhere to run on its own back rank. One rook or queen sliding all the way in, and **it's over**.":
      'Um rei **preso atrás dos próprios peões**, sem ter para onde fugir na sua primeira fileira. Uma torre ou dama entra até o fim e **acabou**.',
    'A king **trapped behind its own pawns**. Nothing guards its row. One rook or queen slides all the way in. **Checkmate.**':
      'Um rei **preso atrás dos próprios peões**. Nada protege a sua fileira. Uma torre ou dama entra até o fim. **Xeque-mate.**',
    'Find the mate!': 'Encontre o mate!',
    MATE: 'MATE',
    'Rook mates on the back rank': 'Torre dá mate na primeira fileira',
    '**Find the mate.**': '**Encontre o mate.**',
    "Nowhere to go. **That's the back rank mate.**":
      'Sem saída. **Isso é o mate do corredor.**',
    'Hold on. **His own pawns** are his problem. Put your rook all the way down his row.':
      'Calma. **Os próprios peões** são o problema dele. Leve sua torre até a fileira dele.',
    "You're Black: check first, then mate":
      'Você está de pretas: primeiro xeque, depois mate',
    "You're Black. White's king is stuck behind **its own pawns**. **Find the mate.**":
      'Você está de pretas. O rei branco está preso atrás dos **próprios peões**. **Encontre o mate.**',
    'Check, block, take. The blocker was **the only guard** of that row.':
      'Xeque, bloqueio, captura. A peça que bloqueou era **a única defensora** daquela fileira.',
    "Hold on. Get your queen to **White's back rank** with check.":
      'Calma. Leve sua dama até a **primeira fileira das brancas** com xeque.',
    'He blocked with the queen. **Take it. Mate.**':
      'Ele bloqueou com a dama. **Capture. Mate.**',
    "You're Black: take with check": 'Você está de pretas: capture com xeque',
    'Black again. Your rook stares down **the d-file**. **Find the mate.**':
      'De pretas de novo. Sua torre domina **a coluna d**. **Encontre o mate.**',
    "His queen fell with check. The rook block didn't help. **Same row, same trap.**":
      'A dama dele caiu com xeque. Bloquear com a torre não adiantou. **Mesma fileira, mesma armadilha.**',
    'Hold on. What sits at the **end of your d-file**? Take it.':
      'Calma. O que está no **fim da sua coluna d**? Capture.',
    'He blocked with the rook. **Take it. Mate.**':
      'Ele bloqueou com a torre. **Capture. Mate.**',
    "You're Black: check, trade, mate": 'Você está de pretas: xeque, troca, mate',
    "White's king sits in **the corner**. Pawns on a2 and b2 lock it in. **Find the mate.**":
      'O rei branco está **no canto**. Os peões de a2 e b2 o prendem. **Encontre o mate.**',
    'Queens off, rook in. **The corner king had no air.**':
      'Damas trocadas, torre dentro. **O rei do canto ficou sem ar.**',
    'He blocked with the queen. **Take it, with check.**':
      'Ele bloqueou com a dama. **Capture, com xeque.**',
    'His rook took back. **Now yours finishes it.**':
      'A torre dele recapturou. **Agora a sua termina o serviço.**',
    "You're Black: queen mates on the back rank":
      'Você está de pretas: a dama dá mate na primeira fileira',
    "Quick one. White's king has **the exact same problem**. Finish it.":
      'Rapidinha. O rei branco tem **exatamente o mesmo problema**. Termine.',
    "Same pattern, either color. That's the point. **It'll happen to you too** if you're not careful.":
      'O mesmo padrão, com qualquer cor. A questão é essa. **Vai acontecer com você também** se não tomar cuidado.',
    "Hold on. Look at **White's back rank**. Slide your queen all the way down.":
      'Calma. Olhe para a **primeira fileira das brancas**. Leve sua dama até lá embaixo.',
    "You're Black: take the defended rook":
      'Você está de pretas: capture a torre defendida',
    "Looks complex. It isn't. White's king has **the same problem**. Capture and finish it!":
      'Parece complicado. Não é. O rei branco tem **o mesmo problema**. Capture e termine!',
    'He has to take back. **Now finish it.**':
      'Ele precisa recapturar. **Agora termine.**',
    "Two rooks on one file beat one defender. **It'll happen to you too** if you're not careful.":
      'Duas torres na mesma coluna vencem um defensor. **Vai acontecer com você também** se não tomar cuidado.',
    'Hold on. Your rooks are **stacked on the d-file**. Start by taking on d1.':
      'Calma. Suas torres estão **dobradas na coluna d**. Comece capturando em d1.',
    'Real game: back rank mate': 'Partida real: mate do corredor',
    'Back rank mates from real games': 'Mates do corredor de partidas reais',
    'Easy ones done. Now **two real games**. Longer lines. **Play them to mate.**':
      'Os fáceis já foram. Agora, **duas partidas reais**. Sequências mais longas. **Jogue até o mate.**',
    "Let's go!": 'Vamos lá!',
    "You're Black. **Find the mate.** It takes three moves.":
      'Você está de pretas. **Encontre o mate.** São três lances.',
    'Queen sacrifice, then the rook walks in. **His back rank had one guard.** You removed it.':
      'Sacrifício de dama, depois a torre entra. **A primeira fileira dele tinha um só defensor.** Você o eliminou.',
    'Hold on. Start with **check**. Look at f2.':
      'Calma. Comece com **xeque**. Olhe para f2.',
    'King in the corner. Now **give up the queen** on his back rank.':
      'Rei no canto. Agora **entregue a dama** na primeira fileira dele.',
    'His rook took. **Finish it.**': 'A torre dele capturou. **Termine.**',
    "Last one. You're Black. **Find the mate.** Three moves again.":
      'Última. Você está de pretas. **Encontre o mate.** Três lances de novo.',
    'Same trick, other side of the board. **Sacrifice, recapture, mate.**':
      'O mesmo truque, do outro lado do tabuleiro. **Sacrifício, recaptura, mate.**',
    'Hold on. Your rook is on the **c-file**. Bring the queen there with check.':
      'Calma. Sua torre está na **coluna c**. Leve a dama para lá com xeque.',
    'King in the corner. **Give up the queen** on his back rank.':
      'Rei no canto. **Entregue a dama** na primeira fileira dele.',
    'You mastered the back rank mate today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o mate do corredor. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 3
  'l2-d3-rule-of-the-square': {
    'Rule of the Square': 'Regra do quadrado',
    "That's the rule of the square.": 'Isso é a regra do quadrado.',
    'No calculating required. Just **the box, and whose move it is**. Especially that last part.':
      'Sem precisar calcular. Só **o quadrado e de quem é a vez**. Principalmente essa última parte.',
    "**Don't calculate every move.** Draw a diagonal from the pawn to the edge, drop a line to the pawn's rank, and form a square. If the king's inside it (or can step in), **it catches the pawn**. If not, **the pawn queens**.":
      '**Não calcule cada lance.** Trace uma diagonal do peão até a borda, desça uma linha até a fileira do peão e forme um quadrado. Se o rei estiver dentro dele (ou conseguir entrar), **ele alcança o peão**. Se não, **o peão vira dama**.',
    "**Don't calculate every move.** Draw the pawn's square to the edge. King inside it, or stepping in: **he catches the pawn**. Outside: **the pawn queens**.":
      '**Não calcule cada lance.** Trace o quadrado do peão até a borda. Rei dentro dele, ou entrando nele: **ele alcança o peão**. Fora: **o peão vira dama**.',
    'Quiz me': 'Fazer o quiz',
    'Black to move': 'Pretas jogam',
    'Black to move. Does the king **catch this pawn**, or does it **queen**?':
      'Pretas jogam. O rei **alcança este peão** ou ele **vira dama**?',
    'King catches it': 'O rei alcança',
    'Pawn queens': 'O peão vira dama',
    "Right. That king's **nowhere close**. The pawn walks home.":
      'Isso. Esse rei **está longe demais**. O peão chega tranquilo.',
    "Draw the square from **h5 to h8** (e8 and e5). The king on a8 isn't anywhere near it, even moving first. **The pawn queens.**":
      'Trace o quadrado de **h5 a h8** (e8 e e5). O rei em a8 não está nem perto dele, mesmo jogando primeiro. **O peão vira dama.**',
    'Next one.': 'Próxima.',
    'White to move': 'Brancas jogam',
    "**White to move** this time. Does Black's king catch the pawn?":
      'Desta vez, **as brancas jogam**. O rei preto alcança o peão?',
    "Right. Even with White pushing first, that king's **close enough** to walk into the square and catch it.":
      'Isso. Mesmo com as brancas avançando primeiro, esse rei está **perto o bastante** para entrar no quadrado e alcançá-lo.',
    'The king on f8 is **well inside the square** from c4 to c8. It catches the pawn even though White moves first.':
      'O rei em f8 está **bem dentro do quadrado** de c4 a c8. Ele alcança o peão mesmo com as brancas jogando primeiro.',
    'Unmoved pawn': 'Peão que ainda não se moveu',
    "This pawn hasn't moved yet. It can **push two squares** on its first move. That changes where you draw the square from. Does the king catch it?":
      'Este peão ainda não se moveu. No primeiro lance, ele pode **avançar duas casas**. Isso muda de onde você traça o quadrado. O rei alcança?',
    'Right. The king is **close enough**.': 'Isso. O rei está **perto o bastante**.',
    'An unmoved pawn can push two squares at once, so its square starts **one rank ahead**. Count from **e3, not e2**. This king is close enough to reach it.':
      'Um peão que ainda não se moveu pode avançar duas casas de uma vez, então o quadrado começa **uma fileira à frente**. Conte a partir de **e3, não de e2**. Este rei está perto o bastante para alcançá-lo.',
    'Black to move. Same rule as last time. **Is the king in the square?**':
      'Pretas jogam. Mesma regra da última vez. **O rei está no quadrado?**',
    "Right. This king **can't make it in time**. He's not inside the square.":
      'Isso. Este rei **não chega a tempo**. Ele não está dentro do quadrado.',
    "Remember: if the king **isn't in the square** and can't step in, there's no way to catch it.":
      'Lembre-se: se o rei **não está no quadrado** e não consegue entrar, não tem como alcançá-lo.',
    'Look closely. **How about now?**': 'Olhe com atenção. **E agora?**',
    "It does. One **two-square jump** isn't enough. The king gets into the square.":
      'Alcança. Um **salto de duas casas** não basta. O rei entra no quadrado.',
    "The pawn isn't fast enough. Count from **a3**: the king is **already inside** the square.":
      'O peão não é rápido o bastante. Conte a partir de **a3**: o rei **já está dentro** do quadrado.',
    'No calculating required. Just **the box, and whose move it is**.':
      'Sem precisar calcular. Só **o quadrado e de quem é a vez**.',
    'You mastered the rule of the square today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a regra do quadrado. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 4
  'l2-d4-center-control': {
    'Center Control': 'Controle do centro',
    "That's center control.": 'Isso é controle do centro.',
    'Occupy it, or attack it from the side. Either counts. From now on, ask **what a move does for the center** before you play it.':
      'Ocupe o centro ou ataque-o pelo lado. Os dois valem. A partir de agora, antes de jogar, pergunte **o que o lance faz pelo centro**.',
    'Center control': 'Controle do centro',
    'Four squares matter more than the rest of the board combined: **d4, d5, e4, e5**. Every good opening move is fighting for **at least one of them**.':
      'Quatro casas importam mais do que todo o resto do tabuleiro: **d4, d5, e4, e5**. Todo bom lance de abertura luta por **pelo menos uma delas**.',
    'Four squares matter most: **d4, d5, e4, e5**. Every good opening move **fights for at least one of them**.':
      'Quatro casas importam mais: **d4, d5, e4, e5**. Todo bom lance de abertura **luta por pelo menos uma delas**.',
    'Quiz me': 'Fazer o quiz',
    'Fight for the center': 'Lute pelo centro',
    'Which of these **fights for the center**? Tap it, or play it on the board.':
      'Qual destes **luta pelo centro**? Toque nele ou jogue no tabuleiro.',
    'Right. e4 or d4 **plants a pawn on a central square** and opens lines for your bishop and queen. a3 does nothing for the center at all.':
      'Isso. e4 ou d4 **coloca um peão numa casa central** e abre linhas para o seu bispo e a sua dama. a3 não faz nada pelo centro.',
    "e4 or d4 puts a pawn **directly on a central square**. a3 doesn't touch the center in any way.":
      'e4 ou d4 coloca um peão **direto numa casa central**. a3 não toca o centro de jeito nenhum.',
    'Next one.': 'Próxima.',
    'Same idea, **next pawn**.': 'Mesma ideia, **próximo peão**.',
    "Right. d4 **takes a central square**. h4 grabs space on the edge of the board. Doesn't fight for the center.":
      'Isso. d4 **ocupa uma casa central**. h4 ganha espaço na borda do tabuleiro. Não luta pelo centro.',
    "d4 **occupies a central square** directly. h4 is all the way on the edge. It isn't part of this fight.":
      'd4 **ocupa uma casa central** diretamente. h4 está lá na borda. Não faz parte dessa briga.',
    'Knights fight from the side': 'Cavalos lutam pelo lado',
    "Knights don't have to land **on** a center square to fight for it. They just need to **attack one**. Which knight move does that?":
      'Cavalos não precisam pisar **numa** casa central para lutar por ela. Basta **atacar uma**. Qual lance de cavalo faz isso?',
    'Right. Nf3 **eyes d4 and e5** from the side. Nh3 stares at the edge of the board.':
      'Isso. Nf3 **mira d4 e e5** pelo lado. Nh3 fica olhando para a borda do tabuleiro.',
    "Nf3 **attacks d4 and e5** without even moving there. Nh3 doesn't touch the center, and it's usually just a bad square for the knight.":
      'Nf3 **ataca d4 e e5** sem nem ir até lá. Nh3 não toca o centro e normalmente é só uma casa ruim para o cavalo.',
    'One more **knight pair**.': 'Mais um **par de lances de cavalo**.',
    'Right. Nc3 **covers d5 and e4**. Real central pressure. Na3 does nothing useful and sits stuck on the edge.':
      'Isso. Nc3 **controla d5 e e4**. Pressão real no centro. Na3 não faz nada útil e fica preso na borda.',
    'Nc3 **covers d5 and e4** from a good square. Na3 is a textbook example of a knight going nowhere.':
      'Nc3 **controla d5 e e4** de uma boa casa. Na3 é o exemplo clássico de um cavalo que não vai a lugar nenhum.',
    'Bishops fight from afar': 'Bispos lutam de longe',
    'This pair **looks similar** at first glance.':
      'À primeira vista, este par **parece igual**.',
    "Right. Bc4 **hits d5** from afar. That's why it's a real opening: **the Italian**. Be2 doesn't touch a single central square.":
      'Isso. Bc4 **ataca d5** de longe. Por isso é uma abertura de verdade: **a Italiana**. Be2 não toca nenhuma casa central.',
    'Bc4 **hits the center** through d5. This bishop is the active one.':
      'Bc4 **ataca o centro** por d5. Este é o bispo ativo.',
    'Occupy it, or attack it from the side. Either counts.':
      'Ocupe o centro ou ataque-o pelo lado. Os dois valem.',
    'In a game: grab the center': 'Numa partida: tome o centro',
    'Now in a real game. Black played **g6** and left the center alone. **Grab it.**':
      'Agora numa partida real. As pretas jogaram **g6** e deixaram o centro de lado. **Tome-o.**',
    '**d4.** Two pawns side by side. Whenever the opponent lets you, **take the center with both pawns**.':
      '**d4.** Dois peões lado a lado. Sempre que o adversário deixar, **tome o centro com os dois peões**.',
    'Hold on. You already have e4. **Put the second pawn next to it.**':
      'Calma. Você já tem e4. **Coloque o segundo peão ao lado dele.**',
    'You played **c3** for a reason. **Grab the center.**':
      'Você jogou **c3** por um motivo. **Tome o centro.**',
    '**d4.** c3 was there to support it. Now if Black takes, **c3 takes back** and you keep two pawns in the middle.':
      '**d4.** O c3 estava lá para apoiá-lo. Agora, se as pretas capturarem, **c3 recaptura** e você mantém dois peões no meio.',
    'Hold on. Your c3 pawn guards **one central square**. Put a pawn there.':
      'Calma. Seu peão de c3 protege **uma casa central**. Coloque um peão lá.',
    "You're Black: fight back": 'Você está de pretas: reaja',
    "Switch sides. You're Black now. White owns **two central pawns**. **How do you fight for the center?**":
      'Troque de lado. Agora você está de pretas. As brancas têm **dois peões centrais**. **Como você luta pelo centro?**',
    "**d5.** Hit the center with a pawn of your own. **Don't hand it over for free.**":
      '**d5.** Ataque o centro com um peão seu. **Não o entregue de graça.**',
    'Hold on. Your e6 pawn already supports **one central square**. Strike at e4 from there.':
      'Calma. Seu peão de e6 já apoia **uma casa central**. Ataque e4 a partir dali.',
    'You mastered the center today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o centro. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 5
  'l2-d5-opening-mistakes': {
    'Common Opening Mistakes': 'Erros comuns na abertura',
    "That's how you punish a slow opening.":
      'É assim que se pune uma abertura lenta.',
    "A move that doesn't develop, defend, or attack something real is a move **you get to use against your opponent**. Now you know what to look for, from both sides of the board.":
      'Um lance que não desenvolve, não defende nem ataca nada de verdade é um lance que **você pode usar contra o seu adversário**. Agora você sabe o que procurar, dos dois lados do tabuleiro.',
    'Opening Mistakes': 'Erros de abertura',
    'Common opening mistakes': 'Erros comuns na abertura',
    "Two habits quietly lose more opening games than any trap does: **bringing the queen out too soon**, and **spending moves on a piece you've already developed** instead of a new one. Learn to spot them. Then punish them.":
      'Dois hábitos perdem mais partidas na abertura do que qualquer armadilha, sem ninguém perceber: **tirar a dama cedo demais** e **gastar lances com uma peça já desenvolvida** em vez de uma nova. Aprenda a identificá-los. Depois, puna-os.',
    'Show me': 'Mostre',
    'The early queen': 'A dama precoce',
    "1.e4 e5 2.Qh5. White's queen looks aggressive, **attacking e5** along the rank. 2...Nc6 defends it. 3.Bc4, going for **a quick attack on f7**. Black has one move that does two jobs. Play it.":
      '1.e4 e5 2.Qh5. A dama branca parece agressiva, **atacando e5** pela fileira. 2...Nc6 defende. 3.Bc4, buscando **um ataque rápido em f7**. As pretas têm um lance que faz duas coisas. Jogue-o.',
    "3...g6! **Attacks the queen** AND blocks the diagonal she was using to eye f7. 4.Qf3, and she's on f7 again: Qxf7 would be mate. So Black plays Nf6, **developing and blocking** in one move. White's queen keeps moving. Black keeps developing. **That's the tempo** you're about to learn to take.":
      '3...g6! **Ataca a dama** E bloqueia a diagonal que ela usava para mirar f7. 4.Qf3, e ela mira f7 de novo: Qxf7 seria mate. Então as pretas jogam Nf6, **desenvolvendo e bloqueando** num só lance. A dama branca continua se mexendo. As pretas continuam se desenvolvendo. **Esse é o tempo** que você vai aprender a ganhar.',
    'Your turn.': 'Sua vez.',
    'Quiz me': 'Fazer o quiz',
    'Punish the early queen': 'Puna a dama precoce',
    "White's queen came out early and **isn't doing much**. What's Black's best response? Tap it, or play it on the board.":
      'A dama branca saiu cedo e **não está fazendo muita coisa**. Qual é a melhor resposta das pretas? Toque nela ou jogue no tabuleiro.',
    "Right. Nf6 **attacks the queen** directly. She has to move again next turn, and you didn't spend a single extra move to make that happen.":
      'Isso. Nf6 **ataca a dama** diretamente. Ela precisa se mover de novo no próximo lance, e você não gastou nenhum lance extra para isso.',
    "b6 is a fine move in general. It ignores **a free shot at the queen**. Nf6 attacks her and forces her to move again. That's a tempo (extra move) you get for nothing.":
      'b6 é um lance razoável em geral. Mas ignora **um ataque de graça à dama**. Nf6 a ataca e a obriga a se mover de novo. Esse é um tempo (lance extra) que você ganha de graça.',
    'Next one.': 'Próxima.',
    "Same idea, different setup. Which move **punishes White's queen**?":
      'Mesma ideia, outra posição. Qual lance **pune a dama branca**?',
    'Right. Bf5 **develops a piece AND attacks the queen** on d3 at the same time. The g6 pawn guards the bishop, so Qxf5 just loses her. She has to move again.':
      'Isso. Bf5 **desenvolve uma peça E ataca a dama** em d3 ao mesmo tempo. O peão de g6 protege o bispo, então Qxf5 só perde a dama. Ela precisa se mover de novo.',
    "c6 doesn't do anything about the queen on d3. Bf5 **develops and attacks** in one move. Always look for that combination first.":
      'c6 não faz nada contra a dama em d3. Bf5 **desenvolve e ataca** num só lance. Procure sempre essa combinação primeiro.',
    'Theory check': 'Teste de teoria',
    'Quick theory check. Why is bringing the queen out early **usually a mistake**, even when nothing gets captured?':
      'Teste rápido de teoria. Por que tirar a dama cedo **normalmente é um erro**, mesmo quando nada é capturado?',
    'Moving the queen before move 10 is illegal':
      'Mover a dama antes do lance 10 é ilegal',
    'The opponent develops a piece while attacking it, gaining a free move':
      'O adversário desenvolve uma peça enquanto a ataca e ganha um lance de graça',
    'The queen is too weak to move safely in the opening':
      'A dama é fraca demais para se mover com segurança na abertura',
    "Exactly. It's not about danger to the queen itself. It's about **handing your opponent a free developing move**, like you just did twice.":
      'Exatamente. Não é sobre o perigo para a dama em si. É sobre **dar ao adversário um lance de desenvolvimento de graça**, como você acabou de fazer duas vezes.',
    'The real problem is **tempo** (a free move): your opponent develops a piece AND attacks your queen in the same move, so you fall behind in development for nothing.':
      'O problema real é o **tempo** (um lance de graça): seu adversário desenvolve uma peça E ataca sua dama no mesmo lance, e você fica para trás no desenvolvimento à toa.',
    "White's last move": 'O último lance das brancas',
    "Look at White's last move: the knight went **from f3 back to g1**. Good move or bad move?":
      'Veja o último lance das brancas: o cavalo voltou **de f3 para g1**. Lance bom ou ruim?',
    'Bad move': 'Lance ruim',
    'Good move': 'Lance bom',
    "Bad, for three reasons at once: it **wastes a whole move**, it breaks the \"don't move the same piece twice early\" rule, and it **undoes the one piece of progress** White had made. The knight is back exactly where it started.":
      'Ruim, por três motivos de uma vez: **desperdiça um lance inteiro**, quebra a regra "não mova a mesma peça duas vezes no início" e **desfaz o único progresso** que as brancas tinham feito. O cavalo voltou exatamente para onde começou.',
    'This is as bad as opening moves get. The knight already reached a good square on f3, and this move **throws that away**. No capture, no threat, no development. Just backwards.':
      'Não existe lance de abertura muito pior que este. O cavalo já tinha chegado a uma boa casa em f3, e este lance **joga isso fora**. Sem captura, sem ameaça, sem desenvolvimento. Só para trás.',
    'Develop and attack': 'Desenvolva e ataque',
    'Qh5, **attacking the central pawn** on d5. Which move for Black completely neutralizes this queen move?':
      'Qh5, **atacando o peão central** em d5. Qual lance das pretas neutraliza completamente esse lance da dama?',
    'Right. You **attacked the queen while defending the pawn**. Her move now makes no sense.':
      'Isso. Você **atacou a dama enquanto defendia o peão**. Agora o lance dela não faz sentido.',
    'Be6 defends d5. It also blocks your e-pawn and **ignores the queen**. Nf6 defends the pawn AND attacks her.':
      'Be6 defende d5. Mas também bloqueia seu peão da coluna e e **ignora a dama**. Nf6 defende o peão E a ataca.',
    'Develop, defend, attack. One move, three jobs.':
      'Desenvolver, defender, atacar. Um lance, três funções.',
    "Black's last move": 'O último lance das pretas',
    "Last one. Look at Black's last move: the knight went **from c6 to a5**. Good move or bad move?":
      'Última. Veja o último lance das pretas: o cavalo foi **de c6 para a5**. Lance bom ou ruim?',
    'Right. Bad. The knight runs **to the edge**. And it moves **twice** in the opening. **Two principles broken** in one move.':
      'Isso. Ruim. O cavalo corre **para a borda**. E se move **duas vezes** na abertura. **Dois princípios quebrados** num só lance.',
    "It's bad. The knight runs **to the edge**, where it does little. And it moves **twice** while other pieces sit at home. **Two principles broken.**":
      'É ruim. O cavalo corre **para a borda**, onde faz pouco. E se move **duas vezes** enquanto outras peças ficam em casa. **Dois princípios quebrados.**',
    'Edge knight, same piece twice. **Spot it, then punish it.**':
      'Cavalo na borda, mesma peça duas vezes. **Identifique e puna.**',
    'You mastered the opening mistakes today. Come back tomorrow for the next lesson!':
      'Hoje você dominou os erros de abertura. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 6
  'l2-d6-fork': {
    Fork: 'Garfo',
    "That's the fork.": 'Isso é o garfo.',
    "Two targets, one move, **opponent picks which one to lose**. You'll be looking for this every single game now.":
      'Dois alvos, um lance, e **o adversário escolhe qual perder**. A partir de agora, você vai procurar isso em todas as partidas.',
    "**One piece, two targets, one move.** If a single piece attacks two things at once and the opponent can only save one, that's a fork.":
      '**Uma peça, dois alvos, um lance.** Se uma única peça ataca duas coisas ao mesmo tempo e o adversário só consegue salvar uma, isso é um garfo.',
    '**One piece, two targets, one move.** Your opponent saves one. **You take the other.**':
      '**Uma peça, dois alvos, um lance.** Seu adversário salva um. **Você leva o outro.**',
    "Let's fork!": 'Vamos ao garfo!',
    FORK: 'GARFO',
    'Knight forks two rooks': 'Cavalo dá garfo em duas torres',
    'Find the move that **hits both rooks** at once.':
      'Encontre o lance que **ataca as duas torres** ao mesmo tempo.',
    "**Both rooks, one knight.** Black saved one. You ate the other. That's the fork.":
      '**Duas torres, um cavalo.** As pretas salvaram uma. Você comeu a outra. Isso é o garfo.',
    'Hold on. A fork is **one piece attacking two targets** at the same time. This move hits one thing, or nothing. Find the knight jump that lands on a square attacking both rooks.':
      'Calma. Um garfo é **uma peça atacando dois alvos** ao mesmo tempo. Este lance ataca uma coisa só, ou nada. Encontre o salto de cavalo que cai numa casa que ataca as duas torres.',
    'Black saved the f-rook. **Take the other one.**':
      'As pretas salvaram a torre da coluna f. **Capture a outra.**',
    'Pawn forks two pieces': 'Peão dá garfo em duas peças',
    'Even a pawn can fork. Find the push that **attacks both pieces**.':
      'Até um peão pode dar garfo. Encontre o avanço que **ataca as duas peças**.',
    'A pawn forked **a knight and a bishop**, then took the bishop. Small piece, same idea: two targets, one move.':
      'Um peão deu garfo em **um cavalo e um bispo** e depois capturou o bispo. Peça pequena, mesma ideia: dois alvos, um lance.',
    'Hold on. A fork is **one piece hitting two targets** at once. A pawn attacks diagonally. Find the square where both of its diagonal attacks land on an enemy piece.':
      'Calma. Um garfo é **uma peça atacando dois alvos** de uma vez. O peão ataca na diagonal. Encontre a casa de onde os dois ataques diagonais dele caem em peças inimigas.',
    'The knight ran. **Take the bishop.**': 'O cavalo fugiu. **Capture o bispo.**',
    'Knight forks king and rook': 'Cavalo dá garfo no rei e na torre',
    'This one **gives check** too. Find the fork.':
      'Este também **dá xeque**. Encontre o garfo.',
    'Check first, rook next. When a fork includes **the king**, the other piece is already lost. The king **has to move first**.':
      'Primeiro o xeque, depois a torre. Quando o garfo inclui **o rei**, a outra peça já está perdida. O rei **tem que sair primeiro**.',
    "Hold on. A fork hits **two targets at once**. Find a knight move that gives check AND attacks something else valuable. That's what makes it a fork, not just a check.":
      'Calma. Um garfo ataca **dois alvos de uma vez**. Encontre um lance de cavalo que dê xeque E ataque outra coisa valiosa. É isso que faz dele um garfo, e não só um xeque.',
    'The king moved. **Now take the rook.**':
      'O rei se moveu. **Agora capture a torre.**',
    'Bishop forks rook and knight': 'Bispo dá garfo na torre e no cavalo',
    'Bishops fork too. Along diagonals instead of knight jumps. **Find it.**':
      'Bispos também dão garfo. Pelas diagonais, em vez de saltos de cavalo. **Encontre.**',
    'One bishop, two diagonals: **the knight on b7 and the rook on g2**. The rook ran. The knight paid. Same fork, different shape.':
      'Um bispo, duas diagonais: **o cavalo em b7 e a torre em g2**. A torre fugiu. O cavalo pagou. Mesmo garfo, outro formato.',
    'Hold on. A fork is **one piece, two targets**. Find the square where your bishop sits on one diagonal to an enemy piece AND on a different diagonal to another.':
      'Calma. Um garfo é **uma peça, dois alvos**. Encontre a casa em que seu bispo mira uma peça inimiga por uma diagonal E outra por uma diagonal diferente.',
    'The rook ran. **Take the knight.**': 'A torre fugiu. **Capture o cavalo.**',
    'Knight forks queen and rook': 'Cavalo dá garfo na dama e na torre',
    'This fork **wins the most material** of the set.':
      'Este garfo **ganha mais material** do que todos os outros.',
    "**The queen on d8 and the rook on h8**, both hit by one knight. The king couldn't take it: your bishop on b3 guards f7. Black saved the queen. **The rook is yours.**":
      '**A dama em d8 e a torre em h8**, as duas atacadas por um só cavalo. O rei não podia capturá-lo: seu bispo em b3 protege f7. As pretas salvaram a dama. **A torre é sua.**',
    "Hold on. A fork is **one piece attacking two targets** the opponent can't both save. Find the knight move that hits two pieces, and one of them is worth going out of your way for.":
      'Calma. Um garfo é **uma peça atacando dois alvos** que o adversário não consegue salvar ao mesmo tempo. Encontre o lance de cavalo que ataca duas peças, sendo que uma delas vale muito a pena.',
    'The queen escaped. **Take the rook.**': 'A dama escapou. **Capture a torre.**',
    'Real problem: find the fork': 'Problema real: encontre o garfo',
    'Time to shine': 'Hora de brilhar',
    '**Three real problems.** No labels, no hand-holding. Solve all three and you can call yourself a **fork master**.':
      '**Três problemas reais.** Sem etiquetas, sem ajuda. Resolva os três e você pode se chamar de **mestre do garfo**.',
    "Let's go!": 'Vamos lá!',
    '**Find the fork.** Then collect.':
      '**Encontre o garfo.** Depois, recolha o prêmio.',
    'Check plus a hanging bishop. **The king moves, the bishop falls.**':
      'Xeque mais um bispo pendurado. **O rei sai, o bispo cai.**',
    'Hold on. Look for a knight jump that **checks the king** and hits something else.':
      'Calma. Procure um salto de cavalo que **dê xeque no rei** e ataque outra coisa.',
    'The king moved. **Take the bishop.**': 'O rei se moveu. **Capture o bispo.**',
    'Busy board. **Find the fork** anyway.':
      'Tabuleiro cheio. **Encontre o garfo** mesmo assim.',
    "Check and the b7 bishop in one jump. Bxd6 wasn't an option: **your g5 bishop takes the queen**.":
      'Xeque e o bispo de b7 num só salto. Bxd6 não era opção: **seu bispo de g5 captura a dama**.',
    'Hold on. Which knight jump **checks the king**? Look what else it hits.':
      'Calma. Qual salto de cavalo **dá xeque no rei**? Veja o que mais ele ataca.',
    'The king stepped aside. **Take the bishop.**':
      'O rei saiu do caminho. **Capture o bispo.**',
    'Last one. The biggest prize of the day. **Find the fork.**':
      'Última. O maior prêmio do dia. **Encontre o garfo.**',
    "Check, queen, bishop. **Three targets.** h7 couldn't take: it's **pinned by your queen**. That's a fork master.":
      'Xeque, dama, bispo. **Três alvos.** O peão de h7 não podia capturar: está **cravado pela sua dama**. Isso é coisa de mestre do garfo.',
    'Hold on. Your knight can take a pawn **with check**. Can the h7 pawn really take back?':
      'Calma. Seu cavalo pode capturar um peão **com xeque**. O peão de h7 pode mesmo recapturar?',
    'The king ran. **Take the queen.**': 'O rei fugiu. **Capture a dama.**',
    'You mastered the fork today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o garfo. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 7 - partija protiv Mie
  'l2-pawny-4-game': {
    'Game vs Mia': 'Partida contra Mia',
    'Game over vs. Mia ({rating})': 'Fim de partida contra Mia ({rating})',
    'Rated 700–950': 'Rating 700–950',
    'Meet Mia': 'Conheça a Mia',
    "**Mia plays fast and loves tactics.** Leave one piece loose and she'll find it. Today's rating: **{rating}**. Full game, no hints.":
      '**A Mia joga rápido e adora táticas.** Deixe uma peça solta e ela vai encontrar. Rating de hoje: **{rating}**. Partida completa, sem dicas.',
    Ready: 'Vamos jogar',
    Tactician: 'Especialista em tática',
    "Make your first move **whenever you're ready**.":
      'Faça seu primeiro lance **quando quiser**.',
    'Another real game down. **No puzzles, no hints, just you.** That\'s the part that counts.':
      'Mais uma partida real jogada. **Sem quebra-cabeças, sem dicas, só você.** É isso que conta.',
    'I like sharp positions. Hope you do too.':
      'Gosto de posições afiadas. Espero que você também.',
    'Careful. I see forks before I see anything else.':
      'Cuidado. Eu vejo garfos antes de qualquer outra coisa.',
    'Your move took a while. Thinking hard or hoping?':
      'Seu lance demorou. Pensando muito ou torcendo?',
    "I'd take that pawn. Then again, I take everything.":
      'Eu pegaria esse peão. Se bem que eu pego tudo.',
    "Fast is fine. Accurate is better. I'm working on it.":
      'Rápido é bom. Preciso é melhor. Estou trabalhando nisso.',
    "Nice. I didn't see that one coming.": 'Boa. Essa eu não vi chegando.',
    'One loose piece is all I need.': 'Uma peça solta é tudo de que eu preciso.',
    'I learned what a pin is. I plan to use it on you.':
      'Aprendi o que é uma cravada. Pretendo usar em você.',
    "You're making me think. I don't love it.":
      'Você está me fazendo pensar. Não estou adorando.',
    'Good game so far. I mean that.': 'Boa partida até agora. Falando sério.',
    'You mastered the mia today. Come back tomorrow for the next lesson!':
      'Hoje você enfrentou a Mia. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 8
  'l2-d7-ladder-mate': {
    'Ladder Mate': 'Mate da escada',
    "That's the ladder mate.": 'Isso é o mate da escada.',
    'Two rooks, no other pieces needed, no calculation required. **Just the pattern**, repeated until the king runs out of board.':
      'Duas torres, nenhuma outra peça, nenhum cálculo. **Só o padrão**, repetido até o rei ficar sem tabuleiro.',
    'Ladder mate': 'Mate da escada',
    "Two rooks, taking turns. One **checks along the king's row** while the other **guards the row behind**, so the king only has one direction to go. Walk him to the edge, and the last check is mate.":
      'Duas torres, revezando. Uma **dá xeque na fileira do rei** enquanto a outra **guarda a fileira de trás**, então o rei só tem uma direção para ir. Leve-o até a borda, e o último xeque é mate.',
    "Two rooks take turns. One **checks along the king's row**. The other **guards the row behind**. Walk him to the edge. **The last check is mate.**":
      'Duas torres se revezam. Uma **dá xeque na fileira do rei**. A outra **guarda a fileira de trás**. Leve-o até a borda. **O último xeque é mate.**',
    "Let's go": 'Vamos lá',
    MATE: 'MATE',
    'Ladder mate: 2 checks, then mate': 'Mate da escada: 2 xeques, depois mate',
    "White to move. Check with the rook that's **aligned with the king's row**.":
      'Brancas jogam. Dê xeque com a torre que está **alinhada com a fileira do rei**.',
    'One row closer to the edge. Same idea again: **the other rook takes its turn**.':
      'Uma fileira mais perto da borda. A mesma ideia de novo: **agora é a vez da outra torre**.',
    "He's **out of rows**. One more check and there's nowhere left.":
      'Ele **ficou sem fileiras**. Mais um xeque e não sobra para onde ir.',
    WALL: 'MURO',
    CHECK: 'XEQUE',
    "**That's the ladder.** Two rooks, taking turns, and the king runs out of board.":
      '**Essa é a escada.** Duas torres, revezando, e o rei fica sem tabuleiro.',
    "Hold on. Check with the rook that's **already lined up** with the king's row. The other rook's job right now is just to **guard the row behind him**.":
      'Calma. Dê xeque com a torre que **já está alinhada** com a fileira do rei. A função da outra torre agora é só **guardar a fileira atrás dele**.',
    'Ladder mate: 3 checks, then mate': 'Mate da escada: 3 xeques, depois mate',
    'One row further this time. Same pattern. **Find the checking rook.**':
      'Desta vez, uma fileira a mais. O mesmo padrão. **Encontre a torre que dá xeque.**',
    "Up one row. **Other rook's turn.**": 'Uma fileira acima. **Vez da outra torre.**',
    "Same ladder, **one extra rung**. You'll barely need the hints by the next one.":
      'A mesma escada, **com um degrau a mais**. Na próxima, você quase não vai precisar das dicas.',
    "Hold on. Same rule as before: **the rook that's already on the king's row** is the one that checks. The other one just watches the row behind.":
      'Calma. A mesma regra de antes: **a torre que já está na fileira do rei** é a que dá xeque. A outra só vigia a fileira de trás.',
    'Ladder mate: 4 checks, then mate': 'Mate da escada: 4 xeques, depois mate',
    'Longest version. Your rooks start **below the king**. Check, he steps up, **other rook checks**. All the way to mate.':
      'A versão mais longa. Suas torres começam **abaixo do rei**. Xeque, ele sobe, **a outra torre dá xeque**. Até o mate.',
    "Four checks, one pattern, repeated. **That's the whole technique.** You can do this with any two rooks, anywhere on the board.":
      'Quatro xeques, um padrão, repetido. **Essa é a técnica inteira.** Você consegue fazer isso com quaisquer duas torres, em qualquer parte do tabuleiro.',
    'Hold on. The rook on the row **right below the king** is your guard. It stays put. **The other rook checks** on the king\'s row.':
      'Calma. A torre na fileira **logo abaixo do rei** é a sua guarda. Ela fica parada. **A outra torre dá xeque** na fileira do rei.',
    'What if Black plays tricky?': 'E se as pretas forem espertas?',
    'Same position as before. This time **Black defends better**. Start the ladder.':
      'A mesma posição de antes. Desta vez **as pretas defendem melhor**. Comece a escada.',
    'The king steps **toward your rook**. Keep going.':
      'O rei vai **em direção à sua torre**. Continue.',
    'Aha! The king **guards h7** now. Check there and he takes your rook. What now?':
      'Arrá! Agora o rei **protege h7**. Dê xeque ali e ele captura sua torre. E agora?',
    "Now the rook is **far enough**. The king is slow, it can't catch it. Back to the ladder.":
      'Agora a torre está **longe o bastante**. O rei é lento e não consegue alcançá-la. De volta à escada.',
    'One more.': 'Mais um.',
    GUARDED: 'PROTEGIDA',
    'MOVE ME': 'ME MOVA',
    "Move the rook **along the same rank, as far as possible**, without sharing a file with the other rook. That's the solution!":
      'Mova a torre **pela mesma fileira, o mais longe possível**, sem ficar na mesma coluna da outra torre. Essa é a solução!',
    'Hold on. A check on h7 just hangs the rook. Move it **along its rank, as far away as possible**, without sharing a file with the other rook.':
      'Calma. Um xeque em h7 só entrega a torre. Mova-a **pela fileira dela, o mais longe possível**, sem ficar na mesma coluna da outra torre.',
    'FAR AWAY': 'BEM LONGE',
    'CHECK HERE': 'XEQUE AQUI',
    "Well done! You made it even though **Black played the best defense possible**. When the king blocks your check, move the rook **as far away as possible**. Just don't bump into your other rook!":
      'Muito bem! Você conseguiu mesmo com **as pretas jogando a melhor defesa possível**. Quando o rei bloquear seu xeque, leve a torre **o mais longe possível**. Só não esbarre na outra torre!',
    'You mastered the ladder mate today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o mate da escada. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 9
  'l2-d8-opposition-2': {
    'Opposition 2.0: Winning': 'Oposição 2.0: vencendo',
    "That's applied opposition.": 'Isso é a oposição na prática.',
    'King in front of the pawn, **take the opposition**, and the defender has to step aside. Get your king to the 6th rank and **the win is yours**.':
      'Rei na frente do peão, **tome a oposição**, e o defensor tem que sair do caminho. Leve seu rei até a 6ª fileira e **a vitória é sua**.',
    "You already know what opposition is. Now let's **use it to win** a king and pawn endgame: push the defending king aside and walk your pawn home.":
      'Você já sabe o que é oposição. Agora vamos **usá-la para vencer** um final de rei e peão: afaste o rei defensor e leve seu peão até o fim.',
    'Kings face off with **one square between them**. The side to move has to step aside. **Take the opposition**, and your king walks your pawn home.':
      'Os reis ficam frente a frente com **uma casa entre eles**. Quem tem a vez precisa sair do caminho. **Tome a oposição**, e seu rei leva o peão até o fim.',
    'Quiz me': 'Fazer o quiz',
    OPPOSITION: 'OPOSIÇÃO',
    'White to move': 'Brancas jogam',
    "White to move. White's king **controls the pawn's path** to the promotion square. Black's king isn't anywhere near the action. Winning or drawing?":
      'Brancas jogam. O rei branco **controla o caminho do peão** até a casa de promoção. O rei preto não está nem perto da ação. Vitória ou empate?',
    'White wins': 'Brancas vencem',
    Draw: 'Empate',
    "Right. When the defending king is this far away, **it doesn't matter who has the move**. White walks the pawn home.":
      'Isso. Quando o rei defensor está tão longe, **não importa de quem é a vez**. As brancas levam o peão até o fim.',
    "Black's king is **completely out of the picture**. This one wins itself. The real skill comes in the next few questions.":
      'O rei preto está **completamente fora do jogo**. Esta se vence sozinha. A habilidade de verdade vem nas próximas perguntas.',
    'Next one.': 'Próxima.',
    'Now you play it': 'Agora você joga',
    'Now you play it. **King first**: grab the promotion square.':
      'Agora você joga. **Primeiro o rei**: tome a casa de promoção.',
    '**Kd7.** Your king **guards e8**. He can never get in front of the pawn now.':
      '**Kd7.** Seu rei **protege e8**. Agora ele nunca mais consegue ficar na frente do peão.',
    'The pawn walks. **The road is clear.**':
      'O peão avança. **O caminho está livre.**',
    GUARDED: 'PROTEGIDA',
    PATH: 'CAMINHO',
    '**Queen.** King first, pawn second. Every time.':
      '**Dama.** Primeiro o rei, depois o peão. Sempre.',
    "That's legal. The **Queen** is always the strongest choice. **Promote to a Queen.**":
      'É legal. A **dama** é sempre a escolha mais forte. **Promova a dama.**',
    'Hold on. Follow the plan: **opposition first**, then **guard the promotion square**, then push.':
      'Calma. Siga o plano: **primeiro a oposição**, depois **proteja a casa de promoção**, depois avance.',
    'The 6th rank': 'A 6ª fileira',
    "**Look at the diagram.** Whenever your king reaches **the 6th rank in front of your pawn** (the 3rd if you're Black), **you win**. Doesn't matter who's to move. Works for every pawn except the a- and h-pawns.":
      '**Olhe o diagrama.** Sempre que seu rei chega à **6ª fileira na frente do seu peão** (a 3ª se você estiver de pretas), **você vence**. Não importa de quem é a vez. Vale para todos os peões, menos os das colunas a e h.',
    "Black's king **sits on the promotion square**. Use the opposition to kick it off, then take that square with your own king. Winning or drawing?":
      'O rei preto **está na casa de promoção**. Use a oposição para tirá-lo de lá e depois tome essa casa com o seu rei. Vitória ou empate?',
    'Right. Kc6 takes the opposition, the king **has to step off c8**, and Kb7 takes the square for good. Game over.':
      'Isso. Kc6 toma a oposição, o rei **tem que sair de c8**, e Kb7 toma a casa de vez. Fim de jogo.',
    'Use the opposition to **force the king off the promotion square**. Kc6, the king steps aside, Kb7. The pawn walks in.':
      'Use a oposição para **tirar o rei da casa de promoção**. Kc6, o rei sai do caminho, Kb7. O peão entra.',
    'Now you play it. **Take the opposition** first.':
      'Agora você joga. Primeiro, **tome a oposição**.',
    '**Opposition.** He has to step off c8.':
      '**Oposição.** Ele tem que sair de c8.',
    '**Kb7.** The promotion square **belongs to you**. Now the pawn runs.':
      '**Kb7.** A casa de promoção **é sua**. Agora o peão corre.',
    '**Queen.** Opposition first, then the square, then the pawn.':
      '**Dama.** Primeiro a oposição, depois a casa, depois o peão.',
    'Same position as the demo. **White to move.** Can your king get to the 6th rank? Winning or drawing?':
      'A mesma posição do exemplo. **Brancas jogam.** Seu rei consegue chegar à 6ª fileira? Vitória ou empate?',
    'Right. **Ke6 takes the opposition**, the black king steps aside, and White fights for the promotion square. Just as we learned.':
      'Isso. **Ke6 toma a oposição**, o rei preto sai do caminho e as brancas lutam pela casa de promoção. Como aprendemos.',
    'White moving first is **good news** here. Ke6 takes the opposition. A king on the 6th rank in front of its pawn wins.':
      'As brancas jogarem primeiro é **uma boa notícia** aqui. Ke6 toma a oposição. Um rei na 6ª fileira na frente do seu peão vence.',
    'Now you play it. **King first.** Take the opposition.':
      'Agora você joga. **Primeiro o rei.** Tome a oposição.',
    '**Ke6. Opposition**, and your king is on **the 6th rank**. Winning position.':
      '**Ke6. Oposição**, e seu rei está na **6ª fileira**. Posição de vitória.',
    '**Kd7.** Your king **guards e8** and the whole road.':
      '**Kd7.** Seu rei **protege e8** e todo o caminho.',
    'Now the pawn moves. **The king leads, the pawn follows.**':
      'Agora o peão anda. **O rei vai na frente, o peão segue.**',
    '**Queen.** One opposition move decided all of it.':
      '**Dama.** Um lance de oposição decidiu tudo.',
    "Last one. The king isn't coming straight down the file this time. **It's coming from the side.** Winning or drawing?":
      'Última. Desta vez o rei não vem reto pela coluna. **Ele vem pelo lado.** Vitória ou empate?',
    "That's right! Just as we learned: **use the opposition to push the king away** and support your pawn to promotion.":
      'Isso mesmo! Como aprendemos: **use a oposição para afastar o rei** e apoie seu peão até a promoção.',
    "Take the opposition whenever you can. That's how you **force the king away** from the pawn's promotion square.":
      'Tome a oposição sempre que puder. É assim que você **afasta o rei** da casa de promoção do peão.',
    'King in front, **opposition taken**, pawn walks home.':
      'Rei na frente, **oposição tomada**, peão chega ao fim.',
    'Now you play it. **Opposition from the side.**':
      'Agora você joga. **Oposição pelo lado.**',
    '**Ke6. Opposition**, from the side this time.':
      '**Ke6. Oposição**, desta vez pelo lado.',
    '**Kf7.** Your king **guards e8**. The pawn just keeps marching.':
      '**Kf7.** Seu rei **protege e8**. O peão só continua marchando.',
    '**Queen.** Same idea, different direction.':
      '**Dama.** Mesma ideia, outra direção.',
    'King or pawn first?': 'Rei ou peão primeiro?',
    'King first, pawn second': 'Primeiro o rei, depois o peão',
    'Push the pawn first and it runs ahead **alone**. His king steps in front of it. **Draw.** Your king goes first and clears the road. **The pawn follows.**':
      'Avance o peão primeiro e ele corre **sozinho**. O rei dele se coloca na frente. **Empate.** Seu rei vai primeiro e abre o caminho. **O peão segue.**',
    ALONE: 'SOZINHO',
    BLOCKED: 'BLOQUEADO',
    'TOO FAR': 'LONGE DEMAIS',
    'Which move **wins**? Tap it, or play it on the board.':
      'Qual lance **vence**? Toque nele ou jogue no tabuleiro.',
    'e4 (pawn first)': 'e4 (peão primeiro)',
    'Kd2 (king first)': 'Kd2 (rei primeiro)',
    'Right. **King first.** Kd2, Ke3, Ke4: your king walks in front of the pawn. Push e4 first and his king blocks it. **Draw.**':
      'Isso. **Primeiro o rei.** Kd2, Ke3, Ke4: seu rei anda na frente do peão. Avance e4 primeiro e o rei dele o bloqueia. **Empate.**',
    'Not that one. **King first.** Push the pawn early and his king plants itself in front of it. **Draw.** Kd2 wins.':
      'Esse não. **Primeiro o rei.** Avance o peão cedo e o rei dele se planta na frente. **Empate.** Kd2 vence.',
    'Win it': 'Vença',
    'Part 2: Win it': 'Parte 2: vença',
    "Now you play. **Win this endgame** against a defender that doesn't make mistakes. Queen the pawn and he can't take it: that's the win.":
      'Agora é você quem joga. **Vença este final** contra um defensor que não erra. Promova o peão sem que ele possa capturá-lo: essa é a vitória.',
    '**King first** into action.': '**Primeiro o rei** entra em ação.',
    '**Take the opposition** whenever you can.':
      '**Tome a oposição** sempre que puder.',
    '**Take squares.** Reach the 6th rank in front of the pawn.':
      '**Ganhe casas.** Chegue à 6ª fileira na frente do peão.',
    'Stuck? **Hint** shows the move and why.':
      'Travou? A **Dica** mostra o lance e o porquê.',
    'White to move. The defender plays **the best defense there is**. Lead with the king, not the pawn.':
      'Brancas jogam. O defensor joga **a melhor defesa possível**. Vá na frente com o rei, não com o peão.',
    '**Winning position!** King on the 6th, in front of the pawn. Now walk it home.':
      '**Posição de vitória!** Rei na 6ª, na frente do peão. Agora leve-o até o fim.',
    '**King first.** The pawn waits. Your king leads the way.':
      '**Primeiro o rei.** O peão espera. Seu rei abre o caminho.',
    '**King into action.** Push the pawn early and his king blocks it.':
      '**Rei em ação.** Avance o peão cedo e o rei dele o bloqueia.',
    'Pawn forward. **Your king already cleared the road.**':
      'Peão para a frente. **Seu rei já abriu o caminho.**',
    '**Good.** The king leads, the pawn follows.':
      '**Bom.** O rei vai na frente, o peão segue.',
    "**Take squares.** Every step forward is ground he can't have.":
      '**Ganhe casas.** Cada passo à frente é terreno que ele não pode ter.',
    '**Gain ground.** Aim for the 6th rank in front of the pawn.':
      '**Ganhe terreno.** Mire a 6ª fileira na frente do peão.',
    '**Keep walking.** Your king in front, his king pushed back.':
      '**Continue andando.** Seu rei na frente, o rei dele empurrado para trás.',
    '**Look for the opposition.** Kings face to face, one square apart, his move.':
      '**Procure a oposição.** Reis frente a frente, uma casa entre eles, vez dele.',
    '**Opposition first.** Make his king give way.':
      '**Primeiro a oposição.** Faça o rei dele ceder.',
    '**Opposition.** His king has to step aside now.':
      '**Oposição.** Agora o rei dele tem que sair do caminho.',
    "**You've got the opposition.** Now he's the one who has to give way.":
      '**A oposição é sua.** Agora é ele quem tem que ceder.',
    "**Kings face to face, his move.** That's exactly where you want them.":
      '**Reis frente a frente, vez dele.** É exatamente assim que você quer.',
    "That's a draw. **The opposition slipped away.** Back to the start. Lead with the king this time.":
      'Isso é empate. **A oposição escapou.** De volta ao início. Desta vez, vá na frente com o rei.',
    "**Queen.** You won it against the best defense. That's applied opposition.":
      '**Dama.** Você venceu contra a melhor defesa. Isso é a oposição na prática.',
    'You mastered the opposition today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a oposição. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 10
  'l2-d9-development': {
    'Piece Development': 'Desenvolvimento das peças',
    "That's the development order.": 'Essa é a ordem do desenvolvimento.',
    "Knights toward the center, bishops where they're aimed, **king safe**, then rooks and queen join **a game that's already set up in your favor**.":
      'Cavalos para o centro, bispos para onde miram, **rei seguro**, e então torres e dama entram numa **partida que já está montada a seu favor**.',
    'Piece development': 'Desenvolvimento das peças',
    "Five habits that decide **who's ready to fight first**: knights toward the center, light pieces (bishops/knights) before heavy (rooks/queen) ones, the queen staying home a little longer, and rooks that end up **exactly where they're most useful**.":
      'Cinco hábitos que decidem **quem fica pronto para lutar primeiro**: cavalos para o centro, peças leves (bispos/cavalos) antes das pesadas (torres/dama), a dama ficando em casa um pouco mais, e torres que terminam **exatamente onde são mais úteis**.',
    '**Knights out first**, toward the center. **Bishops next. Castle.** Then rooks to open files. The queen joins **only with a real reason**.':
      '**Cavalos saem primeiro**, para o centro. **Depois os bispos. Roque.** Então as torres para as colunas abertas. A dama entra **só com um motivo real**.',
    "Let's go": 'Vamos lá',
    'Develop the knight': 'Desenvolva o cavalo',
    'Develop the knight: **toward the center, not the edge**.':
      'Desenvolva o cavalo: **para o centro, não para a borda**.',
    "**c3 is a central square too.** Start with the other knight this time. You'll see why in a second.":
      '**c3 também é uma casa central.** Desta vez, comece com o outro cavalo. Você já vai ver por quê.',
    "Right. **f3 hits e5 and d4**, and it's one step closer to castling. A knight on the rim is dim: h3 or a3 barely do anything.":
      'Isso. **f3 ataca e5 e d4**, e fica um passo mais perto do roque. Cavalo na borda rende pouco: h3 ou a3 quase não fazem nada.',
    'Hold on. **Knights want central squares**: f3 and c3 for White, f6 and c6 for Black. The edge of the board is the last place a knight wants to be.':
      'Calma. **Cavalos querem casas centrais**: f3 e c3 para as brancas, f6 e c6 para as pretas. A borda do tabuleiro é o último lugar onde um cavalo quer estar.',
    'Quick check': 'Teste rápido',
    'Quick check. Why do most players develop their **KINGSIDE knight** (f3 for White, f6 for Black) before almost anything else?':
      'Teste rápido. Por que a maioria dos jogadores desenvolve o **cavalo da ALA DO REI** (f3 para as brancas, f6 para as pretas) antes de quase tudo?',
    "Because it's usually the strongest piece on the board":
      'Porque normalmente é a peça mais forte do tabuleiro',
    'Because it clears the way to castle quickly':
      'Porque abre caminho para rocar rápido',
    'Because the rules require it to move first':
      'Porque as regras exigem que ele se mova primeiro',
    "Exactly. Once that knight's off g1 (or g8), **only the bishop stands between your king and castling**. Getting your king safe early is one of the biggest priorities in the opening.":
      'Exatamente. Quando esse cavalo sai de g1 (ou g8), **só o bispo fica entre o seu rei e o roque**. Deixar o rei seguro cedo é uma das maiores prioridades da abertura.',
    "The real reason is **castling**. With the knight off its home square, you're one bishop move away from getting your king safe.":
      'O motivo real é o **roque**. Com o cavalo fora da casa inicial, falta só um lance de bispo para deixar seu rei seguro.',
    'Next one.': 'Próxima.',
    Bishops: 'Bispos',
    "Bishops are different from knights. There's **no single \"best square\"**, because it depends on your pawn structure and what opening you're playing. What's usually true: **the KING'S bishop tends to come out first**, because, like the knight, it's also standing between your king and castling.":
      'Bispos são diferentes dos cavalos. Não existe **uma única "melhor casa"**, porque depende da sua estrutura de peões e da abertura que você está jogando. O que normalmente vale: **o bispo do REI costuma sair primeiro**, porque, assim como o cavalo, ele também fica entre o seu rei e o roque.',
    'See an example.': 'Veja um exemplo.',
    'See example': 'Ver exemplo',
    'The Italian Game': 'A Abertura Italiana',
    '**The Italian Game**, 1.e4 e5 2.Nf3 Nc6 3.Bc4: the bishop **aims straight at f7**, and castling is one move away.':
      '**A Abertura Italiana**, 1.e4 e5 2.Nf3 Nc6 3.Bc4: o bispo **mira direto em f7**, e o roque fica a um lance.',
    'Next example.': 'Próximo exemplo.',
    'Next example': 'Próximo exemplo',
    'The Ruy Lopez': 'A Ruy López',
    '**The Ruy Lopez.** White plays 3.Bb5 instead, **pinning the knight on c6**. Different diagonal, same idea: the king\'s bishop leads, and it goes **where it does the most damage in THAT specific position**, not a fixed square you memorize. Both are fine.':
      '**A Ruy López.** Desta vez as brancas jogam 3.Bb5, **cravando o cavalo em c6**. Outra diagonal, mesma ideia: o bispo do rei sai na frente e vai **para onde causa mais estrago NAQUELA posição específica**, não para uma casa fixa que você decora. As duas são boas.',
    'White to move': 'Brancas jogam',
    "Almost everything is developed. Castling or the bishop first? Let's stick with **what we know is solid for sure**, and we can choose the best square for the bishop later!":
      'Quase tudo está desenvolvido. Roque ou bispo primeiro? Vamos ficar com **o que sabemos que é sólido com certeza**, e escolhemos a melhor casa para o bispo depois!',
    'Right. Castling is a move **we know is bound to happen**. A safe king is what matters most! We can pick a square for the bishop later.':
      'Isso. O roque é um lance que **sabemos que vai acontecer de qualquer jeito**. Um rei seguro é o que mais importa! A casa do bispo a gente escolhe depois.',
    "Rb1 doesn't accomplish anything here. **Think about the safety of your king.**":
      'Rb1 não resolve nada aqui. **Pense na segurança do seu rei.**',
    'Black to move': 'Pretas jogam',
    'Black to move. Which is **the better move** here?':
      'Pretas jogam. Qual é **o melhor lance** aqui?',
    "Right. Nf6 **develops a piece toward the center**. Qe7 gets the queen out for no reason, and it **blocks Black's own bishop on f8** from getting out through e7.":
      'Isso. Nf6 **desenvolve uma peça para o centro**. Qe7 tira a dama sem motivo e **bloqueia o próprio bispo das pretas em f8**, que não consegue sair por e7.',
    "Qe7 doesn't threaten anything and **blocks your own bishop's diagonal**. Nf6 is a normal developing move that does real work.":
      'Qe7 não ameaça nada e **bloqueia a diagonal do seu próprio bispo**. Nf6 é um lance normal de desenvolvimento que faz um trabalho de verdade.',
    'Last one.': 'Última.',
    'Finish your development': 'Termine seu desenvolvimento',
    'Both sides are castled. **One light piece is still at home.** Develop it with purpose.':
      'Os dois lados já rocaram. **Uma peça leve ainda está em casa.** Desenvolva-a com propósito.',
    '**Good move.** Rook to the open file. One **light piece is still at home**. Find it and develop it first.':
      '**Bom lance.** Torre na coluna aberta. Uma **peça leve ainda está em casa**. Encontre-a e desenvolva-a primeiro.',
    '**Bg5.** Your last light piece is out, and it **pins the f6 knight** to the queen. Now every minor piece is working.':
      '**Bg5.** Sua última peça leve saiu e **crava o cavalo de f6** na dama. Agora todas as peças menores estão trabalhando.',
    'Hold on. Look at your back rank. **One bishop never moved.** Give it a good square.':
      'Calma. Olhe sua primeira fileira. **Um bispo nunca se moveu.** Dê a ele uma boa casa.',
    'You mastered the development today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o desenvolvimento. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 11
  'l2-d10-opening-names': {
    'Basic Openings & Names': 'Aberturas básicas e seus nomes',
    'Five openings, five names.': 'Cinco aberturas, cinco nomes.',
    "You'll see these constantly once you start looking: **the bishop's square, the extra pawn move, the knight count**. Small details, instant recognition.":
      'Você vai ver isso o tempo todo quando começar a reparar: **a casa do bispo, o lance de peão a mais, a contagem de cavalos**. Detalhes pequenos, reconhecimento imediato.',
    'Basic openings & names': 'Aberturas básicas e seus nomes',
    'Five setups **every serious player recognizes on sight**. Learn to name them first. Then we test you.':
      'Cinco formações que **todo jogador sério reconhece de cara**. Primeiro, aprenda os nomes. Depois a gente testa você.',
    'Same first moves, **very different games**. Five setups every serious player **recognizes on sight**. Learn the names. Then we test you.':
      'Os mesmos primeiros lances, **partidas muito diferentes**. Cinco formações que todo jogador sério **reconhece de cara**. Aprenda os nomes. Depois a gente testa você.',
    'Show me': 'Mostre',
    'Italian Game': 'Abertura Italiana',
    "This is **the Italian Game**. The bishop goes to **c4**, aiming straight at f7, the weakest square in Black's camp. Every serious player knows this setup on sight.":
      'Esta é a **Abertura Italiana**. O bispo vai para **c4**, mirando direto em f7, a casa mais fraca do campo das pretas. Todo jogador sério reconhece essa formação de cara.',
    'Ruy Lopez': 'Ruy López',
    "This is **the Ruy Lopez**, or the Spanish. Same first moves. This time the bishop goes to **b5**, attacking the knight that's defending e5. Quieter-looking than the Italian, and **the most respected e4 opening there is**.":
      'Esta é a **Ruy López**, ou Abertura Espanhola. Os mesmos primeiros lances. Desta vez o bispo vai para **b5**, atacando o cavalo que defende e5. Parece mais tranquila que a Italiana e é **a abertura de e4 mais respeitada que existe**.',
    'Scotch Game': 'Abertura Escocesa',
    'This is **the Scotch Game**. Instead of developing a bishop, White **strikes the center immediately with d4**, usually trading pawns right away and opening the position fast.':
      'Esta é a **Abertura Escocesa**. Em vez de desenvolver um bispo, as brancas **atacam o centro imediatamente com d4**, normalmente trocando peões logo e abrindo a posição rápido.',
    'Four Knights Game': 'Abertura dos Quatro Cavalos',
    "This is **the Four Knights Game**, named for exactly what you'd guess. Both sides develop **both knights** before either bishop comes out. Simple, solid, symmetrical.":
      'Esta é a **Abertura dos Quatro Cavalos**, e o nome diz exatamente o que você imagina. Os dois lados desenvolvem **os dois cavalos** antes de qualquer bispo sair. Simples, sólida, simétrica.',
    "King's Gambit": 'Gambito do Rei',
    "This is **the King's Gambit**. White **offers a pawn on move two** for faster development and an early attack. The boldest of the five. Rare at the top level now. Every player should still recognize it.":
      'Este é o **Gambito do Rei**. As brancas **oferecem um peão no segundo lance** em troca de desenvolvimento mais rápido e um ataque cedo. Das cinco, é a mais ousada. Hoje é rara no alto nível, mas todo jogador deveria reconhecê-la.',
    Quiz: 'Quiz',
    'Five openings, five names, five setups. **Now let\'s see if they stuck.**':
      'Cinco aberturas, cinco nomes, cinco formações. **Agora vamos ver se ficou na memória.**',
    'Quiz me': 'Fazer o quiz',
    'Name the opening': 'Diga o nome da abertura',
    "What's this opening called?": 'Como se chama esta abertura?',
    'Right, **the Ruy Lopez**. Bishop to b5, attacking the defender of e5.':
      'Isso, **a Ruy López**. Bispo em b5, atacando o defensor de e5.',
    "This is **the Ruy Lopez**. The giveaway is **the bishop on b5**, not c4. It's attacking Black's knight, not aiming at f7.":
      'Esta é a **Ruy López**. O que entrega é **o bispo em b5**, não em c4. Ele ataca o cavalo das pretas, não mira f7.',
    'Next one.': 'Próxima.',
    'And this one?': 'E esta?',
    'Right, **the Italian Game**. Bishop on c4, eyeing f7.':
      'Isso, **a Abertura Italiana**. Bispo em c4, mirando f7.',
    "This is **the Italian Game**. **The bishop on c4** aiming at f7 is the signature. Compare it to the Ruy Lopez's bishop on b5.":
      'Esta é a **Abertura Italiana**. **O bispo em c4** mirando f7 é a marca registrada. Compare com o bispo em b5 da Ruy López.',
    'This one looks different from the rest. What is it?':
      'Esta parece diferente das outras. Qual é?',
    "Right, **the King's Gambit**. A pawn offered on move two for speed and attack.":
      'Isso, **o Gambito do Rei**. Um peão oferecido no segundo lance em troca de velocidade e ataque.',
    "This is **the King's Gambit**. No knight has even moved yet. White's second move is **f4, offering a pawn**.":
      'Este é o **Gambito do Rei**. Nenhum cavalo se moveu ainda. O segundo lance das brancas é **f4, oferecendo um peão**.',
    "What's this setup called?": 'Como se chama esta formação?',
    'Right, **the Four Knights Game**. Count them: all four are already out.':
      'Isso, **a Abertura dos Quatro Cavalos**. Conte: os quatro já saíram.',
    'This is **the Four Knights Game**. The name is literal: **count the knights** on the board.':
      'Esta é a **Abertura dos Quatro Cavalos**. O nome é literal: **conte os cavalos** no tabuleiro.',
    'Last one.': 'Última.',
    'Last one. What is this?': 'Última. O que é isto?',
    'Right, **the Scotch Game**. White strikes the center with d4 instead of developing a bishop first.':
      'Isso, **a Abertura Escocesa**. As brancas atacam o centro com d4 em vez de desenvolver um bispo primeiro.',
    'This is **the Scotch Game**. No bishop has moved. White goes **straight for the center with d4**.':
      'Esta é a **Abertura Escocesa**. Nenhum bispo se moveu. As brancas vão **direto ao centro com d4**.',
    'Five for five on the names.': 'Cinco de cinco nos nomes.',
    'Learn it: the Scotch Game': 'Aprenda: a Abertura Escocesa',
    'Play the Scotch': 'Jogue a Escocesa',
    'You know the names. Now learn **one opening for real**: the first **six moves of the Scotch Game**, and why each one is played. Then you play it **from memory**.':
      'Você já sabe os nomes. Agora aprenda **uma abertura de verdade**: os primeiros **seis lances da Abertura Escocesa** e por que cada um é jogado. Depois você joga **de memória**.',
    "Let's play": 'Vamos jogar',
    "**One move at a time.** Follow the arrow. I'll play Black.":
      '**Um lance de cada vez.** Siga a seta. Eu jogo com as pretas.',
    'Not quite. Follow **the Scotch** plan. The arrow shows the move.':
      'Ainda não. Siga o plano da **Escocesa**. A seta mostra o lance.',
    "That's an **illegal move**. Follow the Scotch line. Stuck? Tap **Hint**.":
      'Esse é um **lance ilegal**. Siga a linha da Escocesa. Travou? Toque em **Dica**.',
    '**e4** takes a central square and opens lines for the queen and bishop. Black answers **e5**.':
      '**e4** ocupa uma casa central e abre linhas para a dama e o bispo. As pretas respondem **e5**.',
    '**Nf3** develops and attacks e5. Black defends it with **Nc6**.':
      '**Nf3** desenvolve e ataca e5. As pretas defendem com **Nc6**.',
    "**d4.** That's the Scotch: White hits the center **right away**. Black takes: **exd4**.":
      '**d4.** Essa é a Escocesa: as brancas atacam o centro **na hora**. As pretas capturam: **exd4**.',
    '**Nxd4** takes back with a piece, now **in the center**. Black brings the bishop to **c5**, aiming at your knight.':
      '**Nxd4** recaptura com uma peça, agora **no centro**. As pretas trazem o bispo para **c5**, mirando seu cavalo.',
    '**Nb3** steps away from the attack and **hits the bishop**. Black keeps it safe on **b6**.':
      '**Nb3** sai do ataque e **ataca o bispo**. As pretas o deixam seguro em **b6**.',
    '**Nc3** develops and guards e4. Black develops too: **Nf6** hits e4.':
      '**Nc3** desenvolve e protege e4. As pretas também desenvolvem: **Nf6** ataca e4.',
    'Six moves of a real opening. **Center first, pieces out, nothing wasted.**':
      'Seis lances de uma abertura de verdade. **Centro primeiro, peças para fora, nada desperdiçado.**',
    "Now let's see if it stuck. Same line, **from memory**.":
      'Agora vamos ver se ficou na memória. A mesma linha, **de memória**.',
    'Test yourself: the Scotch Game': 'Teste-se: a Abertura Escocesa',
    "Same six moves, **from memory**. No arrows. I'll play Black.":
      'Os mesmos seis lances, **de memória**. Sem setas. Eu jogo com as pretas.',
    'Think back to **the line you just played**.':
      'Lembre-se da **linha que você acabou de jogar**.',
    '**The Scotch is yours.** Six moves, every one with a reason.':
      '**A Escocesa é sua.** Seis lances, cada um com um motivo.',
    'You mastered the openings today. Come back tomorrow for the next lesson!':
      'Hoje você dominou as aberturas. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 12
  'l2-d11-skewer': {
    Skewer: 'Espeto',
    "That's the skewer.": 'Isso é o espeto.',
    "**Force the big piece to move, take what's behind it.** Same family as the pin, just pointed the other way.":
      '**Obrigue a peça grande a se mover e capture o que está atrás dela.** Da mesma família da cravada, só que apontando para o outro lado.',
    "**The opposite of a pin.** A pin traps the weaker piece in front. A skewer forces **the stronger piece in front to move**. Whatever's standing behind it is next.":
      '**O oposto da cravada.** A cravada prende a peça mais fraca na frente. O espeto obriga **a peça mais forte da frente a se mover**. O que estiver atrás dela é o próximo.',
    '**The opposite of a pin.** You attack **the stronger piece in front**. It has to move. **Whatever stands behind it falls.**':
      '**O oposto da cravada.** Você ataca **a peça mais forte da frente**. Ela tem que se mover. **O que estiver atrás dela cai.**',
    "Let's skewer!": 'Vamos ao espeto!',
    CHECK: 'XEQUE',
    NEXT: 'PRÓXIMA',
    'Rook skewers king and rook': 'Torre dá espeto no rei e na torre',
    "His **king** and his **rook** stand on the same file. Check the king. Then see **what's standing behind it**.":
      'O **rei** e a **torre** dele estão na mesma coluna. Dê xeque no rei. Depois veja **o que está atrás dele**.',
    KING: 'REI',
    ROOK: 'TORRE',
    BEHIND: 'ATRÁS',
    SKEWER: 'ESPETO',
    'TAKE IT': 'CAPTURE',
    WON: 'GANHA',
    '**Check.** The king has to leave the a-file. Now look: **his rook was hiding behind him**, and nothing defends it.':
      '**Xeque.** O rei tem que sair da coluna a. Agora veja: **a torre dele estava escondida atrás dele**, e nada a defende.',
    'The king stepped aside. **Take the rook behind him.**':
      'O rei saiu do caminho. **Capture a torre atrás dele.**',
    "Check first, rook second. **That's a skewer**: the big piece in front has to move, the piece behind it falls.":
      'Primeiro o xeque, depois a torre. **Isso é um espeto**: a peça grande da frente tem que se mover, e a peça atrás dela cai.',
    "Hold on. Line your rook up with **his king on the a-file**. Check him, and see what's behind.":
      'Calma. Alinhe sua torre com **o rei dele na coluna a**. Dê xeque e veja o que está atrás.',
    'Rook skewers king and queen': 'Torre dá espeto no rei e na dama',
    "Check again. Look **what's behind the king** this time.":
      'Xeque de novo. Veja **o que está atrás do rei** desta vez.',
    "Check. His king moved off the rank, and **his queen, his QUEEN**, was sitting right behind it. Now she's yours. **That's about as good as a skewer gets.**":
      'Xeque. O rei dele saiu da fileira, e **a dama dele, a DAMA**, estava logo atrás. Agora ela é sua. **Um espeto não fica muito melhor que isso.**',
    "Hold on. Same idea as Puzzle 1. Look carefully at **what's lined up behind his king** this time before you decide where to check from.":
      'Calma. Mesma ideia do problema 1. Antes de decidir de onde dar xeque, olhe com atenção **o que está alinhado atrás do rei dele** desta vez.',
    'The king moved. **Take the queen behind him.**':
      'O rei se moveu. **Capture a dama atrás dele.**',
    'Bishop skewers queen and rook': 'Bispo dá espeto na dama e na torre',
    "Skewers don't only happen in straight lines. Find this one **on the diagonal**.":
      'Espetos não acontecem só em linhas retas. Encontre este **na diagonal**.',
    'Same principle, **different geometry**. His queen was attacked on the diagonal and had to move. **His rook on a8** was right behind her. Rook for bishop: **you win the exchange**.':
      'Mesmo princípio, **outra geometria**. A dama dele foi atacada na diagonal e teve que se mover. **A torre dele em a8** estava logo atrás. Torre por bispo: **você ganha a qualidade**.',
    "Hold on. This one's **on a diagonal**, not a file or rank. A bishop skewer works exactly the same way, just along the bishop's own lines. Find the square that **lines up his queen and his rook**.":
      'Calma. Este é **numa diagonal**, não numa coluna ou fileira. O espeto de bispo funciona exatamente igual, só que pelas linhas do bispo. Encontre a casa que **alinha a dama e a torre dele**.',
    'The queen ran to defend. **Take the rook anyway.**':
      'A dama fugiu para defender. **Capture a torre mesmo assim.**',
    'Bishop skewer, once again': 'Espeto de bispo, mais uma vez',
    'It looks complicated. **The bishop can land an awesome skewer** on the queen and rook. Try to find it!':
      'Parece complicado. **O bispo pode dar um espeto incrível** na dama e na torre. Tente encontrar!',
    'Bravo! The bishop **attacked the queen** with **the rook right behind her**. The queen ran. **The rook is yours.**':
      'Bravo! O bispo **atacou a dama** com **a torre logo atrás dela**. A dama fugiu. **A torre é sua.**',
    "Wait. Look at the whole board and **the c1 bishop's diagonal**. Can it attack something valuable?":
      'Espere. Olhe o tabuleiro inteiro e **a diagonal do bispo de c1**. Ele consegue atacar algo valioso?',
    'The queen stepped away. **Take the rook behind her.**':
      'A dama saiu do caminho. **Capture a torre atrás dela.**',
    'Queen skewer': 'Espeto de dama',
    'The queen can also be **powerful in a skewer**!':
      'A dama também pode ser **poderosa num espeto**!',
    "That's it! The queen made **a long journey**: check on the back rank, the king steps aside, **the g8 rook falls**.":
      'É isso! A dama fez **uma longa viagem**: xeque na primeira fileira dele, o rei sai do caminho, **a torre de g8 cai**.',
    "Not quite. I know it's a long way. Try to spot **the queen's longest diagonal**.":
      'Ainda não. Eu sei que é longe. Tente encontrar **a diagonal mais longa da dama**.',
    'The king moved. **Take the rook behind him.**':
      'O rei se moveu. **Capture a torre atrás dele.**',
    'Harder one: find the skewer': 'Mais difícil: encontre o espeto',
    'Let me see you': 'Mostre o que sabe',
    '**Two harder ones.** Busy boards, same idea: hit the big piece, **take what stands behind it**.':
      '**Dois mais difíceis.** Tabuleiros cheios, mesma ideia: ataque a peça grande e **capture o que está atrás dela**.',
    "Let's go!": 'Vamos lá!',
    '**Find the skewer.** Then collect.':
      '**Encontre o espeto.** Depois, recolha o prêmio.',
    'The queen ran. **The bishop behind her fell.** Same line, two targets.':
      'A dama fugiu. **O bispo atrás dela caiu.** Mesma linha, dois alvos.',
    'Hold on. Look at the **diagonal through f6**. What sits behind the queen?':
      'Calma. Olhe a **diagonal que passa por f6**. O que está atrás da dama?',
    'The queen stepped away. **Take what was behind her.**':
      'A dama saiu do caminho. **Capture o que estava atrás dela.**',
    'Last one. **Check first.** Then see what was hiding.':
      'Último. **Primeiro o xeque.** Depois veja o que estava escondido.',
    "Check on the 4th rank, the king steps aside, **the knight is yours**. That's a skewer with check.":
      'Xeque na 4ª fileira, o rei sai do caminho, **o cavalo é seu**. Isso é um espeto com xeque.',
    'Hold on. Which rook check puts the king **in front of another piece**?':
      'Calma. Qual xeque de torre deixa o rei **na frente de outra peça**?',
    'The king moved. **Take the knight behind it.**':
      'O rei se moveu. **Capture o cavalo atrás dele.**',
    'You mastered the skewer today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o espeto. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 13
  'l2-d12-smothered-mate': {
    'Smothered Mate': 'Mate sufocado',
    'You smothered him.': 'Você o sufocou.',
    "Two mates you just had to spot, **five you had to build yourself**. Same knight, same idea: **box the king in with its own pieces**, then strike from the one square it can't touch.":
      'Dois mates que você só precisava enxergar, **cinco que você teve que construir**. O mesmo cavalo, a mesma ideia: **prenda o rei com as próprias peças dele** e ataque da única casa que ele não alcança.',
    'Smothered mate': 'Mate sufocado',
    "The king is **trapped by its own pieces**: no square to run to. A knight delivers the final blow from a square the king can't touch. Watch **how the pattern gets set up**, not just how it ends.":
      'O rei está **preso pelas próprias peças**: sem casa para fugir. Um cavalo dá o golpe final de uma casa que o rei não alcança. Repare **em como o padrão é montado**, não só em como termina.',
    'Find the Mate!': 'Encontre o mate!',
    'Smothered mate in one': 'Mate sufocado em um',
    'His king is **boxed in by his own pieces**. Find the knight move that mates.':
      'O rei dele está **cercado pelas próprias peças**. Encontre o lance de cavalo que dá mate.',
    'Rook and pawns box him in. **Knight closes it.** Mate.':
      'Torre e peões o cercam. **O cavalo fecha.** Mate.',
    "Not that one. **Only a knight check** works here: he can't block it and has nowhere to run.":
      'Esse não. **Só um xeque de cavalo** funciona aqui: ele não consegue bloquear e não tem para onde fugir.',
    'Rook, both pawns, **no escape square left**. Your knight just needs the right square.':
      'Torre, os dois peões, **nenhuma casa de fuga**. Seu cavalo só precisa da casa certa.',
    'Other corner. **Same trap.** Find the mate.':
      'Outro canto. **A mesma armadilha.** Encontre o mate.',
    '**No square in the corner.** Mate.': '**Nenhuma casa no canto.** Mate.',
    "Not that one. Look for **the knight check** from a square he can't take.":
      'Esse não. Procure **o xeque de cavalo** de uma casa que ele não pode capturar.',
    'Same trap, other corner. **His knight and pawns** already did the work.':
      'A mesma armadilha, outro canto. **O cavalo e os peões dele** já fizeram o trabalho.',
    "Philidor's Legacy": 'Legado de Philidor',
    "**Philidor's Legacy.** His king isn't smothered yet. **Make it happen**, then mate.":
      '**Legado de Philidor.** O rei dele ainda não está sufocado. **Faça isso acontecer** e depois dê mate.',
    '**His own rook just sealed the exit.**':
      '**A própria torre dele acabou de fechar a saída.**',
    "The queen walks into the rook's capture **on purpose**. Look for a check the king can't take because **your knight's watching that square**.":
      'A dama se entrega à torre **de propósito**. Procure um xeque que o rei não pode capturar porque **seu cavalo vigia essa casa**.',
    "Not yet. A quiet move gives him time. **Start with a check** he can't answer by taking with the king.":
      'Ainda não. Um lance tranquilo dá tempo a ele. **Comece com um xeque** que ele não consiga responder capturando com o rei.',
    'The rook you forced there is **now in the way**. Same knight move as before.':
      'A torre que você forçou a ir para lá **agora está no caminho**. O mesmo lance de cavalo de antes.',
    'Not that one. **His rook now blocks g8.** Finish it with the knight.':
      'Esse não. **A torre dele agora bloqueia g8.** Termine com o cavalo.',
    "The queen sac wasn't a blunder. **It was the setup.** Mate.":
      'O sacrifício da dama não foi um erro. **Foi a preparação.** Mate.',
    "Philidor's Legacy, mirrored": 'Legado de Philidor, espelhado',
    'Same combination, **other side of the board**. Build the smother, then mate.':
      'A mesma combinação, **do outro lado do tabuleiro**. Monte o sufocamento e dê mate.',
    'Same trick, same result: **his rook boxed him in.**':
      'O mesmo truque, o mesmo resultado: **a torre dele o cercou.**',
    'Same idea as last time, other side of the board. **Which check can the king not take?**':
      'A mesma ideia da última vez, do outro lado do tabuleiro. **Qual xeque o rei não pode capturar?**',
    "Not yet. **Start with a check** he can't answer by taking with the king.":
      'Ainda não. **Comece com um xeque** que ele não consiga responder capturando com o rei.',
    'The knight that **guarded the queen** now delivers the mate.':
      'O cavalo que **protegia a dama** agora dá o mate.',
    'Not that one. **His rook now blocks b8.** Finish it with the knight.':
      'Esse não. **A torre dele agora bloqueia b8.** Termine com o cavalo.',
    "Twice in a row. **That's the pattern, not a coincidence.** Mate.":
      'Duas vezes seguidas. **É o padrão, não coincidência.** Mate.',
    'Smothered mate in two': 'Mate sufocado em dois',
    'Part 2: Real games': 'Parte 2: partidas reais',
    'Now for **positions from real games**. Find the mate. **Play like a real chess player.**':
      'Agora, **posições de partidas reais**. Encontre o mate. **Jogue como um enxadrista de verdade.**',
    "Let's go": 'Vamos lá',
    "White to move. His king's **almost smothered already**. Find the sacrifice that finishes the job.":
      'Brancas jogam. O rei dele já está **quase sufocado**. Encontre o sacrifício que termina o serviço.',
    '**His queen took the bait** and now blocks h7. His own pieces fill every square around him.':
      '**A dama dele mordeu a isca** e agora bloqueia h7. As próprias peças dele ocupam todas as casas ao redor.',
    "Your knight on g5 **guards h7**. A check there can't be answered by the king.":
      'Seu cavalo em g5 **protege h7**. O rei não consegue responder a um xeque ali.',
    "Not yet. **Start with a check.** Look at h7: who's guarding it?":
      'Ainda não. **Comece com um xeque.** Olhe para h7: quem protege essa casa?',
    'Same target square as **the very first example**.':
      'A mesma casa-alvo do **primeiro exemplo**.',
    'Not that one. **Every square around his king is full.** One knight check finishes it.':
      'Esse não. **Todas as casas ao redor do rei dele estão ocupadas.** Um xeque de cavalo termina.',
    'Queen sac, queen recapture, **smothered**. Mate.':
      'Sacrifício de dama, a dama recaptura, **sufocado**. Mate.',
    'Smothered mate in two, as Black': 'Mate sufocado em dois, de pretas',
    "This time **you're Black**. White's king is tucked in the corner behind his own pawns. Find the mate.":
      'Desta vez **você está de pretas**. O rei branco está encolhido no canto, atrás dos próprios peões. Encontre o mate.',
    '**His rook had to take.** Now it blocks g1.':
      '**A torre dele teve que capturar.** Agora ela bloqueia g1.',
    'Your knight on h3 covers a key square next to his king. **Check him there with the queen.**':
      'Seu cavalo em h3 controla uma casa importante ao lado do rei dele. **Dê xeque ali com a dama.**',
    "Not yet. **Start with a check** his king can't answer by taking.":
      'Ainda não. **Comece com um xeque** que o rei dele não consiga responder capturando.',
    'Rook, pawns, no exits left. **One knight check.**':
      'Torre, peões, nenhuma saída. **Um xeque de cavalo.**',
    'Not that one. **Every square around his king is full.** Check with the knight.':
      'Esse não. **Todas as casas ao redor do rei dele estão ocupadas.** Dê xeque com o cavalo.',
    "Philidor's Legacy, **from Black's side**. Mate.":
      'Legado de Philidor, **do lado das pretas**. Mate.',
    'Smothered mate with a rook sac': 'Mate sufocado com sacrifício de torre',
    'Black to move. No queen this time. **A rook does the sacrificing.**':
      'Pretas jogam. Sem dama desta vez. **Quem se sacrifica é a torre.**',
    "**His knight had to take.** Now it's plugging h2, his king's last exit.":
      '**O cavalo dele teve que capturar.** Agora ele tampa h2, a última saída do rei.',
    "Your bishop on b8 **covers h2** from across the board. Check there, and the king can't take.":
      'Seu bispo em b8 **controla h2** do outro lado do tabuleiro. Dê xeque ali, e o rei não pode capturar.',
    'Not yet. Look at h2. **Your bishop on b8 is watching it.**':
      'Ainda não. Olhe para h2. **Seu bispo em b8 está vigiando essa casa.**',
    'Rook on g1, pawn on g2, knight on h2. **Find the knight check.**':
      'Torre em g1, peão em g2, cavalo em h2. **Encontre o xeque de cavalo.**',
    'Not that one. **Find the knight check** he can\'t capture.':
      'Esse não. **Encontre o xeque de cavalo** que ele não pode capturar.',
    "That's check, and his bishop on e3 takes it. **Find the knight check he can't capture.**":
      'É xeque, mas o bispo dele em e3 captura. **Encontre o xeque de cavalo que ele não pode capturar.**',
    '**A rook sac and a long bishop** set it up. Knight finishes. Mate.':
      '**Um sacrifício de torre e um bispo de longe** prepararam tudo. O cavalo termina. Mate.',
    'You mastered the smothered mate today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o mate sufocado. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 14 - partija protiv Alexa
  'l2-pawny-5-game': {
    'Game vs Alex': 'Partida contra Alex',
    'Game over vs. Alex ({rating})': 'Fim de partida contra Alex ({rating})',
    'Rated 950–1150': 'Rating 950–1150',
    'Meet Alex': 'Conheça Alex',
    "**Alex plays solid and waits for your mistakes.** No cheap tricks. Today's rating: **{rating}**. Full game, no hints. Use everything you've learned since.":
      '**Alex joga sólido e espera seus erros.** Nada de truques baratos. Rating de hoje: **{rating}**. Partida completa, sem dicas. Use tudo o que você aprendeu até aqui.',
    Ready: 'Vamos jogar',
    Positional: 'Posicional',
    "Make your first move **whenever you're ready**.":
      'Faça seu primeiro lance **quando quiser**.',
    "Another real game down. **No puzzles, no hints, just you.** That's the part that counts.":
      'Mais uma partida real jogada. **Sem quebra-cabeças, sem dicas, só você.** É isso que conta.',
    "No rush. I'll wait for your mistake.": 'Sem pressa. Vou esperar o seu erro.',
    "Solid position. Let's see who blinks first.":
      'Posição sólida. Vamos ver quem pisca primeiro.',
    'Every pawn counts in my games.': 'Nas minhas partidas, cada peão conta.',
    "I'd rather be slow than sorry.": 'Prefiro ir devagar a me arrepender.',
    'You attacked. I defended. Your turn again.':
      'Você atacou. Eu defendi. Sua vez de novo.',
    'Endgames are where I win. Just saying.':
      'É nos finais que eu venço. Só avisando.',
    "That move made sense. I'm almost annoyed.":
      'Esse lance fez sentido. Isso quase me irrita.',
    'I counted the material twice. Still close.':
      'Contei o material duas vezes. Continua equilibrado.',
    'Patience wins more games than brilliance.':
      'Paciência ganha mais partidas do que genialidade.',
    'Good game. Keep it clean.': 'Boa partida. Continue jogando limpo.',
    'You mastered the alex today. Come back tomorrow for the next lesson!':
      'Hoje você enfrentou Alex. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 15
  'l2-d13-decoy': {
    'Decoy: The Outside Passed Pawn': 'Isca: o peão passado afastado',
    "You don't need a bigger army.": 'Você não precisa de um exército maior.',
    'Five positions, same idea every time: **a pawn far from home is a job for the enemy king**, not yours. Send it, and **go get what it leaves behind**.':
      'Cinco posições, a mesma ideia todas as vezes: **um peão distante é problema do rei inimigo**, não seu. Empurre-o e **vá buscar o que ele deixa para trás**.',
    'Decoy!': 'Isca!',
    "A pawn far from the action, with nothing left to stop it, is **worth more than it looks**. It doesn't win by promoting. **It wins by pulling the enemy king away** from everything else. Watch what happens while he's gone.":
      'Um peão longe da ação, sem nada que o detenha, **vale mais do que parece**. Ele não vence sendo promovido. **Ele vence afastando o rei inimigo** de todo o resto. Veja o que acontece enquanto o rei está longe.',
    Start: 'Começar',
    'You mastered the decoy today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a isca. Volte amanhã para a próxima lição!',
    DECOY: 'ISCA',
    PRIZE: 'PRÊMIO',
    Win: 'Vitória',
    Draw: 'Empate',
    'White wins': 'Brancas vencem',
    'Win or draw?': 'Vitória ou empate?',
    'Who wins?': 'Quem vence?',
    'White to play': 'Brancas jogam',
    'Your move': 'Seu lance',

    // Primer 1
    'Black to move. What do you think? **Win or draw?**':
      'Pretas jogam. O que você acha? **Vitória ou empate?**',
    'Look at **the a-pawn**. Nobody can stop it except the black king.':
      'Olhe para **o peão da coluna a**. Ninguém consegue pará-lo, exceto o rei preto.',
    "True. The black king can catch it. Here we're learning what **a decoy** really means: even after he catches it, **we still have a prize on the other side** that secures the win!":
      'Isso mesmo. O rei preto consegue alcançá-lo. Aqui aprendemos o que **uma isca** realmente significa: mesmo depois que ele o captura, **ainda temos um prêmio do outro lado** que garante a vitória!',
    "Even if he catches the pawn, it's not a draw. **That's the magic of a decoy!** It acts as bait, sacrificed for a much bigger win!":
      'Mesmo que ele capture o peão, não é empate. **Essa é a mágica da isca!** Ela serve de chamariz e é sacrificada por um ganho muito maior!',
    '1...Kd6. **The king has to chase the pawn**, or it will promote to a queen. Your move.':
      '1...Kd6. **O rei precisa perseguir o peão**, senão ele vira dama. Seu lance.',
    '**Decoy!** It lures the king in and acts like a magnet, giving your king **a clear and easy path**.':
      '**Isca!** Ela atrai o rei como um ímã e abre para o seu rei **um caminho livre e fácil**.',
    'His king is busy on the queenside. **Yours heads the other way.**':
      'O rei dele está ocupado na ala da dama. **O seu vai para o outro lado.**',
    'Every step he takes toward the a-pawn is **a step away from g5**.':
      'Cada passo que ele dá em direção ao peão da coluna a é **um passo para longe de g5**.',
    'Go get the prize.': 'Vá buscar o prêmio.',
    "The decoy pawn **sacrificed itself** for the greater good! Now the pawn on the kingside falls, and with the king's support, **it's smooth sailing toward promotion**.":
      'O peão isca **se sacrificou** por um bem maior! Agora o peão da ala do rei cai e, com o apoio do rei, **o caminho até a promoção fica tranquilo**.',
    "Let's play it out **all the way to the queen**.":
      'Vamos jogar até o fim, **até virar dama**.',
    '**Queen.** The decoy pawn did its job.':
      '**Dama.** O peão isca cumpriu o seu papel.',

    // Primer 2
    'Do you see **a decoy pawn** anywhere now? It looks like everything on the kingside is completely locked up. What do you think about this position?':
      'Você vê **um peão isca** em algum lugar agora? Parece que tudo na ala do rei está completamente travado. O que você acha desta posição?',
    'Look for a pawn **far from everything else**. Is there one?':
      'Procure um peão **longe de todo o resto**. Existe algum?',
    "That's right! You can try various tricks. Even if you lose the pawn, **you'll hold the draw using the opposition**.":
      'Isso mesmo! Você pode tentar vários truques. Mesmo perdendo o peão, **você segura o empate usando a oposição**.',
    "No, nobody can break through here, and **we don't have a decoy pawn** to drag the king to the other side so we can capture this pawn.":
      'Não, ninguém consegue romper aqui, e **não temos um peão isca** para arrastar o rei para o outro lado e capturar este peão.',

    // Primer 3
    'Who do you think wins? **White, or is it a draw?**':
      'Quem você acha que vence? **As brancas, ou é empate?**',
    'Which pawn is **far from everything else**?':
      'Qual peão está **longe de todo o resto**?',
    "Yes, **there's a decoy**, and White will win the game! Just like we saw earlier.":
      'Sim, **há uma isca**, e as brancas vão vencer! Igual ao que vimos antes.',
    "Nope, this is a winning position! It's won by **luring the Black king toward the decoy pawn**, allowing us to pick up the prize on the other side.":
      'Não, esta posição é de vitória! Ela se vence **atraindo o rei preto para o peão isca**, o que nos permite pegar o prêmio do outro lado.',
    "Let's prove it.": 'Vamos provar.',
    "**Opposition** and control of key central squares! Black's king must keep an eye on the h-pawn, otherwise it will promote to a queen.":
      '**Oposição** e controle das casas centrais importantes! O rei preto precisa vigiar o peão da coluna h, senão ele vira dama.',
    'Head for the prize.': 'Siga para o prêmio.',
    'White gets closer to the prize while **Black stays stretched thin**.':
      'As brancas se aproximam do prêmio enquanto **as pretas ficam sobrecarregadas**.',
    'Take it.': 'Capture.',
    "...and from here, **it's a smooth path to promoting a queen**!":
      '...e daqui **é um caminho tranquilo até promover a dama**!',
    '**Queen.** He ate the bait. You got the queen.':
      '**Dama.** Ele mordeu a isca. Você ganhou a dama.',

    // Primer 4
    'What kind of position is this?': 'Que tipo de posição é esta?',
    '**The a-pawn** has no black pawn anywhere near it.':
      '**O peão da coluna a** não tem nenhum peão preto por perto.',
    "That's right! You've already mastered the decoy: **you spot the bait and know you're winning**. Bravo!":
      'Isso mesmo! Você já domina a isca: **você identifica o chamariz e sabe que está ganhando**. Bravo!',
    "You have a decoy. **Use it to win the game**, just like in the previous examples. It's the exact same principle!":
      'Você tem uma isca. **Use-a para vencer a partida**, como nos exemplos anteriores. É exatamente o mesmo princípio!',
    "Let's prove it. King first.": 'Vamos provar. Primeiro o rei.',
    "Don't forget: it's crucial to **put your king on the best possible square first**! You can always push the decoy pawn later.":
      'Não esqueça: é fundamental **colocar primeiro o seu rei na melhor casa possível**! Você sempre pode avançar o peão isca depois.',
    'Keep walking.': 'Continue andando.',
    'Your king **stays one step ahead** of his.':
      'Seu rei **fica um passo à frente** do dele.',
    'One more king move.': 'Mais um lance de rei.',
    "Now that the king is on the ideal square, **it's time to think about the decoy!**":
      'Agora que o rei está na casa ideal, **é hora de pensar na isca!**',
    'Now the pawn.': 'Agora o peão.',
    'The decoy **starts its march**.': 'A isca **começa a sua marcha**.',
    'Keep pushing.': 'Continue avançando.',
    '**And here it is: the decoy in action!**':
      '**E aqui está: a isca em ação!**',
    'His king went after the pawn. **Your king goes after everything else.**':
      'O rei dele foi atrás do peão. **O seu rei vai atrás de todo o resto.**',
    'Thanks to the decoy pawn, **we gained crucial space**. Now we capture the key pawns, promote to a queen, and secure the victory!':
      'Graças ao peão isca, **ganhamos um espaço crucial**. Agora capturamos os peões importantes, promovemos a dama e garantimos a vitória!',
    '**Queen.** One pawn sacrificed, one queen made.':
      '**Dama.** Um peão sacrificado, uma dama conquistada.',

    // Primer 5
    "One final example. You've got the hang of this. White to play: **draw, or White wins?**":
      'Um último exemplo. Você já pegou o jeito. Brancas jogam: **empate ou as brancas vencem?**',
    'Four pawns against three. **Which pawn has no opponent on its side of the board?**':
      'Quatro peões contra três. **Qual peão não tem adversário do seu lado do tabuleiro?**',
    "That's right! White wins, and **it's all thanks to the decoy pawn**. The Black king is forced to chase it, leaving **all the kingside pawns wide open** for taking!":
      'Isso mesmo! As brancas vencem, e **tudo graças ao peão isca**. O rei preto é obrigado a persegui-lo, deixando **todos os peões da ala do rei totalmente expostos**!',
    'Remember, the decoy is the one that gets sacrificed to decide the game, leaving **your king completely free** to sweep up all the pawns on the kingside!':
      'Lembre-se, a isca é quem se sacrifica para decidir a partida, deixando **o seu rei totalmente livre** para varrer todos os peões da ala do rei!',
  },

  // Lessons 2 Day 16
  'l2-d14-hangs': {
    'Hangs or Safe?': 'Pendurada ou segura?',
    'The habit is the win.': 'O hábito é a vitória.',
    'Five moves, one question every time: **what does this actually leave behind?** Ask it before you play, not after.':
      'Cinco lances, uma pergunta toda vez: **o que este lance deixa para trás?** Pergunte antes de jogar, não depois.',
    'Hangs / Safe': 'Pendurada / Segura',
    "Does this move hang anything? Let's play Hangs / Safe!":
      'Este lance deixa algo pendurado? Vamos jogar Pendurada / Segura!',
    'Before you play a move, ask one question: **what am I attacking, and what am I leaving behind?** Five positions, five candidate moves. Some are fine, some aren\'t. **Find out which is which** before your opponent does.':
      'Antes de jogar um lance, faça uma pergunta: **o que estou atacando e o que estou deixando para trás?** Cinco posições, cinco lances candidatos. Alguns são bons, outros não. **Descubra qual é qual** antes do seu adversário.',
    Start: 'Começar',
    'Candidate move: Nd5': 'Lance candidato: Nd5',
    '**Nd5.** Before you play it: **does it hang anything?**':
      '**Nd5.** Antes de jogar: **ele deixa algo pendurado?**',
    Hangs: 'Pendura',
    Safe: 'Seguro',
    'What was the knight on c3 **doing before it moved**?':
      'O que o cavalo em c3 **fazia antes de se mover**?',
    'Right. **Hangs.** The knight on c3 was **the only thing defending e4**. Now Black just takes it: Nxe4.':
      'Isso. **Pendura.** O cavalo em c3 era **o único defensor de e4**. Agora as pretas simplesmente capturam: Nxe4.',
    "It's not safe. That knight was **the only defender of the pawn on e4**. Try to spot it on the board and **mark the undefended piece**. Everything gets much clearer once you see it.":
      'Não é seguro. Esse cavalo era **o único defensor do peão em e4**. Tente encontrá-lo no tabuleiro e **marque a peça sem defesa**. Tudo fica muito mais claro quando você vê.',
    'Find what hangs': 'Encontre o que fica pendurado',
    "**Mark the piece** that's left hanging. **Right-click** it on desktop or tap it on mobile.":
      '**Marque a peça** que fica pendurada. **Clique com o botão direito** nela no computador ou toque nela no celular.',
    'Which of your pieces did the knight **stop protecting**?':
      'Qual das suas peças o cavalo **deixou de proteger**?',
    "That's it. **One pawn, gone for nothing.**":
      'É isso. **Um peão perdido à toa.**',
    "When we move the knight, **the pawn is left undefended**. That's the whole philosophy!":
      'Quando movemos o cavalo, **o peão fica sem defesa**. Essa é toda a filosofia!',
    'Candidate move: Ne4': 'Lance candidato: Ne4',
    '**Ne4.** Before you play it: **does it hang anything?**':
      '**Ne4.** Antes de jogar: **ele deixa algo pendurado?**',
    'The knight on d2 was covering **one square that matters a lot** right now. Which one?':
      'O cavalo em d2 controlava **uma casa que importa muito** agora. Qual?',
    "Right. **Hangs.** That knight was **the only defender of your bishop on c4**. Bxc4 next and it's just gone.":
      'Isso. **Pendura.** Esse cavalo era **o único defensor do seu bispo em c4**. Bxc4 em seguida, e ele simplesmente some.',
    'Nope! Try to locate the hanging piece and mark it. P.S. **The knight is the only defender of your bishop!**':
      'Não! Tente localizar a peça pendurada e marque-a. P.S. **O cavalo é o único defensor do seu bispo!**',
    'Which piece **lost its only defender**?':
      'Qual peça **perdeu o único defensor**?',
    "**A whole bishop**, for a knight hop that didn't even threaten anything.":
      '**Um bispo inteiro**, por um pulo de cavalo que nem ameaçava nada.',
    "Moving the knight leaves **the bishop totally undefended**. That's the whole story!":
      'Mover o cavalo deixa **o bispo totalmente sem defesa**. Essa é toda a história!',
    'Candidate move: Bc4': 'Lance candidato: Bc4',
    '**Bc4.** Before you play it: **does it hang anything?**':
      '**Bc4.** Antes de jogar: **ele deixa algo pendurado?**',
    '**Count.** How many black pieces attack c4? How many white pieces defend it?':
      '**Conte.** Quantas peças pretas atacam c4? Quantas peças brancas defendem?',
    "Right. **Safe.** One attacker (the knight), one defender (your b3 pawn). If he takes, you recapture and **it's an even trade**. That's not a blunder, that's just chess.":
      'Isso. **Seguro.** Um atacante (o cavalo), um defensor (seu peão de b3). Se ele capturar, você recaptura e **é uma troca equilibrada**. Isso não é um erro grave, é só xadrez.',
    "No, the piece isn't hanging. **Look at what's defending it!** It's right next to it, so it's practically a trade.":
      'Não, a peça não está pendurada. **Veja o que a defende!** Está logo ao lado, então é praticamente uma troca.',
    'Your move!': 'Seu lance!',
    'He takes on c4. **Take back.**': 'Ele captura em c4. **Recapture.**',
    '**Bravo!** Even trade, nothing hangs.':
      '**Bravo!** Troca equilibrada, nada fica pendurado.',
    'Not that one. **Recapture on c4.** That keeps the trade even.':
      'Esse não. **Recapture em c4.** Assim a troca fica equilibrada.',
    'Candidate move: Qh3': 'Lance candidato: Qh3',
    '**Qh3.** Before you play it: **does it hang anything?**':
      '**Qh3.** Antes de jogar: **ele deixa algo pendurado?**',
    "Your queen was **the only thing covering the back rank**. What's sitting on the d-file, aimed right at your king?":
      'Sua dama era **a única peça cobrindo a primeira fileira**. O que está na coluna d, mirando direto o seu rei?',
    "Right. **Hangs**, and it's the worst kind: **Rd1 is mate.** Your own pawns on f2, g2 and h2 box your king in, and nothing's left to block or capture on the back rank.":
      'Isso. **Pendura**, e do pior jeito: **Rd1 é mate.** Seus próprios peões em f2, g2 e h2 prendem o seu rei, e não sobra nada para bloquear ou capturar na primeira fileira.',
    "Oh, not safe at all. In fact, **you're done in one move!** That's a back-rank mate.":
      'Ah, nada seguro. Na verdade, **acaba em um lance!** Isso é um mate do corredor.',
    "**Mark what's in danger**: your king, or the mate square. **Right-click** on desktop, tap on mobile. Or just **play Black's move**.":
      '**Marque o que está em perigo**: seu rei ou a casa do mate. **Clique com o botão direito** no computador, toque no celular. Ou simplesmente **jogue o lance das pretas**.',
    "It's not a pawn or a piece this time. **What's the most valuable thing on the board?**":
      'Desta vez não é um peão nem uma peça. **Qual é a coisa mais valiosa do tabuleiro?**',
    "That's the one habit that matters more than any other: **check the back rank before every quiet move.**":
      'Esse é o hábito que importa mais do que qualquer outro: **confira a primeira fileira antes de cada lance tranquilo.**',
    "Nope. **Your king** is the one in danger. Rd1 and it's mate.":
      'Não. Quem está em perigo é **o seu rei**. Rd1 e é mate.',
    'Candidate move: Rbe8': 'Lance candidato: Rbe8',
    '**Rbe8.** Before you play it: **does it hang anything?**':
      '**Rbe8.** Antes de jogar: **ele deixa algo pendurado?**',
    "**Never leave your pieces undefended**, just like that key pawn that's about to be left alone.":
      '**Nunca deixe suas peças sem defesa**, como aquele peão importante que está prestes a ficar sozinho.',
    'Right. If Black moves the rook, **that important b7 pawn is lost**. Always stay alert to threats!':
      'Isso. Se as pretas moverem a torre, **aquele peão importante de b7 se perde**. Fique sempre de olho nas ameaças!',
    "Not safe. The rook on b8 was **the only defender of b7**, and White's queen is already looking at it.":
      'Não é seguro. A torre em b8 era **o único defensor de b7**, e a dama branca já está de olho nele.',
    "Follow **White's queen** along the diagonal.":
      'Siga a **dama branca** pela diagonal.',
    '**Free pawns** are the ones worth checking twice. You got this!':
      '**Peões de graça** são os que valem uma segunda conferida. Você consegue!',
    "Take a look at what **White's queen** is attacking diagonally, and it'll be much easier to see. Try again.":
      'Veja o que a **dama branca** está atacando na diagonal, e vai ficar muito mais fácil de enxergar. Tente de novo.',
    'You mastered the hang check today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a checagem de peças penduradas. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 17
  'l2-d15-opening-traps': {
    'Opening Trap Checkmates': 'Mates em armadilhas de abertura',
    'Now you know the trap.': 'Agora você conhece a armadilha.',
    "Three games, three quick mates, and every one came from **a move that looked completely normal**. That's the lesson: **normal isn't always safe.**":
      'Três partidas, três mates rápidos, e todos vieram de **um lance que parecia completamente normal**. Essa é a lição: **normal nem sempre é seguro.**',
    "Three famous games, three quick checkmates. Each one grew out of **a trap in the opening**. Watch how it happens, move by move. Then, right before the finish, **it's your move**.":
      'Três partidas famosas, três xeque-mates rápidos. Cada um nasceu de **uma armadilha na abertura**. Veja como acontece, lance a lance. Então, logo antes do final, **é a sua vez**.',
    'Watch & Solve': 'Assista e resolva',
    '**Game 1 of 3: the Caro-Kann trap.** Center pawn. It opens lines for the bishop and queen. A standard, strong start.':
      '**Partida 1 de 3: a armadilha da Caro-Kann.** Peão no centro. Abre linhas para o bispo e a dama. Um começo padrão e forte.',
    'Next move': 'Próximo lance',
    '**The Caro-Kann.** Solid. It prepares ...d5 without boxing in the light-squared bishop.':
      '**A Caro-Kann.** Sólida. Prepara ...d5 sem prender o bispo das casas claras.',
    'White claims **the full center**.': 'As brancas tomam **o centro inteiro**.',
    'Black challenges it right away. **Main line.**':
      'As pretas desafiam na hora. **Linha principal.**',
    'Defends e4 and develops a piece. Natural.':
      'Defende e4 e desenvolve uma peça. Natural.',
    'A trade in the center. **Completely normal** Caro-Kann.':
      'Uma troca no centro. Caro-Kann **completamente normal**.',
    'Recaptures. The knight lands **in the middle of the board**.':
      'Recaptura. O cavalo cai **no meio do tabuleiro**.',
    'Looks like ordinary development. It quietly takes **d7, a square the king will need later**.':
      'Parece um desenvolvimento comum. Sem alarde, ocupa **d7, uma casa de que o rei vai precisar depois**.',
    "Quiet-looking. This is the real threat: once the knight leaves e4, **the queen stares straight down the e-file** at Black's king. Black won't see it coming.":
      'Parece tranquilo. Esta é a ameaça real: quando o cavalo sair de e4, **a dama mira direto pela coluna e** o rei preto. As pretas não vão ver chegando.',
    '**The blunder.** Developing the other knight looks completely natural. It does nothing about the threat: **d7 is still blocked**, so the king has no square to run to.':
      '**O erro grave.** Desenvolver o outro cavalo parece completamente natural. Mas não faz nada contra a ameaça: **d7 continua bloqueada**, então o rei não tem para onde fugir.',
    'Your move': 'Seu lance',
    'Caro-Kann Smothered Mate Trap': 'Armadilha de mate sufocado na Caro-Kann',
    '**Can you find the mate?**': '**Você consegue encontrar o mate?**',
    "**Smothered.** The king can't move, the e7 pawn can't take because **your queen pins it**, nothing can block. That's the whole trap: two normal-looking knight moves and Black boxed in his own king.":
      '**Sufocado.** O rei não pode se mover, o peão de e7 não pode capturar porque **sua dama o crava**, e nada pode bloquear. Essa é a armadilha toda: dois lances de cavalo de aparência normal, e as pretas prenderam o próprio rei.',
    'There it is. **Nd6#.** Smothered mate.': 'Aí está. **Nd6#.** Mate sufocado.',
    "Not mate yet. Look for **the move that doesn't let his king move at all**.":
      'Ainda não é mate. Procure **o lance que não deixa o rei dele se mover de jeito nenhum**.',
    'Still looking? **Same knight, different square.**':
      'Ainda procurando? **O mesmo cavalo, outra casa.**',
    "**Game 2 of 3: Légal's Mate.** Center pawn.":
      '**Partida 2 de 3: o Mate de Légal.** Peão no centro.',
    'Mirrors it. **An open game.**': 'Responde igual. **Um jogo aberto.**',
    'Attacks e5 and develops.': 'Ataca e5 e desenvolve.',
    'Defends e5 passively. Playable, and already **a small concession**.':
      'Defende e5 de forma passiva. Jogável, e já **uma pequena concessão**.',
    "Eyes **f7, the weakest square** in Black's camp from the very first moves.":
      'Mira **f7, a casa mais fraca** do campo das pretas desde os primeiros lances.',
    "Pins the knight to the queen. Looks strong. **It's about to backfire.**":
      'Crava o cavalo na dama. Parece forte. **Está prestes a sair pela culatra.**',
    "Develops and ignores the pin. **The king isn't behind that knight**, only the queen. So the knight is still free to move.":
      'Desenvolve e ignora a cravada. **O rei não está atrás desse cavalo**, só a dama. Então o cavalo continua livre para se mover.',
    "A slow move that does nothing about what's coming. **This is the losing move.**":
      'Um lance lento que não faz nada contra o que vem. **Este é o lance que perde.**',
    'The point. **White gives up the queen** for a pawn, because that "pinned" knight was never really pinned.':
      'A ideia. **As brancas entregam a dama** por um peão, porque aquele cavalo "cravado" nunca esteve cravado de verdade.',
    'Black grabs the queen and **walks straight into it**.':
      'As pretas pegam a dama e **caem direto na armadilha**.',
    'Check. It **drags the king into the open**.':
      'Xeque. **Arrasta o rei para campo aberto**.',
    'Forced. **The only legal move.**': 'Forçado. **O único lance legal.**',
    "Légal's Mate": 'Mate de Légal',
    "Two knights and a bishop finish it with the king stuck in the middle of the board. **The queen sac wasn't a blunder. It was the whole plan.**":
      'Dois cavalos e um bispo terminam com o rei preso no meio do tabuleiro. **O sacrifício da dama não foi um erro. Era o plano inteiro.**',
    '**Nd5#.** Checkmate. Everything since move 5 led here.':
      '**Nd5#.** Xeque-mate. Tudo desde o lance 5 levou a isto.',
    'You need **the move that leaves him with nowhere to go at all**.':
      'Você precisa do **lance que o deixa sem nenhum lugar para ir**.',
    'That knight has **exactly one square** that ends this.':
      'Esse cavalo tem **exatamente uma casa** que termina isso.',
    "**Game 3 of 3: Scholar's Mate.** Center pawn.":
      '**Partida 3 de 3: o Mate do Pastor.** Peão no centro.',
    'Symmetric reply.': 'Resposta simétrica.',
    "An early queen move. Not textbook development. It's **a direct threat on f7 and e5**, and Black has to notice.":
      'Um lance de dama cedo. Não é o desenvolvimento dos livros. É **uma ameaça direta em f7 e e5**, e as pretas precisam perceber.',
    'A natural developing move. It defends e5 and **ignores what the queen is actually doing**.':
      'Um lance natural de desenvolvimento. Defende e5 e **ignora o que a dama está realmente fazendo**.',
    '**Second attacker on f7.** Two pieces now aim at a square only the king defends.':
      '**Segundo atacante em f7.** Agora duas peças miram uma casa que só o rei defende.',
    "Develops and even attacks the queen. Looks active. **It doesn't defend f7, and it's already too late.**":
      'Desenvolve e ainda ataca a dama. Parece ativo. **Não defende f7, e já é tarde demais.**',
    "Scholar's Mate": 'Mate do Pastor',
    'f7 was only ever defended once, by the king. **Two attackers beat one defender**, and the king has nowhere to run. The most famous quick mate in chess, and now you know exactly why it works.':
      'f7 só tinha um defensor: o rei. **Dois atacantes vencem um defensor**, e o rei não tem para onde fugir. O mate rápido mais famoso do xadrez, e agora você sabe exatamente por que funciona.',
    '**Qxf7#.** Checkmate.': '**Qxf7#.** Xeque-mate.',
    'Nope. **Find the piece that actually ends it.**':
      'Não. **Encontre a peça que realmente termina a partida.**',
    "She's been sitting there the whole game, **waiting for this**.":
      'Ela ficou ali a partida inteira, **esperando por isso**.',
    'Come back tomorrow for the next one. One lesson at a time.':
      'Volte amanhã para a próxima. Uma lição de cada vez.',
    'You mastered the opening traps today. Come back tomorrow for the next lesson!':
      'Hoje você dominou as armadilhas de abertura. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 18
  'l2-d16-discovered-attack': {
    'Discovered Attack': 'Ataque descoberto',
    'The real threat was never the piece that moved.':
      'A ameaça real nunca foi a peça que se moveu.',
    'Every time, the trick was the same: **something was hiding behind a piece of your own**. Move it, and the ambush was already loaded.':
      'Toda vez, o truque foi o mesmo: **havia algo escondido atrás de uma peça sua**. Mova-a, e a emboscada já estava armada.',
    'Discovered attack': 'Ataque descoberto',
    "Move one piece, and **a completely different piece suddenly opens fire**. That's the trick: the danger was never the piece that moved. **It's the one hiding behind it.**":
      'Mova uma peça, e **uma peça completamente diferente de repente abre fogo**. Esse é o truque: o perigo nunca foi a peça que se moveu. **É a que estava escondida atrás dela.**',
    'Start Discovering': 'Começar a descobrir',
    'How it works': 'Como funciona',
    'Your **bishop blocks your own rook** on the d-file. Behind it: **his queen**. Move the bishop **with a threat of its own**.':
      'Seu **bispo bloqueia sua própria torre** na coluna d. Atrás dele: **a dama dele**. Mova o bispo **com uma ameaça própria**.',
    ROOK: 'TORRE',
    BLOCKER: 'BLOQUEIO',
    QUEEN: 'DAMA',
    CHECK: 'XEQUE',
    ATTACKED: 'ATACADA',
    'TAKE IT': 'CAPTURE',
    WON: 'GANHA',
    '**Two attacks in one move.** The bishop gives check, and the rook behind it **now sees the queen**. Black has to answer the check first.':
      '**Dois ataques num só lance.** O bispo dá xeque, e a torre atrás dele **agora enxerga a dama**. As pretas precisam responder ao xeque primeiro.',
    'He took the bishop. **Now the rook takes the queen.**':
      'Ele capturou o bispo. **Agora a torre captura a dama.**',
    "Bishop for a queen. That's a **discovered attack**: the piece that moves makes one threat, **the piece behind it makes the other**.":
      'Bispo por dama. Isso é um **ataque descoberto**: a peça que se move faz uma ameaça, **a peça atrás dela faz a outra**.',
    'Hold on. Move the **bishop off the d-file**, and do it **with check**. Then look at your rook.':
      'Calma. Tire o **bispo da coluna d**, e faça isso **com xeque**. Depois olhe para sua torre.',
    'The mechanism': 'O mecanismo',
    'Something of yours is **hiding behind your own piece**. Find the move that lets it out.':
      'Algo seu está **escondido atrás de uma peça sua**. Encontre o lance que o libera.',
    "Your knight is standing **right in your own bishop's way**. What happens the moment it steps aside?":
      'Seu cavalo está **bem no caminho do seu próprio bispo**. O que acontece no momento em que ele sai?',
    'Not that one. **What is your knight blocking?**':
      'Esse não. **O que o seu cavalo está bloqueando?**',
    "**Knight takes on c6.** That clears the bishop's line.":
      '**Cavalo captura em c6.** Isso libera a linha do bispo.',
    "He had to run. **Now look at your knight on c6.** What's it hitting that nothing defends?":
      'Ele teve que fugir. **Agora olhe seu cavalo em c6.** O que ele ataca que nada defende?',
    'Your knight on c6 is **hitting something nothing defends**.':
      'Seu cavalo em c6 está **atacando algo que nada defende**.',
    'Not that. **What is your knight on c6 attacking?**':
      'Isso não. **O que o seu cavalo em c6 está atacando?**',
    '**Knight takes on a7.**': '**Cavalo captura em a7.**',
    "Right. The knight didn't attack anything itself. **It just got out of the bishop's way**, and the bishop was already aimed at something undefended. Free pawn, and now look what your bishop's staring at.":
      'Isso. O cavalo não atacou nada sozinho. **Ele só saiu do caminho do bispo**, e o bispo já estava mirando algo sem defesa. Peão de graça, e agora veja o que o seu bispo está mirando.',
    "**A whole rook, for free.** The knight opened the bishop's line, then cashed in on its own.":
      '**Uma torre inteira, de graça.** O cavalo abriu a linha do bispo e depois faturou sozinho.',
    'Check first, then the queen': 'Primeiro o xeque, depois a dama',
    '**Win the queen.** One move does two jobs here.':
      '**Ganhe a dama.** Aqui um lance faz duas coisas.',
    'Your own knight is standing **between your queen and his**. What happens if you move it, with check?':
      'Seu próprio cavalo está **entre a sua dama e a dele**. O que acontece se você movê-lo com xeque?',
    "That's not check, so he doesn't have to deal with anything first. **Find the check that also opens the e-file.**":
      'Isso não é xeque, então ele não precisa resolver nada antes. **Encontre o xeque que também abre a coluna e.**',
    "**Knight check.** The one that gets out of your queen's way.":
      '**Xeque de cavalo.** O que sai do caminho da sua dama.',
    'Your queen is **staring straight down the e-file**.':
      'Sua dama está **mirando direto pela coluna e**.',
    'Not that. **Look down the e-file.**': 'Isso não. **Olhe pela coluna e.**',
    '**Take his queen.**': '**Capture a dama dele.**',
    'Right. **Nf6+ is check**, and it clears your own knight out of the way at the same time. Whatever he plays now has to deal with the king first.':
      'Isso. **Nf6+ é xeque** e, ao mesmo tempo, tira seu próprio cavalo do caminho. Qualquer coisa que ele jogue agora precisa resolver o rei primeiro.',
    "Didn't matter which one he picked. **Your queen was already staring straight down the e-file** the second your knight got out of the way.":
      'Não importava o que ele escolhesse. **Sua dama já mirava direto pela coluna e** no instante em que seu cavalo saiu do caminho.',
    "That's not check. **Find the check that also opens the e-file.**":
      'Isso não é xeque. **Encontre o xeque que também abre a coluna e.**',
    'The knight jumps, the queen opens fire': 'O cavalo salta, a dama abre fogo',
    "You're Black. **Win the queen.**": 'Você está de pretas. **Ganhe a dama.**',
    'Again, your own knight is sitting **right on the diagonal between your queen and his**. What happens if you move it, with check?':
      'De novo, seu próprio cavalo está **bem na diagonal entre a sua dama e a dele**. O que acontece se você movê-lo com xeque?',
    "That's not check, so he gets a free move to save his queen. You're giving up the one thing that would've forced him. **Look at what your knight is blocking.**":
      'Isso não é xeque, então ele ganha um lance livre para salvar a dama. Você está abrindo mão da única coisa que o obrigaria. **Veja o que o seu cavalo está bloqueando.**',
    '**Knight check** from the square that clears the d8 to g5 diagonal.':
      '**Xeque de cavalo** da casa que libera a diagonal de d8 a g5.',
    'Your queen and his are **on the same diagonal now**.':
      'Sua dama e a dele estão **na mesma diagonal agora**.',
    'Not that. **His queen is right there.**':
      'Isso não. **A dama dele está bem ali.**',
    '**Queen takes queen.**': '**Dama captura dama.**',
    'Right. **Ng4+ is check**, and it clears your own knight off the d8 to g5 diagonal at the same moment. Whatever he plays now, your queen is already staring straight at his.':
      'Isso. **Ng4+ é xeque** e, no mesmo instante, tira seu próprio cavalo da diagonal de d8 a g5. Qualquer coisa que ele jogue agora, sua dama já está mirando direto a dele.',
    'However he took the knight, your queen was already lined up on his. **A full queen for a knight.**':
      'Do jeito que ele capturasse o cavalo, sua dama já estava alinhada com a dele. **Uma dama inteira por um cavalo.**',
    "That's not check. **Look at what your knight is blocking.**":
      'Isso não é xeque. **Veja o que o seu cavalo está bloqueando.**',
    'The knight that was in the way': 'O cavalo que estava no caminho',
    "You're Black. **Two knights can take on d4.** Pick the right one.":
      'Você está de pretas. **Dois cavalos podem capturar em d4.** Escolha o certo.',
    "Two of your knights can take on d4. **Only one of them is standing on your queen's diagonal.**":
      'Dois dos seus cavalos podem capturar em d4. **Só um deles está na diagonal da sua dama.**',
    "Wrong one. **That piece wasn't blocking anything.** The rook's still safe.":
      'Cavalo errado. **Essa peça não bloqueava nada.** A torre continua segura.',
    'Not that one. **Which of your pieces is blocking your queen?**':
      'Esse não. **Qual das suas peças está bloqueando sua dama?**',
    "**The c2 knight takes on d4.** That opens your queen's diagonal.":
      '**O cavalo de c2 captura em d4.** Isso abre a diagonal da sua dama.',
    "Right. **That knight was sitting on your queen's diagonal** the whole time. Rook's hanging now.":
      'Isso. **Esse cavalo estava na diagonal da sua dama** o tempo todo. Agora a torre está pendurada.',
    'Rook had to run. **Free pawn**, and your knight on d4 is untouchable: e6 backs it up.':
      'A torre teve que fugir. **Peão de graça**, e seu cavalo em d4 é intocável: e6 o protege.',
    'You mastered the discovered attack today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o ataque descoberto. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 19
  'l2-d17-anastasia-mate': {
    "Anastasia's Mate": 'Mate de Anastácia',
    'Shut the doors. Then knock.': 'Feche as portas. Depois bata.',
    'Every mate today started the same way: **his escape squares were already gone**. After that, one check was enough.':
      'Todo mate de hoje começou do mesmo jeito: **as casas de fuga dele já tinham acabado**. Depois disso, um xeque bastou.',
    "A knight and a rook, working as a pair. The knight parks right beside a cornered king and **shuts down both of his escape squares**. Then the rook checks him along the file or rank he can never leave. Once the knight's in place, the king is already dead. **He just doesn't know it yet.**":
      'Um cavalo e uma torre, trabalhando em dupla. O cavalo estaciona ao lado de um rei encurralado e **fecha as duas casas de fuga dele**. Então a torre dá xeque pela coluna ou fileira de onde ele nunca consegue sair. Com o cavalo no lugar, o rei já está perdido. **Ele só ainda não sabe.**',
    'Deliver mate': 'Dar mate',
    'Spot the pattern': 'Encontre o padrão',
    "You're Black. **Your knight on e2 is already doing its job.** It covers **g1 and g3**, the only squares his king could run to. He's stuck on the **h-file**. Finish it.":
      'Você está de pretas. **Seu cavalo em e2 já está fazendo o trabalho dele.** Ele controla **g1 e g3**, as únicas casas para onde o rei dele poderia fugir. Ele está preso na **coluna h**. Termine.',
    "Your knight already took **g1 and g3**. His king can't leave the **h-file**. Which of your pieces can check him there?":
      'Seu cavalo já tomou **g1 e g3**. O rei dele não pode sair da **coluna h**. Qual das suas peças pode dar xeque nele ali?',
    "That doesn't force anything. His king's stuck on an open file with nowhere to go. **Is there a check that uses that?**":
      'Isso não força nada. O rei dele está preso numa coluna aberta, sem para onde ir. **Existe um xeque que aproveita isso?**',
    'Only one piece could even get in the way.':
      'Só uma peça podia se colocar no caminho.',
    'Not that. **His bishop just stepped onto your file.**':
      'Isso não. **O bispo dele acabou de entrar na sua coluna.**',
    '**Take the bishop.**': '**Capture o bispo.**',
    "Right. **Rh8+.** Open file, and your knight already owns g1 and g3. He's got exactly one way to survive this check.":
      'Isso. **Rh8+.** Coluna aberta, e seu cavalo já domina g1 e g3. Ele tem exatamente um jeito de sobreviver a esse xeque.',
    'He had to block with the bishop, and taking it is mate. **Your knight never let him near g1 or g3.**':
      'Ele teve que bloquear com o bispo, e capturá-lo é mate. **Seu cavalo nunca deixou ele chegar perto de g1 ou g3.**',
    "That doesn't force anything. **Look at the h-file.**":
      'Isso não força nada. **Olhe a coluna h.**',
    'Same pattern, straight to mate': 'O mesmo padrão, direto ao mate',
    "You're Black. **Mate in one.**": 'Você está de pretas. **Mate em um.**',
    "Your knight's already locking down g1 again. **What check lands on his king right now?**":
      'Seu cavalo já está trancando g1 de novo. **Que xeque acerta o rei dele agora?**',
    "Not that. It doesn't need to be complicated. **Look at the h-file.**":
      'Isso não. Não precisa ser complicado. **Olhe a coluna h.**',
    'Right. **Rh4#.** No second move needed this time. Your knight owns g1, his own pawn blocks g2, and the rook takes care of the rest.':
      'Isso. **Rh4#.** Desta vez não precisa de um segundo lance. Seu cavalo domina g1, o próprio peão dele bloqueia g2, e a torre cuida do resto.',
    'Not that. **Look at the h-file.**': 'Isso não. **Olhe a coluna h.**',
    'Mate in two: force the recapture first':
      'Mate em dois: force a recaptura primeiro',
    '**Mate in two.** Make him take first.':
      '**Mate em dois.** Faça ele capturar primeiro.',
    "There's a capture that gives check and leaves him **only one legal reply**. Find it, and the mate is already set up.":
      'Existe uma captura que dá xeque e deixa ele com **só uma resposta legal**. Encontre-a, e o mate já está armado.',
    "That doesn't force his hand. He's got options. **You need a move that gives check AND takes away his choices.**":
      'Isso não o obriga a nada. Ele tem opções. **Você precisa de um lance que dê xeque E tire as escolhas dele.**',
    "He had to take. **Now his king's standing right where you want it.**":
      'Ele teve que capturar. **Agora o rei dele está exatamente onde você quer.**',
    'Your knight on e7 already covers g8 and g6. **Bring the queen.**':
      'Seu cavalo em e7 já controla g8 e g6. **Traga a dama.**',
    'Not that. **Your queen has a straight road to his king.**':
      'Isso não. **Sua dama tem um caminho direto até o rei dele.**',
    '**Queen to h5.**': '**Dama para h5.**',
    '**Right. Rxh7+.** He has to recapture with the king. Nothing else is legal.':
      '**Isso. Rxh7+.** Ele tem que recapturar com o rei. Nada mais é legal.',
    "That's why the rook sac worked. **His king had nowhere else to be.**":
      'Por isso o sacrifício da torre funcionou. **O rei dele não tinha outro lugar para estar.**',
    "That doesn't force his hand. **Find the check that takes away his choices.**":
      'Isso não o obriga a nada. **Encontre o xeque que tira as escolhas dele.**',
    'The pawn sets it up this time': 'Desta vez o peão prepara tudo',
    '**Mate in two.** Forget the pieces for a second.':
      '**Mate em dois.** Esqueça as peças por um segundo.',
    'Forget the pieces for a second. **What can your g-pawn do to his king right now?**':
      'Esqueça as peças por um segundo. **O que o seu peão da coluna g pode fazer contra o rei dele agora?**',
    "Not yet. There's a much more direct way to shove his king toward the rim first. **Move the pawn and open the rank for your rook.**":
      'Ainda não. Existe um jeito muito mais direto de empurrar o rei dele para a borda primeiro. **Mova o peão e abra a fileira para sua torre.**',
    "He picked one. **Doesn't matter which.** Watch what your rook does now.":
      'Ele escolheu uma. **Não importa qual.** Veja o que sua torre faz agora.',
    'Not that. **The third rank is open now.**':
      'Isso não. **A terceira fileira está aberta agora.**',
    '**Rook to h3.**': '**Torre para h3.**',
    "Right. **g4+.** Doesn't matter which way he goes, you've got him either way. **The rank is open for the rook.**":
      'Isso. **g4+.** Não importa para onde ele vá, você o pega de qualquer jeito. **A fileira está aberta para a torre.**',
    "Same mate either way. **The pawn just decided which square he'd die on.**":
      'O mesmo mate de qualquer jeito. **O peão só decidiu em qual casa ele cairia.**',
    'Not yet. **Move the pawn and open the rank for your rook.**':
      'Ainda não. **Mova o peão e abra a fileira para sua torre.**',
    'Hardest: the queen decoys the king': 'O mais difícil: a dama atrai o rei',
    "**Mate in two.** It's going to cost you something.":
      '**Mate em dois.** Vai custar alguma coisa.',
    'Your queen has a check that **sacrifices itself**. However he answers, you mate next move. Find it.':
      'Sua dama tem um xeque em que **ela se sacrifica**. Seja qual for a resposta, você dá mate no lance seguinte. Encontre.',
    "That doesn't force anything yet. You need a check he can't just ignore. **One that costs you material but decides the game.**":
      'Isso ainda não força nada. Você precisa de um xeque que ele não possa simplesmente ignorar. **Um que custe material, mas decida a partida.**',
    "**Find a square where your queen can sacrifice itself** and drag the king into an Anastasia's mate.":
      '**Encontre uma casa onde sua dama possa se sacrificar** e arrastar o rei para um mate de Anastácia.',
    'Not that. **Your knight already covers e7 and g7.**':
      'Isso não. **Seu cavalo já controla e7 e g7.**',
    '**Rook to d8.**': '**Torre para d8.**',
    "Right. **Qf8+.** He's got two ways to answer, and both of them lose.":
      'Isso. **Qf8+.** Ele tem dois jeitos de responder, e os dois perdem.',
    "That's the move. **Queen for a checkmate.**":
      'Esse é o lance. **Dama por um xeque-mate.**',
    "That doesn't force anything yet. **Find a check he can't ignore.**":
      'Isso ainda não força nada. **Encontre um xeque que ele não possa ignorar.**',
    "You mastered the Anastasia's mate today. Come back tomorrow for the next lesson!":
      'Hoje você dominou o mate de Anastácia. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 20
  'l2-d18-passed-pawn': {
    'Passed Pawn': 'Peão passado',
    'Nothing in front. Nothing stopping it.': 'Nada na frente. Nada que o pare.',
    'You now know **what makes a pawn passed**, how to spot one at a glance, and two ways to push one home: **a check for tempo**, or **a decoy to clear its path**.':
      'Agora você sabe **o que torna um peão passado**, como identificar um num relance e dois jeitos de levá-lo até o fim: **um xeque para ganhar tempo** ou **uma isca para abrir o caminho**.',
    'Passed pawn': 'Peão passado',
    "A passed pawn has **no enemy pawn in front of it**, on its own file or on either neighboring file. No enemy pawn can block it or capture it on the way. That makes it one of the most dangerous pieces on the board: **if it can't be stopped, it becomes a queen.**":
      'Um peão passado **não tem nenhum peão inimigo à frente**, nem na sua coluna nem nas colunas vizinhas. Nenhum peão inimigo pode bloqueá-lo ou capturá-lo no caminho. Isso faz dele uma das peças mais perigosas do tabuleiro: **se ninguém o parar, ele vira dama.**',
    'Start now': 'Começar agora',
    'What a passed pawn looks like': 'Como é um peão passado',
    "Look at the **e5-pawn**. Check the d, e and f files: **no black pawn ahead of it** that could block or capture it. That's what makes it passed. Every other pawn on this board still has an enemy pawn in its way. **This one doesn't.**":
      'Olhe o **peão de e5**. Confira as colunas d, e e f: **nenhum peão preto à frente** que possa bloqueá-lo ou capturá-lo. É isso que o torna passado. Todos os outros peões deste tabuleiro ainda têm um peão inimigo no caminho. **Este não.**',
    'Spot the passed pawn': 'Encontre o peão passado',
    '**Click the passed pawn.**': '**Clique no peão passado.**',
    "Not that one. **Check its file and the files next to it** for enemy pawns. If one's still ahead of it, it isn't passed.":
      'Esse não. **Confira a coluna dele e as colunas vizinhas** procurando peões inimigos. Se ainda houver um à frente, ele não é passado.',
    'Exactly. **d6.** Nothing on the c, d or e files stands in its way anymore. One step from the 7th rank.':
      'Exatamente. **d6.** Nada nas colunas c, d ou e está mais no caminho. A um passo da 7ª fileira.',
    'Good start. **Four more to go.**': 'Bom começo. **Faltam quatro.**',
    "Not quite. **Check that file and the two next to it** for enemy pawns. If any of them can still block or capture it, it isn't passed yet.":
      'Ainda não. **Confira essa coluna e as duas vizinhas** procurando peões inimigos. Se algum ainda puder bloqueá-lo ou capturá-lo, ele ainda não é passado.',
    'Exactly. **h7.** No black pawns on the g or h files to stop it.':
      'Exatamente. **h7.** Nenhum peão preto nas colunas g ou h para pará-lo.',
    'Nice. **Over halfway.**': 'Boa. **Mais da metade.**',
    "Look again. Most of these pawns have an enemy pawn **on their file or a neighboring file**, ready to block or trade. One doesn't.":
      'Olhe de novo. A maioria destes peões tem um peão inimigo **na sua coluna ou numa coluna vizinha**, pronto para bloquear ou trocar. Um não tem.',
    "That's it. **a2.** Nothing on the a or b files can stop it. This one's dangerous, and **you'll get to push it home in a minute.**":
      'É isso. **a2.** Nada nas colunas a ou b pode pará-lo. Este é perigoso, e **daqui a pouco você vai levá-lo até o fim.**',
    "Two left, and **the next one's got a trick to it.**":
      'Faltam dois, e **o próximo tem um truque.**',
    "Not that one. **Trace its file and both neighbors** for enemy pawns. If you find one ahead of it, it's not passed.":
      'Esse não. **Percorra a coluna dele e as duas vizinhas** procurando peões inimigos. Se encontrar um à frente, ele não é passado.',
    "Correct. **c2.** The White knight can annoy it. **No pawn can block or take it.** This one comes back later, and you'll push it all the way.":
      'Correto. **c2.** O cavalo branco pode incomodá-lo. **Nenhum peão pode bloqueá-lo ou capturá-lo.** Este volta mais tarde, e você vai levá-lo até o fim.',
    "One left. **It's the tricky one.**": 'Falta um. **É o mais traiçoeiro.**',
    'This one has **two passed pawns, one for each side.** Click both.':
      'Este tem **dois peões passados, um de cada lado.** Clique nos dois.',
    'Not that one. **Passed pawns can belong to either player.** Check both sides of the board.':
      'Esse não. **Peões passados podem ser de qualquer jogador.** Confira os dois lados do tabuleiro.',
    "Both. White's c7-pawn is one square from queening, and Black's a5-pawn is just as free: **no enemy pawn ahead of either one.** When both sides have a passed pawn, **the race is on.**":
      'Os dois. O peão branco de c7 está a uma casa de virar dama, e o peão preto de a5 está igualmente livre: **nenhum peão inimigo à frente de nenhum deles.** Quando os dois lados têm um peão passado, **começa a corrida.**',
    "Recognition done. **Now let's actually push one of these home.**":
      'Reconhecimento feito. **Agora vamos levar um desses até o fim de verdade.**',
    "You've found one. **There's a second.** Check the other side of the board too.":
      'Você encontrou um. **Tem um segundo.** Confira também o outro lado do tabuleiro.',
    'Push with tempo': 'Avance ganhando tempo',
    'You already spotted this pawn: **a2**. Now push it home. Tip: **look for a move that gives check first.** That way your rook backs up the promotion.':
      'Você já identificou este peão: **a2**. Agora leve-o até o fim. Dica: **procure primeiro um lance que dê xeque.** Assim sua torre apoia a promoção.',
    '**Check first.** A move that forces the king to react buys the pawn the time it needs to queen safely.':
      '**Primeiro o xeque.** Um lance que obriga o rei a reagir dá ao peão o tempo de que ele precisa para virar dama com segurança.',
    "That doesn't give check. White's king or rook gets time to deal with the a-pawn. **Check first**, so the king has to react.":
      'Isso não dá xeque. O rei ou a torre das brancas ganha tempo para cuidar do peão da coluna a. **Primeiro o xeque**, para o rei ter que reagir.',
    '**Rook to b1, with check.**': '**Torre para b1, com xeque.**',
    'Your rook covers a1 now. **Push the pawn.**':
      'Sua torre controla a1 agora. **Avance o peão.**',
    'Not that. **Your rook already covers a1.** Push the pawn.':
      'Isso não. **Sua torre já controla a1.** Avance o peão.',
    '**Pawn to a1, make a queen.**': '**Peão para a1, faça uma dama.**',
    'Not that. **His rook just took your queen.**':
      'Isso não. **A torre dele acabou de capturar sua dama.**',
    '**Rook takes on a1.**': '**Torre captura em a1.**',
    '**Check.** The king has to move.': '**Xeque.** O rei tem que se mover.',
    'He had to take the queen. **Now take back.**':
      'Ele teve que capturar a dama. **Agora recapture.**',
    "And the rook takes back. **You're up a full rook.**":
      'E a torre recaptura. **Você está com uma torre inteira a mais.**',
    "That doesn't give check. **Check first.**":
      'Isso não dá xeque. **Primeiro o xeque.**',
    '**One more push to go.**': '**Falta mais um avanço.**',
    'Push with a decoy': 'Avance com uma isca',
    "This one's trickier. **The White knight is guarding the queening square.** Find a bishop move that covers c1 too.":
      'Este é mais traiçoeiro. **O cavalo branco protege a casa de promoção.** Encontre um lance de bispo que também controle c1.',
    '**Put your bishop where it covers c1** and the knight can take it. Force the knight to make a decision.':
      '**Coloque seu bispo onde ele controle c1** e o cavalo possa capturá-lo. Obrigue o cavalo a tomar uma decisão.',
    "The knight's still covering c1. **This lets White keep control of the queening square.**":
      'O cavalo continua controlando c1. **Assim as brancas mantêm o controle da casa de promoção.**',
    '**Bishop to b2.** It covers c1 and dares the knight to take it.':
      '**Bispo para b2.** Ele controla c1 e desafia o cavalo a capturá-lo.',
    'It took the bait. **Now queen, with check.**':
      'Mordeu a isca. **Agora faça a dama, com xeque.**',
    'Not that. **Nothing guards c1 anymore.**': 'Isso não. **Nada protege c1 agora.**',
    '**Pawn to c1, make a queen.**': '**Peão para c1, faça uma dama.**',
    'Great idea. **The knight had to choose**: take the bishop, or watch the c-pawn become a queen.':
      'Ótima ideia. **O cavalo teve que escolher**: capturar o bispo ou ver o peão da coluna c virar dama.',
    'You won material by **forcing the piece that guarded your pawn to give it up.**':
      'Você ganhou material **obrigando a peça que vigiava seu peão a abandonar essa tarefa.**',
    "The knight's still covering c1. **Give it something to take.**":
      'O cavalo continua controlando c1. **Dê a ele algo para capturar.**',
    'You mastered the passed pawn today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o peão passado. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 21
  'l2-d19-pawn-islands': {
    'Pawn Islands': 'Ilhas de peões',
    'Count files. Not pawns.': 'Conte colunas. Não peões.',
    'Pawn islands are counted by **files**, not by touching pawns. **The fewer islands you have, the stronger and easier to defend your structure is.** Keep it in mind every time you push a pawn or make a trade.':
      'Ilhas de peões se contam por **colunas**, não por peões encostados. **Quanto menos ilhas, mais forte e mais fácil de defender é a sua estrutura.** Lembre disso toda vez que avançar um peão ou fizer uma troca.',
    'Pawn islands': 'Ilhas de peões',
    "A pawn island is a group of your pawns on **consecutive files**, not consecutive squares. No completely empty file between two pawns, same island, no matter what rank they're on. **Fewer islands, stronger structure**: your pawns defend each other and your pieces have fewer weak points to babysit. **More islands, weaker structure**: every island is a separate target, and one-pawn islands are the easiest things to pick off in the endgame.":
      'Uma ilha de peões é um grupo de peões seus em **colunas seguidas**, não em casas seguidas. Se não há uma coluna totalmente vazia entre dois peões, é a mesma ilha, não importa em que fileira eles estejam. **Menos ilhas, estrutura mais forte**: seus peões se defendem e suas peças têm menos pontos fracos para vigiar. **Mais ilhas, estrutura mais fraca**: cada ilha é um alvo separado, e ilhas de um peão só são as presas mais fáceis no final.',
    'Start counting': 'Começar a contar',
    'One island': 'Uma ilha',
    "Look at White's pawns: b2, c2, d2, e2. **Four files in a row, no gap.** That's one pawn island. Doesn't matter that there are four of them. As long as the files are unbroken, **they count as a single group.**":
      'Olhe os peões brancos: b2, c2, d2, e2. **Quatro colunas seguidas, sem buraco.** Isso é uma ilha de peões. Não importa que sejam quatro. Enquanto as colunas forem contínuas, **contam como um único grupo.**',
    'Two islands': 'Duas ilhas',
    'Pawns on a2, b2, f2, g2, h2. The a and b pawns are neighbors: one island. Then a gap, **no pawns on c, d or e.** Then f, g, h pick back up as a second group. **Two islands.** Count the gaps in the files, not the pawns.':
      'Peões em a2, b2, f2, g2, h2. Os peões das colunas a e b são vizinhos: uma ilha. Depois um buraco, **nenhum peão em c, d ou e.** Então f, g, h formam um segundo grupo. **Duas ilhas.** Conte os buracos nas colunas, não os peões.',
    'Files, not squares': 'Colunas, não casas',
    "**This is the part people get wrong.** White has two pawns, b2 and c6, nowhere near each other on the board. Look at the files: **b and c are neighbors.** One pawn way up, one way down, doesn't matter. Islands are about unbroken files, not pawns touching. **Still one island.**":
      '**Esta é a parte em que as pessoas erram.** As brancas têm dois peões, b2 e c6, longe um do outro no tabuleiro. Olhe as colunas: **b e c são vizinhas.** Um peão lá em cima, outro lá embaixo, não importa. Ilhas dependem de colunas contínuas, não de peões encostados. **Continua sendo uma ilha.**',
    'Three islands': 'Três ilhas',
    'Pawns on a2, c2, d2, f2. **a2 is alone**, no pawn on b, so it is its own island. **c2 and d2 are neighbors**, one island together. **f2 is alone again**, with a gap on e. Three groups, **three islands.**':
      'Peões em a2, c2, d2, f2. **a2 está sozinho**, sem peão em b, então é uma ilha própria. **c2 e d2 são vizinhos**, juntos formam uma ilha. **f2 está sozinho de novo**, com um buraco em e. Três grupos, **três ilhas.**',
    'Four islands': 'Quatro ilhas',
    'Every other file has a pawn, and every pawn is cut off by an empty file. a2, c2, e2, g2: **four pawns, four islands.** About as weak as a pawn structure gets. **Four separate targets, none of them able to protect each other.**':
      'Há um peão em colunas alternadas, e cada peão fica isolado por uma coluna vazia. a2, c2, e2, g2: **quatro peões, quatro ilhas.** Uma das estruturas de peões mais fracas possíveis. **Quatro alvos separados, nenhum capaz de proteger o outro.**',
    'Count the islands': 'Conte as ilhas',
    'How many pawn islands does **White** have?':
      'Quantas ilhas de peões as **brancas** têm?',
    'Recount the files with at least one White pawn, and look for the gaps. **There are two separate groups here.**':
      'Conte de novo as colunas com pelo menos um peão branco e procure os buracos. **Há dois grupos separados aqui.**',
    'Right. **Two.** a2 and b2 are connected, then a gap on c and d, then e2, f2, g2. **Two islands.**':
      'Isso. **Duas.** a2 e b2 estão ligados, depois um buraco em c e d, depois e2, f2, g2. **Duas ilhas.**',
    'How many pawn islands does **Black** have?':
      'Quantas ilhas de peões as **pretas** têm?',
    "Look for **every gap** in Black's files. There are more breaks here than it looks like at first glance.":
      'Procure **todos os buracos** nas colunas das pretas. Há mais interrupções aqui do que parece à primeira vista.',
    "Exactly. **Four.** a7 alone, c7 alone, e7 and f7 together, h7 alone. **Black's structure is a lot more scattered than White's.**":
      'Exatamente. **Quatro.** a7 sozinho, c7 sozinho, e7 e f7 juntos, h7 sozinho. **A estrutura das pretas é muito mais espalhada que a das brancas.**',
    'Every White pawn here is separated from the others by an empty file. **Check each one on its own.**':
      'Cada peão branco aqui está separado dos outros por uma coluna vazia. **Confira cada um separadamente.**',
    'Correct. **Three.** a2, c2 and e2 are all cut off from each other. **Three separate islands.**':
      'Correto. **Três.** a2, c2 e e2 estão todos isolados uns dos outros. **Três ilhas separadas.**',
    "Black's pawns bunch up more than White's. **Find the one gap.**":
      'Os peões pretos estão mais agrupados que os brancos. **Encontre o único buraco.**',
    'Right. **Two.** b7, c7, d7 are one block, f7 and g7 a second, **split by the gap on e.**':
      'Isso. **Duas.** b7, c7, d7 formam um bloco, f7 e g7 outro, **separados pelo buraco em e.**',
    'Files, not ranks': 'Colunas, não fileiras',
    "Don't be fooled by the pawn on c4 sitting one rank ahead. **Check the files, not the ranks.**":
      'Não se engane com o peão em c4, uma fileira à frente. **Confira as colunas, não as fileiras.**',
    "Exactly. **One.** b3, c4 and d3 cover three unbroken files. **c4 being a rank further up doesn't split the island.**":
      'Exatamente. **Uma.** b3, c4 e d3 ocupam três colunas contínuas. **O fato de c4 estar uma fileira acima não divide a ilha.**',
    "Two of Black's pawns share a file. **That doesn't make an extra island**, it just means the file is doubled. Count files, not pawns.":
      'Dois peões pretos estão na mesma coluna. **Isso não cria uma ilha extra**, só significa que os peões estão dobrados. Conte colunas, não peões.',
    'Right. **Two.** The b-file, with two pawns on it, is one island. g7 and h7 are the second, **with a gap in between.**':
      'Isso. **Duas.** A coluna b, com dois peões, é uma ilha. g7 e h7 são a segunda, **com um buraco no meio.**',
    'White has two solid blocks with **one big gap in the middle.** How many blocks do you count?':
      'As brancas têm dois blocos sólidos com **um grande buraco no meio.** Quantos blocos você conta?',
    'Correct. **Two.** a2, b2, c2 is one island, f2, g2, h2 the other, **split by the empty d and e files.**':
      'Correto. **Duas.** a2, b2, c2 é uma ilha, f2, g2, h2 é a outra, **separadas pelas colunas d e e vazias.**',
    "Find **every empty file** between Black's pawns. There's more than one gap.":
      'Encontre **todas as colunas vazias** entre os peões pretos. Há mais de um buraco.',
    'Right. **Three.** a7 and b7 together, d7 and e7 together, h7 on its own. **Three islands.**':
      'Isso. **Três.** a7 e b7 juntos, d7 e e7 juntos, h7 sozinho. **Três ilhas.**',
    'Worst case, both sides': 'O pior caso, dos dois lados',
    'Check every single White pawn. **Is there a neighbor on the very next file** for any of them?':
      'Confira cada peão branco. **Algum deles tem um vizinho na coluna ao lado?**',
    'Right. **Four.** Every White pawn is cut off from every other one. **Worst-case structure: four one-pawn islands.**':
      'Isso. **Quatro.** Cada peão branco está isolado de todos os outros. **A pior estrutura possível: quatro ilhas de um peão só.**',
    "Same idea for Black. **Check each pawn's neighboring files.**":
      'A mesma ideia para as pretas. **Confira as colunas vizinhas de cada peão.**',
    "Exactly. **Four.** Black's pawns are just as scattered. **Whoever has to defend all four of these in an endgame is in serious trouble.**":
      'Exatamente. **Quatro.** Os peões pretos estão igualmente espalhados. **Quem tiver que defender esses quatro num final está em apuros.**',
    'The hardest one': 'A mais difícil',
    "Look at e2 and f4. **They're not directly connected, the fact that they can connect makes them one island.** Count the files, not the gaps between pawns.":
      'Olhe e2 e f4. **Eles não estão ligados diretamente, mas o fato de poderem se ligar faz deles uma ilha.** Conte as colunas, não a distância entre os peões.',
    "Right. **Two.** a2, b3, c4 on a, b, c, and e2, f4, g5 on e, f, g. e2 doesn't touch f4. **Unbroken files mean they can connect, and that makes them one island.** The empty d-file splits the two.":
      'Isso. **Duas.** a2, b3, c4 nas colunas a, b, c, e e2, f4, g5 nas colunas e, f, g. e2 não encosta em f4. **Colunas contínuas significam que eles podem se ligar, e isso faz deles uma ilha.** A coluna d vazia separa as duas.',
    "Same trick for Black. Look at c7, far from b5. **They're not directly connected, the fact that they can connect makes them one island.** Check the files.":
      'O mesmo truque para as pretas. Olhe c7, longe de b5. **Eles não estão ligados diretamente, mas o fato de poderem se ligar faz deles uma ilha.** Confira as colunas.',
    'Exactly. **Two.** a6, b5, c7 on a, b, c, and f7, g6, h7 on f, g, h. c7 is nowhere near b5. **Scattered across the ranks, still two islands.** The empty d and e files split them.':
      'Exatamente. **Duas.** a6, b5, c7 nas colunas a, b, c, e f7, g6, h7 nas colunas f, g, h. c7 está longe de b5. **Espalhados pelas fileiras, mas ainda duas ilhas.** As colunas d e e vazias as separam.',
    'You mastered the pawn islands today. Come back tomorrow for the next lesson!':
      'Hoje você dominou as ilhas de peões. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 22 - partija protiv Lea
  'l2-pawny-6-game': {
    'Game vs Leo': 'Partida contra Leo',
    'Game over vs. Leo ({rating})': 'Fim de partida contra Leo ({rating})',
    'Rated 1100–1300': 'Rating 1100–1300',
    'Meet Leo': 'Conheça Leo',
    '**One more game before your two graduation tests.** Leo is the strongest yet: today\'s rating **{rating}**. Full game, no hints.':
      '**Mais uma partida antes das suas duas provas finais.** Leo é o adversário mais forte até agora: rating de hoje **{rating}**. Partida completa, sem dicas.',
    Ready: 'Vamos jogar',
    'Endgame grinder': 'Especialista em finais',
    "Make your first move **whenever you're ready**.":
      'Faça seu primeiro lance **quando quiser**.',
    'Last game before Graduation, done. **No puzzles, no hints, just you.** Next up: the tests.':
      'Última partida antes da prova final, concluída. **Sem quebra-cabeças, sem dicas, só você.** A seguir: as provas.',
    "Last stop before graduation. I don't hand out passes.":
      'Última parada antes da prova final. Aqui ninguém passa de graça.',
    "I've seen this opening a thousand times.": 'Já vi esta abertura mil vezes.',
    'Every piece of mine has a job. Does yours?':
      'Cada peça minha tem uma função. E as suas?',
    'Nice idea. Wrong move order.': 'Boa ideia. Ordem de lances errada.',
    'Pressure is a privilege. Enjoy it.': 'Pressão é um privilégio. Aproveite.',
    'Show me what you learned. All of it.': 'Mostre o que você aprendeu. Tudo.',
    "I respect that move. I'll punish the next one.":
      'Respeito esse lance. O próximo eu castigo.',
    'One slow move and the endgame is mine.': 'Um lance lento e o final é meu.',
    "You've gotten sharper. So have I.": 'Seu jogo melhorou. O meu também.',
    "Good game so far. Don't relax.": 'Boa partida até agora. Não relaxe.',
    'You mastered the leo today. Come back tomorrow for the next lesson!':
      'Hoje você enfrentou Leo. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 23
  'l2-d23-discovered-check': {
    'Discovered Check + Double Check': 'Xeque descoberto + xeque duplo',
    'No blocks. No captures. The king moves.':
      'Sem bloqueio. Sem captura. O rei se move.',
    'A discovered check lets **one piece move freely while another gives the check**. A double check does both on the same move, and **the only way out is a king move**. Every time.':
      'Um xeque descoberto deixa **uma peça se mover livremente enquanto outra dá o xeque**. Um xeque duplo faz as duas coisas no mesmo lance, e **a única saída é mover o rei**. Sempre.',
    'Discovered Check': 'Xeque descoberto',
    'Discovered check': 'Xeque descoberto',
    "One piece moves, and **the piece behind it gives check**. That's a discovered check. If the moving piece checks too, it's a **double check**. **Then the king has to move.**":
      'Uma peça se move, e **a peça atrás dela dá xeque**. Isso é um xeque descoberto. Se a peça que se moveu também der xeque, é um **xeque duplo**. **Aí o rei tem que se mover.**',
    "One piece moves, and **the piece behind it gives check**: a discovered check. If the moving piece checks too, it's a **double check**. No block, no capture: **the king has to move.**":
      'Uma peça se move, e **a peça atrás dela dá xeque**: um xeque descoberto. Se a peça que se moveu também der xeque, é um **xeque duplo**. Sem bloqueio, sem captura: **o rei tem que se mover.**',
    Start: 'Começar',
    'Your **knight blocks your own rook** on the e-file. Behind it: **his king**. Move the knight, and **grab something on the way**.':
      'Seu **cavalo bloqueia sua própria torre** na coluna e. Atrás dele: **o rei dele**. Mova o cavalo e **pegue algo no caminho**.',
    ROOK: 'TORRE',
    BLOCKER: 'BLOQUEIO',
    KING: 'REI',
    PRIZE: 'PRÊMIO',
    CHECK: 'XEQUE',
    WON: 'GANHA',
    'Your knight on e5 is **standing between your rook and his king**. What happens to the e-file if it moves?':
      'Seu cavalo em e5 está **entre a sua torre e o rei dele**. O que acontece com a coluna e se ele se mover?',
    "Not that. **Look at your knight on e5.** It's standing between your rook and his king.":
      'Isso não. **Olhe seu cavalo em e5.** Ele está entre a sua torre e o rei dele.',
    '**Knight takes on c6.** That opens the e-file.':
      '**Cavalo captura em c6.** Isso abre a coluna e.',
    "**Nxc6+.** The knight grabs the bishop, and leaving e5 opens the e-file. **Your rook was aimed at his king the whole time.** That's a discovered check, and you're a whole piece up.":
      '**Nxc6+.** O cavalo pega o bispo e, ao sair de e5, abre a coluna e. **Sua torre mirava o rei dele o tempo todo.** Isso é um xeque descoberto, e você está com uma peça inteira a mais.',
    'Discovered check, winning a piece': 'Xeque descoberto ganhando uma peça',
    "**Find White's best move.** Find a discovered check.":
      '**Encontre o melhor lance das brancas.** Encontre um xeque descoberto.',
    'Your bishop on a2 has been **aimed at his king the whole time**. What is in its way?':
      'Seu bispo em a2 está **mirando o rei dele o tempo todo**. O que está no caminho?',
    'Not that. **Look at the a2 to g8 diagonal.** Your own knight is blocking it.':
      'Isso não. **Olhe a diagonal de a2 a g8.** Seu próprio cavalo a está bloqueando.',
    '**Knight takes on b6.**': '**Cavalo captura em b6.**',
    "**Nxb6+.** The knight wins his knight, and your bishop checks down the a2 to g8 diagonal. One move, two jobs. Notice one thing: **this check can be blocked.** Bd5 gets in the way, and then Bxd5+ takes that bishop too. **The next three can't be blocked at all.**":
      '**Nxb6+.** O cavalo ganha o cavalo dele, e seu bispo dá xeque pela diagonal de a2 a g8. Um lance, duas funções. Repare numa coisa: **este xeque pode ser bloqueado.** Bd5 se coloca no caminho, e então Bxd5+ captura esse bispo também. **Os próximos três não podem ser bloqueados de jeito nenhum.**',
    'Double check': 'Xeque duplo',
    "**Find White's best move.**": '**Encontre o melhor lance das brancas.**',
    'Your knight on e4 is **blocking your own rook**. It can also jump to a square that checks the king by itself. **Find the square that does both.**':
      'Seu cavalo em e4 está **bloqueando sua própria torre**. Ele também pode saltar para uma casa de onde dá xeque sozinho. **Encontre a casa que faz as duas coisas.**',
    'Not that. **Your knight on e4 is blocking your rook.** Where can it go and check him too?':
      'Isso não. **Seu cavalo em e4 está bloqueando sua torre.** Para onde ele pode ir e também dar xeque?',
    '**Knight takes on f6.**': '**Cavalo captura em f6.**',
    '**Nxf6+.** The knight takes the bishop and checks from f6. Leaving e4 also opens your rook on the e-file. **Two checkers at once: double check.** No block, no capture. His king just has to run.':
      '**Nxf6+.** O cavalo captura o bispo e dá xeque de f6. Ao sair de e4, também abre sua torre na coluna e. **Duas peças dando xeque ao mesmo tempo: xeque duplo.** Sem bloqueio, sem captura. O rei dele só pode fugir.',
    'Double check, then the queen': 'Xeque duplo, depois a dama',
    'Same idea. Your knight on g4 **blocks your rook on the g-file**. Find the square where it checks the king too.':
      'Mesma ideia. Seu cavalo em g4 **bloqueia sua torre na coluna g**. Encontre a casa de onde ele também dá xeque no rei.',
    'Not that. **Your knight is blocking the g-file.** Which jump checks him too?':
      'Isso não. **Seu cavalo está bloqueando a coluna g.** Qual salto também dá xeque nele?',
    '**Knight to f6.**': '**Cavalo para f6.**',
    'Kf8. **Kh8 was worse: Rg8 is mate there.** Now look at where your knight landed.':
      'Kf8. **Kh8 era pior: ali Rg8 é mate.** Agora veja onde seu cavalo caiu.',
    'Your knight on f6 is **hitting something nothing defends**.':
      'Seu cavalo em f6 está **atacando algo que nada defende**.',
    'Not that. **What is your knight on f6 attacking?**':
      'Isso não. **O que o seu cavalo em f6 está atacando?**',
    '**Knight takes the queen.**': '**Cavalo captura a dama.**',
    '**Nf6+.** Double check again: the knight hits g8, the rook hits down the g-file. **Only two squares left for his king.**':
      '**Nf6+.** Xeque duplo de novo: o cavalo ataca g8, a torre ataca pela coluna g. **Só sobram duas casas para o rei dele.**',
    '**A whole queen.** The double check forced the king to move, and the same knight was already sitting on his queen.':
      '**Uma dama inteira.** O xeque duplo obrigou o rei a se mover, e o mesmo cavalo já estava atacando a dama dele.',
    'Hardest: one legal reply': 'O mais difícil: uma única resposta legal',
    "You're Black. **Find your best move.**":
      'Você está de pretas. **Encontre o seu melhor lance.**',
    'Your bishop on a5 is **standing between your queen and his king** on the a-file. Where can it jump and check him too?':
      'Seu bispo em a5 está **entre a sua dama e o rei dele** na coluna a. Para onde ele pode ir e também dar xeque?',
    'Not that. **Your bishop is blocking your queen on the a-file.** Find the diagonal check.':
      'Isso não. **Seu bispo está bloqueando sua dama na coluna a.** Encontre o xeque na diagonal.',
    '**Bishop to c3.**': '**Bispo para c3.**',
    'Kb1, forced. **Now finish it.**': 'Kb1, forçado. **Agora termine.**',
    'Your bishop on c3 **already covers a1**.': 'Seu bispo em c3 **já controla a1**.',
    'Not that. **Your queen still owns the a-file.**':
      'Isso não. **Sua dama ainda domina a coluna a.**',
    '**Queen to a1.**': '**Dama para a1.**',
    '**Bc3+.** The bishop checks on the long diagonal, and leaving a5 opens the a-file for your queen. Double check. **He has exactly one legal move.**':
      '**Bc3+.** O bispo dá xeque na diagonal longa e, ao sair de a5, abre a coluna a para sua dama. Xeque duplo. **Ele tem exatamente um lance legal.**',
    '**Qa1#.** The double check left him one square, and your bishop was already guarding the mating square.':
      '**Qa1#.** O xeque duplo deixou uma única casa para ele, e seu bispo já protegia a casa do mate.',
    'Now deliver mate': 'Agora dê o mate',
    'Same weapon, bigger prize. **Use a discovered or double check to mate the king.** Two moves each.':
      'A mesma arma, um prêmio maior. **Use um xeque descoberto ou duplo para dar mate no rei.** Dois lances cada.',
    "Let's go!": 'Vamos lá!',
    "**Mate in two.** Your knight is **blocking your queen's diagonal** to his king.":
      '**Mate em dois.** Seu cavalo está **bloqueando a diagonal da sua dama** até o rei dele.',
    '**Double check.** The knight and the queen both hit the king. **He has to move.**':
      '**Xeque duplo.** O cavalo e a dama atacam o rei. **Ele tem que se mover.**',
    'Put your queen **right next to his king**. Your knight protects that square.':
      'Coloque sua dama **bem ao lado do rei dele**. Seu cavalo protege essa casa.',
    '**Qg7#.** The double check forced the king to move, and the queen walked in. **The knight guards her.**':
      '**Qg7#.** O xeque duplo obrigou o rei a se mover, e a dama entrou. **O cavalo a protege.**',
    'Hold on. Move the knight **with check**, and open the **e5 to g7 diagonal** at the same time.':
      'Calma. Mova o cavalo **com xeque** e abra a **diagonal de e5 a g7** ao mesmo tempo.',
    'Mate with the rook behind': 'Mate com a torre atrás',
    '**Mate in two.** Your bishop is **blocking your rook** on the h-file.':
      '**Mate em dois.** Seu bispo está **bloqueando sua torre** na coluna h.',
    '**Double check.** Bishop on the diagonal, rook on the h-file. **Only g8 is left.**':
      '**Xeque duplo.** Bispo na diagonal, torre na coluna h. **Só sobra g8.**',
    'Move the bishop again **with check**. Your rook still keeps the h-file shut.':
      'Mova o bispo de novo **com xeque**. Sua torre continua fechando a coluna h.',
    '**Be6#.** The bishop checks, the rook keeps the h-file closed. **Nowhere to go.**':
      '**Be6#.** O bispo dá xeque, a torre mantém a coluna h fechada. **Sem saída.**',
    'Hold on. Move the bishop **with check**. The rook behind it checks too.':
      'Calma. Mova o bispo **com xeque**. A torre atrás dele também dá xeque.',
    'You mastered the discovered check today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o xeque descoberto. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 24
  'l2-d24-mate-in-two': {
    'Mate in Two': 'Mate em dois',
    'Same patterns. One move further.': 'Os mesmos padrões. Um lance mais longe.',
    'Back rank, a piece cutting off a square, a protected queen next to the king. **The patterns never changed.** You just had to **check every reply** before you played.':
      'Última fileira, uma peça cortando uma casa, uma dama protegida ao lado do rei. **Os padrões nunca mudaram.** Você só precisava **conferir cada resposta** antes de jogar.',
    'Mate in two': 'Mate em dois',
    'Mate in one is spotting a pattern. Mate in two is **calculation**: your move, every reply he has, then your mate. **Check every reply, not just the one you expect.**':
      'Mate em um é reconhecer um padrão. Mate em dois é **cálculo**: seu lance, todas as respostas dele, depois o seu mate. **Confira cada resposta, não só a que você espera.**',
    'Start calculating': 'Começar a calcular',
    '**Find mate in two.**': '**Encontre o mate em dois.**',
    'Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?':
      'Seu cavalo em g5 já **mira h7**. E se sua dama também capturar esse peão?',
    'Not that. Your knight on g5 already **eyes h7**. What if your queen takes that pawn too?':
      'Isso não. Seu cavalo em g5 já **mira h7**. E se sua dama também capturar esse peão?',
    '**Queen takes on h7.**': '**Dama captura em h7.**',
    'His own rook and pawns **box the king in on f8**. Where does your queen mate?':
      'A própria torre e os peões dele **prendem o rei em f8**. Onde sua dama dá mate?',
    'Not that. The king ran to f8, and **his own pieces box him in**. Where does your queen mate?':
      'Isso não. O rei fugiu para f8, e **as próprias peças o prendem**. Onde sua dama dá mate?',
    '**Queen to h8.**': '**Dama para h8.**',
    '**Qxh7+.** The knight protects her. **Only one square for the king.**':
      '**Qxh7+.** O cavalo a protege. **Só uma casa para o rei.**',
    "**Qh8#.** That's your **Back Rank Mate**, just two moves deeper this time.":
      '**Qh8#.** Esse é o seu **mate do corredor**, só que desta vez dois lances mais fundo.',
    'Name the pattern': 'Dê nome ao padrão',
    "You've seen this one before. **What's it called?**":
      'Você já viu este. **Como se chama?**',
    'Back Rank Mate': 'Mate do corredor',
    'Smothered Mate': 'Mate sufocado',
    'No. Smothered Mate is a **knight** mating a king buried in his own pieces. Here the **queen** checks along the back rank.':
      'Não. O mate sufocado é um **cavalo** dando mate num rei enterrado nas próprias peças. Aqui é a **dama** que dá xeque pela última fileira.',
    '**Back Rank Mate.** King stuck on the last rank, his own pieces block the way out, and **the queen checks along that rank**.':
      '**Mate do corredor.** O rei preso na última fileira, as próprias peças bloqueiam a saída, e **a dama dá xeque por essa fileira**.',
    '**Qe8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**':
      '**Qe8#.** Última fileira, e seu bispo ainda controla g8. **Qg8# também funciona.**',
    '**Qf8#.** Back rank, and your bishop still covers g8. **Qg8# works too.**':
      '**Qf8#.** Última fileira, e seu bispo ainda controla g8. **Qg8# também funciona.**',
    'Queen and bishop': 'Dama e bispo',
    'Your bishop on c4 is **already aimed at g8**. What is in the way on f7?':
      'Seu bispo em c4 **já mira g8**. O que está no caminho em f7?',
    'Not that. Your bishop on c4 is **already aimed at g8**. What is in the way on f7?':
      'Isso não. Seu bispo em c4 **já mira g8**. O que está no caminho em f7?',
    '**Queen takes on f7.**': '**Dama captura em f7.**',
    'His own pawns box him in. **Where does your queen land, protected by the bishop?**':
      'Os próprios peões o prendem. **Onde sua dama cai, protegida pelo bispo?**',
    'Not that. His own pawns box him in. **Where does your queen land, protected by the bishop?**':
      'Isso não. Os próprios peões o prendem. **Onde sua dama cai, protegida pelo bispo?**',
    '**Queen to g8.**': '**Dama para g8.**',
    '**Qxf7+.** Clears the diagonal and checks at the same time. **One legal reply.**':
      '**Qxf7+.** Abre a diagonal e dá xeque ao mesmo tempo. **Uma única resposta legal.**',
    "**Qg8#.** The bishop on c4 guards your queen, so **the king can't take her**.":
      '**Qg8#.** O bispo em c4 protege sua dama, então **o rei não pode capturá-la**.',
    'Knight check, queen on the edge': 'Xeque de cavalo, dama na borda',
    'Your knight can **check him and take away his escape squares** in one jump. Which square does that?':
      'Seu cavalo pode **dar xeque e tirar as casas de fuga dele** num só salto. Qual casa faz isso?',
    'Not that. Your knight can **check him and take away his escape squares** in one jump.':
      'Isso não. Seu cavalo pode **dar xeque e tirar as casas de fuga dele** num só salto.',
    '**Knight to e7.**': '**Cavalo para e7.**',
    'Kh7. **Kh8 loses the same way.**': 'Kh7. **Kh8 perde do mesmo jeito.**',
    'His own pawns trap him on the edge. **The h-file is wide open.**':
      'Os próprios peões o prendem na borda. **A coluna h está totalmente aberta.**',
    'Not that. His own pawns trap him on the edge. **The h-file is wide open.**':
      'Isso não. Os próprios peões o prendem na borda. **A coluna h está totalmente aberta.**',
    '**Queen to h1.**': '**Dama para h1.**',
    '**Ne7+.** He gets pushed to the edge. **Two squares, both losing.**':
      '**Ne7+.** Ele é empurrado para a borda. **Duas casas, as duas perdem.**',
    '**Qh1#.** Your knight holds g6 and g8, his own pawn blocks g7, and **the h-file is completely open**.':
      '**Qh1#.** Seu cavalo segura g6 e g8, o próprio peão dele bloqueia g7, e **a coluna h está completamente aberta**.',
    "Anastasia's Mate": 'Mate de Anastácia',
    'No. In a Smothered Mate the **knight gives the check**. Here the knight only shuts the doors, and **the queen mates on the file**.':
      'Não. No mate sufocado é o **cavalo que dá o xeque**. Aqui o cavalo só fecha as portas, e **a dama dá mate na coluna**.',
    "**Anastasia's Mate.** The knight shuts the escape squares, his own pawn blocks the rest, and **the queen mates down the h-file**.":
      '**Mate de Anastácia.** O cavalo fecha as casas de fuga, o próprio peão dele bloqueia o resto, e **a dama dá mate pela coluna h**.',
    'The quiet check': 'O xeque silencioso',
    'This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**':
      'Este lance não captura nada. Ele dá xeque e **tira a casa de fuga dele**. **Olhe seu bispo.**',
    'Not that. This move takes nothing. It checks and **takes away his escape square**. **Look at your bishop.**':
      'Isso não. Este lance não captura nada. Ele dá xeque e **tira a casa de fuga dele**. **Olhe seu bispo.**',
    '**Bishop to f6.**': '**Bispo para f6.**',
    'He went to g8. **Your rook on h2 owns the whole h-file.**':
      'Ele foi para g8. **Sua torre em h2 domina toda a coluna h.**',
    'Not that. **Your rook on h2 owns the whole h-file.**':
      'Isso não. **Sua torre em h2 domina toda a coluna h.**',
    '**Rook to h8.**': '**Torre para h8.**',
    '**Bf6+.** Quiet-looking check. Your rook on f4 protects the bishop, and **from f6 it keeps watching g7**. One square left for the king.':
      '**Bf6+.** Um xeque de aparência tranquila. Sua torre em f4 protege o bispo, e **de f6 ele continua vigiando g7**. Sobra uma casa para o rei.',
    '**Rh8#.** The bishop holds g7, the rook mates on the file.':
      '**Rh8#.** O bispo segura g7, a torre dá mate na coluna.',
    'Hardest: give up the queen': 'O mais difícil: entregue a dama',
    "You're Black. **Find mate in two.**":
      'Você está de pretas. **Encontre o mate em dois.**',
    "Hardest one. **It starts with giving up your queen.** Find the check he's forced to take.":
      'O mais difícil. **Começa entregando sua dama.** Encontre o xeque que ele é obrigado a capturar.',
    "Not that. **It starts with giving up your queen.** Find the check he's forced to take.":
      'Isso não. **Começa entregando sua dama.** Encontre o xeque que ele é obrigado a capturar.',
    '**Queen to b2.**': '**Dama para b2.**',
    'His queen took yours. **Look what still hits b2.**':
      'A dama dele capturou a sua. **Veja o que ainda ataca b2.**',
    'Not that. **Look what still hits b2.**': 'Isso não. **Veja o que ainda ataca b2.**',
    '**Pawn takes on b2.**': '**Peão captura em b2.**',
    "**Qb2+.** His king can't take, your c3 pawn guards b2. **He has to take with the queen.**":
      '**Qb2+.** O rei dele não pode capturar, seu peão de c3 protege b2. **Ele tem que capturar com a dama.**',
    '**cxb2#.** A pawn mates. Your knight covers b1, his own pawn blocks a2, and **your bishop on g7 guards the pawn**.':
      '**cxb2#.** Um peão dá mate. Seu cavalo controla b1, o próprio peão dele bloqueia a2, e **seu bispo em g7 protege o peão**.',
    'You mastered the mate in two today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o mate em dois. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 25
  'l2-d25-pawn-races': {
    'Pawn Races': 'Corrida de peões',
    'Count it. Then look again.': 'Conte. Depois olhe de novo.',
    "A race is calculation, not instinct. **Count the moves, see who queens first**, then check the position with both queens on the board. And sometimes the fastest way to win is to **give up a pawn on purpose. That's a breakthrough.**":
      'Uma corrida é cálculo, não instinto. **Conte os lances, veja quem faz dama primeiro** e depois confira a posição com as duas damas no tabuleiro. E às vezes o jeito mais rápido de vencer é **entregar um peão de propósito. Isso é uma ruptura.**',
    'Pawn races': 'Corrida de peões',
    'Both sides push, and the kings are too far away to help. **Count the moves each pawn needs.** The side to move often wins. Then check one more thing: **what happens once both queens are on the board.**':
      'Os dois lados avançam, e os reis estão longe demais para ajudar. **Conte os lances de que cada peão precisa.** Quem tem a vez muitas vezes vence. Depois confira mais uma coisa: **o que acontece quando as duas damas estão no tabuleiro.**',
    'Start racing': 'Começar a corrida',
    'Predict the race': 'Preveja a corrida',
    'Both sides just push. White to move. **Who wins?**':
      'Os dois lados só avançam. Brancas jogam. **Quem vence?**',
    White: 'Brancas',
    Black: 'Pretas',
    Draw: 'Empate',
    'Count it out. White needs **5 moves** with the double step, and so does Black. **Who moves first?**':
      'Conte. As brancas precisam de **5 lances** com o avanço duplo, e as pretas também. **Quem joga primeiro?**',
    '**White.** Same number of moves, and White moves first, so **White queens one tempo sooner**.':
      '**Brancas.** O mesmo número de lances, e as brancas jogam primeiro, então **as brancas fazem dama um tempo antes**.',
    'Legal, and maybe not even bad. **Always take the strongest piece: the Queen.**':
      'É legal, e talvez nem seja ruim. **Escolha sempre a peça mais forte: a dama.**',
    'Simple count': 'Contagem simples',
    '**Now play it out.**': '**Agora jogue até o fim.**',
    'Use the **double step**. Every tempo counts.':
      'Use o **avanço duplo**. Cada tempo conta.',
    'Not that. **Push the a-pawn two squares.** Every tempo counts.':
      'Isso não. **Avance o peão da coluna a duas casas.** Cada tempo conta.',
    'Not that. **Keep pushing the a-pawn.**':
      'Isso não. **Continue avançando o peão da coluna a.**',
    '**Push the a-pawn.**': '**Avance o peão da coluna a.**',
    '**a8=Q+.** You queen first, with check. He has to deal with the check, and **your queen already covers h1**.':
      '**a8=Q+.** Você faz dama primeiro, com xeque. Ele tem que resolver o xeque, e **sua dama já controla h1**.',
    "You're Black, and it's your move. Count the moves. **Who wins?**":
      'Você está de pretas, e é a sua vez. Conte os lances. **Quem vence?**',
    'Black needs **4 moves**, White needs **4 too**. Black moves first and queens one move sooner. **Does that actually win?**':
      'As pretas precisam de **4 lances**, as brancas **também de 4**. As pretas jogam primeiro e fazem dama um lance antes. **Isso realmente vence?**',
    '**Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything. **Counting tells you who queens first. Not who wins.**':
      '**Empate.** As pretas fazem dama primeiro, e as brancas fazem **logo depois**. Com as duas damas no tabuleiro, ninguém consegue forçar nada. **A contagem diz quem faz dama primeiro. Não quem vence.**',
    'The trap': 'A armadilha',
    "You're Black. **Now play it out.**":
      'Você está de pretas. **Agora jogue até o fim.**',
    'Push the g-pawn. **Every tempo counts.**':
      'Avance o peão da coluna g. **Cada tempo conta.**',
    'Not that. **Push the g-pawn.**': 'Isso não. **Avance o peão da coluna g.**',
    'Not that. **Keep pushing the g-pawn.**':
      'Isso não. **Continue avançando o peão da coluna g.**',
    '**Push the g-pawn.**': '**Avance o peão da coluna g.**',
    "Both queens are on. **Equal material, nothing to force.** That's the trap: you queened first and still only got a draw.":
      'As duas damas estão no tabuleiro. **Material igual, nada a forçar.** Essa é a armadilha: você fez dama primeiro e mesmo assim só empatou.',
    'This one starts with a trade. White to move. **Who wins?**':
      'Esta começa com uma troca. Brancas jogam. **Quem vence?**',
    "White trades on a5 first. Then **White's a-pawn races Black's g-pawn**. Count from there, and don't stop at who queens first.":
      'As brancas trocam em a5 primeiro. Depois **o peão branco da coluna a corre contra o peão preto da coluna g**. Conte a partir daí, e não pare em quem faz dama primeiro.',
    "**Draw again.** After the trade, both sides queen almost together. **Same trap as before:** finishing the count isn't the same as knowing who wins.":
      '**Empate de novo.** Depois da troca, os dois lados fazem dama quase juntos. **A mesma armadilha de antes:** terminar a contagem não é o mesmo que saber quem vence.',
    'Trade first, then race': 'Primeiro a troca, depois a corrida',
    'Start with the **trade on a5**.': 'Comece com a **troca em a5**.',
    'Not that. **Start with the trade: a5.**':
      'Isso não. **Comece com a troca: a5.**',
    '**Take back on a5.**': '**Recapture em a5.**',
    'Not that. **Take back on a5.**': 'Isso não. **Recapture em a5.**',
    '**b-pawn takes on a5.**': '**O peão da coluna b captura em a5.**',
    "That draws too. **This one's about the race.** Push the a-pawn.":
      'Isso também empata. **Esta é sobre a corrida.** Avance o peão da coluna a.',
    'That draws too. **Queen first.**': 'Isso também empata. **Primeiro a dama.**',
    'Both queens are on, and his came **with check**. Still nothing to force. **Dead equal.**':
      'As duas damas estão no tabuleiro, e a dele veio **com xeque**. Ainda nada a forçar. **Totalmente igual.**',
    'White is about to **give up a pawn on purpose**. White to move. **Who wins?**':
      'As brancas estão prestes a **entregar um peão de propósito**. Brancas jogam. **Quem vence?**',
    "White has **only one pawn move** here. It looks like it just loses a pawn. **It doesn't.**":
      'As brancas têm **só um lance de peão** aqui. Parece que só perde um peão. **Não perde.**',
    "**White wins.** That's a **pawn breakthrough**: c5 gives up a pawn to open the road for **b6**. Nothing stops the b-pawn after that.":
      '**As brancas vencem.** Isso é uma **ruptura de peões**: c5 entrega um peão para abrir o caminho para **b6**. Depois disso, nada para o peão da coluna b.',
    Breakthrough: 'Ruptura',
    'Your only pawn move is the one. **Give it up.**':
      'Seu único lance de peão é o certo. **Entregue-o.**',
    'Not that. **Sacrifice a pawn to open the way.**':
      'Isso não. **Sacrifique um peão para abrir o caminho.**',
    'His b-pawn is gone. **Nothing guards b6 now.**':
      'O peão dele da coluna b se foi. **Nada protege b6 agora.**',
    'Not that. **Push to b6.**': 'Isso não. **Avance para b6.**',
    "**c5.** He took. Now look: **his pawns on a5 and c5 can't touch b6.**":
      '**c5.** Ele capturou. Agora veja: **os peões dele em a5 e c5 não alcançam b6.**',
    'That still wins, slower. **Find the breakthrough.**':
      'Isso ainda vence, mais devagar. **Encontre a ruptura.**',
    'Not that. **Keep pushing the b-pawn.**':
      'Isso não. **Continue avançando o peão da coluna b.**',
    '**Push the b-pawn.**': '**Avance o peão da coluna b.**',
    "**b8=Q+.** One pawn given up, one queen made. **That's a breakthrough.**":
      '**b8=Q+.** Um peão entregue, uma dama feita. **Isso é uma ruptura.**',
    "You're Black, **three pawns against two** on the kingside. Black to move. **Who wins?**":
      'Você está de pretas, **três peões contra dois** na ala do rei. Pretas jogam. **Quem vence?**',
    "Black has a push that **gives up a pawn on purpose**, to drag White's g-pawn off g3. **Look again.**":
      'As pretas têm um avanço que **entrega um peão de propósito**, para tirar o peão branco de g3. **Olhe de novo.**',
    '**Black wins.** Another **breakthrough**: h4 lures the g3 pawn away, and **your g-pawn gets a clear road**.':
      '**As pretas vencem.** Outra **ruptura**: h4 atrai o peão de g3, e **seu peão da coluna g ganha caminho livre**.',
    'Hardest: breakthrough for Black': 'O mais difícil: ruptura das pretas',
    'Give up a pawn to **drag his g-pawn off g3**.':
      'Entregue um peão para **tirar o peão dele de g3**.',
    'Not that. **Which push drags his g-pawn away?**':
      'Isso não. **Qual avanço tira o peão da coluna g dele do lugar?**',
    '**g3 is empty.** Nothing stands in front of your g-pawn.':
      '**g3 está vazia.** Nada está na frente do seu peão da coluna g.',
    '**h4.** He took. **g3 is empty now.**':
      '**h4.** Ele capturou. **g3 está vazia agora.**',
    "**g1=Q.** You gave up a pawn, and **his king was never close enough**. Breakthrough, from Black's side this time.":
      '**g1=Q.** Você entregou um peão, e **o rei dele nunca esteve perto o bastante**. Ruptura, desta vez do lado das pretas.',
    'You mastered the pawn races today. Come back tomorrow for the next lesson!':
      'Hoje você dominou a corrida de peões. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 26
  'l2-d26-deflection': {
    Deflection: 'Desvio',
    'Find the only defender. Then move it.':
      'Encontre o único defensor. Depois tire-o do lugar.',
    'Every time, one piece was **the only thing holding something together**. A check, a pawn push, a sacrifice: **make it leave, then take what it guarded.**':
      'Toda vez, uma peça era **a única coisa que segurava algo no lugar**. Um xeque, um avanço de peão, um sacrifício: **faça-a sair e depois capture o que ela protegia.**',
    '**Force a defender away from its post**, usually with a check, then take what it was guarding. Ask one question: **what is this piece the only defender of?**':
      '**Tire um defensor do seu posto à força**, normalmente com um xeque, e depois capture o que ele protegia. Faça uma pergunta: **do que esta peça é o único defensor?**',
    Start: 'Começar',
    'Worked example': 'Exemplo comentado',
    "Let's walk through this one together. **Find the defender first.** His knight on c6 guards two squares: **a7 and d8**. Your bishop wants a7. Follow the arrow.":
      'Vamos resolver este juntos. **Primeiro encontre o defensor.** O cavalo dele em c6 protege duas casas: **a7 e d8**. Seu bispo quer a7. Siga a seta.',
    'Check him on **d8**. The knight is the only piece that can take.':
      'Dê xeque nele em **d8**. O cavalo é a única peça que pode capturar.',
    'Not that. **Follow the arrow: Rd8+.**': 'Isso não. **Siga a seta: Rd8+.**',
    'He took with the knight. **Look what the knight just left behind: a7.**':
      'Ele capturou com o cavalo. **Veja o que o cavalo acabou de deixar para trás: a7.**',
    'Your bishop can reach a7 now. **Nobody guards it.**':
      'Seu bispo pode chegar a a7 agora. **Ninguém protege essa casa.**',
    'Not that. **Follow the arrow: bishop to a7.**':
      'Isso não. **Siga a seta: bispo para a7.**',
    '**Rd8+.** Your rook checks on the back rank. Blocking with Rc8 runs straight into bxc8=Q mate. **Taking with the knight is his only real try.**':
      '**Rd8+.** Sua torre dá xeque na última fileira. Bloquear com Rc8 cai direto em bxc8=Q, mate. **Capturar com o cavalo é a única tentativa real dele.**',
    '**Ba7#.** The knight guarded a7, your check dragged it to d8, and the bishop walked in. Your king and b7 pawn cover the rest. **Now you find them.**':
      '**Ba7#.** O cavalo protegia a7, seu xeque o arrastou para d8, e o bispo entrou. Seu rei e o peão de b7 cobrem o resto. **Agora é você quem encontra.**',
    'Drag the king away': 'Arraste o rei',
    "**Find White's best move.**": '**Encontre o melhor lance das brancas.**',
    'Your passed pawn can **check the king twice in a row**. Keep checking until he has to let go of f8.':
      'Seu peão passado pode **dar xeque no rei duas vezes seguidas**. Continue dando xeque até ele ter que largar f8.',
    "Not that. **Your d-pawn can check the king.** What's he defending?":
      'Isso não. **Seu peão da coluna d pode dar xeque no rei.** O que ele está defendendo?',
    'Ke8. **Still guarding f8.** Check him again.':
      'Ke8. **Ainda protegendo f8.** Dê xeque de novo.',
    '**Push again, with check.**': '**Avance de novo, com xeque.**',
    'Not that. **One more pawn check.**': 'Isso não. **Mais um xeque de peão.**',
    '**f8 has no defender.**': '**f8 não tem defensor.**',
    'Not that. **Nobody guards f8 anymore.**': 'Isso não. **Ninguém protege f8 agora.**',
    '**Rook takes on f8.**': '**Torre captura em f8.**',
    '**d6+.** He has to answer the check first.':
      '**d6+.** Ele tem que responder ao xeque primeiro.',
    '**d7+.** He took the pawn, and **f8 is on its own now**.':
      '**d7+.** Ele capturou o peão, e **f8 está sozinha agora**.',
    '**A whole rook for a pawn.** The checks dragged his king off f8. Any square he picked after d6+ loses the same way.':
      '**Uma torre inteira por um peão.** Os xeques arrastaram o rei dele para longe de f8. Qualquer casa que ele escolhesse depois de d6+ perde do mesmo jeito.',
    'A knight defender': 'Um cavalo defensor',
    'Your queen wants c3, and **a knight guards it**. Can you force that knight to move?':
      'Sua dama quer c3, e **um cavalo protege essa casa**. Você consegue obrigar esse cavalo a se mover?',
    'Not that. **The knight on d5 guards c3.** Make it move first.':
      'Isso não. **O cavalo em d5 protege c3.** Faça-o se mover primeiro.',
    '**c3 is wide open now.**': '**c3 está totalmente aberta agora.**',
    'Not that. **Nothing guards his queen now.**':
      'Isso não. **Nada protege a dama dele agora.**',
    '**Queen takes on c3.**': '**Dama captura em c3.**',
    '**Re7+.** Only the knight could deal with this check. **It had to take.**':
      '**Re7+.** Só o cavalo podia resolver esse xeque. **Ele teve que capturar.**',
    '**His queen falls.** The knight was the only defender, and your check pulled it away.':
      '**A dama dele cai.** O cavalo era o único defensor, e seu xeque o tirou de lá.',
    'Check the defender away': 'Tire o defensor com xeque',
    "You're Black. **Find your best move.**":
      'Você está de pretas. **Encontre o seu melhor lance.**',
    'Your queen is staring at d4. **Something defends it.** Find the check that removes it.':
      'Sua dama está mirando d4. **Algo protege essa casa.** Encontre o xeque que tira esse defensor.',
    'Not that. **The rook on d1 guards his queen.** Check it away.':
      'Isso não. **A torre em d1 protege a dama dele.** Tire-a com um xeque.',
    '**d4 has no defender now.**': '**d4 não tem defensor agora.**',
    '**Queen takes on d4.**': '**Dama captura em d4.**',
    "**Re1+.** His rook had to take. Blocking with the queen on g1 loses her too: **you'd just take it with check.**":
      '**Re1+.** A torre dele teve que capturar. Bloquear com a dama em g1 também a perde: **você simplesmente capturaria com xeque.**',
    '**Queen for a rook.** The d1 rook was the only defender, and one check pulled it off the file.':
      '**Dama por torre.** A torre de d1 era o único defensor, e um xeque a tirou da coluna.',
    'Sacrifice the rook': 'Sacrifique a torre',
    'His king is **the only defender of his queen**. What if you gave up your rook to move it?':
      'O rei dele é **o único defensor da dama dele**. E se você entregasse sua torre para tirá-lo do lugar?',
    'Not that. **His king is the only thing guarding c7.**':
      'Isso não. **O rei dele é a única coisa que protege c7.**',
    '**His king left c7 behind.**': '**O rei dele deixou c7 para trás.**',
    '**Queen takes on c7.**': '**Dama captura em c7.**',
    "**Ra8+.** A real sacrifice. He took. If he'd run to b7 instead, **Ra7+ does the same job again**.":
      '**Ra8+.** Um sacrifício de verdade. Ele capturou. Se ele tivesse fugido para b7, **Ra7+ faria o mesmo trabalho de novo**.',
    '**Rook for a queen.** You gave up the rook on purpose, and the king had to leave his queen.':
      '**Torre por dama.** Você entregou a torre de propósito, e o rei teve que abandonar a dama.',
    'Hardest: two rooks, one defender': 'O mais difícil: duas torres, um defensor',
    'Two rooks on the back rank, **only one of them can move**. Which one guards b2?':
      'Duas torres na última fileira, **só uma delas pode se mover**. Qual delas protege b2?',
    'Not that. **Which rook really guards b2?** Make it leave.':
      'Isso não. **Qual torre realmente protege b2?** Faça-a sair.',
    '**b2 has no defender now.**': '**b2 não tem defensor agora.**',
    '**Queen takes on b2.**': '**Dama captura em b2.**',
    '**Rc8+.** The a8 rook is stuck behind b8, so **only b8 could answer**. It took, and left b2 behind.':
      '**Rc8+.** A torre de a8 está presa atrás de b8, então **só a de b8 podia responder**. Ela capturou e deixou b2 para trás.',
    '**His queen falls.** Two rooks looked like two defenders. **Only one could move, and you pulled it away.**':
      '**A dama dele cai.** Duas torres pareciam dois defensores. **Só uma podia se mover, e você a tirou de lá.**',
    'You mastered the deflection today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o desvio. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 27
  'l2-d27-decoy-pawn': {
    'Decoy Pawn': 'Peão isca',
    'Bait on one side. Win on the other.': 'A isca de um lado. A vitória do outro.',
    'Ask one question: **is this pawn doing anything right now, or is it just bait?** When it is bait, let it go. **The real win is happening on the other side of the board.**':
      'Faça uma pergunta: **este peão está fazendo alguma coisa agora ou é só isca?** Quando for isca, deixe-o ir. **A vitória de verdade está acontecendo do outro lado do tabuleiro.**',
    Decoy: 'Isca',
    "A decoy is **a pawn you let go on purpose**. While he's busy collecting it, **you win somewhere else**. Ask yourself: is this pawn doing anything for me, or is it just bait?":
      'Uma isca é **um peão que você entrega de propósito**. Enquanto ele está ocupado pegando o peão, **você vence em outro lugar**. Pergunte-se: este peão está fazendo algo por mim ou é só isca?',
    'Start!': 'Começar!',
    'Watch the decoy': 'Veja a isca',
    'Just watch this one. **White lets the h-pawn go on purpose.** Click **Show me** to start.':
      'Só observe esta. **As brancas entregam o peão da coluna h de propósito.** Clique em **Mostre** para começar.',
    'Show me': 'Mostre',
    'Watch both sides.': 'Observe os dois lados.',
    DECOY: 'ISCA',
    RUNNER: 'CORREDOR',
    '**a5.** White pushes the a-pawn and ignores the h-pawn. **That h-pawn is the decoy.**':
      '**a5.** As brancas avançam o peão da coluna a e ignoram o da coluna h. **Esse peão da coluna h é a isca.**',
    "**Kf5.** Black's king heads for h5. A free pawn is hard to ignore.":
      '**Kf5.** O rei preto vai em direção a h5. É difícil ignorar um peão de graça.',
    "**a6.** White keeps marching. **The plan doesn't change.**":
      '**a6.** As brancas continuam marchando. **O plano não muda.**',
    '**Kg5.** One square closer to the bait.': '**Kg5.** Uma casa mais perto da isca.',
    '**a7.** One step from queening. Black is about to spend a whole move on one pawn.':
      '**a7.** A um passo de virar dama. As pretas estão prestes a gastar um lance inteiro com um peão.',
    "**Kxh5.** He took the bait. It feels like winning a pawn. **It's the losing move: it did nothing to stop the real one.**":
      '**Kxh5.** Ele mordeu a isca. Parece que ganhou um peão. **É o lance que perde: não fez nada para parar o peão de verdade.**',
    'BAIT TAKEN': 'ISCA MORDIDA',
    '**a8=Q.** While his king took a detour for one pawn, **this one walked in for free.**':
      '**a8=Q.** Enquanto o rei dele fazia um desvio por um peão, **este entrou de graça.**',
    QUEEN: 'DAMA',
    "That's a decoy. **Now you try it.**": 'Isso é uma isca. **Agora tente você.**',
    "Don't rescue the bait": 'Não salve a isca',
    'Your turn. **Find the best move, then win it.** He plays the best defense there is. Ask yourself: **does your a-pawn need help right now?**':
      'Sua vez. **Encontre o melhor lance e depois vença.** Ele joga a melhor defesa possível. Pergunte-se: **seu peão da coluna a precisa de ajuda agora?**',
    "**a6** looks natural. **bxa6** just takes it, and your extra pawn is gone. That's a draw. The a-pawn isn't in danger: **leave it alone.**":
      '**a6** parece natural. **bxa6** simplesmente captura, e seu peão a mais se vai. Isso é empate. O peão da coluna a não está em perigo: **deixe-o em paz.**',
    "That lets the win slip. **It's not winning anymore.** Try another move.":
      'Assim a vitória escapa. **Não está mais ganhando.** Tente outro lance.',
    "That's a draw. Back to the start. **Leave the a-pawn alone and use your king.**":
      'Isso é empate. De volta ao início. **Deixe o peão da coluna a em paz e use seu rei.**',
    '**Queen.** You left the bait alone and won it against the best defense.':
      '**Dama.** Você deixou a isca em paz e venceu contra a melhor defesa.',
    'Hardest: the decoy only works right now': 'O mais difícil: a isca só funciona agora',
    "Hardest one. **Find White's best move, and don't waste a tempo.**":
      'O mais difícil. **Encontre o melhor lance das brancas e não desperdice um tempo.**',
    "Too slow. **That's only a draw:** his b-pawn and king get organized in time. The decoy has to go **now**.":
      'Lento demais. **Isso só empata:** o peão da coluna b e o rei dele se organizam a tempo. A isca tem que ir **agora**.',
    "That's a draw. Back to the start. **The decoy has to go right away.**":
      'Isso é empate. De volta ao início. **A isca tem que ir imediatamente.**',
    "**Queen.** You sent the decoy right on time, and **his king couldn't cover both sides**.":
      '**Dama.** Você mandou a isca na hora certa, e **o rei dele não conseguiu cobrir os dois lados**.',
    'You mastered the decoy pawn today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o peão isca. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 28
  'l2-d28-double-attack': {
    'Double Attack': 'Ataque duplo',
    'One move. Two threats.': 'Um lance. Duas ameaças.',
    'He only gets to answer one. Watch for **knight forks, rooks on open lines, queens on two diagonals**. And sometimes a double attack is **the first move of a mate**.':
      'Ele só consegue responder a uma. Fique de olho em **garfos de cavalo, torres em linhas abertas, damas em duas diagonais**. E às vezes um ataque duplo é **o primeiro lance de um mate**.',
    'Double attack': 'Ataque duplo',
    'A double attack is **one move, two threats**. He can only answer one. Knights do it best, any piece can. **A double attack with check is the hardest to escape.**':
      'Um ataque duplo é **um lance, duas ameaças**. Ele só consegue responder a uma. Os cavalos fazem isso melhor, mas qualquer peça pode. **O ataque duplo com xeque é o mais difícil de escapar.**',
    Start: 'Começar',
    'Knight fork with check': 'Garfo de cavalo com xeque',
    "**Find White's best move.**": '**Encontre o melhor lance das brancas.**',
    'Your knight on e4 can **check the king on a6** and hit something else from the same square.':
      'Seu cavalo em e4 pode **dar xeque no rei em a6** e atacar outra coisa da mesma casa.',
    'Not that. **Which knight jump checks a6 and hits e6?**':
      'Isso não. **Qual salto de cavalo dá xeque em a6 e ataca e6?**',
    'He had to move the king. **Now cash in.**':
      'Ele teve que mover o rei. **Agora fature.**',
    'Your knight on c5 is **still hitting the rook**.':
      'Seu cavalo em c5 **continua atacando a torre**.',
    'Not that. **Take the rook.**': 'Isso não. **Capture a torre.**',
    '**Knight takes on e6.**': '**Cavalo captura em e6.**',
    '**Nc5+.** Check on the king, and the same knight **hits the rook on e6**. He has to answer the check first.':
      '**Nc5+.** Xeque no rei, e o mesmo cavalo **ataca a torre em e6**. Ele tem que responder ao xeque primeiro.',
    '**A whole rook.** The check came first, so he never had time to save it.':
      '**Uma torre inteira.** O xeque veio primeiro, então ele nunca teve tempo de salvá-la.',
    'Same fork, from Black': 'O mesmo garfo, de pretas',
    "You're Black. **Find your best move.**":
      'Você está de pretas. **Encontre o seu melhor lance.**',
    'Your knight on g4 can **check the king on g2** and hit his bishop on c4 at the same time.':
      'Seu cavalo em g4 pode **dar xeque no rei em g2** e atacar o bispo dele em c4 ao mesmo tempo.',
    'Not that. **Which knight jump checks g2 and hits c4?**':
      'Isso não. **Qual salto de cavalo dá xeque em g2 e ataca c4?**',
    'His king moved. **The bishop is still hanging.**':
      'O rei dele se moveu. **O bispo continua pendurado.**',
    'Your knight on e3 is **hitting the bishop on c4**.':
      'Seu cavalo em e3 está **atacando o bispo em c4**.',
    'Not that. **Take the bishop.**': 'Isso não. **Capture o bispo.**',
    '**Knight takes on c4.**': '**Cavalo captura em c4.**',
    '**Ne3+.** Check first, and the knight **already hits c4**. Same idea as before, from the other side.':
      '**Ne3+.** Primeiro o xeque, e o cavalo **já ataca c4**. A mesma ideia de antes, do outro lado.',
    '**A free bishop.** Wherever his king went, nothing was guarding c4.':
      '**Um bispo de graça.** Para onde quer que o rei dele fosse, nada protegia c4.',
    'Fork without check': 'Garfo sem xeque',
    '**Nxa5?** Greedy. **Rxc1+** and your rook is gone. Look for a check first.':
      '**Nxa5?** Ganância. **Rxc1+** e sua torre se vai. Procure um xeque primeiro.',
    'No check this time. Find the square where your knight **hits two pieces that cannot protect each other**.':
      'Sem xeque desta vez. Encontre a casa onde seu cavalo **ataca duas peças que não conseguem se proteger**.',
    'Not that. **Which knight jump hits both b8 and a5?**':
      'Isso não. **Qual salto de cavalo ataca b8 e a5 ao mesmo tempo?**',
    'He moved the rook to c8. **Careful:** look at that rook before you grab anything.':
      'Ele levou a torre para c8. **Cuidado:** olhe essa torre antes de pegar qualquer coisa.',
    'Your knight can **check the king and hit the rook on c8** in one jump.':
      'Seu cavalo pode **dar xeque no rei e atacar a torre em c8** num só salto.',
    'Not that. **Find the knight check.**': 'Isso não. **Encontre o xeque de cavalo.**',
    '**The rook on c8 is hanging.**': '**A torre em c8 está pendurada.**',
    'Not that. **The rook on c8 is hanging.**':
      'Isso não. **A torre em c8 está pendurada.**',
    '**Take on c8.**': '**Capture em c8.**',
    '**Nc6!** The knight hits **the rook and the bishop** at once.':
      '**Nc6!** O cavalo ataca **a torre e o bispo** de uma vez.',
    '**Ne7+!** Check, and the knight **hits the rook on c8**. A second fork.':
      '**Ne7+!** Xeque, e o cavalo **ataca a torre em c8**. Um segundo garfo.',
    '**A whole rook.** Two forks in a row: rook and bishop, then king and rook. His best try was **Bd2** right after Nc6, hitting your rook. Even then you stand better.':
      '**Uma torre inteira.** Dois garfos seguidos: torre e bispo, depois rei e torre. A melhor tentativa dele era **Bd2** logo depois de Nc6, atacando sua torre. Mesmo assim você fica melhor.',
    'Rook fork, win it back': 'Garfo de torre, recupere a peça',
    "**Find White's best move.** You're **down a piece** here. Win it back.":
      '**Encontre o melhor lance das brancas.** Aqui você está **com uma peça a menos**. Recupere-a.',
    'The **f-file is wide open**. Where does your rook land with check and line up with something on the same rank?':
      'A **coluna f está totalmente aberta**. Onde sua torre cai com xeque e se alinha com algo na mesma fileira?',
    'Not that. **Use the open f-file.**': 'Isso não. **Use a coluna f aberta.**',
    'He dealt with the check. **The 7th rank is still yours.**':
      'Ele resolveu o xeque. **A 7ª fileira continua sendo sua.**',
    'Your rook on f7 is **looking straight down the 7th rank**.':
      'Sua torre em f7 está **mirando direto pela 7ª fileira**.',
    '**Rook takes on b7.**': '**Torre captura em b7.**',
    '**Rf7+.** Check on the king, and the rook **lines up with the bishop on b7**.':
      '**Rf7+.** Xeque no rei, e a torre **se alinha com o bispo em b7**.',
    '**Piece back.** You started a piece down. **The fork is what won it back.**':
      '**Peça recuperada.** Você começou com uma peça a menos. **Foi o garfo que a recuperou.**',
    'Queen on two diagonals': 'Dama em duas diagonais',
    'Your queen can **check along one diagonal** and sit on another one pointing at his rook.':
      'Sua dama pode **dar xeque por uma diagonal** e ficar em outra apontando para a torre dele.',
    'Not that. **Find the queen check that also looks at a8.**':
      'Isso não. **Encontre o xeque de dama que também mira a8.**',
    '**The a8 rook is still on your diagonal.**':
      '**A torre de a8 continua na sua diagonal.**',
    '**Queen takes on a8.**': '**Dama captura em a8.**',
    '**Qc6+.** His only legal move is to block with the queen. **Your queen is still looking at a8.**':
      '**Qc6+.** O único lance legal dele é bloquear com a dama. **Sua dama continua mirando a8.**',
    '**Qxa8+.** A whole rook, **with check again**. He never got a move to save it.':
      '**Qxa8+.** Uma torre inteira, **com xeque de novo**. Ele nunca teve um lance para salvá-la.',
    'Hardest: double attack into mate': 'O mais difícil: ataque duplo que vira mate',
    "Hardest one. **Find White's best move.** It's forced mate if you find the idea.":
      'O mais difícil. **Encontre o melhor lance das brancas.** É mate forçado se você encontrar a ideia.',
    "That's also mate in five. **This lesson starts with the queen.** Find the queen check.":
      'Isso também é mate em cinco. **Esta lição começa com a dama.** Encontre o xeque de dama.',
    'Your queen on h3 is **lined up with his king on h7**. What if you take the pawn in the way, with check?':
      'Sua dama em h3 está **alinhada com o rei dele em h7**. E se você capturar o peão no caminho, com xeque?',
    'Not that. **Open the h-file, with check.**':
      'Isso não. **Abra a coluna h, com xeque.**',
    '**Queen takes on h5.**': '**Dama captura em h5.**',
    'He blocked with the knight. **Now tear it open.**':
      'Ele bloqueou com o cavalo. **Agora arrebente tudo.**',
    'Give the queen back. **Take on h6, with check.**':
      'Devolva a dama. **Capture em h6, com xeque.**',
    'Not that. **Sacrifice the queen on h6.**': 'Isso não. **Sacrifique a dama em h6.**',
    '**Queen takes on h6.**': '**Dama captura em h6.**',
    'His king had to take. **Now bring a rook to the h-file.**':
      'O rei dele teve que capturar. **Agora traga uma torre para a coluna h.**',
    'Your d1 rook can **reach the h-file in two moves**. Start with d2.':
      'Sua torre de d1 pode **chegar à coluna h em dois lances**. Comece com d2.',
    'Not that. **Get a rook to the h-file.**':
      'Isso não. **Leve uma torre para a coluna h.**',
    '**Rook to d2.**': '**Torre para d2.**',
    'Nothing stops it. **Check him on the h-file.**':
      'Nada a impede. **Dê xeque nele na coluna h.**',
    '**Rook to h2, with check.**': '**Torre para h2, com xeque.**',
    'Not that. **Check on the h-file.**': 'Isso não. **Xeque na coluna h.**',
    'He blocked with the queen. **Finish it.**':
      'Ele bloqueou com a dama. **Termine.**',
    '**Take the queen on h4.** That is mate.':
      '**Capture a dama em h4.** Isso é mate.',
    'Not that. **Take on h4.**': 'Isso não. **Capture em h4.**',
    '**Qxh5+.** Check, and the **h-file is open now**.':
      '**Qxh5+.** Xeque, e a **coluna h está aberta agora**.',
    '**Qxh6+.** The queen goes, and his king is **dragged out to h6**.':
      '**Qxh6+.** A dama se vai, e o rei dele é **arrastado para h6**.',
    '**Rd2.** Quiet, and **every answer loses**. The rook is coming to h2.':
      '**Rd2.** Tranquilo, e **toda resposta perde**. A torre está vindo para h2.',
    '**Rh2+.** Only a block is left.': '**Rh2+.** Só resta bloquear.',
    '**Rxh4#.** One check opened the file, one sacrifice pulled the king out, and the rook did the rest.':
      '**Rxh4#.** Um xeque abriu a coluna, um sacrifício puxou o rei para fora, e a torre fez o resto.',
    'You mastered the double attack today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o ataque duplo. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 29
  'l2-d29-box-method': {
    'The One-Rook Mate': 'O mate com uma torre',
    'Box closed.': 'Caixa fechada.',
    "Four pictures, every time: **the L approach, the face-off, the rook switching sides** when it's attacked, and **handing over the move** when you can't advance. That's the whole technique. Next lesson, you run it yourself.":
      'Quatro imagens, sempre: **a aproximação em L, o frente a frente, a torre trocando de lado** quando é atacada, e **passar a vez** quando você não pode avançar. Essa é a técnica inteira. Na próxima lição, você faz sozinho.',
    "King and rook against a lone king always wins. **Your rook cuts off a rank or a file. Your king walks in to shrink the space.** Four pictures do all the work here: the knight's-move approach, the face-off, the rook switching sides when it's attacked, and handing over the move when you can't advance. Watch for all four. You'll see each one more than once.":
      'Rei e torre contra rei sozinho sempre vence. **Sua torre corta uma fileira ou uma coluna. Seu rei se aproxima para diminuir o espaço.** Quatro imagens fazem todo o trabalho aqui: a aproximação em salto de cavalo, o frente a frente, a torre trocando de lado quando é atacada, e passar a vez quando você não pode avançar. Fique de olho nas quatro. Você vai ver cada uma mais de uma vez.',
    'Start!': 'Começar!',
    'Play each move as it shows up. **Drag it, or tap it below.**':
      'Jogue cada lance quando ele aparecer. **Arraste ou toque nele abaixo.**',
    "Might not be a bad move. **We're drilling one exact method right now.** Play the highlighted move.":
      'Pode não ser um lance ruim. **Agora estamos treinando um método exato.** Jogue o lance destacado.',
    'Build the box': 'Monte a caixa',
    "**Ra5.** The rook seals off the whole 5th rank. The king can't cross it. **That's the box.**":
      '**Ra5.** A torre fecha toda a 5ª fileira. O rei não consegue atravessá-la. **Essa é a caixa.**',
    '**Kd3.** Now the king walks in.': '**Kd3.** Agora o rei se aproxima.',
    '**Kd4.** See the shape between the kings? **A knight\'s jump. An L.**':
      '**Kd4.** Vê a forma entre os reis? **Um salto de cavalo. Um L.**',
    'Kd6. **Nowhere to go except deeper into the box.**':
      'Kd6. **Sem para onde ir, a não ser mais fundo na caixa.**',
    "Ke6. Won't retreat. **Retreat and the rook shrinks the box another row.**":
      'Ke6. Não quer recuar. **Se recuar, a torre diminui a caixa mais uma fileira.**',
    'CUT OFF': 'CORTADA',
    "Kf6. Running from the face-off. **It knows what's coming if it stays.**":
      'Kf6. Fugindo do frente a frente. **Ele sabe o que vem se ficar.**',
    'Keep making **the L**.': 'Continue fazendo **o L**.',
    "I 'L' you": 'Te pego em L',
    "I 'L' you with my King": 'Te pego em L com o meu rei',
    "See the shape between the two kings? **That's a knight's jump. An L.** Keep making that shape, one step at a time, until the kings end up face to face. **That face-off is the next picture you need to remember.**":
      'Vê a forma entre os dois reis? **É um salto de cavalo. Um L.** Continue fazendo essa forma, um passo de cada vez, até os reis ficarem frente a frente. **Esse frente a frente é a próxima imagem que você precisa lembrar.**',
    'Got it!': 'Entendi!',
    '**Ke4.** Same shape, new square.': '**Ke4.** A mesma forma, outra casa.',
    'Kg6. Still running.': 'Kg6. Ainda fugindo.',
    "Kh6. **Corner's getting close.**": 'Kh6. **O canto está chegando.**',
    'FACE-OFF': 'FRENTE A FRENTE',
    'Kg6. Out of room. **This is the face-off.**':
      'Kg6. Sem espaço. **Este é o frente a frente.**',
    'Face-off on the board. **Time for the side check.**':
      'Frente a frente no tabuleiro. **Hora do xeque lateral.**',
    'Face to face': 'Frente a frente',
    "Kings lined up, one square apart, same file or rank. **Whenever you see this picture, it's time for a side check.** It pushes the king down another row.":
      'Reis alinhados, uma casa entre eles, na mesma coluna ou fileira. **Sempre que você vir essa imagem, é hora do xeque lateral.** Ele empurra o rei mais uma fileira para baixo.',
    '**Ra6+.** Side check. **Down you go.**': '**Ra6+.** Xeque lateral. **Desce mais uma.**',
    '**Kg5.** Here we go again.': '**Kg5.** Lá vamos nós de novo.',
    'Kf7. Forced back a row. **The box just got smaller.**':
      'Kf7. Forçado a recuar uma fileira. **A caixa acabou de diminuir.**',
    CHECK: 'XEQUE',
    ATTACKED: 'ATACADA',
    "Kb7. Not running anymore. **It's going after your rook.**":
      'Kb7. Não está mais fugindo. **Está indo atrás da sua torre.**',
    '**Your rook is attacked.** Switch sides.':
      '**Sua torre está sendo atacada.** Troque de lado.',
    'Rook switches sides': 'A torre troca de lado',
    'Rook under attack? **It just slides to the far end of the same line it is already holding.** Same cutoff. Zero risk.':
      'Torre atacada? **Ela só desliza para a outra ponta da mesma linha que já está segurando.** O mesmo corte. Risco zero.',
    "**Rh6!** Rook's safe. **The box didn't move an inch.**":
      '**Rh6!** A torre está segura. **A caixa não se mexeu nem um centímetro.**',
    "Kc7. Smart. **Making sure you can't play the L move this time.**":
      'Kc7. Esperto. **Garantindo que desta vez você não possa fazer o lance em L.**',
    '**No L move available.** Hand over the move.':
      '**Nenhum lance em L disponível.** Passe a vez.',
    MATE: 'MATE',
    'Hand over the move': 'Passe a vez',
    "No L move on the board? **Shift the rook one square along the same line instead.** You're not gaining ground, you're passing the move, so the king has to walk into the face-off on its own next turn.":
      'Nenhum lance em L no tabuleiro? **Em vez disso, mova a torre uma casa pela mesma linha.** Você não ganha terreno, só passa a vez, e o rei tem que entrar sozinho no frente a frente no próximo lance.',
    PASS: 'PASSE',
    "**Rg6!** That's the pass. **Watch what it walks into.**":
      '**Rg6!** Esse é o passe. **Veja onde ele vai cair.**',
    "**Kc5.** L move's back on.": '**Kc5.** O lance em L voltou.',
    '**Rg7+.** You know this picture by now.':
      '**Rg7+.** Você já conhece essa imagem.',
    'Kb7. Had to move somewhere. **Right back into range.**':
      'Kb7. Tinha que ir para algum lugar. **De volta ao alcance.**',
    "Kb7. Last row's getting close. **Nowhere left to hide.**":
      'Kb7. A última fileira está chegando. **Não sobrou onde se esconder.**',
    'Kb8. One row from the edge.': 'Kb8. A uma fileira da borda.',
    'Kb8. **Only square left.**': 'Kb8. **A única casa que sobrou.**',
    "**Rg8#.** That's the technique. **Start to finish.**":
      '**Rg8#.** Essa é a técnica. **Do começo ao fim.**',
    'You mastered the box method today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o método da caixa. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 30
  'l2-d30-rook-mate-practice': {
    'Rook Mate: Try It Yourself': 'Mate de torre: tente você mesmo',
    'Congrats!': 'Parabéns!',
    'You just delivered a checkmate!': 'Você acabou de dar xeque-mate!',
    'Try it yourself': 'Tente você mesmo',
    'Same position as last lesson. **Same method, this time you play it.** Box, L, face-off, switch sides, hand over the move. Stuck? **Hint 1** shows the piece, **Hint 2** shows the move.':
      'A mesma posição da última lição. **O mesmo método, desta vez você joga.** Caixa, L, frente a frente, trocar de lado, passar a vez. Travou? A **Dica 1** mostra a peça, a **Dica 2** mostra o lance.',
    "Let's Start": 'Vamos começar',
    'Deliver the mate': 'Dê o mate',
    'Your rook and king against the lone king. **Cut it off, box it in, finish it.**':
      'Sua torre e seu rei contra o rei sozinho. **Corte, prenda na caixa, termine.**',
    "That's OK. **You're still winning.** We're learning one exact technique here. **Follow the method.**":
      'Tudo bem. **Você continua ganhando.** Aqui estamos aprendendo uma técnica exata. **Siga o método.**',
    'That hangs the rook. **No rook, no mate.** Try another move.':
      'Isso deixa a torre pendurada. **Sem torre, sem mate.** Tente outro lance.',
    "That's **stalemate**. No check, and no legal move left. **A draw, not a win.** Try another move.":
      'Isso é **afogamento**. Sem xeque e sem nenhum lance legal. **Empate, não vitória.** Tente outro lance.',
    'CUT OFF': 'CORTADA',
    MATE: 'MATE',
    CHECK: 'XEQUE',
    PASS: 'PASSE',
    "**Cut off.** The 5th rank is sealed. **That's the box.**":
      '**Corte.** A 5ª fileira está fechada. **Essa é a caixa.**',
    '**Kd3.** King walks in.': '**Kd3.** O rei se aproxima.',
    "**I 'L' you.** Knight's jump between the kings.":
      '**Te pego em L.** Salto de cavalo entre os reis.',
    '**L** again.': '**L** de novo.',
    '**Side check.** Down a row.': '**Xeque lateral.** Uma fileira para baixo.',
    '**Rook switches sides.** Same box, zero risk.':
      '**A torre troca de lado.** A mesma caixa, risco zero.',
    '**Hand over the move.** He has to walk into it.':
      '**Passe a vez.** Ele tem que entrar nela.',
    "**L** move's back on.": 'O lance em **L** voltou.',
    '**Side check.** One row left.': '**Xeque lateral.** Falta uma fileira.',
    '**Cut it off first.** Which rank can your rook seal?':
      '**Primeiro corte.** Qual fileira sua torre pode fechar?',
    '**Bring your king in.** Toward the box.': '**Traga seu rei.** Em direção à caixa.',
    "**Make the L.** A knight's jump from his king.":
      '**Faça o L.** Um salto de cavalo de distância do rei dele.',
    'Kg6. **Face-off. Opposition.** You know what comes next.':
      'Kg6. **Frente a frente. Oposição.** Você sabe o que vem agora.',
    'FACE-OFF': 'FRENTE A FRENTE',
    '**Kings face to face.** Time for the side check.':
      '**Reis frente a frente.** Hora do xeque lateral.',
    "Kb7. **Your rook's attacked.**": 'Kb7. **Sua torre está sendo atacada.**',
    ATTACKED: 'ATACADA',
    "**Rook's attacked.** Slide it along the same line, far away.":
      '**Torre atacada.** Deslize-a pela mesma linha, para longe.',
    "Kc7. **He's making the L now.** No L move for you.":
      'Kc7. **Agora é ele quem faz o L.** Nada de lance em L para você.',
    '**No L move.** Shift the rook one square. Hand over the move.':
      '**Nenhum lance em L.** Mova a torre uma casa. Passe a vez.',
    'Kb7. **Face-off. Opposition.**': 'Kb7. **Frente a frente. Oposição.**',
    'Kb8. **Face-off.** Last row.': 'Kb8. **Frente a frente.** Última fileira.',
    '**Finish it.** Side check on the last row.':
      '**Termine.** Xeque lateral na última fileira.',
    '**Rg8#.** No script on the board. **Your technique.**':
      '**Rg8#.** Sem roteiro no tabuleiro. **A técnica é sua.**',
    'Repeat Lesson': 'Repetir a lição',
    'You mastered the rook mate today. Come back tomorrow for the next lesson!':
      'Hoje você dominou o mate de torre. Volte amanhã para a próxima lição!',
  },

  // Lessons 2 Day 31 - prva zavrsna provera
  'l2-d31-graduation-test-1': {
    'Graduation 2.0: Test 1': 'Prova final 2.0: teste 1',
    'Graduation 2.0 · Test 1': 'Prova final 2.0 · Teste 1',
    'Graduation Test 1 of 2': 'Prova final: teste 1 de 2',
    'Everything from Course 2 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.':
      'Tudo do Curso 2 até aqui, num só teste. **Quinze perguntas**, misturando jogadas no tabuleiro e quiz. Faça **60%** para seguir para o último teste.',
    'Start test': 'Começar o teste',
    'Smothered mate': 'Mate sufocado',
    'What actually makes a mate **smothered**?':
      'O que realmente torna um mate **sufocado**?',
    'Two rooks mate the king': 'Duas torres dão mate no rei',
    'Its own pieces block every escape': 'As próprias peças bloqueiam todas as saídas',
    "The king hasn't moved yet": 'O rei ainda não se moveu',
    "Right. **Its own pieces box it in.** That's why a knight can mate from a square the king can't even touch.":
      'Isso. **As próprias peças o prendem.** Por isso um cavalo consegue dar mate de uma casa que o rei nem alcança.',
    "Smothered mate means **the king's own pieces trap it** with no legal escape square. Then a knight mates from right next to it.":
      'Mate sufocado significa que **as próprias peças do rei o prendem**, sem nenhuma casa de fuga legal. Então um cavalo dá mate bem ao lado dele.',
    "The king's already smothered by its own pieces. **Find mate in one.**":
      'O rei já está sufocado pelas próprias peças. **Encontre o mate em um.**',
    'Not mate yet. **The rook and both pawns already block every escape square.** Your knight just needs the right square.':
      'Ainda não é mate. **A torre e os dois peões já bloqueiam todas as casas de fuga.** Seu cavalo só precisa da casa certa.',
    "**Nf7#.** No square to run, nothing to block with. **That's smothered mate.**":
      '**Nf7#.** Sem casa para fugir, nada para bloquear. **Isso é mate sufocado.**',
    'Outside passed pawn': 'Peão passado afastado',
    "White's a-pawn has nothing left in front of it. **Win or Draw?**":
      'O peão branco da coluna a não tem mais nada à frente. **Vitória ou empate?**',
    Win: 'Vitória',
    Draw: 'Empate',
    "Right. **Win.** That a-pawn has nobody left to stop it, and **chasing it costs Black's king everything.**":
      'Isso. **Vitória.** Não sobrou ninguém para parar esse peão, e **persegui-lo custa tudo ao rei preto.**',
    "This is a **Win**. Count Black's king's round trip to stop the a-pawn. **By the time it gets back, White's king has already cleaned up.**":
      'É **vitória**. Conte a ida e volta do rei preto para parar o peão da coluna a. **Quando ele volta, o rei branco já limpou tudo.**',
    'Same shape as the last position. **Win or Draw?**':
      'A mesma forma da posição anterior. **Vitória ou empate?**',
    'Right. **Draw.** Both pawns are stuck facing each other. **No outside passed pawn** to pull a king away.':
      'Isso. **Empate.** Os dois peões estão travados frente a frente. **Nenhum peão passado afastado** para atrair um rei.',
    "This is a **Draw**. Neither pawn is passed, so **there's nothing to decoy either king with.**":
      'É **empate**. Nenhum peão é passado, então **não há nada para servir de isca para nenhum dos reis.**',
    'Pawn race': 'Corrida de peões',
    '**Black to move.** Count the moves to promotion for both pawns. Who wins the race?':
      '**Pretas jogam.** Conte os lances até a promoção dos dois peões. Quem vence a corrida?',
    White: 'Brancas',
    Black: 'Pretas',
    'Right. **Draw.** Black queens first, and White queens **right after**. With both queens on the board, nobody can force anything.':
      'Isso. **Empate.** As pretas fazem dama primeiro, e as brancas fazem **logo depois**. Com as duas damas no tabuleiro, ninguém consegue forçar nada.',
    "It's a **Draw**. Black does queen first. **Counting tells you who queens first. Not who wins.** White queens right after.":
      'É **empate**. As pretas fazem dama primeiro, sim. **A contagem diz quem faz dama primeiro. Não quem vence.** As brancas fazem dama logo depois.',
    'Passed pawn': 'Peão passado',
    'A pawn is **passed** when...': 'Um peão é **passado** quando...',
    "It's on the 6th rank": 'Está na 6ª fileira',
    "It's defended by a pawn": 'É defendido por um peão',
    'No enemy pawn ahead on its file or the files next to it':
      'Não há peão inimigo à frente na sua coluna nem nas colunas vizinhas',
    'Right. **Check its own file and both neighbors.** Nothing there, nothing stops it.':
      'Isso. **Confira a coluna dele e as duas vizinhas.** Se não há nada ali, nada o para.',
    "A pawn is passed when **no enemy pawn on its file or either neighboring file** can block or capture it. Rank and support don't matter.":
      'Um peão é passado quando **nenhum peão inimigo na sua coluna ou nas colunas vizinhas** pode bloqueá-lo ou capturá-lo. Fileira e apoio não importam.',
    '**Black to move.** You know this pawn is passed. Now push it home. Tip: **look for a move that gives check first.**':
      '**Pretas jogam.** Você sabe que este peão é passado. Agora leve-o até o fim. Dica: **procure primeiro um lance que dê xeque.**',
    "That doesn't give check. **White gets time to deal with the a-pawn.** A move that forces the king to react buys the pawn its tempo.":
      'Isso não dá xeque. **As brancas ganham tempo para cuidar do peão da coluna a.** Um lance que obriga o rei a reagir dá ao peão o tempo de que ele precisa.',
    "**Rxa1.** The pawn cost White its rook. **That's the tempo paying off.**":
      '**Rxa1.** O peão custou a torre às brancas. **Esse é o tempo valendo a pena.**',
    "**Rb1+.** Check first. **White's king has to answer you.**":
      '**Rb1+.** Primeiro o xeque. **O rei branco tem que responder a você.**',
    '**Push the pawn.** Your rook already covers a1.':
      '**Avance o peão.** Sua torre já controla a1.',
    '**Take back on a1.**': '**Recapture em a1.**',
    'Pawn islands': 'Ilhas de peões',
    'How many **pawn islands** does White have?':
      'Quantas **ilhas de peões** as brancas têm?',
    'Right. **3.** a2, c2 and e2, each cut off by an empty file.':
      'Isso. **3.** a2, c2 e e2, cada um isolado por uma coluna vazia.',
    "It's **3**. Every White pawn here is cut off from the others by a gap. **Check each one.**":
      'São **3**. Cada peão branco aqui está separado dos outros por um buraco. **Confira cada um.**',
    "Same idea, Black's side this time. How many **pawn islands** does Black have?":
      'A mesma ideia, desta vez do lado das pretas. Quantas **ilhas de peões** as pretas têm?',
    'Right. **3.** a7-b7, d7-e7, and h7 on its own.':
      'Isso. **3.** a7-b7, d7-e7 e h7 sozinho.',
    "It's **3**. Find every empty file between Black's pawns. **There's more than one gap.**":
      'São **3**. Encontre todas as colunas vazias entre os peões pretos. **Há mais de um buraco.**',
    'Discovered attack': 'Ataque descoberto',
    'In a discovered attack, **the piece that moves...**':
      'Num ataque descoberto, **a peça que se move...**',
    'Must give check': 'Tem que dar xeque',
    'Can do anything it wants': 'Pode fazer o que quiser',
    'Must capture something': 'Tem que capturar algo',
    'Right. **The moving piece is free to do its own thing.** The danger is the piece that was waiting behind it.':
      'Isso. **A peça que se move está livre para fazer o que quiser.** O perigo é a peça que estava esperando atrás dela.',
    'The piece that moves **can do anything at all**. The real attack comes from the piece it was blocking.':
      'A peça que se move **pode fazer qualquer coisa**. O ataque de verdade vem da peça que ela bloqueava.',
    "Your knight is standing right in your own bishop's way. **Find White's best move.**":
      'Seu cavalo está bem no caminho do seu próprio bispo. **Encontre o melhor lance das brancas.**',
    "Look at the knight on d4. **It's blocking your own bishop's diagonal.** What happens when it steps aside and grabs something on the way?":
      'Olhe o cavalo em d4. **Ele está bloqueando a diagonal do seu próprio bispo.** O que acontece quando ele sai e pega algo no caminho?',
    '**Nxa7.** Two rooks attacked, one saved. **The other one is yours.**':
      '**Nxa7.** Duas torres atacadas, uma salva. **A outra é sua.**',
    '**Nxc6.** The bishop hits the rook on e5, and **the knight hits a7.**':
      '**Nxc6.** O bispo ataca a torre em e5, e **o cavalo ataca a7.**',
    'The rook on e5 got away. **Which rook is still hanging?**':
      'A torre em e5 escapou. **Qual torre continua pendurada?**',
    'Discovered check': 'Xeque descoberto',
    "Your knight is sitting between your rook and the black king. **Find White's best move.**":
      'Seu cavalo está entre a sua torre e o rei preto. **Encontre o melhor lance das brancas.**',
    "The knight on e5 is **in your own rook's way** on the e-file. What happens when it steps off, picking something up too?":
      'O cavalo em e5 está **no caminho da sua própria torre** na coluna e. O que acontece quando ele sai e ainda pega algo?',
    '**Knight safe from the b7 pawn.** Discovered check, **a whole piece up.**':
      '**Cavalo a salvo do peão de b7.** Xeque descoberto, **uma peça inteira a mais.**',
    '**Nxc6+.** Bishop gone, and **the rook checks down the open e-file.**':
      '**Nxc6+.** O bispo se foi, e **a torre dá xeque pela coluna e aberta.**',
    'Your knight on c6 is attacked by the b7 pawn. **Get it to a safe square.**':
      'Seu cavalo em c6 está sendo atacado pelo peão de b7. **Leve-o para uma casa segura.**',
    'Double check': 'Xeque duplo',
    'Why can a double check **never be blocked or captured away**?':
      'Por que um xeque duplo **nunca pode ser bloqueado nem resolvido com uma captura**?',
    'Two checkers. One move stops only one':
      'Duas peças dão xeque. Um lance só para uma',
    "The king's on the back rank": 'O rei está na última fileira',
    'Only a queen and knight can do it': 'Só a dama e o cavalo conseguem fazer isso',
    'Right. **One move blocks one line, or captures one piece.** Never both. The king has to move.':
      'Isso. **Um lance bloqueia uma linha ou captura uma peça.** Nunca as duas coisas. O rei tem que se mover.',
    '**Two separate pieces attack at once.** Block or capture one, and the other checker is still there.':
      '**Duas peças diferentes atacam ao mesmo tempo.** Bloqueie ou capture uma, e a outra continua dando xeque.',
    'Your knight on e4 blocks your own rook. **It can also jump somewhere that attacks the king directly.** Find the move.':
      'Seu cavalo em e4 bloqueia sua própria torre. **Ele também pode saltar para uma casa que ataca o rei diretamente.** Encontre o lance.',
    'This needs a square that does two things at once: **attacks the king itself, and clears the e-file** for your rook.':
      'Você precisa de uma casa que faça duas coisas ao mesmo tempo: **ataque o rei e libere a coluna e** para sua torre.',
    "**Nxh5.** Bishop and rook back for one knight. **That's what a double check buys.**":
      '**Nxh5.** Bispo e torre em troca de um cavalo. **É isso que um xeque duplo compra.**',
    '**Nxf6+.** Double check. **The king has to move.**':
      '**Nxf6+.** Xeque duplo. **O rei tem que se mover.**',
    'The king moved. **What can your knight grab now?**':
      'O rei se moveu. **O que seu cavalo pode pegar agora?**',
    'Attackers vs defenders': 'Atacantes contra defensores',
    'White plays **Nxd5**. Count the attackers and defenders on d5. **Good move or bad?**':
      'As brancas jogam **Nxd5**. Conte os atacantes e os defensores em d5. **Lance bom ou ruim?**',
    Good: 'Bom',
    Bad: 'Ruim',
    'Right. **3 attackers** on d5 (Nc3, the c4 pawn, Qd1) against **2 defenders** (Nf6, Qd8). One extra attacker wins the pawn.':
      'Isso. **3 atacantes** em d5 (Nc3, o peão de c4, Qd1) contra **2 defensores** (Nf6, Qd8). Um atacante a mais ganha o peão.',
    "It's **good**. Count again: **3 attackers** on d5, only **2 defenders**. More attackers than defenders wins material.":
      'É **bom**. Conte de novo: **3 atacantes** em d5, só **2 defensores**. Mais atacantes do que defensores ganha material.',
    'Test 1 passed': 'Teste 1 aprovado',
    'On to the final one.': 'Agora, o último.',
    'Start Test 2': 'Começar o teste 2',
    'Not quite': 'Ainda não',
    'You need **60%** to move on. **Give it another run.**':
      'Você precisa de **60%** para seguir. **Tente mais uma vez.**',
  },

  // Lessons 2 Day 32 - druga zavrsna provera
  'l2-d32-graduation-test-2': {
    'Graduation 2.0: Test 2 (Final)': 'Prova final 2.0: teste 2 (último)',
    'Graduation 2.0 · Final': 'Prova final 2.0 · Último teste',
    'Graduation Test 2 of 2: Final': 'Prova final: teste 2 de 2, o último',
    '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 2.':
      '**O último.** Mais quinze perguntas, misturando jogadas no tabuleiro e quiz. Faça **60%** e você conclui o Curso 2.',
    'Start test': 'Começar o teste',
    'Double attack': 'Ataque duplo',
    'A **double attack** is...': 'Um **ataque duplo** é...',
    'Two checks in a row': 'Dois xeques seguidos',
    'One move, two threats': 'Um lance, duas ameaças',
    'Two pieces hitting one square': 'Duas peças atacando uma casa',
    'Right. **One move, two threats.** The defender only saves one.':
      'Isso. **Um lance, duas ameaças.** O defensor só salva uma.',
    "It's **one move that creates two threats** at once. The defender can only answer one.":
      'É **um lance que cria duas ameaças** de uma vez. O defensor só consegue responder a uma.',
    'Your knight on e4 can **check the king and attack something valuable** from the same square. Find the move.':
      'Seu cavalo em e4 pode **dar xeque no rei e atacar algo valioso** da mesma casa. Encontre o lance.',
    'Look for a knight move that **checks the king on a6** and, from that same square, **hits the rook on e6**.':
      'Procure um lance de cavalo que **dê xeque no rei em a6** e, da mesma casa, **ataque a torre em e6**.',
    "**Nxe6.** The rook falls. **That's a double attack.**":
      '**Nxe6.** A torre cai. **Isso é um ataque duplo.**',
    '**Nc5+.** Check first. **The king has to move.**':
      '**Nc5+.** Primeiro o xeque. **O rei tem que se mover.**',
    'The king moved. **Now take what you were attacking.**':
      'O rei se moveu. **Agora capture o que você estava atacando.**',
    'Mate in two': 'Mate em dois',
    "Find **mate in 2**. What's White's first move?":
      'Encontre o **mate em 2**. Qual é o primeiro lance das brancas?',
    'Your knight on g5 already eyes h7. **What if your queen takes that pawn too?**':
      'Seu cavalo em g5 já mira h7. **E se sua dama também capturar esse peão?**',
    '**Qh8#.** Mate in two.': '**Qh8#.** Mate em dois.',
    '**Qxh7+.** One square for the king.': '**Qxh7+.** Uma casa para o rei.',
    'The king went to f8. **Your queen mates next move.**':
      'O rei foi para f8. **Sua dama dá mate no próximo lance.**',
    'Look for a knight move that **checks the king and takes away its best escape square**.':
      'Procure um lance de cavalo que **dê xeque no rei e tire a melhor casa de fuga dele**.',
    '**Qh1#.** Mate in two.': '**Qh1#.** Mate em dois.',
    '**Ne7+.** The king is pushed to the edge.':
      '**Ne7+.** O rei é empurrado para a borda.',
    'The king is on the h-file. **Your queen mates next move.**':
      'O rei está na coluna h. **Sua dama dá mate no próximo lance.**',
    Deflection: 'Desvio',
    '**Deflection** means...': '**Desvio** significa...',
    'Luring the king with a pawn': 'Atrair o rei com um peão',
    'Attacking through a blocker': 'Atacar através de uma peça no caminho',
    'Forcing a defender off its post': 'Tirar um defensor do seu posto à força',
    'Right. **Force the defender off its post**, then take what it was guarding.':
      'Isso. **Tire o defensor do seu posto à força** e depois capture o que ele protegia.',
    'Deflection **forces a defender away** from what it guards, usually with a check. Pawn bait is decoy. Through a blocker is x-ray.':
      'O desvio **afasta um defensor à força** do que ele protege, normalmente com um xeque. Isca de peão é isca. Através de uma peça no caminho é raio X.',
    "**Black to move.** Your queen stares at White's queen on d4, and **something guards d4**. Find the move.":
      '**Pretas jogam.** Sua dama mira a dama branca em d4, e **algo protege d4**. Encontre o lance.',
    "Find the check that **pulls away the one piece guarding d4**. It's a rook.":
      'Encontre o xeque que **tira a única peça que protege d4**. É uma torre.',
    '**Qxd4.** d4 lost its only guard. **The queen falls.**':
      '**Qxd4.** d4 perdeu o único defensor. **A dama cai.**',
    '**Re1+.** The rook on d1 has to take.': '**Re1+.** A torre em d1 tem que capturar.',
    'The d1 rook is gone from d4. **Take the queen.**':
      'A torre de d1 já não protege d4. **Capture a dama.**',
    Decoy: 'Isca',
    'A **decoy** move...': 'Um lance de **isca**...',
    'Offers bait while the real win happens elsewhere':
      'Oferece uma isca enquanto a vitória de verdade acontece em outro lugar',
    'Checks a defender off its square': 'Tira um defensor da sua casa com xeque',
    'Counts attackers and defenders': 'Conta atacantes e defensores',
    "Right. **Let them take the bait.** That's the point, not a mistake.":
      'Isso. **Deixe que mordam a isca.** Essa é a ideia, não um erro.',
    'A decoy **offers something tempting on purpose**. The real win happens elsewhere while they collect it.':
      'Uma isca **oferece algo tentador de propósito**. A vitória de verdade acontece em outro lugar enquanto o adversário a recolhe.',
    'Decoy pawn': 'Peão isca',
    'Which White move **only draws** instead of winning? **Tap it, or play it on the board.**':
      'Qual lance das brancas **só empata** em vez de vencer? **Toque nele ou jogue no tabuleiro.**',
    'Right. **a6.** bxa6 just trades your extra pawn away. **That pawn was never in danger.**':
      'Isso. **a6.** bxa6 simplesmente troca seu peão a mais. **Aquele peão nunca esteve em perigo.**',
    "It's **a6**. bxa6 trades the a-pawn off for nothing. **Leave it alone** and almost anything else wins.":
      'É **a6**. bxa6 troca o peão da coluna a por nada. **Deixe-o em paz** e quase qualquer outro lance vence.',
    'X-ray attack': 'Ataque em raio X',
    'An **x-ray attack** means...': 'Um **ataque em raio X** significa...',
    'Check from far away': 'Xeque de longe',
    'Rooks defending each other': 'Torres se defendendo',
    'Right. **The attack was already there, just blocked.** Force the blocker onto that square.':
      'Isso. **O ataque já estava lá, só bloqueado.** Force a peça que bloqueia a ir para essa casa.',
    'X-ray is an attack **already lined up behind a blocker**. A forcing move clears the way.':
      'Raio X é um ataque **já alinhado atrás de uma peça no caminho**. Um lance forçado abre o caminho.',
    "Your rook on b8 aims down the 8th rank, **blocked only by Black's rook**. Find White's best move.":
      'Sua torre em b8 mira pela 8ª fileira, **bloqueada só pela torre preta**. Encontre o melhor lance das brancas.',
    "Find a check that **forces Black's rook onto the square** your rook is already aiming at.":
      'Encontre um xeque que **obrigue a torre preta a ir para a casa** que sua torre já está mirando.',
    "**Rxe8#.** Black's rook stepped right into your rook's line. **Mate.**":
      '**Rxe8#.** A torre preta entrou direto na linha da sua torre. **Mate.**',
    '**Qe8+.** Black has one answer.': '**Qe8+.** As pretas têm uma única resposta.',
    'The rook took on e8. **Your rook on b8 is aiming right at it.**':
      'A torre capturou em e8. **Sua torre em b8 está mirando direto nela.**',
    'Rook mate': 'Mate de torre',
    'Rook mate technique: **kings face to face**, one square apart. What do you do?':
      'Técnica do mate de torre: **reis frente a frente**, com uma casa entre eles. O que você faz?',
    'Side check with the rook': 'Xeque lateral com a torre',
    'Step your king back': 'Recuar seu rei',
    'Trade the rook off': 'Trocar a torre',
    'Right. **The side check is what makes progress.** It pushes the king down a row.':
      'Isso. **O xeque lateral é o que faz progresso.** Ele empurra o rei uma fileira para baixo.',
    "Kings face to face means **side check**. That's what pushes the king down a row.":
      'Reis frente a frente significam **xeque lateral**. É isso que empurra o rei uma fileira para baixo.',
    "The enemy king **attacks your rook** while it's cutting off a line. What now?":
      'O rei inimigo **ataca sua torre** enquanto ela corta uma linha. E agora?',
    'Move it to another file': 'Levá-la para outra coluna',
    'Trade it off': 'Trocá-la',
    'Slide it to the far end of its line': 'Deslizá-la para a outra ponta da linha',
    "Right. **Same cut-off, zero risk.** The box doesn't move an inch.":
      'Isso. **O mesmo corte, risco zero.** A caixa não se mexe nem um centímetro.',
    'Slide it to the **far end of the same line**. Same cut-off, and the king never catches it.':
      'Deslize-a para a **outra ponta da mesma linha**. O mesmo corte, e o rei nunca a alcança.',
    Stalemate: 'Afogamento',
    'True or false: the lone king on the edge, **zero legal moves, not in check**, is a win.':
      'Verdadeiro ou falso: o rei sozinho na borda, **sem lances legais e sem estar em xeque**, é vitória.',
    "True. That's checkmate": 'Verdadeiro. É xeque-mate',
    "False. That's stalemate": 'Falso. É afogamento',
    'Right. **No check plus no moves is stalemate.** Leave the king a move until the mating one.':
      'Isso. **Sem xeque e sem lances é afogamento.** Deixe um lance para o rei até o lance do mate.',
    "It's **false**. Zero moves without check is **stalemate, a draw**. A won position, thrown away.":
      'É **falso**. Nenhum lance sem xeque é **afogamento, empate**. Uma posição ganha, jogada fora.',
    'Deliver the mate': 'Dê o mate',
    'Your king on b6, rook on g7, his king **boxed in on b8**. **Finish it.**':
      'Seu rei em b6, torre em g7, o rei dele **preso na caixa em b8**. **Termine.**',
    "The king's already boxed in on the back rank. **Your rook just needs to get onto that rank.**":
      'O rei já está preso na última fileira. **Sua torre só precisa chegar a essa fileira.**',
    "**Rg8#.** Check along the back rank, and your king covers the rest. **That's the technique.**":
      '**Rg8#.** Xeque pela última fileira, e seu rei cobre o resto. **Essa é a técnica.**',
    'Name the tactic': 'Dê nome à tática',
    "A forcing move makes a defender step **onto the exact square** another of your pieces was already attacking. What's it called?":
      'Um lance forçado faz um defensor ir **exatamente para a casa** que outra peça sua já estava atacando. Como se chama?',
    'Right. **X-ray.** The attack was already there, hidden behind the blocker.':
      'Isso. **Raio X.** O ataque já estava lá, escondido atrás da peça no caminho.',
    "It's **x-ray**. Your piece was **already lined up behind the blocker** the whole time.":
      'É **raio X**. Sua peça já estava **alinhada atrás da peça no caminho** o tempo todo.',
    'Test 2 passed': 'Teste 2 aprovado',
    '**Go finish Test 1** to graduate.': '**Termine o teste 1** para concluir o curso.',
    'Not quite': 'Ainda não',
    'You need **60%** to pass. **Run it back.**':
      'Você precisa de **60%** para passar. **Tente de novo.**',
    'Level 2 Graduate': 'Nível 2 concluído',
    '**Course 2 complete.** Tactics, endgames, the rook mate. All of it, on the board.':
      '**Curso 2 concluído.** Táticas, finais, o mate de torre. Tudo isso, no tabuleiro.',
  },
  'l3-d1-removing-the-defender': {
    'Removing the Defender': 'Eliminação do defensor',
    'Lesson complete.': 'Lição concluída.',
    'The piece defending the prize is rarely safe itself. **Deal with it first.**':
      'A peça que defende o prêmio raramente está segura. **Cuide dela primeiro.**',
    'Removing the defender': 'Eliminação do defensor',
    "Before you grab the prize, check **who's guarding it**. Deal with the defender first. **The prize isn't going anywhere.**":
      'Antes de pegar o prêmio, veja **quem o protege**. Cuide do defensor primeiro. **O prêmio não vai sair daí.**',
    Start: 'Começar',
    '**Bb5+.** Check on the diagonal. **Whatever answers it stops guarding something.**':
      '**Bb5+.** Xeque na diagonal. **Seja qual for a resposta, ela deixa de proteger algo.**',
    'He answered the check. **Now find what is loose.**':
      'Ele respondeu ao xeque. **Agora encontre o que ficou solto.**',
    '**Something is loose now.** Take it.':
      '**Agora algo ficou solto.** Capture.',
    'Not that. **Find the piece with no guard.**':
      'Não é isso. **Encontre a peça sem proteção.**',
    '**Take what blocked the check.**': '**Capture o que bloqueou o xeque.**',
    '**That works too.** The check forced White to give up a guard, and **the material fell.**':
      '**Isso também funciona.** O xeque obrigou as brancas a abrir mão de um defensor, e **o material caiu.**',
    'Worked example': 'Exemplo comentado',
    "Watch this one first. **White's king is the only defender of the rook on e1.** Hit the king with check, and **the rook loses its guard.** Follow the arrow.":
      'Veja este primeiro. **O rei branco é o único defensor da torre em e1.** Dê xeque no rei, e **a torre perde a proteção.** Siga a seta.',
    DEFENDER: 'DEFENSOR',
    PRIZE: 'PRÊMIO',
    ATTACKER: 'ATACANTE',
    CHECK: 'XEQUE',
    '**Rxe1+ Kxe1** just trades rooks. **Hit the defender instead**, and the rook falls with nothing traded.':
      '**Rxe1+ Kxe1** só troca as torres. **Ataque o defensor**, e a torre cai sem troca nenhuma.',
    "Look at what defends White's rook on e1. **Then look at what you can throw at it.**":
      'Veja o que defende a torre branca em e1. **Depois veja o que você pode jogar contra ele.**',
    'Not that. **Follow the arrow: Bxg2+.**':
      'Não é isso. **Siga a seta: Bxg2+.**',
    '**Bxg2+.**': '**Bxg2+.**',
    'The king took the bishop. **e1 has no guard now.**':
      'O rei capturou o bispo. **Agora e1 está sem proteção.**',
    '**Nothing guards e1.** Take it.': '**Nada protege e1.** Capture.',
    'Not that. **Take the rook.**': 'Isso não. **Capture a torre.**',
    '**Rook takes on e1.**': '**A torre captura em e1.**',
    'PRIZE!': 'PRÊMIO!',
    '**Bxg2+.** The king is the only thing guarding the rook on e1. **Now it has to move.**':
      '**Bxg2+.** O rei é a única coisa protegendo a torre em e1. **Agora ele precisa se mexer.**',
    "**A whole rook.** The king was the rook's only defender. **Chase the defender away, then take the prize.** Your turn from here.":
      '**Uma torre inteira.** O rei era o único defensor da torre. **Afaste o defensor e depois pegue o prêmio.** Daqui em diante é com você.',
    'Pull the first thread': 'Puxe o primeiro fio',
    '**White to move.** Win material.': '**Brancas jogam.** Ganhe material.',
    'One knight guards the bishop. **The other knight guards that knight.** Pull the first thread.':
      'Um cavalo protege o bispo. **O outro cavalo protege esse cavalo.** Puxe o primeiro fio.',
    'Not that. **A chain of defenders on the queenside.** Pull the first thread.':
      'Não é isso. **Uma corrente de defensores na ala da dama.** Puxe o primeiro fio.',
    '**Nxb4.**': '**Nxb4.**',
    'He took back with the c6 knight. **Look at what it stopped guarding.**':
      'Ele recapturou com o cavalo de c6. **Veja o que ele deixou de proteger.**',
    '**Nothing guards e7 now.**': '**Agora nada protege e7.**',
    'Not that. **The knight on e7 is loose.**':
      'Não é isso. **O cavalo em e7 está solto.**',
    '**Rook takes on e7.**': '**A torre captura em e7.**',
    '**Nxb4.** If the c6 knight takes back, **it stops guarding e7.**':
      '**Nxb4.** Se o cavalo de c6 recapturar, **ele deixa de proteger e7.**',
    "**Bishop and knight for one knight.** If he hadn't taken back, **you'd still have the bishop for free.**":
      '**Bispo e cavalo por um cavalo.** Se ele não tivesse recapturado, **você ainda teria o bispo de graça.**',
    'Not that. **One knight guards the bishop, the other guards that knight.** Pull the first thread.':
      'Não é isso. **Um cavalo protege o bispo, o outro protege esse cavalo.** Puxe o primeiro fio.',
    'Win the queen': 'Ganhe a dama',
    '**White to move.** Win the queen.': '**Brancas jogam.** Ganhe a dama.',
    '**Qxf8+ is a straight queen trade.** Nothing extra. Find what guards f8 and move that first.':
      '**Qxf8+ é só uma troca de damas.** Nada a mais. Encontre o que protege f8 e mova isso primeiro.',
    "Something guards Black's queen right now. **Move that something, not your queen.**":
      'Algo protege a dama preta agora. **Mova esse algo, não a sua dama.**',
    "Not that. **Something guards Black's queen.** Move that, not your queen.":
      'Não é isso. **Algo protege a dama preta.** Mova isso, não a sua dama.',
    '**Bh7+.**': '**Bh7+.**',
    'The king moved. **f8 has no guard.**':
      'O rei se mexeu. **f8 está sem proteção.**',
    '**Nothing guards f8 now.**': '**Agora nada protege f8.**',
    'Not that. **Take the queen.**': 'Não é isso. **Capture a dama.**',
    '**Queen takes on f8.**': '**A dama captura em f8.**',
    '**Bh7+.** The king was the only guard on f8. **Takes the bishop or steps aside, f8 is left alone.**':
      '**Bh7+.** O rei era o único protetor de f8. **Capturando o bispo ou saindo do lugar, f8 fica sozinho.**',
    '**A free queen.** One check pulled the guard off its post.':
      '**Uma dama de graça.** Um xeque tirou o defensor do posto.',
    "Not that. **Something guards Black's queen right now.** Move that something, not your queen.":
      'Não é isso. **Algo protege a dama preta agora.** Mova esse algo, não a sua dama.',
    'Give something first': 'Primeiro entregue algo',
    "**White to move.** Win the queen. **You'll have to give something up first.**":
      '**Brancas jogam.** Ganhe a dama. **Você vai ter que entregar algo primeiro.**',
    '**Qxd5 Rxd5** is just a queen trade, and Black stays 2 pawns up. **The rook on d8 is the only defender.** Remove it first.':
      '**Qxd5 Rxd5** é só uma troca de damas, e as pretas continuam com 2 peões a mais. **A torre em d8 é a única defensora.** Elimine-a primeiro.',
    "The rook on d8 is the queen's only defender. **Make it leave, even at a cost.**":
      'A torre em d8 é a única defensora da dama. **Faça-a sair, mesmo que custe algo.**',
    "Not that. **The rook on d8 is the queen's only defender.** Remove it first.":
      'Não é isso. **A torre em d8 é a única defensora da dama.** Elimine-a primeiro.',
    '**Rc8+.**': '**Rc8+.**',
    'He took with the rook. **d5 has no defender now.**':
      'Ele capturou com a torre. **Agora d5 está sem defensor.**',
    '**Nothing guards d5 now.**': '**Agora nada protege d5.**',
    '**Queen takes on d5.**': '**A dama captura em d5.**',
    "**Rc8+.** You offer the rook. **The only piece that can take it is the queen's defender.**":
      '**Rc8+.** Você oferece a torre. **A única peça que pode capturá-la é a defensora da dama.**',
    '**Rook for a queen.** Ka7 instead drops the d8 rook to Rxd8. **Either way, the defender pays.**':
      '**Torre por dama.** Se Ka7, a torre de d8 cai com Rxd8. **De qualquer jeito, o defensor paga.**',
    "Not that. **The rook on d8 is the queen's only defender.** Remove it first, even at a cost.":
      'Não é isso. **A torre em d8 é a única defensora da dama.** Elimine-a primeiro, mesmo que custe algo.',
    'The forced win': 'A vitória forçada',
    '**White to move.** Find the forced win.':
      '**Brancas jogam.** Encontre a vitória forçada.',
    "Queen trade again. **Same mistake as before, different position.** Your rook can do something the queen can't.":
      'Troca de damas de novo. **Mesmo erro de antes, posição diferente.** Sua torre pode fazer algo que a dama não pode.',
    "**Something only the rook can do here.** The queen can't.":
      '**Algo que só a torre pode fazer aqui.** A dama não pode.',
    'NO ESCAPE': 'SEM FUGA',
    "Not that. **Something only the rook can do here.** The queen can't.":
      'Não é isso. **Algo que só a torre pode fazer aqui.** A dama não pode.',
    '**Rh8+.**': '**Rh8+.**',
    'He had to take. **The king just left f8 alone.**':
      'Ele teve que capturar. **O rei acabou de deixar f8 sozinho.**',
    '**Take the queen, with check.**': '**Capture a dama, com xeque.**',
    '**Rh8+.** No escape square, nothing to block. **Kxh8 is forced.**':
      '**Rh8+.** Nenhuma casa de fuga, nada para bloquear. **Kxh8 é forçado.**',
    '**Qxf8+, and White is winning.** Same idea as the third puzzle. **This time Black had no choice at all.**':
      '**Qxf8+, e as brancas estão ganhando.** Mesma ideia do terceiro problema. **Desta vez as pretas não tinham escolha nenhuma.**',
    'Real example 1': 'Exemplo real 1',
    'Now the real ones': 'Agora os de verdade',
    'Real positions now. **No labels, no arrows.** Find the defender yourself, then take the prize.':
      'Agora posições reais. **Sem rótulos, sem setas.** Encontre o defensor sozinho e depois pegue o prêmio.',
    "Let's go": 'Vamos lá',
    '**Rxb4 Bxb4** and your rook is gone. **The bishop guards b4.** Deal with it first.':
      '**Rxb4 Bxb4** e sua torre se foi. **O bispo protege b4.** Cuide dele primeiro.',
    'The knight on b4 has one guard: **the bishop on e7.**':
      'O cavalo em b4 tem um protetor: **o bispo em e7.**',
    'Not that. **What guards the knight on b4?**':
      'Não é isso. **O que protege o cavalo em b4?**',
    '**Rxe7.**': '**Rxe7.**',
    'He took back. **b4 has no guard now.**':
      'Ele recapturou. **Agora b4 está sem proteção.**',
    '**Nothing guards b4 now.**': '**Agora nada protege b4.**',
    'Not that. **Take the knight.**': 'Não é isso. **Capture o cavalo.**',
    '**Rook takes on b4.**': '**A torre captura em b4.**',
    '**Rxe7.** You give a rook for the bishop. **The knight on b4 just lost its only guard.**':
      '**Rxe7.** Você dá uma torre pelo bispo. **O cavalo em b4 acabou de perder seu único protetor.**',
    '**Bishop and knight for one rook.** Removing the defender cost you something. **You still came out ahead.**':
      '**Bispo e cavalo por uma torre.** Eliminar o defensor custou algo. **Mesmo assim você saiu na frente.**',
    'Real example 2': 'Exemplo real 2',
    '**Nxa7+** wins too. Here, look at **what guards the rook on f7.**':
      '**Nxa7+** também ganha. Aqui, veja **o que protege a torre em f7.**',
    'The rook on f7 has one guard: **the knight on d6.**':
      'A torre em f7 tem um protetor: **o cavalo em d6.**',
    'Not that. **What guards the rook on f7?**':
      'Não é isso. **O que protege a torre em f7?**',
    '**Rxd6.**': '**Rxd6.**',
    'He took back. **Nothing guards f7 now.**':
      'Ele recapturou. **Agora nada protege f7.**',
    '**Nothing guards f7 now.** Take it.':
      '**Agora nada protege f7.** Capture.',
    'Not that. **Take the rook on f7.**':
      'Não é isso. **Capture a torre em f7.**',
    '**Qxf7.**': '**Qxf7.**',
    '**Rxd6.** The knight was the only guard of f7.':
      '**Rxd6.** O cavalo era o único protetor de f7.',
    '**Knight and rook for your rook.** Remove the guard, then **take what it guarded.**':
      '**Cavalo e torre pela sua torre.** Elimine o protetor e depois **capture o que ele protegia.**',
  },
  'l3-d2-bodens-mate': {
    "Boden's Mate": 'Mate de Boden',
    'Lesson complete.': 'Lição concluída.',
    'Two bishops on crossing diagonals can trap a king completely. **Sometimes they need a sacrifice to clear the last square first.**':
      'Dois bispos em diagonais cruzadas podem prender um rei por completo. **Às vezes eles precisam de um sacrifício para liberar a última casa antes.**',
    "Boden's mate": 'Mate de Boden',
    'Two bishops on crossing diagonals can box a king in. **Its own pieces block the rest.** Spot the box, then find the move that closes it.':
      'Dois bispos em diagonais cruzadas podem encurralar um rei. **As próprias peças dele bloqueiam o resto.** Encontre a caixa e depois o lance que a fecha.',
    Start: 'Começar',
    'Worked example': 'Exemplo comentado',
    "Watch this one first. **The bishop on d3 covers b1 and c2.** White's own knight and rook block d1 and d2. Check from a3 with the other bishop, and **the king has nowhere to go.** Follow the arrow.":
      'Veja este primeiro. **O bispo em d3 cobre b1 e c2.** O próprio cavalo e a torre das brancas bloqueiam d1 e d2. Dê xeque de a3 com o outro bispo, e **o rei não tem para onde ir.** Siga a seta.',
    KING: 'REI',
    BOX: 'CAIXA',
    COVERED: 'COBERTA',
    BLOCKED: 'BLOQUEADO',
    ATTACKER: 'ATACANTE',
    'Follow the arrow: **bishop to a3.**': 'Siga a seta: **bispo para a3.**',
    'Not that. **Follow the arrow: Ba3#.**':
      'Não é isso. **Siga a seta: Ba3#.**',
    '**Ba3#.**': '**Ba3#.**',
    "**Ba3#.** One bishop seals the escape squares, the other gives check. **That's Boden's mate.** Your turn from here.":
      '**Ba3#.** Um bispo fecha as casas de fuga, o outro dá xeque. **Isso é o mate de Boden.** Daqui em diante é com você.',
    'Mate in 1': 'Mate em 1',
    '**Black to move.** Find mate in 1.':
      '**Pretas jogam.** Encontre o mate em 1.',
    '**Bxd2+** is check, not mate. **Kxd2** gets out.':
      '**Bxd2+** é xeque, não mate. **Kxd2** escapa.',
    'Your bishops already box the king in. **The finishing piece does not have to be a bishop.**':
      'Seus bispos já encurralam o rei. **A peça que finaliza não precisa ser um bispo.**',
    'Not mate. **The bishops do the boxing.** Something else can give the check.':
      'Não é mate. **Os bispos fazem o cerco.** Outra peça pode dar o xeque.',
    '**Qxa3#.**': '**Qxa3#.**',
    '**Qxa3#.** The f5 bishop covers b1 and c2. **The queen just delivers the check.** Same box, different finisher.':
      '**Qxa3#.** O bispo de f5 cobre b1 e c2. **A dama só dá o xeque.** Mesma caixa, outra peça finalizando.',
    'Not mate. **Your bishops already cover the escape squares.** Something else can give the check.':
      'Não é mate. **Seus bispos já cobrem as casas de fuga.** Outra peça pode dar o xeque.',
    'Mate in 2': 'Mate em 2',
    '**White to move.** Find mate in 2.':
      '**Brancas jogam.** Encontre o mate em 2.',
    'Your f1 bishop wants **a6**. The b7 pawn guards it. **Remove the guard, even at a cost.**':
      'Seu bispo de f1 quer ir para **a6**. O peão de b7 protege essa casa. **Elimine o protetor, mesmo que custe algo.**',
    GUARD: 'PROTETOR',
    PRIZE: 'PRÊMIO',
    'No mate there. **The b7 pawn is the only thing stopping mate.**':
      'Não há mate aí. **O peão de b7 é a única coisa que impede o mate.**',
    '**Rxc6+.**': '**Rxc6+.**',
    'Forced. **a6 is open now.**': 'Forçado. **Agora a6 está livre.**',
    '**Your f1 bishop can reach a6.**': '**Seu bispo de f1 pode chegar a a6.**',
    'Not that. **Bishop to a6.**': 'Não é isso. **Bispo para a6.**',
    '**Ba6#.**': '**Ba6#.**',
    '**Rxc6+.** bxc6 is the only legal reply. **That pulls the pawn off b7.**':
      '**Rxc6+.** bxc6 é a única resposta legal. **Isso tira o peão de b7.**',
    '**Ba6#.** The g3 bishop covers c7 and b8, the a6 bishop gives check. **A rook for mate.**':
      '**Ba6#.** O bispo de g3 cobre c7 e b8, o bispo de a6 dá xeque. **Uma torre pelo mate.**',
    'No mate there. **Something guards the square your bishop needs.**':
      'Não há mate aí. **Algo protege a casa de que seu bispo precisa.**',
    'Same square as before: **a6**, guarded by b7. **This time the queen opens it.**':
      'Mesma casa de antes: **a6**, protegida por b7. **Desta vez quem a abre é a dama.**',
    'No mate there. **Your queen can force open the square your bishop needs.**':
      'Não há mate aí. **Sua dama pode forçar a abertura da casa de que seu bispo precisa.**',
    '**Qxc6+.**': '**Qxc6+.**',
    'Forced again. **a6 is open.**': 'Forçado de novo. **a6 está livre.**',
    '**Your e2 bishop can reach a6.**': '**Seu bispo de e2 pode chegar a a6.**',
    '**Qxc6+.** The queen goes. bxc6 is forced.':
      '**Qxc6+.** A dama se vai. bxc6 é forçado.',
    "**Ba6#.** The f4 bishop covers c7 and b8. **That's the textbook Boden's mate, queen sacrifice and all.**":
      '**Ba6#.** O bispo de f4 cobre c7 e b8. **Esse é o mate de Boden clássico, com sacrifício de dama e tudo.**',
    '**Black to move.** Find mate in 2.':
      '**Pretas jogam.** Encontre o mate em 2.',
    'The first puzzle, with one change: **a pawn on b2.** Get it off that square.':
      'O primeiro problema, com uma mudança: **um peão em b2.** Tire-o dessa casa.',
    'IN THE WAY': 'NO CAMINHO',
    'No mate yet. **Same idea as the first puzzle.** The b2 pawn is in the way.':
      'Ainda não é mate. **Mesma ideia do primeiro problema.** O peão de b2 está no caminho.',
    '**Rxc3+.**': '**Rxc3+.**',
    'Forced. **b2 is empty now.**': 'Forçado. **Agora b2 está vazia.**',
    '**Same finish as the first puzzle.**':
      '**Mesmo final do primeiro problema.**',
    'Not that. **Bishop to a3.**': 'Não é isso. **Bispo para a3.**',
    '**Rxc3+.** bxc3 is the only reply. **The pawn leaves b2.**':
      '**Rxc3+.** bxc3 é a única resposta. **O peão sai de b2.**',
    '**Ba3#.** Same finish as the first puzzle. **You just had to pay a rook to get there.**':
      '**Ba3#.** Mesmo final do primeiro problema. **Você só teve que pagar uma torre para chegar lá.**',
    'No mate yet. **Same idea as the first puzzle.** Something is in the way.':
      'Ainda não é mate. **Mesma ideia do primeiro problema.** Tem algo no caminho.',
    'Bonus: forced mate': 'Bônus: mate forçado',
    "**White to move.** Find the forced mate. **Fair warning: this one's long.**":
      '**Brancas jogam.** Encontre o mate forçado. **Já aviso: este é longo.**',
    'Bonus round': 'Rodada bônus',
    'One more, for the strongest players. **Optional, and long.** It does not count toward the lesson.':
      'Mais um, para os jogadores mais fortes. **Opcional, e longo.** Não conta para a lição.',
    "I'm in": 'Estou dentro',
    'Your rook can **force the position open.** Start with a check.':
      'Sua torre pode **forçar a abertura da posição.** Comece com um xeque.',
    'Not the start. **Find the check that forces it open.**':
      'Não é esse o começo. **Encontre o xeque que força a abertura.**',
    '**Rxe6+.**': '**Rxe6+.**',
    'He took the rook. **Now the light squares around his king are open.**':
      'Ele capturou a torre. **Agora as casas claras em volta do rei dele estão abertas.**',
    '**Check from h5.**': '**Xeque de h5.**',
    'Not that. **Queen check.**': 'Não é isso. **Xeque de dama.**',
    '**Qh5+.**': '**Qh5+.**',
    'g6. **His only move.**': 'g6. **O único lance dele.**',
    '**Take on g6, with check.**':
      '**Capture em g6, com xeque.**',
    'Not that. **Take on g6.**':
      'Não é isso. **Capture em g6.**',
    '**Bxg6+.**': '**Bxg6+.**',
    'hxg6. **Forced again.**': 'hxg6. **Forçado de novo.**',
    '**Mate on g6.**': '**Mate em g6.**',
    'Not that. **Take back on g6.**':
      'Não é isso. **Recapture em g6.**',
    '**Qxg6#.**': '**Qxg6#.**',
    '**Rxe6+.** Every reply loses by force.':
      '**Rxe6+.** Toda resposta perde à força.',
    '**Sacrifice on g6, with check.** The king loses its last cover.':
      '**Sacrifício em g6, com xeque.** O rei perde a última proteção.',
    '**Qxg6#.** Rook, then bishop, given up to open the king. **Every Black move was forced.**':
      '**Qxg6#.** Torre e depois bispo, entregues para abrir o rei. **Todo lance das pretas foi forçado.**',
    '**Your other piece aimed at g6 takes it. Mate.**':
      '**Sua outra peça que mira g6 captura. Mate.**',
    '**Bxg6#.** Rook, then queen, given up to open the king. **Every Black move was forced.**':
      '**Bxg6#.** Torre e depois dama, entregues para abrir o rei. **Todo lance das pretas foi forçado.**',
  },
  'l3-d3-lucena': {
    'Lucena Position': 'Posição de Lucena',
    'Lesson complete.': 'Lição concluída.',
    'When your king needs to step aside for the pawn, **build the bridge first.** Your rook on the 4th rank blocks every check the defense has left.':
      'Quando seu rei precisa sair da frente do peão, **construa a ponte primeiro.** Sua torre na 4ª fileira bloqueia todos os xeques que a defesa ainda tem.',
    'Building the Bridge': 'Construindo a ponte',
    'Lucena position': 'Posição de Lucena',
    "When your king steps aside for the pawn, the other rook checks you the whole way. **The fix: put your rook on the 4th rank first, so it blocks every check.** That's building the bridge.":
      'Quando seu rei sai da frente do peão, a outra torre dá xeque o caminho todo. **A solução: coloque sua torre na 4ª fileira antes, para bloquear todos os xeques.** Isso é construir a ponte.',
    Start: 'Começar',
    'Learn it: the textbook line': 'Aprenda: a linha clássica',
    "Your king already reached the queening square. **Now it has to get out of the pawn's way.** Play each move on the board or tap it here.":
      'Seu rei já chegou à casa de promoção. **Agora ele precisa sair do caminho do peão.** Jogue cada lance no tabuleiro ou toque nele aqui.',
    CHECK: 'XEQUE',
    BRIDGE: 'PONTE',
    QUEEN: 'DAMA',
    'Follow the arrow: **Rd1+.**': 'Siga a seta: **Rd1+.**',
    'Ke7. **The king steps away from the wall.**':
      'Ke7. **O rei se afasta da parede.**',
    'Follow the arrow: **Rd4.**': 'Siga a seta: **Rd4.**',
    "Ra1. **Black's rook gets ready to check from behind.**":
      'Ra1. **A torre preta se prepara para dar xeque por trás.**',
    'Follow the arrow: **Kc7.**': 'Siga a seta: **Kc7.**',
    'Rc1+. **The king is on the c-file, so the rook checks from there.**':
      'Rc1+. **O rei está na coluna c, então a torre dá xeque por ali.**',
    'Follow the arrow: **Kb6.**': 'Siga a seta: **Kb6.**',
    'Rb1+. **Same trick:** the rook switches to whatever file the king stands on.':
      'Rb1+. **Mesmo truque:** a torre muda para a coluna em que o rei estiver.',
    'Follow the arrow: **Kc6.**': 'Siga a seta: **Kc6.**',
    'Rc1+. Check again.': 'Rc1+. Xeque de novo.',
    'Follow the arrow: **Kb5.**': 'Siga a seta: **Kb5.**',
    "Rb1+. **Every time the king comes close, the rook checks from behind.** That's what the bridge is for.":
      'Rb1+. **Toda vez que o rei se aproxima, a torre dá xeque por trás.** É para isso que serve a ponte.',
    'Follow the arrow: **Rb4.**': 'Siga a seta: **Rb4.**',
    'Rg1. **No check left to give.** Whatever Black tries here changes nothing.':
      'Rg1. **Não sobrou xeque para dar.** O que quer que as pretas tentem aqui, nada muda.',
    'Follow the arrow: **b8=Q.**': 'Siga a seta: **b8=Q.**',
    '**Rd1+.** The rook takes the d-file. **That whole file is a wall** the king cannot stand on.':
      '**Rd1+.** A torre toma a coluna d. **A coluna inteira é uma parede** onde o rei não pode ficar.',
    '**Rd4.** The key regroup. **The rook heads for the 4th rank**, where the bridge gets built later.':
      '**Rd4.** O reagrupamento-chave. **A torre vai para a 4ª fileira**, onde a ponte será construída depois.',
    "**Kc7.** The king steps out beside the pawn, **onto a file Black's rook can reach.**":
      '**Kc7.** O rei sai para o lado do peão, **para uma coluna que a torre preta alcança.**',
    '**Kb6.** Out of check, still close to the pawn.':
      '**Kb6.** Fora do xeque, ainda perto do peão.',
    '**Kc6.** Still working toward the pawn.':
      '**Kc6.** Continua indo em direção ao peão.',
    '**Kb5.** One more step.': '**Kb5.** Mais um passo.',
    '**Rb4.** The bridge. **Your rook stands between his rook and your king**, so the checks are over.':
      '**Rb4.** A ponte. **Sua torre fica entre a torre dele e o seu rei**, então os xeques acabaram.',
    '**b8=Q.** The pawn promotes and White is winning. **Rook to the 4th rank, king steps out, every check runs into the bridge.**':
      '**b8=Q.** O peão é promovido e as brancas estão ganhando. **Torre na 4ª fileira, rei sai do caminho, todo xeque esbarra na ponte.**',
    "We're learning this exact technique first. **Follow it through once**, then you try it yourself.":
      'Primeiro vamos aprender exatamente esta técnica. **Acompanhe uma vez até o fim**, depois você tenta sozinho.',
    'Now you try it': 'Agora tente você',
    '**Same position. You play the whole line.** Stuck? Hit **Hint**.':
      '**Mesma posição. Você joga a linha inteira.** Travou? Toque em **Dica**.',
    'Your turn': 'Sua vez',
    'Same position, the whole line, **on your own.** Black answers the same way. **Stuck? Hit Hint.**':
      'Mesma posição, a linha inteira, **sozinho.** As pretas respondem do mesmo jeito. **Travou? Toque em Dica.**',
    "Let's go": 'Vamos lá',
    '**Check from the d-file.** Cut the king off.':
      '**Xeque pela coluna d.** Corte o rei.',
    NEXT: 'PRÓXIMA',
    '**Rook to the 4th rank.** The bridge gets built there later.':
      '**Torre para a 4ª fileira.** A ponte será construída ali depois.',
    '**The king steps out beside the pawn.**':
      '**O rei sai para o lado do peão.**',
    '**Out of check, staying close to the pawn.**':
      '**Fora do xeque, ficando perto do peão.**',
    '**Out of check again.**': '**Fora do xeque de novo.**',
    '**One more step, toward your rook.**':
      '**Mais um passo, em direção à sua torre.**',
    '**Build the bridge.** Block the check with the rook.':
      '**Construa a ponte.** Bloqueie o xeque com a torre.',
    '**Promote.**': '**Promova.**',
    '**Rb4.** The bridge. **No more checks.**':
      '**Rb4.** A ponte. **Chega de xeques.**',
    '**b8=Q.** The whole Lucena, on your own. **Rook to the 4th rank, king steps out, the bridge stops the checks.**':
      '**b8=Q.** A Lucena inteira, sozinho. **Torre na 4ª fileira, rei sai do caminho, a ponte para os xeques.**',
    'Not this line. **Think back to the moves you just played.**':
      'Não é essa linha. **Lembre-se dos lances que você acabou de jogar.**',
  },
  'l3-d4-good-bad-bishop': {
    'Good Bishop vs. Bad Bishop': 'Bispo bom vs. bispo ruim',
    'Lesson complete.': 'Lição concluída.',
    'A bishop is only as good as the diagonal its own pawns leave open. **Count the squares, not just the piece.**':
      'Um bispo só vale o que vale a diagonal que os próprios peões deixam aberta. **Conte as casas, não só a peça.**',
    'Good vs. Bad Bishop': 'Bispo bom vs. bispo ruim',
    'Good bishop, bad bishop': 'Bispo bom, bispo ruim',
    "A bishop's value isn't fixed. **It depends on whether its own pawns block its diagonals or leave them open.**":
      'O valor de um bispo não é fixo. **Depende de os próprios peões bloquearem ou deixarem abertas as suas diagonais.**',
    Start: 'Começar',
    "Same color bishops, different jobs. **White's bishop on c1 is stuck behind its own pawns: one square, d2.** Black's on d6 sits outside its pawns, **9 squares, including h2 next to White's king.** It's never about the bishop. **It's about whether its own pawns let it work.**":
      'Bispos da mesma cor, trabalhos diferentes. **O bispo branco em c1 está preso atrás dos próprios peões: uma casa, d2.** O preto em d6 fica fora dos seus peões, **9 casas, incluindo h2, ao lado do rei branco.** Nunca é sobre o bispo. **É sobre os próprios peões deixarem ele trabalhar.**',
    GOOD: 'BOM',
    BAD: 'RUIM',
    BLOCKS: 'BLOQUEIA',
    'Which bishop is better?': 'Qual bispo é melhor?',
    "Two bishops, two diagonals. **Which one's actually earning its keep:** White's on d3, or Black's still at home on c8?":
      'Dois bispos, duas diagonais. **Qual deles está realmente fazendo por merecer:** o branco em d3 ou o preto ainda em casa, em c8?',
    "White's bishop": 'O bispo branco',
    "Black's bishop": 'O bispo preto',
    "Right. **White's bishop reaches 10 squares, all the way to h7 next to Black's king.** Black's is boxed in on c8 by its own pawns on b7 and e6: **one square.**":
      'Certo. **O bispo branco alcança 10 casas, até h7, ao lado do rei preto.** O preto está preso em c8 pelos próprios peões em b7 e e6: **uma casa.**',
    "Not this one. **Count how far each diagonal really goes.** White's bishop reaches 10 squares, up to h7 next to Black's king. Black's reaches one, d7, boxed in by its own pawns on b7 and e6.":
      'Não é esse. **Conte até onde cada diagonal realmente vai.** O bispo branco alcança 10 casas, até h7, ao lado do rei preto. O preto alcança uma, d7, preso pelos próprios peões em b7 e e6.',
    "Same question, different position. These bishops run on different colors, so **judge each one by its own pawns.** Which one is working: White's on d2, or Black's on f5?":
      'Mesma pergunta, posição diferente. Estes bispos andam em cores diferentes, então **julgue cada um pelos próprios peões.** Qual deles está trabalhando: o branco em d2 ou o preto em f5?',
    "Right. **Black's bishop sits outside its pawns and reaches 7 squares**, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: **two squares, both useless.**":
      'Certo. **O bispo preto fica fora dos seus peões e alcança 7 casas**, pela grande diagonal até b1. O branco está espremido pelo próprio rei em e3 e pelo peão em c3: **duas casas, ambas inúteis.**',
    "Not this time. **Count the squares, don't assume.** Black's bishop reaches 7, down the long diagonal to b1. White's is squeezed by its own king on e3 and pawn on c3: two squares.":
      'Desta vez não. **Conte as casas, não suponha.** O bispo preto alcança 7, pela grande diagonal até b1. O branco está espremido pelo próprio rei em e3 e pelo peão em c3: duas casas.',
    'Fix the bad bishop': 'Conserte o bispo ruim',
    '**Black to move.** The bishop on c8 is doing nothing. **Find the 3-move plan that makes it a good bishop.**':
      '**Pretas jogam.** O bispo em c8 não está fazendo nada. **Encontre o plano de 3 lances que o transforma em um bispo bom.**',
    'Now fix it': 'Agora conserte',
    "You can spot a bad bishop. **Now's the time to fix one and find the plan.** Two positions, both count.":
      'Você já reconhece um bispo ruim. **Agora é hora de consertar um e encontrar o plano.** Duas posições, as duas contam.',
    "Let's go": 'Vamos lá',
    'First stop: **d7.**': 'Primeira parada: **d7.**',
    'NEXT STOP': 'PRÓXIMA PARADA',
    'Not part of the plan. **First stop: d7.**':
      'Isso não faz parte do plano. **Primeira parada: d7.**',
    '**Bd7.**': '**Bd7.**',
    'Next stop: **e8.**': 'Próxima parada: **e8.**',
    'Not part of the plan. **Next stop: e8.**':
      'Isso não faz parte do plano. **Próxima parada: e8.**',
    '**Be8.**': '**Be8.**',
    'Last stop: **g6.**': 'Última parada: **g6.**',
    'Not part of the plan. **Last stop: g6.**':
      'Isso não faz parte do plano. **Última parada: g6.**',
    '**Bg6.**': '**Bg6.**',
    '**Bd7.** Step one. Off c8, out from behind the pawns.':
      '**Bd7.** Primeiro passo. Sai de c8, de trás dos peões.',
    '**Be8.** Step two. Looks strange. **It clears the way to swing out to the kingside.**':
      '**Be8.** Segundo passo. Parece estranho. **Ele abre caminho para ir para a ala do rei.**',
    '**Bg6.** From here the bishop finally has a real diagonal, all the way to b1. **Same piece, different job.**':
      '**Bg6.** Daqui o bispo finalmente tem uma diagonal de verdade, até b1. **Mesma peça, outro trabalho.**',
    'Not part of the plan. **The bishop needs three moves to reach a good diagonal.**':
      'Isso não faz parte do plano. **O bispo precisa de três lances para chegar a uma boa diagonal.**',
    'Make it dangerous': 'Torne-o perigoso',
    '**White to move.** Your bishop on b3 only bites into its own pawn chain. **Find the move that makes it dangerous.**':
      '**Brancas jogam.** Seu bispo em b3 só morde a própria cadeia de peões. **Encontre o lance que o torna perigoso.**',
    'The diagonal to **h7** opens the moment your queen leaves d3.':
      'A diagonal para **h7** se abre no momento em que sua dama sai de d3.',
    TARGET: 'ALVO',
    "That doesn't change what the bishop's doing. **It needs the diagonal your queen is standing on.**":
      'Isso não muda o que o bispo está fazendo. **Ele precisa da diagonal onde está a sua dama.**',
    '**Bc2.**': '**Bc2.**',
    'Qh7#?': 'Qh7#?',
    '**Bc2.** Quiet, and dangerous. **The threat is Qh7#**: the queen leaves d3, the diagonal opens, and the king cannot take on h7. Black has to answer with f5 or f6.':
      '**Bc2.** Silencioso e perigoso. **A ameaça é Qh7#**: a dama sai de d3, a diagonal se abre e o rei não pode capturar em h7. As pretas precisam responder com f5 ou f6.',
  },
  'l3-d5-sicilian-dragon': {
    'Sicilian Defense: Dragon': 'Defesa Siciliana: Dragão',
    'Lesson complete.': 'Lição concluída.',
    "The Sicilian is Black's most popular answer to 1.e4, and the Dragon is one of its sharpest forms. **Opposite-side castling means both kings are racing, not hiding.**":
      'A Siciliana é a resposta mais popular das pretas a 1.e4, e o Dragão é uma de suas formas mais agudas. **Roques em lados opostos significam que os dois reis estão correndo, não se escondendo.**',
    'Sicilian Dragon': 'Siciliana Dragão',
    'Sicilian Defense': 'Defesa Siciliana',
    'The Sicilian is the most popular answer to 1.e4, at every level up to the very top. Today you play one real, standard line: **the Dragon.** Watch for two things: **the kings castle on opposite sides**, and that turns the game into a race.':
      'A Siciliana é a resposta mais popular a 1.e4, em todos os níveis, até o topo. Hoje você joga uma linha real e padrão: **o Dragão.** Preste atenção a duas coisas: **os reis rocam em lados opostos**, e isso transforma a partida em uma corrida.',
    Start: 'Começar',
    'Learn it: the Dragon': 'Aprenda: o Dragão',
    "You're Black. **White opens 1.e4**, the most popular first move in chess, grabbing the center with the king's pawn. Play each move on the board or tap it here.":
      'Você joga com as pretas. **As brancas abrem com 1.e4**, o primeiro lance mais popular do xadrez, tomando o centro com o peão do rei. Jogue cada lance no tabuleiro ou toque nele aqui.',
    TARGET: 'ALVO',
    DRAGON: 'DRAGÃO',
    PRESSURE: 'PRESSÃO',
    KING: 'REI',
    '**c5. This is the Sicilian Defense**, the most popular reply to 1.e4. Instead of mirroring White in the center, **Black strikes from the side.**':
      '**c5. Esta é a Defesa Siciliana**, a resposta mais popular a 1.e4. Em vez de espelhar as brancas no centro, **as pretas atacam pelo lado.**',
    '**d6.** A quiet support move. It holds e5 and opens a path for the dark-squared bishop later.':
      '**d6.** Um lance tranquilo de apoio. Segura e5 e abre caminho para o bispo de casas escuras depois.',
    "**cxd4.** The point of c5: **trade a wing pawn for one of White's central pawns.**":
      '**cxd4.** O sentido de c5: **trocar um peão de ala por um dos peões centrais das brancas.**',
    '**Nf6.** Development, and **it hits e4 right away.** White has to deal with that.':
      '**Nf6.** Desenvolvimento, e **ataca e4 na hora.** As brancas precisam lidar com isso.',
    "**g6. This is the move that names the line.** The bishop goes to g7 next. The pawns on f7, g6, h7 are said to look like a **dragon's back.**":
      '**g6. Este é o lance que dá nome à linha.** O bispo vai para g7 em seguida. Dizem que os peões em f7, g6 e h7 parecem as **costas de um dragão.**',
    "**Bg7.** The fianchetto is done. **This bishop aims down the long diagonal**, one of Black's main weapons in the Dragon.":
      '**Bg7.** O fianqueto está feito. **Este bispo mira a grande diagonal**, uma das principais armas das pretas no Dragão.',
    '**O-O.** Black castles kingside. The king looks safe, for now.':
      '**O-O.** As pretas rocam do lado do rei. O rei parece seguro, por enquanto.',
    "**Nc6.** Development, and **a second attacker on White's knight on d4.**":
      '**Nc6.** Desenvolvimento, e **um segundo atacante contra o cavalo branco em d4.**',
    '**Bd7.** The last minor piece out, keeping options open.':
      '**Bd7.** A última peça menor sai, mantendo as opções abertas.',
    "**Rc8.** Black's side of the race: **the rook takes the c-file, pointed at White's king.** Both sides now attack where the other castled. That's the Dragon.":
      '**Rc8.** O lado das pretas na corrida: **a torre toma a coluna c, apontada para o rei branco.** Agora os dois lados atacam onde o outro rocou. Isso é o Dragão.',
    'Follow the arrow: **c5.**': 'Siga a seta: **c5.**',
    'Nf3. White develops toward the center, **eyeing d4 and e5.**':
      'Nf3. As brancas desenvolvem em direção ao centro, **de olho em d4 e e5.**',
    'Follow the arrow: **d6.**': 'Siga a seta: **d6.**',
    'd4. White offers a trade **right in the center.**':
      'd4. As brancas oferecem uma troca **bem no centro.**',
    TRADE: 'TROCA',
    'Follow the arrow: **cxd4.**': 'Siga a seta: **cxd4.**',
    'Nxd4. The knight lands in the center. **This is the Open Sicilian**, the sharpest version of this opening.':
      'Nxd4. O cavalo chega ao centro. **Esta é a Siciliana Aberta**, a versão mais aguda desta abertura.',
    'Follow the arrow: **Nf6.**': 'Siga a seta: **Nf6.**',
    'Nc3. **Defends e4**, standard in this whole family of Sicilians.':
      'Nc3. **Defende e4**, padrão em toda esta família de Sicilianas.',
    DEFENDED: 'DEFENDIDO',
    'Follow the arrow: **g6.**': 'Siga a seta: **g6.**',
    'Be3. Supports the knight on d4 and **clears d2 for the queen.**':
      'Be3. Apoia o cavalo em d4 e **libera d2 para a dama.**',
    'Follow the arrow: **Bg7.**': 'Siga a seta: **Bg7.**',
    "f3. Quiet-looking. **It's the first sign of White's plan:** a pawn storm on the kingside, right where Black's king is going.":
      'f3. Parece tranquilo. **É o primeiro sinal do plano das brancas:** um avanço de peões na ala do rei, exatamente onde o rei preto vai ficar.',
    'Follow the arrow: **castle kingside.**':
      'Siga a seta: **roque do lado do rei.**',
    "Qd2. **This is the real signal.** The queen steps aside so White's king can go queenside next.":
      'Qd2. **Este é o sinal de verdade.** A dama sai do caminho para que o rei branco possa ir para a ala da dama em seguida.',
    'KING NEXT': 'AGORA O REI',
    'Follow the arrow: **Nc6.**': 'Siga a seta: **Nc6.**',
    "O-O-O. **There it is: opposite-side castling.** White's king goes queenside, Black's is kingside. **Both sides can throw pawns at the other king** without weakening their own. That's why the Sicilian turns into a race.":
      'O-O-O. **Aí está: roques em lados opostos.** O rei branco vai para a ala da dama, o preto está na ala do rei. **Os dois lados podem lançar peões contra o outro rei** sem enfraquecer o próprio. É por isso que a Siciliana vira uma corrida.',
    'Follow the arrow: **Bd7.**': 'Siga a seta: **Bd7.**',
    "Kb1. A safety move: **White's king steps off the c-file** before the real fight starts.":
      'Kb1. Um lance de segurança: **o rei branco sai da coluna c** antes que a luta de verdade comece.',
    SAFE: 'SEGURO',
    'Follow the arrow: **Rc8.**': 'Siga a seta: **Rc8.**',
    "**That's the Dragon.** Popular, sharp, opposite-side castling. **Now play it yourself.**":
      '**Isso é o Dragão.** Popular, agudo, roques em lados opostos. **Agora jogue você mesmo.**',
    "We're learning this exact line first. **Follow it through once**, then branch out later.":
      'Primeiro vamos aprender exatamente esta linha. **Acompanhe uma vez até o fim**, depois você explora outras.',
    'Now you try it': 'Agora tente você',
    "Same line, the Dragon. **This time you find Black's moves.**":
      'Mesma linha, o Dragão. **Desta vez você encontra os lances das pretas.**',
    'Your turn': 'Sua vez',
    "Same line, no explanations. **You find Black's moves.** Hints are there if you get stuck.":
      'Mesma linha, sem explicações. **Você encontra os lances das pretas.** As dicas estão aí se você travar.',
    "Let's go": 'Vamos lá',
    '**The move that makes it a Sicilian.**':
      '**O lance que faz disso uma Siciliana.**',
    SICILIAN: 'SICILIANA',
    '**Support a central square, free a bishop later.**':
      '**Apoie uma casa central, libere um bispo depois.**',
    '**These two pawns can trade.**':
      '**Estes dois peões podem ser trocados.**',
    "**Develop a piece that hits White's last central pawn.**":
      '**Desenvolva uma peça que ataca o último peão central das brancas.**',
    '**The move that names the whole variation.**':
      '**O lance que dá nome à variante inteira.**',
    '**Finish the fianchetto.**': '**Termine o fianqueto.**',
    '**Get the king safe, kingside.**':
      '**Coloque o rei em segurança, do lado do rei.**',
    "**A second piece on White's knight.**":
      '**Uma segunda peça contra o cavalo branco.**',
    KNIGHT: 'CAVALO',
    '**Last minor piece out.**': '**A última peça menor sai.**',
    "**Point a rook down the c-file, at White's king.**":
      '**Aponte uma torre pela coluna c, para o rei branco.**',
    '**The whole Dragon, from memory.** Opposite-side castling, and both sides already aiming at the other king.':
      '**O Dragão inteiro, de memória.** Roques em lados opostos, e os dois lados já mirando o outro rei.',
    'Not this line. **Think back to the moves you just played.**':
      'Não é essa linha. **Lembre-se dos lances que você acabou de jogar.**',
  },
  'l3-d6-trapped-piece': {
    'Trapped Piece': 'Peça presa',
    'Lesson complete.': 'Lição concluída.',
    "A piece doesn't need to be attacked to be lost. **Check if it has anywhere left to run.**":
      'Uma peça não precisa ser atacada para ser perdida. **Veja se ela ainda tem para onde fugir.**',
    'Trapped piece': 'Peça presa',
    "A piece can be lost before it's even attacked. **If it has nowhere safe left to go, it's already trapped.**":
      'Uma peça pode ser perdida antes mesmo de ser atacada. **Se ela não tem mais nenhuma casa segura, já está presa.**',
    Start: 'Começar',
    'Worked example': 'Exemplo comentado',
    "Watch this one first. **Black's knight on a5 has four squares, and you cover all of them**: b3 and c4 with pawns, b7 and c6 with your bishop. It's trapped. **Now aim a rook at it.** Follow the arrow.":
      'Veja este primeiro. **O cavalo preto em a5 tem quatro casas, e você cobre todas**: b3 e c4 com peões, b7 e c6 com seu bispo. Ele está preso. **Agora aponte uma torre para ele.** Siga a seta.',
    TRAPPED: 'PRESO',
    COVERED: 'COBERTA',
    'Follow the arrow: **Ra1.**': 'Siga a seta: **Ra1.**',
    'Not that. **Follow the arrow: Ra1.**': 'Não é isso. **Siga a seta: Ra1.**',
    '**Ra1.**': '**Ra1.**',
    'Rb8. **The knight still has nowhere to go.**':
      'Rb8. **O cavalo continua sem ter para onde ir.**',
    '**Take the knight.**': '**Capture o cavalo.**',
    PRIZE: 'PRÊMIO',
    'Not that. **Take the knight.**': 'Não é isso. **Capture o cavalo.**',
    '**Rxa5.**': '**Rxa5.**',
    'PRIZE!': 'PRÊMIO!',
    '**Ra1.** The rook sees straight down to a5. **Whatever Black plays, the knight falls.**':
      '**Ra1.** A torre enxerga direto até a5. **Seja qual for o lance das pretas, o cavalo cai.**',
    "**Rxa5.** The knight wasn't attacked at first. **It just had nowhere to run.** Your turn from here.":
      '**Rxa5.** No início o cavalo não estava sendo atacado. **Ele só não tinha para onde fugir.** Daqui em diante é com você.',
    'Trap it': 'Prenda-a',
    "**White to move.** Black's queen on c7 is about to get trapped.":
      '**Brancas jogam.** A dama preta em c7 está prestes a ficar presa.',
    '**Attack the queen along the 7th rank.**':
      '**Ataque a dama pela 7ª fileira.**',
    QUEEN: 'DAMA',
    "The queen's still safe. **You haven't attacked it yet.**":
      'A dama ainda está segura. **Você ainda não a atacou.**',
    '**Ra7.**': '**Ra7.**',
    'Qxa7. She had to.': 'Qxa7. Ela não tinha escolha.',
    '**Take the queen back.**': '**Recapture a dama.**',
    'Not that. **Take it.**': 'Não é isso. **Capture.**',
    '**Ra7.** The queen has no good square. **Taking the rook is her best try.**':
      '**Ra7.** A dama não tem uma boa casa. **Capturar a torre é a melhor tentativa dela.**',
    '**Qxa7.** Rook for a queen. **She had nowhere else to go.**':
      '**Qxa7.** Torre por dama. **Ela não tinha para onde ir.**',
    "**White to move.** Black's rook on h4 is boxed in by its own pawns, and yours. **Bring the king.**":
      '**Brancas jogam.** A torre preta em h4 está encurralada pelos próprios peões e pelos seus. **Traga o rei.**',
    '**The rook has no safe square.** Your king closes the box.':
      '**A torre não tem casa segura.** Seu rei fecha a caixa.',
    'The rook can still hold on. **It needs your king to close in.**':
      'A torre ainda pode resistir. **Seu rei precisa se aproximar.**',
    '**Kg3.**': '**Kg3.**',
    'Kg6. Nothing saves it.': 'Kg6. Nada a salva.',
    '**Take the rook.**': '**Capture a torre.**',
    '**Kg3.** Now the rook has no safe square. **It is lost, whatever Black tries.**':
      '**Kg3.** Agora a torre não tem casa segura. **Ela está perdida, façam as pretas o que fizerem.**',
    '**Kxh4.** Your king did the trapping and the taking.':
      '**Kxh4.** Seu rei prendeu e capturou.',
    "**White to move.** Black's own pieces box in their queen. **Find the move that finishes it.**":
      '**Brancas jogam.** As próprias peças pretas encurralam a dama delas. **Encontre o lance que termina o serviço.**',
    '**Attack the queen on her one open diagonal.**':
      '**Ataque a dama na única diagonal aberta que ela tem.**',
    "The queen's still breathing. **Attack it on its one open diagonal.**":
      'A dama ainda respira. **Ataque-a na única diagonal aberta que ela tem.**',
    '**Bc7.**': '**Bc7.**',
    'Qxc7. Forced.': 'Qxc7. Forçado.',
    '**Take the queen.**': '**Capture a dama.**',
    '**Bc7.** Her own pieces block every other square. **Qxc7 is her only move.**':
      '**Bc7.** As próprias peças bloqueiam todas as outras casas. **Qxc7 é o único lance dela.**',
    '**Qxc7.** Bishop for a queen. **Her own pieces did the trapping.**':
      '**Qxc7.** Bispo por dama. **As próprias peças dela fizeram a armadilha.**',
    "**Black to move.** White's queen grabbed a pawn on h7 and **now it's stuck.**":
      '**Pretas jogam.** A dama branca pegou um peão em h7 e **agora está presa.**',
    '**Attack the queen directly.**': '**Ataque a dama diretamente.**',
    'The queen can still get away. **Attack it directly first.**':
      'A dama ainda pode escapar. **Ataque-a diretamente primeiro.**',
    '**Rh8.**': '**Rh8.**',
    'Qxh8+. She had to.': 'Qxh8+. Ela não tinha escolha.',
    '**Rh8.** The queen has no square. **Taking the rook is her best try.**':
      '**Rh8.** A dama não tem casa. **Capturar a torre é a melhor tentativa dela.**',
    '**Bxh8.** Rook for a queen. **Greedy queens get trapped.**':
      '**Bxh8.** Torre por dama. **Damas gulosas acabam presas.**',
    "**White to move.** Black's queen looks safe on a5. **It isn't.** Find the pawn move that traps it.":
      '**Brancas jogam.** A dama preta parece segura em a5. **Não está.** Encontre o lance de peão que a prende.',
    '**Attack the queen with a pawn.**': '**Ataque a dama com um peão.**',
    "The queen's not under pressure yet. **Attack it with the pawn.**":
      'A dama ainda não está sob pressão. **Ataque-a com o peão.**',
    '**b4.**': '**b4.**',
    'Qxb4. She had to.': 'Qxb4. Ela não tinha escolha.',
    '**Take the queen with your pawn.**': '**Capture a dama com o seu peão.**',
    '**b4.** The queen has no good square. **Taking the pawn is her best try.**':
      '**b4.** A dama não tem uma boa casa. **Capturar o peão é a melhor tentativa dela.**',
    '**axb4.** A pawn for a queen. **She had nowhere good to go.**':
      '**axb4.** Um peão por uma dama. **Ela não tinha uma boa casa para ir.**',
    "**Black to move.** White's queen sits deep on b7. **Attack it, and there's no good square left.**":
      '**Pretas jogam.** A dama branca está lá no fundo, em b7. **Ataque-a, e não sobra nenhuma boa casa.**',
    '**Attack the queen with the bishop.**': '**Ataque a dama com o bispo.**',
    "The queen's still comfortable. **Attack it with the bishop.**":
      'A dama ainda está confortável. **Ataque-a com o bispo.**',
    '**Bd5.**': '**Bd5.**',
    'The rook to d1 hits your queen back. **Take first.**':
      'A torre para d1 ataca a sua dama de volta. **Capture primeiro.**',
    '**Bd5.** Every square the queen tries still loses material.':
      '**Bd5.** Qualquer casa que a dama tente ainda perde material.',
    '**Bxb7.** The queen went too deep. **No way back.**':
      '**Bxb7.** A dama foi longe demais. **Não tem volta.**',
  },
  'l3-d7-game-vs-ben': {
    'Game vs Ben': 'Partida contra Ben',
    'Game over vs. Ben ({rating})': 'Fim de partida contra Ben ({rating})',
    'Ben ({rating})': 'Ben ({rating})',
    'Rated 1150–1350': 'Rating 1150–1350',
    'Meet Ben': 'Conheça o Ben',
    "**Your first game at the 1200-1600 level.** Ben knows his openings and checks every line. Today's rating: **{rating}**. Full game, no hints.":
      '**Sua primeira partida no nível 1200-1600.** Ben conhece bem as aberturas e confere cada linha. Rating de hoje: **{rating}**. Partida completa, sem dicas.',
    Ready: 'Vamos jogar',
    Theorist: 'Teórico',
    "Make your first move **whenever you're ready**.":
      'Faça seu primeiro lance **quando quiser**.',
    'First game at this level, done. **No puzzles, no hints, just you.**':
      'Primeira partida neste nível, concluída. **Sem problemas, sem dicas, só você.**',
    "First game at this level. Let's see where you're at.":
      'Primeira partida neste nível. Vamos ver como você está.',
    'I know this opening. Do you?': 'Eu conheço esta abertura. E você?',
    "That's a book move. I've read the book.":
      'Esse lance é de livro. Eu li o livro.',
    'Every tempo counts at this level.': 'Neste nível, cada tempo conta.',
    'Interesting. Not what the engine would play.':
      'Interessante. Não é o que o computador jogaria.',
    "You're thinking longer. Good. Me too.":
      'Você está pensando mais. Ótimo. Eu também.',
    "Loose pieces don't last long here.": 'Peças soltas não duram muito aqui.',
    "Fine move. I'll find the reply.": 'Bom lance. Vou achar a resposta.',
    'The theory runs out in the middlegame. Welcome.':
      'A teoria acaba no meio-jogo. Bem-vindo.',
    'Still level. For now.': 'Ainda igual. Por enquanto.',
  },
  'l3-d8-what-rooks-love': {
    'What Rooks Love': 'O que as torres adoram',
    'Lesson complete.': 'Lição concluída.',
    'A rook wants **an open file, a partner, the rank behind the enemy pawns, or a lift into the attack.** Give it one of those and it stops being a back-rank piece.':
      'Uma torre quer **uma coluna aberta, uma parceira, a fileira atrás dos peões inimigos ou um levantamento para o ataque.** Dê uma dessas a ela, e ela deixa de ser uma peça da última fileira.',
    'What rooks love': 'O que as torres adoram',
    'A rook is only as good as the line in front of it. **Open file, doubled up, deep in the enemy camp, or lifted into the attack.** That is what a rook is always looking for.':
      'Uma torre só vale o que vale a linha à sua frente. **Coluna aberta, dobrada, no fundo do campo inimigo ou levantada para o ataque.** É isso que uma torre está sempre procurando.',
    Start: 'Começar',
    'The open file': 'A coluna aberta',
    "**Rc1.** No pawns on the c-file for anyone. **This rook sees all the way down the board.** That's an open file: nothing in the way.":
      '**Rc1.** Nenhum peão na coluna c, de nenhum lado. **Esta torre enxerga o tabuleiro inteiro.** Isso é uma coluna aberta: nada no caminho.',
    'OPEN FILE': 'COLUNA ABERTA',
    'Doubling up': 'Dobrando',
    '**Rfa8.** Two rooks, one file. **Whatever happens on the a-file, they back each other up.** A rook gets much stronger when its partner joins it.':
      '**Rfa8.** Duas torres, uma coluna. **Aconteça o que acontecer na coluna a, uma apoia a outra.** Uma torre fica muito mais forte quando a parceira se junta a ela.',
    DOUBLED: 'DOBRADAS',
    'Behind the pawns': 'Atrás dos peões',
    "**Rd7.** This rank sits right behind Black's pawns. **The rook hits them from the side**, where they can't fight back. A rook loves getting there.":
      '**Rd7.** Esta fileira fica logo atrás dos peões pretos. **A torre os ataca pelo lado**, onde eles não conseguem reagir. Uma torre adora chegar ali.',
    DEEP: 'NO FUNDO',
    'Doubled on that rank': 'Dobradas nessa fileira',
    "**Rdd2.** Same idea as doubling on a file, on that dangerous rank instead. **Two rooks deep in White's camp, side by side.** That's about as dangerous as a rook pair gets.":
      '**Rdd2.** Mesma ideia de dobrar em uma coluna, só que nessa fileira perigosa. **Duas torres no fundo do campo das brancas, lado a lado.** Um par de torres não fica muito mais perigoso que isso.',
    'The lift': 'O levantamento',
    "**Ra4.** First the rook climbs off the back rank. **It isn't attacking yet**, it just gets to a rank where it can swing sideways.":
      '**Ra4.** Primeiro a torre sobe da última fileira. **Ainda não está atacando**, só chega a uma fileira de onde pode ir para o lado.',
    LIFT: 'LEVANTAMENTO',
    'The swing': 'A virada',
    "**Rxh4+.** That's the point of the lift. **One move up, one move sideways**, and the rook from a1 gives check next to the king.":
      '**Rxh4+.** Esse é o sentido do levantamento. **Um lance para cima, um lance para o lado**, e a torre de a1 dá xeque ao lado do rei.',
    SWING: 'VIRADA',
    CHECK: 'XEQUE',
    'Find the rook move': 'Encontre o lance de torre',
    "**Black to move.** Double your rooks on White's 2nd rank.":
      '**Pretas jogam.** Dobre suas torres na 2ª fileira das brancas.',
    'Your rook is already on **c2**. Put the other one next to it.':
      'Sua torre já está em **c2**. Coloque a outra ao lado dela.',
    ROOK: 'TORRE',
    "That doesn't put your rooks together. **Where's the other rook already sitting?**":
      'Isso não junta as suas torres. **Onde a outra torre já está?**',
    "**Rdd2.** Both rooks, same rank, right in White's camp.":
      '**Rdd2.** As duas torres, mesma fileira, bem no campo das brancas.',
    'Now you find it': 'Agora encontre você',
    'Same five ideas, one move earlier, in a new order. **Find the rook move.** Hints are there if you need them.':
      'As mesmas cinco ideias, um lance antes, em uma nova ordem. **Encontre o lance de torre.** As dicas estão aí se você precisar.',
    "Let's go": 'Vamos lá',
    '**White to move.** Put your rook on the file that is completely open.':
      '**Brancas jogam.** Coloque sua torre na coluna que está totalmente aberta.',
    '**The c-file** has no pawns on it.': '**A coluna c** não tem nenhum peão.',
    "That rook's still on the side. **Which file has no pawns on it at all?**":
      'Essa torre ainda está de lado. **Qual coluna não tem nenhum peão?**',
    '**Rc1.** Straight onto the one file nothing blocks.':
      '**Rc1.** Direto para a única coluna que nada bloqueia.',
    '**White to move.** Lift the rook off the back rank. **It is about to swing into the attack.**':
      '**Brancas jogam.** Tire a torre da última fileira. **Ela está prestes a virar para o ataque.**',
    '**Climb up the a-file first.**': '**Suba primeiro pela coluna a.**',
    "That rook's still stuck on the back rank. **Climb it up the file first.**":
      'Essa torre ainda está presa na última fileira. **Suba com ela pela coluna primeiro.**',
    'Kh7. **Now swing.**': 'Kh7. **Agora vire.**',
    '**The 4th rank is open all the way to h4.**':
      '**A 4ª fileira está aberta até h4.**',
    KING: 'REI',
    "The rook's in position. **Swing it all the way across the open rank.**":
      'A torre está em posição. **Leve-a até o fim da fileira aberta.**',
    '**Ra4.** Up off the back rank. Now it can go sideways.':
      '**Ra4.** Saiu da última fileira. Agora ela pode ir para o lado.',
    '**Rxh4+.** One lift, one swing, check next to the king.':
      '**Rxh4+.** Um levantamento, uma virada, xeque ao lado do rei.',
    '**Black to move.** Bring the other rook to join the one on the a-file.':
      '**Pretas jogam.** Traga a outra torre para se juntar à que está na coluna a.',
    'Your rook on **a6** owns the a-file. Join it.':
      'Sua torre em **a6** domina a coluna a. Junte-se a ela.',
    "That doesn't connect your rooks. **Where's your other rook headed?**":
      'Isso não conecta as suas torres. **Para onde vai a sua outra torre?**',
    '**Rfa8.** Both rooks, one file, backing each other up.':
      '**Rfa8.** As duas torres, uma coluna, uma apoiando a outra.',
    "**White to move.** Get a rook onto the rank right behind Black's pawns.":
      '**Brancas jogam.** Coloque uma torre na fileira logo atrás dos peões pretos.',
    "**The 7th rank**, right behind Black's pawns.":
      '**A 7ª fileira**, logo atrás dos peões pretos.',
    "That rook's still on the back rank. **One rank deeper, and it's in Black's camp.**":
      'Essa torre ainda está na última fileira. **Uma fileira mais fundo e ela está no campo das pretas.**',
    '**Rd7.** Right behind the pawns, attacking from the side.':
      '**Rd7.** Logo atrás dos peões, atacando pelo lado.',
  },
  'l3-d9-philidor': {
    'The Philidor Position': 'A posição de Philidor',
    'Lesson complete.': 'Lição concluída.',
    'Rook vs. rook and pawn: **rook on the rank between king and pawn**, hold it as long as you can, **then check from behind.** A draw you can hold with your eyes closed.':
      'Torre contra torre e peão: **torre na fileira entre o rei e o peão**, segure-a o máximo que puder, **depois dê xeques por trás.** Um empate que dá para segurar de olhos fechados.',
    'Philidor Draw': 'Empate de Philidor',
    'The Philidor drawing position': 'A posição de empate de Philidor',
    'Rook and pawn vs. rook is one of the most common endgames there is. **Down the pawn, you can still hold the draw.** It starts with one move: **your rook on the rank between their king and their pawn.** Watch what that one move does.':
      'Torre e peão contra torre é um dos finais mais comuns que existem. **Com um peão a menos, você ainda pode segurar o empate.** Tudo começa com um lance: **sua torre na fileira entre o rei e o peão deles.** Veja o que esse único lance faz.',
    Start: 'Começar',
    'Key moment 1 of 3': 'Momento-chave 1 de 3',
    "**Ra3! This is the core of the whole defense.** Your rook takes the 3rd rank, and **Black's king must never step onto it.** (Defending with Black, it's the 6th rank.) Hold that rank and the king can never get in front of its pawn.":
      '**Ra3! Este é o coração de toda a defesa.** Sua torre toma a 3ª fileira, e **o rei preto nunca pode pisar nela.** (Defendendo com as pretas, é a 6ª fileira.) Segure essa fileira e o rei nunca consegue ficar na frente do peão.',
    KEY: 'CHAVE',
    'NO ENTRY': 'ENTRADA PROIBIDA',
    'Black tries something': 'As pretas tentam algo',
    "**Rh2.** Black's rook moves around. **It doesn't touch the real problem:** the king still can't set foot on the 3rd rank.":
      '**Rh2.** A torre preta se movimenta. **Ela não toca no problema de verdade:** o rei continua sem poder pisar na 3ª fileira.',
    'White waits': 'As brancas esperam',
    '**Kd1.** Nothing urgent to do. **While the rook holds the 3rd rank, White just waits.** Black has no way to make progress.':
      '**Kd1.** Nada urgente a fazer. **Enquanto a torre segura a 3ª fileira, as brancas só esperam.** As pretas não têm como progredir.',
    'The king creeps closer': 'O rei se aproxima',
    '**Kf4.** The king creeps closer. **f3 and g3 are still on the guarded rank**, still off-limits.':
      '**Kf4.** O rei se aproxima aos poucos. **f3 e g3 continuam na fileira vigiada**, ainda proibidas.',
    'Still waiting': 'Ainda esperando',
    '**Ke1.** Still no need to commit. **The rook alone does all the defending.**':
      '**Ke1.** Ainda não é preciso se comprometer. **A torre sozinha faz toda a defesa.**',
    'The pawn steps onto the rank': 'O peão pisa na fileira',
    '**e3.** This changes everything. **The pawn just stepped onto the rank your rook was guarding.** Something has to give.':
      '**e3.** Isso muda tudo. **O peão acabou de pisar na fileira que sua torre vigiava.** Algo tem que mudar.',
    PAWN: 'PEÃO',
    'Key moment 2 of 3': 'Momento-chave 2 de 3',
    "**Ra8! Remember this picture too.** The moment the pawn steps onto that rank, **don't stay and don't grab it. Swing the rook behind the pawn.** Pawn steps onto the rank, rook goes behind it.":
      '**Ra8! Lembre-se também desta imagem.** No momento em que o peão pisa nessa fileira, **não fique e não o capture. Leve a torre para trás do peão.** O peão pisa na fileira, a torre vai para trás dele.',
    TRIGGER: 'GATILHO',
    BEHIND: 'ATRÁS',
    'The king joins the pawn': 'O rei se junta ao peão',
    "**Kf3.** The rank is clear, so the king joins the pawn. **It doesn't matter. The checks are coming.**":
      '**Kf3.** A fileira está livre, então o rei se junta ao peão. **Não importa. Os xeques estão chegando.**',
    'The first check': 'O primeiro xeque',
    '**Rf8+.** Check from behind. **The king has to move**, and it never gets comfortable enough to push the pawn.':
      '**Rf8+.** Xeque por trás. **O rei precisa se mexer**, e nunca fica confortável o bastante para avançar o peão.',
    CHECK: 'XEQUE',
    'Key moment 3 of 3': 'Momento-chave 3 de 3',
    "**Re8+, Rf8+, Re8+. Remember this picture.** The rook follows the king and keeps checking. **The king never gets close enough to chase it, and can't leave its pawn to try.** That's a draw.":
      '**Re8+, Rf8+, Re8+. Lembre-se desta imagem.** A torre segue o rei e continua dando xeque. **O rei nunca chega perto o bastante para persegui-la, e não pode largar o peão para tentar.** Isso é empate.',
    'TOO FAR': 'LONGE DEMAIS',
    ALONE: 'SOZINHO',
    'Now you hold the draw': 'Agora segure o empate',
    '**Same position, you play White.** Black answers the same way. Stuck? Hit **Hint**.':
      '**Mesma posição, você joga com as brancas.** As pretas respondem do mesmo jeito. Travou? Toque em **Dica**.',
    'Three pictures': 'Três imagens',
    '**Remember these three, and this endgame is always a draw:**':
      '**Lembre-se destas três, e este final é sempre empate:**',
    'Rook on the 3rd rank (the 6th if you defend with Black). **The enemy king must never step onto it.**':
      'Torre na 3ª fileira (a 6ª se você defende com as pretas). **O rei inimigo nunca pode pisar nela.**',
    'The moment the pawn steps onto that rank, rook goes behind it.':
      'No momento em que o peão pisa nessa fileira, a torre vai para trás dele.',
    'Then check forever. The king can never get close enough to stop it.':
      'Depois, xeque para sempre. O rei nunca chega perto o bastante para impedir.',
    "Let's go": 'Vamos lá',
    "**Rxe3?? Kxe3** and your rook is gone. **Don't grab it. Swing behind the pawn.**":
      '**Rxe3?? Kxe3** e sua torre se foi. **Não capture. Vá para trás do peão.**',
    '**The rank between the king and the pawn.**':
      '**A fileira entre o rei e o peão.**',
    "That doesn't block anything yet. **Which rank is between Black's king and pawn?**":
      'Isso ainda não bloqueia nada. **Qual fileira fica entre o rei e o peão pretos?**',
    "**Don't touch the rook.** Just move your king.":
      '**Não mexa na torre.** Só mova o seu rei.',
    "Don't move the rook off the 3rd rank. **Move the king instead.**":
      'Não tire a torre da 3ª fileira. **Mova o rei.**',
    '**Still nothing to do.** Another quiet king move.':
      '**Ainda nada a fazer.** Mais um lance tranquilo de rei.',
    'The rook stays on the 3rd rank until the pawn forces it. **Move the king.**':
      'A torre fica na 3ª fileira até o peão obrigá-la a sair. **Mova o rei.**',
    '**The pawn stepped onto your rank.** Get behind it.':
      '**O peão pisou na sua fileira.** Vá para trás dele.',
    "Don't grab it, don't stay. **Get your rook behind the pawn.**":
      'Não capture, não fique. **Leve sua torre para trás do peão.**',
    '**Check from behind.**': '**Xeque por trás.**',
    "You're lined up behind the pawn. **Check the king from the back rank.**":
      'Você está alinhado atrás do peão. **Dê xeque no rei pela última fileira.**',
    '**Follow the king. Check again.**': '**Siga o rei. Xeque de novo.**',
    '**Follow the king and check it again.**':
      '**Siga o rei e dê xeque de novo.**',
    '**Keep checking.**': '**Continue dando xeque.**',
    '**Keep checking from behind.**': '**Continue dando xeque por trás.**',
    '**One more check. This is the draw.**':
      '**Mais um xeque. Este é o empate.**',
    '**One more check from behind.**': '**Mais um xeque por trás.**',
    '**Ra3.** Key moment 1, the core: **the king must never step onto the 3rd rank.**':
      '**Ra3.** Momento-chave 1, o coração: **o rei nunca pode pisar na 3ª fileira.**',
    '**Ra8.** Key moment 2. Pawn on the rank, rook behind it.':
      '**Ra8.** Momento-chave 2. Peão na fileira, torre atrás dele.',
    "**Re8+. Draw held.** Key moment 3: the king can't escape the checks and can't leave its pawn. **Rank, behind, check forever.**":
      '**Re8+. Empate garantido.** Momento-chave 3: o rei não escapa dos xeques e não pode largar o peão. **Fileira, por trás, xeque para sempre.**',
    'Not this line. **Think back to the three pictures.**':
      'Não é essa linha. **Lembre-se das três imagens.**',
  },
  'l3-d10-overloading': {
    Overloading: 'Sobrecarga',
    'Lesson complete.': 'Lição concluída.',
    'A piece defending two things at once can only save one. **Attack the first, and the second one is yours.**':
      'Uma peça que defende duas coisas ao mesmo tempo só consegue salvar uma. **Ataque a primeira, e a segunda é sua.**',
    'A piece defending two things at once is one hit away from failing at both. **Take the first thing. The trade drags the defender away from the second, and that one is free.**':
      'Uma peça que defende duas coisas ao mesmo tempo está a um golpe de falhar nas duas. **Capture a primeira. A troca arrasta o defensor para longe da segunda, e ela fica de graça.**',
    Start: 'Começar',
    'Worked example': 'Exemplo comentado',
    "Watch this one first. **Black's rook on d5 guards two things: the rook on d8 and the knight on h5.** Take on d8 with check. When it recaptures, h5 is left alone. Follow the arrow.":
      'Veja este primeiro. **A torre preta em d5 protege duas coisas: a torre em d8 e o cavalo em h5.** Capture em d8 com xeque. Quando ela recapturar, h5 fica sozinho. Siga a seta.',
    OVERLOADED: 'SOBRECARREGADA',
    'JOB 1': 'TAREFA 1',
    'JOB 2': 'TAREFA 2',
    'Follow the arrow: **Rxd8+.**': 'Siga a seta: **Rxd8+.**',
    'Not that. **Follow the arrow: Rxd8+.**':
      'Não é isso. **Siga a seta: Rxd8+.**',
    'Rxd8, his only move. **The rook just left h5 alone.**':
      'Rxd8, o único lance dele. **A torre acabou de deixar h5 sozinho.**',
    '**Take the knight.**': '**Capture o cavalo.**',
    PRIZE: 'PRÊMIO',
    'Not that. **Take the knight on h5.**':
      'Não é isso. **Capture o cavalo em h5.**',
    'PRIZE!': 'PRÊMIO!',
    '**Rxd8+.** Check. **Black has exactly one reply.**':
      '**Rxd8+.** Xeque. **As pretas têm exatamente uma resposta.**',
    "**Bxh5.** An even trade, then a free knight. **The rook couldn't be in two places at once.** Your turn from here.":
      '**Bxh5.** Uma troca igual e depois um cavalo de graça. **A torre não podia estar em dois lugares ao mesmo tempo.** Daqui em diante é com você.',
    'Overload it': 'Sobrecarregue',
    "**White to move.** Black's e6 pawn guards two pieces at once. **Trade the first one off.**":
      '**Brancas jogam.** O peão preto de e6 protege duas peças ao mesmo tempo. **Troque a primeira.**',
    '**The e6 pawn guards d5 and f5.** Take one of them.':
      '**O peão de e6 protege d5 e f5.** Capture uma delas.',
    'Not yet. **Take one of the pieces that pawn guards.**':
      'Ainda não. **Capture uma das peças que esse peão protege.**',
    'exd5. **The pawn left e6.**': 'exd5. **O peão saiu de e6.**',
    '**Nothing guards f5 now.**': '**Agora nada protege f5.**',
    'Not that. **Take the bishop on f5.**':
      'Não é isso. **Capture o bispo em f5.**',
    '**Bxd5.** An even trade. If the pawn takes back, **it stops guarding f5.**':
      '**Bxd5.** Uma troca igual. Se o peão recapturar, **ele deixa de proteger f5.**',
    '**Nxf5.** One pawn, two jobs. **It could only keep one.**':
      '**Nxf5.** Um peão, duas tarefas. **Ele só conseguia cumprir uma.**',
    "**White to move.** Black's queen on e8 guards two things: **the knight on e7 and the rook on a8.** Start unraveling it.":
      '**Brancas jogam.** A dama preta em e8 protege duas coisas: **o cavalo em e7 e a torre em a8.** Comece a desmontar isso.',
    '**The queen guards e7 and a8.** Take the knight first.':
      '**A dama protege e7 e a8.** Capture o cavalo primeiro.',
    'Not yet. **Take the piece the queen guards on the e-file.**':
      'Ainda não. **Capture a peça que a dama protege na coluna e.**',
    'Qxe7. **The queen left the 8th rank.**':
      'Qxe7. **A dama saiu da 8ª fileira.**',
    '**Nothing guards a8 now.** Take it, with check.':
      '**Agora nada protege a8.** Capture, com xeque.',
    'Not that. **Take the rook on a8.**':
      'Não é isso. **Capture a torre em a8.**',
    'Qf8, the only block that is not mate. **Look what it walked into.**':
      'Qf8, o único bloqueio que não leva a mate. **Veja onde ela foi parar.**',
    '**Take the queen.**': '**Capture a dama.**',
    'Not that. **Take the queen on f8.**':
      'Não é isso. **Capture a dama em f8.**',
    "**Rxe7.** Looks like a rook for a knight. **It isn't.**":
      '**Rxe7.** Parece uma torre por um cavalo. **Não é.**',
    '**Qxa8+.** The rook falls with check.':
      '**Qxa8+.** A torre cai com xeque.',
    '**Qxf8+.** Rook, then queen. **The queen could guard the knight or the rook, never both.**':
      '**Qxf8+.** Torre e depois dama. **A dama podia proteger o cavalo ou a torre, nunca os dois.**',
    "**White to move.** Black's queen on a8 does two jobs: **guards the bishop on d5 and blocks your a-pawn.** Attack the bishop.":
      '**Brancas jogam.** A dama preta em a8 tem duas tarefas: **proteger o bispo em d5 e bloquear o seu peão de a.** Ataque o bispo.',
    '**The queen guards d5 and blocks a8.** Take the bishop.':
      '**A dama protege d5 e bloqueia a8.** Capture o bispo.',
    'Not yet. **Attack what the queen guards on the long diagonal.**':
      'Ainda não. **Ataque o que a dama protege na grande diagonal.**',
    'Qxd5. **The queen left a8.**': 'Qxd5. **A dama saiu de a8.**',
    '**Promote.**': '**Promova.**',
    'Not that. **Push the pawn and promote.**':
      'Não é isso. **Avance o peão e promova.**',
    '**Nxd5.** If the queen takes back, **a8 is free.**':
      '**Nxd5.** Se a dama recapturar, **a8 fica livre.**',
    '**a8=Q.** A brand new queen. **One queen, two jobs, and she could only keep one.**':
      '**a8=Q.** Uma dama novinha. **Uma dama, duas tarefas, e ela só conseguia cumprir uma.**',
    'From a real game': 'De uma partida real',
    "**White to move.** Black's queen on d8 has two jobs. **Find them, then hit the first one.**":
      '**Brancas jogam.** A dama preta em d8 tem duas tarefas. **Encontre-as e depois ataque a primeira.**',
    'From real games': 'De partidas reais',
    'Now two positions from real games. **Same idea: one defender, two jobs.** Both count.':
      'Agora duas posições de partidas reais. **Mesma ideia: um defensor, duas tarefas.** As duas contam.',
    "Let's go": 'Vamos lá',
    '**The queen guards the bishop on e7 and the back rank.**':
      '**A dama protege o bispo em e7 e a última fileira.**',
    'Not yet. **Take the piece the queen guards.**':
      'Ainda não. **Capture a peça que a dama protege.**',
    'Qxe7. **The queen left the back rank.**':
      'Qxe7. **A dama saiu da última fileira.**',
    '**The back rank has no guard now.**':
      '**Agora a última fileira está sem proteção.**',
    'Not that. **Check on the back rank.**':
      'Não é isso. **Xeque na última fileira.**',
    'Qd8, the only block.': 'Qd8, o único bloqueio.',
    '**Take the queen. It is mate.**': '**Capture a dama. É mate.**',
    'Not that. **Take on d8.**': 'Não é isso. **Capture em d8.**',
    '**Rxe7!** If the queen takes back, **the back rank is empty.**':
      '**Rxe7!** Se a dama recapturar, **a última fileira fica vazia.**',
    '**Qc8+.** Check on the rank the queen just left.':
      '**Qc8+.** Xeque na fileira que a dama acabou de deixar.',
    '**Qxd8#.** The queen guarded the bishop and the back rank. **She could only keep one.**':
      '**Qxd8#.** A dama protegia o bispo e a última fileira. **Ela só conseguia cumprir uma tarefa.**',
    '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**':
      '**Brancas jogam.** Um peão preto protege duas peças. **Encontre-o e depois capture a primeira peça.**',
    '**The c6 pawn guards the knight on b5 and the bishop on d5.**':
      '**O peão de c6 protege o cavalo em b5 e o bispo em d5.**',
    'cxb5. **The pawn left c6.**': 'cxb5. **O peão saiu de c6.**',
    '**Nothing guards d5 now.**': '**Agora nada protege d5.**',
    'Not that. **Take the bishop on d5.**':
      'Não é isso. **Capture o bispo em d5.**',
    '**Rxb5!** If the pawn takes back, **it stops guarding d5.**':
      '**Rxb5!** Se o peão recapturar, **ele deixa de proteger d5.**',
    '**Qxd5+.** The bishop falls with check. **One pawn, two pieces to guard. It could only keep one.**':
      '**Qxd5+.** O bispo cai com xeque. **Um peão, duas peças para proteger. Ele só conseguia cumprir uma.**',
  },
  'l3-d11-opposition-draw': {
    'King vs. Pawn: Opposition Draw': 'Rei contra peão: empate pela oposição',
    'Lesson complete.': 'Lição concluída.',
    "A lone king holds king and pawn: **never let the enemy king get ahead of its pawn**, take the opposition when it's offered, **use the waiting move when it isn't.** Every move exact, and it's a draw.":
      'Um rei sozinho segura rei e peão: **nunca deixe o rei inimigo passar à frente do seu peão**, tome a oposição quando ela for oferecida e **use o lance de espera quando não for.** Cada lance exato, e é empate.',
    'Opposition Draw': 'Empate pela oposição',
    'The opposition draw': 'O empate pela oposição',
    "Never let the enemy king get in front of its pawn. **Push it back with opposition**, and the pawn has to advance to get anywhere. **That's a draw, only if you play it exactly right.** One wrong move can turn it into a loss.":
      'Nunca deixe o rei inimigo ficar na frente do seu peão. **Empurre-o de volta com a oposição**, e o peão precisa avançar para chegar a algum lugar. **Isso é empate, mas só se você jogar exatamente certo.** Um lance errado pode virar derrota.',
    'Learn the draw': 'Aprenda o empate',
    Opposition: 'Oposição',
    "**Ke6. Opposition!** Don't let the king get ahead of its pawn. **Face it, two squares apart on the same file.** Hold this and White can't make progress.":
      '**Ke6. Oposição!** Não deixe o rei passar à frente do peão. **Fique de frente para ele, a duas casas, na mesma coluna.** Mantenha isso e as brancas não conseguem progredir.',
    OPPOSITION: 'OPOSIÇÃO',
    'White tests you': 'As brancas testam você',
    'Kd3. White steps back instead of pushing. **Still a draw.**':
      'Kd3. As brancas recuam em vez de avançar. **Continua empate.**',
    "**Kd5.** Same idea, new file. **Kings facing each other with White to move: you're fine.**":
      '**Kd5.** Mesma ideia, nova coluna. **Reis frente a frente com as brancas para jogar: você está bem.**',
    'Kc3. White tries the other side.': 'Kc3. As brancas tentam o outro lado.',
    'The waiting move': 'O lance de espera',
    "**Kd6! Remember this one: the waiting move.** Don't chase the king sideways. **Step back onto the pawn's file and wait.** Wherever White goes next, you meet it with opposition.":
      '**Kd6! Lembre-se deste: o lance de espera.** Não persiga o rei para o lado. **Volte para a coluna do peão e espere.** Para onde quer que as brancas vão, você responde com a oposição.',
    'WAITING MOVE': 'LANCE DE ESPERA',
    'Kd2. White tests whether you know this.':
      'Kd2. As brancas testam se você sabe isso.',
    "**Kd5!** Back into opposition. **Take it every time it's offered.**":
      '**Kd5!** De volta à oposição. **Tome-a toda vez que ela for oferecida.**',
    'Kd3. Same test, different square.': 'Kd3. Mesmo teste, outra casa.',
    '**Kd6! The waiting move again.** Whichever side White tries, you have the same answer.':
      '**Kd6! O lance de espera de novo.** Seja qual for o lado que as brancas tentem, você tem a mesma resposta.',
    'Ke4. White finally picks a side.':
      'Ke4. As brancas finalmente escolhem um lado.',
    '**Ke6. Opposition, right on time.** The waiting move set it up.':
      '**Ke6. Oposição, na hora certa.** O lance de espera preparou isso.',
    'The pawn pushes': 'O peão avança',
    '**d5+.** White has no useful king moves left, so **the pawn has to push.** Every push, you meet it again one rank closer.':
      '**d5+.** As brancas não têm mais lances úteis de rei, então **o peão precisa avançar.** A cada avanço, você o enfrenta de novo uma fileira mais perto.',
    PUSH: 'AVANÇO',
    'Hold the line': 'Segure a linha',
    '**Kd6.** Same setup, one rank closer to the queening square.':
      '**Kd6.** Mesma montagem, uma fileira mais perto da casa de promoção.',
    'Kd4.': 'Kd4.',
    '**Kd7! The waiting move.** Closer to the edge, same technique.':
      '**Kd7! O lance de espera.** Mais perto da borda, mesma técnica.',
    'Kc5.': 'Kc5.',
    '**Kc7. Opposition!** Every flank try gets the same answer.':
      '**Kc7. Oposição!** Toda tentativa pelo flanco recebe a mesma resposta.',
    '**d6+.** Forced again. You know what to do.':
      '**d6+.** Forçado de novo. Você sabe o que fazer.',
    'Kd7.': 'Kd7.',
    'Kd5.': 'Kd5.',
    '**Kd8! The waiting move**, on the back rank. **The technique holds all the way to the edge.**':
      '**Kd8! O lance de espera**, na última fileira. **A técnica funciona até a borda.**',
    'Ke6.': 'Ke6.',
    '**Ke8. Opposition!** Last rank, same idea.':
      '**Ke8. Oposição!** Última fileira, mesma ideia.',
    "**d7+.** One square from queening, and **it still doesn't matter.**":
      '**d7+.** A uma casa da promoção, e **ainda não faz diferença.**',
    '**Kd8! The waiting move, one last time.** Right in front of the pawn, blocking the queening square.':
      '**Kd8! O lance de espera, uma última vez.** Bem na frente do peão, bloqueando a casa de promoção.',
    Stalemate: 'Afogamento',
    "Kd6. **Stalemate. Draw!** Black's king has no legal move and isn't in check. **Play it exactly like this.** One wrong move anywhere can turn it into a loss.":
      'Kd6. **Afogamento. Empate!** O rei preto não tem lance legal e não está em xeque. **Jogue exatamente assim.** Um lance errado em qualquer momento pode virar derrota.',
    STALEMATE: 'AFOGAMENTO',
    '**Opposition!** Kings face to face, and Black has to give way.':
      '**Oposição!** Reis frente a frente, e as pretas precisam ceder.',
    '**Opposition.** That is the move.': '**Oposição.** Esse é o lance.',
    "**Opposition!** Black's king can't get past.":
      '**Oposição!** O rei preto não consegue passar.',
    "**The waiting move.** Back on the pawn's file. Now meet whatever comes.":
      '**O lance de espera.** De volta à coluna do peão. Agora responda ao que vier.',
    '**Waiting move.** Stay in front of the pawn and let Black commit.':
      '**Lance de espera.** Fique na frente do peão e deixe as pretas se comprometerem.',
    "That lets Black's king get ahead of the pawn. **Stay in its path:** opposition when it's offered, the waiting move when it isn't.":
      'Isso deixa o rei preto passar à frente do peão. **Fique no caminho dele:** oposição quando for oferecida, o lance de espera quando não for.',
    'Now you hold the draw': 'Agora segure o empate',
    "**You're White now, the lone king.** Same technique, mirrored. Hold the draw until the game ends.":
      '**Agora você joga com as brancas, o rei sozinho.** Mesma técnica, espelhada. Segure o empate até o fim da partida.',
    'Your turn': 'Sua vez',
    "Same idea, mirrored. **You're White now, the lone king.** A move that loses gets taken back. Stuck? Hit **Hint**. Hold it until the draw.":
      'Mesma ideia, espelhada. **Agora você joga com as brancas, o rei sozinho.** Um lance que perde é desfeito. Travou? Toque em **Dica**. Segure até o empate.',
    "Let's go": 'Vamos lá',
    "**Draw held.** Opposition when it's offered, the waiting move when it isn't.":
      '**Empate garantido.** Oposição quando for oferecida, o lance de espera quando não for.',
  },
  'l3-d12-queens-gambit': {
    "Queen's Gambit": 'Gambito da Dama',
    'Lesson complete.': 'Lição concluída.',
    "The Queen's Gambit isn't about keeping the pawn. **It's about trading on d5 and using the open files that trade leaves behind.** 15 moves deep, both times.":
      'O Gambito da Dama não é sobre ficar com o peão. **É sobre trocar em d5 e usar as colunas abertas que essa troca deixa.** 15 lances de profundidade, nas duas vezes.',
    'One of the most played, most respected ways to open as White. **Despite the name, you almost never give the pawn away for good.** Today: the first 15 moves of the main line. Watch the plan: **trade on d5, then pile rooks and queen onto the open files.**':
      'Uma das formas mais jogadas e respeitadas de abrir com as brancas. **Apesar do nome, você quase nunca entrega o peão de vez.** Hoje: os primeiros 15 lances da linha principal. Preste atenção ao plano: **trocar em d5 e depois acumular torres e dama nas colunas abertas.**',
    Start: 'Começar',
    "Learn it: the Queen's Gambit": 'Aprenda: o Gambito da Dama',
    "You're White. **Play each move on the board or tap it here.** Black answers with the main line.":
      'Você joga com as brancas. **Jogue cada lance no tabuleiro ou toque nele aqui.** As pretas respondem com a linha principal.',
    GAMBIT: 'GAMBITO',
    PINNED: 'CRAVADA',
    'STILL PINNED': 'AINDA CRAVADO',
    'THE TRADE': 'A TROCA',
    'OPEN FILE': 'COLUNA ABERTA',
    "**d4.** The queen's pawn takes the center. It opens the door for the whole plan.":
      '**d4.** O peão da dama toma o centro. Ele abre a porta para o plano inteiro.',
    "**c4. This is the Queen's Gambit.** You offer the c-pawn. **It almost always comes back**, so the name is a bit of a lie.":
      '**c4. Este é o Gambito da Dama.** Você oferece o peão de c. **Ele quase sempre volta**, então o nome é meio mentiroso.',
    '**Nc3.** Development, and **more pressure on d5.**':
      '**Nc3.** Desenvolvimento, e **mais pressão em d5.**',
    '**Bg5.** The move that names the line. **It pins the knight to the queen on d8.**':
      '**Bg5.** O lance que dá nome à linha. **Ele crava o cavalo na dama em d8.**',
    '**e3.** Supports d4 and **opens a path for your other bishop.**':
      '**e3.** Apoia d4 e **abre caminho para o seu outro bispo.**',
    '**Nf3.** A second defender for d4.':
      '**Nf3.** Um segundo defensor para d4.',
    '**Bh4.** You keep the bishop and **keep the pin alive.**':
      '**Bh4.** Você mantém o bispo e **mantém a cravada viva.**',
    '**cxd5.** The gambit pawn does its job. **You resolve the center on your terms.**':
      '**cxd5.** O peão do gambito cumpre seu papel. **Você resolve o centro nos seus termos.**',
    '**Bxe7.** The bishop cashes in the pin it held since move 4.':
      '**Bxe7.** O bispo aproveita a cravada que mantinha desde o lance 4.',
    '**Nxd5! The key moment.** A second trade right on d5. **This is what the opening was building toward.**':
      '**Nxd5! O momento-chave.** Uma segunda troca bem em d5. **É para isso que a abertura estava se preparando.**',
    '**Rc1! The plan pays off.** The trades opened the c-file, and **your rook takes it first.**':
      '**Rc1! O plano dá resultado.** As trocas abriram a coluna c, e **sua torre a toma primeiro.**',
    "**Bd3.** The last bishop comes out, **aiming at Black's kingside** and watching d5.":
      '**Bd3.** O último bispo sai, **mirando a ala do rei das pretas** e vigiando d5.',
    "**O-O.** Development done, king safe. **Now it's all about the open files.**":
      '**O-O.** Desenvolvimento concluído, rei seguro. **Agora tudo gira em torno das colunas abertas.**',
    '**Qb3.** The queen hits **two weaknesses at once: d5 and b6.**':
      '**Qb3.** A dama ataca **duas fraquezas ao mesmo tempo: d5 e b6.**',
    "**Rfd1.** Both rooks on the two open files, the queen on two weaknesses. **That's the Queen's Gambit Declined in one picture.**":
      '**Rfd1.** As duas torres nas duas colunas abertas, a dama em duas fraquezas. **Esse é o Gambito da Dama Recusado em uma imagem.**',
    'd5. Black meets the center head on. **Now White has an idea ready.**':
      'd5. As pretas enfrentam o centro de frente. **Agora as brancas já têm uma ideia pronta.**',
    "e6. **This is the Declined part.** Black doesn't take, just supports d5 and opens a path for the bishop.":
      'e6. **Esta é a parte do Recusado.** As pretas não capturam, só apoiam d5 e abrem caminho para o bispo.',
    'Nf6. Black develops and **adds a defender to d5.**':
      'Nf6. As pretas desenvolvem e **acrescentam um defensor a d5.**',
    'Be7. Black takes the sting out of the pin and **gets ready to castle.**':
      'Be7. As pretas tiram o veneno da cravada e **se preparam para rocar.**',
    'O-O. Black tucks the king away kingside.':
      'O-O. As pretas guardam o rei na ala do rei.',
    'h6. **A direct question to your bishop:** trade, or step back?':
      'h6. **Uma pergunta direta para o seu bispo:** trocar ou recuar?',
    'b6. Black prepares Bb7, **aiming down the long diagonal.**':
      'b6. As pretas preparam Bb7, **mirando a grande diagonal.**',
    'Nxd5. Black takes back with the knight, back in the center.':
      'Nxd5. As pretas recapturam com o cavalo, de volta ao centro.',
    'Qxe7. Black takes back with the queen.':
      'Qxe7. As pretas recapturam com a dama.',
    'exd5. **This is the structure for the rest of the game:** a lonely pawn on d5, **open c- and d-files on both sides of it.**':
      'exd5. **Esta é a estrutura para o resto da partida:** um peão solitário em d5, **colunas c e d abertas dos dois lados dele.**',
    TARGET: 'ALVO',
    'Bb7. Black finally develops the last bishop, following through on b6.':
      'Bb7. As pretas finalmente desenvolvem o último bispo, completando a ideia de b6.',
    "Nd7. Black's last piece comes out, ready to fight for the open files.":
      'Nd7. A última peça das pretas sai, pronta para lutar pelas colunas abertas.',
    'Rac8. **Black contests the c-file** instead of handing it over.':
      'Rac8. **As pretas disputam a coluna c** em vez de entregá-la.',
    'a5. Holds b6 in place and **gains a little queenside space.**':
      'a5. Mantém b6 no lugar e **ganha um pouco de espaço na ala da dama.**',
    'Qd6. **Black adds a direct defender to d5.** The position is balanced, and **White has the easier plan.**':
      'Qd6. **As pretas acrescentam um defensor direto a d5.** A posição está equilibrada, e **as brancas têm o plano mais fácil.**',
    "**That's the Queen's Gambit Declined.** Trade on d5, take the open files. **Now play it yourself.**":
      '**Esse é o Gambito da Dama Recusado.** Troque em d5, tome as colunas abertas. **Agora jogue você mesmo.**',
    "We're learning this exact line first. **Follow it through once**, then branch out later.":
      'Primeiro vamos aprender exatamente esta linha. **Acompanhe uma vez até o fim**, depois você explora outras.',
    'Opening test': 'Teste de abertura',
    "Same line, the Queen's Gambit Declined. **This time you find White's moves.**":
      'Mesma linha, o Gambito da Dama Recusado. **Desta vez você encontra os lances das brancas.**',
    "Same line, no explanations. **You find White's moves.** Hints are there if you get stuck.":
      'Mesma linha, sem explicações. **Você encontra os lances das brancas.** As dicas estão aí se você travar.',
    "Let's go": 'Vamos lá',
    '**One of the two most popular first moves.**':
      '**Um dos dois primeiros lances mais populares.**',
    "**The move that makes it the Queen's Gambit.**":
      '**O lance que faz disso o Gambito da Dama.**',
    "**Develop, and add pressure on Black's center pawn.**":
      '**Desenvolva e aumente a pressão no peão central das pretas.**',
    '**Pin the knight to the queen.**': '**Crave o cavalo na dama.**',
    '**Support d4 and free the other bishop.**':
      '**Apoie d4 e libere o outro bispo.**',
    '**A second defender for the center.**':
      '**Um segundo defensor para o centro.**',
    '**Keep the pin alive.**': '**Mantenha a cravada viva.**',
    '**The gambit pawn finally does its job.**':
      '**O peão do gambito finalmente cumpre seu papel.**',
    '**Cash in the pin from move 4.**': '**Aproveite a cravada do lance 4.**',
    '**The key central trade.**': '**A troca central decisiva.**',
    '**The c-file is wide open. Claim it first.**':
      '**A coluna c está escancarada. Tome-a primeiro.**',
    '**The last bishop, aiming at the kingside.**':
      '**O último bispo, mirando a ala do rei.**',
    '**Development done. Get the king safe.**':
      '**Desenvolvimento concluído. Coloque o rei em segurança.**',
    '**Hit d5 and b6 at the same time.**': '**Ataque d5 e b6 ao mesmo tempo.**',
    '**The second open file. Double up on it.**':
      '**A segunda coluna aberta. Dobre nela.**',
    '**The whole line, from memory.** Trade on d5, take the c- and d-files, hit d5 and b6.':
      '**A linha inteira, de memória.** Troque em d5, tome as colunas c e d, ataque d5 e b6.',
    'Not this line. **Think back to the moves you just played.**':
      'Não é essa linha. **Lembre-se dos lances que você acabou de jogar.**',
  },
  'l3-d13-outposts': {
    Outposts: 'Postos avançados',
    'Lesson complete.': 'Lição concluída.',
    'An outpost is a square the enemy pawns can never reach, guarded by one of yours. **Remove the guard before you land, use the holes their pawns leave, and check every route.**':
      'Um posto avançado é uma casa que os peões inimigos nunca alcançam, protegida por um dos seus. **Elimine o protetor antes de pousar, use os buracos que os peões deles deixam e confira cada rota.**',
    "Rooks want open files. Bishops want open diagonals. **A knight wants an outpost:** a square on the enemy side that their pawns can never attack, guarded by one of yours. **Park a knight there and it's a monster for the rest of the game.**":
      'Torres querem colunas abertas. Bispos querem diagonais abertas. **Um cavalo quer um posto avançado:** uma casa no lado inimigo que os peões deles nunca podem atacar, protegida por um dos seus. **Estacione um cavalo ali e ele vira um monstro pelo resto da partida.**',
    Start: 'Começar',
    'What counts as an outpost': 'O que conta como posto avançado',
    "**c5 and e6 are outposts for White.** No black pawn can ever attack them, and a white pawn already guards each one: d4 guards c5, f5 guards e6. **e4 is an outpost for Black**, guarded by d5. Two things, every time: **their pawns can't touch it, and one of yours defends it.**":
      '**c5 e e6 são postos avançados das brancas.** Nenhum peão preto pode atacá-las, e um peão branco já protege cada uma: d4 protege c5, f5 protege e6. **e4 é um posto avançado das pretas**, protegido por d5. Duas coisas, sempre: **os peões deles não podem tocá-lo, e um dos seus o defende.**',
    OUTPOST: 'POSTO AVANÇADO',
    'BLACK OUTPOST': 'POSTO DAS PRETAS',
    "Don't land too early": 'Não pouse cedo demais',
    '**d5 is a great outpost for your knight.** Jump there now, though, and Black just trades it off: **Nxd5, exd5, and your knight is gone from it.** The guard has to go first.':
      '**d5 é um ótimo posto avançado para o seu cavalo.** Se você pular para lá agora, porém, as pretas simplesmente o trocam: **Nxd5, exd5, e seu cavalo sai de lá.** O protetor precisa sair primeiro.',
    GUARD: 'PROTETOR',
    'Remove the guard': 'Elimine o protetor',
    '**Bxf6!** Trade off the piece that guards the outpost, **not the piece you want sitting there.**':
      '**Bxf6!** Troque a peça que protege o posto avançado, **não a peça que você quer colocar lá.**',
    'Bxf6. Black takes back. **Now nothing can ever challenge d5.**':
      'Bxf6. As pretas recapturam. **Agora nada pode desafiar d5.**',
    'Now land': 'Agora pouse',
    '**Nd5!** Guarded by e4, untouchable by any black pawn, nothing left to trade it off. **Same square as before, and this time the knight stays.**':
      '**Nd5!** Protegido por e4, intocável por qualquer peão preto, sem nada para trocá-lo. **Mesma casa de antes, e desta vez o cavalo fica.**',
    'OUTPOST!': 'POSTO AVANÇADO!',
    'Doubled pawns leave a hole': 'Peões dobrados deixam um buraco',
    "**White's doubled f-pawns leave a hole on f4.** Neither can ever cover it, and White has no e- or g-pawn to do it either. **That square will never be contested by a pawn.**":
      '**Os peões dobrados de f das brancas deixam um buraco em f4.** Nenhum deles pode cobri-lo, e as brancas não têm peão de e nem de g para isso. **Essa casa nunca será disputada por um peão.**',
    DOUBLED: 'DOBRADAS',
    HOLE: 'BURACO',
    'Head for the hole': 'Rumo ao buraco',
    '**Nh5.** The knight heads for the hole: **f6, h5, f4. Two jumps.**':
      '**Nh5.** O cavalo vai para o buraco: **f6, h5, f4. Dois saltos.**',
    'Land on it': 'Pouse nele',
    "**Nf4!** The outpost, guarded by your e5 pawn, right in the middle of White's camp. **A doubled pawn isn't abstract. It's a square with your name on it.**":
      '**Nf4!** O posto avançado, protegido pelo seu peão de e5, bem no meio do campo das brancas. **Um peão dobrado não é abstrato. É uma casa com o seu nome.**',
    'Two routes': 'Duas rotas',
    '**e5 is your outpost:** Black has no f-pawn, so no black pawn can ever attack it, and d4 guards it. The knight on f2 can get there **through d3 or through g4.** Check both first.':
      '**e5 é o seu posto avançado:** as pretas não têm peão de f, então nenhum peão preto pode atacá-lo, e d4 o protege. O cavalo em f2 pode chegar lá **por d3 ou por g4.** Confira as duas primeiro.',
    'One road is closed': 'Um caminho está fechado',
    "**Black's bishop on a6 covers d3.** Play Nd3 and the bishop just takes it. **One road is closed.**":
      '**O bispo preto em a6 cobre d3.** Jogue Nd3 e o bispo simplesmente captura. **Um caminho está fechado.**',
    COVERED: 'COBERTA',
    'Take the other road': 'Pegue o outro caminho',
    "**Ng4!** This route doesn't cross the bishop's diagonal at all.":
      '**Ng4!** Esta rota não cruza a diagonal do bispo.',
    'Safe on the outpost': 'Seguro no posto avançado',
    '**Ne5!** Safe on the outpost. **Check both routes before you commit.** If they can only block one, the other is yours.':
      '**Ne5!** Seguro no posto avançado. **Confira as duas rotas antes de se comprometer.** Se eles só conseguem bloquear uma, a outra é sua.',
    'Find the outpost move': 'Encontre o lance do posto avançado',
    "**White to move.** d5 is the outpost. **Don't jump there yet.** Deal with its guard first.":
      '**Brancas jogam.** d5 é o posto avançado. **Não pule para lá ainda.** Cuide do protetor dele primeiro.',
    'Now you play it': 'Agora você joga',
    'The same three ideas, plus one new position. **No explanations. Find the moves.** Hints are there if you need them.':
      'As mesmas três ideias, mais uma posição nova. **Sem explicações. Encontre os lances.** As dicas estão aí se você precisar.',
    "Let's go": 'Vamos lá',
    'Not yet. **Nxd5 exd5** and your knight is traded off the outpost. **Remove the guard first.**':
      'Ainda não. **Nxd5 exd5** e seu cavalo é trocado no posto avançado. **Elimine o protetor primeiro.**',
    '**The knight on f6 is the only piece that can ever take on d5.**':
      '**O cavalo em f6 é a única peça que pode capturar em d5.**',
    'Not yet. **Trade off the piece guarding d5 first.**':
      'Ainda não. **Troque primeiro a peça que protege d5.**',
    '**Now land on the outpost.**': '**Agora pouse no posto avançado.**',
    'Not that. **The knight goes to d5.**':
      'Não é isso. **O cavalo vai para d5.**',
    '**Nd5.** Trade the guard, then land. **The knight stays for good.**':
      '**Nd5.** Troque o protetor e depois pouse. **O cavalo fica de vez.**',
    "**Black to move.** White's doubled f-pawns left a hole. **Find your knight's path to it.**":
      '**Pretas jogam.** Os peões dobrados de f das brancas deixaram um buraco. **Encontre o caminho do seu cavalo até ele.**',
    '**f4: no white pawn can ever cover it.**':
      '**f4: nenhum peão branco pode cobri-la.**',
    "Not the right direction. **Where's the square White's pawns can never cover?**":
      'Não é essa a direção. **Qual é a casa que os peões brancos nunca podem cobrir?**',
    '**Land in the hole.**': '**Pouse no buraco.**',
    'Not that. **The knight goes to f4.**':
      'Não é isso. **O cavalo vai para f4.**',
    '**Nf4.** Parked in the hole, guarded by your e5 pawn.':
      '**Nf4.** Estacionado no buraco, protegido pelo seu peão de e5.',
    '**White to move.** e5 is the outpost. **There are two ways there, and one is closed.** Find the other.':
      '**Brancas jogam.** e5 é o posto avançado. **Há dois caminhos até lá, e um está fechado.** Encontre o outro.',
    "That hangs the knight. **Black's bishop on a6 covers d3.** Use the other route.":
      'Isso deixa o cavalo pendurado. **O bispo preto em a6 cobre d3.** Use a outra rota.',
    "**The a6 bishop's diagonal runs through d3.**":
      '**A diagonal do bispo de a6 passa por d3.**',
    'Not this path. **The knight has two routes to e5, and one is blocked.**':
      'Não é esse caminho. **O cavalo tem duas rotas até e5, e uma está bloqueada.**',
    '**Land on the outpost.**': '**Pouse no posto avançado.**',
    'Not that. **The knight goes to e5.**':
      'Não é isso. **O cavalo vai para e5.**',
    '**Ne5.** Safe on the outpost, through the road that stayed open.':
      '**Ne5.** Seguro no posto avançado, pelo caminho que continuou aberto.',
    'New position': 'Posição nova',
    '**White to move.** No hint about the square this time. **Find the best outpost for your knight, then the path there.**':
      '**Brancas jogam.** Desta vez, nenhuma dica sobre a casa. **Encontre o melhor posto avançado para o seu cavalo e depois o caminho até lá.**',
    '**d5: no black pawn can ever attack it, and your e4 pawn guards it.**':
      '**d5: nenhum peão preto pode atacá-la, e seu peão de e4 a protege.**',
    "Not yet. **Find a square Black's pawns can never attack that one of yours guards.** Then the path.":
      'Ainda não. **Encontre uma casa que os peões pretos nunca podem atacar e que um dos seus protege.** Depois o caminho.',
    '**Nd5.** You found the square and the road. **Nothing can ever touch it there.**':
      '**Nd5.** Você encontrou a casa e o caminho. **Nada pode tocá-lo ali.**',
  },
  'l3-d14-game-vs-lara': {
    'Game vs Lara': 'Partida contra Lara',
    'Game over vs. Lara ({rating})': 'Fim de partida contra Lara ({rating})',
    'Lara ({rating})': 'Lara ({rating})',
    'Rated 1300–1500': 'Rating 1300–1500',
    'Meet Lara': 'Conheça a Lara',
    "**A step up from Ben.** Lara attacks first and asks questions later. Today's rating: **{rating}**. Full game, no hints.":
      '**Um degrau acima do Ben.** Lara ataca primeiro e pergunta depois. Rating de hoje: **{rating}**. Partida completa, sem dicas.',
    Ready: 'Vamos jogar',
    Attacker: 'Atacante',
    "Make your first move **whenever you're ready**.":
      'Faça seu primeiro lance **quando quiser**.',
    'Second game at this level, done. **No puzzles, no hints, just you.**':
      'Segunda partida neste nível, concluída. **Sem problemas, sem dicas, só você.**',
    'This one bites back a little harder. Stay sharp.':
      'Esta morde de volta um pouco mais forte. Fique atento.',
    "I don't hang pieces. Let's see if you do.":
      'Eu não deixo peças penduradas. Vamos ver se você deixa.',
    'Every loose square is a target.': 'Cada casa solta é um alvo.',
    'Nice. I had that one prepared too.':
      'Boa. Eu também tinha preparado essa.',
    'You think, I calculate. Fair fight.':
      'Você pensa, eu calculo. Luta justa.',
    "I like this position. You shouldn't.":
      'Eu gosto desta posição. Você não deveria.',
    'Tempo matters more than material. Remember that.':
      'O tempo importa mais que o material. Lembre-se disso.',
    'Still standing. Good.': 'Ainda de pé. Ótimo.',
    "That move has a hole in it. I'm looking.":
      'Esse lance tem um buraco. Estou de olho.',
    "You've improved since Ben. So have I.":
      'Você melhorou desde o Ben. Eu também.',
  },
  'l3-d15-hook-mate': {
    'Hook Mate': 'Mate do gancho',
    'Lesson complete.': 'Lição concluída.',
    "Hook mate: **box the king with its own pawns, let the knight cover what's left, then bring the rook in.** Six real puzzles down. The pattern is yours.":
      'Mate do gancho: **encurrale o rei com os próprios peões, deixe o cavalo cobrir o que sobra e depois traga a torre.** Seis problemas reais resolvidos. O padrão é seu.',
    'Hook mate': 'Mate do gancho',
    "A king boxed in by its own pawns, **a knight covering the escape squares**, and a rook finishing it from a distance. **The knight's L-shaped reach is the hook** that closes the last way out.":
      'Um rei encurralado pelos próprios peões, **um cavalo cobrindo as casas de fuga** e uma torre finalizando de longe. **O alcance em L do cavalo é o gancho** que fecha a última saída.',
    Start: 'Começar',
    'The box': 'A caixa',
    "**Look at the king first.** g7 is its own pawn. **The knight on f6 reaches both g8 and h7 at once.** That's the hook: one knight, two escape squares.":
      '**Olhe primeiro para o rei.** g7 é um peão dele. **O cavalo em f6 alcança g8 e h7 ao mesmo tempo.** Esse é o gancho: um cavalo, duas casas de fuga.',
    KING: 'REI',
    'OWN PAWN': 'PEÃO DELE',
    HOOK: 'GANCHO',
    'The rook finishes': 'A torre finaliza',
    '**Ra8#.** The rook checks from across the board, and every square around the king is already covered. **The knight does the quiet work, the rook just shows up.**':
      '**Ra8#.** A torre dá xeque do outro lado do tabuleiro, e todas as casas em volta do rei já estão cobertas. **O cavalo faz o trabalho silencioso, a torre só aparece.**',
    'The other corner': 'O outro canto',
    '**a7 and b7 are its own pawns.** The knight on c6 reaches **b8, the only square left.** Boxed in, same as before.':
      '**a7 e b7 são peões dele.** O cavalo em c6 alcança **b8, a única casa que sobra.** Encurralado, igual a antes.',
    '**Rd8#.** Two boards, two corners, one mechanism: **pawns box the king, the knight covers the rest, the rook comes in from far away.**':
      '**Rd8#.** Dois tabuleiros, dois cantos, um mecanismo: **os peões encurralam o rei, o cavalo cobre o resto, a torre chega de longe.**',
    'Mate in 2': 'Mate em 2',
    "**Black to move. Mate in 2.** White's king is short on room. **Find the check that drives it to a worse square.**":
      '**Pretas jogam. Mate em 2.** O rei branco tem pouco espaço. **Encontre o xeque que o empurra para uma casa pior.**',
    'Now you find it': 'Agora encontre você',
    'Six real Hook mates. **Each one ends only when the mate lands.** Hints are there if you need them.':
      'Seis mates do gancho reais. **Cada um só termina quando o mate acontece.** As dicas estão aí se você precisar.',
    "Let's go": 'Vamos lá',
    '**The first rank is open.** Check along it.':
      '**A primeira fileira está aberta.** Dê xeque por ela.',
    "Not forcing enough. **Check along the back rank, where the king can't block or take.**":
      'Não é forçante o bastante. **Dê xeque pela última fileira, onde o rei não pode bloquear nem capturar.**',
    'Kg2. **The king stepped onto the g-file.**':
      'Kg2. **O rei pisou na coluna g.**',
    '**Use the g-file.**': '**Use a coluna g.**',
    'The king just stepped onto the g-file. **Use it.**':
      'O rei acabou de pisar na coluna g. **Use-a.**',
    '**Rd1+.** Check along the first rank. The king has to move.':
      '**Rd1+.** Xeque pela primeira fileira. O rei precisa se mexer.',
    '**Rg1#.** Your knight on f3 covers the squares next to the king, and **the rook finishes it.**':
      '**Rg1#.** Seu cavalo em f3 cobre as casas ao lado do rei, e **a torre finaliza.**',
    '**Black to move. Mate in 2.** The king is boxed in by its own pawns. **Find the check that leaves it one square.**':
      '**Pretas jogam. Mate em 2.** O rei está encurralado pelos próprios peões. **Encontre o xeque que deixa só uma casa para ele.**',
    "**A knight check the king can't walk away from.**":
      '**Um xeque de cavalo do qual o rei não consegue se afastar.**',
    'ONLY SQUARE': 'ÚNICA CASA',
    "Not quite. **Look for a knight check the king can't just walk away from.**":
      'Quase. **Procure um xeque de cavalo do qual o rei não consegue simplesmente se afastar.**',
    'Kg4, his only move.': 'Kg4, o único lance dele.',
    '**Take the pawn right next to the king.**':
      '**Capture o peão bem ao lado do rei.**',
    'The king is cornered. **One of your pieces can capture right next to it.**':
      'O rei está encurralado. **Uma das suas peças pode capturar bem ao lado dele.**',
    '**Nf5+.** Check, and **the king has exactly one square.**':
      '**Nf5+.** Xeque, e **o rei tem exatamente uma casa.**',
    "**Rxg3#.** The rook takes the king's last cover, and **the knight on f5 seals the rest.**":
      '**Rxg3#.** A torre tira a última proteção do rei, e **o cavalo em f5 fecha o resto.**',
    "**White to move. Mate in 2.** Black's king is still in the center. **Find the knight check that drives it where your rook already aims.**":
      '**Brancas jogam. Mate em 2.** O rei preto ainda está no centro. **Encontre o xeque de cavalo que o empurra para onde sua torre já mira.**',
    '**Your rook already looks down the f-file.**':
      '**Sua torre já olha pela coluna f.**',
    'Not this one. **Look for a knight check.** Then look at the f-file.':
      'Não é esse. **Procure um xeque de cavalo.** Depois olhe para a coluna f.',
    'Kf8.': 'Kf8.',
    '**Look at what your rook on f1 already sees.**':
      '**Veja o que sua torre em f1 já enxerga.**',
    '**Nd6+.** Check, and **the f-file is about to matter.**':
      '**Nd6+.** Xeque, e **a coluna f está prestes a fazer diferença.**',
    '**Rxf7#.** The knight on d6 and the pawn on e5 cover everything else. **The rook just had to arrive.** Ke7 instead ends the same way.':
      '**Rxf7#.** O cavalo em d6 e o peão em e5 cobrem todo o resto. **A torre só precisava chegar.** Se Ke7, termina do mesmo jeito.',
    'Mate in 3': 'Mate em 3',
    '**Black to move. Mate in 3**, the longest one here. **Start with a knight check and keep the pressure on.**':
      '**Pretas jogam. Mate em 3**, o mais longo daqui. **Comece com um xeque de cavalo e mantenha a pressão.**',
    '**A knight check that also opens the first rank for your rook.**':
      '**Um xeque de cavalo que também abre a primeira fileira para a sua torre.**',
    'Not forcing. **Find a knight check that also opens a line for your rook.**':
      'Não é forçante. **Encontre um xeque de cavalo que também abra uma linha para a sua torre.**',
    'Kh1.': 'Kh1.',
    '**Move the same knight again, with check.**':
      '**Mova o mesmo cavalo de novo, com xeque.**',
    'Keep going. **Move the same knight again.**':
      'Continue. **Mova o mesmo cavalo de novo.**',
    'Kh2, forced.': 'Kh2, forçado.',
    '**Bring the rook to the file the king just landed on.**':
      '**Leve a torre para a coluna onde o rei acabou de parar.**',
    'One more. **Bring the rook down to the king.**':
      'Mais um. **Desça a torre até o rei.**',
    '**Nf1+.** Check, and **the rook on a1 now sees down the first rank.**':
      '**Nf1+.** Xeque, e **a torre em a1 agora enxerga a primeira fileira.**',
    '**Ng3+.** The knight keeps checking and **covers the escape squares.**':
      '**Ng3+.** O cavalo continua dando xeque e **cobre as casas de fuga.**',
    '**Rh1#.** One knight doing all the forcing, the rook finishing from across the board. **Same hook, one extra step.**':
      '**Rh1#.** Um cavalo forçando tudo, a torre finalizando do outro lado do tabuleiro. **O mesmo gancho, com um passo a mais.**',
    '**White to move. Mate in 3.** Your knight on f6 is already in place. **Clear the back rank for your rook.**':
      '**Brancas jogam. Mate em 3.** Seu cavalo em f6 já está no lugar. **Libere a última fileira para a sua torre.**',
    '**The back rank is the road.** Start with a capture that gives check.':
      '**A última fileira é o caminho.** Comece com uma captura que dá xeque.',
    'Not forcing. **Start with a rook capture that gives check.**':
      'Não é forçante. **Comece com uma captura de torre que dá xeque.**',
    'Bf8, the only block.': 'Bf8, o único bloqueio.',
    '**Take the blocker, with check again.**':
      '**Capture a peça que bloqueia, com xeque de novo.**',
    '**Take the bishop on f8.**': '**Capture o bispo em f8.**',
    'Kg7, forced.': 'Kg7, forçado.',
    '**The knight guards g8.** Put the rook there.':
      '**O cavalo protege g8.** Coloque a torre ali.',
    'One more. **The knight on f6 protects the mating square.**':
      'Mais um. **O cavalo em f6 protege a casa do mate.**',
    '**Rxd8+!** Check along the back rank.':
      '**Rxd8+!** Xeque pela última fileira.',
    '**Rxf8+.** The blocker is gone. **The king has to step out.**':
      '**Rxf8+.** A peça que bloqueava se foi. **O rei precisa sair.**',
    "**Rg8#.** The knight guards the rook and h7, the g5 pawn covers f6 and h6, and f7 and g6 are the king's own pawns. **The hook, closed.**":
      '**Rg8#.** O cavalo protege a torre e h7, o peão de g5 cobre f6 e h6, e f7 e g6 são peões do próprio rei. **O gancho, fechado.**',
    "**White to move. Mate in 3.** Black's king is out on f5, **and your knight on g4 already guards squares around it.**":
      '**Brancas jogam. Mate em 3.** O rei preto está fora, em f5, **e seu cavalo em g4 já protege casas em volta dele.**',
    '**Check the king along its own rank.**':
      '**Dê xeque no rei pela própria fileira dele.**',
    'Not forcing. **Check the king along the 5th rank.**':
      'Não é forçante. **Dê xeque no rei pela 5ª fileira.**',
    'Rc5. **Black blocks with the rook.**':
      'Rc5. **As pretas bloqueiam com a torre.**',
    '**Take the blocker, with check.**':
      '**Capture a peça que bloqueia, com xeque.**',
    '**Take the rook on c5.**': '**Capture a torre em c5.**',
    'e5, the only block left.': 'e5, o único bloqueio que sobra.',
    '**Take on e5. The knight guards it.**':
      '**Capture em e5. O cavalo protege essa casa.**',
    'One more. **Take the pawn that just blocked.**':
      'Mais um. **Capture o peão que acabou de bloquear.**',
    '**Rb5+!** Check along the 5th rank.': '**Rb5+!** Xeque pela 5ª fileira.',
    '**Rxc5+.** One blocker gone. **Black has one left.**':
      '**Rxc5+.** Uma peça de bloqueio a menos. **As pretas têm só mais uma.**',
    '**Rxe5#.** The knight on g4 guards the rook and f6, your h-pawn takes g5 and your king takes f4. **Hook mate, in the middle of the board.**':
      '**Rxe5#.** O cavalo em g4 protege a torre e f6, seu peão de h cobre g5 e seu rei cobre f4. **Mate do gancho, no meio do tabuleiro.**',
  },
  'l3-d16-zugzwang': {
    Zugzwang: 'Zugzwang',
    'Lesson complete.': 'Lição concluída.',
    "Zugzwang: every move they have makes things worse, and chess never lets them pass. **Spot it, then don't rush.** Put every piece on its best square first.":
      'Zugzwang: todo lance que eles têm piora as coisas, e o xadrez nunca deixa passar a vez. **Reconheça, e depois não tenha pressa.** Coloque cada peça na sua melhor casa primeiro.',
    'Every move hurts': 'Todo lance machuca',
    "In chess you always have to move. **You can never pass.** Zugzwang is when every move you have makes things worse. Spot it, and **don't rush:** get every piece to its best square first, because the opponent is stuck either way.":
      'No xadrez você sempre precisa jogar. **Nunca dá para passar a vez.** Zugzwang é quando todo lance que você tem piora as coisas. Reconheça isso e **não tenha pressa:** leve cada peça para a sua melhor casa primeiro, porque o adversário está preso de qualquer jeito.',
    Start: 'Começar',
    'You have to move': 'Você é obrigado a jogar',
    "**You're White, and it's your move. That's the problem.** The king can't take the pawn: Black's king guards it. **Your only legal move is a bad one.** You're in zugzwang: you have to move, and every move hurts.":
      '**Você joga com as brancas, e é a sua vez. Esse é o problema.** O rei não pode capturar o peão: o rei preto o protege. **Seu único lance legal é ruim.** Você está em zugzwang: precisa jogar, e todo lance machuca.',
    ZUGZWANG: 'ZUGZWANG',
    GUARDED: 'PROTEGIDA',
    'The only move': 'O único lance',
    "**Play it.** Follow the arrow. **It's the only legal move you have.**":
      '**Jogue.** Siga a seta. **É o único lance legal que você tem.**',
    'ONLY MOVE': 'ÚNICO LANCE',
    'Follow the arrow: **Kd2.**': 'Siga a seta: **Kd2.**',
    '**Kd2** is the only legal move.': '**Kd2** é o único lance legal.',
    "Kf2. **Now e1 is covered, and nothing can stop the pawn.** It's queening.":
      'Kf2. **Agora e1 está coberta, e nada pode parar o peão.** Ele vai promover.',
    QUEENS: 'PROMOVE',
    SUPPORT: 'APOIO',
    "**Kf2.** Now e1 is covered and nothing can stop the pawn. **It's queening, and Black wins**, only because you had to move. If you could pass, it's a draw. **That's zugzwang.**":
      '**Kf2.** Agora e1 está coberta e nada pode parar o peão. **Ele vai promover, e as pretas ganham**, só porque você era obrigado a jogar. Se você pudesse passar a vez, seria empate. **Isso é zugzwang.**',
    'Your task': 'Sua tarefa',
    "**Your job: drive Black's king into the corner.** The moment it's there, you can put Black in zugzwang and win the game. **Look for a brilliant sacrifice.** Stuck? Tap **Hint**.":
      '**Sua tarefa: levar o rei preto para o canto.** No momento em que ele estiver lá, você pode colocar as pretas em zugzwang e ganhar a partida. **Procure um sacrifício brilhante.** Travou? Toque em **Dica**.',
    'BOXED IN': 'ENCURRALADO',
    CORNER: 'CANTO',
    STUCK: 'PRESO',
    "Kc1 boxes the king in too. **Black's g-pawn queens on g1 later, and on the first rank that's check.** On c2 your king is safe from it. **Play Kc2.**":
      'Kc1 também encurrala o rei. **O peão de g das pretas promove em g1 depois, e na primeira fileira isso é xeque.** Em c2 seu rei está a salvo disso. **Jogue Kc2.**',
    '**Give up the rook.** Drag the king into the corner.':
      '**Entregue a torre.** Arraste o rei para o canto.',
    'Not that. **A rook sacrifice drags the king into the corner.**':
      'Não é isso. **Um sacrifício de torre arrasta o rei para o canto.**',
    "Kxa1. **Black's king lands on a1**, the worst square on the board for it.":
      'Kxa1. **O rei preto vai parar em a1**, a pior casa do tabuleiro para ele.',
    '**Kc2.** Take away b1 and b2, and keep your king off the first rank.':
      '**Kc2.** Tire b1 e b2, e mantenha seu rei fora da primeira fileira.',
    'Not that. **Kc2** takes away b1 and b2, and keeps your king off the first rank.':
      'Não é isso. **Kc2** tira b1 e b2, e mantém seu rei fora da primeira fileira.',
    "h5. **The only legal move Black has, and it helps you.** That's zugzwang.":
      'h5. **O único lance legal das pretas, e ele ajuda você.** Isso é zugzwang.',
    '**Take on h5.** Your pawn runs from there.':
      '**Capture em h5.** Seu peão corre a partir dali.',
    '**Take the pawn on h5.**': '**Capture o peão em h5.**',
    'g4. Black has nothing else.': 'g4. As pretas não têm mais nada.',
    '**Push the h-pawn.**': '**Avance o peão de h.**',
    '**Keep pushing the h-pawn.**': '**Continue avançando o peão de h.**',
    'g3.': 'g3.',
    '**One more step.**': '**Mais um passo.**',
    '**Push it to h7.**': '**Avance até h7.**',
    'g2. Too slow.': 'g2. Lento demais.',
    "**Promote to a queen. It's mate.**": '**Promova a dama. É mate.**',
    '**h8=Q#.**': '**h8=Q#.**',
    '**Ra1!!** A rook sacrifice, and **the only move that wins.**':
      '**Ra1!!** Um sacrifício de torre, e **o único lance que ganha.**',
    "**Kc2! This is zugzwang.** Black's king can't move, and Black still has to play something. **Every move it has works against it.** Kc2, not Kc1: when Black's g-pawn queens on g1, a king on the first rank is in check. **On c2 it's safe.**":
      '**Kc2! Isso é zugzwang.** O rei preto não pode se mexer, e as pretas ainda precisam jogar alguma coisa. **Todo lance que elas têm joga contra elas.** Kc2, não Kc1: quando o peão de g das pretas promove em g1, um rei na primeira fileira está em xeque. **Em c2 ele está seguro.**',
    '**h8=Q#.** After Kc2, Black never got one useful move. **No flashy attack. The other side just ran out of moves.**':
      '**h8=Q#.** Depois de Kc2, as pretas nunca tiveram um lance útil. **Nenhum ataque espetacular. O outro lado só ficou sem lances.**',
    'Quick check': 'Teste rápido',
    'In your own words: **what is zugzwang?**':
      'Com as suas palavras: **o que é zugzwang?**',
    'Every legal move makes your position worse, and you still have to move':
      'Todo lance legal piora a sua posição, e mesmo assim você precisa jogar',
    'You have no legal moves at all, and it is a draw':
      'Você não tem nenhum lance legal, e é empate',
    "A forced checkmate that can't be avoided":
      'Um xeque-mate forçado que não dá para evitar',
    "Right. **Zugzwang isn't about having no moves.** It's about every move you do have being bad, and chess never lets you pass.":
      'Certo. **Zugzwang não é ficar sem lances.** É quando todo lance que você tem é ruim, e o xadrez nunca deixa você passar a vez.',
    'Not quite. **No legal moves at all is stalemate.** Zugzwang is when you must move and every option makes things worse.':
      'Quase. **Não ter nenhum lance legal é afogamento.** Zugzwang é quando você precisa jogar e toda opção piora as coisas.',
    "Your opponent is already in zugzwang, and you haven't struck yet. **What's the smart move first?**":
      'Seu adversário já está em zugzwang, e você ainda não atacou. **Qual é o lance inteligente primeiro?**',
    'Take your time and put every piece on its best square':
      'Ir com calma e colocar cada peça na sua melhor casa',
    'Attack right away with the most forcing move':
      'Atacar na hora com o lance mais forçante',
    'Trade pieces as fast as possible': 'Trocar peças o mais rápido possível',
    "Right. **There's no rush.** They're stuck whatever they play, so use the free moves to make your position as strong as it gets.":
      'Certo. **Não há pressa.** Eles estão presos seja o que for que joguem, então use os lances livres para deixar sua posição o mais forte possível.',
    "Not the idea. **When they're in zugzwang, time is on your side.** Spend a few moves making your pieces as strong as possible first.":
      'Não é essa a ideia. **Quando eles estão em zugzwang, o tempo está do seu lado.** Gaste alguns lances deixando suas peças o mais fortes possível primeiro.',
    'Total zugzwang': 'Zugzwang total',
    "**White to move.** Black's king is stuck between its own pieces. **Find the rook move that leaves Black no useful move anywhere.**":
      '**Brancas jogam.** O rei preto está preso entre as próprias peças. **Encontre o lance de torre que deixa as pretas sem nenhum lance útil.**',
    'Now you find it': 'Agora encontre você',
    'Two positions. **Spot the zugzwang, then finish it.** Each one ends only when the mate lands.':
      'Duas posições. **Reconheça o zugzwang e depois finalize.** Cada uma só termina quando o mate acontece.',
    "Let's go": 'Vamos lá',
    "**The king can't move at all.** Take away every other piece's safe option too.":
      '**O rei não pode se mexer.** Tire também a opção segura de cada outra peça.',
    "CAN'T MOVE": 'NÃO PODE MEXER',
    "Not forcing enough. **Find a rook move that takes away the bishop's and the pawn's safe options too.**":
      'Não é forçante o bastante. **Encontre um lance de torre que também tire as opções seguras do bispo e do peão.**',
    '**Every move Black has loses.** Find the mate.':
      '**Todo lance das pretas perde.** Encontre o mate.',
    '**Mate in one.** Look at what Black just gave up.':
      '**Mate em um.** Veja o que as pretas acabaram de abandonar.',
    'Not mate. **Look at what Black just gave up.**':
      'Não é mate. **Veja o que as pretas acabaram de abandonar.**',
    '**Ra6! Zugzwang.** Any bishop move allows Rxa7#, and bxa6 allows b7#.':
      '**Ra6! Zugzwang.** Qualquer lance de bispo permite Rxa7#, e bxa6 permite b7#.',
    "**Mate.** It didn't matter what Black played. **Every move lost the same way.**":
      '**Mate.** Não importava o que as pretas jogassem. **Todo lance perdia do mesmo jeito.**',
    'Squeeze to mate': 'Aperte até o mate',
    "**White to move.** This one's tricky. **Try it yourself first.** Stuck? Hit **Hint** any time.":
      '**Brancas jogam.** Este é traiçoeiro. **Tente sozinho primeiro.** Travou? Toque em **Dica** quando quiser.',
    '**The pawn on g7 is one square from queening.** What if you promote it, even as a sacrifice?':
      '**O peão em g7 está a uma casa da promoção.** E se você promover, mesmo como sacrifício?',
    PROMOTE: 'PROMOVA',
    'Not yet. **The g7 pawn can promote right now, with check.**':
      'Ainda não. **O peão de g7 pode promover agora mesmo, com xeque.**',
    'Kxg8, forced.': 'Kxg8, forçado.',
    '**Walk your king toward the corner.**':
      '**Leve seu rei em direção ao canto.**',
    "Keep squeezing. **Bring your king in. There's nowhere to hide.**":
      'Continue apertando. **Traga seu rei. Não há onde se esconder.**',
    'Kh8, the only square left.': 'Kh8, a única casa que sobra.',
    '**One more step. Close the net.**': '**Mais um passo. Feche a rede.**',
    'One more step. **Close the net completely.**':
      'Mais um passo. **Feche a rede por completo.**',
    "**Zugzwang.** The king can't move, only the e-pawn can.":
      '**Zugzwang.** O rei não pode se mexer, só o peão de e.',
    '**The bishop covers the last square.**':
      '**O bispo cobre a última casa.**',
    'Finish it. **Bring the bishop to the square that covers every escape.**':
      'Finalize. **Leve o bispo para a casa que cobre todas as fugas.**',
    '**g8=Q+!** A queen sacrifice. **Black has to take.**':
      '**g8=Q+!** Um sacrifício de dama. **As pretas precisam capturar.**',
    '**Ke6.** The king is pushed toward the corner.':
      '**Ke6.** O rei é empurrado em direção ao canto.',
    "**Kf7! Pure zugzwang.** Black's king is boxed into the corner.":
      '**Kf7! Zugzwang puro.** O rei preto está encurralado no canto.',
    "**Bg7#.** You gave up a queen to drag the king into the corner. **Zugzwang doesn't care about material**, only whether the other side has a move that doesn't hurt.":
      '**Bg7#.** Você entregou uma dama para arrastar o rei para o canto. **O zugzwang não liga para material**, só para se o outro lado tem um lance que não machuca.',
  },
  'l3-d17-pawn-structures': {
    'Pawn Structures: Basics': 'Estruturas de peões: o básico',
    'Lesson complete.': 'Lição concluída.',
    'Center, chain, isolated, doubled, double-isolated, tripled, passed, protected passed, decoy, hanging, backward. **You can name them on sight now.** Next comes what to do with each one.':
      'Centro, cadeia, isolado, dobrados, dobrados e isolados, triplicados, passado, passado protegido, isca, pendentes, atrasado. **Agora você reconhece todos à primeira vista.** Depois vem o que fazer com cada um.',
    'Pawn Structure Types': 'Tipos de estrutura de peões',
    'The shape your pawns make **decides what your pieces can do** for the rest of the game. Today: 11 structures, one at a time, then a short quiz.':
      'A forma dos seus peões **decide o que suas peças podem fazer** pelo resto da partida. Hoje: 11 estruturas, uma de cada vez, e depois um quiz rápido.',
    Start: 'Começar',
    'Pawn center': 'Centro de peões',
    '**Two pawns side by side in the middle**, here d4 and e4. Together they **control c5, d5, e5 and f5.** That is the strongest center you can build. Fewer good squares for the opponent, more for you.':
      '**Dois peões lado a lado no meio**, aqui d4 e e4. Juntos eles **controlam c5, d5, e5 e f5.** É o centro mais forte que você pode montar. Menos casas boas para o adversário, mais para você.',
    CENTER: 'CENTRO',
    'Pawn chain': 'Cadeia de peões',
    '**Pawns on a diagonal, each one protecting the pawn in front.** f2 guards e3, e3 guards d4, d4 guards c5. Very hard to break through the middle. **The weak link is the base, f2:** nobody protects it. Attacking a chain? **Aim at the base.**':
      '**Peões em diagonal, cada um protegendo o da frente.** f2 protege e3, e3 protege d4, d4 protege c5. Muito difícil de romper pelo meio. **O elo fraco é a base, f2:** ninguém a protege. Vai atacar uma cadeia? **Mire na base.**',
    BASE: 'BASE',
    'Isolated pawn': 'Peão isolado',
    "**No friendly pawn on either neighboring file.** Nothing on c, nothing on e, so **no pawn can ever protect d4.** Only pieces can, and pieces hate babysitting. Not fatal. **A long-term weakness you'll be watching all game.**":
      '**Nenhum peão amigo nas duas colunas vizinhas.** Nada em c, nada em e, então **nenhum peão pode proteger d4.** Só peças podem, e peças detestam ficar de babá. Não é fatal. **É uma fraqueza de longo prazo que você vai vigiar a partida inteira.**',
    Understood: 'Entendi',
    ISOLATED: 'ISOLADO',
    'Doubled pawns': 'Peões dobrados',
    "**Two pawns of the same color on one file**, here c4 and c3. Could go either way. They can cover extra squares. **They're also slow, can't protect each other, and make easy targets.** Don't create them for no reason. Don't panic when you get them.":
      '**Dois peões da mesma cor na mesma coluna**, aqui c4 e c3. Pode dar certo ou errado. Eles podem cobrir casas a mais. **Também são lentos, não protegem um ao outro e viram alvos fáceis.** Não os crie sem motivo. Não entre em pânico quando os tiver.',
    Onward: 'Adiante',
    DOUBLED: 'DOBRADAS',
    'Double-isolated pawns': 'Peões dobrados e isolados',
    '**Doubled and isolated at once.** d4 and d3, with nothing on c or e to help. Slow, easy to hit, and **they can never form a chain.** As pawn weaknesses go, this is close to the worst.':
      '**Dobrados e isolados ao mesmo tempo.** d4 e d3, sem nada em c ou e para ajudar. Lentos, fáceis de atacar, e **nunca podem formar uma cadeia.** Entre as fraquezas de peões, essa está perto da pior.',
    'Tripled pawns': 'Peões triplicados',
    '**Three pawns on one file.** Same problem as doubled pawns, only bigger. **Three pawns that could cover three files, stuck fighting over one.** You will rarely see it. When you do, **that file is a target for the rest of the game.**':
      '**Três peões na mesma coluna.** O mesmo problema dos peões dobrados, só que maior. **Três peões que poderiam cobrir três colunas, presos disputando uma.** Você vai ver isso raramente. Quando vir, **essa coluna é um alvo pelo resto da partida.**',
    Noted: 'Anotado',
    TRIPLED: 'TRIPLICADOS',
    'Passed pawn': 'Peão passado',
    "**No enemy pawn ahead of it, on its own file or the files next to it.** Only the king or pieces can stop it. **Black's a6 and White's g3 are both passed.** c3 and d3 are not: d6 blocks d3 and covers c5. **The closer a passed pawn gets to queening, the more it's worth.**":
      '**Nenhum peão inimigo à frente dele, na própria coluna ou nas colunas vizinhas.** Só o rei ou as peças podem pará-lo. **O a6 das pretas e o g3 das brancas são ambos passados.** c3 e d3 não são: d6 bloqueia d3 e cobre c5. **Quanto mais perto da promoção, mais vale um peão passado.**',
    PASSED: 'PASSADO',
    'Protected passed pawn': 'Peão passado protegido',
    '**The strongest pawn there is.** d5 is passed: nothing stops it on the way to d1. **And c6 protects it.** A free road plus a bodyguard. **It does its job just standing there.** Push it when the moment is right, not before.':
      '**O peão mais forte que existe.** d5 é passado: nada o impede no caminho até d1. **E c6 o protege.** Caminho livre mais um guarda-costas. **Ele faz o trabalho só de estar ali.** Avance-o quando for a hora certa, não antes.',
    Clear: 'Claro',
    PROTECTED: 'PROTEGIDO',
    'Decoy pawn': 'Peão isca',
    "**A passed pawn far away from the other pawns**, like a3 here. The opponent can't ignore it, or it queens. **So their king has to go chase it**, far from where the real fight is. Often the pawn falls anyway. **The win is what their king left behind.**":
      '**Um peão passado longe dos outros peões**, como a3 aqui. O adversário não pode ignorá-lo, senão ele promove. **Então o rei dele precisa ir atrás dele**, longe de onde está a luta de verdade. Muitas vezes o peão cai mesmo assim. **A vitória está no que o rei dele deixou para trás.**',
    DECOY: 'ISCA',
    'Hanging pawns': 'Peões pendentes',
    '**Two pawns side by side, no friendly pawns on the files next to them.** c4 and d4, nothing on b or e. **They can be a strength or a weakness.** They grab central space and can push together. They can also become two fixed targets. **For now, just recognize them.** When they are good and when they are bad comes in a later lesson.':
      '**Dois peões lado a lado, sem peões amigos nas colunas vizinhas.** c4 e d4, nada em b ou e. **Podem ser uma força ou uma fraqueza.** Eles ganham espaço central e podem avançar juntos. Também podem virar dois alvos fixos. **Por enquanto, só aprenda a reconhecê-los.** Quando são bons e quando são ruins fica para uma lição futura.',
    HANGING: 'PENDENTES',
    'Backward pawn': 'Peão atrasado',
    "**A pawn left behind by its neighbor.** d4 is behind c5, and no pawn can protect it anymore. **The square in front, d5, is covered by Black's c6 pawn**, so pushing just loses it. **A fixed target that can't move forward.**":
      '**Um peão deixado para trás pelo vizinho.** d4 está atrás de c5, e nenhum peão pode mais protegê-lo. **A casa da frente, d5, é coberta pelo peão preto de c6**, então avançar só o perde. **Um alvo fixo que não pode avançar.**',
    "Let's go": 'Vamos lá',
    BACKWARD: 'ATRASADO',
    'NO GO': 'PROIBIDO',
    'Name it': 'Dê o nome',
    '**Name this structure.** Pick the most precise name.':
      '**Dê o nome desta estrutura.** Escolha o nome mais preciso.',
    '**Pawn center.** Two pawns side by side in the middle, controlling four central squares.':
      '**Centro de peões.** Dois peões lado a lado no meio, controlando quatro casas centrais.',
    "That's a **pawn center.** Giveaway: **two pawns side by side** on d4 and e4, not on a diagonal.":
      'Isso é um **centro de peões.** A pista: **dois peões lado a lado** em d4 e e4, não em diagonal.',
    '**Pawn chain.** A diagonal of pawns, each protecting the one in front. The base is the weak link.':
      '**Cadeia de peões.** Uma diagonal de peões, cada um protegendo o da frente. A base é o elo fraco.',
    "That's a **pawn chain.** Giveaway: **one diagonal line**, each pawn protecting the next.":
      'Isso é uma **cadeia de peões.** A pista: **uma única linha diagonal**, cada peão protegendo o seguinte.',
    '**Isolated pawn.** No friendly pawn on either neighboring file, so only pieces can defend it.':
      '**Peão isolado.** Nenhum peão amigo nas duas colunas vizinhas, então só peças podem defendê-lo.',
    "That's an **isolated pawn.** Giveaway: **the c-file and e-file are empty**, so no pawn can ever protect d4.":
      'Isso é um **peão isolado.** A pista: **as colunas c e e estão vazias**, então nenhum peão pode proteger d4.',
    '**Doubled pawns.** Two pawns of the same color on one file.':
      '**Peões dobrados.** Dois peões da mesma cor na mesma coluna.',
    "That's **doubled pawns.** Giveaway: **two pawns on the c-file**, and b2 next to them, so they're not isolated.":
      'Isso são **peões dobrados.** A pista: **dois peões na coluna c**, e b2 ao lado deles, então não estão isolados.',
    '**Double-isolated pawns.** Doubled, with no friendly pawns on the files next to them.':
      '**Peões dobrados e isolados.** Dobrados, sem peões amigos nas colunas vizinhas.',
    "That's **double-isolated pawns.** Giveaway: **two pawns on the d-file and nothing on c or e.** Doubled and isolated at once.":
      'Isso são **peões dobrados e isolados.** A pista: **dois peões na coluna d e nada em c ou e.** Dobrados e isolados ao mesmo tempo.',
    '**Tripled pawns.** Three pawns of the same color on one file.':
      '**Peões triplicados.** Três peões da mesma cor na mesma coluna.',
    "That's **tripled pawns.** Giveaway: **count them. Three pawns on the d-file**, not two.":
      'Isso são **peões triplicados.** A pista: **conte. Três peões na coluna d**, não dois.',
    '**Passed pawns.** a6 and g3 have no enemy pawn ahead of them on their own file or the files next to it.':
      '**Peões passados.** a6 e g3 não têm nenhum peão inimigo à frente, na própria coluna ou nas colunas vizinhas.',
    "That's **passed pawns.** Giveaway: **a6 and g3 have a free road**, and no pawn protects either of them.":
      'Isso são **peões passados.** A pista: **a6 e g3 têm caminho livre**, e nenhum peão protege nenhum dos dois.',
    '**Protected passed pawn.** d5 has a free road to d1, and c6 guards it.':
      '**Peão passado protegido.** d5 tem caminho livre até d1, e c6 o protege.',
    "That's a **protected passed pawn.** Giveaway: d5 is passed **and c6 protects it.** That makes it more than just passed.":
      'Isso é um **peão passado protegido.** A pista: d5 é passado **e c6 o protege.** Isso o torna mais do que só passado.',
    '**Decoy pawn.** A passed pawn far from the rest, there to drag the enemy king away.':
      '**Peão isca.** Um peão passado longe dos outros, ali para arrastar o rei inimigo para longe.',
    "That's a **decoy pawn.** Giveaway: **a3 is alone on the other wing**, far from every other pawn, with nothing protecting it.":
      'Isso é um **peão isca.** A pista: **a3 está sozinho na outra ala**, longe de todos os outros peões, sem nada protegendo-o.',
    '**Hanging pawns.** Two pawns side by side with no friendly pawns on the files next to them.':
      '**Peões pendentes.** Dois peões lado a lado, sem peões amigos nas colunas vizinhas.',
    "That's **hanging pawns.** Giveaway: **c4 and d4 side by side, nothing on b or e** to support them.":
      'Isso são **peões pendentes.** A pista: **c4 e d4 lado a lado, nada em b ou e** para apoiá-los.',
    '**Backward pawn.** Left behind by its neighbor, with the square in front covered by an enemy pawn.':
      '**Peão atrasado.** Deixado para trás pelo vizinho, com a casa da frente coberta por um peão inimigo.',
    "That's a **backward pawn**, not isolated. Giveaway: **c5 is right next to it**, already past it, and Black's c6 covers d5.":
      'Isso é um **peão atrasado**, não isolado. A pista: **c5 está bem ao lado dele**, já passou dele, e o c6 preto cobre d5.',
  },
  'l3-d18-opening-principles': {
    'Opening Principles': 'Princípios de abertura',
    'Lesson complete.': 'Lição concluída.',
    "Develop with purpose, fight for the center, get your king safe, **and don't move the same piece twice without a reason, especially the queen.** Break those rules and nobody needs a trick to punish you. **The position does it.**":
      'Desenvolva com propósito, lute pelo centro, coloque seu rei em segurança **e não mova a mesma peça duas vezes sem motivo, principalmente a dama.** Quebre essas regras e ninguém precisa de truque para punir você. **A posição faz isso.**',
    'The four rules': 'As quatro regras',
    'No new opening today. **Two games: one side follows the rules, the other breaks them.** Every move gets a verdict.':
      'Nenhuma abertura nova hoje. **Duas partidas: um lado segue as regras, o outro as quebra.** Cada lance recebe um veredito.',
    'Control the center': 'Controlar o centro',
    'Develop your pieces fast': 'Desenvolva suas peças rápido',
    'Get your king safe': 'Coloque seu rei em segurança',
    "Don't waste moves": 'Não desperdice lances',
    Start: 'Começar',
    '1.e4': '1.e4',
    '**Good.** Grabs a central square on move one and **opens lines for the bishop and the queen.** The most principled first move there is.':
      '**Bom.** Toma uma casa central no primeiro lance e **abre linhas para o bispo e a dama.** O primeiro lance mais fiel aos princípios que existe.',
    GOOD: 'BOM',
    '1...e5': '1...e5',
    '**Good.** Black claims the center right back. **Equal and balanced.**':
      '**Bom.** As pretas reivindicam o centro na hora. **Igual e equilibrado.**',
    '2.Nf3': '2.Nf3',
    '**Good.** A piece comes out **with a threat:** e5 is attacked. Develop with purpose.':
      '**Bom.** Uma peça sai **com uma ameaça:** e5 está atacado. Desenvolva com propósito.',
    '2...d6': '2...d6',
    '**Mistake.** It defends e5 **with a pawn instead of a piece.** Nc6 or Nf6 do the same job and develop. **Still zero black pieces out.**':
      '**Erro.** Defende e5 **com um peão em vez de uma peça.** Nc6 ou Nf6 fazem o mesmo serviço e desenvolvem. **Ainda zero peças pretas fora.**',
    MISTAKE: 'ERRO',
    '3.Bc4': '3.Bc4',
    '**Good.** Second piece out, on its best diagonal, **aimed at f7.** Right now only the king defends that square.':
      '**Bom.** Segunda peça fora, na sua melhor diagonal, **mirando f7.** Neste momento só o rei defende essa casa.',
    WEAK: 'FRACO',
    '3...Be7': '3...Be7',
    "**Passive.** A piece is out, finally. **On a square that attacks nothing.** Black is already a tempo behind, and this doesn't close the gap.":
      '**Passivo.** Finalmente uma peça fora. **Numa casa que não ataca nada.** As pretas já estão um tempo atrás, e isso não diminui a diferença.',
    PASSIVE: 'PASSIVO',
    '4.O-O': '4.O-O',
    '**Good.** King safe, **castled before the center opens.**':
      '**Bom.** Rei seguro, **rocado antes de o centro se abrir.**',
    '4...h6': '4...h6',
    '**Mistake.** It stops Ng5. **The e7 bishop already covers g5.** Both knights still at home, king still in the center. **Second wasted pawn move.**':
      '**Erro.** Impede Ng5. **O bispo de e7 já cobre g5.** Os dois cavalos ainda em casa, o rei ainda no centro. **Segundo lance de peão desperdiçado.**',
    '5.d4': '5.d4',
    "**Good.** Ahead in development, **White opens the center now**, while Black's pieces are still at home.":
      '**Bom.** À frente no desenvolvimento, **as brancas abrem o centro agora**, enquanto as peças pretas ainda estão em casa.',
    '5...a6': '5...a6',
    '**Mistake, the clearest one yet.** Nothing is aimed at b5. **Three pawn moves: d6, h6, a6.** Zero knights out, king still on e8.':
      '**Erro, o mais claro até agora.** Nada mira b5. **Três lances de peão: d6, h6, a6.** Zero cavalos fora, rei ainda em e8.',
    '6.dxe5': '6.dxe5',
    '**Good.** The center opens **exactly when the lead in development hurts most.**':
      '**Bom.** O centro se abre **exatamente quando a vantagem no desenvolvimento mais dói.**',
    '6...dxe5': '6...dxe5',
    "**Forced.** The natural recapture. **The center is wide open now**, and Black's king is still on e8.":
      '**Forçado.** A recaptura natural. **Agora o centro está escancarado**, e o rei preto ainda está em e8.',
    FORCED: 'FORÇADO',
    '7.Qxd8+': '7.Qxd8+',
    '**Good.** Queens come off with check. **Black has to recapture on d8**, and after that nothing defends e5.':
      '**Bom.** As damas saem com xeque. **As pretas precisam recapturar em d8**, e depois disso nada defende e5.',
    '7...Kxd8': '7...Kxd8',
    '**Mistake.** Bxd8 was there, and it kept castling rights. **Kxd8 gives them up for good.** The king is stuck in the middle of an open board.':
      '**Erro.** Bxd8 estava disponível e mantinha o direito de rocar. **Kxd8 abre mão dele de vez.** O rei fica preso no meio de um tabuleiro aberto.',
    'Your move': 'Seu lance',
    '**Your move.** Good play from you, bad play from Black. **Now grab your gift.** Stuck? Tap **Hint**.':
      '**Sua vez.** Jogo bom seu, jogo ruim das pretas. **Agora pegue o seu presente.** Travou? Toque em **Dica**.',
    '**e5 has no defender left.** Take it.':
      '**e5 ficou sem defensor.** Capture.',
    'Not that. **e5 has no defender left.**':
      'Não é isso. **e5 ficou sem defensor.**',
    '+1 PAWN': '+1 PEÃO',
    '**Nxe5.** A free pawn. **And Nxf7+ is coming next**, forking king and rook.':
      '**Nxe5.** Um peão de graça. **E Nxf7+ vem a seguir**, garfando rei e torre.',
    Verdict: 'Veredito',
    '**White was winning before move 10.** No trick, just the rules: **pieces out with purpose** (Nf3 with a threat, Bc4 on its best diagonal), **the center opened at the right moment** (d4, dxe5), **the king safe early** (O-O). Black spent three moves on pawns (d6, h6, a6) and paid: **a pawn down, no castling, king stuck in the center.**':
      '**As brancas estavam ganhando antes do lance 10.** Nenhum truque, só as regras: **peças fora com propósito** (Nf3 com ameaça, Bc4 na sua melhor diagonal), **o centro aberto no momento certo** (d4, dxe5), **o rei seguro cedo** (O-O). As pretas gastaram três lances com peões (d6, h6, a6) e pagaram: **um peão a menos, sem roque, rei preso no centro.**',
    'NO CASTLING': 'SEM ROQUE',
    '1.d4': '1.d4',
    '**Good.** Center control, and **the c1 bishop gets a line.**':
      '**Bom.** Controle do centro, e **o bispo de c1 ganha uma linha.**',
    'Now the colors flip': 'Agora as cores se invertem',
    'This time **Black plays by the rules.** White wastes moves on pawns and the queen. **Watch who pays for it.**':
      'Desta vez **as pretas jogam conforme as regras.** As brancas desperdiçam lances com peões e com a dama. **Veja quem paga por isso.**',
    "Let's go": 'Vamos lá',
    '1...d5': '1...d5',
    '**Good.** Black meets the center head-on. **Balanced.**':
      '**Bom.** As pretas enfrentam o centro de frente. **Equilibrado.**',
    '2.f3': '2.f3',
    "**Mistake.** No piece out, no fight for the center, **and it takes f3, the knight's best square.** It also loosens the squares around White's king.":
      '**Erro.** Nenhuma peça fora, nenhuma luta pelo centro, **e ocupa f3, a melhor casa do cavalo.** Também enfraquece as casas em volta do rei branco.',
    '2...Nf6': '2...Nf6',
    '**Good.** A knight toward the center on move 2. **Black is already playing the better chess.**':
      '**Bom.** Um cavalo em direção ao centro no lance 2. **As pretas já estão jogando o xadrez melhor.**',
    '3.Bg5': '3.Bg5',
    '**Okay.** The bishop develops. Not bad.':
      '**Razoável.** O bispo se desenvolve. Nada mau.',
    '3...e6': '3...e6',
    '**Good.** A solid center **and a way out for the f8 bishop.** The knight is pinned now, and Be7 can break that any time.':
      '**Bom.** Um centro sólido **e uma saída para o bispo de f8.** O cavalo agora está cravado, e Be7 pode desfazer isso a qualquer momento.',
    '4.Bh4': '4.Bh4',
    "**Passive.** The pin stays. **Same bishop, second move**, while the g1 knight and the king haven't moved.":
      '**Passivo.** A cravada continua. **O mesmo bispo, segundo lance**, enquanto o cavalo de g1 e o rei não saíram do lugar.',
    '4...c5': '4...c5',
    "**Good, and sharp.** Black hits White's center **instead of developing quietly.**":
      '**Bom, e agudo.** As pretas atacam o centro branco **em vez de desenvolver tranquilamente.**',
    '5.c3': '5.c3',
    '**OK.** It connects the pawns: c3 supports d4.':
      '**OK.** Liga os peões: c3 apoia d4.',
    '5...Nc6': '5...Nc6',
    '**Good.** Second knight out, **more pressure on d4.** Black has two pieces out, White has one.':
      '**Bom.** Segundo cavalo fora, **mais pressão em d4.** As pretas têm duas peças fora, as brancas têm uma.',
    '6.Qa4': '6.Qa4',
    '**Mistake, a classic one.** The queen comes out with one minor piece developed and the king in the center. **Every hit on the queen is a free tempo for Black.**':
      '**Erro, um clássico.** A dama sai com uma única peça menor desenvolvida e o rei no centro. **Cada ataque à dama é um tempo de graça para as pretas.**',
    '6...cxd4': '6...cxd4',
    '**Good.** Black settles the center on its own terms **and opens the c-file** for a rook later.':
      '**Bom.** As pretas resolvem o centro nos seus termos **e abrem a coluna c** para uma torre depois.',
    '7.cxd4': '7.cxd4',
    '**Forced.** The natural recapture. **d4 is loose now**, and White still has one piece out.':
      '**Forçado.** A recaptura natural. **Agora d4 está solto**, e as brancas continuam com uma peça fora.',
    '7...Qb6': '7...Qb6',
    '**Excellent.** Develop with a threat, in its purest form: **the queen hits b2 and d4 at once.**':
      '**Excelente.** Desenvolver com ameaça, na forma mais pura: **a dama ataca b2 e d4 ao mesmo tempo.**',
    'DOUBLE ATTACK': 'ATAQUE DUPLO',
    '8.Qc2': '8.Qc2',
    "**Mistake.** The queen's second move. It covers b2. **d4 is still loose**, and the g1 knight, the f1 bishop and the king haven't moved.":
      '**Erro.** O segundo lance da dama. Ela cobre b2. **d4 continua solto**, e o cavalo de g1, o bispo de f1 e o rei não saíram do lugar.',
    "**Your move.** White's queen just walked away from d4. **Take what's loose.** Stuck? Tap **Hint**.":
      '**Sua vez.** A dama branca acabou de se afastar de d4. **Capture o que está solto.** Travou? Toque em **Dica**.',
    '**d4 is loose.** Take it with a piece that also hits the queen.':
      '**d4 está solto.** Capture com uma peça que também ataque a dama.',
    'Not that. **d4 is loose.** Take it.':
      'Não é isso. **d4 está solto.** Capture.',
    "Qxd4 wins the pawn too. **Nxd4 is stronger: the knight also hits White's queen.**":
      'Qxd4 também ganha o peão. **Nxd4 é mais forte: o cavalo também ataca a dama branca.**',
    '**Nxd4. Black cashes in.** A pawn up, **the knight hits the queen**, and nothing White has attacks d4.':
      '**Nxd4. As pretas colhem o resultado.** Um peão a mais, **o cavalo ataca a dama**, e nada das brancas ataca d4.',
    '9.Qc1': '9.Qc1',
    "**Mistake.** The queen's third move, **almost back where it started.** Still no castling, one minor piece out, a pawn down.":
      '**Erro.** O terceiro lance da dama, **quase de volta ao ponto de partida.** Ainda sem roque, uma peça menor fora, um peão a menos.',
    '9...Bc5': '9...Bc5',
    '**Good.** The last bishop comes out **and backs up the knight on d4.** More pressure while White is still untangling.':
      '**Bom.** O último bispo sai **e apoia o cavalo em d4.** Mais pressão enquanto as brancas ainda tentam se desenrolar.',
    '10.Nc3': '10.Nc3',
    'A second piece out, **on move 10.** No castling, a pawn down, and the knight on d4 still untouched.':
      'Uma segunda peça fora, **no lance 10.** Sem roque, um peão a menos, e o cavalo em d4 continua intocado.',
    '10...Bd7': '10...Bd7',
    '**Good.** Development done. **Black can castle on either side** whenever it wants. Not one wasted move.':
      '**Bom.** Desenvolvimento concluído. **As pretas podem rocar para qualquer lado** quando quiserem. Nenhum lance desperdiçado.',
    '**Same story, colors flipped.** Black played every move with a purpose: **hit the center** (c5), **develop with threats** (Qb6 on two pawns), **never move a piece twice for nothing.** White wasted a move on f3 and three on the queen (Qa4, Qc2, Qc1). **Result: a pawn down, king still in the center, and a black knight on d4 that nothing attacks.**':
      '**A mesma história, cores invertidas.** As pretas jogaram cada lance com propósito: **atacar o centro** (c5), **desenvolver com ameaças** (Qb6 em dois peões), **nunca mover uma peça duas vezes à toa.** As brancas desperdiçaram um lance com f3 e três com a dama (Qa4, Qc2, Qc1). **Resultado: um peão a menos, rei ainda no centro e um cavalo preto em d4 que nada ataca.**',
    Finish: 'Concluir',
    '3 QUEEN MOVES': '3 LANCES DE DAMA',
  },
  'l3-d19-intermezzo': {
    Intermezzo: 'Lance intermediário',
    'Lesson complete.': 'Lição concluída.',
    "Before the obvious move, a recapture, a trade, a hanging piece, **ask if there's a forcing move first.** They have to answer it. **By the time they do, there's more on the board for you.**":
      'Antes do lance óbvio, seja uma recaptura, uma troca ou uma peça pendurada, **pergunte se existe um lance forçante antes.** Eles precisam responder a ele. **Quando responderem, haverá mais no tabuleiro para você.**',
    'The in-between move': 'O lance intermediário',
    "There's always a move that looks obvious: a recapture, a trade, a hanging piece. **Before you play it, ask if there's a stronger move right now**, one your opponent has to answer first. That's the **intermezzo**, the in-between move. Check is the most common one. **Any big enough threat works.** Play that first. Collect the rest after.":
      'Sempre existe um lance que parece óbvio: uma recaptura, uma troca, uma peça pendurada. **Antes de jogá-lo, pergunte se existe um lance mais forte agora**, um que o adversário precise responder primeiro. Esse é o **lance intermediário**. O xeque é o mais comum. **Qualquer ameaça grande o bastante serve.** Jogue isso primeiro. Colha o resto depois.',
    "There's always an **obvious move**. A recapture. A trade. A hanging piece.":
      'Sempre existe um **lance óbvio**. Uma recaptura. Uma troca. Uma peça pendurada.',
    '**Before you play it, look for a stronger move.** One they have to answer first.':
      '**Antes de jogá-lo, procure um lance mais forte.** Um que eles precisem responder primeiro.',
    "That's the **intermezzo**. Usually a check. **Play it first. Collect the rest after.**":
      'Esse é o **lance intermediário**. Geralmente um xeque. **Jogue-o primeiro. Colha o resto depois.**',
    'Go!': 'Vamos!',
    'Worked example': 'Exemplo comentado',
    'Watch this one first. **The rooks on d8 and f8 face each other.** Rxd8 is right there. **Before you take it, look for a check:** Nxf3+ takes a rook with check. Follow the arrow.':
      'Veja este primeiro. **As torres em d8 e f8 estão frente a frente.** Rxd8 está ali. **Antes de capturar, procure um xeque:** Nxf3+ captura uma torre com xeque. Siga a seta.',
    PRIZE: 'PRÊMIO',
    LATER: 'DEPOIS',
    'Follow the arrow: **Nxf3+.**': 'Siga a seta: **Nxf3+.**',
    "Not yet. **The rook trade isn't going anywhere.** Check first: **Nxf3+.**":
      'Ainda não. **A troca de torres não vai sair daí.** Xeque primeiro: **Nxf3+.**',
    '**White has to answer the check.** Nothing else matters to them right now.':
      '**As brancas precisam responder ao xeque.** Nada mais importa para elas agora.',
    '**Now take the rook on d8.**': '**Agora capture a torre em d8.**',
    '**Rxd8.** The second rook is still there.':
      '**Rxd8.** A segunda torre continua ali.',
    'That wins one rook. **Check first and you get both.** Follow the arrow: **Nxf3+.**':
      'Isso ganha uma torre. **Xeque primeiro e você leva as duas.** Siga a seta: **Nxf3+.**',
    CHECK: 'XEQUE',
    'PRIZE!': 'PRÊMIO!',
    '**Nxf3+!** A whole rook, **with check.**':
      '**Nxf3+!** Uma torre inteira, **com xeque.**',
    '**Rxd8.** Two rooks instead of one. **Rxd8 right away wins one rook. Check first got you both.** Your turn from here.':
      '**Rxd8.** Duas torres em vez de uma. **Rxd8 direto ganha uma torre. O xeque primeiro rendeu as duas.** Daqui em diante é com você.',
    'The queen can wait': 'A dama pode esperar',
    "**Black to move.** White's queen on d7 is hanging. **Tempting. Don't grab it yet.** There's something better first.":
      '**Pretas jogam.** A dama branca em d7 está pendurada. **Tentador. Não a capture ainda.** Tem algo melhor antes.',
    '**A check hides here. The queen can wait.**':
      '**Há um xeque escondido aqui. A dama pode esperar.**',
    '**Look for a check first.** It wins material on its own.':
      '**Procure um xeque primeiro.** Ele ganha material por conta própria.',
    '**White has to answer the check.** No time to save the queen.':
      '**As brancas precisam responder ao xeque.** Não há tempo para salvar a dama.',
    '**Now the queen.**': '**Agora a dama.**',
    '**Take the queen now.**': '**Capture a dama agora.**',
    'That wins the queen. **Check first: White never gets a move to save her**, and you take a rook on the way.':
      'Isso ganha a dama. **Xeque primeiro: as brancas nunca têm um lance para salvá-la**, e você leva uma torre no caminho.',
    '**Nxf3+!** A free rook, **with check.**':
      '**Nxf3+!** Uma torre de graça, **com xeque.**',
    '**Nxd7.** A rook and a queen. **Grab the queen first and you only get the queen.**':
      '**Nxd7.** Uma torre e uma dama. **Pegue a dama primeiro e você leva só a dama.**',
    'Bigger than a capture': 'Maior que uma captura',
    "**Black to move.** dxe5 takes White's queen right now. **Make sure it's the best move.** Is there something that wins more?":
      '**Pretas jogam.** dxe5 captura a dama branca agora mesmo. **Garanta que é o melhor lance.** Existe algo que ganhe mais?',
    '**Not a capture. A mate threat.** Look at g2.':
      '**Não é uma captura. É uma ameaça de mate.** Olhe para g2.',
    'MATE?': 'MATE?',
    'Not that. **Find a move that threatens mate.**':
      'Não é isso. **Encontre um lance que ameace mate.**',
    "**Qxf4.** White's best try: grab the knight before **Qxg2#** lands.":
      '**Qxf4.** A melhor tentativa das brancas: pegar o cavalo antes que **Qxg2#** aconteça.',
    "**White's queen just walked into your queen's path.**":
      '**A dama branca acabou de entrar no caminho da sua dama.**',
    '**Take the queen.**': '**Capture a dama.**',
    'Careful. **dxe5 opens the d-file onto your own queen**, and Rxd7 takes her right back. **Find a mate threat first.**':
      'Cuidado. **dxe5 abre a coluna d em cima da sua própria dama**, e Rxd7 a captura de volta. **Encontre uma ameaça de mate primeiro.**',
    '**Qg4!** Threatens **Qxg2#.**': '**Qg4!** Ameaça **Qxg2#.**',
    '**Qxf4.** A queen for a knight. **dxe5 looked like it won a queen. It only traded one.**':
      '**Qxf4.** Uma dama por um cavalo. **dxe5 parecia ganhar uma dama. Só trocava uma.**',
    'Remove the defender': 'Elimine o defensor',
    "**White to move.** Your rook on c3 and Black's rook on c4 attack each other. **Something quietly defends Black's rook.** Deal with that first.":
      '**Brancas jogam.** Sua torre em c3 e a torre preta em c4 atacam uma à outra. **Algo defende a torre preta em silêncio.** Cuide disso primeiro.',
    '**This knight is the only thing defending c4.**':
      '**Este cavalo é a única coisa que defende c4.**',
    DEFENDER: 'DEFENSOR',
    '**Attack the defender, not the rook.**':
      '**Ataque o defensor, não a torre.**',
    "Rxc3. **Black takes your rook.** Don't recapture on autopilot.":
      'Rxc3. **As pretas capturam sua torre.** Não recapture no piloto automático.',
    '**Your rook on d6 hangs to the c7 pawn.** Get it out, with check.':
      '**Sua torre em d6 está pendurada para o peão de c7.** Tire-a dali, com xeque.',
    HANGING: 'PENDENTES',
    '**Save the d6 rook first, with check.**':
      '**Salve a torre de d6 primeiro, com xeque.**',
    'Kg7, forced.': 'Kg7, forçado.',
    '**Now take the rook back.**': '**Agora recapture a torre.**',
    '**Recapture on c3.**': '**Recapture em c3.**',
    "That's an even trade. **Nxc4 takes back and nothing's gained.** Hit the defender, not the rook.":
      'Isso é uma troca igual. **Nxc4 recaptura e nada é ganho.** Ataque o defensor, não a torre.',
    '**Then cxd6 takes your other rook.** Another in-between move first: **save the d6 rook with check.**':
      '**Aí cxd6 captura sua outra torre.** Outro lance intermediário antes: **salve a torre de d6 com xeque.**',
    '**Rxd6!** The defender goes first.': '**Rxd6!** O defensor sai primeiro.',
    '**Rd8+!** A second intermezzo. **The rook escapes with check.**':
      '**Rd8+!** Um segundo lance intermediário. **A torre escapa com xeque.**',
    '**bxc3.** A knight up. **Two in-between moves in one combination.** Trading on c4 right away wins nothing.':
      '**bxc3.** Um cavalo a mais. **Dois lances intermediários em uma combinação.** Trocar em c4 direto não ganha nada.',
    'Check your own pieces': 'Confira suas próprias peças',
    "**White to move.** Black's knight on a5 hangs to your bishop. **Before you take it, check what happens to your own queen.**":
      '**Brancas jogam.** O cavalo preto em a5 está pendurado para o seu bispo. **Antes de capturá-lo, confira o que acontece com a sua própria dama.**',
    '**Your bishop on c3 is shielding your queen.** Move it and Bxa1 follows.':
      '**Seu bispo em c3 está protegendo a sua dama.** Mova-o e vem Bxa1.',
    'IN DANGER': 'EM PERIGO',
    '**Get your queen off that diagonal, with check.**':
      '**Tire sua dama dessa diagonal, com xeque.**',
    'Qf7. **Black blocks and offers a trade.**':
      'Qf7. **As pretas bloqueiam e oferecem uma troca.**',
    '**Trade queens.**': '**Troque as damas.**',
    '**Take the queen on f7.**': '**Capture a dama em f7.**',
    'Kxf7.': 'Kxf7.',
    '**Now the knight is free.**': '**Agora o cavalo está de graça.**',
    '**Take the knight now.**': '**Capture o cavalo agora.**',
    'Careful. **Bxa5 opens the long diagonal and Bxa1 takes your queen.** Get the queen out first, with check.':
      'Cuidado. **Bxa5 abre a grande diagonal e Bxa1 captura sua dama.** Tire a dama primeiro, com xeque.',
    '**Qf1+!** The queen leaves the diagonal, **with check.**':
      '**Qf1+!** A dama sai da diagonal, **com xeque.**',
    "**Bxa5.** Now it's free. **The knight hung all along. Your queen hung the moment you took it.** Check your own pieces before you cash in.":
      '**Bxa5.** Agora ele está de graça. **O cavalo esteve pendurado o tempo todo. Sua dama ficaria pendurada no momento em que você o capturasse.** Confira suas próprias peças antes de colher.',
  },
  'l3-d20-epaulette-mate': {
    'Epaulette Mate': 'Mate das dragonas',
    'Lesson complete.': 'Lição concluída.',
    "Epaulette mate: **the king's own pieces sit on both sides of it on the back rank**, and they block its way out. **Check from the front, cover what's left, it's over.**":
      'Mate das dragonas: **as próprias peças do rei ficam dos dois lados dele na última fileira**, e bloqueiam a saída. **Xeque pela frente, cubra o que sobra, e acabou.**',
    'Epaulette mate': 'Mate das dragonas',
    "You know a king trapped by its own pawns. **Now meet one trapped by its own rooks.** A king on the back rank with a rook on each side is wearing **epaulettes**, and it can't step sideways onto either one.":
      'Você já conhece um rei preso pelos próprios peões. **Agora conheça um preso pelas próprias torres.** Um rei na última fileira com uma torre de cada lado está usando **dragonas**, e não pode andar para o lado em cima de nenhuma delas.',
    Start: 'Começar',
    'What it looks like': 'Como ele é',
    "**Look at the king's own rooks first.** f8 and h8 aren't protecting it. **They box it in, like epaulettes on its shoulders.** The rook on e7 covers f7, g7 and h7. So the check from g6 leaves nowhere to go. **That's an Epaulette mate.**":
      '**Olhe primeiro para as próprias torres do rei.** f8 e h8 não o protegem. **Elas o encurralam, como dragonas nos ombros.** A torre em e7 cobre f7, g7 e h7. Então o xeque de g6 não deixa para onde ir. **Isso é um mate das dragonas.**',
    KING: 'REI',
    EPAULETTE: 'DRAGONA',
    COVERED: 'COBERTA',
    'Mate in 2': 'Mate em 2',
    '**White to move. Mate in 2.** The king is already boxed in by its own rooks on f8 and h8. **Find the queen move that forces its hand.**':
      '**Brancas jogam. Mate em 2.** O rei já está encurralado pelas próprias torres em f8 e h8. **Encontre o lance de dama que o obriga a ceder.**',
    'Now you find it': 'Agora encontre você',
    'Five real Epaulette mates, all mate in 2. **Each one ends only when the mate lands.** Hints are there if you need them.':
      'Cinco mates das dragonas reais, todos mate em 2. **Cada um só termina quando o mate acontece.** As dicas estão aí se você precisar.',
    "Let's go": 'Vamos lá',
    '**No sideways escape.** Look for a capture with check on the g-file.':
      '**Nenhuma fuga para o lado.** Procure uma captura com xeque na coluna g.',
    'OWN ROOK': 'TORRE DELE',
    'Not forcing enough. **Look for a queen capture with check on the g-file.**':
      'Não é forçante o bastante. **Procure uma captura de dama com xeque na coluna g.**',
    'hxg6, the only legal move.': 'hxg6, o único lance legal.',
    '**Something else is lined up on the g-file.**':
      '**Tem mais alguma coisa alinhada na coluna g.**',
    '**One more capture on g6 finishes it.**':
      '**Mais uma captura em g6 termina tudo.**',
    '**Qxg6+!** A queen sacrifice. **Black has exactly one legal reply.**':
      '**Qxg6+!** Um sacrifício de dama. **As pretas têm exatamente uma resposta legal.**',
    "**Rxg6#.** Check up the g-file, and the king's own rooks seal both sides. **Classic Epaulette mate.**":
      '**Rxg6#.** Xeque pela coluna g, e as próprias torres do rei fecham os dois lados. **Mate das dragonas clássico.**',
    '**White to move. Mate in 2.** The king on c8 has its own rooks on b8 and d8. **Find the queen move that forces the only recapture.**':
      '**Brancas jogam. Mate em 2.** O rei em c8 tem as próprias torres em b8 e d8. **Encontre o lance de dama que força a única recaptura.**',
    '**Same shape, other side of the board.** A queen capture with check on the c-file.':
      '**A mesma forma, do outro lado do tabuleiro.** Uma captura de dama com xeque na coluna c.',
    "Not quite. **A queen capture with check on the king's file.**":
      'Quase. **Uma captura de dama com xeque na coluna do rei.**',
    'Bxc6, the only legal move.': 'Bxc6, o único lance legal.',
    '**The rook on c1 reaches the same square.**':
      '**A torre em c1 alcança a mesma casa.**',
    '**Recapture on c6 with the rook.**': '**Recapture em c6 com a torre.**',
    '**Qxc6+!** Only the bishop can take back.':
      '**Qxc6+!** Só o bispo pode recapturar.',
    '**Rxc6#.** Up the c-file, and the rooks on b8 and d8 seal both sides. **Same pattern, mirrored.**':
      '**Rxc6#.** Pela coluna c, e as torres em b8 e d8 fecham os dois lados. **O mesmo padrão, espelhado.**',
    '**White to move. Mate in 2.** This time the king is boxed in by **its own queen on f8 and rook on h8.** Find the bishop check, then finish it however Black answers.':
      '**Brancas jogam. Mate em 2.** Desta vez o rei está encurralado pela **própria dama em f8 e pela torre em h8.** Encontre o xeque de bispo e depois finalize, seja qual for a resposta das pretas.',
    '**Check with the bishop.** It takes a pawn on the way.':
      '**Dê xeque com o bispo.** Ele captura um peão no caminho.',
    'OWN QUEEN': 'DAMA DELE',
    '**Look for a bishop check.** It takes a pawn on the way.':
      '**Procure um xeque de bispo.** Ele captura um peão no caminho.',
    '**Black has two answers. Both lose.**':
      '**As pretas têm duas respostas. As duas perdem.**',
    '**Mate in one.** Blocked with the rook? Take it. Lost the bishop? **The queen on a6 finishes.**':
      '**Mate em um.** Bloquearam com a torre? Capture-a. Perdeu o bispo? **A dama em a6 finaliza.**',
    '**Mate in one.** Look at your bishop and the queen on a6.':
      '**Mate em um.** Olhe para o seu bispo e para a dama em a6.',
    "**Bxd5+!** Check, and the king can't move.":
      '**Bxd5+!** Xeque, e o rei não pode se mexer.',
    "**Mate.** The king's own queen and rook boxed it in. **Any two of its own pieces make the epaulettes.**":
      '**Mate.** A própria dama e a torre do rei o encurralaram. **Quaisquer duas peças dele servem de dragonas.**',
    "**Black to move. Mate in 2.** You're on the other side now. **White's king on g1 has its own rooks on f1 and h1.**":
      '**Pretas jogam. Mate em 2.** Agora você está do outro lado. **O rei branco em g1 tem as próprias torres em f1 e h1.**',
    '**A rook capture with check on the g-file.**':
      '**Uma captura de torre com xeque na coluna g.**',
    'Look for a **rook capture with check on the g-file.**':
      'Procure uma **captura de torre com xeque na coluna g.**',
    "hxg3. **f2 can't take: your bishop on c5 pins it.**":
      'hxg3. **f2 não pode capturar: seu bispo em c5 o crava.**',
    '**Your queen reaches the same square.**':
      '**Sua dama alcança a mesma casa.**',
    '**Recapture on g3 with the queen.**': '**Recapture em g3 com a dama.**',
    '**Rxg3+!** Only the h-pawn can take back.':
      '**Rxg3+!** Só o peão de h pode recapturar.',
    "**Qxg3#.** Up the g-file, and the king's own rooks on f1 and h1 seal both exits. **Same shape, other side of the board.**":
      '**Qxg3#.** Pela coluna g, e as próprias torres do rei em f1 e h1 fecham as duas saídas. **A mesma forma, do outro lado do tabuleiro.**',
    "**Black to move. Mate in 2.** White's king on e1 has a rook on f1 and a knight on d1. **Find the check that puts a second rook next to the king.**":
      '**Pretas jogam. Mate em 2.** O rei branco em e1 tem uma torre em f1 e um cavalo em d1. **Encontre o xeque que coloca uma segunda torre ao lado do rei.**',
    '**A rook capture with check, right next to the king.**':
      '**Uma captura de torre com xeque, bem ao lado do rei.**',
    'Look for a **rook capture with check next to the king.**':
      'Procure uma **captura de torre com xeque ao lado do rei.**',
    'Rxd1, the only legal move. **Now the king has a rook on each side.**':
      'Rxd1, o único lance legal. **Agora o rei tem uma torre de cada lado.**',
    '**Your queen has been watching e3 from the start.**':
      '**Sua dama está de olho em e3 desde o começo.**',
    '**Look down the e-file at e3.**': '**Olhe pela coluna e até e3.**',
    '**Rxd1+!** White has to take back with the rook.':
      '**Rxd1+!** As brancas precisam recapturar com a torre.',
    "**Qxe3#.** Up the e-file, rooks on d1 and f1, and **f2 can't take: your bishop on h4 pins it.** The hardest one, same idea underneath.":
      '**Qxe3#.** Pela coluna e, torres em d1 e f1, e **f2 não pode capturar: seu bispo em h4 o crava.** O mais difícil, com a mesma ideia por baixo.',
  },
  'l3-d21-wrong-bishop': {
    'Wrong Bishop, Right Bishop': 'Bispo errado, bispo certo',
    'Lesson complete.': 'Lição concluída.',
    "Same king, bishop and pawn, opposite result. **Does the bishop's color match the queening square?** Wrong bishop: the defender builds a fortress in the corner. **Right bishop: there's no fortress at all.**":
      'Mesmo rei, bispo e peão, resultado oposto. **A cor do bispo combina com a casa de promoção?** Bispo errado: o defensor monta uma fortaleza no canto. **Bispo certo: não existe fortaleza nenhuma.**',
    'Wrong bishop, right bishop': 'Bispo errado, bispo certo',
    '**King, bishop and pawn against a lone king** in both positions coming up. Draw or win depends on one thing: **does the bishop control the square the pawn promotes on.**':
      '**Rei, bispo e peão contra rei sozinho** nas duas posições a seguir. Empate ou vitória depende de uma coisa: **se o bispo controla a casa onde o peão promove.**',
    Start: 'Começar',
    'How are you doing?': 'Como você está?',
    "**You're Black.** Down a bishop and a pawn, no pieces at all. **How are you doing here?**":
      '**Você joga com as pretas.** Um bispo e um peão a menos, nenhuma peça. **Como você está aqui?**',
    "You're losing. White's a bishop and a pawn up.":
      'Você está perdendo. As brancas têm um bispo e um peão a mais.',
    "It's a draw, whatever White tries.":
      'É empate, tente o que as brancas tentarem.',
    "You're winning somehow.": 'Você está ganhando, de algum jeito.',
    'DARK SQUARE': 'CASA ESCURA',
    'LIGHT BISHOP': 'BISPO DE CASAS CLARAS',
    '**Dead draw.** The bishop on g6 runs on light squares. The pawn promotes on **h8, a dark square.** The bishop can never check you there or take it away, so **your king sits in the corner forever.**':
      '**Empate total.** O bispo em g6 anda nas casas claras. O peão promove em **h8, uma casa escura.** O bispo nunca pode dar xeque em você ali nem tirar essa casa, então **seu rei fica no canto para sempre.**',
    "**It's a draw.** The pawn promotes on **h8, a dark square**, and White's bishop only covers light ones. It can never drive your king out of that corner. **Wrong-colored bishop, no win.**":
      '**É empate.** O peão promove em **h8, uma casa escura**, e o bispo branco só cobre casas claras. Ele nunca consegue tirar seu rei daquele canto. **Bispo da cor errada, sem vitória.**',
    'Hold the draw': 'Segure o empate',
    '**Now prove it.** Hold the draw for **10 moves** against the engine. **Keep your king in the corner.**':
      '**Agora prove.** Segure o empate por **10 lances** contra o computador. **Mantenha seu rei no canto.**',
    'That walks out of the corner. **Once the king leaves, the fortress is gone.** Stay on g8, h8, g7 or h7.':
      'Isso sai do canto. **Quando o rei sai, a fortaleza acaba.** Fique em g8, h8, g7 ou h7.',
    '**Still a fortress.** Nothing White does changes it while you stay put.':
      '**Ainda é fortaleza.** Nada que as brancas façam muda isso enquanto você ficar no lugar.',
    "**Corner held.** The bishop can't touch h8.":
      '**Canto garantido.** O bispo não alcança h8.',
    "**Keep shuffling.** That's all a fortress needs.":
      '**Continue indo e voltando.** É tudo de que uma fortaleza precisa.',
    "**Draw held.** A bishop and a pawn up, and White still can't win. **That's the wrong bishop.**":
      '**Empate garantido.** Um bispo e um peão a mais, e as brancas mesmo assim não ganham. **Isso é o bispo errado.**',
    'And this one?': 'E esta?',
    'Part 2: The right bishop': 'Parte 2: o bispo certo',
    'Same shape, other side. **This time you have the bishop and the pawn.** Win it.':
      'A mesma forma, do outro lado. **Desta vez o bispo e o peão são seus.** Ganhe.',
    "Let's go": 'Vamos lá',
    '**New position, same shape.** King, bishop and pawn against a lone king. **Look at the bishop. How are you doing as White?**':
      '**Posição nova, mesma forma.** Rei, bispo e peão contra rei sozinho. **Olhe para o bispo. Como você está jogando com as brancas?**',
    'Losing.': 'Perdendo.',
    'Drawn, same as the last one.': 'Empatado, igual à anterior.',
    'Winning, completely.': 'Ganhando, totalmente.',
    'LIGHT SQUARE': 'CASA CLARA',
    '**Winning.** The pawn promotes on **a8, a light square**, and the bishop on d3 is light-squared too. **It controls the corner**, so Black has no fortress to hide in.':
      '**Ganhando.** O peão promove em **a8, uma casa clara**, e o bispo em d3 também é de casas claras. **Ele controla o canto**, então as pretas não têm fortaleza onde se esconder.',
    "**This one's a win.** The pawn promotes on **a8, a light square**, same color as your bishop. **Right bishop: the corner is yours.** That's the only difference from Part 1.":
      '**Esta é vitória.** O peão promove em **a8, uma casa clara**, da mesma cor do seu bispo. **Bispo certo: o canto é seu.** Essa é a única diferença da Parte 1.',
    'a4!': 'a4!',
    "**a4!** First job: put the pawn where the bishop can protect it, **before your king is anywhere near.** Kb6: Black's king heads for the pawn.":
      '**a4!** Primeira tarefa: coloque o peão onde o bispo pode protegê-lo, **antes de o seu rei chegar perto.** Kb6: o rei preto vai atrás do peão.',
    "**Bb5.** The bishop guards the pawn, and the pawn guards the bishop. **Black's king can't take either one.** Kc5.":
      '**Bb5.** O bispo protege o peão, e o peão protege o bispo. **O rei preto não pode capturar nenhum dos dois.** Kc5.',
    'Bring it home': 'Leve para casa',
    '**Your turn.** Walk your king over to the queenside, then push the pawn home with king and bishop behind it. **Promote, or mate the king if it blocks the corner.**':
      '**Sua vez.** Leve seu rei para a ala da dama e depois empurre o peão até o fim, com rei e bispo atrás dele. **Promova, ou dê mate no rei se ele bloquear o canto.**',
    "Careful. **That lets Black's king back into the game.** Keep the pawn protected and walk your king over.":
      'Cuidado. **Isso deixa o rei preto voltar para o jogo.** Mantenha o peão protegido e leve seu rei até lá.',
    '**Every step closer helps.** Keep the king walking.':
      '**Cada passo mais perto ajuda.** Continue andando com o rei.',
    '**Still winning cleanly.** Same plan.':
      '**Ainda ganhando com tranquilidade.** O mesmo plano.',
    '**King and bishop escort, the pawn walks.** That is the method.':
      '**Rei e bispo escoltam, o peão anda.** Esse é o método.',
    "That threw the win away. **Let's reset and try again.**":
      'Isso jogou a vitória fora. **Vamos recomeçar e tentar de novo.**',
    '**Done.** Right bishop, no fortress. **The corner was yours the whole time.**':
      '**Pronto.** Bispo certo, sem fortaleza. **O canto foi seu o tempo todo.**',
  },
  'l3-d22-mate-in-three': {
    'Mate in Three': 'Mate em três',
    'Lesson complete.': 'Lição concluída.',
    "Mate in 3 is mate in 2, one layer deeper. **Find the forcing move, check every reply, keep going until it's mate.** The defender's best try only changes the path.":
      'Mate em 3 é mate em 2 com uma camada a mais. **Encontre o lance forçante, confira cada resposta, continue até dar mate.** A melhor tentativa da defesa só muda o caminho.',
    'Three moves deep': 'Três lances de profundidade',
    'Mate in 2 was two moves deep. **Now go one further.**':
      'O mate em 2 tinha dois lances de profundidade. **Agora vá um além.**',
    "Find the forcing move. **Check every reply.** Don't stop until it's mate.":
      'Encontre o lance forçante. **Confira cada resposta.** Não pare até dar mate.',
    'Go!': 'Vamos!',
    'Worked example': 'Exemplo comentado',
    'Watch this one first. **Every move is a check, and Black never gets a choice.** Follow the arrows.':
      'Veja este primeiro. **Todo lance é xeque, e as pretas nunca têm escolha.** Siga as setas.',
    KING: 'REI',
    PRIZE: 'PRÊMIO',
    NEXT: 'PRÓXIMA',
    'Follow the arrow: **Qxb8+.**': 'Siga a seta: **Qxb8+.**',
    'Not forcing. **Follow the arrow: Qxb8+.**':
      'Não é forçante. **Siga a seta: Qxb8+.**',
    'Kxb8, the only legal move.': 'Kxb8, o único lance legal.',
    'Follow the arrow: **Rd8+.**': 'Siga a seta: **Rd8+.**',
    '**Rd8+.** Check from the back rank.':
      '**Rd8+.** Xeque pela última fileira.',
    'Kb7, the only square left.': 'Kb7, a única casa que sobra.',
    'Follow the arrow: **Rb8#.**': 'Siga a seta: **Rb8#.**',
    '**Rb8#.** The rook is already on the back rank.':
      '**Rb8#.** A torre já está na última fileira.',
    '**Qxb8+!** A queen sacrifice. **Black has one legal reply.**':
      '**Qxb8+!** Um sacrifício de dama. **As pretas têm uma resposta legal.**',
    '**Rd8+.** Check again, and again only one square.':
      '**Rd8+.** Xeque de novo, e de novo só uma casa.',
    '**Rb8#.** Your bishop on g3 guards the rook, the b5 pawn takes a6 and c6. **Three forcing moves, zero choices for Black.** Your turn from here.':
      '**Rb8#.** Seu bispo em g3 protege a torre, o peão de b5 cobre a6 e c6. **Três lances forçantes, zero escolhas para as pretas.** Daqui em diante é com você.',
    'Mate in 3': 'Mate em 3',
    '**Black to move. Mate in 3.** It starts with a sacrifice.':
      '**Pretas jogam. Mate em 3.** Começa com um sacrifício.',
    '**A knight check that forces the bishop to take.**':
      '**Um xeque de cavalo que obriga o bispo a capturar.**',
    'Not forcing. **A knight check comes first.**':
      'Não é forçante. **Um xeque de cavalo vem primeiro.**',
    'Bxf2, the only legal move.': 'Bxf2, o único lance legal.',
    '**Check the king with your queen.** Only the bishop can block.':
      '**Dê xeque no rei com a sua dama.** Só o bispo pode bloquear.',
    '**Queen check, now.**': '**Xeque de dama, agora.**',
    'Bg1, the only block.': 'Bg1, o único bloqueio.',
    '**One more queen move, on the long diagonal.**':
      '**Mais um lance de dama, na grande diagonal.**',
    '**Finish it on the long diagonal.**': '**Finalize na grande diagonal.**',
    '**Nf2+!** A knight sacrifice. **The bishop has to take.**':
      '**Nf2+!** Um sacrifício de cavalo. **O bispo precisa capturar.**',
    '**Qf1+.** Check, and the bishop goes back to block.':
      '**Qf1+.** Xeque, e o bispo volta para bloquear.',
    "**Qf3#.** The king's own bishop and pawn box it in, and your queen covers g2. **The sacrifice pulled the bishop away and back.**":
      '**Qf3#.** O próprio bispo e o peão do rei o encurralam, e sua dama cobre g2. **O sacrifício tirou o bispo do lugar e o trouxe de volta.**',
    '**White to move. Mate in 3.** It starts with a queen offer.':
      '**Brancas jogam. Mate em 3.** Começa com uma oferta de dama.',
    '**A queen check next to the king.** It also hits g8.':
      '**Um xeque de dama ao lado do rei.** Ele também ataca g8.',
    'Not forcing. **Check with the queen first.**':
      'Não é forçante. **Dê xeque com a dama primeiro.**',
    'Rxg6. **Black takes the queen.**': 'Rxg6. **As pretas capturam a dama.**',
    '**Take back on g6, with check.**': '**Recapture em g6, com xeque.**',
    '**Recapture on g6 with the pawn.**': '**Recapture em g6 com o peão.**',
    'Kh8, the only square.': 'Kh8, a única casa.',
    '**Your knight on e5 is one jump from mate.**':
      '**Seu cavalo em e5 está a um salto do mate.**',
    '**The knight jump from e5.**': '**O salto do cavalo de e5.**',
    '**Qg6+!** A queen offer, with check.':
      '**Qg6+!** Uma oferta de dama, com xeque.',
    '**hxg6+.** The pawn takes back with check.':
      '**hxg6+.** O peão recaptura com xeque.',
    "**Nf7#.** The king's own rook on g8 and pawn on g7 box it in, and the g6 pawn covers h7. **The queen was a gift that paid off.**":
      '**Nf7#.** A própria torre do rei em g8 e o peão em g7 o encurralam, e o peão de g6 cobre h7. **A dama foi um presente que valeu a pena.**',
    '**White to move. Mate in 3.** Two different defenses, **two different finishes.**':
      '**Brancas jogam. Mate em 3.** Duas defesas diferentes, **dois finais diferentes.**',
    '**A rook check right next to the king.**':
      '**Um xeque de torre bem ao lado do rei.**',
    'Not forcing. **A rook check next to the king.**':
      'Não é forçante. **Um xeque de torre ao lado do rei.**',
    '**Black has two answers.** Both lose.':
      '**As pretas têm duas respostas.** As duas perdem.',
    '**Rg8+!** A rook sacrifice, with check.':
      '**Rg8+!** Um sacrifício de torre, com xeque.',
    '**Your other rook swings to the g-file, with check.**':
      '**Sua outra torre vira para a coluna g, com xeque.**',
    '**Check with the rook on d1.**': '**Dê xeque com a torre de d1.**',
    '**The bishop has the long diagonal.**':
      '**O bispo tem a grande diagonal.**',
    '**Bishop check on the long diagonal.**':
      '**Xeque de bispo na grande diagonal.**',
    "**Bf6#.** The rook on g1 covers g8 and g7, and h7 is the king's own pawn.":
      '**Bf6#.** A torre em g1 cobre g8 e g7, e h7 é um peão do próprio rei.',
    '**Bishop check. Only the rook can block.**':
      '**Xeque de bispo. Só a torre pode bloquear.**',
    '**Check with the bishop.**': '**Dê xeque com o bispo.**',
    'Rg7, the only block.': 'Rg7, o único bloqueio.',
    '**The back rank is empty now.**': '**Agora a última fileira está vazia.**',
    '**Your d1 rook to the back rank.**':
      '**Sua torre de d1 para a última fileira.**',
    '**Rd8#.** The rook on g7 blocks its own king, h7 is a pawn. **Back rank, no way out.**':
      '**Rd8#.** A torre em g7 bloqueia o próprio rei, h7 é um peão. **Última fileira, sem saída.**',
    '**Mate.**': '**Mate.**',
    "**White to move. Mate in 3.** The hardest one. **It starts with a move that doesn't capture anything.**":
      '**Brancas jogam. Mate em 3.** O mais difícil. **Começa com um lance que não captura nada.**',
    '**A quiet knight check.** Watch what it takes away.':
      '**Um xeque de cavalo silencioso.** Veja o que ele tira do rei.',
    'Not that. **Your knight on b8 has a check.**':
      'Não é isso. **Seu cavalo em b8 tem um xeque.**',
    '**Black has three answers.** All of them lose.':
      '**As pretas têm três respostas.** Todas perdem.',
    '**Na6+!** A quiet knight check.':
      '**Na6+!** Um xeque de cavalo silencioso.',
    '**Queen check. Only one piece can take it.**':
      '**Xeque de dama. Só uma peça pode capturá-la.**',
    '**Queen check on b8.**': '**Xeque de dama em b8.**',
    'Rxb8, forced.': 'Rxb8, forçado.',
    '**The knight finishes it.**': '**O cavalo finaliza.**',
    '**A knight jump from a6.**': '**Um salto do cavalo de a6.**',
    "**Nc7#.** The king's own rook, pawn and bishop box it in. **The longest line, and it still ends in mate.**":
      '**Nc7#.** A própria torre, o peão e o bispo do rei o encurralam. **A linha mais longa, e ainda assim termina em mate.**',
    "**Your queen has a check the bishop can't stop.**":
      '**Sua dama tem um xeque que o bispo não consegue impedir.**',
    '**Queen to b8.**': '**Dama para b8.**',
    '**Qb8#.** The knight on a6 guards the queen. **The bishop blocked the wrong square.**':
      '**Qb8#.** O cavalo em a6 protege a dama. **O bispo bloqueou a casa errada.**',
    "**Your queen has a check the knight can't stop.**":
      '**Sua dama tem um xeque que o cavalo não consegue impedir.**',
    '**Qb8#.** Same finish. **The knight blocked the wrong square too.**':
      '**Qb8#.** O mesmo final. **O cavalo também bloqueou a casa errada.**',
  },
  'l3-d23-minority-attack': {
    'Minority Attack': 'Ataque de minoria',
    'Lesson complete.': 'Lição concluída.',
    'A minority attack trades fewer pawns for more on purpose. **Not to win material: to leave a pawn no other pawn can ever defend.** Then the plan is simple. Never stop attacking it.':
      'Um ataque de minoria troca menos peões por mais de propósito. **Não para ganhar material: para deixar um peão que nenhum outro peão consegue defender.** Depois o plano é simples. Nunca pare de atacá-lo.',
    '2 against 3': '2 contra 3',
    "Fewer pawns attacking more pawns. That's called a **minority attack**.":
      'Menos peões atacando mais peões. Isso se chama **ataque de minoria**.',
    'MINORITY (2)': 'MINORIA (2)',
    'MAJORITY (3)': 'MAIORIA (3)',
    "It's one of the most reliable plans in chess. **Watch 2 pawns go after 3.**":
      'É um dos planos mais confiáveis do xadrez. **Veja 2 peões indo atrás de 3.**',
    'Go!': 'Vamos!',
    'Fewer pawns': 'Menos peões',
    "**White has 2 pawns on the queenside, Black has 3.** Fewer pawns attacking more: that's the **minority attack.** Sounds like a disadvantage. It isn't.":
      '**As brancas têm 2 peões na ala da dama, as pretas têm 3.** Menos peões atacando mais: isso é o **ataque de minoria.** Parece uma desvantagem. Não é.',
    'b4!': 'b4!',
    '**b4!** First step. The pawn heads for b5, **where it hits c6.**':
      '**b4!** Primeiro passo. O peão vai para b5, **onde ataca c6.**',
    "**Ng6.** Black regroups. **It doesn't stop what's coming.**":
      '**Ng6.** As pretas se reagrupam. **Isso não impede o que está vindo.**',
    'b5!': 'b5!',
    '**b5!** The strike. c6 is attacked, and **every way Black handles it leaves a weak pawn behind.**':
      '**b5!** O golpe. c6 está atacado, e **qualquer forma de as pretas lidarem com isso deixa um peão fraco para trás.**',
    TARGET: 'ALVO',
    "**Rb8.** Black lines up on the b-file. **It doesn't change the outcome.**":
      '**Rb8.** As pretas se alinham na coluna b. **Isso não muda o resultado.**',
    'bxc6 bxc6': 'bxc6 bxc6',
    "**bxc6, bxc6.** The trade happens. **The b-pawn that guarded c6 is gone**, and d5 can't defend backward. c6 is weak for good.":
      '**bxc6, bxc6.** A troca acontece. **O peão de b que protegia c6 se foi**, e d5 não pode defender para trás. c6 fica fraco de vez.',
    WEAK: 'FRACO',
    'The plan': 'O plano',
    "**Now there's one plan: attack c6.** A rook on the open c-file. A knight on **c5**, where no black pawn can ever kick it. Pile up until c6 falls, or until defending it breaks something else. **Create the weakness first, then never let go.**":
      '**Agora há um único plano: atacar c6.** Uma torre na coluna c aberta. Um cavalo em **c5**, de onde nenhum peão preto pode expulsá-lo. Acumule até c6 cair, ou até que defendê-lo quebre outra coisa. **Crie a fraqueza primeiro, depois nunca a solte.**',
    OUTPOST: 'POSTO AVANÇADO',
    'Now you play it': 'Agora você joga',
    'Same structure, new board. **You play every White move.** Follow the arrows.':
      'Mesma estrutura, tabuleiro novo. **Você joga todos os lances das brancas.** Siga as setas.',
    "Let's go": 'Vamos lá',
    '**White to move.** Same plan as the demo. **Start the minority attack.**':
      '**Brancas jogam.** O mesmo plano da demonstração. **Comece o ataque de minoria.**',
    'Follow the arrow: **b4.**': 'Siga a seta: **b4.**',
    'a6. Black tries to keep the structure solid.':
      'a6. As pretas tentam manter a estrutura sólida.',
    'Follow the arrow: **a4.**': 'Siga a seta: **a4.**',
    "Nd7. Black regroups. **It doesn't change what's coming.**":
      'Nd7. As pretas se reagrupam. **Isso não muda o que está vindo.**',
    'Follow the arrow: **b5.**': 'Siga a seta: **b5.**',
    'axb5. Black releases the tension.': 'axb5. As pretas soltam a tensão.',
    'Follow the arrow: **axb5.**': 'Siga a seta: **axb5.**',
    'Qc8. The queen regroups. **The queenside problem is still there.**':
      'Qc8. A dama se reagrupa. **O problema na ala da dama continua lá.**',
    'Follow the arrow: **bxc6.**': 'Siga a seta: **bxc6.**',
    '**b4!** Same idea you just watched.':
      '**b4!** A mesma ideia que você acabou de ver.',
    "**a4!** Support the push. **The b-pawn doesn't go alone.**":
      '**a4!** Apoie o avanço. **O peão de b não vai sozinho.**',
    '**b5!** The minority strike.': '**b5!** O golpe da minoria.',
    "**axb5.** Material is even. **Watch Black's structure.**":
      '**axb5.** O material está igual. **Observe a estrutura das pretas.**',
    '**bxc6!** The trade that creates the weakness.':
      '**bxc6!** A troca que cria a fraqueza.',
    '**bxc6.** Black takes back.': '**bxc6.** As pretas recapturam.',
    'Follow the arrow.': 'Siga a seta.',
    'We learned this': 'Já aprendemos isso',
    '**We learned this.** What do you call the pawn on c6?':
      '**Já aprendemos isso.** Como se chama o peão em c6?',
    'Isolated pawn': 'Peão isolado',
    'Backward pawn': 'Peão atrasado',
    'Doubled pawns': 'Peões dobrados',
    "Right. **A backward pawn.** The b-pawn is gone and d5 can't come back to defend it.":
      'Certo. **Um peão atrasado.** O peão de b se foi e d5 não pode voltar para defendê-lo.',
    "It's a **backward pawn.** It still has a neighbor on d5, but that pawn is ahead of it and **can never come back to defend c6.**":
      'É um **peão atrasado.** Ele ainda tem um vizinho em d5, mas esse peão está à frente dele e **nunca pode voltar para defender c6.**',
    'Activate the rook': 'Ative a torre',
    "**The weakness is on c6 now.** Time to activate a rook. **What's the right move?**":
      '**Agora a fraqueza está em c6.** Hora de ativar uma torre. **Qual é o lance certo?**',
    ROOK: 'TORRE',
    'Rbc1 works too. **Use the f1 rook** and keep the b1 rook on the open b-file.':
      'Rbc1 também funciona. **Use a torre de f1** e mantenha a torre de b1 na coluna b aberta.',
    '**Which file has the weak pawn on it?** Put a rook there.':
      '**Em qual coluna está o peão fraco?** Coloque uma torre ali.',
    '**Look at the c-file.** Bring a rook to it.':
      '**Olhe para a coluna c.** Traga uma torre para ela.',
    '**Rfc1!** The rook lines up on the c-file, **straight at the weak pawn on c6.**':
      '**Rfc1!** A torre se alinha na coluna c, **direto contra o peão fraco em c6.**',
    'The result': 'O resultado',
    '**Look what you did.** Same structure as the demo: **c6 can never be defended by a pawn again.** Now the plan is simple: attack it until it falls.':
      '**Veja o que você fez.** A mesma estrutura da demonstração: **c6 nunca mais pode ser defendido por um peão.** Agora o plano é simples: atacá-lo até ele cair.',
    Finish: 'Concluir',
  },
  'l3-d24-game-vs-zakinho': {
    'Game vs Zakinho': 'Partida contra Zakinho',
    'Game over vs. Zakinho ({rating})':
      'Fim de partida contra Zakinho ({rating})',
    'Zakinho ({rating})': 'Zakinho ({rating})',
    'Rated 1450–1650': 'Rating 1450–1650',
    'Meet Zakinho': 'Conheça o Zakinho',
    "**The last game before graduation.** Zakinho is patient, solid and stronger than anyone you've played here. Today's rating: **{rating}**. Full game, no hints.":
      '**A última partida antes da prova final.** Zakinho é paciente, sólido e mais forte do que qualquer um que você enfrentou aqui. Rating de hoje: **{rating}**. Partida completa, sem dicas.',
    Ready: 'Vamos jogar',
    'Final boss': 'Chefão final',
    "Make your first move **whenever you're ready**.":
      'Faça seu primeiro lance **quando quiser**.',
    'Last game of the course, done. **Everything you learned, one board.**':
      'Última partida do curso, concluída. **Tudo o que você aprendeu, em um tabuleiro.**',
    'Last game before graduation. Make it count.':
      'Última partida antes da prova final. Faça valer.',
    'Ben and Lara warned you about me, right?':
      'Ben e Lara avisaram você sobre mim, né?',
    "Slow cooking. I'm in no hurry.": 'Em fogo baixo. Não estou com pressa.',
    'Every piece has a job. Some of yours look unemployed.':
      'Cada peça tem um trabalho. Algumas das suas parecem desempregadas.',
    'Good move. I saw it too.': 'Bom lance. Eu também vi.',
    'One loose pawn is all I need.': 'Um peão solto é tudo de que eu preciso.',
    "You're still here. Respect.": 'Você ainda está aqui. Respeito.',
    "I've tasted that plan before.": 'Já provei esse plano antes.',
    "Patience. That's the whole recipe.":
      'Paciência. Essa é a receita inteira.',
    'Show me what this course taught you.':
      'Mostre o que este curso ensinou a você.',
  },
  'l3-d25-backward-pawn': {
    'The Backward Pawn': 'O peão atrasado',
    'Lesson complete.': 'Lição concluída.',
    "A backward pawn can only be defended by pieces, and pieces get traded or outnumbered. **Attack it, or sit on the square in front of it.** And if it's yours, get rid of it before it's permanent.":
      'Um peão atrasado só pode ser defendido por peças, e peças são trocadas ou superadas em número. **Ataque-o ou ocupe a casa à frente dele.** E se ele for seu, livre-se dele antes que se torne permanente.',
    'The weakest pawn': 'O peão mais fraco',
    'The backward pawn is the weakest pawn in any structure. **It fell behind its neighbors, and no pawn can ever defend it again.** You created one in the last lesson. Your pieces now have two jobs:':
      'O peão atrasado é o peão mais fraco de qualquer estrutura. **Ele ficou para trás dos vizinhos, e nenhum peão pode defendê-lo de novo.** Você criou um na última lição. Agora suas peças têm duas tarefas:',
    'The backward pawn **fell behind its neighbors.** No pawn can ever come back to defend it.':
      'O peão atrasado **ficou para trás dos vizinhos.** Nenhum peão pode voltar para defendê-lo.',
    'Your pieces get two jobs: **sit on the square in front of it**, or **attack the pawn itself.**':
      'Suas peças ganham duas tarefas: **ocupar a casa à frente dele** ou **atacar o próprio peão.**',
    'Got one yourself? **Get rid of it before it sticks.**':
      'Você tem um? **Livre-se dele antes que ele se fixe.**',
    'Go!': 'Vamos!',
    'Remember me?': 'Lembra de mim?',
    "**This is where the minority attack left off.** The pawn on c6 can never be defended by another pawn again. **That's a backward pawn.** Now put it to work.":
      '**Foi aqui que o ataque de minoria parou.** O peão em c6 nunca mais pode ser defendido por outro peão. **Isso é um peão atrasado.** Agora faça-o trabalhar para você.',
    'BACKWARD PAWN': 'PEÃO ATRASADO',
    'Aim at it': 'Mire nele',
    '**Point your pieces at the weakness.** Find the move.':
      '**Aponte suas peças para a fraqueza.** Encontre o lance.',
    '**Which file has the weak pawn on it?** Put a rook there.':
      '**Em qual coluna está o peão fraco?** Coloque uma torre ali.',
    '**Look at the c-file.** Which piece belongs there, aimed at the weak pawn?':
      '**Olhe para a coluna c.** Qual peça pertence ali, mirando o peão fraco?',
    '**Rc1.** The rook joins the c-file and c6 is under pressure. **Job one against a backward pawn: attack it directly.** Either rook works.':
      '**Rc1.** A torre entra na coluna c e c6 fica sob pressão. **Primeira tarefa contra um peão atrasado: atacá-lo diretamente.** Qualquer uma das torres serve.',
    'Find it': 'Encontre-o',
    "**Tap Black's backward pawn.** The one no other pawn can ever defend.":
      '**Toque no peão atrasado das pretas.** Aquele que nenhum outro peão pode defender.',
    'Not that one. **Which black pawn has no pawn beside it that could come back to defend it?**':
      'Não é esse. **Qual peão preto não tem nenhum peão ao lado que possa voltar para defendê-lo?**',
    "It's **d6**.": 'É **d6**.',
    "**d6.** There's no c-pawn, and the e-pawn already went past it to e5. **Backward pawn.**":
      '**d6.** Não há peão de c, e o peão de e já passou dele, para e5. **Peão atrasado.**',
    'Hit it': 'Ataque-o',
    "**Only pieces can guard d6 now.** Black's bishop on e7 does the job. **Find the move that hits d6.**":
      '**Agora só peças podem proteger d6.** O bispo preto em e7 faz esse trabalho. **Encontre o lance que ataca d6.**',
    DEFENDER: 'DEFENSOR',
    '**Your dark-squared bishop on c1.** Which diagonal runs through d6 and e7?':
      '**Seu bispo de casas escuras em c1.** Qual diagonal passa por d6 e e7?',
    '**Think diagonals.** Which piece can line up on d6 and the bishop behind it?':
      '**Pense em diagonais.** Qual peça pode se alinhar com d6 e o bispo atrás dele?',
    '**Ba3!** Now d6 is attacked, and **only the bishop on e7 holds it.** Trade that bishop off and the pawn falls.':
      '**Ba3!** Agora d6 está atacado, e **só o bispo em e7 o segura.** Troque esse bispo e o peão cai.',
    'Create one': 'Crie um',
    '**Capture on c5, and leave Black with a backward pawn.**':
      '**Capture em c5 e deixe as pretas com um peão atrasado.**',
    BACKWARD: 'ATRASADO',
    "dxc5? **That lets Black off the hook.** Black doesn't have to take back, and your d4 pawn is gone. **Take with the rook.**":
      'dxc5? **Isso livra as pretas.** As pretas não precisam recapturar, e seu peão de d4 se foi. **Capture com a torre.**',
    '**Capture on c5 with the rook.**': '**Capture em c5 com a torre.**',
    '**Capture on c5.** Which piece should take?':
      '**Capture em c5.** Qual peça deve capturar?',
    "**Rxc5!** A pawn up. Black answers Qc7, since Qxc5 dxc5 would cost the queen. **And c6 is backward:** no b-pawn, and the d5 pawn can't come back to defend it.":
      '**Rxc5!** Um peão a mais. As pretas respondem Qc7, já que Qxc5 dxc5 custaria a dama. **E c6 está atrasado:** não há peão de b, e o peão de d5 não pode voltar para defendê-lo.',
    "**Now you're Black.** Tap your own pawn that's about to become a problem.":
      '**Agora você joga com as pretas.** Toque no seu próprio peão que está prestes a virar um problema.',
    '**Look at your own pawns.** Which one has no pawn beside it that could ever defend it?':
      '**Olhe para os seus próprios peões.** Qual deles não tem nenhum peão ao lado que possa defendê-lo?',
    'YOUR BACKWARD PAWN': 'SEU PEÃO ATRASADO',
    "**d6.** No c-pawn, your knight is on c6, and e5 already went past it. **Unless you act now, it's weak for good.**":
      '**d6.** Não há peão de c, seu cavalo está em c6, e e5 já passou dele. **Se você não agir agora, ele fica fraco de vez.**',
    'Fix it': 'Conserte',
    "**You move first.** A backward pawn you still control doesn't have to stay backward. **Get rid of the weakness.**":
      '**Você joga primeiro.** Um peão atrasado que você ainda controla não precisa continuar atrasado. **Livre-se da fraqueza.**',
    '**The pawn on d6 can still move.** Can it just go forward?':
      '**O peão em d6 ainda pode se mexer.** Ele pode simplesmente avançar?',
    '**The pawn itself can still move.** Push it.':
      '**O próprio peão ainda pode se mexer.** Avance-o.',
    "**d5!** It isn't backward anymore. **It traded its weakness for activity**, while it still had the chance. One more move and White could have clamped down on d6.":
      '**d5!** Ele não está mais atrasado. **Trocou a fraqueza por atividade**, enquanto ainda tinha a chance. Mais um lance e as brancas poderiam ter travado d6.',
    Capture: 'Capture',
    "**Black's knight sits deep in your position on d4.** Take it.":
      '**O cavalo preto está fincado na sua posição, em d4.** Capture-o.',
    '**A pawn can take on d4.**': '**Um peão pode capturar em d4.**',
    '**Something of Black’s sits on d4. What can take it?**':
      '**Há uma peça das pretas em d4. O que pode capturá-la?**',
    "h6. A waiting move. **It doesn't change what just happened on the queenside.**":
      'h6. Um lance de espera. **Isso não muda o que acabou de acontecer na ala da dama.**',
    '**cxd4.** And the c-file just opened for your rook.':
      '**cxd4.** E a coluna c acabou de se abrir para a sua torre.',
    "**Which of Black's pawns is backward now?** Tap it.":
      '**Qual peão das pretas está atrasado agora?** Toque nele.',
    '**Check the b-file and the d-file.** Which black pawn has both neighbors ahead of it?':
      '**Confira a coluna b e a coluna d.** Qual peão preto tem os dois vizinhos à frente dele?',
    "It's **c7**.": 'É **c7**.',
    '**c7.** The b-pawn is already on b5 and the d-pawn on d5, both ahead of it. **No pawn can ever defend c7.**':
      '**c7.** O peão de b já está em b5 e o peão de d em d5, ambos à frente dele. **Nenhum peão pode defender c7.**',
    'Double up': 'Dobre',
    '**You already have a rook on the open c-file.** Now double up.':
      '**Você já tem uma torre na coluna c aberta.** Agora dobre.',
    "That's the rook already on the file. **Bring the e3 rook over and double up.**":
      'Essa é a torre que já está na coluna. **Traga a torre de e3 e dobre.**',
    '**Your e3 rook can reach the c-file too.**':
      '**Sua torre de e3 também pode chegar à coluna c.**',
    '**A second rook on the c-file.** Which rook gets there, and where?':
      '**Uma segunda torre na coluna c.** Qual torre chega lá, e onde?',
    '**Rec3!** Two rooks on the open file, both aimed at c7. **Job two: pile on until it falls.**':
      '**Rec3!** Duas torres na coluna aberta, ambas mirando c7. **Segunda tarefa: acumule até ele cair.**',
  },
  'l3-d26-interference': {
    Interference: 'Interferência',
    'Lesson complete.': 'Lição concluída.',
    'A defender only works while its line is open. **Drop anything onto that line, even a piece you expect to lose, and the defense is gone.** Sometimes it wins material. Sometimes the game.':
      'Um defensor só funciona enquanto a linha dele está aberta. **Coloque qualquer coisa nessa linha, mesmo uma peça que você espera perder, e a defesa acaba.** Às vezes isso ganha material. Às vezes, a partida.',
    'Block the line': 'Bloqueie a linha',
    'A defender only works while **its line stays open**.':
      'Um defensor só funciona enquanto **a linha dele continua aberta**.',
    'A defender only works while **its line stays open**. A file, a rank, a diagonal.':
      'Um defensor só funciona enquanto **a linha dele continua aberta**. Uma coluna, uma fileira, uma diagonal.',
    "**Drop any piece onto that line**, even one you'll lose, and the defense is gone.":
      '**Coloque qualquer peça nessa linha**, mesmo uma que você vai perder, e a defesa acaba.',
    'Go!': 'Vamos!',
    'Jakovenko vs Nepomniachtchi, 2011': 'Jakovenko vs Nepomniachtchi, 2011',
    "**White's queen eyes g8.** It only needs support there to mate. And look at Black's bishop on e7: **only the queen on e5 defends it, along the e-file.**":
      '**A dama branca está de olho em g8.** Só precisa de apoio ali para dar mate. E veja o bispo preto em e7: **só a dama em e5 o defende, pela coluna e.**',
    'MATE SQUARE': 'CASA DO MATE',
    PRIZE: 'PRÊMIO',
    'Be6!!': 'Be6!!',
    '**Be6!!** Two jobs at once. **It supports Qg8#**, and it lands on the e-file, **cutting the queen off from the bishop on e7.**':
      '**Be6!!** Duas tarefas ao mesmo tempo. **Apoia Qg8#**, e cai na coluna e, **cortando a dama do bispo em e7.**',
    'BLOCKS THE E-FILE': 'BLOQUEIA A COLUNA E',
    'If the bishop runs': 'Se o bispo fugir',
    'Move the e7 bishop to any square, **and Qg8# lands anyway.** Black needs something that stops the mate itself.':
      'Mova o bispo de e7 para qualquer casa, **e Qg8# acontece mesmo assim.** As pretas precisam de algo que pare o próprio mate.',
    MATE: 'MATE',
    'Qxe6 Qxe6': 'Qxe6 Qxe6',
    "**Qxe6, Qxe6.** Taking the bishop doesn't help: White's queen was watching e6 too, and **the bishop on e7 still hangs.** Black's best try, Qg7, loses as well.":
      '**Qxe6, Qxe6.** Capturar o bispo não ajuda: a dama branca também vigiava e6, e **o bispo em e7 continua pendurado.** A melhor tentativa das pretas, Qg7, também perde.',
    'Fink vs Alekhine, 1932': 'Fink vs Alekhine, 1932',
    'Now you find it': 'Agora encontre você',
    'Real games. **Find the move that blocks the line.** Hints are there if you need them.':
      'Partidas reais. **Encontre o lance que bloqueia a linha.** As dicas estão aí se você precisar.',
    "Let's go": 'Vamos lá',
    "**Black to move.** White's queen on a6 defends something far away. **Cut that line.**":
      '**Pretas jogam.** A dama branca em a6 defende algo lá longe. **Corte essa linha.**',
    '**The queen on a6 guards e2 along one diagonal.** Put a piece in the middle of it.':
      '**A dama em a6 protege e2 por uma diagonal.** Coloque uma peça no meio dela.',
    '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?':
      '**Olhe para a diagonal a6-e2.** O que você pode colocar bem no meio dela?',
    'Qxb5. White takes the bishop.': 'Qxb5. As brancas capturam o bispo.',
    '**Take back on b5 with the rook.**': '**Recapture em b5 com a torre.**',
    '**Recapture on b5.**': '**Recapture em b5.**',
    'axb5. White takes back too.': 'axb5. As brancas também recapturam.',
    '**e2 has no defender now.**': '**Agora e2 está sem defensor.**',
    '**Your queen sees e2.**': '**Sua dama enxerga e2.**',
    "**Bb5!!** Right onto the a6-e2 diagonal. **The queen can't see e2 anymore.**":
      '**Bb5!!** Bem na diagonal a6-e2. **A dama não enxerga mais e2.**',
    '**Rxb5.** One piece for another so far.':
      '**Rxb5.** Uma peça por outra, até agora.',
    "**Qxe2#.** And Qa5 instead of Qxb5 gets mated the same way. **White's only way out was giving up the queen**, so White resigned.":
      '**Qxe2#.** E Qa5 em vez de Qxb5 leva mate do mesmo jeito. **A única saída das brancas era entregar a dama**, então as brancas abandonaram.',
    'Maroczy vs Vidmar, 1922': 'Maroczy vs Vidmar, 1922',
    '**White to move.** Three black pieces guard e7. **Find the move that blocks their defense of f7.**':
      '**Brancas jogam.** Três peças pretas protegem e7. **Encontre o lance que bloqueia a defesa de f7.**',
    '**Put a rook on e7 anyway.** Whatever takes it blocks the defense of f7.':
      '**Coloque uma torre em e7 mesmo assim.** Qualquer peça que a capture bloqueia a defesa de f7.',
    'TRIPLE DEFENDED': 'DEFENDIDA TRÊS VEZES',
    '**Look at e7.** Three pieces guard it. What happens if one of them has to take there?':
      '**Olhe para e7.** Três peças a protegem. O que acontece se uma delas tiver que capturar ali?',
    'Qxe7. **The queen takes, and now she blocks her own defense of f7.**':
      'Qxe7. **A dama captura, e agora bloqueia a própria defesa de f7.**',
    '**Queen check on the diagonal to the king.**':
      '**Xeque de dama na diagonal até o rei.**',
    '**Check the king with your queen.**':
      '**Dê xeque no rei com a sua dama.**',
    'Qf7, the only block.': 'Qf7, o único bloqueio.',
    '**Take on f7.**': '**Capture em f7.**',
    '**One more capture finishes it.**': '**Mais uma captura termina tudo.**',
    '**Re7!!** Right into three defenders.':
      '**Re7!!** Bem no meio de três defensores.',
    '**Qd5+.** Check, and the queen has to come back to block.':
      '**Qd5+.** Xeque, e a dama precisa voltar para bloquear.',
    "**Qxf7#.** Whatever takes on e7 blocks Black's own defense: **Bxe7 or Nxe7 allow Qf7# at once.** Only Ne5 avoided mate, and Rxd7 still won the queen.":
      '**Qxf7#.** Qualquer peça que capture em e7 bloqueia a própria defesa das pretas: **Bxe7 ou Nxe7 permitem Qf7# na hora.** Só Ne5 evitava o mate, e Rxd7 ainda ganhava a dama.',
    'The hardest one': 'A mais difícil',
    "**White to move.** Black's queen on c5 looks safe: **the rook on c7 guards it down the c-file.** Fix that.":
      '**Brancas jogam.** A dama preta em c5 parece segura: **a torre em c7 a protege pela coluna c.** Resolva isso.',
    '**A check that lands on the c-file.** Between the rook and the queen.':
      '**Um xeque que cai na coluna c.** Entre a torre e a dama.',
    '**The queen is guarded only along the c-file.** What can land on c6, with check?':
      '**A dama só está protegida pela coluna c.** O que pode cair em c6, com xeque?',
    "bxc6. **Black's own pawn now blocks the rook's view of c5.**":
      'bxc6. **O próprio peão das pretas agora tapa a visão da torre até c5.**',
    'BLOCKS THE C-FILE': 'BLOQUEIA A COLUNA C',
    '**The queen on c5 has no defender now.**':
      '**Agora a dama em c5 está sem defensor.**',
    '**Take the queen.**': '**Capture a dama.**',
    '**Nc6+!** Check, and the knight sits right on the c-file.':
      '**Nc6+!** Xeque, e o cavalo fica bem na coluna c.',
    "**Qxc5.** A knight for a queen. **Black's own recapture blocked its own defense.** A king move instead loses the queen the same way.":
      '**Qxc5.** Um cavalo por uma dama. **A própria recaptura das pretas bloqueou a defesa delas.** Um lance de rei em vez disso perde a dama do mesmo jeito.',
    'Two more': 'Mais dois',
    '**Two more positions.** Same idea: find the square that cuts the line.':
      '**Mais duas posições.** A mesma ideia: encontre a casa que corta a linha.',
    "**White to move.** Black's rook on a8 guards the queen on d8 along the back rank. **Cut that line.**":
      '**Brancas jogam.** A torre preta em a8 protege a dama em d8 pela última fileira. **Corte essa linha.**',
    '**Drop a piece between a8 and d8.** Your bishop can get there.':
      '**Coloque uma peça entre a8 e d8.** Seu bispo consegue chegar lá.',
    '**Look at the back rank.** What guards the queen on d8, and how can you block it?':
      '**Olhe para a última fileira.** O que protege a dama em d8, e como você pode bloquear isso?',
    'Rxb8. The rook takes the bishop.': 'Rxb8. A torre captura o bispo.',
    '**Take back on b8 with the queen.**': '**Recapture em b8 com a dama.**',
    '**Recapture on b8.**': '**Recapture em b8.**',
    '**Bb8!** Right between the rook and the queen.':
      '**Bb8!** Bem entre a torre e a dama.',
    '**Qxb8.** A bishop for a rook, and **your queen now hits d8.** Black loses more material.':
      '**Qxb8.** Um bispo por uma torre, e **sua dama agora ataca d8.** As pretas perdem mais material.',
    'The last one': 'O último',
    "**Black to move.** White's queen on h5 guards the rook on d1 along one diagonal. **Cut it, with check.**":
      '**Pretas jogam.** A dama branca em h5 protege a torre em d1 por uma diagonal. **Corte-a, com xeque.**',
    '**A knight check that lands on the h5-d1 diagonal.**':
      '**Um xeque de cavalo que cai na diagonal h5-d1.**',
    '**Look at the h5-d1 diagonal.** What can you drop on it, with check?':
      '**Olhe para a diagonal h5-d1.** O que você pode colocar nela, com xeque?',
    'Qxf3. White takes with the queen. **gxf3 runs into Qxd1+.**':
      'Qxf3. As brancas capturam com a dama. **gxf3 esbarra em Qxd1+.**',
    '**Your rook sees f3.**': '**Sua torre enxerga f3.**',
    '**Nf3+!** Check, and the knight sits right on the diagonal.':
      '**Nf3+!** Xeque, e o cavalo fica bem na diagonal.',
    '**Rxf3.** A knight for a queen. And if White had taken with the pawn, **Qxd1+ and the d-pawn queens.**':
      '**Rxf3.** Um cavalo por uma dama. E se as brancas tivessem capturado com o peão, **Qxd1+ e o peão de d promove.**',
  },
  'l3-d27-greco-mate': {
    "Greco's Mate": 'Mate de Greco',
    'Lesson complete.': 'Lição concluída.',
    "Greco's mate: **a king behind its own pawns is only as safe as the squares they leave open.** Own the diagonal, open the file, and the king's own pawns do the rest.":
      'Mate de Greco: **um rei atrás dos próprios peões só está tão seguro quanto as casas que eles deixam abertas.** Domine a diagonal, abra a coluna, e os próprios peões do rei fazem o resto.',
    'The pawn shelter trap': 'A armadilha do abrigo de peões',
    'Castled kings feel safe behind their pawns. **Until the pawns become the trap.**':
      'Reis rocados se sentem seguros atrás dos peões. **Até os peões virarem a armadilha.**',
    'The bishop already owns the diagonal to g8. **The rook swings to the open h-file: Rh3+.**':
      'O bispo já domina a diagonal até g8. **A torre vira para a coluna h aberta: Rh3+.**',
    "**Qh4** is the only block. **Rxh4#.** The king's own g7 pawn leaves it nowhere to go.":
      '**Qh4** é o único bloqueio. **Rxh4#.** O próprio peão de g7 do rei não lhe deixa para onde ir.',
    Start: 'Começar',
    MATE: 'MATE',
    'The pattern': 'O padrão',
    "**The bishop covers g8. The h-file is open.** One move ends it: **Rxh5#.** g8 is covered, g7 is the king's own pawn, and the rook covers h7.":
      '**O bispo cobre g8. A coluna h está aberta.** Um lance termina tudo: **Rxh5#.** g8 está coberta, g7 é um peão do próprio rei, e a torre cobre h7.',
    COVERED: 'COBERTA',
    'OWN PAWN': 'PEÃO DELE',
    'Mate in 2': 'Mate em 2',
    'Now you find it': 'Agora encontre você',
    '**Each one ends only when the mate lands.** Hints are there if you need them.':
      '**Cada um só termina quando o mate acontece.** As dicas estão aí se você precisar.',
    "Let's go": 'Vamos lá',
    "**White to move. Mate in 2.** The king's own pawns are the trap. **Drag the king out first.**":
      '**Brancas jogam. Mate em 2.** Os próprios peões do rei são a armadilha. **Arraste o rei para fora primeiro.**',
    '**A queen check right next to the king.** The king has to take.':
      '**Um xeque de dama bem ao lado do rei.** O rei precisa capturar.',
    'Not forcing. **Find a queen check next to the king.**':
      'Não é forçante. **Encontre um xeque de dama ao lado do rei.**',
    'Kxh7, the only legal move.': 'Kxh7, o único lance legal.',
    '**Move the bishop off h5 and the rook on h1 gives check.** Where does the bishop go?':
      '**Tire o bispo de h5 e a torre em h1 dá xeque.** Para onde vai o bispo?',
    '**Move the bishop. Open the h-file for the rook.**':
      '**Mova o bispo. Abra a coluna h para a torre.**',
    '**Qh7+!** A queen sacrifice. **The king has to take.**':
      '**Qh7+!** Um sacrifício de dama. **O rei precisa capturar.**',
    '**Bxf7#.** The bishop steps off the h-file, **the rook on h1 gives check**, and the bishop on f7 covers g6 and g8.':
      '**Bxf7#.** O bispo sai da coluna h, **a torre em h1 dá xeque**, e o bispo em f7 cobre g6 e g8.',
    'Mate in 3': 'Mate em 3',
    '**Black to move.** Your queen does more given away than kept. **Take on g3.**':
      '**Pretas jogam.** Sua dama faz mais entregue do que guardada. **Capture em g3.**',
    "**Take the rook on g3.** It's defended. Take it anyway.":
      '**Capture a torre em g3.** Ela está defendida. Capture mesmo assim.',
    '**Look at what your queen can take on the g-file.**':
      '**Veja o que sua dama pode capturar na coluna g.**',
    'fxg3. White takes the queen.': 'fxg3. As brancas capturam a dama.',
    '**Your bishop on h6 has a check.**': '**Seu bispo em h6 tem um xeque.**',
    '**Check the king with your bishop.**':
      '**Dê xeque no rei com o seu bispo.**',
    '**The king has two squares.** Both lose.':
      '**O rei tem duas casas.** As duas perdem.',
    '**The rook on d6 swings to the h-file.**':
      '**A torre em d6 vira para a coluna h.**',
    '**Bring the d6 rook to the h-file.**':
      '**Leve a torre de d6 para a coluna h.**',
    '**Qxg3!** The queen for a rook. **There is more coming.**':
      '**Qxg3!** A dama por uma torre. **Ainda tem mais por vir.**',
    '**Be3+!** Check, and the bishop covers g1.':
      '**Be3+!** Xeque, e o bispo cobre g1.',
    "**Rh6#.** The rook comes down the h-file, your bishop covers the escape square, **and White's own g-pawns block the rest.**":
      '**Rh6#.** A torre desce pela coluna h, seu bispo cobre a casa de fuga, **e os próprios peões de g das brancas bloqueiam o resto.**',
    'The quiet move': 'O lance silencioso',
    '**Black to move.** Not a one-shot mate. **A knight check, then a quiet move that makes the mate unstoppable.**':
      '**Pretas jogam.** Não é um mate de um lance só. **Um xeque de cavalo e depois um lance silencioso que torna o mate inevitável.**',
    '**A knight check first.** White has only one answer.':
      '**Primeiro um xeque de cavalo.** As brancas têm só uma resposta.',
    KING: 'REI',
    '**Look for a knight check first.**':
      '**Procure primeiro um xeque de cavalo.**',
    'axb3, the only legal move.': 'axb3, o único lance legal.',
    '**No check, no capture.** A quiet pawn move that clears the 6th rank for your rook.':
      '**Sem xeque, sem captura.** Um lance silencioso de peão que libera a 6ª fileira para a sua torre.',
    "**This one isn't a check.** Clear the 6th rank for your rook.":
      '**Este não é xeque.** Libere a 6ª fileira para a sua torre.',
    '**White can play anything.** Ra6 is coming no matter what.':
      '**As brancas podem jogar qualquer coisa.** Ra6 vem de qualquer jeito.',
    '**The rook all the way across the 6th rank.**':
      '**A torre atravessa a 6ª fileira inteira.**',
    '**Bring the rook to the a-file.**': '**Leve a torre para a coluna a.**',
    '**Nb3+!** Check, and the a-pawn has to take.':
      '**Nb3+!** Xeque, e o peão de a precisa capturar.',
    '**b5!** Quiet. **No check, no capture**, and nothing White does stops Ra6.':
      '**b5!** Silencioso. **Sem xeque, sem captura**, e nada que as brancas façam impede Ra6.',
    "**Ra6#.** The same shape on the other side: **White's own pawn on b2 boxes the king in**, and your bishop on f5 covers b1.":
      '**Ra6#.** A mesma forma do outro lado: **o próprio peão branco em b2 encurrala o rei**, e seu bispo em f5 cobre b1.',
    'Mate in 4': 'Mate em 4',
    '**White to move. Mate in 4.** The pieces are almost there. **The queen has to go first.**':
      '**Brancas jogam. Mate em 4.** As peças estão quase lá. **A dama precisa ir primeiro.**',
    "**A queen sacrifice with check, on the king's back rank.**":
      '**Um sacrifício de dama com xeque, na última fileira do rei.**',
    '**Look for a queen sacrifice with check.**':
      '**Procure um sacrifício de dama com xeque.**',
    'Kxg8, the only legal move.': 'Kxg8, o único lance legal.',
    '**Your bishop checks on the diagonal the queen just opened.**':
      '**Seu bispo dá xeque na diagonal que a dama acabou de abrir.**',
    '**Bishop check on the long diagonal.**':
      '**Xeque de bispo na grande diagonal.**',
    '**Swing the rook to the open h-file.**':
      '**Vire a torre para a coluna h aberta.**',
    '**Rook to the h-file, with check.**':
      '**Torre para a coluna h, com xeque.**',
    'Qh4, the only block.': 'Qh4, o único bloqueio.',
    '**Take the blocker.**': '**Capture a peça que bloqueia.**',
    '**One more capture on h4.**': '**Mais uma captura em h4.**',
    '**Qg8+!!** The whole queen. **The king has to take.**':
      '**Qg8+!!** A dama inteira. **O rei precisa capturar.**',
    '**Bd5+!** Now the bishop owns the diagonal to g8.':
      '**Bd5+!** Agora o bispo domina a diagonal até g8.',
    '**Rh3+!** Down the h-file.': '**Rh3+!** Pela coluna h.',
    '**Rxh4#.** The bishop on d5 still covers g8. **The same mate as the intro**, two moves later.':
      '**Rxh4#.** O bispo em d5 continua cobrindo g8. **O mesmo mate da introdução**, dois lances depois.',
  },
  'l3-d28-isolated-queen-pawn': {
    'Isolated Queen Pawn': 'Peão isolado da dama',
    'Lesson complete.': 'Lição concluída.',
    "The isolated pawn does two different jobs. **Fuel for an attack while the board is full, a target once it's empty.** Know which game you're in, and play it that way.":
      'O peão isolado faz dois trabalhos diferentes. **Combustível para um ataque enquanto o tabuleiro está cheio, um alvo quando ele esvazia.** Saiba em qual partida você está e jogue de acordo.',
    'Weapon or weakness': 'Arma ou fraqueza',
    'An isolated pawn has **no pawn beside it.**':
      'Um peão isolado não tem **nenhum peão ao lado.**',
    'An isolated pawn has **no pawn beside it.** No pawn can ever come to defend it.':
      'Um peão isolado não tem **nenhum peão ao lado.** Nenhum peão pode vir defendê-lo.',
    'Weapon or weakness? **It depends on what else is still on the board.**':
      'Arma ou fraqueza? **Depende do que mais ainda está no tabuleiro.**',
    'Go!': 'Vamos!',
    'Spot it': 'Encontre-o',
    "**Look at White's pawns.** Nothing on the c-file, nothing on the e-file. **d4 stands alone**, and no pawn can ever come to defend it. **That's an isolated pawn.**":
      '**Olhe para os peões brancos.** Nada na coluna c, nada na coluna e. **d4 está sozinho**, e nenhum peão pode vir defendê-lo. **Isso é um peão isolado.**',
    'ISOLATED PAWN': 'PEÃO ISOLADO',
    'Two faces': 'Duas faces',
    "**Remember this: it cuts both ways.** Sometimes it's an advantage, sometimes a weakness. **The rest of this lesson is telling the two apart.**":
      '**Lembre-se disto: ele corta para os dois lados.** Às vezes é uma vantagem, às vezes uma fraqueza. **O resto desta lição é sobre distinguir as duas coisas.**',
    'The advantage case': 'O caso da vantagem',
    '**The board is still full of pieces**, and the space behind d4 fuels a real attack. Black plays a6, a quiet move. **Find the winning strike.**':
      '**O tabuleiro ainda está cheio de peças**, e o espaço atrás de d4 alimenta um ataque de verdade. As pretas jogam a6, um lance tranquilo. **Encontre o golpe vencedor.**',
    '**One black piece guards h7 alone.** Remove it.':
      '**Uma única peça preta protege h7.** Elimine-a.',
    DEFENDER: 'DEFENSOR',
    "**What's guarding h7?** Remove it.": '**O que protege h7?** Elimine.',
    'gxf6. Taking back opens the king even more.':
      'gxf6. Recapturar abre o rei ainda mais.',
    '**Your queen has a clear diagonal to h7.**':
      '**Sua dama tem uma diagonal livre até h7.**',
    '**h7 just lost its guard.**': '**h7 acabou de perder o protetor.**',
    '**Bxf6!** The knight was the only guard on h7.':
      '**Bxf6!** O cavalo era o único protetor de h7.',
    "**Qxh7#.** Lots of pieces and a target: **the isolated pawn gave you the space to set this up.** Black's best try was g6, and it still loses.":
      '**Qxh7#.** Muitas peças e um alvo: **o peão isolado deu a você o espaço para montar isso.** A melhor tentativa das pretas era g6, e mesmo assim perde.',
    'Quick check': 'Teste rápido',
    '**With this many pieces on the board**, what should the side with the isolated pawn do?':
      '**Com tantas peças no tabuleiro**, o que o lado com o peão isolado deve fazer?',
    'Keep the pieces on and attack': 'Manter as peças e atacar',
    'Trade pieces as fast as possible': 'Trocar peças o mais rápido possível',
    "**Don't trade, attack.** More pieces, more ways to use the space the pawn gives you.":
      '**Não troque, ataque.** Mais peças, mais formas de usar o espaço que o peão dá a você.',
    '**Other way around.** With this many pieces on, trading just hands the advantage away. **Keep them and come forward.**':
      '**É o contrário.** Com tantas peças em jogo, trocar só entrega a vantagem. **Mantenha-as e avance.**',
    'The weakness case': 'O caso da fraqueza',
    '**Now the other face.** Most pieces are gone. **No attack left**, and d4 is just a target the opponent can lean on, with no counterplay to worry about.':
      '**Agora a outra face.** A maioria das peças já saiu. **Não sobrou ataque**, e d4 é só um alvo em que o adversário pode se apoiar, sem contrajogo para se preocupar.',
    "ALL THAT'S LEFT": 'É TUDO O QUE SOBROU',
    TARGET: 'ALVO',
    '**Nd5.** The knight parks right in front of the isolated pawn, **on a square no white pawn can ever attack.** From here Black leans on d4 and waits.':
      '**Nd5.** O cavalo estaciona bem na frente do peão isolado, **numa casa que nenhum peão branco pode atacar.** Daqui as pretas pressionam d4 e esperam.',
    BLOCKADE: 'BLOQUEIO',
    '**So when does the isolated pawn become a real weakness?**':
      '**Então quando o peão isolado vira uma fraqueza de verdade?**',
    'In a simple position, most pieces traded':
      'Numa posição simples, com a maioria das peças trocada',
    'In a complex position, full of pieces':
      'Numa posição complexa, cheia de peças',
    "**Right: simple positions.** No attack to make up for the weakness. **Lots of pieces: keep them and attack. Pieces gone: it's a target.**":
      '**Certo: posições simples.** Não há ataque para compensar a fraqueza. **Muitas peças: mantenha-as e ataque. Sem peças: é um alvo.**',
    "**The other way around.** Full of pieces, the isolated pawn's side is the dangerous one. **Simplified, it's just a target.**":
      '**É o contrário.** Com o tabuleiro cheio, o lado do peão isolado é o perigoso. **Simplificado, ele é só um alvo.**',
    'Your turn': 'Sua vez',
    'One more test': 'Mais um teste',
    "**You've seen this attacking idea once already.** Now find it yourself.":
      '**Você já viu essa ideia de ataque uma vez.** Agora encontre-a sozinho.',
    "Let's go": 'Vamos lá',
    '**White to move.** Find the move that sets up the attack on h7.':
      '**Brancas jogam.** Encontre o lance que prepara o ataque em h7.',
    '**Pin the knight on f6.** It is the only guard of h7.':
      '**Crave o cavalo em f6.** Ele é o único protetor de h7.',
    '**Not that one.** Which bishop move puts pressure on the f6 knight, the guard of h7?':
      '**Não é esse.** Qual lance de bispo pressiona o cavalo de f6, o protetor de h7?',
    'h6. Black asks the bishop what it wants.':
      'h6. As pretas perguntam ao bispo o que ele quer.',
    '**Remove the defender of h7.**': '**Elimine o defensor de h7.**',
    '**Take the piece that guards h7.**': '**Capture a peça que protege h7.**',
    'Bxf6. Black takes back.': 'Bxf6. As pretas recapturam.',
    '**h7 has no guard left.**': '**h7 ficou sem protetor.**',
    '**Bg5!** Same idea as before: pin the knight and aim at h7.':
      '**Bg5!** A mesma ideia de antes: crave o cavalo e mire em h7.',
    '**Bxf6!** The guard of h7 is gone.': '**Bxf6!** O protetor de h7 se foi.',
    '**Qh7#. Well found.** Same pattern as the lesson: **remove the guard of h7, then mate.**':
      '**Qh7#. Bem encontrado.** O mesmo padrão da lição: **elimine o protetor de h7 e dê mate.**',
  },
  'l3-d29-two-bishops-mate': {
    'Two Bishops Mate': 'Mate com dois bispos',
    'Lesson complete.': 'Lição concluída.',
    'Two bishops mate every time, **but only with your king doing real work**, and only in a corner, never just the edge. **Build the fence, bring the king up, finish it there.**':
      'Dois bispos dão mate sempre, **mas só com o seu rei fazendo um trabalho de verdade**, e só num canto, nunca em qualquer borda. **Monte a cerca, traga o rei, finalize ali.**',
    'Into the corner': 'Para o canto',
    'Two bishops vs. a lone king': 'Dois bispos contra um rei sozinho',
    "Two bishops always mate a lone king. **They can't do it alone.** Watch for three pictures:":
      'Dois bispos sempre dão mate em um rei sozinho. **Mas não conseguem fazer isso sozinhos.** Preste atenção a três imagens:',
    '**Your king joins the fight.**': '**Seu rei entra na luta.**',
    "**The bishops build a fence** the king can't cross.":
      '**Os bispos montam uma cerca** que o rei não consegue atravessar.',
    '**Only a corner finishes it.** Not just any edge.':
      '**Só um canto termina o trabalho.** Não qualquer borda.',
    'Start!': 'Começar!',
    'Play each move as it shows up. **Drag it, or tap it below.**':
      'Jogue cada lance quando ele aparecer. **Arraste ou toque nele abaixo.**',
    "We're learning this exact mate right now. **Follow along**, and once you've got the pattern, add your own flair.":
      'Vamos aprender exatamente este mate agora. **Acompanhe**, e quando tiver pegado o padrão, coloque o seu próprio estilo.',
    'Two bishops': 'Dois bispos',
    '**Bf2.** A small repositioning move. This bishop is getting ready to join the fence.':
      '**Bf2.** Um pequeno lance de reposicionamento. Este bispo está se preparando para entrar na cerca.',
    'Kd7. The lone king has one job: **stay central and free as long as it can.**':
      'Kd7. O rei sozinho tem uma tarefa: **ficar no centro e livre o máximo que puder.**',
    '**Bring your king forward.**': '**Traga seu rei para a frente.**',
    'The king joins the fight': 'O rei entra na luta',
    'Two bishops alone **can never** force mate. **Your own king has to walk forward** and do real work: cover squares, cut off escapes, stand next to the enemy king at the finish.':
      'Dois bispos sozinhos **nunca** conseguem forçar o mate. **Seu próprio rei precisa avançar** e fazer um trabalho de verdade: cobrir casas, cortar fugas, ficar ao lado do rei inimigo no final.',
    'Got it!': 'Entendi!',
    '**Kd5.** The king comes forward. **From here on it works as hard as the bishops.**':
      '**Kd5.** O rei avança. **Daqui em diante ele trabalha tanto quanto os bispos.**',
    '**Kd6.** Keep marching.': '**Kd6.** Continue marchando.',
    'Kd8. Still looking for room.': 'Kd8. Ainda procurando espaço.',
    "Ke8. **It's running out of central squares.**":
      'Ke8. **Estão acabando as casas centrais para ele.**',
    '**Build the fence**, then walk the king up behind it.':
      '**Monte a cerca**, depois leve o rei para trás dela.',
    'The bishop fence': 'A cerca de bispos',
    "One bishop on light squares, one on dark, side by side: **together they build a wall the king can't step through.** Push that wall forward one step at a time and the king's space keeps shrinking.":
      'Um bispo nas casas claras, outro nas escuras, lado a lado: **juntos eles formam um muro que o rei não consegue atravessar.** Empurre esse muro um passo de cada vez e o espaço do rei só diminui.',
    FENCE: 'CERCA',
    '**Bh4.** Both bishops now cut off the kingside. **That is where this king gets trapped.**':
      '**Bh4.** Agora os dois bispos isolam a ala do rei. **É ali que este rei vai ficar preso.**',
    '**Ke5.** The king closes the distance.':
      '**Ke5.** O rei diminui a distância.',
    '**Kf6.** Right behind the fence.': '**Kf6.** Logo atrás da cerca.',
    '**Kg6.** Close enough to help finish it.':
      '**Kg6.** Perto o bastante para ajudar a finalizar.',
    'Kf7. Trying for the center. **The fence already closes it off.**':
      'Kf7. Tentando ir para o centro. **A cerca já fecha esse caminho.**',
    'Kg8. Pushed toward the corner.': 'Kg8. Empurrado para o canto.',
    'Kf8. Shuffling along the back rank.':
      'Kf8. Indo e voltando pela última fileira.',
    'Kg8. **Stuck on the back rank, one corner away.**':
      'Kg8. **Preso na última fileira, a um passo do canto.**',
    '**Steer the king into h8**, then finish it.':
      '**Conduza o rei até h8**, depois finalize.',
    'Only a corner finishes it': 'Só um canto termina o trabalho',
    'With a rook you can mate on any edge square. **With two bishops, only in a corner.** It takes a light and a dark diagonal covering the escape squares at once, and **only a corner gives that geometry.**':
      'Com uma torre você pode dar mate em qualquer casa da borda. **Com dois bispos, só num canto.** É preciso uma diagonal clara e uma escura cobrindo as casas de fuga ao mesmo tempo, e **só um canto oferece essa geometria.**',
    CORNER: 'CANTO',
    '**Be7.** f8 is cut off. **Only the h8 corner is left.**':
      '**Be7.** f8 está cortada. **Só sobra o canto h8.**',
    '**Bg4.** The second bishop heads for the mating diagonal.':
      '**Bg4.** O segundo bispo vai para a diagonal do mate.',
    '**Be6+!** Check, and one square left.':
      '**Be6+!** Xeque, e sobra uma casa.',
    'Kh8. **Exactly where this has been heading.**':
      'Kh8. **Exatamente para onde tudo isso estava indo.**',
    'Kg8, the only legal square.': 'Kg8, a única casa legal.',
    'Kh8. Forced. **The net is set.**': 'Kh8. Forçado. **A rede está armada.**',
    '**Bf6#.** Your king covers g7 and h7, the f6 bishop gives check, **the e6 bishop covers g8.** King in, fence built, corner reached.':
      '**Bf6#.** Seu rei cobre g7 e h7, o bispo de f6 dá xeque, **o bispo de e6 cobre g8.** Rei dentro, cerca montada, canto alcançado.',
  },
  'l3-d30-graduation-test-1': {
    'Graduation 3.0: Test 1': 'Prova final 3.0: teste 1',
    'Graduation 3.0 · Test 1': 'Prova final 3.0 · Teste 1',
    'Graduation Test 1 of 2': 'Prova final: teste 1 de 2',
    'Everything from Course 3 so far, in one test. **Fifteen questions**, mixed board play and quiz. Get **60%** to move on to the final test.':
      'Tudo do Curso 3 até aqui, em um teste. **Quinze perguntas**, misturando jogo no tabuleiro e quiz. Faça **60%** para seguir para o teste final.',
    'Start test': 'Começar o teste',
    'Removing the defender': 'Eliminação do defensor',
    "**Black to move.** White's king is the only defender of the rook on e1. **Win material.**":
      '**Pretas jogam.** O rei branco é o único defensor da torre em e1. **Ganhe material.**',
    'Not the strongest shot. **Look at what defends the e1 rook**, then at what you can throw at it.':
      'Não é o golpe mais forte. **Veja o que defende a torre de e1**, e depois o que você pode jogar contra ela.',
    '**Rxe1.** Bxg2+ dragged the king away from e1. **The rook was left with no defender.**':
      '**Rxe1.** Bxg2+ arrastou o rei para longe de e1. **A torre ficou sem defensor.**',
    "Boden's mate": 'Mate de Boden',
    "**Black to move.** Two bishops already aim at the squares around White's king. **Mate in 1.**":
      '**Pretas jogam.** Dois bispos já miram as casas em volta do rei branco. **Mate em 1.**',
    'Not mate. **Count every square around the king.** One bishop already covers b1.':
      'Não é mate. **Conte cada casa em volta do rei.** Um bispo já cobre b1.',
    "**Ba3#.** The d3 bishop covers b1, Ba3 checks from the other side. **That's Boden's mate.**":
      '**Ba3#.** O bispo de d3 cobre b1, Ba3 dá xeque do outro lado. **Isso é o mate de Boden.**',
    'The Lucena bridge': 'A ponte de Lucena',
    "**White to move. You're in check.** Escape it and win.":
      '**Brancas jogam. Você está em xeque.** Escape e ganhe.',
    'That gets you out of check. **Look at what happens to the pawn** once the king steps away.':
      'Isso tira você do xeque. **Veja o que acontece com o peão** quando o rei se afasta.',
    '**Rb4!** Blocks the check and builds the bridge. **Nothing stops b8=Q now.**':
      '**Rb4!** Bloqueia o xeque e constrói a ponte. **Agora nada impede b8=Q.**',
    'Good vs bad bishop': 'Bispo bom vs. bispo ruim',
    "Two bishops. **Which one is earning its keep:** White's on d3 or Black's on c8?":
      'Dois bispos. **Qual deles está fazendo por merecer:** o branco em d3 ou o preto em c8?',
    "White's bishop": 'O bispo branco',
    "Black's bishop": 'O bispo preto',
    "Right. **White's bishop has an open road to h7.** Black's is boxed in on c8 behind its own pawns.":
      'Certo. **O bispo branco tem caminho livre até h7.** O preto está preso em c8, atrás dos próprios peões.',
    "It's **White's bishop.** Its diagonal runs all the way to h7. **Black's barely has a square to go to.**":
      'É o **bispo branco.** A diagonal dele vai até h7. **O preto mal tem uma casa para onde ir.**',
    BISHOP: 'BISPO',
    'Trapped piece': 'Peça presa',
    "**White to move.** Black's rook on h4 is boxed in by pawns. **Bring the king.**":
      '**Brancas jogam.** A torre preta em h4 está encurralada por peões. **Traga o rei.**',
    '**The rook can still hold on.** Your king has to close in.':
      '**A torre ainda pode resistir.** Seu rei precisa se aproximar.',
    '**Kxh4.** The rook had no safe square anywhere. **It was lost the moment your king came.**':
      '**Kxh4.** A torre não tinha casa segura em lugar nenhum. **Estava perdida desde que o seu rei chegou.**',
    'The Philidor position': 'A posição de Philidor',
    "**White to move.** Put your rook on the rank between Black's king and pawn.":
      '**Brancas jogam.** Coloque sua torre na fileira entre o rei e o peão pretos.',
    "That doesn't block anything yet. **Which rank is between the king and the pawn?**":
      'Isso ainda não bloqueia nada. **Qual fileira fica entre o rei e o peão?**',
    "**Ra3!** The king can't cross that rank. **One move sets up the whole Philidor defense.**":
      '**Ra3!** O rei não pode atravessar essa fileira. **Um lance monta toda a defesa de Philidor.**',
    Outposts: 'Postos avançados',
    'A square is a real **outpost** for your knight when...':
      'Uma casa é um **posto avançado** de verdade para o seu cavalo quando...',
    'Enemy pawns can never attack it, and your own pawn guards it':
      'Os peões inimigos nunca podem atacá-la, e um peão seu a protege',
    "It's on the opponent's half of the board":
      'Ela fica na metade do tabuleiro do adversário',
    "It's defended by two of your pieces":
      'Ela é defendida por duas peças suas',
    'Right. **Both have to be true:** no enemy pawn can reach it, and one of yours guards it.':
      'Certo. **As duas coisas precisam ser verdade:** nenhum peão inimigo a alcança, e um dos seus a protege.',
    'An outpost needs **both**: enemy pawns can never attack it, **and one of your own pawns guards it.** Being far up the board is not enough.':
      'Um posto avançado precisa das **duas coisas**: os peões inimigos nunca podem atacá-lo, **e um peão seu o protege.** Estar bem avançado no tabuleiro não basta.',
    OUTPOST: 'POSTO AVANÇADO',
    'Hook mate': 'Mate do gancho',
    "**Black to move. Mate in 2.** White's king is boxed in by its own pawns. **Find the check that leaves it one square.**":
      '**Pretas jogam. Mate em 2.** O rei branco está encurralado pelos próprios peões. **Encontre o xeque que deixa só uma casa para ele.**',
    "Not quite. **Look for a knight check the king can't walk away from.**":
      'Quase. **Procure um xeque de cavalo do qual o rei não consegue se afastar.**',
    '**Rxg3#.** Nf5+ left the king one square, and **the rook took the last pawn guarding it.**':
      '**Rxg3#.** Nf5+ deixou o rei com uma casa, e **a torre capturou o último peão que o protegia.**',
    'Pawn structures': 'Estruturas de peões',
    'What **pawn structure** is this?': 'Que **estrutura de peões** é esta?',
    'Doubled pawns': 'Peões dobrados',
    'Tripled pawns': 'Peões triplicados',
    'Double-isolated pawns': 'Peões dobrados e isolados',
    'Hanging pawns': 'Peões pendentes',
    'Right. **Tripled pawns.** Three pawns stuck on the d-file.':
      'Certo. **Peões triplicados.** Três peões presos na coluna d.',
    "It's **tripled pawns.** Count the pawns on the d-file: **three, not two.**":
      'São **peões triplicados.** Conte os peões na coluna d: **três, não dois.**',
    'Opening principles': 'Princípios de abertura',
    "White's queen moved **three times** before White developed. The queen was never lost. **What was the real problem?**":
      'A dama branca se moveu **três vezes** antes de as brancas se desenvolverem. A dama nunca foi perdida. **Qual era o problema de verdade?**',
    'Every queen move was a tempo that should have gone to development and king safety':
      'Cada lance de dama foi um tempo que deveria ter ido para o desenvolvimento e a segurança do rei',
    "You can't move the queen more than once before move 10":
      'Não se pode mover a dama mais de uma vez antes do lance 10',
    'A queen that moves twice always gets trapped':
      'Uma dama que se move duas vezes sempre fica presa',
    "Right. **The problem was time.** Every extra queen move is a move another piece didn't get.":
      'Certo. **O problema era o tempo.** Cada lance extra de dama é um lance que outra peça não ganhou.',
    'The cost was **tempo, not safety.** Three queen moves meant three moves that did nothing for development or the king.':
      'O custo foi **tempo, não segurança.** Três lances de dama foram três lances que não fizeram nada pelo desenvolvimento nem pelo rei.',
    QUEEN: 'DAMA',
    HOME: 'CASA',
    Intermezzo: 'Lance intermediário',
    '**Black to move.** The rooks on d8 and f8 face each other. **Before you trade, look for a check.**':
      '**Pretas jogam.** As torres em d8 e f8 estão frente a frente. **Antes de trocar, procure um xeque.**',
    "Not yet. **The rook trade isn't going anywhere.** Check first, it wins something extra.":
      'Ainda não. **A troca de torres não vai sair daí.** Xeque primeiro, ele ganha algo a mais.',
    '**Rxd8.** Nxf3+ took a rook with check. **Two rooks instead of one.**':
      '**Rxd8.** Nxf3+ capturou uma torre com xeque. **Duas torres em vez de uma.**',
    'Epaulette mate': 'Mate das dragonas',
    "**White to move. Mate in 2.** Black's own rooks box the king in. **Find the queen move that forces its hand.**":
      '**Brancas jogam. Mate em 2.** As próprias torres pretas encurralam o rei. **Encontre o lance de dama que o obriga a ceder.**',
    'Not forcing enough. **A queen capture with check the king cannot ignore.**':
      'Não é forçante o bastante. **Uma captura de dama com xeque que o rei não pode ignorar.**',
    "**Rxg6#.** Qxg6+ forced hxg6, then the rook mated. **The king's own rooks sealed both sides.**":
      '**Rxg6#.** Qxg6+ forçou hxg6, depois a torre deu mate. **As próprias torres do rei fecharam os dois lados.**',
    'The wrong bishop': 'O bispo errado',
    'Black has only a king, down a bishop and a pawn. **How is Black doing?**':
      'As pretas só têm o rei, com um bispo e um peão a menos. **Como estão as pretas?**',
    Losing: 'Perdendo',
    'Draw, whatever White tries': 'Empate, tente o que as brancas tentarem',
    Winning: 'Ganhando',
    'Right. **Dead draw.** The light-squared bishop can never control h8, a dark square.':
      'Certo. **Empate total.** O bispo de casas claras nunca consegue controlar h8, uma casa escura.',
    "It's a **draw.** The pawn queens on h8, a dark square, and **the bishop only covers light ones.**":
      'É **empate.** O peão promove em h8, uma casa escura, e **o bispo só cobre as claras.**',
    DARK: 'ESCURA',
    'Minority attack': 'Ataque de minoria',
    'In a minority attack you trade off your own queenside pawns on purpose. **What is the goal?**':
      'Num ataque de minoria você troca seus próprios peões da ala da dama de propósito. **Qual é o objetivo?**',
    'Win material from the pawn trade': 'Ganhar material com a troca de peões',
    'Leave a pawn that no other pawn can ever defend':
      'Deixar um peão que nenhum outro peão consegue defender',
    'Open your own king for an attack':
      'Abrir o seu próprio rei para um ataque',
    'Right. **The trade is even.** The prize is the pawn it leaves behind, weak for good.':
      'Certo. **A troca é igual.** O prêmio é o peão que ela deixa para trás, fraco de vez.',
    "It's about **a permanent weakness**, not material. The prize is the pawn left behind that **no other pawn can ever defend.**":
      'O objetivo é **uma fraqueza permanente**, não material. O prêmio é o peão deixado para trás que **nenhum outro peão consegue defender.**',
    WEAK: 'FRACO',
    Interference: 'Interferência',
    "**Black to move.** White's queen on a6 guards something far away, along one diagonal. **Cut that line.**":
      '**Pretas jogam.** A dama branca em a6 protege algo lá longe, por uma diagonal. **Corte essa linha.**',
    '**Look at the a6-e2 diagonal.** What can you drop right in the middle of it?':
      '**Olhe para a diagonal a6-e2.** O que você pode colocar bem no meio dela?',
    "**Bb5!** Right onto the a6-e2 diagonal. **The queen can't guard e2 anymore**, and White has to give her up to avoid mate there.":
      '**Bb5!** Bem na diagonal a6-e2. **A dama não protege mais e2**, e as brancas precisam entregá-la para evitar o mate ali.',
    'Test 1 passed': 'Teste 1 aprovado',
    'On to the final one.': 'Agora, o último.',
    'Start Test 2': 'Começar o teste 2',
    'Not quite': 'Ainda não',
    'You need **60%** to move on. **Give it another run.**':
      'Você precisa de **60%** para seguir. **Tente mais uma vez.**',
  },
  'l3-d31-graduation-test-2': {
    'Graduation 3.0: Test 2 (Final)': 'Prova final 3.0: teste 2 (último)',
    'Graduation 3.0 · Final': 'Prova final 3.0 · Último teste',
    'Graduation Test 2 of 2: Final': 'Prova final: teste 2 de 2, o último',
    '**Last one.** Fifteen more questions, mixed board play and quiz. Pass this at **60%** and you graduate Course 3.':
      '**O último.** Mais quinze perguntas, misturando jogo no tabuleiro e quiz. Passe com **60%** e você conclui o Curso 3.',
    'Start test': 'Começar o teste',
    "Greco's mate": 'Mate de Greco',
    '**White to move.** The bishop covers g8, the h-file is open. **One move ends it.**':
      '**Brancas jogam.** O bispo cobre g8, a coluna h está aberta. **Um lance termina tudo.**',
    'Not mate yet. **Look at what the c4 bishop covers**, and at what stands on the h-file.':
      'Ainda não é mate. **Veja o que o bispo de c4 cobre**, e o que está na coluna h.',
    "**Rxh5#.** g8 is covered, g7 is the king's own pawn, the rook covers h7. **Greco's mate.**":
      '**Rxh5#.** g8 está coberta, g7 é um peão do próprio rei, a torre cobre h7. **Mate de Greco.**',
    'The quiet move': 'O lance silencioso',
    "**Black to move. Mate in 2.** No check, no capture. **Find the quiet move that sets up Greco's mate.**":
      '**Pretas jogam. Mate em 2.** Sem xeque, sem captura. **Encontre o lance silencioso que prepara o mate de Greco.**',
    '**Your own b6 pawn blocks the 6th rank.** Clear it for the rook.':
      '**Seu próprio peão de b6 bloqueia a 6ª fileira.** Libere-a para a torre.',
    "**Ra6#.** b5 cleared the 6th rank. **The b2 pawn boxes the king in, your f5 bishop covers b1.** Greco's mate.":
      '**Ra6#.** b5 liberou a 6ª fileira. **O peão de b2 encurrala o rei, seu bispo de f5 cobre b1.** Mate de Greco.',
    'Mate in three': 'Mate em três',
    '**Black to move. Mate in 3.** It starts with a sacrifice.':
      '**Pretas jogam. Mate em 3.** Começa com um sacrifício.',
    'Not forcing. **A knight check that forces the bishop to take.**':
      'Não é forçante. **Um xeque de cavalo que obriga o bispo a capturar.**',
    '**Qf3#.** The knight sacrifice pulled the bishop away, and the queen check sent it back. **Three forcing moves.**':
      '**Qf3#.** O sacrifício de cavalo tirou o bispo do lugar, e o xeque de dama o mandou de volta. **Três lances forçantes.**',
    'The backward pawn': 'O peão atrasado',
    "**You're Black.** Your d6 pawn is about to become backward for good. **Get rid of the weakness.**":
      '**Você joga com as pretas.** Seu peão de d6 está prestes a ficar atrasado de vez. **Livre-se da fraqueza.**',
    '**The d6 pawn can still move.** What if it just goes forward?':
      '**O peão de d6 ainda pode se mexer.** E se ele simplesmente avançar?',
    "**d5!** It isn't backward anymore. **Fix your own weakness while you still can.**":
      '**d5!** Ele não está mais atrasado. **Conserte sua própria fraqueza enquanto ainda dá.**',
    'Isolated pawn': 'Peão isolado',
    "Look at White's pawn on d4. **What makes it isolated?**":
      'Olhe para o peão branco em d4. **O que o torna isolado?**',
    'No white pawn on the c-file or the e-file':
      'Nenhum peão branco na coluna c nem na coluna e',
    "It's on the 4th rank": 'Ele está na 4ª fileira',
    "It's the only central pawn on the board":
      'É o único peão central no tabuleiro',
    'Right. **Nothing on c or e**, so no pawn can ever defend it.':
      'Certo. **Nada em c ou e**, então nenhum peão pode defendê-lo.',
    "It's isolated because **there's no white pawn on the c-file or the e-file.** The neighboring files decide it, not the rank.":
      'Ele é isolado porque **não há peão branco na coluna c nem na coluna e.** As colunas vizinhas é que decidem, não a fileira.',
    'THIS PAWN': 'ESTE PEÃO',
    'Isolated pawn: attack': 'Peão isolado: ataque',
    '**White to move.** Your pieces are aimed at the king. **Find the winning strike.**':
      '**Brancas jogam.** Suas peças miram o rei. **Encontre o golpe vencedor.**',
    "**What's guarding h7?** Remove it.": '**O que protege h7?** Elimine.',
    '**Qxh7#.** Bxf6 removed the only guard of h7. **The isolated pawn gave you the space for this.**':
      '**Qxh7#.** Bxf6 eliminou o único protetor de h7. **O peão isolado deu a você o espaço para isso.**',
    'The Dragon': 'O Dragão',
    "**You're Black.** 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3. **Play the move that names the Dragon.**":
      '**Você joga com as pretas.** 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3. **Jogue o lance que dá nome ao Dragão.**',
    '**The bishop wants the long diagonal.** Make room for it on g7.':
      '**O bispo quer a grande diagonal.** Abra espaço para ele em g7.',
    "**g6!** The bishop goes to g7 next. **That's the Dragon.**":
      '**g6!** O bispo vai para g7 em seguida. **Isso é o Dragão.**',
    "Queen's Gambit": 'Gambito da Dama',
    "**White to move.** Queen's Gambit Declined, move 4. **Pin the f6 knight to the queen.**":
      '**Brancas jogam.** Gambito da Dama Recusado, lance 4. **Crave o cavalo de f6 na dama.**',
    "**The f6 knight stands in front of Black's queen.** Which bishop move pins it?":
      '**O cavalo de f6 está na frente da dama preta.** Qual lance de bispo o crava?',
    "**Bg5!** The knight can't move without losing the queen. **The main line of the Queen's Gambit.**":
      '**Bg5!** O cavalo não pode se mexer sem perder a dama. **A linha principal do Gambito da Dama.**',
    'The opposition': 'A oposição',
    "**Black to move.** Only one move holds the draw. **Don't let the white king get ahead of its pawn.**":
      '**Pretas jogam.** Só um lance segura o empate. **Não deixe o rei branco passar à frente do peão.**',
    '**That one loses.** Face the white king on the same file, two squares apart.':
      '**Esse perde.** Fique de frente para o rei branco na mesma coluna, a duas casas.',
    '**Ke6. Opposition.** Every other move lets the king through and loses.':
      '**Ke6. Oposição.** Qualquer outro lance deixa o rei passar e perde.',
    Zugzwang: 'Zugzwang',
    "**White to move.** Black's king can't move. **Find the rook move that leaves Black no safe move anywhere.**":
      '**Brancas jogam.** O rei preto não pode se mexer. **Encontre o lance de torre que deixa as pretas sem nenhum lance seguro.**',
    "Not forcing enough. **Take away the bishop's and the pawn's safe moves too.**":
      'Não é forçante o bastante. **Tire também os lances seguros do bispo e do peão.**',
    '**Mate.** After Ra6 every Black move lost. **That is zugzwang.**':
      '**Mate.** Depois de Ra6, todo lance das pretas perdia. **Isso é zugzwang.**',
    Interference: 'Interferência',
    "**White to move.** Black's queen on d8 guards the a8 rook. **Cut the line.**":
      '**Brancas jogam.** A dama preta em d8 protege a torre de a8. **Corte a linha.**',
    '**Drop a piece between the d8 queen and the a8 rook.**':
      '**Coloque uma peça entre a dama de d8 e a torre de a8.**',
    "**Qxb8.** Bb8 cut the queen off from a8. **The rook couldn't be guarded anymore.**":
      '**Qxb8.** Bb8 cortou a dama de a8. **A torre não podia mais ser protegida.**',
    Overloading: 'Sobrecarga',
    '**White to move.** One black pawn guards two pieces. **Find it, then take the first piece.**':
      '**Brancas jogam.** Um peão preto protege duas peças. **Encontre-o e depois capture a primeira peça.**',
    '**Which black pawn is doing two jobs?** Make it choose.':
      '**Qual peão preto está fazendo duas tarefas?** Obrigue-o a escolher.',
    '**Qxd5+.** The c6 pawn could only guard one piece. **Overloaded.**':
      '**Qxd5+.** O peão de c6 só conseguia proteger uma peça. **Sobrecarregado.**',
    'What rooks love': 'O que as torres adoram',
    'Where does a rook do its best work?': 'Onde uma torre trabalha melhor?',
    'On open files and the 7th rank': 'Em colunas abertas e na 7ª fileira',
    'Behind its own pawns, guarding them':
      'Atrás dos próprios peões, protegendo-os',
    'In the corner, next to the king': 'No canto, ao lado do rei',
    "Right. **Open files and the 7th rank.** That's where a rook has room to attack.":
      'Certo. **Colunas abertas e a 7ª fileira.** É ali que uma torre tem espaço para atacar.',
    'Rooks love **open files and the 7th rank.** Behind pawns or in the corner, they do nothing.':
      'Torres adoram **colunas abertas e a 7ª fileira.** Atrás dos peões ou no canto, elas não fazem nada.',
    ROOK: 'TORRE',
    'Finish it': 'Finalize',
    '**White to move.** The net is set. **Finish it.**':
      '**Brancas jogam.** A rede está armada. **Finalize.**',
    '**Your king already covers g7 and h7.** Which bishop can check along the long diagonal?':
      '**Seu rei já cobre g7 e h7.** Qual bispo pode dar xeque pela grande diagonal?',
    '**Bf6#.** King covers g7 and h7, the f6 bishop checks, the e6 bishop covers g8. **The whole technique.**':
      '**Bf6#.** O rei cobre g7 e h7, o bispo de f6 dá xeque, o bispo de e6 cobre g8. **A técnica inteira.**',
    'Minority attack': 'Ataque de minoria',
    '**White to move.** b4 and a4 are in. **Play the move that strikes the minority attack.**':
      '**Brancas jogam.** b4 e a4 já foram jogados. **Jogue o lance que desfere o ataque de minoria.**',
    '**Your b-pawn has one more step.** Aim it at c6.':
      '**Seu peão de b tem mais um passo.** Mire em c6.',
    '**b5!** It hits c6. **Every way Black answers leaves a weak pawn behind.**':
      '**b5!** Ataca c6. **Qualquer resposta das pretas deixa um peão fraco para trás.**',
    'MINORITY (2)': 'MINORIA (2)',
    TARGET: 'ALVO',
    'Test 2 passed': 'Teste 2 aprovado',
    '**Go finish Test 1** to graduate.':
      '**Termine o teste 1** para concluir o curso.',
    'Not quite': 'Ainda não',
    'You need **60%** to pass. **Run it back.**':
      'Você precisa de **60%** para passar. **Tente de novo.**',
    'Level 3 Graduate': 'Nível 3 concluído',
    '**Course 3 complete.** Tactics, mate patterns, endgames, strategy. All of it, on the board.':
      '**Curso 3 concluído.** Táticas, padrões de mate, finais, estratégia. Tudo isso, no tabuleiro.',
  },
};

// [naziv, zenski rod] - za "Esse/Essa", "cravado/cravada".
const PIECE_NAMES_PT: Record<string, [string, boolean]> = {
  p: ['peão', false],
  n: ['cavalo', false],
  b: ['bispo', false],
  r: ['torre', true],
  q: ['dama', true],
  k: ['rei', false],
};

function illegalMoveMessagePt(
  reason: IllegalMoveReason,
  pieceType: string,
  to: string,
  hasLegalTargets: boolean
): string {
  const [name, fem] = PIECE_NAMES_PT[pieceType] ?? ['peça', true];
  const text: Record<IllegalMoveReason, string> = {
    ownPiece: `Sua própria peça já está em ${to}. Não dá para capturar o próprio time.`,
    castling:
      'Não dá para rocar aqui. O rei e a torre não podem ter se movido, as casas entre eles precisam estar vazias e o rei não pode passar por uma casa atacada.',
    inCheck:
      'Seu rei está em xeque. Resolva isso primeiro: mova o rei, bloqueie ou capture a peça que ataca.',
    kingIntoCheck: `${to} está sob ataque. Seu rei não pode entrar em xeque.`,
    pinned: `${fem ? 'Essa' : 'Esse'} ${name} está ${
      fem ? 'cravada' : 'cravado'
    }. Se ${fem ? 'ela' : 'ele'} sair, seu rei fica exposto ao ataque.`,
    blocked: `Tem algo no caminho. ${fem ? 'A' : 'O'} ${name} não pode pular. Só o cavalo faz isso.`,
    pawnCaptureEmpty: `O peão só anda na diagonal para capturar. A casa ${to} está vazia.`,
    pawnBlocked: `O peão não captura para a frente. O caminho até ${to} está bloqueado.`,
    pawnDoubleStep: 'O peão só anda 2 casas no primeiro lance.',
    pawnBackward: 'O peão só anda para a frente. Nada de recuar.',
    pieceShape:
      {
        p: 'O peão anda 1 casa para a frente. 2 no primeiro lance.',
        n: 'O cavalo anda em L. 2 casas numa direção, depois 1 para o lado.',
        b: 'O bispo fica nas diagonais. Nada de linhas retas.',
        r: 'A torre anda em linha reta. Para cima, para baixo, para os lados. Nada de diagonais.',
        q: 'A dama anda em linha reta ou na diagonal. O L é do cavalo.',
        k: 'O rei anda 1 casa por vez. Em qualquer direção.',
      }[pieceType] ?? 'Essa peça não se move assim.',
  };
  const dots = hasLegalTargets ? ' Os pontos mostram as casas possíveis.' : '';
  return `${text[reason]}${dots}`;
}

export const PT: LangPack = {
  ui: UI_PT,
  lessons: LESSONS_PT,
  coachLine:
    'The app is in Portuguese: the buttons are labeled Dica (Hint), Repetir (Repeat) and Próximo (Next). When you reply in Portuguese, use Brazilian Portuguese.',
  illegalMove: illegalMoveMessagePt,
};
