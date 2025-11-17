export type ApiBook = {
  id: number;
  title: string;
  description: string;
  publishDate: string;
  numberOfPages: number;
  language: string;
  coverUrl: string | null;
  googleId: string;
  googleRating: number | null;
  publisherId: number;
  createdAt: string;
  updatedAt: string;

  users: {
    bookId: number;
    userId: number;
    assignedAt: string;
    assignedBy: string;
    status: string;
    note: number | null;
    comment: string | null;
  }[];

  authors: {
    bookId: number;
    authorId: number;
    assignedAt: string;
    assignedBy: string;
    author: {
      id: number;
      name: string;
      createdAt: string;
      updatedAt: string;
    };
  }[];

  publisher: {
    id: number;
    name: string;
    createdAt: string;
    updatedAt: string;
  };

  themes: {
    bookId: number;
    themeId: number;
    assignedAt: string;
    assignedBy: string;
    theme: {
      id: number;
      name: string;
      createdAt: string;
      updatedAt: string;
    };
  }[];

  addedAt: string;
};

export type ApiBookDTO = {
  id: number;
  title: string;
  description: string;
  publishDate: string;
  numberOfPages: number;
  language: string;
  coverUrl: string | null;
  googleId: string;
  googleRating: number | null;
  publisherName: string;
  authors: string[];
  themes: string[];
  addedAt: string;
};
