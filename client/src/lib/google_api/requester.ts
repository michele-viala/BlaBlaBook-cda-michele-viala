import type { GoogleBooksSearchResult } from "../../types/google_api";

const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;

if (!apiKey) {
  throw new Error("Missing VITE_GOOGLE_BOOKS_API_KEY environment variable");
}

export async function searchBook(
  query: string
): Promise<GoogleBooksSearchResult> {
  const url =
    `https://www.googleapis.com/books/v1/volumes` +
    `?q=${encodeURIComponent(query)}` +
    `&maxResults=40` +
    `&key=${apiKey}`;

  try {
    const response = await fetch(url);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Erreur Google Books API :\n", error);
    throw new Error("Impossible de récupérer les livres");
  }
}

export async function getGoogleVolume(link: string) {
  try {
    const response = await fetch(link);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    console.log(data);

    return data;
  } catch (error) {
    console.error("Erreur Google Books API :\n", error);
    throw new Error("Impossible de récupérer le livre");
  }
}

export async function getHomepageBooks(nbOfBooks: number) {
  const url =
    `https://www.googleapis.com/books/v1/volumes` +
    `?q=subject:fiction` +
    `&orderBy=newest` +
    `&maxResults=${nbOfBooks}`;

  try {
    const response = await fetch(url);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erreur Google Books API :\n", error);
    throw new Error("Impossible de récupérer les livres");
  }
}
