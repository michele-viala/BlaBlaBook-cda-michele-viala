<script lang="ts">
  import type {ApiBookDTO} from "../types/bookTypesDTO";
  import { onMount } from "svelte";
  import { MoveLeft } from "@lucide/svelte";
  import { route } from "sv-router/generated";
  import { getBook, getUserInfo, updateBook } from "../lib/api/requester";
  import { apiBookToDTO } from "../lib/mappers/mappers";
  import { authStore } from "../lib/store/auth_store.svelte";
  import { removeBookFromLibrary } from "../lib/api/requester";
  import Loader from "../lib/Loader.svelte";
  import ConfirmModal from "../lib/ConfirmModal.svelte";
  import { navigate } from "sv-router/generated";

  // Récupère les paramètres de l'URL
  const { id } = route.getParams("/book/:id");

  let error = $state("");
  let loading = $state(true);
  let book: ApiBookDTO = $state(null);
  let comments = $state([]);
  let bookStatus = $state(null);
  let showModal = $state(false);

  function getCurrentUserRating(): number | null {
    if (!book?.ratings) return null;
    const userRating = book.ratings.find(
      rating => rating.userId === authStore.user.id
    );
    return userRating?.rating ?? null;
  }

  function getBookStatus(): string | null {
    if (!book.statuses) return null;
    const currentUserStatus = book.statuses.find(
      entry => entry.userId === authStore.user.id
    );
    return currentUserStatus?.status ?? null;
  }

  async function updateBookStatus() {
    // Mets à jour le DTO avec le nouveau statut
    book.statuses.find(entry => entry.userId === authStore.user.id).status =
      bookStatus;

    // Mets à jour le livre coté BDD
    const result = await updateBook(book);

    if (!result.ok) {
      error = result.message;
      return;
    }
  }

  function getAverageRating(): number | null {
    if (!book || !book.ratings || book.ratings.length === 0) return null;
    let total = 0;
    book.ratings.forEach(entry => (total += entry.rating));
    return total / book.ratings.length;
  }

  async function handleConfirm() {
    const result = await removeBookFromLibrary(book.id);

    if (result.success) {
      console.log(result.message);
      navigate("/library");
    } else {
      console.error(result.message);
    }

    showModal = false;
  }

  function handleCancel() {
    showModal = false;
  }

  function openModal(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    showModal = true;
  }

  onMount(async () => {
    const result = await getBook(id);
    loading = false;

    if (!result.ok) {
      error = result.message;
    } else {
      book = apiBookToDTO(result.data);
      bookStatus = getBookStatus();

      // Récupère les commentaires et leurs auteurs
      for (const entry of book.comments) {
        const userInfo = await getUserInfo(entry.userId);

        comments.push({
          content: entry.comment,
          author: userInfo.data.username,
        });
      }
    }
  });
</script>

<main>
  <a
    href="/library"
    class="return-button"
  >
    <MoveLeft
      size={32}
      color="#185250"
    />
  </a>
  {#if loading}
    <Loader />
  {:else if error}
    <h2>Erreur : {error}</h2>
  {:else}
    <section class="book-info">
      <div class="cover-container">
        <img
          class="cover"
          src={book.coverUrl}
          alt=""
        />
      </div>

      <div class="infos-container">
        <div class="infos-headings">
          <h1 class="title">{book.title}</h1>

          <h2>
            de
            <strong>{book.authors?.join(", ")}</strong>
          </h2>

          <h2>
            publié en
            <strong>{book.publishDate.slice(0, 4)}</strong>
            par
            <strong>{book.publisherName}</strong>
          </h2>

          {#if book.themes.length > 0}
            <h4>{book.themes[0]}</h4>
          {/if}
        </div>

        <div class="btns-container">
        <select
          name="status"
          bind:value={bookStatus}
          onchange={updateBookStatus}
        >
          <option value="toRead">À lire</option>
          <option value="inProgress">En cours</option>
          <option value="finished">Lu</option>
        </select>

          <button
            class="btn-remove"
            onclick={openModal}
          >
            Retirer de la bibliothèque
          </button>
        </div>

        <p>{book.description}</p>

        <div class="ratings-container">
          <span>Vous : <strong>{getCurrentUserRating()}/5</strong></span>
          <span>BlaBlaBook : <strong>{getAverageRating()}/5</strong></span>
          <span>Google : <strong>{book.googleRating}/5</strong></span>
        </div>

        <div class="comments">
          {#each comments as comment}
            {comment.author} - {comment.content}
          {/each}
        </div>
      </div>
    </section>

    {#if showModal}
      <ConfirmModal
        title="Êtes-vous sûr ?"
        message="Voulez-vous retirer ce livre de votre bibliothèque ?"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    {/if}
  {/if}
</main>

<style>
  main {
    width: 100%;
    height: 100%;
    position: relative;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .book-info {
    position: relative;

    width: 100%;
    height: 100%;
    padding: 2rem;

    display: flex;
    flex-direction: column;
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
    height: 500px;
    overflow: hidden;
    border-radius: 3px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .btns-container {
    width: 100%;

    display: flex;
    justify-content: space-between;
    align-items: center;

    .btn-remove {
      border: none;
      border-radius: 40px;
      padding: 0.5rem 1rem;
      background-color: var(--dark-green);
      color: var(--yellow);
      font-weight: 600;
      transition: 200ms;
    }

    .btn-remove:hover {
      background-color: var(--green);
    }
  }

  .infos-container {
    margin: 1rem 0;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    gap: 1rem;

    color: var(--dark-green);

    h1 {
      font-size: 1.5rem;
    }

    h2 {
      font-size: 1rem;
      font-weight: 400;
    }

    h4 {
      font-weight: 400;
    }
  }

  .cover {
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
    box-shadow: 0px 10px 20px hsla(0, 0%, 0%, 0.25);
  }

  .ratings-container {
    width: 100%;

    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  select,
  ::picker(select) {
    appearance: base-select;
  }

  select {
    border: none;
    border-radius: 40px;
    padding: 0.5rem 1rem;
    background-color: var(--dark-green);
    color: var(--yellow);
    font-weight: 600;
    cursor: pointer;
    transition: 200ms;
  }

  select:hover {
    background-color: var(--green);
  }

  select::picker-icon {
    color: var(--yellow);
    font-size: 0.75rem;
    rotate: -90deg;

    display: flex;
    justify-content: center;
    align-items: center;
  }

  select:open::picker-icon {
    rotate: 0deg;
  }

  ::picker(select) {
    border: none;
    border-radius: 10px;
    background-color: var(--dark-green);
    color: var(--yellow);
    font-weight: 600;
  }

  option {
    background: var(--dark-green);
    padding: 0.5rem 1rem;
    display: flex;
    justify-content: flex-start;
  }

  option:hover {
    cursor: pointer;
    background-color: var(--green);
  }

  option::checkmark {
    order: 1;
    margin-left: auto;
    content: "";
  }

  .return-button {
    position: absolute;
    top: 5px;
    left: 10px;
    z-index: 1;
  }

  @media (min-width: 768px) {
    .book-info {
      flex-direction: row;
      gap: 5rem;
    }

    .infos-container {
      max-width: 30%;
      gap: 2rem;
    }
  }
</style>
