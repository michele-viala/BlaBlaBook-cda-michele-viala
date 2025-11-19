<script lang="ts">
  import placeholderCover from "../assets/book_covers/placeholder.png";
  import { Trash } from "@lucide/svelte";
  import { removeBookFromLibrary } from "../lib/api/requester";
  import ConfirmModal from "./ConfirmModal.svelte";

  const { book, onRemove } = $props();
  let showModal = $state(false);

  function openModal(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    showModal = true;
  }

  async function handleConfirm() {
    const result = await removeBookFromLibrary(book.id);

    if (result.success) {
      console.log(result.message);
      onRemove?.(book.id);
    } else {
      console.error(result.message);
    }

    showModal = false;
  }

  function handleCancel() {
    showModal = false;
  }
</script>

<div class="book-card">
  <a href={`/book/${book.id}`}>
    <div class="cover-container">
      {#if book.coverUrl}
        <img class="cover-img" src={book.coverUrl} alt="Couverture du livre" />
      {:else}
        <img
          class="cover-img"
          src={placeholderCover}
          alt="Couverture manquante"
        />
      {/if}
    </div>

    <div class="card-body">
      <h5 class="card-title">{book.title}</h5>
      <h6 class="card-info">
        {book.authors.join(", ")}
      </h6>
      <button onclick={openModal} aria-label="Supprimer le livre">
        <Trash />
      </button>
    </div>
  </a>
</div>

{#if showModal}
  <ConfirmModal
    title="Êtes-vous sûr ?"
    message="Voulez-vous retirer ce livre de votre bibliothèque ?"
    onConfirm={handleConfirm}
    onCancel={handleCancel}
  />
{/if}

<style>
.book-card {
  width: 100%;
  max-width: 300px;
  height: 460px;          /* hauteur identique pour toutes les cartes */
  border-radius: 4px;
  cursor: pointer;
  transition: 100ms;
  padding: 0.75rem;
  box-shadow: 0 0 10px hsla(0, 0%, 0%, 0.06);

  display: flex;
  flex-direction: column;
}

.book-card:hover {
  scale: 1.0125;
  box-shadow: 0 15px 30px hsla(0, 0%, 0%, 0.125);
}

.cover-container {
  width: 100%;
  height: 350px;      /* Hauteur FIXE pour l’image */
  border-radius: 2px;
  overflow: hidden;   /* Empêche tout dépassement */
  background: #fcf6d3;
}

.cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;  /* Remplit sans déformer, mais CROP si nécessaire */
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex-shrink: 0;     /* Ne se fait jamais pousser hors de la carte */
}

.card-title {
  font-weight: 700;
  padding: 0.2rem;
}

.card-info {
  font-weight: 500;
}


  /* .loader {
    width: 100%;
    height: 100%;

    background:
      linear-gradient(0.25turn, transparent, #fff, transparent),
      linear-gradient(#ddd, #ddd), linear-gradient(#ddd, #ddd),
      linear-gradient(#ddd, #ddd);
    background-color: #fff;
    background-repeat: no-repeat;
    background-size:
      100% 100%,
      100% 270px,
      150px 7px,
      100px 7px;
    background-position:
      -215px 0,
      0 0,
      0 280px,
      0 300px;
    animation: loading 1s infinite;
  } */

  @keyframes loading {
    to {
      background-position:
        215px 0,
        0 0,
        0 280px,
        0 300px;
    }
  }
</style>
