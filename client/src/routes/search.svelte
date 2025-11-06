<script lang="ts">
  import BookCard from "../lib/BookCard.svelte";
  import SearchBar from "../lib/SearchBar.svelte";
  import Loader from "../lib/Loader.svelte";
  import placeholderCover from "../assets/book_covers/placeholder.png";
  import { Plus } from "@lucide/svelte";
  import { onMount } from "svelte";
  import { searchBook } from "../lib/open_lib_api/requester.ts";

  let query = $state("");
  let results = $state([]);

  $inspect(results);

  async function submitSearch(event: SubmitEvent) {
    event.preventDefault();
    results = await searchBook(query);
  }

  function sendBookToBackend() {
    // Get book data
    // Send it to the correct endpoint
  }
</script>

<main>
  <SearchBar
    bind:value={query}
    {submitSearch}
  />

  {#if results.numFound > 0}
    <h1>{results.numFound} résultats pour : "{results.q}"</h1>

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
          {#each results.docs as doc}
            <tr>
              <td>
                {#if doc.cover_i}
                  <img
                    src="https://covers.openlibrary.org/b/id/{doc.cover_i}-L.jpg"
                    width="60"
                    height="90"
                    alt="Couverture : {doc.title}"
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
                <a href={`/book_details?q=${doc.key}`}>
                  {doc.title}
                </a>
              </td>

              <td>
                {#if doc.author_name}
                  {doc.author_name.join(", ")}
                {:else}
                  -
                {/if}
              </td>

              <td>{doc.first_publish_year}</td>

              <td>
                <button
                  class="add-button"
                  onclick={sendBookToBackend}
                >
                  <Plus />
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {:else if results.numFound === 0}
    <h1>0 résultats pour : "{results.q}"</h1>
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
</style>
