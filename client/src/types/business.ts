export type BookSearchResult = {
  googleId: string;
  title: string;
  authors: string[];
  thumbnail: string | undefined;
  publishedDate: string | undefined;
};

export class Book {
  title: string;
  description: string;
  publishDate: string;
  numberOfPages: number;
  coverURL: string;
  OLID: string;
  authors: string[];

  constructor(
    title: string = "",
    authors: string[] = [],
    description: string = "",
    publishDate: string = "",
    numberOfPages: number = 0,
    OLID: string = "",
    coverURL: string = ""
  ) {
    this.title = title;
    this.authors = authors;
    this.description = description;
    this.publishDate = publishDate;
    this.numberOfPages = numberOfPages;
    this.OLID = OLID;
    this.coverURL = coverURL;
  }
}

export type User = {
  username: string;
  email: string;
  password: string;
  confirmPassword?: string;
};

export type LoginUser = {
  email: string;
  password: string;
};
