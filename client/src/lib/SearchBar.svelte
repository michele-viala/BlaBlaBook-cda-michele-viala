<script>
  import { Search } from "@lucide/svelte";
</script>

<main>
  <input
    type="text"
    placeholder="Rechercher un livre.."
  />
  <a href="/">
    <Search />
  </a>
</main>

<style>
  main {
    max-width: 500px;
    width: 100%;
    background-color: var(--green);
    padding: 0.33rem 1rem;
    border-radius: 40px;
    color: var(--yellow);

    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  input {
    width: 100%;
    font-size: 1rem;
    font-weight: 600;
    color: var(--yellow);
  }

  a {
    color: var(--yellow);
    opacity: 0.5;
    transition: 100ms;
  }

  a:hover {
    opacity: 1;
  }
</style>
