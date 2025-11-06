<script>
  import { onMount } from "svelte";
  import { MoveLeft } from "@lucide/svelte";

  import { getBook } from "../lib/open_lib_api/requester.ts";
  import { Book } from "../lib/types/business.ts";
  import coverCrimeEtChatiment from "../assets/book_covers/crime_et_chatiment.jpg";

  const params = new URLSearchParams(window.location.search);
  const query = params.get("q");

  console.log(query);

  let book;
  onMount(async () => {
    book = await getBook(query);
    console.log(book);
  });
</script>

<main>
  <a
    href="/"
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
      src={coverCrimeEtChatiment}
      alt=""
    />
  </div>

  <div class="infos-container">
    <div class="infos-headings">
      <h1>Crime et châtiment</h1>
      <h2>Dostoïevsky</h2>
      <h3>1867</h3>
    </div>

    <p>
      Le roman dépeint l'assassinat d’une vieille prêteuse sur gage et de sa
      sœur par Rodion Raskolnikov, ancien étudiant de Saint-Pétersbourg tombé
      dans la pauvreté et l'exclusion sociale avec une analyse minutieuse de
      l'évolution de l'état émotionnel, mental, physique et socio-économique du
      meurtrier ainsi que des causes et des conséquences du crime.
    </p>
  </div>
</main>

<style>
  main {
    position: relative;
    flex-grow: 1;
    padding: 0 16rem;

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
