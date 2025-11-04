<script>
  import BookCard from "../lib/BookCard.svelte";

  const query = "victor hugo";

  const fantasticMrFoxID = "OL19246197M";
</script>

<main>
  <h1>Résultats pour : "{query}""</h1>

  <div class="library-container">
    {#each { length: 24 } as one}
      <BookCard OLID={fantasticMrFoxID} />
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
