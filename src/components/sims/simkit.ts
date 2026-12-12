// Shared runtime for Zenta simulators built with SimShell.astro (see SIMULATORS.md).
export type Pt = { x: number; y: number };
export type Stat = { v: string; bad?: boolean };
export interface SimDef {
  W: number; H: number;
  /** Recompute from the inputs and go back to time 0. */
  reset(): void;
  /** Optional: jump to the end state (shown when the inputs change while paused). */
  finish?(): void;
  /** Advance the animation by dt seconds of real time (already multiplied by speed). Return true when the run has ended. */
  advance(dt: number): boolean;
  /** Seconds of real time one Step click advances. */
  stepSize: number;
  draw(ctx: CanvasRenderingContext2D, tAnim: number): void;
  clock(): string;
  /** Readouts; return null for a stat that is not known yet. */
  stats(): Record<string, Stat | null>;
  challenge?: { setup(): void; check(): boolean[] | null; labels: string[] };
  drag?: { hit(p: Pt): boolean; move(p: Pt): void; end(): void };
  /** Start playing automatically when first scrolled into view. */
  autoplay?: boolean;
}

export function runSim(root: HTMLElement, def: SimDef) {
  const cv = root.querySelector('canvas')!;
  const ctx = cv.getContext('2d')!;
  const $ = (id: string) => root.querySelector<HTMLInputElement>('#' + id)!;
  let playing = false, done = false, last = 0, tAnim = 0, challenge = false, dragging = false;
  const playBtn = root.querySelector<HTMLButtonElement>('.t-play')!;
  const speed = root.querySelector<HTMLSelectElement>('.t-speed')!;
  const setPlay = (p: boolean) => { playing = p; playBtn.textContent = p ? '⏸' : '▶'; };

  const outs = () => root.querySelectorAll<HTMLOutputElement>('output[data-o]').forEach((o) => {
    const el = $(o.dataset.o!); o.textContent = el.tagName === 'SELECT' ? (el as unknown as HTMLSelectElement).selectedOptions[0].text.split(' (')[0] : el.value;
  });
  const render = () => {
    def.draw(ctx, tAnim);
    root.querySelector('.zsim-clock')!.textContent = def.clock();
    const st = def.stats();
    for (const [k, s] of Object.entries(st)) {
      const e = root.querySelector(`[data-stat="${k}"]`); if (!e) continue;
      e.textContent = s ? s.v : '…'; e.classList.toggle('bad', !!s?.bad);
    }
    if (challenge && def.challenge) {
      const r = def.challenge.check(), el = root.querySelector('.goalres')!;
      el.innerHTML = !r ? '' : r.every(Boolean) ? '<em class="win">✓ Solved! Well done.</em>'
        : `<em>${r.map((ok, i) => `${ok ? '✓' : '✗'} ${def.challenge!.labels[i]}`).join(' · ')}</em>`;
    }
  };
  const restart = (play = true) => {
    def.reset();
    if (!play && def.finish) { def.finish(); done = true; } else done = false;
    setPlay(play); render();
  };

  function tick(ts: number) {
    const dt = last ? Math.min(0.1, (ts - last) / 1000) : 0; last = ts;
    tAnim += dt;
    if (playing && !done && def.advance(dt * +speed.value)) { done = true; setPlay(false); }
    render(); requestAnimationFrame(tick);
  }

  root.querySelectorAll('.zsim-ctrl input, .zsim-ctrl select').forEach((el) => el.addEventListener('input', () => {
    outs(); root.querySelectorAll('.zsim-presets button[data-set]').forEach((b) => b.classList.remove('on')); restart(playing);
  }));
  root.querySelectorAll<HTMLButtonElement>('.zsim-presets button[data-set]').forEach((b) => b.addEventListener('click', () => {
    if (challenge) return;
    for (const [k, v] of Object.entries(JSON.parse(b.dataset.set!))) { const el = $(k); if (el.type === 'checkbox') el.checked = !!v; else el.value = String(v); }
    root.querySelectorAll('.zsim-presets button[data-set]').forEach((x) => x.classList.remove('on')); b.classList.add('on'); outs(); restart(true);
  }));
  playBtn.addEventListener('click', () => { if (done) restart(true); else setPlay(!playing); });
  root.querySelector('.t-reset')!.addEventListener('click', () => { def.reset(); done = false; setPlay(false); render(); });
  root.querySelector('.t-step')!.addEventListener('click', () => { setPlay(false); if (!done && def.advance(def.stepSize)) done = true; render(); });
  root.querySelector('.chal')!.addEventListener('click', (e) => {
    if (!def.challenge) return;
    challenge = !challenge; (e.currentTarget as HTMLElement).classList.toggle('on', challenge);
    root.querySelector<HTMLElement>('.zsim-goal')!.hidden = !challenge;
    root.querySelectorAll<HTMLButtonElement>('.zsim-presets button[data-set]').forEach((b) => { b.disabled = challenge; b.classList.remove('on'); });
    if (challenge) def.challenge.setup();
    outs(); restart(false);
  });
  root.querySelector('.fs')!.addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else root.requestFullscreen?.(); });

  if (def.drag) {
    const d = def.drag;
    const toCanvas = (e: PointerEvent): Pt => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * def.W, y: ((e.clientY - r.top) / r.height) * def.H }; };
    cv.addEventListener('pointerdown', (e) => { if (d.hit(toCanvas(e))) { dragging = true; cv.setPointerCapture(e.pointerId); e.preventDefault(); } });
    cv.addEventListener('pointermove', (e) => {
      const p = toCanvas(e); cv.style.cursor = dragging || d.hit(p) ? 'grab' : 'default';
      if (dragging) { d.move(p); outs(); root.querySelectorAll('.zsim-presets button[data-set]').forEach((b) => b.classList.remove('on')); render(); }
    });
    cv.addEventListener('pointerup', () => { if (dragging) { dragging = false; d.end(); outs(); render(); } });
    cv.style.touchAction = 'none';
  }

  outs(); def.reset(); render();
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { if (def.autoplay !== false) setPlay(true); requestAnimationFrame(tick); o.disconnect(); } }).observe(cv);
  return { outs, render, restart };
}

