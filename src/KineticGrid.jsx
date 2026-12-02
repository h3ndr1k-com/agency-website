import { useCallback, useEffect, useRef } from 'react';

function cn(...inputs) {
    return inputs.filter(Boolean).join(' ');
}

const CELL_SIZE = 56;
const INFLUENCE_RADIUS = 260;
const MAX_WARP = 24;
const DOT_SPACING = 28;
const LERP_SPEED = 0.08;
const SETTLE_EPS = 0.25;
const POINTER_IDLE = -9000;

const LINE_BASE = { r: 255, g: 255, b: 255, a: 0.13 };
const NODE_BASE_RADIUS = 1.8;
const NODE_ACTIVE_RADIUS = 3.2;

/** CoreFix amber #F59E0B on near-black #0A0A0A */
const THEME = {
    bg: '#0A0A0A',
    lineActive: { r: 245, g: 158, b: 11, a: 0.9 },
    nodeActive: { r: 245, g: 158, b: 11, a: 1.0 },
    glow: '245,158,11',
    ripple: '245,180,60',
};

function lerpN(a, b, t) {
    return a + (b - a) * t;
}

function lerpColor(base, active, t) {
    const r = Math.round(lerpN(base.r, active.r, t));
    const g = Math.round(lerpN(base.g, active.g, t));
    const b = Math.round(lerpN(base.b, active.b, t));
    const a = lerpN(base.a, active.a, t);
    return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

function prefersReducedMotion() {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Section-scoped kinetic wireframe grid.
 * Absolute inset-0 canvas; mouse coords relative to the canvas;
 * RAF paused while offscreen; static grid when prefers-reduced-motion.
 */
export default function KineticGrid({ className = '' }) {
    const wrapRef = useRef(null);
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: -9999, y: -9999 });
    const targetMouseRef = useRef({ x: -9999, y: -9999 });
    const ripplesRef = useRef([]);
    const rafRef = useRef(0);
    const sizeRef = useRef({ w: 0, h: 0 });
    const visibleRef = useRef(false);
    const reduceRef = useRef(false);

    const getWarpedPoint = useCallback((gx, gy, col, row, mouse, ripples, cols, rows) => {
        const edgeMargin = 1.5;
        const colPin = Math.min(col / edgeMargin, (cols - 1 - col) / edgeMargin, 1);
        const rowPin = Math.min(row / edgeMargin, (rows - 1 - row) / edgeMargin, 1);
        const pinFactor = colPin * colPin * rowPin * rowPin;
        const dx = gx - mouse.x;
        const dy = gy - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const proximity = Math.max(0, 1 - dist / INFLUENCE_RADIUS) * pinFactor;
        let rx = 0;
        let ry = 0;
        for (const r of ripples) {
            const rdx = gx - r.x;
            const rdy = gy - r.y;
            const rdist = Math.sqrt(rdx * rdx + rdy * rdy);
            const waveWidth = 55;
            const diff = rdist - r.radius;
            if (Math.abs(diff) < waveWidth) {
                const strength = (1 - Math.abs(diff) / waveWidth) * r.opacity * 18 * pinFactor;
                const angle = Math.atan2(rdy, rdx);
                const sign = diff < 0 ? -1 : 1;
                rx += Math.cos(angle) * strength * sign * -1;
                ry += Math.sin(angle) * strength * sign * -1;
            }
        }
        if (dist < INFLUENCE_RADIUS && dist > 0 && pinFactor > 0) {
            const t = dist / INFLUENCE_RADIUS;
            const eased = t < 0.01 ? 0 : (1 - t) * (1 - t) * Math.min(1, dist / 60);
            const warpAmt = eased * MAX_WARP * pinFactor;
            const angle = Math.atan2(dy, dx);
            return {
                pt: {
                    x: gx - Math.cos(angle) * warpAmt + rx,
                    y: gy - Math.sin(angle) * warpAmt + ry,
                },
                proximity,
            };
        }
        return { pt: { x: gx + rx, y: gy + ry }, proximity };
    }, []);

    const draw = useCallback(
        (now, interactive) => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            const { w: W, h: H } = sizeRef.current;
            if (W < 1 || H < 1) return;

            const mouse = interactive ? mouseRef.current : { x: -9999, y: -9999 };
            const ripples = interactive ? ripplesRef.current : [];

            ctx.clearRect(0, 0, W, H);
            ctx.fillStyle = THEME.bg;
            ctx.fillRect(0, 0, W, H);

            ctx.fillStyle = 'rgba(255,255,255,0.05)';
            for (let x = DOT_SPACING / 2; x < W; x += DOT_SPACING) {
                for (let y = DOT_SPACING / 2; y < H; y += DOT_SPACING) {
                    ctx.beginPath();
                    ctx.arc(x, y, 0.7, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            if (interactive) {
                for (let i = ripples.length - 1; i >= 0; i--) {
                    const r = ripples[i];
                    const age = (now - r.born) / 1000;
                    r.radius = Math.max(0, age * 400);
                    r.opacity = Math.max(0, 1 - age * 1.2);
                    if (r.opacity <= 0) ripples.splice(i, 1);
                }
            }

            const cols = Math.max(2, Math.ceil(W / CELL_SIZE)) + 1;
            const rows = Math.max(2, Math.ceil(H / CELL_SIZE)) + 1;
            const cellW = W / (cols - 1);
            const cellH = H / (rows - 1);
            const pts = [];
            const prox = [];

            for (let row = 0; row < rows; row++) {
                pts[row] = [];
                prox[row] = [];
                for (let col = 0; col < cols; col++) {
                    if (interactive) {
                        const { pt, proximity } = getWarpedPoint(
                            col * cellW,
                            row * cellH,
                            col,
                            row,
                            mouse,
                            ripples,
                            cols,
                            rows,
                        );
                        pts[row][col] = pt;
                        prox[row][col] = proximity;
                    } else {
                        pts[row][col] = { x: col * cellW, y: row * cellH };
                        prox[row][col] = 0;
                    }
                }
            }

            const drawSeg = (p1, p2, pr1, pr2) => {
                const avg = (pr1 + pr2) / 2;
                const t = avg * avg * (3 - 2 * avg);
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = lerpColor(LINE_BASE, THEME.lineActive, t);
                ctx.lineWidth = lerpN(0.8, 1.5, t);
                ctx.stroke();
            };

            ctx.lineCap = 'butt';
            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols - 1; col++) {
                    drawSeg(pts[row][col], pts[row][col + 1], prox[row][col], prox[row][col + 1]);
                }
            }
            for (let col = 0; col < cols; col++) {
                for (let row = 0; row < rows - 1; row++) {
                    drawSeg(pts[row][col], pts[row + 1][col], prox[row][col], prox[row + 1][col]);
                }
            }

            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const p = pts[row][col];
                    const pr = prox[row][col];
                    const t = pr * pr * (3 - 2 * pr);
                    const r = lerpN(NODE_BASE_RADIUS, NODE_ACTIVE_RADIUS, t);
                    if (t > 0.3) {
                        const glowR = r + lerpN(0, 6, (t - 0.3) / 0.7);
                        const grd = ctx.createRadialGradient(p.x, p.y, r * 0.5, p.x, p.y, glowR);
                        grd.addColorStop(0, `rgba(${THEME.glow},${(t * 0.3).toFixed(3)})`);
                        grd.addColorStop(1, `rgba(${THEME.glow},0)`);
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
                        ctx.fillStyle = grd;
                        ctx.fill();
                    }
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
                    ctx.fillStyle = lerpColor({ r: 255, g: 255, b: 255, a: 0.2 }, THEME.nodeActive, t);
                    ctx.fill();
                }
            }

            if (interactive) {
                for (const r of ripples) {
                    const safeRadius = Math.max(0, r.radius);
                    ctx.beginPath();
                    ctx.arc(r.x, r.y, safeRadius, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(${THEME.ripple},${(r.opacity * 0.28).toFixed(3)})`;
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                }
            }
        },
        [getWarpedPoint],
    );

    const stopLoop = useCallback(() => {
        if (rafRef.current) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = 0;
        }
    }, []);

    const startLoop = useCallback(() => {
        if (rafRef.current || reduceRef.current || !visibleRef.current) return;
        const animate = (now) => {
            if (!visibleRef.current || reduceRef.current) {
                rafRef.current = 0;
                return;
            }
            const m = mouseRef.current;
            const t = targetMouseRef.current;
            m.x = lerpN(m.x, t.x, LERP_SPEED);
            m.y = lerpN(m.y, t.y, LERP_SPEED);
            const dx = t.x - m.x;
            const dy = t.y - m.y;
            if (dx * dx + dy * dy <= SETTLE_EPS) {
                m.x = t.x;
                m.y = t.y;
            }
            const pointerInside = t.x > POINTER_IDLE;
            const hasRipples = ripplesRef.current.length > 0;
            // A still pointer does not change the picture. Keep painting only while
            // the warp is catching up or a click ripple is alive, otherwise scroll
            // has to composite a full-section canvas on every frame.
            if (!pointerInside && !hasRipples) {
                draw(now, false);
                rafRef.current = 0;
                return;
            }
            draw(now, true);
            if (m.x === t.x && m.y === t.y && ripplesRef.current.length === 0) {
                rafRef.current = 0;
                return;
            }
            rafRef.current = requestAnimationFrame(animate);
        };
        rafRef.current = requestAnimationFrame(animate);
    }, [draw]);

    useEffect(() => {
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        if (!wrap || !canvas) return;

        reduceRef.current = prefersReducedMotion();

        const setSize = () => {
            const rect = wrap.getBoundingClientRect();
            const w = Math.max(1, Math.round(rect.width));
            const h = Math.max(1, Math.round(rect.height));
            const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            const ctx = canvas.getContext('2d');
            if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            sizeRef.current = { w, h };
            // Assigning canvas width clears the bitmap. With the loop stopped,
            // a resize of a settled grid would stay blank until the next pointer event.
            const onScreen = rect.bottom > -80 && rect.top < (window.innerHeight || 0) + 80;
            if (visibleRef.current || onScreen) {
                const showWarp =
                    !reduceRef.current &&
                    (targetMouseRef.current.x > POINTER_IDLE || ripplesRef.current.length > 0);
                draw(performance.now(), showWarp);
            }
        };

        setSize();
        const ro = new ResizeObserver(setSize);
        ro.observe(wrap);

        const localPoint = (e) => {
            const rect = canvas.getBoundingClientRect();
            return { x: e.clientX - rect.left, y: e.clientY - rect.top, rect };
        };

        const onMouseMove = (e) => {
            if (!visibleRef.current || reduceRef.current) return;
            const { x, y, rect } = localPoint(e);
            if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
                const busy = targetMouseRef.current.x > POINTER_IDLE || rafRef.current || ripplesRef.current.length > 0;
                if (!busy) return;
                targetMouseRef.current = { x: -9999, y: -9999 };
                mouseRef.current = { x: -9999, y: -9999 };
                if (ripplesRef.current.length === 0) {
                    stopLoop();
                    draw(performance.now(), false);
                    return;
                }
                startLoop();
                return;
            }
            if (mouseRef.current.x <= POINTER_IDLE) mouseRef.current = { x, y };
            const prev = targetMouseRef.current;
            if (prev.x === x && prev.y === y && !rafRef.current && ripplesRef.current.length === 0) return;
            targetMouseRef.current = { x, y };
            startLoop();
        };

        const onClick = (e) => {
            if (!visibleRef.current || reduceRef.current) return;
            const { x, y, rect } = localPoint(e);
            if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
                return;
            }
            ripplesRef.current.push({
                x,
                y,
                radius: 0,
                opacity: 1,
                born: performance.now(),
            });
            startLoop();
        };

        const onMotionChange = (e) => {
            reduceRef.current = e.matches;
            if (e.matches) {
                stopLoop();
                mouseRef.current = { x: -9999, y: -9999 };
                targetMouseRef.current = { x: -9999, y: -9999 };
                ripplesRef.current = [];
                draw(performance.now(), false);
            } else if (visibleRef.current) {
                startLoop();
            }
        };

        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (mq.addEventListener) mq.addEventListener('change', onMotionChange);
        else mq.addListener(onMotionChange);

        const io = new IntersectionObserver(
            ([entry]) => {
                visibleRef.current = entry.isIntersecting;
                if (entry.isIntersecting) {
                    const active =
                        !reduceRef.current &&
                        (targetMouseRef.current.x > POINTER_IDLE || ripplesRef.current.length > 0);
                    if (active) startLoop();
                    else draw(performance.now(), false);
                } else {
                    stopLoop();
                }
            },
            { rootMargin: '80px' },
        );
        io.observe(wrap);

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        window.addEventListener('click', onClick);

        return () => {
            ro.disconnect();
            io.disconnect();
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('click', onClick);
            if (mq.removeEventListener) mq.removeEventListener('change', onMotionChange);
            else mq.removeListener(onMotionChange);
            stopLoop();
        };
    }, [draw, startLoop, stopLoop]);

    return (
        <div
            ref={wrapRef}
            className={cn('absolute inset-0 z-0 pointer-events-none overflow-hidden', className)}
            aria-hidden="true"
        >
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        </div>
    );
}
