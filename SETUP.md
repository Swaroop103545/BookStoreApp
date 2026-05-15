# BookShelf App - React Native Setup Guide

## Project Overview
A gamified reading app built with React Native, Firebase, and Open Library API that allows users to:
- Discover and search for books
- Manage reading collection with categorized bookshelf
- Track reading progress and daily streaks
- Earn badges and achievements

## Prerequisites
- Node.js (v22.11.0+)
- React Native CLI or Expo CLI
- Firebase project (free tier)
- Android Studio / Xcode (for mobile testing)

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
# or
yarn install
```

### 2. Firebase Configuration

#### Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore Database (Start in test mode for development)

#### Get Firebase Credentials
1. In Firebase Console, go to Project Settings
2. Copy your config object
3. Replace the hardcoded config in `src/services/firebase.ts`

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### 3. Firestore Database Structure
Create the following collections:
```
/users/{uid}
  ├── email: string
  ├── createdAt: timestamp
  ├── currentStreak: number
  ├── longestStreak: number
  ├── totalBooksRead: number
  ├── totalPagesRead: number
  ├── lastReadDate: timestamp
  └── bookshelf/{bookId}
      ├── title: string
      ├── author: string
      ├── cover: string
      ├── olid: string
      ├── status: string (favorite|half_read|read_later|read)
      ├── readingProgress: number (0-100)
      ├── dateAdded: timestamp
      ├── dateCompleted: timestamp
      ├── rating: number
      └── notes: string
```

### 4. Run the App

#### For Android
```bash
npm run android
```

#### For iOS
```bash
npm run ios
```

#### For Web (Expo)
```bash
npm start
```

## Project Structure

```
src/
├── screens/
│   ├── LoginScreen.tsx          - User authentication
│   ├── RegisterScreen.tsx       - Account creation
│   ├── BookList.tsx             - Book discovery & search
│   ├── BookDetails.tsx          - Book details & bookshelf management
│   ├── Reader.tsx               - Reading interface with progress
│   ├── Bookshelf.tsx            - Categorized book management
│   └── StreakDashboard.tsx      - Stats & achievements
├── redux/
│   ├── store.ts                 - Redux store configuration
│   └── reducers/
│       ├── authSlice.ts         - Authentication state
│       ├── booksSlice.ts        - Search results state
│       ├── bookshelfSlice.ts    - Bookshelf management
│       └── streakSlice.ts       - Streak & stats state
├── services/
│   ├── firebase.ts              - Firebase initialization
│   ├── auth.ts                  - Firebase authentication
│   ├── openLibrary.ts           - Open Library API client
│   ├── bookshelfService.ts      - Firestore bookshelf operations
│   └── streakService.ts         - Streak calculation logic
├── types/
│   ├── user.ts                  - User profile types
│   ├── book.ts                  - Book entity types
│   └── bookshelf.ts             - Bookshelf types
└── App.tsx                      - Main app navigation

```

## Key Features

### 1. Authentication
- Email/password registration and login
- Firebase Auth persistence
- Auto-login on app restart

### 2. Book Discovery
- Search Open Library API
- Display 15 search results per query
- View detailed book information
- Real-time cover image loading

### 3. Bookshelf Management
- Add books to 4 categories:
  - **Favorites**: Bookmarked books
  - **Half Read**: Books in progress with progress tracking
  - **Read Later**: To-be-read list
  - **Read**: Completed books with ratings
- Delete books from bookshelf
- Update reading progress

### 4. Reading Interface
- Simple chapter-based reader
- Progress slider (0-100%)
- Mark reading sessions
- Automatic streak update

### 5. Gamification
- Daily reading streak counter
- Longest streak tracking
- Total pages and books read
- Achievement badges:
  - 🔥 Day 1: First day reading
  - ⭐ Week: 7-day streak
  - 📚 5 Books: Read 5 books
  - 🎓 Bookworm: Read 10 books
  - 👑 Legend: 30-day streak
- Monthly reading goals

## API Integrations

### Open Library API
- **Search**: `GET /search.json?title=...&limit=10`
- **Book Details**: `GET /works/{key}.json`
- **Covers**: `https://covers.openlibrary.org/b/id/{cover_id}-M.jpg`
- No authentication required
- Rate limited to ~50 requests/second

### Firebase Services
- **Auth**: Email/password authentication
- **Firestore**: User profiles, bookshelf data, reading sessions
- **Real-time Updates**: Listen to bookshelf changes

## Testing Guide

### User Registration Flow
1. Tap "Sign up" on login screen
2. Enter email and password (6+ chars)
3. Create account → Auto-login
4. Should see Discovery tab

### Book Discovery
1. Search "Harry Potter"
2. Tap on book card
3. View details
4. Add to Bookshelf (Favorites/Half Read/Read Later)

### Reading Session
1. Open a book from Bookshelf
2. Tap "Start Reading"
3. Adjust progress slider
4. Tap "Mark Progress"
5. Check Streak dashboard (should show +1 day)

### Bookshelf Management
1. View different categories (tabs)
2. Books persist after app restart
3. Update progress in Half Read
4. Rate completed books

## Troubleshooting

### Firebase Connection Issues
- Verify Firebase config in `src/services/firebase.ts`
- Check Firestore rules allow read/write for authenticated users
- Enable Authentication in Firebase Console

### Book Search Not Working
- Verify internet connection
- Check Open Library API rate limits
- Try simpler search queries

### Streak Not Updating
- Ensure user profile exists in Firestore
- Check device date/time settings
- Try logging out and back in

## Future Enhancements
- [ ] Social features (book clubs, ratings sharing)
- [ ] Advanced search filters (genre, year range)
- [ ] Reading statistics & insights
- [ ] Push notifications for streak reminders
- [ ] Book recommendations based on history
- [ ] Offline reading mode
- [ ] Dark mode theme

## Dependencies
- `firebase`: Backend & authentication
- `@react-navigation/*`: Navigation
- `@reduxjs/toolkit`: State management
- `axios`: HTTP client
- `date-fns`: Date utilities
- `react-native-safe-area-context`: Safe area handling

## License
MIT
