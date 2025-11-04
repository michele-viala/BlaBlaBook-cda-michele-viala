<script lang="ts">
  import BookCard from "./lib/BookCard.svelte";
  import Header from "./lib/Header.svelte";
  import Footer from "./lib/Footer.svelte";

  import Login from "./pages/Login.svelte";
  import Register from "./pages/Register.svelte";
  import Home from "./pages/Home.svelte";
  import Library from "./pages/Library.svelte";
  import BookDetails from "./pages/BookDetails.svelte";
  import Search from "./pages/Search.svelte";

  const tomSawyerID = "OL26237181M";
  const fantasticMrFoxID = "OL19246197M";

  const OLID = fantasticMrFoxID;
</script>

<main>
  <div class="main-container">
    <Header />
    <Search />
    <Footer />
  </div>
</main>

<style>
  .main-container {
    width: 100vw;
    height: 100vh;

    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
  }
</style>
