
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Quote, QuoteCardStyle } from './types';
import { fetchQuotes } from './services/quoteService';
import { semanticSearch } from './services/aiService';
import QuoteCard from './components/QuoteCard';
import CategoryFilter from './components/CategoryFilter';
import InsightsView from './components/InsightsView';
import InspireView from './components/InspireView';

type AppView = 'search' | 'library' | 'inspire';

const App: React.FC = () => {
  const [allQuotes, setAllQuotes] = useState<Quote[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSmartSearch, setIsSmartSearch] = useState(false);
  const [smartResults, setSmartResults] = useState<string[] | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentView, setCurrentView] = useState<AppView>('search');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchQuotes();
      setAllQuotes(data.quotes);
      setCategories(data.categories);
    } catch (e) {
      console.error("Data load failed", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSmartSearch = async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setCurrentView('search'); // Switch to search view to show results
    try {
      const results = await semanticSearch(searchQuery, allQuotes);
      setSmartResults(results);
      setIsSmartSearch(true);
    } catch (e) {
      console.error("Smart search failed", e);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSmartResults(null);
    setIsSmartSearch(false);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const filteredQuotes = useMemo(() => {
    let base = allQuotes;
    
    if (isSmartSearch && smartResults) {
      base = allQuotes.filter(q => smartResults.includes(q.id));
      base.sort((a, b) => {
        const idxA = smartResults.indexOf(a.id);
        const idxB = smartResults.indexOf(b.id);
        return idxA - idxB;
      });
    } else if (searchQuery) {
      const q = searchQuery.toLowerCase();
      base = allQuotes.filter(quote => 
        quote.text.toLowerCase().includes(q) || 
        quote.author.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== 'All') {
      base = base.filter(q => q.category === selectedCategory);
    }

    return base;
  }, [allQuotes, searchQuery, selectedCategory, isSmartSearch, smartResults]);

  const getStyleForIndex = (index: number, quote: Quote): QuoteCardStyle => {
    if (quote.isLong) return 'long';
    if (index % 3 === 1) return 'quote-icon';
    return 'simple';
  };

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-4xl mx-auto shadow-2xl bg-background-light dark:bg-background-dark transition-colors duration-300 border-x border-gray-200 dark:border-gray-800">
      
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary font-bold">menu_book</span>
            <h2 className="text-xl font-bold leading-tight tracking-tight pl-1 uppercase">ZenQuotes</h2>
          </div>
          <div className="flex items-center justify-end gap-1">
             <button 
              onClick={loadData}
              className="flex items-center justify-center rounded-full h-10 w-10 text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-[#233648] transition-colors"
              disabled={loading}
              title="Refresh Data"
            >
              <span className={`material-symbols-outlined text-[24px] ${loading && !isSmartSearch ? 'animate-spin' : ''}`}>refresh</span>
            </button>
            <button 
              onClick={toggleDarkMode}
              className="flex items-center justify-center rounded-full h-10 w-10 text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-[#233648] transition-colors"
              title="Toggle Dark Mode"
            >
              <span className="material-symbols-outlined text-[24px]">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
          </div>
        </div>

        {/* SEARCH SECTION - Persistent UI for querying wisdom */}
        {currentView === 'search' && (
          <div className="px-4 py-2 flex flex-col gap-2">
            <div className="relative flex w-full items-center rounded-xl bg-gray-100 dark:bg-[#233648] transition-colors group focus-within:ring-2 focus-within:ring-primary/50">
              <div className="flex items-center justify-center pl-3 text-text-secondary-light dark:text-text-secondary-dark">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input 
                className="w-full bg-transparent border-none focus:ring-0 py-3 pl-2 pr-4 text-base placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark text-slate-900 dark:text-white rounded-xl" 
                placeholder="Ask for wisdom (e.g. 'inner peace')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSmartSearch()}
              />
              {searchQuery && (
                <button onClick={clearSearch} className="pr-3 text-text-secondary-light hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              )}
            </div>
            
            <button 
              onClick={handleSmartSearch}
              disabled={loading || !searchQuery}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold transition-all shadow-sm
                ${isSmartSearch 
                  ? 'bg-primary text-white scale-[0.98]' 
                  : 'bg-white dark:bg-[#233648] text-slate-700 dark:text-white border border-gray-200 dark:border-transparent hover:border-primary/50'
                } disabled:opacity-50 active:scale-95`}
            >
              <span className="material-symbols-outlined text-[20px] text-primary">hub</span>
              {loading && isSmartSearch ? 'Scanning Wisdom...' : 'AI Semantic Search'}
            </button>
          </div>
        )}

        {currentView === 'search' && (
          <CategoryFilter 
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={(c) => {
              setSelectedCategory(c);
              setIsSmartSearch(false);
              setSmartResults(null);
            }}
          />
        )}
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col gap-5 p-4 pb-24 min-h-[500px]">
        {currentView === 'search' ? (
          <>
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-text-secondary-light dark:text-text-secondary-dark px-1">
              <span>{filteredQuotes.length} Entr{filteredQuotes.length !== 1 ? 'ies' : 'y'}</span>
              {isSmartSearch && <span className="text-primary animate-pulse flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">auto_awesome</span> Semantic Results</span>}
            </div>

            {loading && !isSmartSearch ? (
              <div className="flex flex-col items-center justify-center h-64 gap-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm font-medium animate-pulse">Consulting the archives...</p>
              </div>
            ) : filteredQuotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {filteredQuotes.map((quote, idx) => (
                  <QuoteCard 
                    key={quote.id + '-' + idx} 
                    quote={quote} 
                    style={getStyleForIndex(idx, quote)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96 text-center px-12 text-text-secondary-light dark:text-text-secondary-dark">
                <span className="material-symbols-outlined text-[64px] mb-4 opacity-10">history_edu</span>
                <p className="text-xl font-bold mb-2">No wisdom found here</p>
                <p className="text-sm">Try broader terms or use the AI Search to find concepts rather than keywords.</p>
              </div>
            )}
          </>
        ) : currentView === 'library' ? (
          <InsightsView quotes={allQuotes} />
        ) : (
          <InspireView quotes={allQuotes} />
        )}
      </main>

      {/* BOTTOM NAVIGATION */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-6 pointer-events-none">
        <div className="flex items-center bg-white/80 dark:bg-[#1a2632]/80 backdrop-blur-xl rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl p-1 pointer-events-auto">
          <button 
            onClick={() => setCurrentView('search')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all
              ${currentView === 'search' 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-slate-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
            Search
          </button>
          <button 
            onClick={() => setCurrentView('inspire')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all
              ${currentView === 'inspire' 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-slate-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
          >
            <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
            Quotes
          </button>
          <button 
            onClick={() => setCurrentView('library')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all
              ${currentView === 'library' 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-slate-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
          >
            <span className="material-symbols-outlined text-[20px]">library_books</span>
            Library
          </button>
        </div>
      </nav>

      <footer className="w-full py-12 text-center text-[10px] text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-[0.2em] border-t border-gray-100 dark:border-gray-800">
        ZenQuotes Archive &bull; High Fidelity 5-Star Library
      </footer>
    </div>
  );
};

export default App;
