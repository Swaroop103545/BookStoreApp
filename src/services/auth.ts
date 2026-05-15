import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import { UserProfile } from '../types/user';

export const authService = {
  async registerUser(email: string, password: string): Promise<UserProfile> {
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      const user = userCredential.user;

      const userProfile: UserProfile = {
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || '',
        createdAt: Date.now(),
        currentStreak: 0,
        longestStreak: 0,
        totalBooksRead: 0,
        totalPagesRead: 0,
        lastReadDate: null,
        badges: [],
      };

      await setDoc(doc(db, 'users', user.uid), userProfile);
      return userProfile;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  async loginUser(email: string, password: string): Promise<UserProfile> {
    try {
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      const user = userCredential.user;

      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (!userDoc.exists()) {
        const userProfile: UserProfile = {
          uid: user.uid,
          email: user.email || '',
          displayName: user.displayName || '',
          createdAt: Date.now(),
          currentStreak: 0,
          longestStreak: 0,
          totalBooksRead: 0,
          totalPagesRead: 0,
          lastReadDate: null,
          badges: [],
        };
        await setDoc(userDocRef, userProfile);
        return userProfile;
      }

      return userDoc.data() as UserProfile;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  async logoutUser(): Promise<void> {
    try {
      await auth().signOut();
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  onAuthStateChange(callback: (user: FirebaseAuthTypes.User | null) => void) {
    return auth().onAuthStateChanged(callback);
  },

  getCurrentUser(): FirebaseAuthTypes.User | null {
    return auth().currentUser;
  },
};

export default authService;
