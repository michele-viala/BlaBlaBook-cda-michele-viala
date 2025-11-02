<script lang="ts">
  import { onMount } from "svelte";
  import { Book } from "./open_lib_api/requester";
  import { getBook } from "./open_lib_api/requester";

  const { OLID } = $props();
  let book: Book = $state(new Book());

  onMount(async () => {
    book = await getBook(OLID);
  });
</script>

<main>
  <a href="/">
    <div class="cover">
      <img
        src={book.coverURL}
        alt=""
      />
    </div>

    <div class="body">
      <h2>{book.title}</h2>
      <h6>{book.authors} - {book.publishDate}</h6>
    </div>
  </a>
</main>

<style>
  main {
    max-width: 200px;
    border-radius: 4px;
    cursor: pointer;
    transition: 100ms;
    padding: 0.75rem;
    box-shadow: 0 0 10px hsla(0, 0%, 0%, 0.06);
  }

  main:hover {
    scale: 1.0125;
    box-shadow: 0 15px 30px hsla(0, 0%, 0%, 0.125);
  }

  .cover {
    border-radius: 2px;
    overflow: hidden;
  }

  .body {
    font-family: "Quicksand", Arial;
    color: var(--dark-green);
    margin-top: 0.5rem;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
  }
</style>
