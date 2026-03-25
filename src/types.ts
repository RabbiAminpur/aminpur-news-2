export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  imageUrl: string;
  isFeatured?: boolean;
}

export type Category = 'সব' | 'রাজনীতি' | 'খেলাধুলা' | 'বিনোদন' | 'প্রযুক্তি' | 'আন্তর্জাতিক' | 'অর্থনীতি';
