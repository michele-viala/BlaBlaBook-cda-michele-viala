<script lang="ts">
  import BookCard from "./lib/BookCard.svelte";
  import Button from "./lib/Button.svelte";
  import Header from "./lib/Header.svelte";
  import SearchBar from "./lib/SearchBar.svelte";
  import Footer from "./lib/Footer.svelte";

  const tomSawyerID = "OL26237181M";
  const fantasticMrFoxID = "OL19246197M";

  const OLID = fantasticMrFoxID;
</script>

<main>
  <div class="main-container">
    <Header />
    <BookCard {OLID} />
    <Button text={"Connexion"} />
    <SearchBar />
    <Footer />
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
