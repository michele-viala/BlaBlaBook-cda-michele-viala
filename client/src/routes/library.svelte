<script>
  import { onMount } from "svelte";
  import { getUserLibrary } from "../lib/api/requester";
  import BookCard from "../lib/BookCard.svelte";
  import SearchBar from "../lib/SearchBar.svelte";
  import { apiBookToDTO } from "../lib/mappers/mappers";

  let books = $state([]);
  let error = $state("");

  onMount(async () => {
    const result = await getUserLibrary();

    if (!result.ok) {
      error = result.message;
    } else {
      books = result.data.map(apiBookToDTO);
    }
  });

  function removeBookLocally(bookId) {
    books = books.filter(book => book.id !== bookId);
  }
</script>

<main>
  {#if error}
    <h2>Erreur : {error}</h2>
  {:else}
    <h1>Bonjour Thomas !</h1>

    <SearchBar />

    <div class="library-container">
      {#each books as book}
        <BookCard
          {book}
          onRemove={removeBookLocally}
        />
      {/each}
    </div>
  {/if}
</main>

<style>
  main {
    padding: 4rem;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2rem;
  }

  .library-container {
    width: 100%;
    padding: 2rem;

    display: flex;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
  }
</style>
