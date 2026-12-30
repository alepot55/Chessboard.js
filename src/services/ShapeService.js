/**
 * Arrows and circles over the board
 * @module services/ShapeService
 * @since 2.5.0
 */

const SVG = 'http://www.w3.org/2000/svg';
const NAMED = { green: '#15781b', red: '#b3261e', blue: '#1f5fbf', yellow: '#d08700' };

const make = (name, attributes) => {
    const element = document.createElementNS(SVG, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
};

export class ShapeService {
    /**
     * @param {BoardService} boardService
     */
    constructor(boardService) {
        this.boardService = boardService;
        this._shapes = [];
        this._layer = null;
    }

    /** @returns {{ from: string, to?: string, color: string }[]} */
    get() { return this._shapes.map((shape) => ({ ...shape })); }

    /**
     * @param {{ from: string, to?: string, color?: string }[]} shapes - Without `to`, or with the same square, a circle
     */
    set(shapes) {
        if (!Array.isArray(shapes)) throw new Error('[shapes] A list is needed');
        this._shapes = shapes.map(({ from, to, color = 'green' }) => {
            [from, to].forEach((id) => {
                if (id !== undefined && !this.boardService.getSquare(id)) throw new Error(`[shapes] Invalid square: ${id}`);
            });
            if (!from) throw new Error('[shapes] A shape needs a square to start from');
            return to && to !== from ? { from, to, color } : { from, color };
        });
        this.draw();
    }

    /** Adds a shape, or takes it off when it is already there */
    toggle(shape) {
        const same = (one) => one.from === shape.from && (one.to || one.from) === (shape.to || shape.from);
        const old = this._shapes.find(same);
        const rest = this._shapes.filter((one) => !same(one));
        this.set(old && old.color === shape.color ? rest : [...rest, shape]);
    }

    /**
     * @param {Object} [preview] - A shape still under the hand
     */
    draw(preview) {
        const board = this.boardService.element;
        const shapes = preview ? [...this._shapes, preview] : this._shapes;
        this._layer?.remove();
        this._layer = null;
        if (!board || !shapes.length) return;
        const turned = board.classList.contains('flipped');
        const centre = (id) => {
            const { row, col } = this.boardService.getSquare(id);
            return turned ? [8.5 - col, row - 0.5] : [col - 0.5, 8.5 - row];
        };
        this._layer = make('svg', { class: 'shapes', viewBox: '0 0 8 8', 'aria-hidden': 'true' });
        shapes.forEach((shape) => this._layer.appendChild(this._figure(shape, centre)));
        board.appendChild(this._layer);
    }

    _figure({ from, to, color = 'green' }, centre) {
        const paint = NAMED[color] || color;
        const [x, y] = centre(from);
        if (!to || to === from) {
            return make('circle', { cx: x, cy: y, r: 0.45, fill: 'none', stroke: paint, 'stroke-width': 0.07 });
        }
        const [toX, toY] = centre(to);
        const length = Math.hypot(toX - x, toY - y);
        const angle = (Math.atan2(toY - y, toX - x) * 180) / Math.PI;
        // Drawn to the right from the first square, then turned
        const tip = length - 0.1;
        const neck = tip - 0.4;
        return make('path', {
            d: `M0.2-0.08H${neck}V-0.22L${tip} 0L${neck} 0.22V0.08H0.2Z`,
            transform: `translate(${x} ${y}) rotate(${angle})`,
            fill: paint
        });
    }

    destroy() {
        this._layer?.remove();
        this._layer = null;
        this._shapes = [];
    }
}
