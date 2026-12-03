import { useEffect, useRef, useState } from 'react';

// The name drawn as square pixels (a nod to the 28×28 image project).
// Pixels fly in, move away from the pointer and spring back. Click to scatter.
const LENS = 64;

export default function PixelName({ text, theme }) {
  const canvasRef = useRef(null);
  const scatterRef = useRef(() => {});
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStill(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let dots = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let size = 4;
    let alive = true;
    const pointer = { x: -999, y: -999 };

    const draw = () => {
      frame = 0;
      const styles = getComputedStyle(document.documentElement);
      const ink = styles.getPropertyValue('--ink').trim();
      const accent = styles.getPropertyValue('--accent').trim();
      const paper = styles.getPropertyValue('--bg').trim();
      ctx.clearRect(0, 0, width, height);
      let moving = false;
      // Under the pointer the colours swap: dark circle, light pixels (reversed in dark theme).
      if (pointer.x > -999) {
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, LENS, 0, Math.PI * 2);
        ctx.fill();
      }
      dots.forEach((d) => {
        if (!still) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 70 && dist > 0) {
            const push = ((70 - dist) / 70) * 0.7;
            d.vx += (dx / dist) * push;
            d.vy += (dy / dist) * push;
          }
          d.vx = (d.vx + (d.homeX - d.x) * 0.03) * 0.86;
          d.vy = (d.vy + (d.homeY - d.y) * 0.03) * 0.86;
          d.x += d.vx;
          d.y += d.vy;
          if (Math.abs(d.vx) + Math.abs(d.vy) > 0.05) moving = true;
        }
        const inLens = Math.hypot(d.x - pointer.x, d.y - pointer.y) < LENS;
        const away = Math.hypot(d.x - d.homeX, d.y - d.homeY) > 3;
        ctx.fillStyle = inLens ? paper : away ? accent : ink;
        ctx.fillRect(d.x, d.y, size, size);
      });
      if (moving) wake(); // the loop sleeps once every pixel is home
    };
    const wake = () => { if (!frame && alive) frame = requestAnimationFrame(draw); };

    const build = () => {
      const nextWidth = canvas.clientWidth;
      if (!nextWidth || !alive) return;
      width = nextWidth;
      const lines = width < 600 ? [text.split(' ')[0], text.split(' ').slice(1).join(' ')] : [text];
      const measure = document.createElement('canvas').getContext('2d');
      measure.font = '700 100px "Space Grotesk", sans-serif';
      const widest = Math.max(...lines.map((l) => measure.measureText(l).width));
      const fontSize = Math.min(150, (100 * (width - 4)) / widest);
      height = Math.ceil(fontSize * 1.05 * lines.length + 12);
      const ratio = window.devicePixelRatio || 1;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const mask = document.createElement('canvas');
      mask.width = width;
      mask.height = height;
      const m = mask.getContext('2d', { willReadFrequently: true });
      m.font = `700 ${fontSize}px "Space Grotesk", sans-serif`;
      m.textBaseline = 'top';
      lines.forEach((line, i) => m.fillText(line, 0, i * fontSize * 1.05 + 6));
      const data = m.getImageData(0, 0, width, height).data;

      const step = fontSize < 90 ? 2 : Math.round(fontSize / 22);
      size = step === 2 ? 1.8 : step - 1;
      dots = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          if (data[(y * width + x) * 4 + 3] > 120) {
            dots.push({
              homeX: x, homeY: y, vx: 0, vy: 0,
              x: still ? x : Math.random() * width,
              y: still ? y : Math.random() * height,
            });
          }
        }
      }
      wake();
    };

    scatterRef.current = () => {
      dots.forEach((d) => {
        d.vx += (Math.random() - 0.5) * 40;
        d.vy += (Math.random() - 0.5) * 40;
      });
      wake();
    };
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      wake();
    };
    const leave = () => { pointer.x = -999; pointer.y = -999; wake(); };

    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', move);
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointercancel', leave);
    const resize = new ResizeObserver(() => { if (canvas.clientWidth !== width) build(); });
    // Wait for the web font (but not for ever) so the pixels take its shape.
    Promise.race([
      document.fonts.load('700 100px "Space Grotesk"').catch(() => {}),
      new Promise((done) => setTimeout(done, 1200)),
    ]).then(() => { if (alive) { build(); resize.observe(canvas); } });

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerdown', move);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointercancel', leave);
    };
  }, [text, theme, still]);

  return (
    <div className="pixel-name">
      <canvas ref={canvasRef} role="img" aria-label={text} onClick={() => !still && scatterRef.current()} />
      {!still && (
        <div className="pixel-bar">
          <span>Move over the name, or click it</span>
          <button className="btn small" onClick={() => scatterRef.current()}>Scatter pixels</button>
        </div>
      )}
    </div>
  );
}
