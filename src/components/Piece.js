const TYPES = 'prnbqk';
const COLORS = 'wb';

/** A piece on the board: its colour, its type and its image */
class Piece {
    constructor(color, type, src, opacity = 1) {
        this.color = color;
        this.type = type;
        this.check();
        this.id = this.getId();
        this.src = src;
        this.element = this.createElement(src, opacity);
    }

    getId() { return this.type + this.color; }

    getColor() { return this.color; }

    getType() { return this.type; }

    createElement(src = this.src, opacity = 1) {
        const element = document.createElement('img');
        element.className = 'piece';
        element.id = this.id;
        // The square says which piece it holds. An image with no alt is read by the name of its file
        element.alt = '';
        element.draggable = false;
        element.src = src;
        if (opacity !== 1) element.style.opacity = opacity;
        element.onerror = () => console.warn('Failed to load piece image:', element.src);
        return element;
    }

    visible() { if (this.element) this.element.style.opacity = ''; }

    invisible() { if (this.element) this.element.style.opacity = 0; }

    /**
     * Changes the picture
     * @param {string} newSrc - Address of the new image
     */
    updateSrc(newSrc) {
        this.src = newSrc;
        if (this.element) this.element.src = newSrc;
    }

    /** Takes the image off the page */
    destroy() {
        if (!this.element) return;
        this.element.onerror = null;
        this.element.remove();
        this.element = null;
    }

    check() {
        if (!this.type || !TYPES.includes(this.type)) throw new Error('Invalid piece type');
        if (!this.color || !COLORS.includes(this.color)) throw new Error('Invalid piece color');
    }
}

export default Piece;
