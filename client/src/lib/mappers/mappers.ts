import type { bookDTO } from "../../../../shared/types/bookTypes";
import type { GoogleBooksVolume } from "../types/google_api";

export function googleVolumeToDTO(volume: GoogleBooksVolume): bookDTO {
  const info = volume.volumeInfo;

  return {
    googleId: volume.id,
    selfLink: volume.selfLink ?? null,
    title: info.title ?? null,
    authors: info.authors ?? null,
    publisher: info.publisher ?? null,
    description: info.description ?? null,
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
