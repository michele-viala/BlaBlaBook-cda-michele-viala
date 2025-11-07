const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;
if (!apiKey) {
  throw new Error("Missing VITE_GOOGLE_BOOKS_API_KEY environment variable");
}

export async function searchBook(query: string) {
  const url =
    `https://www.googleapis.com/books/v1/volumes` +
    `?q=${encodeURIComponent(query)}` +
    `&maxResults=10` +
    `&startIndex=0` +
    `&key=${apiKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log(response.url);

    return data;
  } catch (err) {
    console.error("Erreur API :\n", err);
    throw new Error("Impossible de récupérer les livres");
  }
}
