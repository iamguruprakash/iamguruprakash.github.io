import { useEffect, useRef } from 'react';

// Quiet moving shapes behind the page: soft tilted planes and thin curves.
export default function Backdrop() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      ref.current?.style.setProperty('--scroll', window.scrollY);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <div className="backdrop" ref={ref} aria-hidden="true">
      <div className="plane one" />
      <div className="plane two" />
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path pathLength="1" d="M80 -40 C 130 260, 300 380, 620 392 L 1500 410" />
        <path pathLength="1" d="M-60 640 L 420 630 C 700 624, 860 720, 900 960" />
        <path pathLength="1" d="M1500 120 C 1180 140, 1040 300, 1060 560 S 940 860, 720 960" />
        <rect pathLength="1" x="150" y="470" width="520" height="330" rx="22" />
      </svg>
    </div>
  );
}
