/**
 * Other games on the same board: Chess960, Crazyhouse, Atomic, Antichess, Horde, Racing Kings, Three-check, King of the Hill.
 *
 * Each class is used as the Chess of chess.js, and as the option `rules` of the board. The rules are the ones of
 * Lichess, https://lichess.org/variant
 * @module variants
 * @since 2.5.0
 */

import { Chess, validateFen } from '../utils/chess.js';

const NORMAL = 1;
const CAPTURE = 2;
const BIG_PAWN = 4;
const EP_CAPTURE = 8;
const KSIDE = 32;
const QSIDE = 64;
const NONE = -1;
const FILES = 'abcdefgh';
const DROPPED = 'pnbrq';
const AROUND = [-17, -16, -15, -1, 1, 15, 16, 17];

const rank = (square) => square >> 4;
const file = (square) => square & 15;
const name = (square) => FILES[file(square)] + (8 - rank(square));
const index = (square) => FILES.indexOf(square[0]) + (8 - square[1]) * 16;
const other = (color) => (color === 'w' ? 'b' : 'w');
const near = (a, b) => a !== NONE && b !== NONE && Math.max(Math.abs(rank(a) - rank(b)), Math.abs(file(a) - file(b))) <= 1;
/** The rank where a colour starts, from the top */
const home = (color) => (color === 'w' ? 7 : 0);

/** What all of them share. Alone, it plays as chess does */
export class Variant extends Chess {
    /** The name a PGN gives it */
    static title = 'Standard';
    static start = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    /** What a pawn can become */
    static promotions = ['q', 'r', 'b', 'n'];

    constructor(fen) {
        super(fen);
    }

    get _rules() { return this.constructor; }

    // --- Position ---

    clear(options) {
        super.clear(options);
        // Where the rooks that can castle are
        this._rooks = { w: {}, b: {} };
        delete this._header.Variant;
    }

    reset() { this.load(this._rules.start); }

    /** Why a FEN is not one of this game, or nothing */
    _wrong(fen) {
        const { ok, error } = validateFen(fen);
        return ok ? null : error;
    }

    load(fen = this._rules.start, { skipValidation = false, preserveHeaders = false } = {}) {
        const fields = this._fields(fen.trim().split(/\s+/));
        const [board, turn, castling, epSquare, halfMoves, moveNumber] = fields;
        if (!skipValidation) {
            const plain = [board.replace(/~/g, ''), turn, /^([A-Ha-hKQkq]{1,4}|-)$/.test(castling) ? '-' : castling, epSquare, halfMoves, moveNumber];
            const error = this._wrong(plain.join(' '));
            if (error) throw new Error(error);
        }

        this.clear({ preserveHeaders });
        let square = 0;
        for (const letter of board) {
            if (letter === '/') square += 8;
            else if (letter === '~') this._board[square - 1] = { ...this._board[square - 1], promoted: true };
            else if (letter > '0' && letter < '9') square += Number(letter);
            else {
                const type = letter.toLowerCase();
                const color = letter === type ? 'b' : 'w';
                this._board[square] = { type, color };
                if (type === 'k') this._crown(color, square);
                square++;
            }
        }
        this._turn = turn;
        for (const letter of castling) this._readRight(letter);
        this._epSquare = epSquare === '-' ? NONE : index(epSquare);
        this._halfMoves = Number(halfMoves);
        this._moveNumber = Number(moveNumber);
        this._extra(fields.slice(6));
        this._updateSetup(this.fen());
        this._incPositionCount(this.fen());
    }

    /** The six fields of a FEN, and then what is of this game alone */
    _fields(fields) {
        return [...fields, ...['w', '-', '-', '0', '1'].slice(fields.length - 1)].slice(0, 6);
    }

    _extra() { }

    _crown(color, square) { this._kings[color] = square; }

    /** "K" is the last rook on that side of the king, "F" is the one on the f file */
    _readRight(letter) {
        if (letter === '-') return;
        const color = letter < 'a' ? 'w' : 'b';
        const king = this._kings[color];
        const first = home(color) * 16;
        if (king === NONE || rank(king) !== home(color)) return;
        const isRook = (square) => this._board[square]?.type === 'r' && this._board[square].color === color;
        const kind = letter.toLowerCase();
        let rook;
        if (kind === 'k') for (rook = first + 7; rook > king && !isRook(rook); rook--);
        else if (kind === 'q') for (rook = first; rook < king && !isRook(rook); rook++);
        else rook = first + FILES.indexOf(kind);
        if (rook === king || !isRook(rook)) return;
        const side = rook > king ? KSIDE : QSIDE;
        this._castling[color] |= side;
        this._rooks[color][side] = rook;
    }

