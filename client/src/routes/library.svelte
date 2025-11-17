<script>
  import { onMount } from "svelte";
  import { getUserLibrary } from "../lib/api/requester";
  import BookCard from "../lib/BookCard.svelte";
  import SearchBar from "../lib/SearchBar.svelte";
  import {authStore} from "../lib/store/auth_store.svelte.ts"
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
    <h1>Bonjour {authStore.user.username} !</h1>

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
