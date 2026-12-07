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
    'Always answer in Brazilian Portuguese, even if the question is in English. The buttons are labeled Dica (Hint), Repetir (Repeat) and Próximo (Next).',
  illegalMove: illegalMoveMessagePt,
};
