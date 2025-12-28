
import React from 'react';
import { Quote, QuoteCardStyle } from '../types';

interface QuoteCardProps {
  quote: Quote;
  style: QuoteCardStyle;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ quote, style }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const CategoryBadge = ({ className = "" }: { className?: string }) => (
    <span className={`px-2 py-1 rounded text-[10px] font-bold tracking-wider uppercase ${className}`}>
      {quote.category}
    </span>
  );

  const Rating = () => (
    <div className="flex text-amber-400">
      {[...Array(5)].map((_, i) => (
        <span key={i} className="material-symbols-outlined text-[14px]">
          {i < quote.rating ? 'star' : 'star_outline'}
        </span>
      ))}
    </div>
  );

  if (quote.isLong) {
    return (
      <div 
        className="group flex flex-col rounded-xl overflow-hidden bg-card-light dark:bg-card-dark shadow-sm border border-gray-100 dark:border-gray-800 transition-all cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="p-5 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <CategoryBadge className="w-fit bg-orange-500/10 text-orange-600 dark:text-orange-400" />
            <Rating />
          </div>
          <div className={`relative ${!isExpanded ? 'max-h-24' : 'max-h-none'} overflow-hidden transition-all duration-300`}>
            <blockquote className="text-lg font-medium leading-relaxed text-slate-800 dark:text-gray-100">
              "{quote.text}"
            </blockquote>
            {!isExpanded && (
              <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-card-light dark:from-card-dark to-transparent"></div>
            )}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
            <div className="flex flex-col">
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{quote.author}</p>
              <p className="text-[10px] text-text-secondary-light dark:text-text-secondary-dark italic">{quote.source}</p>
            </div>
            <span className="text-xs text-primary font-bold">{isExpanded ? 'Collapse' : 'Expand'}</span>
          </div>
        </div>
      </div>
    );
  }

  if (style === 'quote-icon') {
    return (
      <div className="group flex flex-col rounded-xl overflow-hidden bg-card-light dark:bg-card-dark shadow-sm border border-gray-100 dark:border-gray-800 active:scale-[0.98] transition-all cursor-pointer relative">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined text-[64px] text-text-secondary-light dark:text-text-secondary-dark">format_quote</span>
        </div>
        <div className="p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <CategoryBadge className="bg-purple-500/10 text-purple-600 dark:text-purple-400" />
            <Rating />
          </div>
          <blockquote className="text-lg font-medium leading-relaxed text-slate-800 dark:text-gray-100 z-10">
            "{quote.text}"
          </blockquote>
          <div className="border-t border-gray-100 dark:border-gray-800 pt-3 mt-1">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{quote.author}</p>
            <p className="text-[10px] text-text-secondary-light dark:text-text-secondary-dark italic">{quote.source}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col rounded-xl overflow-hidden bg-card-light dark:bg-card-dark shadow-sm border border-gray-100 dark:border-gray-800 active:scale-[0.98] transition-all cursor-pointer">
      <div className="p-5 flex flex-col gap-2">
        <div className="flex items-center justify-between mb-1">
          <CategoryBadge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" />
          <Rating />
        </div>
        <blockquote className="text-lg font-medium leading-relaxed text-slate-800 dark:text-gray-100">
          "{quote.text}"
        </blockquote>
        <div className="flex flex-col mt-2">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">— {quote.author}</p>
          <p className="text-[10px] text-text-secondary-light dark:text-text-secondary-dark italic uppercase tracking-tighter">{quote.source}</p>
        </div>
      </div>
    </div>
  );
};

export default QuoteCard;
