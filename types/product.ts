export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  freeShipping: boolean;
  seller: string;
  category: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SortOption = 'relevance' | 'price_asc' | 'price_desc' | 'rating';

export interface SearchFilters {
  minPrice?: number;
  maxPrice?: number;
  freeShipping?: boolean;
  minRating?: number;
  category?: string;
  sortBy: SortOption;
}
