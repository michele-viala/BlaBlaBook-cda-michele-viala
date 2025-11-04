<script>
  import { Slidy } from "@slidy/svelte";

  const slides = [
    {
      id: 1,
      width: 800,
      height: 1200,
      src: "../assets/book_covers/1984.jpg",
    },
  ];
</script>

<Slidy {slides} />

<style>
</style>
