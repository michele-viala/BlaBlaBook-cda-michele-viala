import "dotenv/config";

declare const process: {
  env: { [key: string]: string | undefined };
};

const apiKey = process.env.GOOGLE_BOOKS_API_KEY;

export async function searchBook(query: string) {
  const url = `https://www.googleapis.com/books/v1/volumes?q=${query}&key=${apiKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    return data.items[0];
  } catch (err) {
    console.error("Erreur API :\n", err);
    throw new Error("Impossible de récupérer les livres");
  }
}

console.log(await searchBook("azkaban"));
