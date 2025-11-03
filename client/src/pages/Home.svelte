<script>
  import Carousel from "../lib/Carousel.svelte";
</script>

<main>
  <h1>Bienvenue sur BlaBlaBook !</h1>

  <h4>
    Gérez votre bibliothèque, découvrez des nouveaux livres et partagez vos
    dernières lectures !
  </h4>

  <h3>Nos coups de coeur :</h3>

  <div class="carousel-container">
    <Carousel/>
  </div>
</main>

<style>
  main {
    height: 100%;
    width: 100%;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
</style>
