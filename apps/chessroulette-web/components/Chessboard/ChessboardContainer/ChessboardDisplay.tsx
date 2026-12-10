import {
  ChessColor,
  ChessFEN,
  ShortChessMove,
  promotionalPieceSanToFenBoardPromotionalPieceSymbol,
  toLongChessColor,
} from '@xmatter/util-kit';
import { ReactChessBoardProps, ChessboardPreMove } from './types';
import { BoardTheme } from '@app/hooks/useTheme/defaultTheme';
import { memo, useEffect, useMemo, useRef, type CSSProperties } from 'react';
import {
  Chessboard as ReactChessboard,
  type ChessboardOptions,
  type PieceDropHandlerArgs,
  type SquareHandlerArgs,
  type PieceHandlerArgs,
} from 'react-chessboard';
import { PromotionDialogLayer } from './PromotionDialogLayer';

export type CheckmateSquares = { attackerSquare: string; kingSquare: string };

export type ChessboardDisplayProps = Omit<
  ReactChessBoardProps,
  'fen' | 'boardOrientation'
> & {
  fen: ChessFEN;
  sizePx: number;
  boardTheme: BoardTheme;
  lastMove?: ShortChessMove;
  // PromoMove
  promoMove?: ShortChessMove;
  onCancelPromoMove: () => void;
  onSubmitPromoMove: (move: ShortChessMove) => void;
  squareStyles?: any;
  squareRenderer?: ChessboardOptions['squareRenderer'];
  // mat: '#' na figuri koja je matirala + pad kralja
  checkmate?: CheckmateSquares;
  animationDurationInMs?: number;
  onSquareClick?: (square: string, piece?: string) => void;
  //onPieceClick?: (square: string, piece: string | null) => void;
  onPieceDrag?: (square: string | null, piece: string) => void;
  onPieceDragCancel?: () => void;
  onPieceDrop?: (from: string, to: string, piece?: string | null) => void;
  onArrowsChange: any;
  // displayArrows?: any;
  highlightSquares?: Record<string, any>;
  //highlightArrows?: Array<[string, string]>;

  containerClassName?: string;
  overlayComponent?: React.ReactNode;
  boardOrientation?: ChessColor;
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
  );

// tap ostaje tap dok se prst ne pomeri vise od ovoga (react-chessboard podrazumevano 1px)
const DRAG_ACTIVATION_DISTANCE_PX = 4;

// na dodir figura koja se vuce je veca i iznad prsta (kao lichess mobile) - cilj ostaje polje ispod prsta
const TOUCH_DRAGGING_PIECE_STYLE: CSSProperties = {
  transform: 'translateY(-80%) scale(1.6)',
};

const isCoarsePointer = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia?.('(pointer: coarse)').matches;

type BoardHandlers = Required<
  Pick<
    ChessboardOptions,
    'onSquareClick' | 'onPieceDrag' | 'onPieceDragCancel' | 'onPieceDrop'
  >
>;

type BoardCoreProps = {
  fen: ChessFEN;
  boardOrientation: ChessColor;
  sizePx: number;
  squareStyles?: any;
  squareRenderer?: ChessboardOptions['squareRenderer'];
  checkmate?: CheckmateSquares;
  arrows: any;
  animationDurationInMs?: number;
  darkSquare: BoardTheme['darkSquare'];
  lightSquare: BoardTheme['lightSquare'];
  hoveredSquare: BoardTheme['hoveredSquare'];
  arrowColor: string;
  handlers: BoardHandlers;
};

