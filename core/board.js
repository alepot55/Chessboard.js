/*
 * A chess board for a web page, in one file with no dependency. Copy it into a project and change it: it is meant to be edited.
 *
 *   import { Board } from './board.js';
 *   const board = new Board(document.querySelector('#board'), { onChange: b => { status.textContent = b.status } });
 *
 * The element becomes the 64 squares and stays square; its width comes from the page. Styles and pieces are in this file.
 * Mouse, finger, two clicks, keyboard (arrows, Enter, Escape), screen reader, legal moves only, a choice on promotion.
 *
 * OPTIONS  fen       position to start from
 *          flipped   true puts Black at the bottom
 *          canMove   (color, board) => boolean: who may move by hand, 'w' or 'b'. Everyone, if it is left out
 *          onChange  (board, move) => void: after every change, and once at the start. `move` is null when it was not a move
 *          rules     an object like `chess` below. A variant is `{ ...chess, outcome(position, past) { ... } }`
 *
 * BOARD    play(move)         'e4', 'e2e4', 'e7e8q', or { from, to, promotion }. Returns the move played, throws if it is illegal
 *          undo(n = 1)        takes back n moves, by hand or not. Returns how many
 *          flip()  load(fen)  destroy()
 *          fen()  history()   FEN of the position, moves so far in SAN
 *          moves()            legal moves now: [{ from: 'e2', to: 'e4', san: 'e4', promotion: undefined, capture: false }]
 *          turn               'w' or 'b'
 *          status             'White to move', 'Black to move, check', 'Checkmate, White wins', 'Draw by stalemate'
 *          over               null, or { winner: 'w' | 'b' | null, reason: 'checkmate' }
 *          toString()         the position as text, to read it without a browser
 *
 * A computer that answers:
 *   onChange: b => { if (b.turn === 'b' && !b.over) setTimeout(() => b.turn === 'b' && b.play(choose(b.moves())), 300) },
 *   canMove: color => color === 'w'
 *
 * COLOURS  --board-light --board-dark --board-mark --board-check, on the element or above it.
 * PARTS    1 rules (no page needed, works in Node), 2 pieces and style, 3 board. Tests of the rules: board.test.js
 */

// ---------------------------------------------------------------------------------------------------------------- 1. rules
// A position is { board, turn, castling, ep, half, full } and never changes: `after` gives a new one. Square 0 is a8, 63 is h1.
// board[i] is null or a letter, 'P' white and 'p' black. Inside the rules a move is { from, to, promotion, capture } with numbers.

export const name = i => 'abcdefgh'[i % 8] + (8 - (i >> 3));
export const square = s => /^[a-h][1-8]$/.test(s) ? (8 - s[1]) * 8 + 'abcdefgh'.indexOf(s[0]) : -1;
export const colorOf = p => p && (p < 'a' ? 'w' : 'b');
const other = c => c === 'w' ? 'b' : 'w';
const paint = (letter, color) => color === 'w' ? letter.toUpperCase() : letter;

const ROOK = [[0, -1], [0, 1], [-1, 0], [1, 0]], BISHOP = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const KNIGHT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const WAYS = { n: KNIGHT, k: [...ROOK, ...BISHOP], b: BISHOP, r: ROOK, q: [...ROOK, ...BISHOP] };
// the square dy rows down and dx files right of i, or -1 off the board
const step = (i, dy, dx) => {
  const x = i % 8 + dx, y = (i >> 3) + dy;
  return x < 0 || x > 7 || y < 0 || y > 7 ? -1 : y * 8 + x;
};

