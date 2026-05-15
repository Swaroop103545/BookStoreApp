import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { BookshelfState, BookshelfEntry } from "../../types/bookshelf";

const initialState: BookshelfState = {
  favorites: [],
  halfRead: [],
  readLater: [],
  read: [],
  isLoading: false,
  error: null,
};

const bookshelfSlice = createSlice({
  name: "bookshelf",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setBookshelf: (state, action: PayloadAction<BookshelfEntry[]>) => {
      const entries = action.payload;
      state.favorites = entries.filter(e => e.status === 'favorite');
      state.halfRead = entries.filter(e => e.status === 'half_read');
      state.readLater = entries.filter(e => e.status === 'read_later');
      state.read = entries.filter(e => e.status === 'read');
      state.isLoading = false;
      state.error = null;
    },
    addToBookshelf: (state, action: PayloadAction<BookshelfEntry>) => {
      const entry = action.payload;
      switch (entry.status) {
        case 'favorite':
          state.favorites.push(entry);
          break;
        case 'half_read':
          state.halfRead.push(entry);
          break;
        case 'read_later':
          state.readLater.push(entry);
          break;
        case 'read':
          state.read.push(entry);
          break;
      }
    },
    updateBookshelfEntry: (state, action: PayloadAction<BookshelfEntry>) => {
      const entry = action.payload;
      const updateEntry = (arr: BookshelfEntry[]) => {
        const index = arr.findIndex(e => e.id === entry.id);
        if (index !== -1) arr[index] = entry;
      };

      updateEntry(state.favorites);
      updateEntry(state.halfRead);
      updateEntry(state.readLater);
      updateEntry(state.read);
    },
    removeFromBookshelf: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.favorites = state.favorites.filter(e => e.id !== id);
      state.halfRead = state.halfRead.filter(e => e.id !== id);
      state.readLater = state.readLater.filter(e => e.id !== id);
      state.read = state.read.filter(e => e.id !== id);
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const {
  setLoading,
  setBookshelf,
  addToBookshelf,
  updateBookshelfEntry,
  removeFromBookshelf,
  setError,
} = bookshelfSlice.actions;
export default bookshelfSlice.reducer;
