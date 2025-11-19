<script lang="ts">
  import { Splide, SplideSlide } from "@splidejs/svelte-splide";
  import "@splidejs/svelte-splide/css";
  import cover1984 from "../assets/book_covers/1984.jpg";
  import coverMonteCristo from "../assets/book_covers/monte_cristo.jpg";
  import coverTheShining from "../assets/book_covers/the_shining.jpg";
  import coverCrimeEtChatiment from "../assets/book_covers/crime_et_chatiment.jpg";
  import coverLetranger from "../assets/book_covers/letranger.jpg";
  import coverTintin from "../assets/book_covers/tintin_au_tibet.png";

  const covers = [
    cover1984,
    coverCrimeEtChatiment,
    coverLetranger,
    coverMonteCristo,
    coverTheShining,
    coverTintin,
  ];
</script>

<div class="carousel-center">
  <Splide
    aria-label="My Favorite Images"
    options={{
      type: "loop",
      perPage: 3,
      autoplay: true,
      interval: 5000, // temps entre slides (ms)
      pauseOnHover: true,
      pauseOnFocus: true,
      speed: 3000, // vitesse d’animation
      gap: "5rem",
      heightRatio: 0.6,

      breakpoints: {
    1024: {
      perPage: 2,
      heightRatio: 0.7,
    },
    768: {
      perPage: 1,
      heightRatio: 0.8,
    }
  }
    }}
  >
    {#each covers as cover}
      <SplideSlide>
        <img src={cover} alt="Couverture de livre" />
      </SplideSlide>
    {/each}
  </Splide>
</div>

<style>
  .carousel-center {
    width: 100%;
    max-width: 1500px;   /* ou la largeur que tu veux */
    margin: 0 auto; /* centre horizontalement */
    height: auto;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 10px;
  }
  
</style>
