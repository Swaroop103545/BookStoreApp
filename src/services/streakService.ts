import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';
import { UserProfile } from '../types/user';
import { isYesterday, isToday, differenceInDays } from 'date-fns';

export const streakService = {
  async updateStreak(uid: string): Promise<void> {
    try {
      const userRef = doc(db, 'users', uid);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        throw new Error('User not found');
      }

      const userData = userDoc.data() as UserProfile;
      const lastReadDate = userData.lastReadDate ? new Date(userData.lastReadDate) : null;
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let currentStreak = userData.currentStreak || 0;
      let longestStreak = userData.longestStreak || 0;

      if (lastReadDate) {
        const lastReadDay = new Date(lastReadDate);
        lastReadDay.setHours(0, 0, 0, 0);

        if (isToday(lastReadDay)) {
          return;
        }

        if (isYesterday(lastReadDay)) {
          currentStreak += 1;
        } else {
          currentStreak = 1;
        }
      } else {
        currentStreak = 1;
      }

      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }

      await updateDoc(userRef, {
        currentStreak,
        longestStreak,
        lastReadDate: today.getTime(),
      });
    } catch (error: any) {
      throw new Error(`Failed to update streak: ${error.message}`);
    }
  },

  async recordReading(
    uid: string,
    pagesRead: number
  ): Promise<void> {
    try {
      const userRef = doc(db, 'users', uid);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        throw new Error('User not found');
      }

      const userData = userDoc.data() as UserProfile;

      await updateDoc(userRef, {
        totalPagesRead: (userData.totalPagesRead || 0) + pagesRead,
      });

      await this.updateStreak(uid);
    } catch (error: any) {
      throw new Error(`Failed to record reading: ${error.message}`);
    }
  },

  async markBookCompleted(uid: string): Promise<void> {
    try {
      const userRef = doc(db, 'users', uid);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        throw new Error('User not found');
      }

      const userData = userDoc.data() as UserProfile;

      await updateDoc(userRef, {
        totalBooksRead: (userData.totalBooksRead || 0) + 1,
      });

      await this.updateStreak(uid);
    } catch (error: any) {
      throw new Error(`Failed to mark book as completed: ${error.message}`);
    }
  },
};
