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
        <img
          class="cover-img"
          src={book.coverUrl}
          alt="Couverture du livre"
        />
      {:else}
        <img
          class="cover-img"
          src={placeholderCover}
          alt="Couverture manquante"
        />
      {/if}

      <button
        class="thrash-btn"
        onclick={openModal}
        aria-label="Supprimer le livre"
      >
        <Trash color="#ff5a5a" />
      </button>
    </div>

    <h5 class="card-title">{book.title}</h5>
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
    position: relative;
    width: 100%;
    max-width: 150px;
    cursor: pointer;
    transition: 200ms;

    display: flex;
    flex-direction: column;
  }

  .book-card:hover {
    scale: 1.0125;

    .thrash-btn {
      opacity: 1;
    }
  }

  .cover-container {
    position: relative;
    width: 100%;
    border-radius: 3px;
    overflow: hidden;
    background: #fcf6d3;
    box-shadow: 0 5px 10px hsla(0, 0%, 0%, 0.2);
  }

  .cover-img {
    width: 100%;
    height: 100%;
    object-fit: contain; /* Remplit sans déformer, préserve toute l'image sans cropper */
  }

  .card-title {
    font-weight: 700;
    margin-top: 0.2rem;
  }

  .thrash-btn {
    position: absolute;
    right: 10px;
    bottom: 10px;

    background-color: var(--dark-green);
    padding: 0.5rem;
    border-radius: 100%;

    opacity: 0;
    transition: 200ms;
  }

  .thrash-btn:hover {
    scale: 1.125;
  }

  @media (min-width: 768px) {
    .book-card {
      max-width: 200px;
    }
  }
</style>