export const chess = {
  start: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  promotions: 'qrbn',

  // Reads a FEN. What follows the board may be missing. Throws an Error that says what is wrong.
  read(fen) {
    const [rows, turn = 'w', castling = '-', ep = '-', half = '0', full = '1'] = String(fen).trim().split(/\s+/);
    const wrong = why => { throw new Error(`Bad FEN "${fen}": ${why}. A good one: ${this.start}`) };
    const lines = rows.split('/');
    if (lines.length !== 8) wrong(`${lines.length} rows in place of 8`);
    const board = lines.flatMap((line, y) => {
      const row = [...line].flatMap(c => /[1-8]/.test(c) ? Array(+c).fill(null) : /[pnbrqk]/i.test(c) ? c : wrong(`"${c}" is not a piece`));
      return row.length === 8 ? row : wrong(`row ${8 - y} has ${row.length} squares in place of 8`);
    });
    if (!/^[wb]$/.test(turn)) wrong(`the side to move is "${turn}", not w or b`);
    const position = {
      board, turn, ep: square(ep), half: +half || 0, full: +full || 1,
      // a right without its king and rook at home is dropped
      castling: [...'KQkq'].filter((c, n) => castling.includes(c) && board[n < 2 ? 60 : 4] === (n < 2 ? 'K' : 'k')
        && board[[63, 56, 7, 0][n]] === (n < 2 ? 'R' : 'r')).join('')
    };
    this.check(position, wrong);
    return position;
  },

  // What a position must have. A variant with other armies replaces it.
  check({ board, turn, ep }, wrong) {
    for (const k of 'Kk') if (board.filter(p => p === k).length !== 1) wrong(`${k === 'K' ? 'White' : 'Black'} must have one king`);
    if (board.some((p, i) => /p/i.test(p ?? '') && (i < 8 || i > 55))) wrong('a pawn is on the first or the last row');
    if (this.inCheck({ board }, other(turn))) wrong('the side that is not to move is in check');
    if (ep >= 0 && ep >> 3 !== (turn === 'w' ? 2 : 5)) wrong('the en passant square is on the wrong row');
    if (ep >= 0 && (board[ep] || board[ep + (turn === 'w' ? 8 : -8)] !== paint('p', other(turn)))) wrong('no pawn has just passed the en passant square');
  },

  write({ board, turn, castling, ep, half, full }) {
    const rows = [];
    for (let y = 0; y < 8; y++) rows.push(board.slice(y * 8, y * 8 + 8).map(p => p ?? 1).join('').replace(/1+/g, s => s.length));
    return `${rows.join('/')} ${turn} ${castling || '-'} ${ep < 0 ? '-' : name(ep)} ${half} ${full}`;
  },

  // Is square i attacked by a piece of that colour?
  attacked(board, i, by) {
    for (const kind of 'nkbrq') {
      for (const [dy, dx] of WAYS[kind]) {
        let to = i;
        do to = step(to, dy, dx); while (to >= 0 && !board[to] && 'brq'.includes(kind));
        if (to >= 0 && board[to] === paint(kind, by)) return true;
      }
    }
    const down = by === 'w' ? 1 : -1;
    return [-1, 1].some(dx => { const at = step(i, down, dx); return at >= 0 && board[at] === paint('p', by) });
  },

  inCheck({ board }, color) {
    return this.attacked(board, board.indexOf(paint('k', color)), other(color));
  },

  // Moves by how the pieces walk, whether or not they leave the king in check.
  walks(position) {
    const { board, turn, castling, ep } = position, list = [];
    const add = (from, to, more) => list.push({ from, to, capture: !!board[to], ...more });
    board.forEach((piece, from) => {
      if (colorOf(piece) !== turn) return;
      const kind = piece.toLowerCase();
      if (kind === 'p') {
        const up = turn === 'w' ? -1 : 1, row = from >> 3;
        const pawn = (to, more) => {
          if (to >> 3 === (turn === 'w' ? 0 : 7)) for (const promotion of this.promotions) add(from, to, { promotion, ...more });
          else add(from, to, more);
        };
        const one = step(from, up, 0);
        if (one >= 0 && !board[one]) {
          pawn(one);
          if (row === (turn === 'w' ? 6 : 1) && !board[one + 8 * up]) add(from, one + 8 * up, { double: true });
        }
        for (const dx of [-1, 1]) {
          const to = step(from, up, dx);
          if (to >= 0 && colorOf(board[to]) === other(turn)) pawn(to);
          else if (to >= 0 && to === ep) pawn(to, { capture: true, enPassant: true });
        }
        return;
      }
      for (const [dy, dx] of WAYS[kind]) {
        for (let to = step(from, dy, dx); to >= 0; to = step(to, dy, dx)) {
          if (colorOf(board[to]) !== turn) add(from, to);
          if (board[to] || 'nk'.includes(kind)) break;
        }
      }
      if (kind === 'k') {
        for (const [right, side, between] of [['k', 1, [1, 2]], ['q', -1, [-1, -2, -3]]]) {
          if (castling.includes(paint(right, turn)) && between.every(d => !board[from + d])
            && [0, side, 2 * side].every(d => !this.attacked(board, from + d, other(turn)))) {
            add(from, from + 2 * side, { castle: side });
          }
        }
      }
    });
    return list;
  },

  moves(position) {
    return this.walks(position).filter(move => !this.inCheck(this.after(position, move), position.turn));
  },

  after(position, move) {
    const board = [...position.board], { turn } = position, { from, to } = move;
    const pawn = board[from].toLowerCase() === 'p';
    board[to] = move.promotion ? paint(move.promotion, turn) : board[from];
    board[from] = null;
    if (move.enPassant) board[to + (turn === 'w' ? 8 : -8)] = null;
    if (move.castle) {
      const corner = move.castle > 0 ? from + 3 : from - 4;
      board[from + move.castle] = board[corner];
      board[corner] = null;
    }
    // a right goes when anything leaves or reaches the square of its king or of its rook
    const touched = { 60: 'KQ', 4: 'kq', 63: 'K', 56: 'Q', 7: 'k', 0: 'q' };
    const lost = (touched[from] ?? '') + (touched[to] ?? '');
    const next = {
      ...position, board, turn: other(turn), ep: -1,
      castling: [...position.castling].filter(c => !lost.includes(c)).join(''),
      half: pawn || move.capture ? 0 : position.half + 1, full: position.full + (turn === 'b' ? 1 : 0)
    };
    // the en passant square is there only if a pawn stands ready to take
    if (move.double && [-1, 1].some(dx => { const at = step(to, 0, dx); return at >= 0 && board[at] === paint('p', next.turn) })) {
      next.ep = (from + to) / 2;
    }
    return next;
  },

  // How the game ended, or null. `past` holds every position so far, this one last.
  outcome(position, past = [position]) {
    const { board, turn, half } = position;
    if (!this.moves(position).length) {
      return this.inCheck(position, turn) ? { winner: other(turn), reason: 'checkmate' } : { winner: null, reason: 'stalemate' };
    }
    const key = p => this.write(p).split(' ').slice(0, 4).join(' '), now = key(position);
    if (past.filter(p => key(p) === now).length >= 3) return { winner: null, reason: 'repetition' };
    if (half >= 100) return { winner: null, reason: 'the fifty-move rule' };
    const men = board.map((p, i) => [p?.toLowerCase(), (i + (i >> 3)) % 2]).filter(([p]) => p && p !== 'k');
    const bishops = men.every(([p, shade]) => p === 'b' && shade === men[0][1]);
    if (bishops || (men.length === 1 && men[0][0] === 'n')) return { winner: null, reason: 'insufficient material' };
    return null;
  },

  san(position, move, legal = this.moves(position)) {
    const piece = position.board[move.from].toLowerCase(), next = this.after(position, move);
    let text = name(move.to);
    if (move.castle) text = move.castle > 0 ? 'O-O' : 'O-O-O';
    else if (piece === 'p') {
      text = (move.capture ? name(move.from)[0] + 'x' : '') + text + (move.promotion ? '=' + move.promotion.toUpperCase() : '');
    } else {
      const twins = legal.filter(m => m.to === move.to && m.from !== move.from && position.board[m.from] === position.board[move.from]);
      const [file, row] = name(move.from), same = n => twins.some(m => name(m.from)[n] === name(move.from)[n]);
      text = piece.toUpperCase() + (!twins.length ? '' : !same(0) ? file : !same(1) ? row : file + row) + (move.capture ? 'x' : '') + text;
    }
    return text + (!this.inCheck(next, next.turn) ? '' : this.moves(next).length ? '+' : '#');
  }
};

