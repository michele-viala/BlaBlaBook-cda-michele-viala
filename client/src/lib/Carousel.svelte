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
      pagination: false,
      arrows: false,
      perPage: 3,
      perMove: 1,
      autoplay: true,
      interval: 3000, // temps entre slides (ms)
      pauseOnHover: true,
      pauseOnFocus: true,
      speed: 2500, // vitesse d’animation
      gap: "1rem",
      heightRatio: 0.4,

      breakpoints: {
        1024: {
          perPage: 2,
          heightRatio: 0.8,
        },
        768: {
          perPage: 1,
          height: "0.5",
        },
      },
    }}
  >
    {#each covers as cover}
      <SplideSlide>
        <div class="img-container">
          <img
            src={cover}
            alt="Couverture de livre"
          />
        </div>
      </SplideSlide>
    {/each}
  </Splide>
</div>

<style>
  .carousel-center {
    width: 100%;
    margin: 0 auto; /* centre horizontalement */
    height: auto;
  }

  .img-container {
    width: 100%;
    height: 90%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  img {
    height: 100%;
    object-fit: contain;
    border-radius: 3px;
    box-shadow: 0 10px 20px hsla(0, 0%, 0%, 0.2);
  }
</style>
