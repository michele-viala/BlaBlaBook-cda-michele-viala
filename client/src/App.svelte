<script lang="ts">
  import { Router } from "sv-router";
  import "sv-router/generated";

  import Header from "./lib/Header.svelte";
  import Footer from "./lib/Footer.svelte";
</script>

<main>
  <div class="main-container">
    <Header />

    <Router />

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