// ----------------------------------------------------------------------------------------------------- 2. pieces and style

const NAMES = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
const nameOf = p => p ? `${colorOf(p) === 'w' ? 'white' : 'black'} ${NAMES[p.toLowerCase()]}` : 'empty';

// One outline for each piece, on a square of 72. Another set: replace these, or the function under them.
const SHAPES = {
  k: 'M34 4h6l.2 5h5.8v6h-5.7l.3 6.8c.1-.1.2-.3.4-.4c5.4-5.8 13.5-8.9 19.5-3.9c6 5 6 16.5-2.3 23.2c-4.6 3.7-8.8 7.4-8.6 12.7l8.4 1.1v7.5h-42v-7.5l8.4-1.1c.2-5.3-4-9-8.6-12.7c-8.3-6.7-8.3-18.2-2.3-23.2c6-5 14.1-1.9 19.5 3.9c.2.1.3.3.4.4l.3-6.8h-5.7v-6h5.8l.2-5zM28.3 27c3.7 6 4.2 13 4.2 16.1c-1.8 0-8.8-3.1-12.4-8.1c-2.7-3.6-3.4-8.9-1.1-11c2.3-2.1 7.1-.8 9.3 3zM45.7 27c-3.7 6-4.2 13-4.2 16.1c1.8 0 8.8-3.1 12.4-8.1c2.7-3.6 3.4-8.9 1.1-11c-2.3-2.1-7.1-.8-9.3 3z',
  q: 'M28.8 14.7c1.9-.8 3.2-2.6 3.2-4.7c0-2.8-2.2-5-5-5c-2.8 0-5 2.2-5 5c0 2.6 1.9 4.7 4.4 5l-2.2 18l-10.8-9.3c1-.9 1.6-2.3 1.6-3.7c0-2.8-2.2-5-5-5c-2.8 0-5 2.2-5 5c0 2.8 2.2 5 5 5c.5 0 1-.1 1.4-.2l5.6 19.2l5.8 9.5l-5.8 1v7.5l38.1 0v-7.5l-5.9-1l5.8-9.5l5.6-19.2c.4.1.9.2 1.4.2c2.8 0 5-2.2 5-5c0-2.8-2.2-5-5-5c-2.8 0-5 2.2-5 5c0 1.4.6 2.8 1.6 3.7l-10.8 9.3l-2.2-18c2.5-.3 4.4-2.4 4.4-5c0-2.8-2.2-5-5-5c-2.8 0-5 2.2-5 5c0 2.1 1.3 3.9 3.2 4.7l-7.2 16.3l-7.2-16.3z',
  r: 'M16 9h10v6h4v-6h11v6h4v-6h10v9l-8 6l2 18h-27l2-18l-8-6v-9zM22 46h27l6 8v8h-39v-8l6-8z',
  b: 'M38 37.1h-4c0-7.3 2.2-14.6 7.2-20c.7-1.1 1.2-2.3 1.2-3.8c0-3.5-2.9-6.3-6.4-6.3c-3.5 0-6.3 2.8-6.3 6.3c0 1.8.7 3.3 1.8 4.5c-4 2.8-11.3 10.4-11.3 19.9c0 9.5 7.5 13.4 11.4 14.2l-14.6 2.6v7.5l38.1 0v-7.5l-15-2.6c4-.9 11.3-4.8 11.3-14.2c0-6.2-2.9-11.7-6.4-15.7c-3.8 3-7 10-7 15.1z',
  n: 'M39.2 15l-9.1-10.5c-1.3 2.5-2.5 6.8-.7 10c-.9.1-1.7.2-2.4.5c-4.2 1.7-8.7 6-11 15c-.7 2.6-1.8 3.9-3.2 5.3c-1.3 1.4-2.8 3-4.3 6.2c-3 6.5 5.1 13 11 7.1c3.3-3.3 6.2-4.7 8.7-5.8c3.5-1.7 6-2.9 7.4-8.8c.7 2.8.4 9.2-6.1 13.2c-6.6 4-7.9 12.3-7.8 14.8h37.3c0-23.5-3.1-43.8-19.8-47z',
  p: 'M45.1 19.9c0 2.9-1.2 5.5-3.2 7.3l5.1 3.5v6.5h-5c.3 3.1 2.2 6.1 4.7 8.7c2.7 2.8 5.9 5.1 8 6.3l.3.2v9.6h-39v-9.6l.3-.2c2.1-1.2 5.3-3.5 8-6.3c2.5-2.6 4.4-5.6 4.7-8.7h-5v-6.5l4.7-3.3c-2.1-1.8-3.4-4.5-3.4-7.5c0-5.5 4.4-9.9 9.9-9.9c5.5 0 9.9 4.4 9.9 9.9z'
};
export const pieceSvg = p => {
  const [body, line] = colorOf(p) === 'w' ? ['#f4f7fa', '#34364c'] : ['#34364c', '#f4f7fa'], kind = p.toLowerCase();
  return `<svg viewBox="0 0 72 72" aria-hidden="true"><path fill="${body}" stroke="${line}" stroke-width="7" stroke-linejoin="round"`
    + ` paint-order="stroke" fill-rule="evenodd" d="${SHAPES[kind]}"/>${kind === 'n' ? `<circle cx="28" cy="27" r="3" fill="${line}"/>` : ''}</svg>`;
};

