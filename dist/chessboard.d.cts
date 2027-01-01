// Types of @alepot55/chessboardjs

export type Color = 'w' | 'b';
export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
type File = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h';
type Rank = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
export type SquareId = `${File}${Rank}`;

/** Colour and type, "wq" */
export type PieceName = `${Color}${PieceType}`;
/** Either order: "wq" or "qw" */
export type PieceInput = PieceName | `${PieceType}${Color}` | { type: PieceType; color: Color };
export type PositionObject = Partial<Record<SquareId, PieceName | `${PieceType}${Color}`>>;
/** "start", "empty", a FEN or its first part, or a piece for each square */
export type Position = string | PositionObject;

export type MoveStyle = 'slide' | 'arc' | 'hop' | 'teleport' | 'fade';
export type CaptureStyle = 'fade' | 'shrink' | 'explode' | 'instant';
export type AppearanceStyle = 'fade' | 'pulse' | 'pop' | 'drop' | 'instant';
export type LandingEffect = 'none' | 'bounce' | 'pulse' | 'settle';
export type FlipMode = 'visual' | 'animate' | 'none';
export type Easing = 'ease' | 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
export type AnimationStyle = 'simultaneous' | 'sequential';
/** Milliseconds, or a name: 100, 200, 400, 600, 1000 */
export type Time = number | 'veryFast' | 'fast' | 'normal' | 'slow' | 'verySlow';

/** A move that has been played, as chess.js tells it */
export interface PlayedMove {
    color: Color;
    from: SquareId;
    to: SquareId;
    piece: PieceType;
    captured?: PieceType;
    promotion?: PieceType;
    /** "Nf3". Missing with `mode: "creative"` */
    san: string;
    lan: string;
    flags: string;
    before: string;
    after: string;
}

export interface Shape {
    from: SquareId;
    /** Left out for a circle */
    to?: SquareId;
    /** `green`, `red`, `blue`, `yellow` or any CSS colour */
    color?: string;
}

/** The words the board says to a screen reader. Those left out stay in English */
export interface Labels {
    board: string;
    colors: Partial<Record<Color, string>>;
    pieces: Partial<Record<PieceType, string>>;
    empty: string;
    selected: string;
    target: string;
    promote: string;
    promotion: string;
    cancel: string;
    illegal: string;
    noTargets: string;
    undone: string;
    check: string;
    checkmate: string;
    draw: string;
    square(this: Labels, about: { square: SquareId; piece: PieceName | null; selected: boolean; target: boolean }): string;
    targets(this: Labels, squares: SquareId[]): string;
    move(this: Labels, about: { move: PlayedMove; check: boolean; checkmate: boolean; draw: boolean }): string;
}

export interface ChessboardOptions {
    /** The id of an element, or the element */
    id: string | HTMLElement;
    position?: Position;
    orientation?: Color | 'white' | 'black';
    /** Pixels, or "auto" to follow the room the page gives */
    size?: number | 'auto';
    /** A folder of 12 files, or what gives the address of "qw" */
    piecesPath?: string | Record<string, string> | ((piece: string) => string);
    /** The part of its square a piece fills */
    ratio?: number;
    coordinates?: boolean;

    movableColors?: Color | 'white' | 'black' | 'both' | 'none';
    mode?: 'normal' | 'creative' | 'analysis';
    dropOffBoard?: 'snapback' | 'trash';
    draggable?: boolean;
    clickable?: boolean;
    hints?: boolean;
    /** Marks the last move */
    moveHighlight?: boolean;
    /** Marks the king in check */
    checkHighlight?: boolean;
    /** Lets the side of `movableColors` move before its turn */
    premove?: boolean;
    /** Arrows and circles with the right button */
    drawable?: boolean;
    /** "auto": when a hand can move the pieces and the element has no role of its own */
    keyboard?: boolean | 'auto';
    labels?: Partial<Labels>;
    /** Another game: a class of `@alepot55/chessboardjs/variants`. Chess, if it is left out */
    rules?: RulesClass | null;

