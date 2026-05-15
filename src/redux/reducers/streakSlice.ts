import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface StreakState {
  currentStreak: number;
  longestStreak: number;
  totalBooksRead: number;
  totalPagesRead: number;
  lastReadDate: number | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: StreakState = {
  currentStreak: 0,
  longestStreak: 0,
  totalBooksRead: 0,
  totalPagesRead: 0,
  lastReadDate: null,
  isLoading: false,
  error: null,
};

const streakSlice = createSlice({
  name: "streak",
  initialState,
  reducers: {
    setStreakData: (state, action: PayloadAction<Partial<StreakState>>) => {
      Object.assign(state, action.payload);
      state.isLoading = false;
      state.error = null;
    },
    incrementStreak: (state) => {
      state.currentStreak += 1;
      if (state.currentStreak > state.longestStreak) {
        state.longestStreak = state.currentStreak;
      }
      state.lastReadDate = Date.now();
    },
    resetStreak: (state) => {
      state.currentStreak = 0;
    },
    addPages: (state, action: PayloadAction<number>) => {
      state.totalPagesRead += action.payload;
    },
    incrementBooksRead: (state) => {
      state.totalBooksRead += 1;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const {
  setStreakData,
  incrementStreak,
  resetStreak,
  addPages,
  incrementBooksRead,
  setLoading,
  setError,
} = streakSlice.actions;
export default streakSlice.reducer;
