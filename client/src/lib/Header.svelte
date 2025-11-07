<script>
  import { Search } from "@lucide/svelte";
  import logo from "../assets/logo.png";
  import { isActiveLink } from "sv-router";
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
  </nav>
</main>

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
