<script lang="ts">
  import { onMount } from "svelte";
  import { authStore, initAuth } from "../lib/store/auth_store.svelte";
  import { getHomepageBooks } from "../lib/google_api/requester";
  import Carousel from "../lib/Carousel.svelte";

  let homepageBooks = $state([]);

  onMount(async () => {
    await initAuth();
    homepageBooks = await getHomepageBooks(6);
  });
</script>

<main>
  <div class="headings">
    {#if authStore.isAuthenticated}
      <h1>Bienvenue {authStore.user.username} !</h1>
    {:else}
      <h1>Bienvenue sur BlaBlaBook</h1>
    {/if}
    <h4>
      Gérez votre bibliothèque, découvrez des nouveaux livres et partagez vos
      dernières lectures !
    </h4>
  </div>
  <div class="carousel-wrapper">
    <Carousel />
  </div>
</main>

<style>
  main {
    height: 100vh;
    width: 100%;
    padding: 3rem;

    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    gap: 4rem;
  }

  .headings {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: var(--dark-green);

    h1,
    h4 {
      width: 100%;
      text-align: center;
    }
  }
  .headings h4 {
    padding: 3rem;
    font-size: large;
  }

  .carousel-wrapper {
    width: 100%;
    flex-shrink: 0; /* empêche le carrousel d'être écrasé */
  }
</style>
