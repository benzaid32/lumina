import React, { useState, useEffect } from 'react';
import { fetchAnatomicalFacts } from './services/geminiService';
import ComparisonSlider from './components/ComparisonSlider';
import InfoCard from './components/InfoCard';
import MenuOverlay from './components/MenuOverlay';
import Footer from './components/Footer';
import TextReveal from './components/TextReveal';
import { AnatomicalFact, AnimalData } from './types';
import { Icons } from './components/Icons';

const ANIMALS: AnimalData[] = [
  {
    id: 'cow',
    name: 'Cow',
    scientificName: 'Bos Taurus',
    description: 'Interactive exploration of the domestic cow biological structure.',
    imageNormal: 'https://framerusercontent.com/images/N4NLCk2rHGG9ERDyTStzPgJO8.png?scale-down-to=2048',
    imageXray: 'https://framerusercontent.com/images/cQ6ju7C6g6Bkc13uJSAQEatGF8.jpeg?scale-down-to=2048',
    series: 'Bovine Anatomy'
  },
  {
    id: 'elephant',
    name: 'Elephant',
    scientificName: 'Loxodonta',
    description: 'Structural analysis of the largest terrestrial mammal.',
    imageNormal: 'https://framerusercontent.com/images/uSvR7K7qa3yD1641Ev7Wtf4aw.png?scale-down-to=2048',
    imageXray: 'https://framerusercontent.com/images/P2IQfqpOPNUouDEgofpShAcFM.jpeg?scale-down-to=2048',
    series: 'Proboscidea'
  },
  {
    id: 'shark',
    name: 'Shark',
    scientificName: 'Selachimorpha',
    description: 'Cartilaginous skeletal system of apex marine predators.',
    imageNormal: 'https://framerusercontent.com/images/V5l1IkGg4WFFQHNOqg1RxWRajzs.png?scale-down-to=2048',
    imageXray: 'https://framerusercontent.com/images/Tlj1wjtzFIuyyyczXoLk8vwMsQo.jpeg?scale-down-to=2048',
    series: 'Marine'
  },
  {
    id: 'cat',
    name: 'Cat',
    scientificName: 'Felis Catus',
    description: 'Musculoskeletal adaptations for agility and vertical movement.',
    imageNormal: 'https://framerusercontent.com/images/9Nc7lWgUY135q8UUs1IksEScoE.png?scale-down-to=2048',
    imageXray: 'https://framerusercontent.com/images/D7rK9RlpyYd2qEkHfOuTyHFsU.jpeg?scale-down-to=2048',
    series: 'Feline'
  }
];

