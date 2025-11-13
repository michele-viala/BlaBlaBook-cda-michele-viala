export interface OpenLibraryBookData {
  title: string;
  description: string;
  isbn: string;
  publishDate: string;
  numberOfPages: number;
  coverId: number;
  openLibraryId: string;
  authors: Array<{
    firstname: string;
    lastname: string;
    openLibraryId?: string;
  }>;
  publisher: {
    name: string;
    openLibraryId?: string;
  };
  themes?: Array<{
    name: string;
  }>;
}

export interface AddBookResult {
  success: boolean;
  message: string;
  book?: any;
  alreadyInLibrary: boolean;
}
