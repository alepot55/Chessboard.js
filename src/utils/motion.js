/**
 * How the pieces move, as keyframes.
 *
 * A piece is put on its square first and the movement is only drawn: each set of frames starts away from the
 * square and ends on it. So the page is right at any moment, and a movement can be cut short with no repair.
 * @module utils/motion
 */

const DECELERATE = 'cubic-bezier(0.33, 1, 0.68, 1)';
const ACCELERATE = 'cubic-bezier(0.32, 0, 0.67, 0)';
const SPRING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

const EASINGS = {
    ease: DECELERATE,
    linear: 'linear',
    'ease-in': ACCELERATE,
    'ease-out': DECELERATE,
    'ease-in-out': 'cubic-bezier(0.65, 0, 0.35, 1)'
};

/** Slow at both ends, for the curves whose height is in the frames */
const smooth = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function curve(dx, dy, steps, height, scale) {
    return Array.from({ length: steps + 1 }, (_, i) => {
        const t = i / steps;
        const left = 1 - smooth(t);
        return { transform: `translate(${dx * left}px, ${dy * left - height(t)}px) scale(${1 + scale(t)})` };
    });
}

/**
 * The way to a square
 * @param {string} style - slide, arc, hop, fade
 * @param {number} dx - Where the piece comes from, in pixels to the right of its square
 * @param {number} dy - The same, downwards
 * @param {{ easing: string, arcHeight: number }} options
 * @returns {{ frames: Object[], easing: string }}
 */
export function travel(style, dx, dy, { easing = 'ease', arcHeight = 0.3 } = {}) {
    const from = `translate(${dx}px, ${dy}px)`;
    const lift = Math.hypot(dx, dy) * arcHeight;
    switch (style) {
        case 'arc':
            return { frames: curve(dx, dy, 10, (t) => lift * 4 * t * (1 - t), () => 0), easing: 'linear' };
        case 'hop':
            return {
                frames: curve(dx, dy, 12, (t) => lift * 1.2 * Math.sin(t * Math.PI), (t) => 0.03 * Math.sin(t * Math.PI)),
                easing: DECELERATE
            };
        case 'fade':
            return {
                frames: [
                    { transform: from, opacity: 1, offset: 0 },
                    { transform: `${from} scale(0.95)`, opacity: 0, offset: 0.5 },
                    { transform: 'scale(0.95)', opacity: 0, offset: 0.5 },
                    { transform: 'none', opacity: 1, offset: 1 }
                ],
                easing: 'linear'
            };
        default:
            return { frames: [{ transform: from }, { transform: 'none' }], easing: EASINGS[easing] || DECELERATE };
    }
}

/** A piece that enters the board */
export const APPEAR = {
    fade: { frames: [{ opacity: 0, transform: 'scale(0.95)' }, { opacity: 1, transform: 'none' }], easing: DECELERATE },
    pulse: {
        frames: [
            { opacity: 0, transform: 'scale(0.6)', offset: 0 },
            { opacity: 1, transform: 'scale(1.12)', offset: 0.3 },
            { opacity: 1, transform: 'scale(0.92)', offset: 0.55 },
            { opacity: 1, transform: 'scale(1.06)', offset: 0.8 },
            { opacity: 1, transform: 'scale(1)', offset: 1 }
        ],
        easing: DECELERATE
    },
    pop: {
        frames: [
            { opacity: 0, transform: 'scale(0)', offset: 0 },
            { opacity: 1, transform: 'scale(1.15)', offset: 0.6 },
            { opacity: 1, transform: 'scale(1)', offset: 1 }
        ],
        easing: SPRING
    },
    drop: {
        frames: [
            { opacity: 0, transform: 'translateY(-15px) scale(0.95)', offset: 0 },
            { opacity: 1, transform: 'translateY(3px) scale(1.02)', offset: 0.5 },
            { opacity: 1, transform: 'translateY(-1px)', offset: 0.75 },
            { opacity: 1, transform: 'none', offset: 1 }
        ],
        easing: DECELERATE
    }
};

/** A piece that leaves it */
export const LEAVE = {
    fade: { frames: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.9)' }], easing: DECELERATE },
    shrink: {
        frames: [
            { opacity: 1, transform: 'scale(1)', offset: 0 },
            { opacity: 0.6, transform: 'scale(0.7)', offset: 0.6 },
            { opacity: 0, transform: 'scale(0)', offset: 1 }
        ],
        easing: ACCELERATE
    },
    explode: {
        frames: [
            { opacity: 1, transform: 'scale(1)', offset: 0 },
            { opacity: 0.5, transform: 'scale(1.15)', offset: 0.5 },
            { opacity: 0, transform: 'scale(1.25)', offset: 1 }
        ],
        easing: DECELERATE
    }
};

/** What a piece does once it has arrived */
export const LAND = {
    bounce: {
        frames: [{ transform: 'none' }, { transform: 'translateY(-5px)', offset: 0.4 }, { transform: 'none' }],
        easing: DECELERATE
    },
    pulse: { frames: [{ transform: 'none' }, { transform: 'scale(1.08)' }, { transform: 'none' }], easing: SPRING },
    settle: { frames: [{ transform: 'scale(1.02)' }, { transform: 'none' }], easing: DECELERATE }
};

/**
 * Plays some frames on an element. Where there are none to play, in jsdom for one, nothing happens
 * @param {HTMLElement} element
 * @param {{ frames: Object[], easing: string }} motion
 * @param {number} duration
 * @param {number} [delay]
 * @param {'backwards'|'both'} [fill] - 'both' for a piece that must stay out of sight at the end
 * @returns {Animation|null}
 */
export function play(element, motion, duration, delay = 0, fill = 'backwards') {
    if (!motion || duration <= 0 || !element.animate) return null;
    return element.animate(motion.frames, { duration, delay, easing: motion.easing, fill });
}

/** The visitor asked the system for less motion */
export function prefersStillness() {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