    _castlingField() {
        const letters = ['w', 'b'].flatMap((color) => [KSIDE, QSIDE].map((side) => {
            if (!(this._castling[color] & side)) return '';
            const rook = this._rooks[color][side];
            const step = side === KSIDE ? 1 : -1;
            let letter = side === KSIDE ? 'k' : 'q';
            // Another rook is nearer to the edge, so the file has to be said
            for (let square = rook + step; !(square & 0x88); square += step) {
                if (this._board[square]?.type === 'r' && this._board[square].color === color) letter = FILES[file(rook)];
            }
            return color === 'w' ? letter.toUpperCase() : letter;
        }));
        return letters.join('') || '-';
    }

    _updateCastlingRights() {
        for (const color of ['w', 'b']) {
            for (const side of [KSIDE, QSIDE]) {
                const rook = this._board[this._rooks[color][side]];
                if (rook?.type !== 'r' || rook.color !== color || rank(this._kings[color]) !== home(color)) this._castling[color] &= ~side;
            }
        }
    }

    setCastlingRights(color, rights) {
        for (const side of ['k', 'q']) if (rights[side]) this._readRight(color === 'w' ? side.toUpperCase() : side);
        return super.setCastlingRights(color, rights);
    }

    _updateSetup(fen) {
        if (this._history.length) return;
        const { title, start } = this._rules;
        if (title !== 'Standard') this._header.Variant = title;
        if (fen === start) {
            delete this._header.SetUp;
            delete this._header.FEN;
        } else {
            this._header.SetUp = '1';
            this._header.FEN = fen;
        }
    }

    // --- Moves ---

    /** The way of the king and of the rook must be free, and no square the king goes over attacked */
    _castlings(moves, us, them) {
        const king = this._kings[us];
        for (const side of [KSIDE, QSIDE]) {
            if (!(this._castling[us] & side)) continue;
            const rook = this._rooks[us][side];
            const [kingTo, rookTo] = this._castled(us, side);
            const all = [king, rook, kingTo, rookTo];
            let free = true;
            for (let square = Math.min(...all); square <= Math.max(...all); square++) {
                if (square !== king && square !== rook && this._board[square]) free = false;
            }
            if (!free) continue;
            // It does not hide what is behind it
            const piece = this._board[king];
            delete this._board[king];
            const step = Math.sign(kingTo - king);
            let safe = this._isSafe(king, them);
            for (let square = king; safe && square !== kingTo;) {
                square += step;
                safe = this._isSafe(square, them);
            }
            this._board[king] = piece;
            if (safe) moves.push({ color: us, from: king, to: this._castlingTo(rook, kingTo), piece: 'k', captured: undefined, flags: side });
        }
    }

    _castled(us, side) {
        const first = home(us) * 16;
        return side === KSIDE ? [first + 6, first + 5] : [first + 2, first + 3];
    }

    /** The square a castling is known by */
    _castlingTo(rook, kingTo) { return kingTo; }

    _isSafe(square, them) { return !this._attacked(them, square); }

    /** The game is over by a rule that chess does not have */
    _end() { return null; }

    _moves(options = {}) {
        return options.legal !== false && this._end() ? [] : super._moves(options);
    }

    _keep() { return {}; }

