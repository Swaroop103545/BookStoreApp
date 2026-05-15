import axios from 'axios';
import { Book, BookDetail, BookEdition } from '../types/book';

const OPEN_LIBRARY_API = 'https://openlibrary.org/api';
const OPEN_LIBRARY_BASE = 'https://openlibrary.org';
const COVERS_API = 'https://covers.openlibrary.org/b';

interface SearchResponse {
  docs: Book[];
  num_found: number;
  start: number;
}

export const openLibraryService = {
  async searchBooks(query: string, limit: number = 10, offset: number = 0): Promise<Book[]> {
    try {
      const response = await axios.get<SearchResponse>(
        `${OPEN_LIBRARY_BASE}/search.json`,
        {
          params: {
            title: query,
            limit,
            offset,
            fields: 'key,title,author_name,first_publish_year,cover_i,isbn,ratings_average',
          },
        }
      );
      return response.data.docs;
    } catch (error) {
      console.error('Error searching books:', error);
      throw error;
    }
  },

  async getBookDetails(olid: string): Promise<BookDetail> {
    try {
      const response = await axios.get<BookDetail>(
        `${OPEN_LIBRARY_BASE}${olid}.json`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching book details:', error);
      throw error;
    }
  },

  async getBookEditions(workKey: string): Promise<BookEdition[]> {
    try {
      const response = await axios.get(
        `${OPEN_LIBRARY_BASE}${workKey}/editions.json`
      );
      return response.data.entries || [];
    } catch (error) {
      console.error('Error fetching editions:', error);
      throw error;
    }
  },

  getCoverUrl(coverId: number | undefined, size: 'S' | 'M' | 'L' = 'M'): string {
    if (!coverId) {
      return 'https://via.placeholder.com/150x225?text=No+Cover';
    }
    return `${COVERS_API}/id/${coverId}-${size}.jpg`;
  },

  getDescription(desc: string | { value: string } | undefined): string {
    if (!desc) return '';
    if (typeof desc === 'string') return desc;
    return desc.value || '';
  },
};

export default openLibraryService;
