'use client';
import { useEffect, useRef } from 'react';

// Press and drag anywhere to scribble with the pencil. Strokes fade a second after you lift it.
// Mouse and pen only (touch keeps scrolling). Links, buttons, form fields and text stay usable.

type Point = { x: number; y: number }; // document coordinates, so strokes stay on the content while scrolling
type Stroke = { points: Point[]; color: string; width: number; endedAt: number | null };

const HOLD = 900, FADE = 700; // ms visible after release, then fade length
const INTERACTIVE = 'a,button,input,textarea,select,label,summary,video,[role=button],[contenteditable=""],[contenteditable=true],[data-no-scribble]';

function overText(x: number, y: number) {
  const doc = document as Document & { caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null };
  let node: Node | null = null, offset = 0;
  if (doc.caretPositionFromPoint) { const p = doc.caretPositionFromPoint(x, y); if (p) { node = p.offsetNode; offset = p.offset; } }
  else if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (r) { node = r.startContainer; offset = r.startOffset; } }
  if (!node || node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) return false;
  const range = document.createRange();
  const len = node.textContent.length;
  range.setStart(node, Math.max(0, Math.min(offset, len - 1)));
  range.setEnd(node, Math.min(len, Math.max(offset, 0) + 1));
  return [...range.getClientRects()].some(r => x >= r.left - 2 && x <= r.right + 2 && y >= r.top - 2 && y <= r.bottom + 2);
}

function inkFor(el: Element | null) {
  // Light graphite on dark chapters, dark graphite everywhere else.
  for (let n = el; n; n = n.parentElement) {
    const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
    if (!m) continue;
    const [r, g, b, a = 1] = m.map(Number);
    if (a < .5) continue;
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return lum < .5 ? 'rgba(246,240,226,.92)' : 'rgba(38,35,31,.88)';
  }
  return 'rgba(38,35,31,.88)';
}

export function Scribble() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const strokes: Stroke[] = [];
    let active: Stroke | null = null, pending: { x: number; y: number; target: Element } | null = null, frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); schedule();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const render = (now: number) => {
      frame = 0;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const sx = scrollX, sy = scrollY;
      for (let i = strokes.length - 1; i >= 0; i--) {
        const s = strokes[i];
        let alpha = 1;
        if (s.endedAt !== null) {
          const t = now - s.endedAt - HOLD;
          if (t > 0) alpha = reduced.matches ? 0 : 1 - t / FADE;
          if (alpha <= 0) { strokes.splice(i, 1); continue; }
        }
        const pts = s.points; if (pts.length < 2) continue;
        ctx.globalAlpha = alpha; ctx.strokeStyle = s.color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        // main line, smoothed through midpoints
        ctx.lineWidth = s.width;
        ctx.beginPath(); ctx.moveTo(pts[0].x - sx, pts[0].y - sy);
        for (let j = 1; j < pts.length - 1; j++) {
          const mx = (pts[j].x + pts[j + 1].x) / 2, my = (pts[j].y + pts[j + 1].y) / 2;
          ctx.quadraticCurveTo(pts[j].x - sx, pts[j].y - sy, mx - sx, my - sy);
        }
        ctx.lineTo(pts[pts.length - 1].x - sx, pts[pts.length - 1].y - sy); ctx.stroke();
        // a lighter, slightly offset second pass gives the graphite grain
        ctx.globalAlpha = alpha * .35; ctx.lineWidth = s.width * .55;
        ctx.beginPath();
        pts.forEach((p, j) => {
          const o = ((j * 7) % 3 - 1) * .7;
          if (j) ctx.lineTo(p.x - sx + o, p.y - sy - o); else ctx.moveTo(p.x - sx + o, p.y - sy - o);
        });
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (strokes.length) schedule();
    };

    const down = (e: PointerEvent) => {
      if (e.button !== 0 || e.pointerType === 'touch' || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const target = e.target as Element;
      if (target.closest(INTERACTIVE) || overText(e.clientX, e.clientY) || getSelection()?.toString()) return;
      e.preventDefault(); // no text selection or image dragging from empty space
      pending = { x: e.clientX, y: e.clientY, target };
    };
    const move = (e: PointerEvent) => {
      if (pending && !active) {
        if (Math.hypot(e.clientX - pending.x, e.clientY - pending.y) < 4) return; // a plain click never draws
        active = { points: [{ x: pending.x + scrollX, y: pending.y + scrollY }], color: inkFor(pending.target), width: 2.4, endedAt: null };
        strokes.push(active);
        document.documentElement.dataset.scribbled = '';
      }
      if (!active) return;
      const events = e.getCoalescedEvents?.() ?? [e];
      for (const c of events) active.points.push({ x: c.clientX + scrollX, y: c.clientY + scrollY });
      schedule();
    };
    const up = () => {
      pending = null;
      if (active) { active.endedAt = performance.now(); active = null; schedule(); }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('blur', up);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('blur', up);
    };
  }, []);
  return <canvas ref={canvasRef} aria-hidden="true" style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 85 }} />;
}
