<script lang="ts">
  import { authStore } from "./store/auth_store.svelte";
  import { logout } from "./api/requester";
  import { Search } from "@lucide/svelte";
  import logo from "../assets/logo.png";
  import { isActiveLink } from "sv-router";
  import ConfirmModal from "./ConfirmModal.svelte";

  let showModal = $state(false);

  function openModal(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    showModal = true;
  }

  async function handleLogout(event) {
    await logout();
    showModal = false;
    window.location.href = "/home";
  }

  function handleCancel() {
    showModal = false;
  }
</script>

<main>
  <a href="/home">
    <div class="left-container">
      <div class="logo-container">
        <img
          src={logo}
          alt=""
          class="logo"
        />
      </div>
      <h1>BlaBlaBook</h1>
    </div>
  </a>

  <nav>
    <a
      href="/search"
      use:isActiveLink={{ className: "custom-class" }}
      >Recherche
    </a>

    {#if authStore.isAuthenticated}
      <a
        href="/library"
        use:isActiveLink={{ className: "custom-class" }}
        >Bibliothèque
      </a>

      <a
        href="/"
        use:isActiveLink={{ className: "custom-class" }}
        onclick={openModal}
        >Déconnexion
      </a>
    {/if}

    {#if !authStore.isAuthenticated}
      <a
        href="/login"
        use:isActiveLink={{ className: "custom-class" }}
        >Connexion
      </a>

      <a
        href="/register"
        use:isActiveLink={{ className: "custom-class" }}
        >Inscription
      </a>
    {/if}
  </nav>
</main>
{#if showModal}
  <ConfirmModal
    title="Êtes-vous sûr ?"
    message="Etes-vous sûr de vouloir vous déconnecter ?"
    onConfirm={handleLogout}
    onCancel={handleCancel}
  />
{/if}

<style>
  main {
    width: 100vw;
    background-color: var(--dark-green);
    padding: 0.5rem 1.5rem;

    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .left-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
  }

  .logo-container {
    width: 42px;
    height: 42px;
    overflow: hidden;

    display: flex;
    justify-content: center;
    align-items: center;
  }

  h1 {
    font-size: 1.75rem;
    color: var(--yellow);
  }

  nav {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 2rem;
  }

  a {
    color: var(--yellow);
    font-size: 1.125rem;
    font-weight: 700;
    transition: 150ms;
  }

  a:hover {
    color: var(--orange);
  }
</style>
