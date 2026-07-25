import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef<number | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let isVisible = false;

    const renderPosition = () => {
      const transform = `translate3d(${positionRef.current.x}px, ${positionRef.current.y}px, 0) translate(-50%, -50%)`;

      if (dotRef.current) {
        dotRef.current.style.transform = transform;
        if (!isVisible) dotRef.current.style.opacity = '1';
      }

      if (ringRef.current) {
        ringRef.current.style.transform = transform;
        if (!isVisible) ringRef.current.style.opacity = '1';
      }

      isVisible = true;
      animationFrameRef.current = null;
    };

    const updateCursor = (event: MouseEvent) => {
      positionRef.current = { x: event.clientX, y: event.clientY };

      if (animationFrameRef.current === null) {
        animationFrameRef.current = window.requestAnimationFrame(renderPosition);
      }
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      setIsHovering(Boolean(
        target.tagName === 'BUTTON'
        || target.tagName === 'A'
        || target.closest('button')
        || target.closest('a')
        || target.classList.contains('interactive'),
      ));
    };

    window.addEventListener('mousemove', updateCursor, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Main Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference opacity-0"
        style={{ transform: 'translate3d(0, 0, 0) translate(-50%, -50%)' }}
      >
        <div
          className={`
            bg-white rounded-full transition-all duration-300 ease-out
            ${isHovering ? 'w-3 h-3' : 'w-2 h-2'}
          `}
        />
      </div>

      {/* Trailing Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference opacity-0"
        style={{ transform: 'translate3d(0, 0, 0) translate(-50%, -50%)' }}
      >
        <div
          className={`
            border border-white rounded-full transition-all duration-500 ease-out
            ${isHovering ? 'w-12 h-12 opacity-100 scale-100' : 'w-8 h-8 opacity-40 scale-75'}
          `}
        />
      </div>
    </>
  );
};

export default CustomCursor;
