<script lang="ts">
  import SearchBar from "../lib/SearchBar.svelte";
  import placeholderCover from "../assets/book_covers/placeholder.png";
  import { Plus } from "@lucide/svelte";
  import { searchBook, getGoogleVolume } from "../lib/google_api/requester";
  import { addBookToLibrary } from "../lib/api/requester";
  import { googleVolumeToDTO } from "../lib/mappers/mappers";
  import { Toaster, toast } from "svelte-sonner";
  import { searchData } from "../lib/store/search_data.svelte";

  import { ChevronUp, ChevronDown, ChevronsUpDown } from "@lucide/svelte";

  let query = $state("");
  let searchSubmitted = $state(false);
  // key = title | author |publishedDate
  let sortKey = $state(null);
  let sortOrder = $state("asc");

  async function handleSearch(event: SubmitEvent) {
    event.preventDefault();

    // Récupère les résultats de recherche bruts depuis Google Books
    const response = await searchBook(query);
    // Convertit chaque volume Google en DTO interne
    searchData.bookDTOs = response.items?.map(googleVolumeToDTO) ?? [];

    searchSubmitted = true;
  }

  async function importGoogleBook(volumeLink: string) {
    // Récupère les données brutes du livre depuis Google Books
    const volume = await getGoogleVolume(volumeLink);
    // Convertit le volume Google en format DTO interne
    const DTO = googleVolumeToDTO(volume);
    // Ajoute le livre à la bibliothèque de l'utilisateur
    const result = await addBookToLibrary(DTO);

    // L'API renvoie soit { success, status, message } soit { success, status, data }
    const message =
      result.message ?? result.data?.message ?? "Opération terminée";

    if (!result.ok) {
      toast.error(String(message));
    } else {
      toast.success(String(message));
    }
  }

  function sortResults(key: string) {
    // → On inverse l'ordre du tri en cliquant sur la même colonne(asc <-> desc)
    if (sortKey === key) {
      sortOrder = sortOrder === "asc" ? "desc" : "asc";
    } else {
      sortKey = key;
      sortOrder = "asc";
    }

    // On crée une copie du tableau avant de trier(important pour déclencher la réactivité de Svelte)
    searchData.bookDTOs = [...searchData.bookDTOs].sort((a, b) => {
      // Récupère les deux valeurs à comparer
      let v1 = a[key] ?? "";
      let v2 = b[key] ?? "";

      // Si la valeur est un tableau (ex : auteurs), on le convertit en string
      // pour pouvoir comparer facilement (ex: ["A", "B"] → "A, B")
      if (Array.isArray(v1)) v1 = v1.join(", ");
      if (Array.isArray(v2)) v2 = v2.join(", ");

      // L'ordre dépend du sortOrder :
      // - asc : v1 < v2 → -1
      // - desc : v1 < v2 → +1 (inverse)
      if (v1 < v2) return sortOrder === "asc" ? -1 : 1;
      if (v1 > v2) return sortOrder === "asc" ? 1 : -1;

      // Les deux valeurs sont identiques → ordre égal
      return 0;
    });
  }
</script>

<main>
  <Toaster />
  <SearchBar
    bind:value={query}
    {handleSearch}
  />

  {#if searchData.bookDTOs.length > 0}
    <h1>{searchData.bookDTOs.length} résultats pour : "{query}"</h1>

    <div class="table-container">
      <table class="table table-striped table-hover">
        <thead>
          <tr>
            <th>Couverture</th>

            <th>
              <div class="th-content">
                <span class="th-text">Titre</span>
                <div class="sort-buttons">
                  {#if sortKey === "title"}
                    {#if sortOrder === "asc"}
                      <ChevronUp
                        color="#185250"
                        class="sort-icon active"
                        onclick={() => sortResults("title")}
                      />
                    {:else}
                      <ChevronDown
                        color="#185250"
                        class="sort-icon active"
                        onclick={() => sortResults("title")}
                      />
                    {/if}
                  {:else}
                    <div class="sort-buttons">
                      <ChevronsUpDown
                        color="#185250"
                        class="sort-icon"
                        onclick={() => sortResults("title")}
                      />
                    </div>
                  {/if}
                </div>
              </div>
            </th>

            <th>
              <div class="th-content">
                <span class="th-text">Auteurs</span>
                <div class="sort-buttons">
                  {#if sortKey === "authors"}
                    {#if sortOrder === "asc"}
                      <ChevronUp
                        color="#185250"
                        class="sort-icon active"
                        onclick={() => sortResults("authors")}
                      />
                    {:else}
                      <ChevronDown
                        color="#185250"
                        class="sort-icon active"
                        onclick={() => sortResults("authors")}
                      />
                    {/if}
                  {:else}
                    <div class="sort-buttons">
                      <ChevronsUpDown
                        color="#185250"
                        class="sort-icon"
                        onclick={() => sortResults("authors")}
                      />
                    </div>
                  {/if}
                </div>
              </div>
            </th>

            <th>
              <div class="th-content">
                <span class="th-text">Parution</span>
                <div class="sort-buttons">
                  {#if sortKey === "publishedDate"}
                    {#if sortOrder === "asc"}
                      <ChevronUp
                        color="#185250"
                        class="sort-icon active"
                        onclick={() => sortResults("publishedDate")}
                      />
                    {:else}
                      <ChevronDown
                        color="#185250"
                        class="sort-icon active"
                        onclick={() => sortResults("publishedDate")}
                      />
                    {/if}
                  {:else}
                    <div class="sort-buttons">
                      <ChevronsUpDown
                        color="#185250"
                        class="sort-icon"
                        onclick={() => sortResults("publishedDate")}
                      />
                    </div>
                  {/if}
                </div>
              </div>
            </th>
            <th>Ajouter</th>
          </tr>
        </thead>

        <tbody>
          {#each searchData.bookDTOs as result}
            <tr>
              <td>
                {#if result.coverUrl}
                  <img
                    src={result.coverUrl}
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
                <a
                  class="clickable"
                  href="/toto/{result.selfLink.split('/').pop()}"
                  style="cursor: pointer;"
                >
                  {result.title}
                </a>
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
                    importGoogleBook(result.selfLink);
                  }}
                >
                  <Plus />
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {:else if searchData.bookDTOs.length === 0}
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

  .th-content {
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }

  .sort-buttons {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .clickable {
    cursor: pointer;
    transition: font-size 0.2s ease;
  }

  .clickable:hover {
    font-size: 1.1em;
  }
</style>
