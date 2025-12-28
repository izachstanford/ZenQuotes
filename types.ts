
export interface Quote {
  id: string;
  text: string;
  author: string;
  source: string;
  category: string;
  tags: string[];
  rating: number;
  imageUrl?: string;
  authorImageUrl?: string;
  isLong?: boolean;
}

export type QuoteCardStyle = 'image-top' | 'quote-icon' | 'simple' | 'long' | 'full-bg';

export interface QuoteServiceResponse {
  quotes: Quote[];
  categories: string[];
}
