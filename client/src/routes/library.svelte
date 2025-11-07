<script>
  import BookCard from "../lib/BookCard.svelte";
  import SearchBar from "../lib/SearchBar.svelte";

  const fantasticMrFoxID = "OL19246197M";

  const OLID = fantasticMrFoxID;
</script>

<main>
  <h1>Bonjour Thomas !</h1>

  <SearchBar />

  <div class="library-container">
    {#each { length: 24 } as one}
      <BookCard {OLID} />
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
