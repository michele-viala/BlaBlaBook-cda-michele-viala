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

  <div class=top-section>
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
    padding: 4rem;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
  .top-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }
  
  .library-container {
    width: 100%;
    padding: 2rem;

    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
  }
</style>
