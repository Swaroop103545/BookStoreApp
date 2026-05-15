// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   Image,
//   SafeAreaView,
// } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import { setLoading, setSearchResults, setError } from '../redux/reducers/booksSlice';
// import { RootState, AppDispatch } from '../redux/store';
// import openLibraryService from '../services/openLibrary';
// import { Book } from '../types/book';

// const BookList = ({ navigation }: any) => {
//   const [query, setQuery] = useState('');
//   const dispatch = useDispatch<AppDispatch>();
//   const { searchResults, isLoading } = useSelector((state: RootState) => state.books);

//   // Load initial popular books on component mount
//   useEffect(() => {
//     const loadInitialBooks = async () => {
//       dispatch(setLoading(true));
//       try {
//         const results = await openLibraryService.searchBooks('popular', 15);
//         dispatch(setSearchResults(results));
//       } catch (error: any) {
//         dispatch(setError(error.message));
//       } finally {
//         dispatch(setLoading(false));
//       }
//     };
//     loadInitialBooks();
//   }, [dispatch]);

//   const handleSearch = async (searchQuery: string) => {
//     if (!searchQuery.trim()) {
//       dispatch(setSearchResults([]));
//       return;
//     }

//     dispatch(setLoading(true));
//     try {
//       const results = await openLibraryService.searchBooks(searchQuery, 15);
//       dispatch(setSearchResults(results));
//     } catch (error: any) {
//       dispatch(setError(error.message));
//     }
//   };

//   const BookCard = ({ item }: { item: Book }) => (
//     <TouchableOpacity
//       style={styles.bookCard}
//       onPress={() => navigation.navigate('BookDetailsScreen', { book: item })}
//     >
//       <Image
//         source={{
//           uri: openLibraryService.getCoverUrl(item.cover_i, 'M'),
//         }}
//         style={styles.cover}
//       />
//       <View style={styles.bookInfo}>
//         <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
//         <Text style={styles.author} numberOfLines={1}>
//           {item.author_name?.[0] || 'Unknown Author'}
//         </Text>
//         {item.first_publish_year && (
//           <Text style={styles.year}>{item.first_publish_year}</Text>
//         )}
//         {item.ratings_average && (
//           <Text style={styles.rating}>⭐ {item.ratings_average.toFixed(1)}</Text>
//         )}
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>📚 Discover Books</Text>
//       </View>

//       <View style={styles.searchContainer}>
//         <TextInput
//           style={styles.searchInput}
//           placeholder="Search books, authors..."
//           value={query}
//           onChangeText={(text) => {
//             setQuery(text);
//             if (text.length > 2) {
//               handleSearch(text);
//             }
//           }}
//           placeholderTextColor="#999"
//         />
//       </View>

//       {isLoading ? (
//         <View style={styles.centerContent}>
//           <ActivityIndicator size="large" color="#007AFF" />
//         </View>
//       ) : searchResults.length > 0 ? (
//         <FlatList
//           data={searchResults}
//           renderItem={({ item }) => <BookCard item={item} />}
//           keyExtractor={(item) => item.key}
//           contentContainerStyle={styles.listContent}
//         />
//       ) : (
//         <View style={styles.centerContent}>
//           <Text style={styles.emptyText}>
//             {query ? 'No books found' : 'Search to discover books'}
//           </Text>
//         </View>
//       )}
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f5f5f5',
//   },
//   header: {
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     backgroundColor: '#fff',
//   },
//   headerTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   searchContainer: {
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     backgroundColor: '#fff',
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   searchInput: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     padding: 10,
//     borderRadius: 8,
//     fontSize: 14,
//     backgroundColor: '#f9f9f9',
//   },
//   listContent: {
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//   },
//   bookCard: {
//     flexDirection: 'row',
//     marginBottom: 15,
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     padding: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   cover: {
//     width: 80,
//     height: 120,
//     borderRadius: 4,
//     backgroundColor: '#eee',
//   },
//   bookInfo: {
//     flex: 1,
//     marginLeft: 12,
//     justifyContent: 'space-between',
//   },
//   title: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 4,
//   },
//   author: {
//     fontSize: 12,
//     color: '#666',
//     marginBottom: 4,
//   },
//   year: {
//     fontSize: 11,
//     color: '#999',
//   },
//   rating: {
//     fontSize: 12,
//     color: '#ff9500',
//     marginTop: 4,
//   },
//   centerContent: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   emptyText: {
//     fontSize: 16,
//     color: '#999',
//   },
// });

// export default BookList;

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
  SafeAreaView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setSearchResults, setError } from '../redux/reducers/booksSlice';
