<script lang="ts">
  import { Search } from "@lucide/svelte";
  let { value = $bindable(), handleSearch } = $props();
</script>

<main>
  <form
    action=""
    method="GET"
    onsubmit={handleSearch}
  >
    <input
      bind:value
      type="text"
      name="query"
      placeholder="Rechercher.."
    />

    <button type="submit">
      <Search />
    </button>
  </form>
</main>

<style>
  main {
    max-width: 300px;
    width: 100%;
    padding: 0.33rem 1rem;
    border-radius: 40px;
    color: var(--yellow);
    background-color: var(--transparent-yellow);
    border: 2px solid var(--orange);
  }

  form {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  input {
    width: 100%;
    font-size: 1rem;
    font-weight: 600;
    color: var(--orange);
  }

  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 1000px transparent inset !important;
    box-shadow: 0 0 0 1000px transparent inset !important;
    -webkit-text-fill-color: var(--orange) !important;
    transition: background-color 9999s ease-in-out 0s; /* Trick Chrome */
  }

  input::placeholder {
    color: var(--orange);
  }

  button {
    color: var(--orange);
    transition: 100ms;
  }

  button:hover {
    opacity: 1;
  }

  @media (min-width: 768px) {
    main {
      max-width: 500px;
    }
  }
</style>
