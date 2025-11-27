import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#050505] text-white/40 py-12 px-6 md:px-12 z-10 relative mt-auto border-t border-white/5">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-medium">
        <div className="flex items-center gap-8">
             {/* Logo is white by default, distinct on dark background */}
             <img 
                src="https://imagizer.imageshack.com/img923/6278/eNBeqg.png" 
                alt="Lumina Logo" 
                className="h-4 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity" 
            />
            <div className="hidden md:flex gap-6 border-l border-white/10 pl-8">
                <a href="#" className="hover:text-white transition-colors duration-300">Privacy</a>
                <a href="#" className="hover:text-white transition-colors duration-300">Terms</a>
                <a href="https://benzaid.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">Creator</a>
            </div>
        </div>
        
        <div className="flex items-center gap-6">
             <span className="opacity-50">© 2024 Benzaid</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;