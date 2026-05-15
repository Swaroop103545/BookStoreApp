export type BookStatus = 'favorite' | 'half_read' | 'read_later' | 'read';

export interface BookshelfEntry {
  id: string;
  title: string;
  author: string;
  cover: string;
  olid: string;
  status: BookStatus;
  readingProgress: number;
  dateAdded: number;
  dateCompleted: number | null;
  rating: number | null;
  notes: string;
}

export interface BookshelfState {
  favorites: BookshelfEntry[];
  halfRead: BookshelfEntry[];
  readLater: BookshelfEntry[];
  read: BookshelfEntry[];
  isLoading: boolean;
  error: string | null;
}
