import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToBookshelf } from '../redux/reducers/bookshelfSlice';
import { RootState, AppDispatch } from '../redux/store';
import openLibraryService from '../services/openLibrary';
import { Book } from '../types/book';
import { bookshelfService } from '../services/bookshelfService';

const BookDetails = ({ route, navigation }: any) => {
  const { book } = route.params as { book: Book };
  const [selectedCategory, setSelectedCategory] = useState<'favorite' | 'half_read' | 'read_later' | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { uid } = useSelector((state: RootState) => state.auth);

  const handleAddToBookshelf = async (status: 'favorite' | 'half_read' | 'read_later') => {
    if (!uid) {
      Alert.alert('Error', 'User not authenticated');
      return;
    }

    try {
      const entry = {
        id: book.key,
        title: book.title,
        author: book.author_name?.[0] || 'Unknown',
        cover: openLibraryService.getCoverUrl(book.cover_i),
        olid: book.key,
        status,
        readingProgress: 0,
        dateAdded: Date.now(),
        dateCompleted: null,
        rating: null,
        notes: '',
      };

      await bookshelfService.addBookToBookshelf(uid, entry);
      dispatch(addToBookshelf(entry));
      Alert.alert('Success', `Book added to ${status.replace('_', ' ')}`);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const description = openLibraryService.getDescription(book.description);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image
          source={{ uri: openLibraryService.getCoverUrl(book.cover_i, 'L') }}
          style={styles.cover}
        />

        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>by {book.author_name?.[0] || 'Unknown Author'}</Text>

        {book.first_publish_year && (
          <Text style={styles.year}>Published: {book.first_publish_year}</Text>
        )}

        {book.ratings_average && (
          <Text style={styles.rating}>⭐ {book.ratings_average.toFixed(1)} / 5</Text>
        )}

        {description && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>About</Text>
            <Text style={styles.description}>{description}</Text>
          </View>
        )}

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.button, selectedCategory === 'favorite' && styles.selectedButton]}
            onPress={() => handleAddToBookshelf('favorite')}
          >
            <Text style={styles.buttonText}>❤️ Favorite</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, selectedCategory === 'half_read' && styles.selectedButton]}
            onPress={() => handleAddToBookshelf('half_read')}
          >
            <Text style={styles.buttonText}>📖 Half Read</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, selectedCategory === 'read_later' && styles.selectedButton]}
            onPress={() => handleAddToBookshelf('read_later')}
          >
            <Text style={styles.buttonText}>📝 Read Later</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.readButton}
          onPress={() => navigation.navigate('ReaderScreen', { book })}
        >
          <Text style={styles.readButtonText}>Start Reading</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  cover: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  author: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  year: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  rating: {
    fontSize: 14,
    color: '#ff9500',
    marginBottom: 20,
    fontWeight: '600',
  },
  descriptionContainer: {
    marginBottom: 20,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  button: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  readButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  readButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BookDetails;
