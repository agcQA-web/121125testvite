export interface Property {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  category: string;
  isFavorite: boolean;
  latitude: number;
  longitude: number;
}

export type FilterCategory = 
  | 'All' 
  | 'Beachfront' 
  | 'Cabins' 
  | 'Trending' 
  | 'Pet-friendly' 
  | 'Luxury' 
  | 'Countryside' 
  | 'City';