const App: React.FC = () => {
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalData>(ANIMALS[0]);
  const [facts, setFacts] = useState<AnatomicalFact[]>([]);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [key, setKey] = useState(0); // Force re-render of text on change

  // Reset analysis when animal changes
  useEffect(() => {
    setFacts([]);
    setAnalyzed(false);
    setKey(prev => prev + 1);
  }, [selectedAnimal]);

  const handleAnalyze = async () => {
    if (analyzed) return;
    setLoading(true);
    const data = await fetchAnatomicalFacts(selectedAnimal.name);
    setFacts(data);
    setLoading(false);
    setAnalyzed(true);
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-[#F7F7F7] selection:bg-blue-500 selection:text-white font-sans overflow-x-hidden">
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Header - Ultra Minimal & Black Logo */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-5 py-6 sm:px-8 sm:py-8 flex justify-between items-center transition-all duration-500">
        <div className="flex items-center gap-4 opacity-90 hover:opacity-100 transition-opacity interactive">
          {/* Logo is white in source, 'invert' makes it black for light theme */}
          <img 
            src="https://imagizer.imageshack.com/img923/6278/eNBeqg.png" 
            alt="Lumina Logo" 
            className="h-4 w-auto object-contain invert"
          />
        </div>
        <button 
            onClick={() => setIsMenuOpen(true)}
            className="text-[10px] font-bold uppercase tracking-widest text-[#1D1D1F] hover:text-gray-500 transition-colors interactive relative group"
        >
            Menu
            <span className="absolute -bottom-1 right-0 w-full h-[1px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right"></span>
        </button>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-[1400px] mx-auto pt-24 sm:pt-32 pb-10 sm:pb-12 px-4 sm:px-6 flex flex-col items-center flex-grow">
        
        {/* Title Section - De-cluttered & Tiny */}
        <div key={key} className="w-full mb-8 sm:mb-12 flex flex-col items-center text-center relative z-20">
            {/* Removed the blue series text here as requested */}
            
            <TextReveal delay={200}>
              <h2 className="text-4xl md:text-7xl font-semibold text-[#1D1D1F] tracking-tighter mb-4">
                  {selectedAnimal.scientificName}
              </h2>
            </TextReveal>
            
            <TextReveal delay={300}>
              <p className="text-gray-400 text-xs md:text-sm font-medium max-w-sm leading-relaxed mx-auto">
                  {selectedAnimal.description}
              </p>
            </TextReveal>
        </div>

        {/* Hero Interactive Area */}
        <div className="relative w-full max-w-5xl mx-auto mb-10 sm:mb-16 animate-in fade-in zoom-in duration-700 slide-in-from-bottom-8">
            <ComparisonSlider 
                imageNormal={selectedAnimal.imageNormal}
                imageXray={selectedAnimal.imageXray}
            />

            {/* Floating Controls Bar - Compact & Glass */}
            <div
                data-testid="scan-controls"
                className="relative z-40 mt-3 flex justify-center sm:absolute sm:-bottom-6 sm:left-1/2 sm:-translate-x-1/2 sm:mt-0"
            >
                <div className="glass-panel py-2 pl-4 sm:pl-5 pr-2 rounded-full flex items-center gap-4 sm:gap-6 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] border border-white/60">
                    <div className="flex items-center gap-3 pr-2 border-r border-black/5">
                         <div className={`w-1.5 h-1.5 rounded-full ${analyzed ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.6)]'}`}></div>
                         <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500">
                             {analyzed ? 'Ready' : 'Standby'}
                         </span>
                    </div>
                    
                    <button 
                        onClick={handleAnalyze}
                        disabled={loading || analyzed}
                        className={`
                            flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-[9px] tracking-[0.2em] transition-all duration-500 uppercase interactive overflow-hidden relative
                            ${analyzed ? 'bg-gray-100 text-gray-400 cursor-default' : 'text-white hover:scale-105 shadow-lg group'}
                        `}
                        style={{
                            backgroundColor: analyzed ? '#F3F4F6' : '#1D1D1F'
                        }}
                    >
                        <span className="relative z-10">{loading ? 'Scanning...' : analyzed ? 'Complete' : 'Scan'}</span>
                        {!analyzed && !loading && (
                           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" style={{ animationDuration: '1.5s' }}></div>
                        )}
                    </button>
                </div>
            </div>
        </div>

        {/* Specimen Selector - Text Only */}
        <div
            data-testid="species-selector"
            className="w-full max-w-3xl mx-auto mb-12 sm:mb-20 flex justify-center"
        >
            <div className="w-full flex items-center justify-between sm:justify-center gap-4 sm:gap-10 md:gap-16 overflow-x-auto no-scrollbar py-3 sm:py-4 px-1 sm:px-4">
                {ANIMALS.map((animal) => (
                    <button
                        key={animal.id}
                        onClick={() => setSelectedAnimal(animal)}
                        className={`
                            text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-500 relative py-2 interactive group
                            ${selectedAnimal.id === animal.id 
                                ? 'text-[#1D1D1F]' 
                                : 'text-gray-300 hover:text-gray-400'
                            }
                        `}
                    >
                        {animal.name}
                        <span className={`
                          absolute -bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-0.5 bg-[#1D1D1F] rounded-full transition-all duration-500
                          ${selectedAnimal.id === animal.id ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}
                        `}></span>
                        
                        {/* Hover indicator for non-selected items */}
                        {selectedAnimal.id !== animal.id && (
                             <span className="absolute -bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-0.5 bg-gray-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        )}
                    </button>
                ))}
            </div>
        </div>

        {/* Data Grid */}
        <div className={`w-full max-w-4xl mx-auto transition-all duration-1000 ease-[0.22,1,0.36,1] ${analyzed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {analyzed && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12">
                    {facts.map((fact, i) => (
                        <InfoCard key={i} fact={fact} index={i} />
                    ))}
                </div>
            )}
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default App;
