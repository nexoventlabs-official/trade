import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const wide = window.matchMedia('(min-width: 810px)').matches;
    if (!(fine && wide)) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let mode = 'default';
    let rafId = 0;

    function tick() {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      const el = cursorRef.current;
      if (el) {
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    }

    function setClass(nextMode, nextVisible) {
      const el = cursorRef.current;
      if (!el) return;
      el.className = `cs-cursor cs-cursor-${nextMode}${nextVisible ? ' cs-cursor-visible' : ''}`;
    }

    function onMove(e) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = e.clientX;
        currentY = e.clientY;
        visible = true;
      }

      const target = e.target;
      const nextMode =
        target && target.closest && target.closest("[data-cursor='view']")
          ? 'view'
          : target && target.closest && target.closest("a, button, [role='button'], summary")
          ? 'link'
          : 'default';

      if (nextMode !== mode) {
        mode = nextMode;
      }
      setClass(mode, visible);
    }

    function onLeave() {
      visible = false;
      setClass(mode, false);
    }

    rafId = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return <div ref={cursorRef} className="cs-cursor cs-cursor-default" aria-hidden="true" />;
}

