import React, { useState, useRef } from 'react';
import { Icons } from './Icons';

interface ComparisonSliderProps {
  imageNormal: string;
  imageXray: string;
  className?: string;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ imageNormal, imageXray, className = '' }) => {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // For 3D Tilt
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMove = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Cursor for lens
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setCursor({ x, y });

    // Rotation for 3D Tilt (Range: -2deg to 2deg for subtlety)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateY = ((x - centerX) / centerX) * 2; // Left/Right tilt
    const rotateX = ((y - centerY) / centerY) * -2; // Up/Down tilt (inverted)

    setRotation({ x: rotateX, y: rotateY });
  };

  const onMouseMove = (e: React.MouseEvent) => {
    setIsActive(true);
    handleMove(e.clientX, e.clientY);
  };

  const onMouseLeave = () => {
    setIsActive(false);
    // Smooth reset
    setRotation({ x: 0, y: 0 });
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setIsActive(true);
    handleMove(e.touches[0].clientX, e.touches[0].clientY);
  };

  return (
    <div className="perspective-1000 w-full max-w-5xl mx-auto">
        <div 
        ref={containerRef}
        className={`relative w-full aspect-video overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] cursor-none bg-[#050505] touch-none group transition-transform duration-200 ease-out ${className}`}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onTouchStart={(e) => onTouchMove(e)}
        onTouchMove={onTouchMove}
        onTouchEnd={() => setIsActive(false)}
        style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1, 1, 1)`,
            boxShadow: isActive 
                ? '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(59, 130, 246, 0.1)' 
                : '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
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
                className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none transition-opacity duration-200"
                style={{
                    opacity: isActive ? 1 : 0,
                    // The magic lens effect: The mask creates a window
                    maskImage: `radial-gradient(circle 180px at ${cursor.x}px ${cursor.y}px, black 60%, transparent 100%)`,
                    WebkitMaskImage: `radial-gradient(circle 180px at ${cursor.x}px ${cursor.y}px, black 60%, transparent 100%)`,
                }}
            >
                {/* Note: Added slight scale for parallax feel inside lens */}
                <img 
                    src={imageXray} 
                    alt="Skeletal View"
                    className="w-full h-full object-contain filter brightness-110 contrast-125 sepia hue-rotate-[190deg] saturate-[300%]"
                    style={{
                    transform: `scale(1.03) translate(${(cursor.x - (containerRef.current?.clientWidth || 0)/2) * -0.03}px, ${(cursor.y - (containerRef.current?.clientHeight || 0)/2) * -0.03}px)`
                    }}
                />
            </div>

            {/* Layer 3: The Scanner Lens UI (Follows Cursor) */}
            <div 
                className="absolute pointer-events-none transition-opacity duration-200 will-change-transform"
                style={{
                    left: cursor.x,
                    top: cursor.y,
                    opacity: isActive ? 1 : 0,
                    transform: 'translate(-50%, -50%)'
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
                            {/* Dynamic Coordinates simulation */}
                            <div className="text-[8px] font-mono text-blue-300/60 tracking-tighter bg-black/50 px-1 rounded">
                                X:{Math.floor(cursor.x)} Y:{Math.floor(cursor.y)} Z:0.0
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