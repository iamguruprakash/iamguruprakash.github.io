import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export const asset = (file) => `${import.meta.env.BASE_URL}${file}`;

export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  );
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch { /* storage blocked */ }
    // Where supported, the new theme wipes across the page.
    const apply = () => { document.documentElement.dataset.theme = next; setTheme(next); };
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(() => flushSync(apply));
    } else apply();
  };
  return [theme, toggle];
}

// Current time in India, refreshed every 15 seconds.
export function useIndiaTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(now);
}

// Which section is on screen, and how far down the page we are.
export function useScrollState(ids) {
  const [state, setState] = useState({ active: '', progress: 0 });
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      let active = '';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) active = id;
      });
      if (progress > 0.99) active = ids[ids.length - 1];
      setState({ active, progress });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);
  return state;
}

// Live "last updated" date from GitHub, only for projects that have a repo link.
export function useLastPush(repoUrl) {
  const [date, setDate] = useState('');
  useEffect(() => {
    const match = repoUrl.match(/github\.com\/([^/]+)\/([^/#?]+)/);
    if (!match) return undefined;
    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${match[1]}/${match[2].replace(/\.git$/, '')}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.pushed_at) {
          setDate(new Date(data.pushed_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }));
        }
      })
      .catch(() => { /* offline or rate limited: show nothing */ });
    return () => controller.abort();
  }, [repoUrl]);
  return date;
}

// Fade and slide elements in the first time they scroll into view.
// A data attribute is used so React re-renders do not undo it.
export function useReveal(selector) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const items = [...document.querySelectorAll(selector)];
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.transitionDelay = `${i * 80}ms`;
        e.target.dataset.reveal = 'shown';
        observer.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => { el.dataset.reveal = 'waiting'; observer.observe(el); });
    return () => {
      observer.disconnect();
      items.forEach((el) => delete el.dataset.reveal);
    };
  }, [selector]);
}

// Tilt an element towards the mouse.
export function tilt(e) {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 10}deg`);
}
export function untilt(e) {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
}
