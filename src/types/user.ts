export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  age?: number;
  genres?: string[];
  createdAt: number;
  currentStreak: number;
  longestStreak: number;
  totalBooksRead: number;
  totalPagesRead: number;
  lastReadDate: number | null;
  badges: string[];
}

export interface AuthState {
  user: UserProfile | null;
  uid: string;
  email: string;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}
