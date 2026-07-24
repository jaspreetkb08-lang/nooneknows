
export interface Review {
  reviewerName: string;
  rating: number;
  comment: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl?: string; // We will generate this if missing
  description: string;
  genre: string;
  releaseDate: string;
  rating: number;
  reviews: Review[];
  isbn?: string;
}

export interface LibraryLocation {
  name: string;
  address?: string;
  rating?: number;
  userRatingCount?: number;
  uri?: string; // Google Maps link
}

export interface Author {
  name: string;
  bio: string;
  popularBooks: string[]; // Titles
}

export enum AppView {
  ONBOARDING = 'ONBOARDING',
  HOME = 'HOME',
  BOOK_DETAILS = 'BOOK_DETAILS',
  AUTHOR_DETAILS = 'AUTHOR_DETAILS',
  SEARCH_RESULTS = 'SEARCH_RESULTS',
  MY_LIBRARY = 'MY_LIBRARY',
  ADMIN_COMMUNITY = 'ADMIN_COMMUNITY',
}

export type SearchResult = {
  type: 'book' | 'author';
  label: string;
  subLabel?: string;
  value: string; // ID or Name
};

export type BookStatus = 'read' | 'shelf' | null;
