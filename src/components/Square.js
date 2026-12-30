const FILES = 'abcdefgh';

/** One of the 64 squares: its element, its piece and its marks */
class Square {
    constructor(row, col) {
        this.row = row;
        this.col = col;
        this.id = this.getId();
        this.piece = null;
        this._hint = null;
        this._cover = null;
        this._choice = null;
        this.element = this.createElement();
    }

    getId() { return FILES[this.col - 1] + this.row; }

    isWhite() { return (this.row + this.col) % 2 !== 0; } // a1, 1 + 1, is dark

    createElement() {
        const element = document.createElement('div');
        element.id = this.id;
        element.className = `square ${this.isWhite() ? 'whiteSquare' : 'blackSquare'}`;
        element.dataset.square = this.id;
        // The coordinates are drawn from these, on the two edges of each side
        if (this.row === 1 || this.row === 8) element.dataset.file = FILES[this.col - 1];
        if (this.col === 1 || this.col === 8) element.dataset.rank = this.row;
        return element;
    }

    getElement() { return this.element; }

    getBoundingClientRect() { return this.element.getBoundingClientRect(); }

    addEventListener(event, callback) { this.element.addEventListener(event, callback); }

    // --- The piece ---

    getPiece() { return this.piece; }

    hasPiece() { return this.piece !== null; }

    getColor() { return this.piece ? this.piece.getColor() : null; }

    /**
     * Puts a piece here, in place of the one there was
     * @param {Piece} piece
     */
    putPiece(piece) {
        if (this.piece && this.piece !== piece) this.removePiece();
        this.piece = piece;
        if (piece?.element) this.element.appendChild(piece.element);
    }

    replacePiece(piece) { this.putPiece(piece); }

    /**
     * Lets go of the piece
     * @param {boolean} [preserve=false] - Keep its image: it is going somewhere else
     */
    removePiece(preserve = false) {
        if (!preserve) this.piece?.destroy();
        this.piece = null;
        return null;
    }

    /** Takes away the piece and any image left behind */
    forceRemoveAllPieces() {
        this.removePiece();
        this.element.querySelectorAll('img.piece').forEach((image) => image.parentNode === this.element && image.remove());
    }

    // --- The marks ---

    _put(className) {
        const element = document.createElement('div');
        element.className = className;
        this.element.appendChild(element);
        return element;
    }

    putHint(catchable) {
        this._hint ??= this._put(catchable ? 'hint catchable' : 'hint');
    }

    removeHint() {
        this._hint?.remove();
        this._hint = null;
    }

    hasHint() { return this._hint !== null; }

    select() { this.element.classList.add(this.isWhite() ? 'selectedSquareWhite' : 'selectedSquareBlack'); }

    deselect() { this.element.classList.remove('selectedSquareWhite', 'selectedSquareBlack'); }

    moved() { this.element.classList.add(this.isWhite() ? 'movedSquareWhite' : 'movedSquareBlack'); }

    unmoved() { this.element.classList.remove('movedSquareWhite', 'movedSquareBlack'); }

    premoved() { this.element.classList.add('premoved'); }

    unpremoved() { this.element.classList.remove('premoved'); }

    checked() { this.element.classList.add('checkedSquare'); }

    unchecked() { this.element.classList.remove('checkedSquare'); }

    highlight() { this.element.classList.add('highlighted'); }

    dehighlight() { this.element.classList.remove('highlighted'); }

    // --- Promotion ---

    putCover(callback) {
        this.removeCover();
        this._cover = this._put('square cover');
        this._cover.addEventListener('click', (event) => {
            event.stopPropagation();
            callback();
        });
    }

    removeCover() {
        this._cover?.remove();
        this._cover = null;
    }

    putPromotion(src, callback) {
        this.removePromotion();
        this._choice = this._put('square choice');
        const image = document.createElement('img');
        image.className = 'piece choicable';
        image.alt = '';
        image.draggable = false;
        image.src = src;
        this._choice.appendChild(image);
        this._choice.addEventListener('click', (event) => {
            event.stopPropagation();
            callback();
        });
    }

    hasPromotion() { return this._choice !== null; }

    removePromotion() {
        this._choice?.remove();
        this._choice = null;
    }

    destroy() {
        this.removePiece();
        this.element.remove();
    }

    check() {
        if (this.row < 1 || this.row > 8) throw new Error('Invalid square: row is out of bounds');
        if (this.col < 1 || this.col > 8) throw new Error('Invalid square: col is out of bounds');
    }
}

export default Square;