    _makeMove(move) {
        this._push(move);
        // A move here can change many squares: the board of before is kept, and taken back as it was
        Object.assign(this._history[this._history.length - 1], { board: this._board.slice(), ...this._keep() });

        const { from, to, flags, color: us } = move;
        const them = other(us);
        const board = this._board;
        const moved = move.drop ? { type: move.piece, color: us } : board[from];
        let captured = null;
        if (flags & (KSIDE | QSIDE)) {
            const rook = this._rooks[us][flags & (KSIDE | QSIDE)];
            const [kingTo, rookTo] = this._castled(us, flags & (KSIDE | QSIDE));
            const tower = board[rook];
            delete board[from];
            delete board[rook];
            board[kingTo] = moved;
            board[rookTo] = tower;
            this._crown(us, kingTo);
        } else {
            const taken = flags & EP_CAPTURE ? to + (us === 'w' ? 16 : -16) : to;
            captured = board[taken] || null;
            delete board[taken];
            if (!move.drop) delete board[from];
            board[to] = move.promotion ? { type: move.promotion, color: us, promoted: true } : moved;
            if (captured?.type === 'k') this._crown(them, NONE);
            if (moved.type === 'k') this._crown(us, to);
        }

        if (moved.type === 'k') this._castling[us] = 0;
        for (const color of ['w', 'b']) {
            for (const side of [KSIDE, QSIDE]) {
                if (this._castling[color] & side && [from, to].includes(this._rooks[color][side])) this._castling[color] &= ~side;
            }
        }
        this._epSquare = flags & BIG_PAWN ? (from + to) / 2 : NONE;
        this._halfMoves = move.piece === 'p' || captured ? 0 : this._halfMoves + 1;
        if (us === 'b') this._moveNumber++;
        this._turn = them;
        this._after(move, captured);
    }

    /** What else a move does */
    _after() { }

    _undoMove() {
        const old = this._history.pop();
        if (!old) return null;
        const { move, board, kings, turn, castling, epSquare, halfMoves, moveNumber, ...kept } = old;
        Object.assign(this, {
            _board: board, _kings: kings, _turn: turn, _castling: castling, _epSquare: epSquare, _halfMoves: halfMoves, _moveNumber: moveNumber
        }, kept);
        return move;
    }

    move(move, options) {
        const wanted = typeof move === 'object' && move ? this._otherName(move) : move;
        return super.move(wanted, options);
    }

    _otherName(move) { return move; }

    perft(depth) {
        const moves = this._moves();
        if (depth <= 1) return depth === 1 ? moves.length : 1;
        return moves.reduce((nodes, move) => {
            this._makeMove(move);
            nodes += this.perft(depth - 1);
            this._undoMove();
            return nodes;
        }, 0);
    }

    // --- The end ---

    outcome() { return this._end() || super.outcome(); }

    isCheckmate() { return !this._end() && super.isCheckmate(); }

    isStalemate() { return !this._end() && super.isStalemate(); }

    isDraw() {
        const outcome = this.outcome();
        return Boolean(outcome) && !outcome.winner;
    }

    isGameOver() { return Boolean(this.outcome()); }

    _suffix() {
        const outcome = this._end();
        if (outcome) return outcome.winner ? '#' : '';
        return super._suffix();
    }

    /** Only the kings are left */
    isInsufficientMaterial() {
        return this._board.every((piece) => !piece || piece.type === 'k');
    }
}

/** The pieces of the first rank in another order. Castling is said by the square of the rook: "e1h1" */
export class Chess960 extends Variant {
    static title = 'Chess960';

    /**
     * One of the 960 positions
     * @param {number} [number] - 0 to 959. 518 is the one of chess. Left out, any of them
     * @returns {string} FEN
     */
    static position(number = Math.floor(Math.random() * 960)) {
        if (!Number.isInteger(number) || number < 0 || number > 959) throw new RangeError(`There is no position ${number}: they go from 0 to 959`);
        const row = Array(8).fill(null);
        const empty = (n) => row.reduce((found, piece, i) => (piece ? found : [...found, i]), [])[n];
        let rest = number;
        const next = (n) => {
            const left = rest % n;
            rest = Math.floor(rest / n);
            return left;
        };
        row[next(4) * 2 + 1] = 'b';
        row[next(4) * 2] = 'b';
        row[empty(next(6))] = 'q';
        const knights = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]][rest].map(empty);
        knights.forEach((i) => { row[i] = 'n'; });
        ['r', 'k', 'r'].forEach((piece) => { row[empty(0)] = piece; });
        const pieces = row.join('');
        return `${pieces}/pppppppp/8/8/8/8/PPPPPPPP/${pieces.toUpperCase()} w KQkq - 0 1`;
    }

    isInsufficientMaterial() { return Chess.prototype.isInsufficientMaterial.call(this); }

    _castlingTo(rook) { return rook; }

    /** "e1g1" is understood, when the king cannot simply go there */
    _otherName(move) {
        if (!move.from || !move.to || this._board[index(move.from)]?.type !== 'k') return move;
        const moves = this._moves({ square: move.from });
        if (moves.some(({ to }) => name(to) === move.to)) return move;
        const castling = moves.find(({ flags, color }) => flags & (KSIDE | QSIDE) && name(this._castled(color, flags)[0]) === move.to);
        return castling ? { ...move, to: name(castling.to) } : move;
    }
}

