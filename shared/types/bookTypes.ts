export type bookDTO = {
  googleId: string;
  title: string;
  authors: string[];
  publisher: string;
  description: string;
  publishedDate: string;
  numberOfPages: number;
  language: string;
  coverUrl: string;
  googleRating: number;
  themes: string[];
};

export type bookDeleteDTO = {
  googleId: string;
};
