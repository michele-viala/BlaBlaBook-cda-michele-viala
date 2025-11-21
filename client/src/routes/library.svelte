<script>
  import { onMount } from "svelte";
  import { getUserLibrary } from "../lib/api/requester";
  import BookCard from "../lib/BookCard.svelte";
  import SearchBar from "../lib/SearchBar.svelte";
  import { apiBookToDTO } from "../lib/mappers/mappers";
  import Loader from "../lib/Loader.svelte";
  import { authStore } from "../lib/store/auth_store.svelte";

  let error = $state("");
  let loading = $state(true);
  let books = $state([]);

  onMount(async () => {
    const result = await getUserLibrary();
    loading = false;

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
  {#if loading}
    <Loader />
  {:else if error}
    <h2>Erreur : {error}</h2>
  {:else}
    <div class="top-section">
      <h1>Bonjour {authStore.user.username} !</h1>

      <SearchBar />
    </div>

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
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .top-section {
    margin: 2rem;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  .library-container {
    width: 100%;
    margin: 2rem 0;

    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 3rem;
  }
</style>
