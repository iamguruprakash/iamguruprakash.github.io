import { useEffect, useRef, useState } from 'react';
import { skills } from '../portfolioData.js';

// Skills carousel. It moves by itself; hover to stop it, then drag or use the mouse wheel.
export default function Ticker() {
  const ref = useRef(null);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const held = useRef(false);
  const drag = useRef(null);
  const position = useRef(0);
  const items = skills.flatMap((s) => s.items);

  // Move to a position, wrapping around so the strip never ends.
  const moveTo = (x) => {
    const el = ref.current;
    const loop = el.querySelector('ul').offsetWidth;
    if (!loop) return;
    position.current = ((x % loop) + loop) % loop;
    el.scrollLeft = position.current;
  };

  useEffect(() => {
    let frame;
    let last = performance.now();
    const step = (now) => {
      const seconds = Math.min(now - last, 50) / 1000;
      last = now;
      if (!paused && !held.current && !drag.current) moveTo(position.current + 70 * seconds);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  useEffect(() => {
    const el = ref.current;
    const wheel = (e) => {
      e.preventDefault(); // while hovering, the wheel moves the skills, not the page
      moveTo(position.current + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY));
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, []);

  const release = () => { drag.current = null; };

  return (
    <section className="ticker" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="sr-only">Skills</h2>
      <div className="ticker-window" ref={ref} tabIndex={0} aria-label="Skills. Use arrow keys to move."
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') held.current = true; }}
        onPointerLeave={() => { held.current = false; release(); }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, start: position.current };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => drag.current && moveTo(drag.current.start + drag.current.x - e.clientX)}
        onPointerUp={release} onPointerCancel={release}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          e.preventDefault();
          moveTo(position.current + (e.key === 'ArrowRight' ? 120 : -120));
        }}>
        <div className="ticker-track">
          {[0, 1, 2].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0}>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          ))}
        </div>
      </div>
      <button className="btn small" onClick={() => setPaused(!paused)} aria-label={`${paused ? 'Play' : 'Pause'} the skills carousel`}>
        {paused ? 'Play' : 'Pause'}
      </button>
    </section>
  );
}
