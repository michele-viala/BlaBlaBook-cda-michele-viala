<script lang="ts">
  import { onMount } from "svelte";
  import { MoveLeft } from "@lucide/svelte";
  import { getGoogleVolume } from "../lib/google_api/requester";
  import Loader from "../lib/Loader.svelte";
  import { googleVolumeToDTO } from "../lib/mappers/mappers";
  import { addBookToLibrary } from "../lib/api/requester";
  import { Toaster, toast } from "svelte-sonner";

  let book = null;
  let loading = true;
  let error = null;

  async function loadBookDetails() {
    // On récupère l'ID directement depuis l'URL
    const id = window.location.pathname.split("/").pop();

    if (!id) {
      throw new Error("ID manquant dans l'URL");
    }

    const selfLink = `https://www.googleapis.com/books/v1/volumes/${id}`;

    const raw = await getGoogleVolume(selfLink);
    const DTO = googleVolumeToDTO(raw);

    console.log(DTO)

    return DTO;
  }

  async function addGoogleBookToLibrary() {
    if (!book) {
      toast.error("Aucun livre à ajouter");
      return;
    }
    try {
      const result = await addBookToLibrary(book);
      console.log("Résultat addBookToLibrary :", result);
      const message =
        result.message ?? result.data?.message ?? "Opération terminée";
      if (!result.ok) {
        toast.error(String(message));
      } else {
        toast.success(String(message));
      }
    } catch (err) {
      console.error("Erreur lors de l'ajout:", err);
      toast.error("Erreur lors de l'ajout du livre");
    }
  }

  onMount(async () => {
    try {
      book = await loadBookDetails();
    } catch (err) {
      console.error(err);
      error = err.message;
    } finally {
      loading = false;
    }
  });
</script>

<main>
  <Toaster />
  {#if loading}
    <Loader />
  {:else if error}
    <h2>Erreur : {error}</h2>
  {:else}
    <a href="/search" class="return-button">
      <MoveLeft size={32} color="#185250" />
    </a>

    <div class="cover-container">
      <img class="cover" src={book.coverUrl} alt="" />
    </div>

    <div class="infos-container">
      <div class="infos-headings">
        <h1>{book.title}</h1>
        <h2>{book.authors?.join(", ")}</h2>
        <h3>{book.publishedDate.slice(0, 4)}</h3>
      </div>

      <p>
        {book.description}
      </p>
      <button
        class="add-button"
        onclick={() => {
          addGoogleBookToLibrary();
        }}
      >
        Ajouter ce livre à votre bibliothèque
      </button>
    </div>
  {/if}
</main>

<style>
  main {
    position: relative;
    flex-grow: 1;
    gap: 3rem;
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
    max-height: 450px;
    max-width: 300px;
    border-radius: 3px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .infos-container {
    margin:1rem 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    gap: 1rem;

    color: var(--dark-green);
  }

  .cover {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    box-shadow: 0px 10px 20px hsla(0, 0%, 0%, 0.25);
  }

  .return-button {
    position: absolute;
    top: 20px;
    left: 25px;
  }

  .add-button {
    background: #185250;
    color: #f4e9a4;
    padding: 0.5rem;
    border-radius: 25px;
    font-size: large;
    font-weight: 500;
  }

  .add-button:hover {
    background: #f4e9a4;
    color: #185250;
    box-shadow: 0px 10px 20px hsla(0, 0%, 0%, 0.25);
  }

  @media (max-width: 768px) {
  main {
    flex-direction: column;   /* La couverture passe au-dessus */
    gap: 2rem;                /* Espace entre image et infos */
    padding: 1rem;
  }

  .cover-container {
    max-width: 250px;         /* Plus petit sur mobile */
    max-height: 380px;
  }

  .infos-container {
    max-width: 90%;           /* Le texte reprend toute la largeur */
    align-items: center;      /* Centrage propre */
    text-align: center;
  }
}

</style>