const STYLE = `
.cb { position: relative; aspect-ratio: 1; display: flex; flex-direction: column; user-select: none; -webkit-user-select: none; touch-action: none }
.cb-row { flex: 1; display: flex; min-height: 0 }
.cb-square { flex: 1; min-width: 0; position: relative; background: var(--board-light, #e9edf2); outline-offset: -3px }
.cb-square.dark { background: var(--board-dark, #8fa1b8) }
.cb-square:focus-visible { outline: 3px solid #14161f; box-shadow: inset 0 0 0 5px #fff; z-index: 1 }
.cb-square::before { content: ''; position: absolute; inset: 0; pointer-events: none }
.cb-square.last::before { background: var(--board-mark, #f2c94c); opacity: .45 }
.cb-square.picked::before { background: var(--board-mark, #f2c94c); opacity: .8 }
.cb-square.check::before { background: radial-gradient(var(--board-check, #d92d20) 30%, transparent 75%) }
.cb-square.target::after { content: ''; position: absolute; inset: 36%; border-radius: 50%; background: #14161f59; pointer-events: none }
.cb-square.target.full::after { inset: 4%; background: none; border: 4px solid #14161f59 }
.cb-square svg { position: absolute; inset: 6%; width: 88%; height: 88%; pointer-events: none }
.cb-square.own { cursor: grab }
.cb-square svg.held { z-index: 3; pointer-events: none; filter: drop-shadow(0 4px 4px #0005) }
.cb-choice { position: absolute; z-index: 4; width: 12.5%; display: flex; flex-direction: column; background: #fff; box-shadow: 0 2px 16px #0008 }
.cb-choice button { all: unset; aspect-ratio: 1; cursor: pointer; display: block; box-sizing: border-box; padding: 6% }
.cb-choice button:hover, .cb-choice button:focus-visible { background: var(--board-mark, #f2c94c) }
.cb-choice svg { display: block; width: 100% }
.cb-said { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%) }`;

