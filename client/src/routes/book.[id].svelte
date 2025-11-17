<script lang="ts">
  import type { ApiBookDTO } from "../../../shared/types/bookTypes";
  import { onMount } from "svelte";
  import { MoveLeft } from "@lucide/svelte";
  import { route } from "sv-router/generated";
  import { getBook } from "../lib/api/requester";
  import { apiBookToDTO } from "../lib/mappers/mappers";
  import { authStore } from "../lib/store/auth_store.svelte";
  import Loader from "../lib/Loader.svelte";

  // Récupère les paramètres de l'URL
  const { id } = route.getParams("/book/:id");

  let error = $state("");
  let loading = $state(true);
  let book: ApiBookDTO = $state(null);

  // $inspect(book);

  function getCurrentUserRating(): number {
    return book.ratings.find(rating => rating.userId === authStore.user.id)
      .rating;
  }

  function getAverageRating(): number {
    let total = 0;

    book.ratings.forEach(entry => (total += entry.rating));

    return total / book.ratings.length;
  }

  onMount(async () => {
    const result = await getBook(id);
    console.log(result);
    loading = false;

    if (!result.ok) {
      error = result.message;
    } else {
      book = apiBookToDTO(result.data);
    }
  });
</script>

<main>
  {#if loading}
    <Loader />
  {:else if error}
    <h2>Erreur : {error}</h2>
  {:else}
    <a
      href="/library"
      class="return-button"
    >
      <MoveLeft
        size={32}
        color="#185250"
      />
    </a>

    <div class="cover-container">
      <img
        class="cover"
        src={book.coverUrl}
        alt=""
      />
    </div>

    <div class="infos-container">
      <div class="infos-headings">
        <h1 class="title">{book.title}</h1>
        <h2>
          {book.authors?.join(", ")} - {book.publishDate.slice(0, 4)} - {book.publisherName}
        </h2>
        <!-- TODO: Traduire les themes en français -->
        <h4>{book.themes[0]}</h4>
      </div>

      <p>
        {book.description}
      </p>

      <div class="ratings-container">
        <span> Vous : {getCurrentUserRating()}/5 </span>

        <span> BlaBlaBook : {getAverageRating()}/5 </span>

        <span> Google : {book.googleRating}/5 </span>
      </div>
    </div>
  {/if}
</main>

<style>
  main {
    position: relative;
    flex-grow: 1;

    display: flex;
    justify-content: center;
    align-items: center;
  }

  .cover-container,
  .infos-container {
    flex: 1;
    max-height: 75%;
    max-width: 40%;
  }

  .cover-container {
    height: 700px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .infos-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    gap: 4rem;

    color: var(--dark-green);
  }

  .cover {
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
    box-shadow: 0px 10px 20px hsla(0, 0%, 0%, 0.25);
  }

  .ratings-container {
    width: 100%;

    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .return-button {
    position: absolute;
    top: 20px;
    left: 25px;
  }
</style>
