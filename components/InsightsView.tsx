
import React, { useState, useMemo } from 'react';
import { Quote } from '../types';
import QuoteCard from './QuoteCard';

interface InsightsViewProps {
  quotes: Quote[];
}

type GroupBy = 'author' | 'source' | 'tag';

interface GroupedItem {
  name: string;
  count: number;
  quotes: Quote[];
}

const InsightsView: React.FC<InsightsViewProps> = ({ quotes }) => {
  const [groupBy, setGroupBy] = useState<GroupBy>('author');
  const [selectedItem, setSelectedItem] = useState<GroupedItem | null>(null);

  const groupedData = useMemo(() => {
    const map = new Map<string, Quote[]>();
    
    quotes.forEach(quote => {
      if (groupBy === 'tag') {
        // Expand tags so a quote appears in all its tag groups
        quote.tags.forEach(tag => {
          const existing = map.get(tag) || [];
          map.set(tag, [...existing, quote]);
        });
      } else {
        let key = groupBy === 'author' ? quote.author : quote.source;
        const existing = map.get(key) || [];
        map.set(key, [...existing, quote]);
      }
    });

    return Array.from(map.entries())
      .map(([name, groupQuotes]) => ({
        name,
        count: groupQuotes.length,
        quotes: groupQuotes
      }))
      .sort((a, b) => b.count - a.count);
  }, [quotes, groupBy]);

  const toggleGroup = (type: GroupBy) => {
    setGroupBy(type);
    setSelectedItem(null);
  };

  const getBadgeColor = () => {
    if (groupBy === 'author') return 'bg-primary/10 text-primary';
    if (groupBy === 'source') return 'bg-purple-500/10 text-purple-600';
    return 'bg-emerald-500/10 text-emerald-600';
  };

  if (selectedItem) {
    return (
      <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
        <button 
          onClick={() => setSelectedItem(null)}
          className="flex items-center gap-2 text-primary font-bold text-sm w-fit group"
        >
          <span className="material-symbols-outlined transition-transform group-hover:-translate-x-1">arrow_back</span>
          Back to {groupBy}s
        </button>

        <div className="flex flex-col gap-1 border-l-4 border-primary pl-4 py-2">
          <h3 className="text-2xl font-black text-slate-800 dark:text-white leading-tight">{selectedItem.name}</h3>
          <p className="text-text-secondary-light dark:text-text-secondary-dark uppercase text-[10px] font-bold tracking-[0.2em]">
            Exploring {selectedItem.count} Entries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedItem.quotes.map((q, i) => (
            <QuoteCard 
              key={q.id + '-drill-' + i} 
              quote={q} 
              style={q.isLong ? 'long' : 'simple'} 
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      {/* GROUP TOGGLE */}
      <div className="flex p-1 bg-gray-100 dark:bg-[#1a2632] rounded-2xl w-full border border-gray-200 dark:border-gray-800 shadow-inner">
        {(['author', 'source', 'tag'] as GroupBy[]).map((type) => (
          <button
            key={type}
            onClick={() => toggleGroup(type)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all
              ${groupBy === type 
                ? 'bg-white dark:bg-primary text-primary dark:text-white shadow-md scale-[1.02]' 
                : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-primary'
              }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {groupedData.map((item, idx) => (
          <button
            key={item.name + idx}
            onClick={() => setSelectedItem(item)}
            className="group flex items-center justify-between p-4 bg-white dark:bg-[#1a2632] rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary/50 dark:hover:border-primary/50 transition-all hover:shadow-lg active:scale-[0.99] text-left"
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800/50 text-text-secondary-light dark:text-text-secondary-dark font-black text-[10px] shrink-0">
                {idx + 1}
              </div>
              <span className="font-bold text-slate-800 dark:text-gray-200 group-hover:text-primary transition-colors pr-2 line-clamp-1">
                {item.name}
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className={`px-3 py-1 rounded-full text-[10px] font-black group-hover:bg-primary group-hover:text-white transition-all ${getBadgeColor()}`}>
                {item.count} {item.count === 1 ? 'QUOTE' : 'QUOTES'}
              </span>
              <span className="material-symbols-outlined text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors">chevron_right</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default InsightsView;
