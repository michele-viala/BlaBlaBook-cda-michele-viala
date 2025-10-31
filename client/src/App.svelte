<script lang="ts">
  import cover from "./assets/book_covers/l'étranger.jpg";

  import BookCard from "./lib/BookCard.svelte";
  import Button from "./lib/Button.svelte";
  import Header from "./lib/Header.svelte";

  const book = {
    title: "L'étranger",
    description:
      "Roman philosophique d'Albert Camus qui explore l'absurdité de la condition humaine à travers l’histoire de Meursault.",
    author: "Albert Camus",
    isbn: "1234567890",
    publishDate: new Date(),
    numberOfPages: 216,
    coverId: cover,
  };
</script>

<main>
  <div class="main-container">
    <Header />
    <BookCard {book} />
    <Button text={"Connexion"} />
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
