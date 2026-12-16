import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ChessFEN,
  PieceSan,
  ShortChessMove,
  ChessColor,
  isPromotableMove,
  uciToChessMove,
} from '@xmatter/util-kit';
import { Square } from 'chess.js';
import { useArrowAndCircleColor } from '../hooks/useArrowAndCircleColor';
import { ArrowsMap, CircleDrawTuple, CirclesMap } from '../types';
import { noop } from 'movex-core-util';
//import { ChessboardSquare } from './ChessboardSquare';
import { BoardTheme } from '@app/hooks/useTheme/defaultTheme';
import { useCustomArrows } from './hooks/useArrows';
import { useCustomStyles } from './hooks/useCustomStyles';
import { ChessboardDisplay, ChessboardDisplayProps } from './ChessboardDisplay';
import { useMoves } from './hooks/useMoves';
import StockFishEngine from '@app/modules/ChessEngine/ChessEngineBots';
import { useMatchViewState } from '../../../modules/Match/hooks/useMatch';

import { boolean } from 'zod';

export type ChessboardContainerProps = Omit<
  ChessboardDisplayProps,
  | 'onArrowsChange'
  | 'boardOrientation'
  | 'onPieceDrop'
  | 'onCancelPromoMove'
  | 'onSubmitPromoMove'
> & {
  fen: ChessFEN;
  sizePx: number;
  boardTheme: BoardTheme;

  // Move
  //onValidatePreMove?: (m: ShortChessMove) => boolean;
  isSquareEmpty?: (m: string) => boolean;
  onValidateMove?: (m: ShortChessMove) => boolean;
  //onValidatePromoMove?: (m: ShortChessMove) => boolean;
  onMove: (m: ShortChessMove) => void;
  // Poziva se kad onValidateMove odbije potez
  onIllegalMove?: (m: ShortChessMove) => void;
  // onChangePuzzleAnimation?: boolean;
  arrowsMap?: ArrowsMap;
  circlesMap?: CirclesMap;
  arrowColor?: string;
  lastMove?: ShortChessMove;
  boardOrientation?: ChessColor;
  containerClassName?: string;
  stopEngineMove?: boolean;
  botId?: string;
  botType?: string;
  userRating?: number;
  onLastMoveWasPromotionChange?: (wasPromotion: boolean) => void;
  onPieceDrop?: (from: Square, to: Square, piece?: string) => void;
  onArrowsChange?: (arrows: ArrowsMap) => void;
  onCircleDraw?: (circleTuple: CircleDrawTuple) => void;
  onClearCircles?: () => void;
  disableAnimations?: boolean;
  // Dozvoljava klik-selekciju i tudje figure (review i ailearn) - drag&drop je to vec dozvoljavao preko onValidateMove
  canMoveOpponentPieces?: boolean;
  // Mala tackica na sredini polja - npr. "ovde ova figura moze da ode" hint
  // (DailyLesson koristi za "kako se krece ova figura" umesto strelica)
  hintSquares?: Square[];
  // Blagi highlight na polju figure na koju se hint odnosi - "ovu figuru pomeri"
  hintFromSquare?: Square;
  // Kratak "gold glow" na polju - npr. DailyLesson-ov skakac koji preskace
  // figuru (Knight lekcija, Primer 2 "Jump over pieces").
  glowSquare?: Square;
  // Javlja polje figure koju je korisnik selektovao klikom/vucenjem (undefined kad nema selekcije)
  onSelectedSquareChange?: (square: Square | undefined) => void;
  /**
   * Default true (nepromenjeno ponasanje svuda). Postavi na false da
   * ONEMOGUCIS premove (potez odigran dok NIJE korisnikov red se tiho
   * "naoruza" i sam opali cim red dodje) - DailyLesson Day 14 "Your First
   * Game" (freePlay protiv Pawny-ja): Pawny-jevo razmisljanje traje 1-3s,
   * dovoljno dugo da korisnik pokusa JOS jedan potez misleci da prvi nije
   * prosao (vizuelno se "vrati") - taj naoruzan premove bi se onda OPALIO
   * cim Pawny odigra, zajedno sa korisnikovim sledecim rucnim potezom -
   * izgleda kao da je korisnikov potez "dupliran".
   */
  allowPremoves?: boolean;

  overlayComponent?: React.ReactNode;
} & (
    | {
        rightSideComponent: React.ReactNode;
        rightSideSizePx: number;
        rightSideClassName?: string;
      }
    | {
        rightSideComponent?: undefined;
        rightSideSizePx?: undefined;
        rightSideClassName?: undefined;
      }
  ) &
  (
    | {
        // When this is true the player can only touch the pieces on her side
        strict: true;
        turn: ChessColor;
      }
    | {
        strict?: false;
        turn?: ChessColor;
      }
  );