import { RootState, AppDispatch } from '../redux/store';
import openLibraryService from '../services/openLibrary';
import { Book } from '../types/book';

const BookList = ({ navigation }: any) => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const { searchResults, isLoading } = useSelector((state: RootState) => state.books);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const loadInitialBooks = async () => {
      dispatch(setLoading(true));
      try {
        const results = await openLibraryService.searchBooks('popular', 15);
        dispatch(setSearchResults(results));
      } catch (error: any) {
        dispatch(setError(error.message));
      } finally {
        dispatch(setLoading(false));
      }
    };
    loadInitialBooks();
  }, [dispatch]);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      dispatch(setSearchResults([]));
      return;
    }

    dispatch(setLoading(true));
    try {
      const results = await openLibraryService.searchBooks(searchQuery, 15);
      dispatch(setSearchResults(results));
    } catch (error: any) {
      dispatch(setError(error.message));
    }
  };

  const BookCard = ({ item }: { item: Book }) => (
    <TouchableOpacity
      style={styles.cardContainer}
      activeOpacity={0.85}
      onPress={() => navigation.navigate('BookDetailsScreen', { book: item })}
    >
      <View style={styles.imageShadowWrapper}>
        <Image
          source={{
            uri: openLibraryService.getCoverUrl(item.cover_i, 'M'),
          }}
          style={styles.bookCover}
          resizeMode="cover"
        />
      </View>
      
      <View style={styles.detailsContainer}>
        <View style={styles.textGroup}>
          <Text style={styles.bookTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.bookAuthor} numberOfLines={1}>
            {item.author_name?.[0] || 'Unknown Author'}
          </Text>
        </View>

        <View style={styles.footerRow}>
          {item.first_publish_year ? (
            <Text style={styles.publishYear}>{item.first_publish_year}</Text>
          ) : (
            <View />
          )}
          
          {item.ratings_average && (
            <View style={styles.ratingChip}>
              <Text style={styles.ratingStar}>✦</Text>
              <Text style={styles.ratingNumber}>
                {item.ratings_average.toFixed(1)}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.mainContainer}>
      {/* Editorial Header */}
      <View style={styles.brandHeader}>
        <Text style={styles.brandSubtitle}>Curated Literature</Text>
        <Text style={styles.brandTitle}>Design Digest</Text>
      </View>

      <TouchableOpacity onPress={() => {
        isAuthenticated ? false : null
      }} style={{ position: 'absolute', top: 24, right: 28, zIndex: 10 }}>
        <Text style={{}}>Logout</Text>
      </TouchableOpacity>

      {/* Floating Modern Input Wrapper */}
      <View style={styles.filterBar}>
        <TextInput
          style={styles.minimalInput}
          placeholder="Search titles, authors or topics..."
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (text.length > 2) {
              handleSearch(text);
            }
          }}
          placeholderTextColor="#A0A0A5"
          clearButtonMode="while-editing"
        />
      </View>

      {/* Content Rendering Block */}
      {isLoading ? (
        <View style={styles.centerViewport}>
          <ActivityIndicator size="small" color="#0B0B0C" />
        </View>
      ) : searchResults.length > 0 ? (
        <FlatList
          data={searchResults}
          renderItem={({ item }) => <BookCard item={item} />}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.listLayout}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.centerViewport}>
          <Text style={styles.statusMessageText}>
            {query ? 'No matching editions found.' : 'Begin typing to canvas the index.'}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FAFAFC',
  },
  brandHeader: {
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 12,
  },
  brandSubtitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8A8A8F',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 6,
  },
  brandTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: '#0B0B0C',
    letterSpacing: -1,
  },
  filterBar: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    marginBottom: 8,
  },
  minimalInput: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 15,
    color: '#0B0B0C',
    fontWeight: '500',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
  },
  listLayout: {
    paddingHorizontal: 28,
    paddingTop: 8,
    paddingBottom: 40,
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: 'transparent',
  },
  imageShadowWrapper: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
  },
  bookCover: {
    width: 95,
    height: 140,
    borderRadius: 12,
    backgroundColor: '#E5E5EA',
  },
  detailsContainer: {
    flex: 1,
    height: 124,
    marginLeft: 20,
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  textGroup: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0B0B0C',
    lineHeight: 22,
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6E6E73',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  publishYear: {
    fontSize: 13,
    fontWeight: '600',
    color: '#AEAED2',
  },
  ratingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0B0B0C',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  ratingStar: {
    color: '#FFD60A',
    fontSize: 11,
    marginRight: 4,
    marginTop: -2,
  },
  ratingNumber: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  centerViewport: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 48,
  },
  statusMessageText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
    fontWeight: '500',
  },
});

export default BookList;