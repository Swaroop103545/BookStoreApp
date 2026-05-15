export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
  description?: string;
  ratings_average?: number;
  number_of_pages?: number;
}

export interface BookDetail extends Book {
  works: string[];
  publishers?: string[];
  publish_date?: string;
  description?: string | { value: string };
}

export interface BookEdition {
  key: string;
  title: string;
  covers?: number[];
  isbn?: string;
  publish_date?: string;
  publishers?: string[];
}
