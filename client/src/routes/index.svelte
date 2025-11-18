<script lang="ts">
  import { onMount } from "svelte";

  import cover1984 from "../assets/book_covers/1984.jpg";
  import coverMonteCristo from "../assets/book_covers/monte_cristo.jpg";
  import coverTheShining from "../assets/book_covers/the_shining.jpg";
  import coverCrimeEtChatiment from "../assets/book_covers/crime_et_chatiment.jpg";
  import coverLetranger from "../assets/book_covers/letranger.jpg";
  import coverTintin from "../assets/book_covers/tintin_au_tibet.png";

  import { authStore, initAuth } from "../lib/store/auth_store.svelte";
  import { getHomepageBooks } from "../lib/google_api/requester";

  const covers = [
    cover1984,
    coverCrimeEtChatiment,
    coverLetranger,
    coverMonteCristo,
    coverTheShining,
    coverTintin,
  ];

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

  <div class="gallery">
    {#each covers as cover}
      <div class="cover-container">
        <img
          class="cover"
          src={cover}
          alt=""
        />
      </div>
    {/each}
  </div>
</main>

<style>
  main {
    height: 100%;
    width: 100%;
    padding: 8rem 0;

    overflow: hidden;

    display: flex;
    flex-direction: column;
    justify-content: space-between;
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

  .gallery {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4rem;
  }

  .cover-container {
    height: 400px;
    width: 250px;

    display: flex;
    justify-content: center;
    align-items: center;
  }

  .cover {
    object-fit: contain;

    box-shadow: 0px 10px 20px hsla(0, 0%, 0%, 0.25);
  }
</style>
