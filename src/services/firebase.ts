import { getApp, getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCxUpeu3b1YF-d0zA2E8-bDNl7Mg5iK1Sc',
  authDomain: 'bookshelf-80937.firebaseapp.com',
  projectId: 'bookshelf-80937',
  storageBucket: 'bookshelf-80937.firebasestorage.app',
  messagingSenderId: '131489471439',
  appId: '1:131489471439:android:33ce47e1dfdfade88450ba',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

/** Firestore only (modular JS SDK). Auth uses `@react-native-firebase/auth` — web `firebase/auth` breaks under Metro. */
export const db = getFirestore(app);

export default app;