// react-chessboard pravi nov context na svaki render i crta svih 64 polja - zato samo kad se tabla stvarno promeni
const BoardCore = memo(function BoardCore({
  fen,
  boardOrientation,
  sizePx,
  squareStyles,
  squareRenderer,
  checkmate,
  arrows,
  animationDurationInMs,
  darkSquare,
  lightSquare,
  hoveredSquare,
  arrowColor,
  handlers,
}: BoardCoreProps) {
  const draggingPieceStyle = useMemo(
    () => (isCoarsePointer() ? TOUCH_DRAGGING_PIECE_STYLE : undefined),
    []
  );

  // za ostala polja vraca undefined -> react-chessboard crta podrazumevano
  const checkmateSquareRenderer: ChessboardOptions['squareRenderer'] =
    checkmate &&
    ((({ square, children }) => {
      const isAttacker = square === checkmate.attackerSquare;
      const isKing = square === checkmate.kingSquare;
      if (!isAttacker && !isKing) return undefined;
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            ...squareStyles?.[square],
          }}
        >
          {isKing ? (
            <div
              className="animate-kingFall"
              style={{ width: '100%', height: '100%' }}
            >
              {children}
            </div>
          ) : (
            children
          )}
          {isAttacker && (
            <div
              className="absolute flex items-center justify-center rounded-full bg-red-600 text-white font-bold pointer-events-none animate-fadeIn"
              style={{
                top: '4%',
                right: '4%',
                width: '32%',
                height: '32%',
                fontSize: sizePx / 8 / 4.5,
                lineHeight: 1,
                zIndex: 10,
              }}
            >
              #
            </div>
          )}
        </div>
      );
    }) as ChessboardOptions['squareRenderer']);

  return (
    <ReactChessboard
      options={{
        boardOrientation: toLongChessColor(boardOrientation),
        position: fen,
        allowDragging: true,
        dragActivationDistance: DRAG_ACTIVATION_DISTANCE_PX,
        draggingPieceStyle,
        ...handlers,
        squareStyles,
        squareRenderer: checkmateSquareRenderer || squareRenderer,
        darkSquareStyle: {
          backgroundColor: darkSquare,
        },
        lightSquareStyle: {
          backgroundColor: lightSquare,
        },
        dropSquareStyle: {
          outlineOffset: '-5px',
          outline: `5px solid ${hoveredSquare}`,
          boxShadow: hoveredSquare,
        },
        arrows,
        arrowOptions: {
          color: arrowColor,
          secondaryColor: 'rgb(74 222 128)',
          tertiaryColor: 'rgb(74 222 128)',
          // The `colors` map is what the library actually reads now
          // (color/secondaryColor/tertiaryColor above are just the
          // deprecated fallback it also still honors) — its type is
          // required, not optional, so this has to be here or the
          // build fails. Mapped 1:1 to the legacy colors above; alt/meta
          // are new modifier combos we don't use yet, so they just
          // reuse the default color (no behavior change).
          colors: {
            default: arrowColor,
            shift: 'rgb(74 222 128)',
            ctrl: 'rgb(74 222 128)',
            alt: arrowColor,
            meta: arrowColor,
          },
          arrowLengthReducerDenominator: 4,
          sameTargetArrowLengthReducerDenominator: 4,
          arrowWidthDenominator: 5.2,
          activeArrowWidthMultiplier: 1.2,
          opacity: 0.8,
          activeOpacity: 1,
          // Since we pass a custom arrowOptions object it fully replaces
          // react-chessboard's defaultArrowOptions (no merge) — any new
          // field the library adds must be listed here too, or it's
          // `undefined` and breaks the arrow math (NaN path → invisible
          // arrow). arrowStartOffset was added in 5.9.0; 0 matches the
          // library's own default (arrow starts at square center).
          arrowStartOffset: 0,
        },
        animationDurationInMs,
      }}
    />
  );
});