/** A king in one of the four squares of the centre wins */
export class KingOfTheHill extends Variant {
    static title = 'King of the Hill';

    _end() {
        const winner = ['w', 'b'].find((color) => ['d4', 'e4', 'd5', 'e5'].includes(name(this._kings[color])));
        return winner ? { winner, reason: 'king in the centre' } : null;
    }

    isInsufficientMaterial() { return false; }
}

/** The third check wins */
export class ThreeCheck extends Variant {
    static title = 'Three-check';
    static start = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 3+3 0 1';

    /** The checks each side still has to give */
    checks() { return { ...this._checks }; }

    clear(options) {
        super.clear(options);
        this._checks = { w: 3, b: 3 };
    }

    _fields(fields) {
        const left = fields.findIndex((field) => /^\d\+\d$/.test(field));
        const given = fields.findIndex((field) => /^\+\d\+\d$/.test(field));
        const rest = fields.filter((_, i) => i !== left && i !== given);
        const count = left > 0 ? fields[left].split('+').map(Number)
            : given > 0 ? fields[given].slice(1).split('+').map((n) => 3 - n) : [3, 3];
        return [...super._fields(rest), count];
    }

    _extra([count]) { this._checks = { w: count[0], b: count[1] }; }

    fen() {
        const fields = super.fen().split(' ');
        fields.splice(4, 0, `${this._checks.w}+${this._checks.b}`);
        return fields.join(' ');
    }

    _keep() { return { _checks: this._checks }; }

    _after({ color }) {
        if (this.isCheck()) this._checks = { ...this._checks, [color]: Math.max(0, this._checks[color] - 1) };
    }

    _end() {
        const winner = ['w', 'b'].find((color) => this._checks[color] <= 0);
        return winner ? { winner, reason: 'three checks' } : null;
    }
}

/** Who can take must take, and who has nothing left to move wins. The king is a piece like the others */
export class Antichess extends Variant {
    static title = 'Antichess';
    static start = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w - - 0 1';
    static promotions = ['q', 'r', 'b', 'n', 'k'];

    _wrong(fen) {
        // Any number of kings
        const [board, ...rest] = fen.split(' ');
        return super._wrong([aKingEach(board.replace(/k/g, 'q').replace(/K/g, 'Q')), ...rest].join(' '));
    }

    _crown() { }

    _readRight() { }

    put({ type, color }, square) {
        if (!'pnbrqk'.includes(type) || !/^[a-h][1-8]$/.test(square)) return false;
        this._board[index(square)] = { type, color };
        this._updateEnPassantSquare();
        this._updateSetup(this.fen());
        return true;
    }

    _pseudo(moves) {
        moves.filter(({ promotion }) => promotion === 'q').forEach((move) => moves.push({ ...move, promotion: 'k' }));
    }

    _moves({ square, piece, ...options } = {}) {
        let moves = super._moves(options);
        const captures = moves.filter(({ flags }) => flags & (CAPTURE | EP_CAPTURE));
        if (captures.length) moves = captures;
        return moves.filter((move) => (!square || name(move.from) === square.toLowerCase()) && (!piece || move.piece === piece.toLowerCase()));
    }

    outcome() {
        if (!this._moves().length) return { winner: this._turn, reason: 'nothing left to move' };
        return super.outcome();
    }

    isStalemate() { return false; }

    _suffix() { return this._moves().length ? '' : '#'; }

    /** Bishops that can never meet */
    isInsufficientMaterial() {
        const shades = { w: new Set(), b: new Set() };
        let only = true;
        this._board.forEach((piece, square) => {
            if (piece?.type === 'b') shades[piece.color].add((rank(square) + file(square)) % 2);
            else if (piece) only = false;
        });
        return only && shades.w.size === 1 && shades.b.size === 1 && !shades.w.has([...shades.b][0]);
    }
}

/** A capture blows up the squares around it. Who loses the king loses */
export class Atomic extends Variant {
    static title = 'Atomic';