/** Small drawing helpers shared by the simulators. */
export const font = (px: number, w = 700) => `${w} ${px}px "Open Sans Variable", Arial, sans-serif`;
export function axes(ctx: CanvasRenderingContext2D, x0: number, y0: number, w: number, h: number, xt: number[], yt: number[], fx: (v: number) => string, fy: (v: number) => string, xl: string, yl: string) {
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.font = font(17, 600); ctx.fillStyle = '#9fb3c8';
  const [xa, xb] = [xt[0], xt[xt.length - 1]], [ya, yb] = [yt[0], yt[yt.length - 1]];
  const X = (v: number) => x0 + ((v - xa) / (xb - xa)) * w, Y = (v: number) => y0 + h - ((v - ya) / (yb - ya)) * h;
  for (const v of yt) { ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + w, Y(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(fy(v), x0 - 8, Y(v) + 6); }
  for (const v of xt) { ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y0 + h); ctx.stroke(); ctx.textAlign = 'center'; ctx.fillText(fx(v), X(v), y0 + h + 24); }
  ctx.fillStyle = '#c9d6e3'; ctx.font = font(16); ctx.textAlign = 'center'; ctx.fillText(xl, x0 + w / 2, y0 + h + 46);
  ctx.save(); ctx.translate(x0 - 50, y0 + h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore();
  return { X, Y };
}
export function curve(ctx: CanvasRenderingContext2D, pts: Pt[], color: string, w = 3, dash: number[] = [], glow = 0) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.setLineDash(dash); if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke(); ctx.restore();
}
export function dot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, ring = false) {
  ctx.save(); ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  if (ring) { ctx.shadowBlur = 0; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); } ctx.restore();
}
export function panel(ctx: CanvasRenderingContext2D, W: number, H: number, split: number) {
  ctx.fillStyle = '#0e2c50'; ctx.fillRect(0, 0, split, H); ctx.fillStyle = '#0b2545'; ctx.fillRect(split, 0, W - split, H);
}
export function label(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color = '#c9d6e3', px = 18, align: CanvasTextAlign = 'left') {
  ctx.font = font(px); ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(text, x, y);
}
