/*
Open Library API distingue les oeuvres (works) et les livres (books).
Un livre est une édition spécifique d'une oeuvre, c'est à dire l'objet physique.
L'API expose des endpoints différents pour 'works' et 'books'.
Le numéro ISBN n'est trouvable que sur un livre spécifique, donc on utilise l'endpoint '/books'.
Le synopsis, lui, est trouvable sur l'oeuvre donc on utilise l'endpoint '/works'.
Pour les auteurs, il faut utiliser l'endpoint '/authors'.
Il faut donc faire plusieurs requêtes sur des endpoints différents pour récupérer toutes les données nécessaires à notre livre.
*/

import type { OLDoc, OLBook, OLWork, OLAuthor } from "./types.js";

export class Book {
  title: string;
  authors: string[];
  description: string;
  isbn: string;
  publishDate: string;
  numberOfPages: number;
  coverURL: string;

  constructor(
    title: string = "",
    authors: string[] = [],
    description: string = "",
    isbn: string = "",
    publishDate: string = "",
    numberOfPages: number = 0,
    coverURL: string = ""
  ) {
    this.title = title;
    this.authors = authors;
    this.description = description;
    this.isbn = isbn;
    this.publishDate = publishDate;
    this.numberOfPages = numberOfPages;
    this.coverURL = coverURL;
  }
}

export async function searchBook(query: string) {
  const response = await fetch(
    `https://openlibrary.org/search.json?q=${query}`
  );

  if (!response.ok)
    throw new Error("Erreur lors de la récupération des livres");

  const data = await response.json();

  // On transforme les résultats en données simplifiées
  // const results = data.docs.map((doc: OLDoc) => {
  //   return {
  //     title: doc.title,
  //     authors: doc.author_name,
  //     publishDate: doc.first_publish_year,
  //     coverID: doc.cover_edition_key,
  //   };
  // });

  // return results;
  return data;
}

export async function getBook(OLID: string): Promise<Book> {
  const apiBook = await fetchBook(OLID);
  const book = new Book();

  book.title = apiBook.title;
  book.authors = await fetchAuthors(apiBook.authors);
  book.description = await fetchDescription(apiBook);
  book.isbn =
    Array.isArray(apiBook.isbn_10) && apiBook.isbn_10.length > 0 ?
      apiBook.isbn_10[0]
    : "";
  book.numberOfPages = apiBook.number_of_pages;
  book.publishDate = apiBook.publish_date;
  book.coverURL = await fetchCover(apiBook);

  return book;
}

// Endpoint /books pour récupérer le livre spécifique
async function fetchBook(OLID: string): Promise<OLBook> {
  const response = await fetch(`https://openlibrary.org/books/${OLID}.json`);

  if (!response.ok)
    throw new Error("Erreur lors de la récupération des livres");

  const data = await response.json();
  return data;
}

// Endpoint /authors pour récupérer les auteurs et leurs infos
async function fetchAuthors(apiAuthors: { key?: string }[]): Promise<string[]> {
  let authors = [];

  for (const apiAuthor of apiAuthors) {
    const url = `https://openlibrary.org${apiAuthor.key}.json`;

    const response = await fetch(url);

    if (!response.ok)
      throw new Error("Erreur lors de la récupération des auteurs");

    const data = await response.json();
    authors.push(data.name);
  }

  return authors;
}

// Endpoint /works pour récupérer le synopsis
async function fetchDescription(apiBook: OLBook): Promise<string> {
  if (
    !apiBook.works ||
    !Array.isArray(apiBook.works) ||
    apiBook.works.length === 0 ||
    !apiBook.works[0].key
  ) {
    // Fallback: no work key available
    return "";
  }
  const key = apiBook.works[0].key;
  const url = `https://openlibrary.org${key}.json`;

  const response = await fetch(url);

  if (!response.ok)
    throw new Error("Erreur lors de la récupération du synopsis");

  const data = await response.json();
  return data.description;
}

async function fetchCover(apiBook: OLBook): Promise<string> {
  if (!apiBook.covers || apiBook.covers.length === 0) {
    // Fallback: return empty string or a default cover image URL
    return "";
  }
  const coverID = apiBook.covers[0];
  const url = `https://covers.openlibrary.org/b/id/${coverID}-L.jpg`;

  const response = await fetch(url);

  if (!response.ok)
    throw new Error("Erreur lors de la récupération de la couverture");

  return response.url;
}
