export type bookDTO = {
  googleId: string;
  title: string | null;
  authors: string[] | null;
  publisher: string | null;
  description: string | null;
  publishedDate: string | null;
  numberOfPages: number | null;
  language: string | null;
  coverUrl: string | null;
  googleRating: number | null;
  themes: string[] | null;
  selfLink: string | null;
};

export type bookDeleteDTO = {
  googleId: string;
};