    moveStyle?: MoveStyle;
    moveTime?: Time;
    moveEasing?: Easing;
    moveArcHeight?: number;
    landingEffect?: LandingEffect;
    landingDuration?: number;
    captureStyle?: CaptureStyle;
    captureTime?: Time;
    appearanceStyle?: AppearanceStyle;
    appearanceTime?: Time;
    snapbackTime?: Time;
    flipMode?: FlipMode;
    animationStyle?: AnimationStyle;
    simultaneousAnimationDelay?: number;

    whiteSquare?: string;
    blackSquare?: string;
    selectedSquareWhite?: string;
    selectedSquareBlack?: string;
    movedSquareWhite?: string;
    movedSquareBlack?: string;
    checkedSquare?: string;
    premoveSquare?: string;
    hintColor?: string;
    highlight?: string;
    choiceSquare?: string;
    coverSquare?: string;

    /** A legal move of a hand is about to be played. `false` refuses it */
    onMove?: (move: Move) => unknown;
    /** It has been played */
    onMoveEnd?: (move: PlayedMove) => void;
    /** The position is another, whatever changed it */
    onChange?: (fen: string) => void;
    /** `false` keeps the piece where it is */
    onDragStart?: (from: Square, piece: Piece) => unknown;
    onDragMove?: (from: Square, to: Square | null, piece: Piece) => void;
    /** "trash" takes away a piece let go outside the board */
    onDrop?: (from: Square, to: Square | null, piece: Piece) => unknown;
    onSnapbackEnd?: (square: Square, piece: Piece) => void;
    onPremove?: (move: { from: SquareId; to: SquareId }) => void;
    onShapes?: (shapes: Shape[]) => void;

    /** @deprecated The old name of `id` */
    id_div?: string;
    /** Accepted, and without effect */
    onlyLegalMoves?: boolean;
    /** Accepted, and without effect */
    overHighlight?: boolean;
    /** Accepted, and without effect */
    dragStyle?: string;
    /** Accepted, and without effect */
    dragScale?: number;
    /** Accepted, and without effect */
    dragOpacity?: number;
    snapbackEasing?: Easing;
    /** `false` sends the piece back at once */
    snapbackAnimation?: Easing | boolean;
    /** Accepted, and without effect */
    dropCenterTime?: Time;
    /** Accepted, and without effect */
    dropCenterAnimation?: Easing | boolean;
    /** Accepted, and without effect */
    fadeTime?: Time;
    /** Accepted, and without effect */
    fadeAnimation?: Easing | boolean;
    /** Accepted, and without effect */
    moveAnimation?: Easing | boolean;
}

export interface Animate {
    animate?: boolean;
}

export interface MovementConfig {
    style?: MoveStyle;
    captureStyle?: CaptureStyle;
    appearanceStyle?: AppearanceStyle;
    landingEffect?: LandingEffect;
    duration?: Time | 'instant';
    easing?: Easing;
    arcHeight?: number;
}

/** One of the 64 squares */
export class Square {
    readonly id: SquareId;
    readonly row: number;
    readonly col: number;
    readonly element: HTMLElement;
    readonly piece: Piece | null;
    isWhite(): boolean;
    hasPiece(): boolean;
}

/** A piece on the page */
export class Piece {
    readonly type: PieceType;
    readonly color: Color;
    /** Type and colour, "qw" */
    readonly id: string;
    readonly src: string;
    readonly element: HTMLImageElement | null;
}

/** A move about to be played by hand */
export class Move {
    readonly from: Square;
    readonly to: Square;
    readonly piece: Piece | null;
    readonly promotion: PieceType | null;
}

export class ChessboardClass {
    constructor(options: ChessboardOptions);
    constructor(target: string | HTMLElement, options?: Omit<ChessboardOptions, 'id'>);

    // Position
    fen(): string;
    getPosition(): string;
    position(): PositionObject;
    position(position: Position, animate?: boolean): void;
    setPosition(position: Position, options?: Animate): boolean;
    load(position: Position, options?: object, animate?: boolean): boolean;
    reset(options?: Animate): boolean;
    start(animate?: boolean): boolean;
    clear(options?: Animate): boolean;
    clearBoard(animate?: boolean): boolean;

