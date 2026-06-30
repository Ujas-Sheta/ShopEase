import React, { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let current = 0;
    const duration = 2200;
    const startTime = Date.now();

    const ease = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = ease(progress);
      current = Math.floor(eased * 100);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(100);
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 700);
        }, 300);
      }
    };

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div className={`preloader${exiting ? ' exit' : ''}`}>
      <div className="preloader-brand">SHOPEASE®</div>
      <div className="preloader-sub">Curated for the Discerning</div>
      <div className="preloader-counter">{String(count).padStart(3, '0')}</div>
      <div
        className="preloader-line"
        style={{ width: `${count}%`, transition: 'width 0.1s linear' }}
      />
    </div>
  );
}
