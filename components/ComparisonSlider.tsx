import React, { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Icons } from './Icons';

interface ComparisonSliderProps {
  imageNormal: string;
  imageXray: string;
  className?: string;
}

type PointerPosition = {
  clientX: number;
  clientY: number;
};

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ imageNormal, imageXray, className = '' }) => {
  const [isActive, setIsActive] = useState(false);
  const isActiveRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const xrayLayerRef = useRef<HTMLDivElement>(null);
  const xrayImageRef = useRef<HTMLImageElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const coordinatesRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<PointerPosition>({ clientX: 0, clientY: 0 });
  const animationFrameRef = useRef<number | null>(null);

  const renderPointerPosition = () => {
    const container = containerRef.current;
    const xrayLayer = xrayLayerRef.current;
    const xrayImage = xrayImageRef.current;
    const lens = lensRef.current;

    if (!container || !xrayLayer || !xrayImage || !lens) {
      animationFrameRef.current = null;
      return;
    }

    const rect = container.getBoundingClientRect();
    const x = Math.max(0, Math.min(pointerRef.current.clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(pointerRef.current.clientY - rect.top, rect.height));
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 2;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -2;
    const parallaxX = (x - rect.width / 2) * -0.03;
    const parallaxY = (y - rect.height / 2) * -0.03;
    const mask = `radial-gradient(circle 180px at ${x}px ${y}px, black 60%, transparent 100%)`;

    container.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1, 1, 1)`;
    xrayLayer.style.maskImage = mask;
    xrayLayer.style.webkitMaskImage = mask;
    xrayImage.style.transform = `scale(1.03) translate3d(${parallaxX}px, ${parallaxY}px, 0)`;
    lens.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

    if (coordinatesRef.current) {
      coordinatesRef.current.textContent = `X:${Math.floor(x)} Y:${Math.floor(y)} Z:0.0`;
    }

    animationFrameRef.current = null;
  };

  const queuePointerPosition = (clientX: number, clientY: number) => {
    pointerRef.current = { clientX, clientY };

    if (animationFrameRef.current === null) {
      animationFrameRef.current = window.requestAnimationFrame(renderPointerPosition);
    }
  };

  const activate = () => {
    if (!isActiveRef.current) {
      isActiveRef.current = true;
      setIsActive(true);
    }
  };

  const deactivate = () => {
    if (isActiveRef.current) {
      isActiveRef.current = false;
      setIsActive(false);
    }
  };

  const onPointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    activate();
    queuePointerPosition(event.clientX, event.clientY);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    activate();
    queuePointerPosition(event.clientX, event.clientY);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    activate();
    queuePointerPosition(event.clientX, event.clientY);
  };

  const onPointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      deactivate();
      if (containerRef.current) {
        containerRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      }
    }
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') {
      deactivate();
      if (containerRef.current) {
        containerRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      }
    }
  };

  useEffect(
    () => () => {
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    },
    [],
  );

  return (
    <div className="perspective-1000 w-full max-w-5xl mx-auto">
      <div
        ref={containerRef}
        className={`relative w-full aspect-video overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] cursor-none bg-[#050505] touch-none group ${className}`}
        onPointerEnter={onPointerEnter}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerLeave={onPointerLeave}
        onPointerUp={onPointerUp}
        style={{
          transform: 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          boxShadow: isActive
            ? '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(59, 130, 246, 0.1)'
            : '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          willChange: 'transform',
        }}
      >
        {/* Layer 1: Normal Image (Always Visible Base) */}
        <div className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none">
          <img
            src={imageNormal}
            alt="Surface View"
            className="w-full h-full object-contain opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          />
          {/* Passive Label when inactive */}
          <div className={`absolute top-8 left-8 transition-all duration-700 ${isActive ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <div className="text-white/40 font-mono text-[9px] uppercase tracking-[0.2em] border-l border-white/20 pl-3">
              Surface Morphology
            </div>
          </div>
        </div>

        {/* Layer 2: X-Ray Image (Hidden by default, revealed by Mask) */}
        <div
          ref={xrayLayerRef}
          className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none transition-opacity duration-200"
          style={{
            opacity: isActive ? 1 : 0,
            maskImage: 'radial-gradient(circle 180px at 50% 50%, black 60%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(circle 180px at 50% 50%, black 60%, transparent 100%)',
            willChange: 'mask-image, opacity',
          }}
        >
          <img
            ref={xrayImageRef}
            src={imageXray}
            alt="Skeletal View"
            className="w-full h-full object-contain filter brightness-110 contrast-125 sepia hue-rotate-[190deg] saturate-[300%]"
            style={{
              transform: 'scale(1.03) translate3d(0, 0, 0)',
              willChange: 'transform',
            }}
          />
        </div>

        {/* Layer 3: The Scanner Lens UI (Follows Cursor) */}
        <div
          ref={lensRef}
          className="absolute top-0 left-0 pointer-events-none transition-opacity duration-200 will-change-transform"
          style={{
            opacity: isActive ? 1 : 0,
            transform: 'translate3d(0, 0, 0) translate(-50%, -50%)',
          }}
        >
          {/* Chromatic Aberration & Lens Distortion Simulation */}
          <div className="w-[360px] h-[360px] rounded-full relative flex items-center justify-center">
            {/* Outer Glass Ring */}
            <div className="absolute inset-0 rounded-full border border-white/10 shadow-[0_0_80px_rgba(0,113,227,0.15)] bg-white/[0.02] backdrop-blur-[1px]"></div>

            {/* Rotating Tech Ring */}
            <div className="absolute inset-4 rounded-full border border-dashed border-white/20 opacity-30 animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border border-dashed border-white/10 opacity-30 animate-[spin_15s_linear_infinite_reverse] scale-90"></div>

            {/* Crosshairs */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-blue-400/50 to-transparent h-full"></div>
            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue-400/50 to-transparent w-full"></div>

            {/* Center Target */}
            <div className="relative z-10">
              <div className="w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]"></div>
              <div className="absolute inset-0 w-full h-full animate-ping bg-blue-500 rounded-full opacity-20"></div>
            </div>

            {/* Floating Tech Data */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <div className="flex flex-col items-center gap-1">
                <div className="bg-black/90 backdrop-blur-md text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2 shadow-2xl">
                  <Icons.Activity className="w-3 h-3 text-blue-400" />
                  <span>Deep Scan</span>
                </div>
                <div ref={coordinatesRef} className="text-[8px] font-mono text-blue-300/60 tracking-tighter bg-black/50 px-1 rounded">
                  X:0 Y:0 Z:0.0
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Hint Overlay */}
        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="group-hover:scale-110 transition-transform duration-500">
              <div className="bg-white/10 backdrop-blur-md text-white/90 px-6 py-2.5 rounded-full border border-white/20 flex items-center gap-3 shadow-2xl">
                <Icons.Scan className="w-4 h-4 text-blue-400" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase">Hover to Analyze</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonSlider;
