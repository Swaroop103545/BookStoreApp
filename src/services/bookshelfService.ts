import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db } from './firebase';
import { BookshelfEntry, BookStatus } from '../types/bookshelf';

export const bookshelfService = {
  async addBookToBookshelf(uid: string, entry: BookshelfEntry): Promise<void> {
    try {
      await addDoc(collection(db, 'users', uid, 'bookshelf'), {
        ...entry,
        dateAdded: new Date(entry.dateAdded),
      });
    } catch (error: any) {
      throw new Error(`Failed to add book to bookshelf: ${error.message}`);
    }
  },

  async getBookshelfBooks(uid: string): Promise<BookshelfEntry[]> {
    try {
      const querySnapshot = await getDocs(
        collection(db, 'users', uid, 'bookshelf')
      );
      const books: BookshelfEntry[] = [];
      querySnapshot.forEach((doc) => {
        books.push({
          id: doc.id,
          ...doc.data(),
        } as BookshelfEntry);
      });
      return books;
    } catch (error: any) {
      throw new Error(`Failed to fetch bookshelf: ${error.message}`);
    }
  },

  async updateBookProgress(
    uid: string,
    bookId: string,
    progress: number,
    status?: BookStatus
  ): Promise<void> {
    try {
      const bookRef = doc(db, 'users', uid, 'bookshelf', bookId);
      await updateDoc(bookRef, {
        readingProgress: progress,
        ...(status && { status }),
      });
    } catch (error: any) {
      throw new Error(`Failed to update book progress: ${error.message}`);
    }
  },

  async markBookAsComplete(
    uid: string,
    bookId: string,
    rating: number
  ): Promise<void> {
    try {
      const bookRef = doc(db, 'users', uid, 'bookshelf', bookId);
      await updateDoc(bookRef, {
        status: 'read',
        dateCompleted: new Date(),
        rating,
        readingProgress: 100,
      });
    } catch (error: any) {
      throw new Error(`Failed to mark book as complete: ${error.message}`);
    }
  },

  async removeBook(uid: string, bookId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'users', uid, 'bookshelf', bookId));
    } catch (error: any) {
      throw new Error(`Failed to remove book: ${error.message}`);
    }
  },
};