export const ChessboardContainer: React.FC<ChessboardContainerProps> = ({
  fen,
  lastMove,
  strict,
  circlesMap,
  onArrowsChange = noop,
  onCircleDraw = noop,
  onClearCircles = noop,
  onPieceDrop,
  onMove,
  onIllegalMove,
  // onValidatePreMove = () => true,
  isSquareEmpty = () => true,
  // onValidatePromoMove= () => true,
  onValidateMove = () => true, // Defaults to always be able to move
  boardOrientation = 'w',
  stopEngineMove,
  botId,
  botType,
  userRating,
  onLastMoveWasPromotionChange,
  rightSideComponent,
  rightSideSizePx = 0,
  rightSideClassName,
  boardTheme,
  sizePx,
  turn,
  // onChangePuzzleAnimation,
  overlayComponent,
  disableAnimations,
  canMoveOpponentPieces,
  hintSquares,
  hintFromSquare,
  glowSquare,
  onSelectedSquareChange,
  allowPremoves = true,
  ...props
}) => {
  const isMyTurn = boardOrientation === turn;
  const { match, ...matchView } = useMatchViewState();
  //kada nema lastMove (nova tabla = novi puzzle), animacija = 0, inače 200.
  const BOARD_ANIMATION_DELAY = disableAnimations ? 0 : lastMove ? 150 : 0;
  const engineMoveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  // Tracks the current fen so a delayed bot move (up to several seconds,
  // see engineMove below) can tell if the position it was computed for is
  // still current by the time it actually fires — dispatching a move for a
  // position that's since moved on gets rejected server-side, which is
  // what shows up as the move "playing then snapping back".
  const latestFenRef = useRef(fen);
  useEffect(() => {
    latestFenRef.current = fen;
  }, [fen]);

  const botColor =
    match?.gameInPlay?.players.w == botId
      ? 'w'
      : match?.gameInPlay?.players.b == botId && 'b';
  const arrowAndCircleColor = useArrowAndCircleColor();
  const arrows = useCustomArrows(onArrowsChange, props.arrowsMap);
  // useEffect(() => {
  //   setBots(
  //     match?.challengee?.id?.length === 16 ||
  //       match?.challenger?.id?.length === 16
  //   );
  // }, [match?.challengee?.id]);

  // Circles
  const drawCircle = useCallback(
    (sq: Square) => {
      onCircleDraw([sq, arrowAndCircleColor]);
    },
    [onCircleDraw, arrowAndCircleColor]
  );

  const resetArrowsAndCircles = useCallback(() => {
    if (Object.keys(circlesMap || {}).length > 0) {
      onClearCircles();
    }
    if (Object.keys(props.arrowsMap || {}).length > 0) {
      onArrowsChange({});
    }
  }, [circlesMap, props.arrowsMap, onClearCircles, onArrowsChange]);

  // Moves
  const { preMove, promoMove, pendingMove, ...moveActions } = useMoves({
    playingColor: boardOrientation,
    isMyTurn,
    premoveAnimationDelay: disableAnimations ? 0 : BOARD_ANIMATION_DELAY + 30,
    onValidateMove,
    onMove,
    onPreMove: allowPremoves ? onMove : undefined,
    onIllegalMove,
    isSquareEmpty,
    botType,
    canMoveOpponentPieces,
    // Event to reset the circles and arrows when any square is clicked or dragged
    // onSquareClickOrDrag: resetArrowsAndCircles,
  });

  const selectedSquare = pendingMove?.to
    ? undefined
    : pendingMove?.from ?? (preMove && !preMove.to ? preMove.from : undefined);
  const onSelectedSquareChangeRef = useRef(onSelectedSquareChange);
  onSelectedSquareChangeRef.current = onSelectedSquareChange;
  useEffect(() => {
    onSelectedSquareChangeRef.current?.(selectedSquare);
  }, [selectedSquare]);
  useEffect(() => () => onSelectedSquareChangeRef.current?.(undefined), []);

  const [premoveJustExecuted, setPremoveJustExecuted] = useState(false);
  const hadCompletePremoveRef = useRef(false);
  useEffect(() => {
    if (hadCompletePremoveRef.current && !preMove?.to) {
      setPremoveJustExecuted(true);
    }
    hadCompletePremoveRef.current = !!preMove?.to;
  }, [preMove]);
  useEffect(() => {
    setPremoveJustExecuted(false);
  }, [fen]);

  const customStyles = useCustomStyles({
    boardTheme,
    fen,
    lastMove,
    pendingMove,
    preMove,
    circlesMap,
    isMyTurn,
    hintSquares,
    hintFromSquare,
    glowSquare,
    ...props,
  });
  useEffect(() => {
    if (stopEngineMove) {
      if (engineMoveTimeoutRef.current) {
        clearTimeout(engineMoveTimeoutRef.current);
        engineMoveTimeoutRef.current = null;
      }
    }
  }, [stopEngineMove]);

  const engineMove = useCallback(
    (m: any) => {
      // A previous call's delayed dispatch (below) may still be pending —
      // cancel it so we never end up with two scheduled bot moves for the
      // same turn racing each other.
      if (engineMoveTimeoutRef.current) {
        clearTimeout(engineMoveTimeoutRef.current);
        engineMoveTimeoutRef.current = null;
      }

      // bot je na potezu, pa je njegova boja strana na potezu u fen-u
      const move = uciToChessMove(m, fen.split(' ')[1] as ChessColor);
      const { from, to } = move;
      // The position this move was computed for — if it no longer matches
      // latestFenRef.current by the time the delayed dispatch below fires,
      // the position has moved on and this move would just get rejected.
      const fenAtCompute = fen;
      const dispatchIfStillCurrent = (payload: ShortChessMove) => {
        if (latestFenRef.current !== fenAtCompute) return;
        onMove(payload);
      };

      // svaka promocija (q/r/b/n) - bez figure chess.js odbija potez i bot se zaledi
      if (move.promoteTo) {
        engineMoveTimeoutRef.current = setTimeout(() => {
          dispatchIfStillCurrent(move);
        }, 2000);
      } else {
        if (match && (botType == 'botelja' || botType == 'matchFake')) {
          const getRandom = (min: number, max: number) =>
            Math.floor(Math.random() * (max - min + 1)) + min;

          if (match && (botType === 'botelja' || botType === 'matchFake')) {
            const pgn = match.gameInPlay?.pgn || '';
            const moveCount = pgn ? pgn.split(' ').length : 0;
            const timeClass = match.gameInPlay?.timeClass || '';

            let min = 600;
            let max = 1300;
            // Early game
            if (moveCount < 20) {
              min = 600;
              max = 1300;
            }
            // 1+0 i 1+1 - samo 60s ukupno, pa bot pada na vreme sa sporijim bullet delayom
            else if (timeClass === 'bullet' || timeClass === 'bulletplus1') {
              min = 600;
              max = 1300;
            }
            // Bullet (2+0, 2+1)
            else if (timeClass.includes('bullet')) {
              min = 600;
              max = 3000;
            }
            // Blitz
            else if (timeClass.includes('blitz')) {
              min = 600;
              max = 4500;
            }
            // Default
            else {
              min = 700;
              max = 6000;
            }

            // Late game override
            if (moveCount > 100 && !timeClass.includes('bullet')) {
              min = 1500;
              max = 5000;
            }

            const delay = getRandom(min, max);

            engineMoveTimeoutRef.current = setTimeout(() => {
              dispatchIfStillCurrent({ from, to });
            }, delay);
          }
        } else {
          onMove({ from, to });
        }
      }
    },
    [onMove, fen]
  );

  if (sizePx === 0) {
    return null;
  }
  // console.log(isMyTurn, preMove);
  return (
    <div>
      {botId && (
        <StockFishEngine
          bot={botId}
          userRating={userRating}
          botType={botType}
          fen={fen}
          isMyTurn={isMyTurn}
          botColor={botColor}
          engineMove={engineMove}
        />
      )}

      <ChessboardDisplay
        fen={fen}
        sizePx={sizePx}
        boardTheme={boardTheme}
        boardOrientation={boardOrientation}
        // Moves
        onPieceDrag={(square, piece) => {
          if (!piece || !square) return;
          moveActions.onPieceDrag(square as Square, piece as PieceSan);
        }}
        onPieceDragCancel={moveActions.onPieceDragCancel}
        onPieceDrop={(sourceSquare, targetSquare, piece?) => {
          if (!piece || !sourceSquare || !targetSquare) return false;
          return moveActions.onPieceDrop(
            sourceSquare as Square,
            targetSquare as Square,
            piece as PieceSan
          );
        }}
        onSquareClick={(square, piece) => {
          moveActions.onSquareClick(
            square as Square,
            piece ? (piece as PieceSan) : undefined
          );
        }}
        // Promo Move
        lastMove={lastMove}
        promoMove={promoMove}
        onCancelPromoMove={moveActions.onClearPromoMove}
        onSubmitPromoMove={moveActions.onPromoSubmit}
        // Overlay & Right Components
        rightSideClassName={rightSideClassName}
        rightSideComponent={rightSideComponent}
        rightSideSizePx={rightSideSizePx}
        overlayComponent={overlayComponent}
        // Board Props
        squareStyles={customStyles.squareStyles}
        highlightSquares={customStyles.squareStyles}
        // highlightArrows={arrows.arrowsToRender}
        // squareRenderer={ChessboardSquare}
        // onMouseOverSquare={setHoveredSquare}
        // Arrows

        // displayArrows={arrows.arrowsToRender}
        // onArrowsChange={onArrowsChange}
        onArrowsChange={arrows.arrowsToRender}
        arrowColor={arrowAndCircleColor} //sklonjeno u deo arrowOptions
        // circles
        // onSquareRightClick={drawCircle}
        {...props}
        animationDurationInMs={premoveJustExecuted ? 0 : BOARD_ANIMATION_DELAY}
      />
    </div>
  );
};