    _after({ to }, captured) {
        if (!captured) return;
        [to, ...AROUND.map((step) => to + step).filter((square) => !(square & 0x88) && this._board[square]?.type !== 'p')].forEach((square) => {
            const piece = this._board[square];
            if (!piece) return;
            delete this._board[square];
            if (piece.type === 'k') {
                this._crown(piece.color, NONE);
                this._castling[piece.color] = 0;
            }
            for (const side of [KSIDE, QSIDE]) if (this._rooks[piece.color][side] === square) this._castling[piece.color] &= ~side;
        });
    }

    /** Kings side by side cannot be taken: the other would go too */
    _isKingAttacked(color) {
        return this._kings[color] !== NONE && !near(this._kings.w, this._kings.b) && super._isKingAttacked(color);
    }

    _isSafe(square, them) { return near(square, this._kings[them]) || super._isSafe(square, them); }

    _isLegal(us) {
        return this._kings[us] !== NONE && (this._kings[other(us)] === NONE || !this._isKingAttacked(us));
    }

    _end() {
        const loser = ['w', 'b'].find((color) => this._kings[color] === NONE);
        return loser ? { winner: other(loser), reason: 'the king exploded' } : null;
    }
}

/** 36 white pawns and no white king. Black wins by taking them all */
export class Horde extends Variant {
    static title = 'Horde';
    static start = 'rnbqkbnr/pppppppp/8/1PP2PP1/PPPPPPPP/PPPPPPPP/PPPPPPPP/PPPPPPPP w kq - 0 1';

    _wrong(fen) {
        const [board, ...rest] = fen.split(' ');
        if (/K/.test(board)) return 'Invalid FEN: white has no king here';
        // White pawns can stand on their first rank
        const rows = board.split('/');
        rows[7] = rows[7]?.replace(/P/g, 'Q');
        const one = rows.join('/').replace(/[PNBRQ]/, 'K');
        return super._wrong([/K/.test(one) ? one : aKingEach(one, 'w'), ...rest].join(' '));
    }

    _canLeap(us, from) { return super._canLeap(us, from) || (us === 'w' && rank(from) === 7); }

    _after({ from, flags, color }) {
        if (flags & BIG_PAWN && color === 'w' && rank(from) === 7) this._epSquare = NONE;
    }

    _end() {
        return this._board.some((piece) => piece?.color === 'w') ? null : { winner: 'b', reason: 'no white pieces left' };
    }

    isInsufficientMaterial() { return false; }
}

/** The first king on the last rank wins. No move can give a check */
export class RacingKings extends Variant {
    static title = 'Racing Kings';
    static start = '8/8/8/8/8/8/krbnNBRK/qrbnNBRQ w - - 0 1';

    _wrong(fen) {
        const [board, ...rest] = fen.split(' ');
        if (/p/i.test(board)) return 'Invalid FEN: there are no pawns here';
        return super._wrong([board, ...rest].join(' '));
    }

    _readRight() { }

    _isLegal(us) { return super._isLegal(us) && !this._isKingAttacked(other(us)); }

    _end() {
        const arrived = ['w', 'b'].filter((color) => this._kings[color] !== NONE && rank(this._kings[color]) === 0);
        if (!arrived.length) return null;
        if (arrived.length === 2) return { winner: null, reason: 'both kings arrived' };
        // White moves first, so black has one move more to get there
        if (arrived[0] === 'w' && this._turn === 'b' && rank(this._kings.b) === 1) {
            const last = super._moves.call({ __proto__: this, _end: () => null }, { piece: 'k' });
            if (last.some(({ to }) => rank(to) === 0)) return null;
        }
        return { winner: arrived[0], reason: 'the king arrived' };
    }

    isInsufficientMaterial() { return false; }
}

/** What is taken changes colour and can be put back on the board: "N@f3" */
export class Crazyhouse extends Variant {
    static title = 'Crazyhouse';
    static start = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR[] w KQkq - 0 1';

    /**
     * How many pieces of each kind a side can drop
     * @param {'w'|'b'} color
     * @returns {{ p: number, n: number, b: number, r: number, q: number }}
     */
    pocket(color) { return { ...this._pockets[color] }; }

    clear(options) {
        super.clear(options);
        const none = () => Object.fromEntries([...DROPPED].map((type) => [type, 0]));
        this._pockets = { w: none(), b: none() };
    }

