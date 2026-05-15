import { configureStore } from '@reduxjs/toolkit';
import authReducer from './reducers/authSlice';
import booksReducer from './reducers/booksSlice';
import bookshelfReducer from './reducers/bookshelfSlice';
import streakReducer from './reducers/streakSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    books: booksReducer,
    bookshelf: bookshelfReducer,
    streak: streakReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
