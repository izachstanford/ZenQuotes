
import React from 'react';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="flex gap-2 px-4 py-3 overflow-x-auto hide-scrollbar snap-x bg-background-light dark:bg-background-dark">
      <button 
        onClick={() => onSelect('All')}
        className={`snap-start flex h-8 shrink-0 items-center justify-center rounded-full px-5 transition-all active:scale-95 shadow-sm text-sm font-semibold
          ${selectedCategory === 'All' 
            ? 'bg-primary text-white shadow-primary/20' 
            : 'bg-white dark:bg-[#233648] border border-gray-200 dark:border-transparent text-slate-700 dark:text-white hover:bg-gray-50 dark:hover:bg-[#2c445a]'
          }`}
      >
        All
      </button>
      {categories.map(cat => (
        <button 
          key={cat}
          onClick={() => onSelect(cat)}
          className={`snap-start flex h-8 shrink-0 items-center justify-center rounded-full px-5 transition-all active:scale-95 text-sm font-semibold
            ${selectedCategory === cat 
              ? 'bg-primary text-white shadow-sm shadow-primary/20' 
              : 'bg-white dark:bg-[#233648] border border-gray-200 dark:border-transparent text-slate-700 dark:text-white hover:bg-gray-50 dark:hover:bg-[#2c445a]'
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
