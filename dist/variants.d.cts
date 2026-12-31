import { Chess, Color, PieceType } from './chessboard.cjs';

/** What all of them share. Each is used as `Chess` is, and as the option `rules` of the board */
export class Variant extends Chess {
    /** The name a PGN gives it */
    static readonly title: string;
    static readonly start: string;
    /** What a pawn can become */
    static readonly promotions: PieceType[];
}

/** Castling is the king that takes its own rook: `move({ from: 'e1', to: 'h1' })` */
export class Chess960 extends Variant {
    /** One of the 960 positions, 0 to 959, as a FEN. 518 is the one of chess. Left out, any of them */
    static position(number?: number): string;
}
export class KingOfTheHill extends Variant {}
export class ThreeCheck extends Variant {
    /** The checks each side has still to give */
    checks(): Record<Color, number>;
}
export class Antichess extends Variant {}
export class Atomic extends Variant {}
export class Horde extends Variant {}
export class RacingKings extends Variant {}
/** A piece in the hand is put down with `move('N@f3')` */
export class Crazyhouse extends Variant {
    /** What a side has in the hand */
    pocket(color: Color): Record<string, number>;
}

/** By name, in small letters and with no space: `VARIANTS.kingofthehill` */
export const VARIANTS: Record<string, typeof Variant>;
/** The rules a name stands for, however it is written: "Three-check", "Fischerandom". Null when there is none */
export function variantOf(title: string): typeof Variant | null;
