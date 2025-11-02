<script lang="ts">
  import BookCard from "./lib/BookCard.svelte";
  import Button from "./lib/Button.svelte";
  import Header from "./lib/Header.svelte";

  const OLID = "OL7440033M";
</script>

<main>
  <div class="main-container">
    <Header />
    <BookCard {OLID} />
    <Button text={"Connexion"} />
  </div>
</main>

<style>
  .main-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 50px;

    padding: 5rem;
  }
</style>
