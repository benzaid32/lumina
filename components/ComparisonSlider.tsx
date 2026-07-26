import React, {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import { Icons } from './Icons';

interface ComparisonSliderProps {
  imageNormal: string;
  imageXray: string;
  className?: string;
}

type PointerPosition = {
  clientX: number;
  clientY: number;
  pointerType: string;
};

type StageMetrics = {
  left: number;
  top: number;
  width: number;
  height: number;
  lensWidth: number;
  lensHeight: number;
};

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({
  imageNormal,
  imageXray,
  className = '',
}) => {
  const [isActive, setIsActive] = useState(false);
  const isActiveRef = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const revealImageRef = useRef<HTMLImageElement>(null);
  const magnifierRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<PointerPosition>({
    clientX: 0,
    clientY: 0,
    pointerType: 'mouse',
  });
  const stageMetricsRef = useRef<StageMetrics>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    lensWidth: 0,
    lensHeight: 0,
  });
  const animationFrameRef = useRef<number | null>(null);

  const setActive = (active: boolean) => {
    if (isActiveRef.current === active) return;

    isActiveRef.current = active;
    setIsActive(active);

    if (revealRef.current) {
      revealRef.current.style.opacity = active ? '1' : '0';
    }
    if (!active && magnifierRef.current) {
      magnifierRef.current.style.opacity = '0';
    }
  };

  const renderPointerPosition = () => {
    const reveal = revealRef.current;
    const revealImage = revealImageRef.current;
    const magnifier = magnifierRef.current;

    if (!reveal || !revealImage || !magnifier) {
      animationFrameRef.current = null;
      return;
    }

    const stageMetrics = stageMetricsRef.current;
    const x = Math.max(
      0,
      Math.min(
        pointerRef.current.clientX - stageMetrics.left,
        stageMetrics.width,
      ),
    );
    const y = Math.max(
      0,
      Math.min(
        pointerRef.current.clientY - stageMetrics.top,
        stageMetrics.height,
      ),
    );
    const lensLeft = x - stageMetrics.lensWidth / 2;
    const lensTop = y - stageMetrics.lensHeight / 2;

    reveal.style.transform = `translate3d(${lensLeft}px, ${lensTop}px, 0)`;
    revealImage.style.transform = `translate3d(${-lensLeft}px, ${-lensTop}px, 0)`;
    magnifier.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    magnifier.style.opacity =
      isActiveRef.current && pointerRef.current.pointerType === 'mouse'
        ? '1'
        : '0';

    animationFrameRef.current = null;
  };

  const updateStageMetrics = () => {
    const stage = stageRef.current;
    const reveal = revealRef.current;
    const revealImage = revealImageRef.current;
    if (!stage || !reveal || !revealImage) return;

    const stageRect = stage.getBoundingClientRect();
    stageMetricsRef.current = {
      left: stageRect.left,
      top: stageRect.top,
      width: stageRect.width,
      height: stageRect.height,
      lensWidth: reveal.offsetWidth,
      lensHeight: reveal.offsetHeight,
    };

    revealImage.style.width = `${stageRect.width}px`;
    revealImage.style.height = `${stageRect.height}px`;
  };

  const queuePointerPosition = (
    clientX: number,
    clientY: number,
    pointerType: string,
  ) => {
    pointerRef.current = { clientX, clientY, pointerType };

    if (animationFrameRef.current === null) {
      animationFrameRef.current =
        window.requestAnimationFrame(renderPointerPosition);
    }
  };

  const updateFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    setActive(true);
    queuePointerPosition(event.clientX, event.clientY, event.pointerType);
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    updateStageMetrics();
    updateFromPointer(event);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    updateStageMetrics();
    updateFromPointer(event);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      setActive(false);
    }
  };

  const handlePointerCancel = () => {
    setActive(false);
  };

  useEffect(() => {
    setActive(false);
  }, [imageNormal, imageXray]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const resizeObserver = new ResizeObserver(updateStageMetrics);
    resizeObserver.observe(stage);
    updateStageMetrics();

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(
    () => () => {
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    },
    [],
  );

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div
        ref={stageRef}
        data-testid="scanner-stage"
        className={`relative w-full aspect-[4/3] sm:aspect-video overflow-hidden rounded-[1.25rem] sm:rounded-[2.5rem] cursor-none bg-[#050505] touch-pan-y group ${className}`}
        onPointerEnter={handlePointerEnter}
        onPointerMove={updateFromPointer}
        onPointerDown={handlePointerDown}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerCancel}
        style={{
          boxShadow: isActive
            ? '0 25px 50px -12px rgba(0, 0, 0, 0.45), 0 0 24px rgba(59, 130, 246, 0.08)'
            : '0 25px 50px -12px rgba(0, 0, 0, 0.45)',
          contain: 'layout paint style',
          isolation: 'isolate',
        }}
      >
        <div className="absolute inset-0 grid place-items-center pointer-events-none select-none">
          <img
            src={imageNormal}
            alt="Surface View"
            className="block w-full h-full object-contain opacity-90"
            draggable={false}
            decoding="async"
          />
          <div
            className={`absolute top-4 left-4 sm:top-8 sm:left-8 transition-opacity duration-150 ${
              isActive ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div className="text-white/40 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] border-l border-white/20 pl-3">
              Surface Morphology
            </div>
          </div>
        </div>

        <div
          ref={revealRef}
          data-testid="xray-lens"
          className="absolute top-0 left-0 w-[170px] h-[170px] sm:w-[240px] sm:h-[240px] lg:w-[280px] lg:h-[280px] overflow-hidden rounded-full pointer-events-none opacity-0 border border-white/25 shadow-[0_0_34px_rgba(59,130,246,0.16)] will-change-transform"
          style={{ transform: 'translate3d(0, 0, 0)' }}
          aria-hidden={!isActive}
        >
          <img
            ref={revealImageRef}
            src={imageXray}
            alt="Skeletal View"
            className="absolute top-0 left-0 block max-w-none object-contain select-none will-change-transform"
            style={{ transform: 'translate3d(0, 0, 0)' }}
            draggable={false}
            decoding="async"
          />
          <div className="absolute inset-0 rounded-full border border-white/10" />
        </div>

        <div
          ref={magnifierRef}
          data-testid="magnifier-cursor"
          className="absolute top-0 left-0 z-20 pointer-events-none opacity-0 will-change-transform"
          style={{ transform: 'translate3d(0, 0, 0) translate(-50%, -50%)' }}
          aria-hidden="true"
        >
          <Icons.Search
            className="w-7 h-7 sm:w-8 sm:h-8 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
            strokeWidth={1.75}
          />
        </div>

        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-black/55 text-white/90 px-4 sm:px-5 py-2 rounded-full border border-white/20 flex items-center gap-2 shadow-xl">
              <Icons.Search className="w-4 h-4 text-blue-300" />
              <span className="hidden sm:inline text-[9px] font-bold tracking-[0.2em] uppercase">
                Move to inspect
              </span>
              <span className="sm:hidden text-[9px] font-bold tracking-[0.18em] uppercase">
                Tap to inspect
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonSlider;
