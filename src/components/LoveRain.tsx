import { useEffect, useRef, useState } from 'react';

const NOTES = ['بحبك يا جني', 'إنتي أحلى صدفة', 'ضحكتك بتنوّر يومي', 'مستني ٢٧ / ٧', 'قلبي معاكي', 'إنتي أماني'];
const COLORS = ['#E0456B', '#96223E', '#7A1830', '#F08BA0', '#E7CEA0'];

interface Drop { x: number; y: number; vx: number; vy: number; s: number; a: number; spin: number; color: string; heart: boolean; extra: boolean }

const make = (x: number, y: number, extra = false): Drop => ({
  x, y, extra,
  vx: (Math.random() - 0.5) * (extra ? 220 : 24),
  vy: extra ? -80 - Math.random() * 180 : 35 + Math.random() * 55,
  s: 7 + Math.random() * 9,
  a: Math.random() * 6.28,
  spin: (Math.random() - 0.5) * 2.4,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
  heart: Math.random() < 0.5,
});

export function LoveRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const drops = useRef<Drop[]>([]);
  const [on, setOn] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [note, setNote] = useState('');

  const shower = () => {
    setOn(true);
    for (let i = 0; i < 60; i++) drops.current.push({ ...make(Math.random() * innerWidth, -Math.random() * innerHeight * 0.7), extra: true, heart: true });
  };

  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(''), 1800);
    return () => clearTimeout(t);
  }, [note]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const resize = () => {
      const d = Math.min(devicePixelRatio, 2);
      canvas.width = innerWidth * d;
      canvas.height = innerHeight * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    resize();
    if (!on) { drops.current = []; return; }
    drops.current = Array.from({ length: 34 }, () => make(Math.random() * innerWidth, Math.random() * innerHeight));

    let wind = 0, last = performance.now(), frame = 0;
    const move = (e: PointerEvent) => { wind = (e.clientX / innerWidth - 0.5) * 70; };
    const tap = (e: PointerEvent) => {
      const hit = drops.current.findIndex((p) => p.heart && Math.hypot(p.x - e.clientX, p.y - e.clientY) < p.s + 14);
      if (hit >= 0) {
        setNote(NOTES[Math.floor(Math.random() * NOTES.length)]);
        drops.current[hit] = make(Math.random() * innerWidth, -20);
      }
      for (let i = 0; i < 7; i++) drops.current.push(make(e.clientX, e.clientY, true));
      if (drops.current.length > 220) drops.current.splice(34, drops.current.length - 220);
    };
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      drops.current = drops.current.filter((p) => !p.extra || p.y < innerHeight + 30);
      for (const p of drops.current) {
        p.a += p.spin * dt;
        if (p.extra) p.vy = Math.min(p.vy + 220 * dt, 150);
        p.x += (p.vx + wind + Math.sin(p.a) * 18) * dt;
        p.y += p.vy * dt;
        if (!p.extra && p.y > innerHeight + 20) { p.y = -20; p.x = Math.random() * innerWidth; }
        if (!p.extra) p.x = (p.x + innerWidth) % innerWidth;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.heart ? Math.sin(p.a) * 0.4 : p.a);
        if (!p.heart) ctx.scale(1, 0.35 + Math.abs(Math.cos(p.a * 2)) * 0.65);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.8;
        const s = p.s;
        ctx.beginPath();
        if (p.heart) {
          ctx.moveTo(0, s * 0.8);
          ctx.bezierCurveTo(-s * 1.4, -s * 0.1, -s * 0.7, -s * 1.1, 0, -s * 0.35);
          ctx.bezierCurveTo(s * 0.7, -s * 1.1, s * 1.4, -s * 0.1, 0, s * 0.8);
        } else {
          ctx.moveTo(0, s);
          ctx.bezierCurveTo(-s * 1.3, s * 0.3, -s * 0.8, -s, 0, -s * 0.7);
          ctx.bezierCurveTo(s * 0.8, -s, s * 1.3, s * 0.3, 0, s);
        }
        ctx.fill();
        ctx.restore();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    addEventListener('resize', resize);
    addEventListener('pointerdown', tap);
    addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      removeEventListener('resize', resize);
      removeEventListener('pointerdown', tap);
      removeEventListener('pointermove', move);
    };
  }, [on]);

  const btn = 'min-h-[40px] px-3 rounded-full bg-[#240B13]/90 border border-[#CFA96E]/40 text-[#E7CEA0] text-xs cursor-pointer active:scale-95';
  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-40" />
      <div className="fixed left-3 bottom-24 z-40 flex flex-col gap-2">
        <button type="button" className={btn} onClick={shower}>مطر قلوب</button>
        <button type="button" className={btn} onClick={() => setOn((v) => !v)}>{on ? 'وقّفي الورد' : 'رجّعي الورد'}</button>
      </div>
      {note && (
        <p role="status" className="fixed top-20 inset-x-0 mx-auto w-fit z-50 pointer-events-none rounded-full bg-[#7A1830] border border-[#E7CEA0]/50 px-5 py-2 text-sm text-[#F3EADE] shadow-lg">{note}</p>
      )}
    </>
  );
}
