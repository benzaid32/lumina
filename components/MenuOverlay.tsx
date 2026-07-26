import React, { useEffect, useState } from 'react';
import { Icons } from './Icons';

interface MenuOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
            document.body.style.overflow = 'hidden';
        } else {
            const timer = setTimeout(() => setIsVisible(false), 800); // Longer exit for smooth anim
            document.body.style.overflow = 'unset';
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isVisible) return null;

    const menuItems = [
        { id: '01', label: 'Species' },
        { id: '02', label: 'Anatomy' },
        { id: '03', label: 'Research' },
        { id: '04', label: 'Lumina Pro' },
    ];

    return (
        <div
            data-testid="menu-overlay"
            className={`fixed inset-0 z-[100] flex flex-col transition-all duration-700 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        >
            
            {/* Background */}
            <div className="absolute inset-0 bg-[#050505] transition-all duration-1000 ease-[0.22,1,0.36,1]"></div>

            {/* Content Container */}
            <div className="relative z-10 w-full h-full flex flex-col max-w-[1400px] mx-auto p-5 sm:p-8 md:p-12 text-[#F2F2F2]">
                
                {/* Header */}
                <div className="flex justify-between items-center mb-8 sm:mb-12">
                    <img 
                        src="https://imagizer.imageshack.com/img923/6278/eNBeqg.png" 
                        alt="Lumina Logo" 
                        className="h-4 w-auto object-contain opacity-80" // White logo on dark bg
                    />
                    <button 
                        data-testid="menu-close"
                        onClick={onClose}
                        className="group flex min-h-[44px] items-center gap-3 text-[10px] font-bold uppercase tracking-widest hover:text-white/70 transition-colors"
                    >
                        <span>Close</span>
                        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                             <Icons.X className="w-3 h-3 group-hover:scale-90 transition-transform" />
                        </div>
                    </button>
                </div>

                {/* Main Content Grid */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center">
                    
                    {/* Navigation Links */}
                    <div className="col-span-1 md:col-span-8 flex flex-col justify-center">
                        <nav className="flex flex-col gap-2">
                            {menuItems.map((item, i) => (
                                <a 
                                    key={item.id} 
                                    href="#" 
                                    className={`
                                        group flex items-baseline gap-6 md:gap-12 py-2 md:py-4 border-b border-white/5 hover:border-white/20 transition-colors
                                        transform transition-all duration-700 ease-[0.22,1,0.36,1]
                                        ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}
                                    `}
                                    style={{ transitionDelay: `${i * 100}ms` }}
                                >
                                    <span className="text-xs md:text-sm font-mono text-white/30 group-hover:text-blue-500 transition-colors duration-300">
                                        {item.id}
                                    </span>
                                    <span className="text-4xl sm:text-5xl md:text-8xl font-semibold tracking-tighter text-white/90 group-hover:text-white group-hover:translate-x-4 transition-all duration-500">
                                        {item.label}
                                    </span>
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Secondary Info Column */}
                    <div className={`
                        col-span-1 md:col-span-4 flex flex-col gap-8 sm:gap-12 text-white/50
                        transform transition-all duration-1000 delay-300 ease-[0.22,1,0.36,1]
                        ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}
                    `}>
                        <div>
                            <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-2 sm:mb-6">Connect</h4>
                            <ul className="flex flex-col text-sm font-medium">
                                <li>
                                    <a href="https://benzaid.vercel.app/" target="_blank" rel="noopener noreferrer" className="min-h-[44px] hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                                        Portfolio <Icons.ChevronRight className="w-3 h-3 opacity-50" />
                                    </a>
                                </li>
                                <li>
                                    <a href="https://x.com/Benzaid_Said_" target="_blank" rel="noopener noreferrer" className="min-h-[44px] hover:text-white transition-colors cursor-pointer flex items-center">
                                        X (Twitter)
                                    </a>
                                </li>
                                <li>
                                    <a href="https://wa.me/18027871851" target="_blank" rel="noopener noreferrer" className="min-h-[44px] hover:text-white transition-colors cursor-pointer flex items-center">
                                        WhatsApp: +1 (802) 787-1851
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-2 sm:mb-6">Contact</h4>
                            <a href="mailto:boite412@gmail.com" className="min-h-[44px] inline-flex items-center text-sm font-medium hover:text-white transition-colors cursor-pointer">
                                boite412@gmail.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Footer of Menu */}
                <div className="mt-auto pt-4 sm:pt-8 flex justify-between items-end border-t border-white/10 opacity-40">
                    <span className="text-[10px] uppercase tracking-widest">Est. 2024</span>
                    <span className="text-[10px] uppercase tracking-widest">San Francisco, CA</span>
                </div>
            </div>
        </div>
    );
};

export default MenuOverlay;
