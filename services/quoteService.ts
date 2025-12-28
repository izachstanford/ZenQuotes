
import { Quote, QuoteServiceResponse } from '../types';
import { QUOTES_JSON } from '../data/quotesData';

export const fetchQuotes = async (): Promise<QuoteServiceResponse> => {
  // Simulate network delay for that "authentic" feel
  await new Promise(resolve => setTimeout(resolve, 500));

  const quotes: Quote[] = QUOTES_JSON.map((q) => ({
    ...q,
    category: q.tags && q.tags.length > 0 ? q.tags[0] : 'Wisdom',
    isLong: q.text.length > 200,
    authorImageUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${q.author}`,
  }));

  // Build unique categories list from tags
  const allTagsSet = new Set<string>();
  quotes.forEach(q => {
    if (q.tags && q.tags.length > 0) {
      q.tags.forEach(tag => allTagsSet.add(tag));
    } else {
      allTagsSet.add('Wisdom');
    }
  });

  const categories = Array.from(allTagsSet).filter(Boolean).sort();
  return { quotes, categories };
};
