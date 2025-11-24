<script lang="ts">
  import logo from "../assets/logo.png";
  import { Menu, X } from "@lucide/svelte";
  import { authStore } from "./store/auth_store.svelte";
  import { logout } from "./api/requester";
  import { isActiveLink } from "sv-router";
  import ConfirmModal from "./ConfirmModal.svelte";
  import { navigate } from "sv-router/generated";

  let showModal = $state(false);
  let isSidebarOpen = $state(false);

  function openModal(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    showModal = true;
  }

  async function handleLogout(event) {
    await logout();
    showModal = false;
    navigate("/");
  }

  function handleCancel() {
    showModal = false;
  }
</script>

<header>
  <a href="/">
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

  <button
    class="btn-burger"
    onclick={() => (isSidebarOpen = !isSidebarOpen)}
  >
    <Menu />
  </button>

  <nav class={isSidebarOpen ? "" : "hidden"}>
    <button
      class="btn-close-sidebar"
      onclick={() => (isSidebarOpen = !isSidebarOpen)}
    >
      <X color="#f9eca6" />
    </button>

    <a
      href="/search"
      use:isActiveLink={{ className: "custom-class" }}
      onclick={() => (isSidebarOpen = !isSidebarOpen)}
      >Recherche
    </a>

    {#if authStore.isAuthenticated}
      <a
        href="/library"
        use:isActiveLink={{ className: "custom-class" }}
        onclick={() => (isSidebarOpen = !isSidebarOpen)}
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
</header>

{#if showModal}
  <ConfirmModal
    title="Êtes-vous sûr ?"
    message="Etes-vous sûr de vouloir vous déconnecter ?"
    onConfirm={handleLogout}
    onCancel={handleCancel}
  />
{/if}

<style>
  header {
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
  }

  nav {
    height: 100vh;
    width: 200px;
    position: absolute;
    top: 0;
    right: 0;
    z-index: 100;

    padding: 1rem 1.5rem;

    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: start;
    gap: 1rem;

    box-shadow: -10px 0 500px hsla(0, 0%, 0%, 0.75);

    background-color: var(--dark-green);

    transition: 200ms;

    a {
      color: var(--yellow);
      font-size: 1.125rem;
      font-weight: 700;
      transition: 150ms;
    }

    a:hover {
      color: var(--orange);
    }

    .btn-close-sidebar {
      align-self: flex-end;
    }
  }

  .hidden {
    display: none;
    right: -200px;
    box-shadow: none;
    pointer-events: none;
    visibility: hidden;
    display: none;
  }

  .btn-burger {
    color: var(--yellow);
  }

  /* Desktop */
  @media (min-width: 768px) {
    .hidden {
      display: flex;
      visibility: visible;
      right: 0;
      pointer-events: auto;
      display: flex;
    }

    nav {
      height: fit-content;
      width: fit-content;
      position: static;

      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 2rem;

      padding: 0;
      box-shadow: none;
      background-color: transparent;
    }

    .btn-burger {
      display: none;
    }

    .btn-close-sidebar {
      display: none;
    }
  }
</style>
