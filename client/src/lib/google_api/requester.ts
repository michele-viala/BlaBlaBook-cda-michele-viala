const apiKey = "AIzaSyB5PVE6ySR6T2_81kuU4w4MLKQu-Ecu_mk";

export async function searchBook(query: string) {
  const url = `https://www.googleapis.com/books/v1/volumes?q=${query}&key=${apiKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    return await response.json();
  } catch (err) {
    console.error("Erreur API :\n", err);
    throw new Error("Impossible de récupérer les livres");
  }
}
