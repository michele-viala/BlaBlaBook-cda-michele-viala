<script lang="ts">
  import { onMount } from "svelte";
  import { Router } from "sv-router";
  import { authStore, initAuth } from "./lib/store/auth_store.svelte";
  import "sv-router/generated";

  import Header from "./lib/Header.svelte";
  import Footer from "./lib/Footer.svelte";

  onMount(async () => {
    await initAuth();
  });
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
