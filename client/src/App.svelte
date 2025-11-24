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

<div class="app-container">
  <Header />
  <main class="layout-main">
    <Router />
  </main>
  <Footer />
</div>

<style>
  .app-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh; /* vraie hauteur visible */
  }
  .layout-main {
    flex: 1; /* Le contenu prend TOUT l'espace restant */
    padding: 1rem;
    display: flex;
    justify-content: center;
  }
</style>