// ---------------------------------------------------------------------------------------------------------------- 3. board

export class Board {
  constructor(element, { fen, flipped = false, canMove = () => true, onChange = () => {}, rules = chess } = {}) {
    if (!element) throw new Error('Board needs an element: new Board(document.querySelector("#board")). The one given is ' + element);
    Object.assign(this, { element, flipped, canMove, onChange, rules, picked: -1, focused: 52, held: null, choice: null });
    if (!document.getElementById('cb-style')) {
      document.head.insertAdjacentHTML('beforeend', `<style id="cb-style">${STYLE}</style>`);
    }
    element.classList.add('cb');
    this.squares = [];
    for (let y = 0; y < 8; y++) {
      const row = element.appendChild(document.createElement('div'));
      row.className = 'cb-row';
      row.setAttribute('role', 'row');
      for (let x = 0; x < 8; x++) {
        const cell = row.appendChild(document.createElement('div'));
        cell.setAttribute('role', 'gridcell');
        this.squares.push(cell);
      }
    }
    element.setAttribute('role', 'grid');
    if (!element.hasAttribute('aria-label')) element.setAttribute('aria-label', 'Chess board');
    this.said = document.createElement('div');
    this.said.className = 'cb-said';
    this.said.setAttribute('role', 'status');
    element.after(this.said);
    this.listeners = new AbortController();
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'keydown', 'click', 'focusin']) {
      element.addEventListener(type, event => this[type](event), { signal: this.listeners.signal });
    }
    this.load(fen ?? rules.start);
  }

  // --- the game: `past` is every position, `played` every move, and both are cut by undo

  get position() { return this.past.at(-1) }
  get turn() { return this.position.turn }
  get over() { return this.ended }
  get status() {
    const side = c => c === 'w' ? 'White' : 'Black';
    if (!this.over) return `${side(this.turn)} to move${this.rules.inCheck(this.position, this.turn) ? ', check' : ''}`;
    const { winner, reason } = this.over;
    return winner ? `${reason[0].toUpperCase()}${reason.slice(1)}, ${side(winner)} wins` : `Draw by ${reason}`;
  }
  fen() { return this.rules.write(this.position) }
  history() { return this.played.map(move => move.san) }
  moves() { return this.over ? [] : this.legal.map(move => this.told(move)) }
  told(move) {
    return { from: name(move.from), to: name(move.to), san: this.rules.san(this.position, move, this.legal), promotion: move.promotion, capture: move.capture };
  }
  toString() {
    const rows = [8, 7, 6, 5, 4, 3, 2, 1].map((n, y) => `${n}  ${this.position.board.slice(y * 8, y * 8 + 8).map(p => p ?? '.').join(' ')}`);
    return `${rows.join('\n')}\n   a b c d e f g h\n${this.status}`;
  }

  load(fen) {
    this.past = [this.rules.read(fen)];
    this.played = [];
    this.changed(null);
  }

  play(move, { slide = true } = {}) {
    const bare = s => s.replace(/[+#=]/g, '');
    const { from, to, promotion } = typeof move === 'string'
      ? { from: move.slice(0, 2), to: move.slice(2, 4), promotion: move[4]?.toLowerCase() } : move ?? {};
    const fits = m => name(m.from) === from && name(m.to) === to && m.promotion === (promotion || undefined);
    const found = this.over ? undefined : this.legal.find(fits)
      ?? (typeof move === 'string' && this.legal.find(m => bare(this.rules.san(this.position, m, this.legal)) === bare(move)));
    if (!found) {
      const near = this.moves().filter(m => m.from === from).map(m => m.san), text = typeof move === 'string' ? move : JSON.stringify(move);
      throw new Error(`Illegal move ${text}: ${this.status}. `
        + (near.length ? `From ${from}: ${near.join(', ')}` : `Legal moves: ${this.moves().map(m => m.san).join(', ') || 'none'}`));
    }
    const told = this.told(found);
    this.past.push(this.rules.after(this.position, found));
    this.played.push({ ...told, at: found });
    this.changed(told, slide && found);
    return told;
  }

  undo(n = 1) {
    n = Math.min(n, this.played.length);
    if (n > 0) {
      this.past.length -= n;
      this.played.length -= n;
      this.changed(null);
    }
    return n;
  }

  flip() { this.flipped = !this.flipped; this.letGo(); this.draw() }

  destroy() {
    this.listeners.abort();
    this.said.remove();
    this.element.replaceChildren();
    this.element.classList.remove('cb');
    this.element.removeAttribute('role');
  }

  changed(move, slide) {
    this.legal = this.rules.moves(this.position);
    this.ended = this.rules.outcome(this.position, this.past);
    this.letGo();
    this.draw();
    if (slide) this.slide(slide);
    if (move) this.said.textContent = `${move.san}. ${this.status}`;
    this.onChange(this, move);
  }

  // --- what is seen. draw() brings the page to the state, whatever was there before

  cell(i) { return this.squares[this.flipped ? 63 - i : i] }

  draw() {
    const { board } = this.position, last = this.played.at(-1)?.at;
    const targets = new Set(this.legal.filter(m => m.from === this.picked).map(m => m.to));
    const checked = this.rules.inCheck(this.position, this.turn) ? board.indexOf(paint('k', this.turn)) : -1;
    for (let i = 0; i < 64; i++) {
      const cell = this.cell(i), piece = board[i];
      if (cell.dataset.piece !== (piece ?? '')) {
        cell.innerHTML = piece ? pieceSvg(piece) : '';
        cell.dataset.piece = piece ?? '';
      }
      const marks = { dark: (i + (i >> 3)) % 2, last: last && (i === last.from || i === last.to), picked: i === this.picked,
        target: targets.has(i), full: piece, check: i === checked, own: this.mine(i) };
      cell.className = 'cb-square ' + Object.keys(marks).filter(mark => marks[mark]).join(' ');
      cell.dataset.square = name(i);
      cell.tabIndex = i === this.focused ? 0 : -1;
      cell.setAttribute('aria-label', `${name(i)}, ${nameOf(piece)}${targets.has(i) ? ', can move here' : ''}`);
      cell.setAttribute('aria-selected', i === this.picked);
    }
  }

  slide({ from, to }) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = this.cell(from).getBoundingClientRect(), b = this.cell(to).getBoundingClientRect();
    this.cell(to).firstElementChild?.animate?.(
      [{ transform: `translate(${a.x - b.x}px, ${a.y - b.y}px)`, zIndex: 2 }, { transform: 'none', zIndex: 2 }], { duration: 160, easing: 'ease-out' });
  }

  // --- the hand: mouse, finger and keys all end in press(i) or in attempt(from, to)

  mine(i) { return !this.over && colorOf(this.position.board[i]) === this.turn && !!this.canMove(this.turn, this) }

  pick(i) { this.picked = i; this.draw() }

  // A press on a square with nothing in the hand picks up, a second one puts down.
  press(i) {
    const from = this.picked;
    if (from >= 0 && from !== i && this.attempt(from, i)) return;
    this.pick(i !== from && this.mine(i) ? i : -1);
  }

  attempt(from, to, slide = true) {
    const found = this.legal.filter(m => m.from === from && m.to === to);
    if (!found.length || !this.mine(from)) return false;
    const go = promotion => this.play({ from: name(from), to: name(to), promotion }, { slide });
    if (found[0].promotion) this.ask(to, found.map(m => m.promotion), go);
    else go();
    return true;
  }

  ask(to, kinds, done) {
    this.letGo();
    const box = this.choice = document.createElement('div'), view = this.flipped ? 63 - to : to;
    box.className = 'cb-choice';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Promote to');
    box.style.cssText = `left: ${view % 8 * 12.5}%; ${view < 32 ? 'top' : 'bottom'}: 0`;
    // A tap that brought the pawn here ends in a click, and the list is now under the finger: only a press on the list counts.
    let pressed = false;
    box.onpointerdown = () => { pressed = true };
    for (const kind of kinds) {
      const button = box.appendChild(document.createElement('button'));
      button.type = 'button';
      button.setAttribute('aria-label', NAMES[kind]);
      button.innerHTML = pieceSvg(paint(kind, this.turn));
      button.onclick = event => { if (!event.detail || pressed) { this.letGo(); done(kind); this.focus(to) } };
    }
    this.element.append(box);
    this.pick(-1);
    box.firstChild.focus();
  }

  // Ends a drag, closes the choice of a promotion, empties the hand.
  letGo() {
    this.held?.piece?.classList.remove('held');
    this.held?.piece?.removeAttribute('style');
    this.held = null;
    this.choice?.remove();
    this.choice = null;
    this.picked = -1;
  }

  focus(i, ring) {
    this.focused = i;
    this.draw();
    this.cell(i).focus({ preventScroll: true, focusVisible: ring });
  }

  // Focus can arrive with no key and no pointer, from a screen reader. The keys act where it is.
  focusin(event) {
    const n = this.squares.indexOf(event.target), i = this.flipped ? 63 - n : n;
    if (n < 0 || i === this.focused) return;
    this.cell(this.focused).tabIndex = -1;
    this.cell(i).tabIndex = 0;
    this.focused = i;
  }

  under(event) {
    const box = this.element.getBoundingClientRect();
    const x = Math.floor((event.clientX - box.x) / box.width * 8), y = Math.floor((event.clientY - box.y) / box.height * 8);
    return x < 0 || x > 7 || y < 0 || y > 7 ? -1 : this.flipped ? 63 - y * 8 - x : y * 8 + x;
  }

  pointerdown(event) {
    if (event.button || !event.isPrimary || event.target.closest('.cb-choice')) return;
    event.preventDefault();
    if (this.choice) { this.letGo(); this.draw(); return }
    const i = this.under(event), again = this.picked === i;
    if (i < 0) return;
    this.focused = i;
    this.cell(i).focus({ preventScroll: true, focusVisible: false });
    if (!this.mine(i) || (this.picked >= 0 && !again && this.legal.some(m => m.from === this.picked && m.to === i))) {
      this.held = { from: -1, i };
      return;
    }
    this.pick(i);
    this.held = { from: i, again, x: event.clientX, y: event.clientY, piece: this.cell(i).firstElementChild };
    this.element.setPointerCapture(event.pointerId);
  }

  pointermove(event) {
    const held = this.held;
    if (!held?.piece || !event.isPrimary) return;
    if (!held.moved && Math.hypot(event.clientX - held.x, event.clientY - held.y) < 4) return;
    held.moved = true;
    held.piece.classList.add('held');
    const box = this.cell(held.from).getBoundingClientRect();
    held.piece.style.transform = `translate(${event.clientX - box.x - box.width / 2}px, ${event.clientY - box.y - box.height / 2}px)`;
  }

  pointerup(event) {
    const held = this.held, to = this.under(event);
    if (!held || !event.isPrimary) return;
    if (held.from < 0) { this.held = null; if (to === held.i) this.press(to); return }
    this.letGo();
    if (held.moved) { if (to < 0 || !this.attempt(held.from, to, false)) this.draw(); else if (!this.choice) this.focus(to, false) }
    else this.pick(held.again ? -1 : held.from);
  }

  pointercancel() { if (this.held) { this.letGo(); this.draw() } }

  // Only a screen reader sends a click with no pointer before it.
  click(event) {
    const i = this.squares.indexOf(event.target.closest('.cb-square'));
    if (event.detail === 0 && i >= 0) this.press(this.flipped ? 63 - i : i);
  }

  keydown(event) {
    const way = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[event.key];
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape' && (this.choice || this.picked >= 0)) {
      this.letGo();
      this.focus(this.focused);
    } else if (this.choice) {
      if (!way) return;
      const all = [...this.choice.children], now = all.indexOf(document.activeElement);
      all.at((now + (way[0] + way[1])) % all.length).focus();
    } else if (way) {
      const turn = this.flipped ? -1 : 1, to = step(this.focused, way[0] * turn, way[1] * turn);
      if (to >= 0) this.focus(to);
    } else if (event.key === 'Enter' || event.key === ' ') {
      if (!event.repeat) this.press(this.focused);
    } else return;
    event.preventDefault();
  }
}
