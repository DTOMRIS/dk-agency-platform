'use client';
/**
 * TASK-0578: crystal snowfall over public pages (owner: "kar olsun, yuvarlak değil, sayfayı ağırlaştırmasın").
 * Light by design: one fixed canvas, three six-armed flake sprites drawn once, ~22 flakes on phones and
 * ~45 on desktop, DPR capped at 1.5, paused in hidden tabs, off for prefers-reduced-motion.
 * Loaded only through LazyWinterSnow (no SSR, after the page is idle), so it never touches LCP.
 */
import { useEffect, useRef } from 'react';

type Flake = { x: number; y: number; size: number; speed: number; sway: number; phase: number; spin: number; alpha: number; kind: number };

/** Six-armed crystal: white core with a thin icy-blue edge so it reads on the cream (#F6F1E9) background. */
function crystalSprite(kind: number) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext('2d');
  if (!ctx) return sprite;
  ctx.translate(32, 32);
  ctx.lineCap = 'round';
  const arm = () => {
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(0, -27);
    if (kind === 0) { // fern: two pairs of side branches
      ctx.moveTo(0, -11); ctx.lineTo(-7, -17); ctx.moveTo(0, -11); ctx.lineTo(7, -17);
      ctx.moveTo(0, -19); ctx.lineTo(-5, -24); ctx.moveTo(0, -19); ctx.lineTo(5, -24);
    } else if (kind === 1) { // arrow tips
      ctx.moveTo(-6, -21); ctx.lineTo(0, -15); ctx.lineTo(6, -21);
    } else { // plate: short bar across each arm
      ctx.moveTo(-5, -16); ctx.lineTo(5, -16);
    }
    ctx.stroke();
  };
  // TASK-0579: the grey outline read as grey snow (owner: «kar gri»). Now: a thin icy-blue edge with a soft
  // blue glow, then a white core — white snow that still shows on the cream background.
  ctx.shadowColor = 'rgba(80,160,225,0.55)';
  ctx.shadowBlur = 4;
  for (const [color, width] of [['#a9d8f5', 3.6], ['#ffffff', 2.2]] as const) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    for (let i = 0; i < 6; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 3); arm(); ctx.restore(); }
    ctx.shadowBlur = 0;
  }
  return sprite;
}

export default function WinterSnow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const sprites = [0, 1, 2].map(crystalSprite);
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let previous = 0;
    let elapsed = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 768 ? 22 : 45;
      flakes = Array.from({ length: count }, (_, i) => {
        const depth = i % 3; // 0 far, 2 near
        return {
          x: Math.random() * width, y: Math.random() * height,
          size: 13 + depth * 7 + Math.random() * 4, speed: 14 + depth * 10 + Math.random() * 6,
          sway: 6 + depth * 3, phase: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.6, alpha: 0.55 + depth * 0.12, kind: i % 3, // TASK-0579: lighter so text under a flake stays readable
        };
      });
    };

    const draw = (time: number) => {
      const delta = previous ? Math.min((time - previous) / 1000, 0.05) : 0;
      previous = time;
      elapsed += delta;
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speed * delta;
        f.x += Math.sin(elapsed * 0.6 + f.phase) * f.sway * delta;
        if (f.y > height + f.size) { f.y = -f.size; f.x = Math.random() * width; }
        ctx.globalAlpha = f.alpha;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.phase + elapsed * f.spin);
        ctx.drawImage(sprites[f.kind], -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    resize();
    sync();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" data-winter-snow className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
