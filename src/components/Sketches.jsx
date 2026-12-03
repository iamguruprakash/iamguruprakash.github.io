import { useEffect, useRef, useState } from 'react';

// Small interactive illustrations of each project's idea. They are not the real projects.

function SiteSketch() {
  const slides = ['Slide one', 'Slide two', 'Slide three'];
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [held, setHeld] = useState(false); // pointer or keyboard is on the carousel
  const move = (step) => setI((n) => (n + step + slides.length) % slides.length);

  useEffect(() => {
    if (!playing || held) return undefined;
    const id = setTimeout(() => move(1), 2800);
    return () => clearTimeout(id);
  }, [i, playing, held]);

  return (
    <div className="sketch">
      <div className="wire-nav" aria-hidden="true"><b /><i /><i /><i /></div>
      <div onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        <div className="carousel" aria-live={playing ? 'off' : 'polite'}>
          <div className="carousel-track" style={{ transform: `translateX(-${i * 100}%)` }}>
            {slides.map((s, n) => <div key={s} className="wire-slide" aria-hidden={n !== i}>{s}</div>)}
          </div>
        </div>
        <div className="sketch-row">
          <button className="btn small" onClick={() => move(-1)}>Previous</button>
          <span className="tabular">{i + 1} / {slides.length}</span>
          <button className="btn small" onClick={() => move(1)}>Next</button>
        </div>
      </div>
      <button className="btn small" onClick={() => setPlaying(!playing)}>{playing ? 'Pause autoplay' : 'Start autoplay'}</button>
      <div className="wire-contact" aria-hidden="true">Contact section</div>
      <p className="note">Layout sketch: navigation, carousel, contact.</p>
    </div>
  );
}

const startBooks = [{ id: 1, title: 'Sample book A', out: false }, { id: 2, title: 'Sample book B', out: true }];

function CrudSketch() {
  const [books, setBooks] = useState(startBooks);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const nextId = useRef(3);

  const add = (e) => {
    e.preventDefault();
    if (!title.trim()) return setError('Type a title, then press Add.');
    if (books.length >= 5) return setError('This demo holds 5 books. Delete one first.');
    setBooks([...books, { id: nextId.current++, title: title.trim(), out: false }]);
    setTitle('');
    setError('');
  };

  return (
    <div className="sketch">
      <form onSubmit={add} className="sketch-form">
        <label htmlFor="book">New book title</label>
        <div>
          <input id="book" value={title} maxLength={40} onChange={(e) => { setTitle(e.target.value); setError(''); }} aria-describedby="book-error" />
          <button className="btn small" type="submit">Add</button>
        </div>
        <p id="book-error" className="error" role="alert">{error}</p>
      </form>
      <ul className="books">
        {books.map((b) => (
          <li key={b.id}>
            <span>{b.title}</span>
            <button className="btn small" aria-label={`Status of ${b.title}: ${b.out ? 'issued' : 'available'}. Change it`}
              onClick={() => setBooks(books.map((x) => (x.id === b.id ? { ...x, out: !x.out } : x)))}>
              {b.out ? 'Issued' : 'Available'}
            </button>
            <button className="btn small" aria-label={`Delete ${b.title}`} onClick={() => setBooks(books.filter((x) => x.id !== b.id))}>Delete</button>
          </li>
        ))}
        {!books.length && <li>No books yet. Add one above.</li>}
      </ul>
      <p className="note">CRUD demo running in your browser only. It is not connected to the Django app.</p>
    </div>
  );
}

const SIZE = 28;
// A simple T-shirt outline on the 28×28 grid.
const shirt = () => Array.from({ length: SIZE * SIZE }, (_, n) => {
  const x = n % SIZE;
  const y = Math.floor(n / SIZE);
  const body = x >= 9 && x <= 18 && y >= 6 && y <= 23;
  const sleeves = y >= 6 && y <= 11 && x >= 4 && x <= 23;
  const neck = y <= 7 && x >= 12 && x <= 15;
  return (body || sleeves) && !neck ? 1 : 0;
});

function PixelSketch() {
  const [cells, setCells] = useState(shirt);
  const [hover, setHover] = useState(null);

  const cellAt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * SIZE);
    const y = Math.floor(((e.clientY - r.top) / r.height) * SIZE);
    return x >= 0 && x < SIZE && y >= 0 && y < SIZE ? y * SIZE + x : null;
  };
  const paint = (n) => n !== null && setCells((old) => (old[n] ? old : old.map((v, i) => (i === n ? 1 : v))));
  const lit = cells.reduce((a, b) => a + b, 0);

  return (
    <div className="sketch">
      <svg className="pixels" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img"
        aria-label={`28 by 28 drawing grid with ${lit} pixels filled`}
        onPointerDown={(e) => paint(cellAt(e))}
        onPointerMove={(e) => { const n = cellAt(e); setHover(n); if (e.buttons === 1) paint(n); }}
        onPointerLeave={() => setHover(null)}>
        {cells.map((v, n) => (
          <rect key={n} x={n % SIZE} y={Math.floor(n / SIZE)} width="0.92" height="0.92" className={v ? 'on' : ''} />
        ))}
      </svg>
      <p className="tabular readout">
        {hover === null ? `784 inputs, ${lit} filled` : `row ${Math.floor(hover / SIZE) + 1}, column ${(hover % SIZE) + 1} = ${cells[hover]}`}
      </p>
      <div className="sketch-row">
        <button className="btn small" onClick={() => setCells(Array(SIZE * SIZE).fill(0))}>Clear</button>
        <button className="btn small" onClick={() => setCells(shirt())}>Sample shirt</button>
      </div>
      <p className="note">Draw to see the model&rsquo;s input format. No prediction runs here.</p>
    </div>
  );
}

export default function Sketch({ type }) {
  if (type === 'site') return <SiteSketch />;
  if (type === 'crud') return <CrudSketch />;
  if (type === 'pixels') return <PixelSketch />;
  return null;
}
