import React, {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';

interface ComparisonSliderProps {
  imageNormal: string;
  imageXray: string;
  subject: string;
}

type Point = {
  x: number;
  y: number;
};

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({
  imageNormal,
  imageXray,
  subject,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<Point>({ x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [showFullXray, setShowFullXray] = useState(false);

  const commitPointerPosition = () => {
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const x = Math.max(0, Math.min(pointerRef.current.x - rect.left, rect.width));
    const y = Math.max(0, Math.min(pointerRef.current.y - rect.top, rect.height));

    stage.style.setProperty('--scan-x', `${x}px`);
    stage.style.setProperty('--scan-y', `${y}px`);
    frameRef.current = null;
  };

  const queuePointerPosition = (clientX: number, clientY: number) => {
    pointerRef.current = { x: clientX, y: clientY };

    if (frameRef.current === null) {
      frameRef.current = window.requestAnimationFrame(commitPointerPosition);
    }
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    setIsActive(true);
    queuePointerPosition(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    queuePointerPosition(event.clientX, event.clientY);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') {
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    setIsActive(true);
    queuePointerPosition(event.clientX, event.clientY);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      setIsActive(false);
    }
  };

  const handleKeyboard = (event: KeyboardEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;

    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      setShowFullXray((current) => !current);
      return;
    }

    const movement: Record<string, Point> = {
      ArrowLeft: { x: -24, y: 0 },
      ArrowRight: { x: 24, y: 0 },
      ArrowUp: { x: 0, y: -24 },
      ArrowDown: { x: 0, y: 24 },
    };
    const delta = movement[event.key];
    if (!delta) return;

    event.preventDefault();
    const rect = stage.getBoundingClientRect();
    const currentX = Number.parseFloat(stage.style.getPropertyValue('--scan-x')) || rect.width / 2;
    const currentY = Number.parseFloat(stage.style.getPropertyValue('--scan-y')) || rect.height / 2;
    const x = Math.max(0, Math.min(currentX + delta.x, rect.width));
    const y = Math.max(0, Math.min(currentY + delta.y, rect.height));

    stage.style.setProperty('--scan-x', `${x}px`);
    stage.style.setProperty('--scan-y', `${y}px`);
    setIsActive(true);
  };

  useEffect(() => {
    setShowFullXray(false);
    setIsActive(false);
  }, [imageNormal, imageXray]);

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    },
    [],
  );

  return (
    <div
      ref={stageRef}
      className="scanner"
      data-active={isActive}
      data-full-xray={showFullXray}
      role="application"
      aria-label={`${subject} surface and skeletal comparison`}
      tabIndex={0}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerLeave}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      onKeyDown={handleKeyboard}
    >
      <div className="scanner__image-layer">
        <img
          className="scanner__image"
          src={imageNormal}
          alt={`${subject}, external view`}
          draggable={false}
          decoding="async"
        />
      </div>

      <div className="scanner__image-layer scanner__xray-layer" aria-hidden={!isActive && !showFullXray}>
        <img
          className="scanner__image"
          src={imageXray}
          alt={`${subject}, anatomical reference`}
          draggable={false}
          decoding="async"
        />
      </div>

      <div className="scanner__reticle" aria-hidden="true">
        <span className="scanner__reticle-line scanner__reticle-line--horizontal" />
        <span className="scanner__reticle-line scanner__reticle-line--vertical" />
        <span className="scanner__reticle-dot" />
      </div>

      <div className="scanner__labels" aria-hidden="true">
        <span>Surface</span>
        <span>Anatomical layer</span>
      </div>

      <button
        className="scanner__mode"
        type="button"
        aria-pressed={showFullXray}
        onClick={() => setShowFullXray((current) => !current)}
      >
        <span className="scanner__mode-light" />
        {showFullXray ? 'Return to lens' : 'View full anatomy'}
      </button>
    </div>
  );
};

export default ComparisonSlider;
