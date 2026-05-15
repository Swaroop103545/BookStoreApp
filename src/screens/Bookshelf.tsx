import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { setBookshelf, setLoading } from '../redux/reducers/bookshelfSlice';
import { RootState, AppDispatch } from '../redux/store';
import openLibraryService from '../services/openLibrary';
import { bookshelfService } from '../services/bookshelfService';
import { BookshelfEntry } from '../types/bookshelf';

const Bookshelf = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'favorite' | 'half_read' | 'read_later' | 'read'>('favorite');
  const dispatch = useDispatch<AppDispatch>();
  const { uid } = useSelector((state: RootState) => state.auth);
  const bookshelf = useSelector((state: RootState) => state.bookshelf);
  const [isLoading, setIsLoading] = useState(false);

  // Use useFocusEffect to refresh data only when tab is focused (reduces unnecessary API calls)
  useFocusEffect(
    React.useCallback(() => {
      // Check if data is already loaded in Redux (from prefetch during signup)
      const hasData = bookshelf.favorites.length > 0 || bookshelf.halfRead.length > 0 || 
                      bookshelf.readLater.length > 0 || bookshelf.read.length > 0;
      
      // Only fetch if no data in Redux yet
      if (!hasData && uid) {
        loadBookshelf();
      }
    }, [uid, bookshelf])
  );

  const loadBookshelf = async () => {
    if (!uid) return;
    setIsLoading(true);
    try {
      const entries = await bookshelfService.getBookshelfBooks(uid);
      dispatch(setBookshelf(entries));
    } catch (error) {
      console.error('Error loading bookshelf:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getTabData = () => {
    switch (activeTab) {
      case 'favorite':
        return bookshelf.favorites;
      case 'half_read':
        return bookshelf.halfRead;
      case 'read_later':
        return bookshelf.readLater;
      case 'read':
        return bookshelf.read;
      default:
        return [];
    }
  };

  const BookItem = ({ item }: { item: BookshelfEntry }) => (
    <TouchableOpacity style={styles.bookItem}>
      <Image
        source={{ uri: item.cover }}
        style={styles.cover}
      />
      <View style={styles.bookInfo}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.author} numberOfLines={1}>{item.author}</Text>
        {activeTab === 'half_read' && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${item.readingProgress}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>{item.readingProgress}%</Text>
          </View>
        )}
        {activeTab === 'read' && item.rating && (
          <Text style={styles.rating}>{'⭐'.repeat(item.rating)}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  const tabData = getTabData();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📚 My Bookshelf</Text>
      </View>

      <View style={styles.tabs}>
        {(['favorite', 'half_read', 'read_later', 'read'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              activeTab === tab && styles.activeTab,
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab === 'favorite'
                ? '❤️'
                : tab === 'half_read'
                ? '📖'
                : tab === 'read_later'
                ? '📝'
                : '✓'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {isLoading ? (
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : tabData.length > 0 ? (
        <FlatList
          data={tabData}
          renderItem={({ item }) => <BookItem item={item} />}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.centerContent}>
          <Text style={styles.emptyText}>No books in this category</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  tabText: {
    fontSize: 16,
    color: '#999',
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  bookItem: {
    flexDirection: 'row',
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cover: {
    width: 60,
    height: 90,
    borderRadius: 4,
    backgroundColor: '#eee',
  },
  bookInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  author: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#eee',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
  },
  progressText: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  rating: {
    fontSize: 12,
    marginTop: 4,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

export default Bookshelf;