    // Moves
    /** "e2e4", "e7e8q". An illegal move throws */
    movePiece(move: string, options?: Animate): PlayedMove | false;
    move(move: string, animate?: boolean): PlayedMove | false;
    isLegal(move: string | { from: SquareId; to: SquareId; promotion?: PieceType }): boolean;
    getLegalMoves(square: SquareId): PlayedMove[];
    legalMoves(square: SquareId): PlayedMove[];
    moves(options: { verbose: true; square?: SquareId; piece?: PieceType }): PlayedMove[];
    moves(options?: { verbose?: false; square?: SquareId; piece?: PieceType }): string[];
    undoMove(options?: Animate): PlayedMove | null;
    undo(animate?: boolean): PlayedMove | null;
    redoMove(options?: Animate): PlayedMove | false;
    redo(animate?: boolean): PlayedMove | false;
    getHistory(): string[];
    history(): string[];
    lastMove(): { from: SquareId; to: SquareId } | null;
    getPremove(): { from: SquareId; to: SquareId } | null;
    cancelPremove(): boolean;

    // Pieces
    getPiece(square: SquareId): PieceName | null;
    get(square: SquareId): PieceName | null;
    piece(square: SquareId): PieceName | null;
    putPiece(piece: PieceInput, square: SquareId, options?: Animate): boolean;
    insert(square: SquareId, piece: PieceInput): boolean;
    put(piece: PieceInput, square: SquareId, animate?: boolean): boolean;
    removePiece(square: SquareId, options?: Animate): boolean;
    remove(square: SquareId, animate?: boolean): boolean;

    // Game
    turn(): Color;
    isGameOver(): boolean;
    isCheckmate(): boolean;
    isDraw(): boolean;
    isStalemate(): boolean;
    isThreefoldRepetition(): boolean;
    isInsufficientMaterial(): boolean;
    isDrawByFiftyMoves(): boolean;
    inCheck(): boolean;
    inCheckmate(): boolean;
    inStalemate(): boolean;
    inDraw(): boolean;
    inThreefoldRepetition(): boolean;
    moveNumber(): number;
    pgn(): string;
    /** One that cannot be read throws */
    loadPgn(pgn: string, options?: boolean | (Animate & { strict?: boolean; newlineChar?: string })): boolean;
    /** The chess.js object under the board */
    game(): Chess;
    ascii(): string;
    board(): ({ square: SquareId; type: PieceType; color: Color } | null)[][];
    squareColor(square: SquareId): 'light' | 'dark';
    getCastlingRights(color: Color): { k: boolean; q: boolean };
    setCastlingRights(color: Color, rights: { k?: boolean; q?: boolean }): boolean;
    getComment(): string;
    setComment(comment: string): void;
    removeComment(): string;
    getComments(): { fen: string; comment: string }[];
    removeComments(): { fen: string; comment: string }[];
    setHeader(key: string, value: string): Record<string, string>;
    removeHeader(key: string): boolean;
    validateFen(fen: string): { ok: boolean; error?: string };

    // Board
    flipBoard(options?: Animate & { mode?: FlipMode }): void;
    flip(options?: Animate & { mode?: FlipMode }): void;
    setOrientation(color: Color | 'white' | 'black', options?: Animate & { mode?: FlipMode }): Color;
    getOrientation(): Color;
    orientation(color?: Color | 'white' | 'black'): Color;
    resizeBoard(size: number | 'auto'): boolean;
    resize(size: number | 'auto'): boolean;
    size(size?: number | 'auto'): number | 'auto';
    highlight(square: SquareId): void;
    highlightSquare(square: SquareId): void;
    dehighlight(square: SquareId): void;
    dehighlightSquare(square: SquareId): void;
    shapes(shapes?: Shape[]): Shape[];
    getConfig(): Record<string, unknown>;
    setConfig(options: Partial<Omit<ChessboardOptions, 'id'>>): void;
    rebuild(): void;
    build(): void;
    forceSync(): void;
    destroy(): void;

