<script lang="ts">
  import { onMount } from "svelte";
  import { MoveLeft } from "@lucide/svelte";
  import { route } from "sv-router/generated";
  import { getBook } from "../lib/api/requester.ts";

  // On récupère les paramètres de l'URL
  const { id } = route.getParams("/book/:id");

  let book = $state({});

  // TODO: Déplacer dans un fichier utils.ts
  function getAuthors(book) {
    let authors = [];

    for (const entry of book.authors) {
      authors.push(entry.author.name);
    }

    return authors;
  }

  onMount(async () => {
    book = await getBook(id);
    book.authors = getAuthors(book);
  });
</script>

<main>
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
      <h1>{book.title}</h1>
      <h2>{book.authors?.join(", ")}</h2>
      <h3>{book.publishDate?.slice(0, 4)}</h3>
    </div>

    <p>
      {book.description}
    </p>
  </div>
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

  .return-button {
    position: absolute;
    top: 20px;
    left: 25px;
  }
</style>
