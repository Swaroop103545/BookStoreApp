import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { useDispatch, useSelector } from 'react-redux';
import { updateBookshelfEntry } from '../redux/reducers/bookshelfSlice';
import { incrementStreak, addPages } from '../redux/reducers/streakSlice';
import { RootState, AppDispatch } from '../redux/store';
import openLibraryService from '../services/openLibrary';
import { Book } from '../types/book';

const Reader = ({ route, navigation }: any) => {
  const { book } = route.params as { book: Book };
  const [readingProgress, setReadingProgress] = useState(0);
  const dispatch = useDispatch<AppDispatch>();

  const handleProgressChange = (value: number) => {
    setReadingProgress(value);
  };

  const handleMarkAsComplete = () => {
    dispatch(incrementStreak());
    dispatch(addPages(Math.round((readingProgress / 100) * (book.number_of_pages || 200))));
    navigation.goBack();
  };

  const mockContent = `Chapter 1: The Beginning\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{book.title}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.chapterTitle}>Chapter 1</Text>
        <Text style={styles.text}>{mockContent}</Text>
      </ScrollView>

      <View style={styles.controls}>
        <Text style={styles.progressLabel}>Reading Progress: {Math.round(readingProgress)}%</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          value={readingProgress}
          onValueChange={handleProgressChange}
          step={5}
        />

        <TouchableOpacity
          style={styles.completeButton}
          onPress={handleMarkAsComplete}
        >
          <Text style={styles.completeButtonText}>✓ Mark Progress</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafaf8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  content: {
    padding: 20,
    paddingBottom: 150,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  controls: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 15,
  },
  completeButton: {
    backgroundColor: '#34C759',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  completeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Reader;
