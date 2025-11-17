export type GoogleBookDTO = {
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
  ratings: { rating: number | null; userId: number }[] | null;
  comments: { comment: string; userId: number }[] | null;
  statuses: { status: string; userId: number }[] | null;
  publisherName: string;
  authors: string[];
  themes: string[];
  addedAt: string;
};

export type bookDeleteDTO = {
  googleId: string;
};
