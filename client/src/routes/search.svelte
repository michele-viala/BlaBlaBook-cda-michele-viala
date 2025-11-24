<script lang="ts">
  import SearchBar from "../lib/SearchBar.svelte";
  import placeholderCover from "../assets/book_covers/placeholder.png";
  import { searchBook, getGoogleVolume } from "../lib/google_api/requester";
  import { addBookToLibrary } from "../lib/api/requester";
  import { googleVolumeToDTO } from "../lib/mappers/mappers";
  import { Toaster, toast } from "svelte-sonner";
  import { searchData } from "../lib/store/search_data.svelte";

  import { ChevronUp, ChevronDown } from "@lucide/svelte";

  let query = $state("");
  let searchSubmitted = $state(false);
  // key = title | author | publishedDate
  // let sortKey = $state(null);
  let sortKey = $state("title");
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

  <div class="search-container">
    <SearchBar
      bind:value={query}
      {handleSearch}
    />

    {#if searchSubmitted}
      <div class="sort-container">
        <select
          name="sort"
          bind:value={sortKey}
          onchange={() => sortResults(sortKey)}
        >
          <option
            value="title"
            selected>Titre</option
          >
          <option value="authors">Auteur</option>
          <option value="publishedDate">Publié en</option>
        </select>

        <button
          onclick={() => {
            sortOrder === "asc" ? (sortOrder = "desc") : (sortOrder = "asc");
            sortResults(sortKey);
          }}
        >
          {#if sortOrder === "asc"}
            <ChevronDown color="var(--orange)" />
          {:else}
            <ChevronUp color="var(--orange)" />
          {/if}
        </button>
      </div>
    {/if}
  </div>

  {#if searchData.bookDTOs.length > 0}
    <h2 class="results-number">
      {searchData.bookDTOs.length} résultats pour : "{query}"
    </h2>

    {#each searchData.bookDTOs as result}
      <div class="search-result">
        <div class="img-container">
          {#if result.coverUrl}
            <img
              src={result.coverUrl}
              alt={"Couverture du livre " + result.title}
            />
          {:else}
            <img
              src={placeholderCover}
              alt="Couverture manquante"
            />
          {/if}
        </div>

        <div class="result-body">
          <div class="info-container">
            <a
              class="clickable"
              href="/toto/{result.selfLink.split('/').pop()}"
              style="cursor: pointer;"
            >
              <h3>{result.title}</h3>
            </a>

            <h5>
              <span class="light">de</span>
              {#if result.authors}
                {result.authors.join(", ")}
              {:else}
                Auteur inconnu
              {/if}
            </h5>

            {#if result.publishedDate}
              <h5>
                <span class="light">publié en</span>
                {new Date(result.publishedDate).getFullYear()}
              </h5>
            {/if}
          </div>

          <button
            class="add-btn"
            onclick={() => {
              importGoogleBook(result.selfLink);
            }}>Ajouter</button
          >
        </div>
      </div>
    {/each}
  {:else if searchData.bookDTOs.length === 0}
    {#if searchSubmitted}
      <h2>0 résultats pour : "{query}"</h2>
    {/if}
  {/if}
</main>

<style>
  main {
    padding: 1rem;
    width: 100%;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .search-container {
    width: 100%;

    display: flex;
    justify-content: space-evenly;
    align-items: center;

    .sort-container {
      padding: 0.33rem 1rem;
      border-radius: 40px;
      background-color: var(--transparent-yellow);
      border: 2px solid var(--orange);

      display: flex;
      justify-content: space-between;
      align-items: center;

      select,
      ::picker(select) {
        appearance: base-select;
      }

      select {
        appearance: none;
        -webkit-appearance: none;
        -moz-appearance: none;

        border: none;
        background-color: transparent;
        color: var(--orange);
        font-weight: 600;
      }

      select:hover {
        cursor: pointer;
      }

      select::picker-icon {
        color: var(--dark-green);
        font-size: 0.75rem;

        display: flex;
        justify-content: center;
        align-items: center;
      }

      /* Removed ::picker(select) pseudo-element due to lack of browser support.
         If custom picker styling is needed, consider using a wrapper and a positioned icon. */

      option {
        padding: 0.5rem 1rem;
        display: flex;
        justify-content: flex-start;
      }

      option:hover {
        cursor: pointer;
      }

      option::checkmark {
        order: 1;
        margin-left: auto;
        content: "";
      }
    }
  }

  .results-number {
    margin: 2rem 0;
  }

  .search-result {
    width: 100%;
    padding: 1rem 0;
    border-top: 1px solid gray;

    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 1rem;

    color: var(--dark-green);

    .img-container {
      max-width: 75px;

      img {
        border-radius: 2px;
      }
    }

    .result-body {
      height: 100%;
      width: 100%;

      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: start;

      .add-btn {
        align-self: flex-end;
        font-weight: 600;

        background-color: var(--dark-green);
        color: var(--yellow);
        padding: 0.5rem 1rem;

        border-radius: 20px;
      }
    }
  }

  .light {
    font-weight: 500;
  }

  .clickable h3 {
  transition: transform 0.2s ease-in-out; /* animation fluide */
}

.clickable:hover h3 {
  transform: scale(1.05); /* agrandissement de 5% */
}

  @media (min-width: 768px) {
    .search-result {
      max-width: 40vw;
    }

    .search-container {
      justify-content: center;
      gap: 2rem;
    }
  }
</style>
