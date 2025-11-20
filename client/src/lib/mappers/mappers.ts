import type { ApiBook } from "../../types/api";
import type { GoogleBooksVolume } from "../../types/google_api";
import type {
  ApiBookDTO,
  GoogleBookDTO,
} from "../../../../api/src/types/bookTypes";

export function googleVolumeToDTO(volume: GoogleBooksVolume): GoogleBookDTO {
  const info = volume.volumeInfo;

  // Description brute renvoyée par Google
  const rawDescription = info.description ?? null;

  // Description nettoyée des balises HTML
  const cleanDescription =
    rawDescription !== null ?
      rawDescription.replace(/<\/?[^>]+(>|$)/g, "").trim()
      : null;

  const publishedDate = info.publishedDate ?? null;
  const formattedDate = publishedDate ? publishedDate.slice(0, 10) : null;

  return {
    googleId: volume.id,
    selfLink: volume.selfLink ?? null,
    title: info.title ?? null,
    authors: info.authors ?? null,
    publisher: info.publisher ?? null,
    description: cleanDescription,
    publishedDate: info.publishedDate ?? null,
    numberOfPages: info.pageCount ?? null,
    language: info.language ?? null,
    coverUrl:
      info.imageLinks?.extraLarge ??
      info.imageLinks?.large ??
      info.imageLinks?.medium ??
      info.imageLinks?.small ??
      info.imageLinks?.thumbnail ??
      info.imageLinks?.smallThumbnail ??
      null,
    googleRating: info.averageRating ?? null,
    themes: info.categories ?? null,
  };
}

export function apiBookToDTO(book: ApiBook): ApiBookDTO {
  return {
    id: book.id,
    title: book.title,
    description: book.description,
    publishDate: book.publishDate,
    numberOfPages: book.numberOfPages,
    language: book.language,
    coverUrl: book.coverUrl,
    googleId: book.googleId,
    googleRating: book.googleRating,
    publisherName: book.publisher.name,
    ratings: book.users
      .filter(userEntry => userEntry.note !== null)
      .map(userEntry => ({
        rating: userEntry.note,
        userId: userEntry.userId,
      })),
    comments: book.users.map(userEntry => ({
      comment: userEntry.comment,
      userId: userEntry.userId,
    })),
    statuses: book.users.map(userEntry => ({
      status: userEntry.status,
      userId: userEntry.userId,
    })),
    authors: book.authors.map(authorEntry => authorEntry.author.name),
    themes: book.themes.map(themeEntry => themeEntry.theme.name),
    addedAt: book.addedAt,
  };
}
