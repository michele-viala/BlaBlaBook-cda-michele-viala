<script lang="ts">
  import BookCard from "../lib/BookCard.svelte";
  import SearchBar from "../lib/SearchBar.svelte";
  import type BookSearchResult from "../lib/types/business";
  import placeholderCover from "../assets/book_covers/placeholder.png";
  import { Plus } from "@lucide/svelte";
  import { searchBook, getBook } from "../lib/google_api/requester.ts";
  import { addBookToLibrary } from "../lib/api/requester";
  import type { bookDTO } from "../../../shared/types/bookTypes";

  let query = $state("");
  let searchSubmitted = $state(false);
  let bookSearchResults = $state([]);
// Avec $state comme tes autres variables
  let addMessages = $state({});

  async function submitSearch(event: SubmitEvent) {
    event.preventDefault();
    const results = await searchBook(query);

    console.log("Résultat brut de l'API:", results);
    console.log("Liste des items:", results.items);

    bookSearchResults = results.items.map(item => {
      return {
        googleId: item.id,
        title: item.volumeInfo.title,
        authors: item.volumeInfo.authors,
        publishedDate: item.volumeInfo.publishedDate?.slice(0, 4),
        thumbnail: item.volumeInfo.imageLinks?.thumbnail,
        selfLink: item.selfLink,
      };
    });


    searchSubmitted = true;
  }
  console.log("bookSearchResults après map:", bookSearchResults);

  async function addBook(link: string, googleId: string) {
    // on récupère les infos du livre depuis google api
    const googleBookData = await getBook(link);

    // on fait un DTO
    const bookDTO: bookDTO = {
      googleId: googleBookData.id,
      title: googleBookData.volumeInfo.title,
      authors: googleBookData.volumeInfo.authors,
      publisher: googleBookData.volumeInfo.publisher,
      description: googleBookData.volumeInfo.description,
      publishedDate: googleBookData.volumeInfo.publishedDate,
      numberOfPages: googleBookData.volumeInfo.pageCount,
      language: googleBookData.volumeInfo.language,
      coverUrl: googleBookData.volumeInfo.imageLinks.large,
      googleRating: googleBookData.volumeInfo.averageRating,
      themes: googleBookData.volumeInfo.categories,
    };

    const response = await addBookToLibrary(bookDTO);

    console.log("Réponse API:", response); // <-- pour vérifier
    addMessages = { ...addMessages, [googleId]: response.data.message };
    console.log("addMessages après update :", addMessages);

}

</script>

<main>
  <SearchBar
    bind:value={query}
    {submitSearch}
  />

  {#if bookSearchResults.length > 0}
    <h1>{bookSearchResults.length} résultats pour : "{query}"</h1>

    <div class="table-container">
      <table class="table table-striped table-hover">
        <thead>
          <tr>
            <th>Couverture</th>
            <th>Titre</th>
            <th>Auteur(s)</th>
            <th>Parution</th>
            <th>Ajouter</th>
          </tr>
        </thead>

        <tbody>
          {#each bookSearchResults as result}
            <tr>
              <td>
                {#if result.thumbnail}
                  <img
                    src={result.thumbnail}
                    width="60"
                    height="90"
                    alt="Couverture : {result.title}"
                  />
                {:else}
                  <img
                    src={placeholderCover}
                    width="60"
                    height="90"
                    alt="Couverture manquante"
                  />
                {/if}
              </td>

              <td>
                <!-- <a href={`/book_details?q=${doc.key}`}> -->
                {result.title}
                <!-- </a> -->
              </td>

              <td>
                {#if result.authors}
                  {result.authors.join(", ")}
                {:else}
                  -
                {/if}
              </td>

              <td>{result.publishedDate}</td>

              <td>
                <button
                  class="add-button"
                  onclick={() => {
                    addBook(result.selfLink, result.googleId);
                  }}
                >
                  <Plus />
                </button>

                {#if addMessages[result.googleId]}
                  <p class="add-message">{addMessages[result.googleId]}</p>
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {:else if bookSearchResults.length === 0}
    {#if searchSubmitted}
      <h1>0 résultats pour : "{query}"</h1>
    {/if}
  {/if}
</main>

<style>
  main {
    padding: 4rem;
    width: 100%;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2rem;
  }

  .table-container {
    width: 80%;
    padding: 0 2rem;

    display: flex;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
  }

  /* Style général de la table */
  .table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.95rem;
    color: #212529;
  }

  /* Bordures et espacements */
  .table th,
  .table td {
    padding: 0.75rem;
    vertical-align: middle;
    text-align: left;
  }

  /* En-tête */
  .table thead th {
    border-bottom: 1px solid var(--dark-green);
    font-weight: 600;
    color: #495057;
  }

  /* Centre l'image dans sa cellule */
  .table td:first-child {
    text-align: center; /* Centre horizontalement */
    vertical-align: middle; /* Centre verticalement */
  }

  .table td:first-child img {
    display: block; /* Supprime l’espace blanc sous l’image */
    margin: 0 auto; /* Centre l’image dans la cellule */
  }

  .table-hover tbody tr {
    font-weight: 500;
  }

  /* Effet au survol */
  .table-hover tbody tr:hover {
    background-color: var(--transparent-yellow);
    transition: 150ms;
  }

  /* Coins arrondis et ombre douce */
  .table-container {
    overflow: hidden;
    background: #fff;
  }

  /* Couverture (image) */
  .table img {
    border-radius: 2px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  }

  .add-button {
    height: 36px;
    width: 36px;

    border-radius: 100%;
    padding: 5px;
    transition: 150ms;

    display: flex;
    justify-content: center;
    align-items: center;
  }

  .add-button:hover {
    background-color: var(--dark-green);
    color: var(--yellow);
  }

  .add-message {
    font-size: 1rem;
    color: red;
  }
</style>
