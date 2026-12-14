import { useEffect, useState, useRef } from 'react';
import type {
  ChessBoardPendingMove,
  ChessboardPreMove,
  ChessboardShortMoveWithPiece,
} from '../types';
import {
  PieceSan,
  ShortChessColor,
  ShortChessMove,
  isPromotableMove,
  pieceSanToPiece,
} from '@xmatter/util-kit';
import { Square } from 'chess.js';
import { Err, Ok, Result } from 'ts-results';

type MoveActions = {
  onSquareClick: (square: Square, pieceSan?: PieceSan) => void;
  onPieceDrag: (square: Square, pieceSan: PieceSan) => void;
  onPieceDragCancel: () => void;
  onPieceDrop: (from: Square, to: Square, pieceSan: PieceSan) => boolean;
  onClearPromoMove: () => void;
  onPromoSubmit: (move: ShortChessMove) => void; // Add this line
  promoMove: ShortChessMove | undefined;
  preMove: ChessboardPreMove | undefined;
  pendingMove: ChessBoardPendingMove | undefined;
};

type PlayerMoves = {
  pendingMove: ChessBoardPendingMove | undefined;
  preMove: ChessboardPreMove | undefined;
};

type PlayerMovesState = {
  white: PlayerMoves;
  black: PlayerMoves;
};

type Props = {
  isMyTurn: boolean;
  // This is the color than can move the pieces
  playingColor: ShortChessColor;

  // This is needed in order for the board animation to not get choppy
  premoveAnimationDelay?: number;
  isSquareEmpty: (m: string) => boolean;
  onMove: (m: ShortChessMove) => void;
  onPreMove?: (m: ShortChessMove) => void;
  onValidateMove: (m: ShortChessMove) => boolean;
  // poziva se kad tabla odbije potez (npr. Puzzle prikaze "Illegal move" + tackice)
  onIllegalMove?: (m: ShortChessMove) => void;
  botType?: string;
  // dozvoljava klik-selekciju i tudje figure (review i ailearn), isto kao sto drag&drop vec radi preko onValidateMove
  canMoveOpponentPieces?: boolean;
  // onValidatePromoMove: (m: ShortChessMove) => boolean;
  // onValidatePreMove: (m: ShortChessMove) => boolean;
  // onSquareClickOrDrag?: () => void;
};