    /** The pocket is in square brackets, or is a ninth row */
    _fields(fields) {
        const [, board, held = ''] = /^((?:[^/[]+\/){7}[^/[]+)(?:\/|\[)?([^\]]*)\]?$/.exec(fields[0]) || [null, fields[0]];
        return [...super._fields([board, ...fields.slice(1)]), held];
    }

    _extra([held]) {
        for (const letter of held) {
            const type = letter.toLowerCase();
            if (DROPPED.includes(type)) this._pockets[letter === type ? 'b' : 'w'][type]++;
        }
    }

    fen() {
        const [board, ...rest] = super.fen().split(' ');
        let square = 0;
        let marked = '';
        for (const letter of board) {
            marked += letter;
            if (letter === '/') square += 8;
            else if (letter > '0' && letter < '9') square += Number(letter);
            else if (this._board[square++]?.promoted) marked += '~';
        }
        const held = ['w', 'b'].map((color) => [...DROPPED].map((type) => {
            const letters = type.repeat(this._pockets[color][type]);
            return color === 'w' ? letters.toUpperCase() : letters;
        }).join('')).join('');
        return [`${marked}[${held}]`, ...rest].join(' ');
    }

    _keep() { return { _pockets: this._pockets }; }

    _change(color, type, by) {
        this._pockets = { ...this._pockets, [color]: { ...this._pockets[color], [type]: this._pockets[color][type] + by } };
    }

    _after(move, captured) {
        if (move.drop) this._change(move.color, move.piece, -1);
        if (captured) this._change(move.color, captured.promoted ? 'p' : captured.type, 1);
    }

    _moves(options = {}) {
        const from = /^([pnbrq])@$/i.exec(options.square)?.[1].toLowerCase();
        const moves = from ? [] : super._moves(options);
        if ((options.square && !from) || (options.legal !== false && this._end())) return moves;
        const us = this._turn;
        for (const type of from || DROPPED) {
            if (!this._pockets[us][type] || (options.piece && options.piece.toLowerCase() !== type)) continue;
            for (let to = 0; to < 120; to++) {
                if (to & 0x88 || this._board[to] || (type === 'p' && (rank(to) === 0 || rank(to) === 7))) continue;
                const move = { color: us, from: NONE, to, piece: type, captured: undefined, flags: NORMAL, drop: true };
                if (options.legal !== false) {
                    this._makeMove(move);
                    const legal = this._isLegal(us);
                    this._undoMove();
                    if (!legal) continue;
                }
                moves.push(move);
            }
        }
        return moves;
    }

    _moveFromSan(san, strict) {
        const [, type, square] = /^([PNBRQ]?)@([a-h][1-8])/i.exec(san) || [];
        if (!square) return super._moveFromSan(san, strict);
        return this._moves({ square: `${type || 'p'}@` }).find(({ to }) => name(to) === square) || null;
    }

    isInsufficientMaterial() {
        return super.isInsufficientMaterial() && ['w', 'b'].every((color) => Object.values(this._pockets[color]).every((n) => !n));
    }
}

/** Gives a side a king, for the checks of a FEN that want one */
function aKingEach(board, only) {
    let left = board;
    if (only !== 'b') left = swap(left, 'K');
    return only === 'w' ? left : swap(left, 'k');
}

/** On an empty square if there is one, on a piece if not */
function swap(board, king) {
    const rows = board.split('/');
    for (let i = 0; i < rows.length; i++) {
        const at = rows[i].search(/[1-8]/);
        if (at === -1) continue;
        const n = Number(rows[i][at]) - 1;
        rows[i] = rows[i].slice(0, at) + king + (n || '') + rows[i].slice(at + 1);
        return rows.join('/');
    }
    return board.replace(king === 'K' ? /[A-Z]/ : /[a-z]/, king);
}

/** By the name a PGN gives them, in small letters and with no space */
export const VARIANTS = Object.fromEntries([Chess960, KingOfTheHill, ThreeCheck, Antichess, Atomic, Horde, RacingKings, Crazyhouse]
    .map((rules) => [plain(rules.title), rules]));

function plain(title) { return title.toLowerCase().replace(/[^a-z0-9]/g, ''); }

/**
 * The rules a name stands for: "Chess960", "three-check", "Fischerandom"
 * @param {string} title
 * @returns {Function|null}
 */
export function variantOf(title) {
    const key = plain(String(title || 'standard'));
    const others = { standard: Variant, chess: Variant, fromposition: Variant, fischerandom: Chess960, fischerrandom: Chess960, '3check': ThreeCheck, giveaway: Antichess };
    return VARIANTS[key] || others[key] || null;
}
