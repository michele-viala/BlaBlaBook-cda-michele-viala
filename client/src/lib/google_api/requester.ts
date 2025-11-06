const apiKey = "AIzaSyB5PVE6ySR6T2_81kuU4w4MLKQu-Ecu_mk";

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