export const useMoves = ({
  isMyTurn,
  playingColor,
  premoveAnimationDelay = 80,
  onMove,
  onPreMove,
  onValidateMove,
  onIllegalMove,
  isSquareEmpty,
  botType,
  canMoveOpponentPieces,
}: // onValidatePromoMove,
// onValidatePreMove,
// onSquareClickOrDrag,
Props): MoveActions => {
  const [playerMoves, setPlayerMoves] = useState<PlayerMovesState>({
    white: { pendingMove: undefined, preMove: undefined },
    black: { pendingMove: undefined, preMove: undefined },
  });

  const [promoMove, setPromoMove] = useState<ShortChessMove>();
  const [isPromoFromPreMove, setIsPromoFromPreMove] = useState(false); // Dodaj ovu liniju

  const [lastMoveWasPromotion, setLastMoveWasPromotion] = useState(false); // Dodajte ovo

  const allowsPremoves = !!onPreMove;

  const isMyTurnRef = useRef(isMyTurn);
  isMyTurnRef.current = isMyTurn;

  const currentPlayer = playingColor === 'w' ? 'white' : 'black';
  const getCurrentMoves = () => playerMoves[currentPlayer];

  const setPreMove = (move: ChessboardPreMove | undefined) => {
    setPlayerMoves((prev) => ({
      ...prev,
      [currentPlayer]: {
        ...prev[currentPlayer],
        preMove: move,
      },
    }));
  };
  // const dragHappenedRef = useRef(false); ///return click square action direct after drop
  const premoveWasDropRef = useRef(false);
  const dropJustHappenedRef = useRef(false);
  const setPendingMove = (move: ChessBoardPendingMove | undefined) => {
    setPlayerMoves((prev) => ({
      ...prev,
      [currentPlayer]: {
        ...prev[currentPlayer],
        pendingMove: move,
      },
    }));
  };
  const onClickOrDrag = ({
    square,
    pieceSan,
  }: {
    square: Square;
    pieceSan?: PieceSan;
  }) => {
    // blokira ghost click koji dolazi posle mobilnog drag-dropa
    if (dropJustHappenedRef.current) {
      dropJustHappenedRef.current = false;
      return;
    }
    // console.log('clickdrag')
    const piece = pieceSan ? pieceSanToPiece(pieceSan) : undefined;
    // u review/ailearn-u sme da se klikne i selektuje i tudja figura (isto kao drag&drop)
    const isMyPiece = canMoveOpponentPieces || piece?.color === playingColor;
    const currentMoves = getCurrentMoves();
    // Handle regular moves during my turn
    if (isMyTurn && !currentMoves.preMove) {
      // If no pending move exists

      if (!currentMoves.pendingMove?.from) {
        // prazno polje ne moze da pokrene potez, cak ni kad canMoveOpponentPieces dozvoljava tudju figuru
        if (!piece || !isMyPiece) {
          return;
        }

        setPendingMove({ from: square, piece });
        return;
      }
      // If we have a pending move without destination
      if (!currentMoves.pendingMove.to) {
        // Deselect if same square
        if (square === currentMoves.pendingMove.from) {
          setPendingMove(undefined);
          return;
        }
        // Change selection if clicking another of my pieces
        if (piece?.color === currentMoves.pendingMove.piece.color) {
          setPendingMove({
            piece,
            from: square,
          });
          return;
        }
        // Check for promotion

        if (
          isValidPromoMove({
            ...currentMoves.pendingMove,
            to: square,
          })
        ) {
          setPromoMove({ ...currentMoves.pendingMove, to: square });
          setIsPromoFromPreMove(false);
          return;
        }
        // Regular move
        const moveAttempt = { from: currentMoves.pendingMove.from, to: square };
        onMoveIfValid(moveAttempt).map(() => {
          setPendingMove(undefined);
        });
      }
    }
    ///MOJ POTEZ I IMAM PREMOVE

    if (isMyTurn && currentMoves.preMove) {
      // Case 3 & 4: Complete premove that was started earlier
      if (!currentMoves.preMove.to) {
        if (square === currentMoves.preMove.from) {
          // Cancel premove if clicking same square

          setPreMove(undefined);
          return;
        }
        if (piece && isMyPiece) {
          setPreMove({ from: square, piece });
          return;
        }

        // Complete the premove as a regular move
        const moveAttempt = {
          from: currentMoves.preMove.from,
          to: square,
          piece: currentMoves.preMove.piece,
        };

        // Check for promotion
        if (isValidPromoMove(moveAttempt)) {
          setPreMove({ ...currentMoves.preMove, to: square });

          return;
        }

        // Try regular move
        onMoveIfValid(moveAttempt).map(() => {
          setPreMove(undefined);
        });
        return;
      }
    }

    ///PREMOVE
    // First handle premoves during opponent's turn

    if (allowsPremoves && !isMyTurn) {
      // Case 1: Click on my piece to start premove
      // Case 4: Drag my piece to start premove
      if (!currentMoves.preMove && piece && isMyPiece) {
        setPreMove({ from: square, piece });
        return;
      }

      if (currentMoves.preMove) {
        // vec postoji ceo premove: moja figura zapocinje novi (kao lichess), bilo sta drugo ga ponistava
        if (currentMoves.preMove.to) {
          setPreMove(piece && isMyPiece ? { from: square, piece } : undefined);
          return;
        }

        // Cancel premove if clicking same square
        if (currentMoves.preMove.from === square) {
          setPreMove(undefined);
          return;
        }
        // Change premove piece if clicking different piece

        // Case 2: Complete premove by clicking destination

        if (!piece || piece.color !== playingColor) {
          const completedPreMove = {
            ...currentMoves.preMove,
            to: square,
          };

          // Proveri da li je promocija
          const moveAttempt = {
            from: completedPreMove.from,
            to: square,
            piece: completedPreMove.piece,
          };

          // if (isValidPromoMove(moveAttempt)) {

          //   setPreMove(completedPreMove);
          //   return;
          // }

          // if (
          //   onValidatePreMove({
          //     from: completedPreMove.from,
          //     to: completedPreMove.to,
          //   }) === false &&
          //   !isPromotableMove(moveAttempt, moveAttempt.piece)
          // ) {
          //   setPreMove(undefined);
          //   return;
          // }

          setPreMove(completedPreMove);
          return;
        }

        //premove to my piece
        // console.log(piece,isMyPiece)
        if (piece && isMyPiece) {
          const completedPreMove = {
            ...currentMoves.preMove,
            to: square,
          };
          setPreMove(completedPreMove);

          //  setPreMove({ from: square, piece });
          return;
        }
      }
    }
  };

  useEffect(() => {
    const currentMoves = getCurrentMoves();

    if (promoMove) {
      return;
    }

    // If we have a complete premove and it's our turn, execute it

    if (isMyTurn && currentMoves.preMove?.to) {
      const moveToExecute = {
        from: currentMoves.preMove.from,
        to: currentMoves.preMove.to,
        piece: currentMoves.preMove.piece,
      };
      const isPromotion = isPromotableMove(moveToExecute, moveToExecute.piece);

      if (isPromotion) {
        // Postavi promoMove i čekaj korisnikov izbor figure
        const promoMoveToSet = {
          from: currentMoves.preMove.from,
          to: currentMoves.preMove.to,
        };

        setPromoMove(promoMoveToSet);
        setIsPromoFromPreMove(true);
        setPreMove(undefined);
        return;
      }
      const delay = premoveWasDropRef.current ? 0 : premoveAnimationDelay;
      premoveWasDropRef.current = false;
      const timeoutId = setTimeout(() => {
        setPreMove(undefined);
        onMove(moveToExecute);
      }, delay);
      // KLJUCNO: ciscenje pending timeout-a. `setPreMove(undefined)` gore je
      // ASINHRONO (unutar setTimeout) - ako ovaj effect ponovo odradi PRE
      // nego sto taj timeout opali (npr. playerMoves se promeni iz drugog
      // razloga dok je isti preMove.to JOS UVEK postavljen), bez ovog return-a
      // bi se zakazao DRUGI identican setTimeout za ISTI potez. Prvi bi
      // uspesno odigrao (figura napusti `from`), drugi bi malo kasnije
      // pokusao da odigra ISTI potez opet - "Move Error: the from square was
      // empty" (figura vec odigrala, polje prazno). Bez cleanup-a, efekat je
      // bio podlozan ovome svuda gde se premove koristi, ne samo DailyLesson.
      return () => clearTimeout(timeoutId);
    }
  }, [isMyTurn, promoMove, playerMoves]);

  const onMoveIfValid = (m: ShortChessMove): Result<void, void> => {
    if (onValidateMove(m)) {
      onMove(m);
      return Ok.EMPTY;
    }
    if (m.from !== m.to) {
      onIllegalMove?.(m);
    }
    return Err.EMPTY;
  };

  const isValidPromoMove = (m: ChessboardShortMoveWithPiece) =>
    isPromotableMove(m, m.piece) &&
    onValidateMove({
      ...m,
      promoteTo: 'q',
    });

  const onPieceDrop = (from: Square, to: Square, pieceSan: PieceSan) => {
    // spusteno na isto polje = tap sa malo pomerenim prstom - selekcija iz onPieceDrag ostaje
    if (from === to) return false;

    const currentMoves = getCurrentMoves();
    const piece = pieceSanToPiece(pieceSan);

    // Case 1: Complete premove by dragging to destination
    if (!isMyTurn && allowsPremoves) {
      if (piece.color === playingColor) {
        if (currentMoves.preMove) {
          if (from !== currentMoves.preMove.from) {
            setPreMove({ from, piece });
            return false;
          }
          if (isMyTurnRef.current === true) {
            premoveWasDropRef.current = true;
            setPreMove({ ...currentMoves.preMove, to });
            return premoveWasDropRef.current;
          }
          setPreMove({ ...currentMoves.preMove, to });
          dropJustHappenedRef.current = true; // blokira ghost click na mobilnom
          setTimeout(() => {
            dropJustHappenedRef.current = false;
          }, 300);
        } else {
          setPreMove(undefined);

          // Start new premove

          //  logMove('Start premove by drag', { from, piece });
        }

        return false;
      }
    }

    // Case 3 & 4: Complete premove that was started earlier

    if (isMyTurn && currentMoves.preMove && !currentMoves.preMove.to) {
      console.log('moj red');
      if (from !== currentMoves.preMove.from) {
        setPreMove(undefined);

        if (isValidPromoMove({ from, to, piece })) {
          setPreMove({ from, piece, to });
          return true;
        }

        return onMoveIfValid({ from, to }).ok;
      }
      const moveAttempt = {
        from: currentMoves.preMove.from,
        to,
        piece: currentMoves.preMove.piece,
      };

      if (isValidPromoMove(moveAttempt)) {
        setPreMove({ ...currentMoves.preMove, to });
        return true;
      }

      const result = onMoveIfValid(moveAttempt);
      if (result.ok) {
        setPreMove(undefined);
      }

      return result.ok;
    }
    // Handle regular moves during player's turn
    // If there's a pending move and we're dragging a different piece,
    // cancel the pending move and try the new move instead
    if (
      isMyTurn &&
      currentMoves.pendingMove &&
      from !== currentMoves.pendingMove.from
    ) {
      setPendingMove(undefined);
    }

    if (isValidPromoMove({ from, to, piece })) {
      setPromoMove({ from, to });
      setIsPromoFromPreMove(false);
      setPendingMove(undefined); // PREMEŠTI OVDE
      return true;
    }

    setPendingMove(undefined); // PREMEŠTI OVDE

    return onMoveIfValid({ from, to }).ok;
  };

  // Fix the return object (remove ...moveActions since it doesn't exist)
  return {
    onSquareClick: (square: Square, pieceSan?: PieceSan) => {
      // if (dragHappenedRef.current) {
      //   return;
      // }
      onClickOrDrag({ square, pieceSan });
    },

    onPieceDrag: (square: Square, pieceSan: PieceSan) => {
      // premove prevlacenjem uvek krece ispocetka od ove figure - klik logika bi stari ponistila ili pogresno dopunila
      if (!isMyTurn && allowsPremoves) {
        const piece = pieceSanToPiece(pieceSan);
        if (canMoveOpponentPieces || piece.color === playingColor) {
          setPreMove({ from: square, piece });
        }
        return;
      }
      onClickOrDrag({ square, pieceSan });
    },
    // react-chessboard 5.12 can now cancel a drag mid-gesture (e.g.
    // right-click while dragging). onPieceDrag already selected the piece
    // (set pendingMove) as if it were a click — without this, a cancelled
    // drag leaves that piece looking "stuck" selected until a second click.
    onPieceDragCancel: () => {
      setPendingMove(undefined);
    },
    onPieceDrop,
    onPromoSubmit: (move: ShortChessMove) => {
      // Kada korisnik izabere figuru, prosleđujemo move sa promoteTo
      if (isPromoFromPreMove && onPreMove) {
        onPreMove(move);
      } else {
        onMove(move);
      }
      setPromoMove(undefined);
      setIsPromoFromPreMove(false);
    },
    onClearPromoMove: () => {
      setPromoMove(undefined), setIsPromoFromPreMove(false);
    },
    promoMove,
    preMove: getCurrentMoves().preMove,
    pendingMove: getCurrentMoves().pendingMove,
  };
};
