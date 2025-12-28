
import React, { useState, useEffect } from 'react';
import { Quote } from '../types';

interface InspireViewProps {
  quotes: Quote[];
}

const InspireView: React.FC<InspireViewProps> = ({ quotes }) => {
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const shuffle = () => {
    if (quotes.length === 0) return;
    setIsAnimating(true);
    // Smooth transition
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setCurrentQuote(quotes[randomIndex]);
      setIsAnimating(false);
      // Scroll to top of the content if it was long
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  useEffect(() => {
    if (quotes.length > 0 && !currentQuote) {
      shuffle();
    }
  }, [quotes]);

  if (!currentQuote) return null;

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto py-8 px-4 gap-12 animate-in fade-in duration-700">
      <div className={`flex flex-col items-center text-center transition-all duration-300 transform w-full ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
        {/* Visual Decoration */}
        <span className="material-symbols-outlined text-primary/10 text-[100px] md:text-[140px] mb-[-40px] md:mb-[-60px] select-none leading-none">
          format_quote
        </span>
        
        <div className="w-full relative z-10">
          <blockquote className="text-xl md:text-3xl lg:text-4xl font-medium leading-relaxed text-slate-800 dark:text-gray-100 tracking-tight">
            {currentQuote.text}
          </blockquote>
          
          <div className="mt-12 flex flex-col items-center">
            <div className="w-16 h-1.5 bg-primary/20 rounded-full mb-8"></div>
            
            <p className="text-xl md:text-2xl font-black text-slate-900 dark:text-white tracking-widest uppercase">
              {currentQuote.author}
            </p>
            
            <p className="text-sm md:text-lg text-text-secondary-light dark:text-text-secondary-dark mt-2 font-medium tracking-wide opacity-80">
              {currentQuote.source}
            </p>
            
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {currentQuote.tags.map(tag => (
                <span 
                  key={tag} 
                  className="px-4 py-1.5 bg-primary/5 dark:bg-primary/10 text-primary text-[11px] font-black uppercase tracking-[0.15em] rounded-full border border-primary/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Persistent Button Area */}
      <div className="sticky bottom-4 md:relative md:bottom-0 py-4">
        <button 
          onClick={shuffle}
          disabled={isAnimating}
          className="group relative flex items-center justify-center gap-4 px-10 py-5 bg-primary text-white rounded-2xl font-black uppercase text-xs tracking-[0.25em] shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 active:translate-y-0 transition-all overflow-hidden border border-white/10"
        >
          <span className={`material-symbols-outlined text-[24px] ${isAnimating ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-700'}`}>
            autorenew
          </span>
          Next Quote
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
        </button>
      </div>
    </div>
  );
};

export default InspireView;
