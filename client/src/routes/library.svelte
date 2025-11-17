<script>
  import { onMount } from "svelte";
  import { getUserLibrary } from "../lib/api/requester";
  import BookCard from "../lib/BookCard.svelte";
  import SearchBar from "../lib/SearchBar.svelte";
  import {authStore} from "../lib/store/auth_store.svelte.ts"
  import { apiBookToDTO } from "../lib/mappers/mappers";

  let books = $state([]);

  onMount(async () => {
    const apiBooks = await getUserLibrary();
    books = apiBooks.map(apiBookToDTO);
  });

  function removeBookLocally(bookId) {
    books = books.filter(book => book.id !== bookId);
  }
</script>

<main>
  <h1>Bonjour {authStore.user.username} !</h1>

  <SearchBar />

  <div class="library-container">
    {#each books as book}
      <BookCard {book} onRemove={removeBookLocally} />
    {/each}
  </div>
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
