<script lang="ts">
  import { Splide, SplideSlide } from "@splidejs/svelte-splide";
  import '@splidejs/svelte-splide/css';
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


<Splide aria-label="My Favorite Images"
options={{
      type: "loop",
      perPage: 3,
      gap: "1rem",
      height: "600px", 
    }}>
  {#each covers as cover}
    
        <SplideSlide>
          <img src={cover} alt="Couverture de livre" />
        </SplideSlide>
        {/each}
      </Splide>

<style>
img {
    width: 55%;
    height: auto;
    object-fit: contain;
    border-radius: 10px;
  }
</style>