export const ChessboardDisplay = ({
  sizePx,
  rightSideClassName,
  rightSideComponent,
  rightSideSizePx = 0,
  containerClassName,
  overlayComponent,
  fen,
  boardOrientation = 'w',
  promoMove,
  boardTheme,
  lastMove,
  squareStyles,
  squareRenderer,
  checkmate,
  onArrowsChange,
  // displayArrows,

  // onChangePuzzleAnimation,
  onCancelPromoMove,
  onSubmitPromoMove,
  onPieceDrag,
  onPieceDragCancel,
  onPieceDrop,
  onSquareClick,
  animationDurationInMs,
  // onPieceClick,
}: ChessboardDisplayProps) => {
  const boardRef = useRef<HTMLDivElement>(null);

  // stabilni omotaci zovu najnovije handlere iz props-a - inace bi svaki render probio memo table
  const latestHandlersRef = useRef({
    onSquareClick,
    onPieceDrag,
    onPieceDragCancel,
    onPieceDrop,
  });
  latestHandlersRef.current = {
    onSquareClick,
    onPieceDrag,
    onPieceDragCancel,
    onPieceDrop,
  };
  const handlers = useMemo<BoardHandlers>(
    () => ({
      onSquareClick: ({ square, piece }: SquareHandlerArgs) => {
        latestHandlersRef.current.onSquareClick?.(
          square ?? '',
          piece?.pieceType
        );
      },
      onPieceDrag: ({ square, piece }: PieceHandlerArgs) => {
        latestHandlersRef.current.onPieceDrag?.(
          square ?? '',
          piece?.pieceType
        );
      },
      onPieceDragCancel: () => {
        latestHandlersRef.current.onPieceDragCancel?.();
      },
      onPieceDrop: ({ piece, sourceSquare, targetSquare }) =>
        latestHandlersRef.current.onPieceDrop?.(
          sourceSquare ?? '',
          targetSquare ?? '',
          piece.pieceType
        ) || false,
    }),
    []
  );

  // Android na dug pritisak salje contextmenu, a react-chessboard (RightClickCancelSensor) tada prekine drag
  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;

    let lastPointerType = '';
    const onPointerDown = (e: PointerEvent) => {
      lastPointerType = e.pointerType;
    };
    const onContextMenu = (e: MouseEvent) => {
      // stariji WebView salje MouseEvent bez pointerType - tad vazi poslednji pointerdown
      if (((e as PointerEvent).pointerType || lastPointerType) !== 'touch') return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };

    board.addEventListener('pointerdown', onPointerDown, true);
    board.addEventListener('contextmenu', onContextMenu, true);
    return () => {
      board.removeEventListener('pointerdown', onPointerDown, true);
      board.removeEventListener('contextmenu', onContextMenu, true);
    };
  }, []);

  return (
    <div
      className="flex"
      style={{
        height: sizePx + rightSideSizePx,
        width: sizePx + rightSideSizePx,
        marginRight: -rightSideSizePx,
        marginBottom: -rightSideSizePx,
      }}
    >
      <div
        ref={boardRef}
        className={`board-no-touch-scroll relative overflow-hidden rounded-lg w-full h-full ${containerClassName} transition-colors duration-300 ease-in-out`}
        style={{
          width: sizePx,
          height: sizePx,
          touchAction: 'none',
        }}
      >
        <BoardCore
          fen={fen}
          boardOrientation={boardOrientation}
          sizePx={sizePx}
          squareStyles={squareStyles}
          squareRenderer={squareRenderer}
          checkmate={checkmate}
          arrows={onArrowsChange}
          animationDurationInMs={animationDurationInMs}
          darkSquare={boardTheme.darkSquare}
          lightSquare={boardTheme.lightSquare}
          hoveredSquare={boardTheme.hoveredSquare}
          arrowColor={boardTheme.arrowColors[1]}
          handlers={handlers}
        />

        {promoMove && (
          <PromotionDialogLayer
            boardSizePx={sizePx}
            promotionSquare={promoMove.to}
            boardOrientation={boardOrientation}
            renderPromotablePiece={boardTheme.renderPiece}
            onCancel={onCancelPromoMove}
            onPromotePiece={(p) => {
              onSubmitPromoMove({
                ...promoMove,
                promoteTo:
                  promotionalPieceSanToFenBoardPromotionalPieceSymbol(p),
              });
            }}
          />
        )}
        {overlayComponent}
      </div>
      <div
        className={`hidden md:flex w-full relative h-full ${rightSideClassName}`}
        style={{ width: rightSideSizePx }}
      >
        {rightSideComponent}
      </div>
    </div>
  );
};
