import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Book } from "../../types/book";

interface BooksState {
  searchResults: Book[];
  selectedBook: Book | null;
  isLoading: boolean;
  error: string | null;
  currentPage: number;
}

const initialState: BooksState = {
  searchResults: [],
  selectedBook: null,
  isLoading: false,
  error: null,
  currentPage: 1,
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setSearchResults: (state, action: PayloadAction<Book[]>) => {
      state.searchResults = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setSelectedBook: (state, action: PayloadAction<Book | null>) => {
      state.selectedBook = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    setPagination: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.currentPage = 1;
    },
  },
});

export const {
  setLoading,
  setSearchResults,
  setSelectedBook,
  setError,
  setPagination,
  clearSearchResults,
} = booksSlice.actions;
export default booksSlice.reducer;
