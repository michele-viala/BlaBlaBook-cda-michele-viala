export type bookDTO = {
  googleId: string;
  title: string;
  authors: string[];
  publisher: string;
  description: string;
  publishedDate: string;
  numberOfPages: number;
  language: string;
  coverUrl: string | undefined;
  googleRating: number;
  themes: string[];
};

export type bookDeleteDTO = {
  googleId: string;
};
