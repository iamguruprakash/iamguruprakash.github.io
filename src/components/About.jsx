import { useEffect, useRef } from 'react';
import { about, education } from '../portfolioData.js';

// Each letter has its own span, so it can light up as the visitor scrolls.
// Phrases already in the text that get the accent colour.
const key = ['Artificial Intelligence and Data Science', 'full-stack development', 'problem solving',
  'data structures and algorithms', 'machine learning'];

function Letters({ text }) {
  const ranges = key.map((k) => [text.indexOf(k), k.length]).filter(([start]) => start >= 0);
  const isKey = (n) => ranges.some(([start, length]) => n >= start && n < start + length);
  let position = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(/(\s+)/).map((word, w) => (
          <span key={w} className={word.trim() ? 'type-word' : undefined}>
            {[...word].map((letter, i) => <span key={i} className={isKey(position++) ? 'letter key' : 'letter'}>{letter}</span>)}
          </span>
        ))}
      </span>
    </>
  );
}

export default function About() {
  const ref = useRef(null);

  // Scrolling down fills in the letters; scrolling up takes them back.
  useEffect(() => {
    const box = ref.current;
    const letters = box.querySelectorAll('.letter');
    const entries = box.querySelectorAll('.timeline li');
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = box.getBoundingClientRect();
      const view = window.innerHeight;
      const atEnd = window.scrollY + view >= document.documentElement.scrollHeight - 4;
      const progress = atEnd ? 1 : Math.max(0, Math.min(1, (view * 0.85 - rect.top) / (rect.height + view * 0.25)));
      const count = Math.round(progress * letters.length);
      letters.forEach((el, i) => {
        el.classList.toggle('lit', i < count);
        el.classList.toggle('cursor', i === count - 1 && count < letters.length);
      });
      entries.forEach((li) => li.classList.toggle('reached', !!li.querySelector('.letter.lit')));
      box.style.setProperty('--progress', progress);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="section wrap" id="about" aria-labelledby="about-title">
      <div className="section-head"><h2 id="about-title">About</h2></div>
      <div className="about" ref={ref}>
        <div className="statement">{about.map((p) => <p key={p}><Letters text={p} /></p>)}</div>
        <ol className="timeline" aria-label="Education">
          {education.map((e) => (
            <li key={e.title}>
              <span className="tabular"><Letters text={e.years} /></span>
              <h3><Letters text={e.title} /></h3>
              <p><Letters text={e.place} /></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