    // Motion
    setMoveStyle(style: MoveStyle): void;
    getMoveStyle(): MoveStyle;
    setMoveTime(time: Time | 'instant'): void;
    getMoveTime(): number;
    setMoveEasing(easing: Easing): void;
    setCaptureStyle(style: CaptureStyle): void;
    getCaptureStyle(): CaptureStyle;
    setAppearanceStyle(style: AppearanceStyle): void;
    getAppearanceStyle(): AppearanceStyle;
    setLandingEffect(effect: LandingEffect): void;
    getLandingEffect(): LandingEffect;
    setFlipMode(mode: FlipMode): void;
    getFlipMode(): FlipMode;
    configureMovement(options: MovementConfig): void;
    getMovementConfig(): Required<MovementConfig>;
    animationStyle(style?: AnimationStyle): AnimationStyle;
    simultaneousAnimationDelay(delay?: number): number;
}

export type Chessboard = ChessboardClass;
export type ChessboardInstance = ChessboardClass;
type Template = Partial<Omit<ChessboardOptions, 'id'>>;

interface ChessboardFunction {
    new (options: ChessboardOptions): ChessboardClass;
    new (target: string | HTMLElement, options?: Omit<ChessboardOptions, 'id'>): ChessboardClass;
    (options: ChessboardOptions): ChessboardClass;
    (target: string | HTMLElement, options?: Omit<ChessboardOptions, 'id'>): ChessboardClass;

    create(id: string, options?: Template, template?: string | null): ChessboardClass;
    fromTemplate(id: string, template: string, options?: Template): ChessboardClass;
    getInstance(id: string): ChessboardClass | null;
    listInstances(): { containerId: string; template: string | null; createdAt: Date; config: object }[];
    destroyInstance(id: string): boolean;
    destroyAll(): void;
    registerTemplate(name: string, options: Template): void;
    removeTemplate(name: string): boolean;
    getTemplate(name: string): Template | null;
    listTemplates(): string[];
    getStats(): object;
    /** The class, to extend */
    Class: typeof ChessboardClass;
}

export const Chessboard: ChessboardFunction;
export default Chessboard;

export const createChessboard: ChessboardFunction['create'];
export const createChessboardFromTemplate: ChessboardFunction['fromTemplate'];

/** The rules: a copy of chess.js */
export class Chess {
    constructor(fen?: string);
    fen(): string;
    load(fen: string, options?: { skipValidation?: boolean; preserveHeaders?: boolean }): void;
    reset(): void;
    clear(options?: { preserveHeaders?: boolean }): void;
    get(square: SquareId): { type: PieceType; color: Color } | undefined;
    put(piece: { type: PieceType; color: Color }, square: SquareId): boolean;
    remove(square: SquareId): { type: PieceType; color: Color } | undefined;
    move(move: string | { from: string; to: string; promotion?: string }, options?: { strict?: boolean }): PlayedMove;
    moves(options: { verbose: true; square?: SquareId; piece?: PieceType }): PlayedMove[];
    moves(options?: { verbose?: false; square?: SquareId; piece?: PieceType }): string[];
    undo(): PlayedMove | null;
    turn(): Color;
    history(options: { verbose: true }): PlayedMove[];
    history(options?: { verbose?: false }): string[];
    pgn(options?: { newline?: string; maxWidth?: number }): string;
    loadPgn(pgn: string, options?: { strict?: boolean; newlineChar?: string }): void;
    getHeaders(): Record<string, string>;
    attackers(square: SquareId, color?: Color): SquareId[];
    isAttacked(square: SquareId, by: Color): boolean;
    isCheck(): boolean;
    inCheck(): boolean;
    isCheckmate(): boolean;
    isStalemate(): boolean;
    isDraw(): boolean;
    isGameOver(): boolean;
    /** How the game ended, or null */
    outcome(): { winner: Color | null; reason: string } | null;
    isThreefoldRepetition(): boolean;
    isInsufficientMaterial(): boolean;
    isDrawByFiftyMoves(): boolean;
    perft(depth: number): number;
}

/** The rules of a game: `Chess`, or a class of `@alepot55/chessboardjs/variants` */
export type RulesClass = new (fen?: string) => Chess;

export function validateFen(fen: string): { ok: boolean; error?: string };

export class ChessboardError extends Error {
    readonly code: string;
    readonly context: Record<string, unknown>;
}
export class ValidationError extends ChessboardError {}
export class ConfigurationError extends ChessboardError {}
export class MoveError extends ChessboardError {}
export class DOMError extends ChessboardError {}
export class PieceError extends ChessboardError {}

export const version: string;
