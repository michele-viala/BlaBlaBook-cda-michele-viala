<script lang="ts">
  import { Search } from "@lucide/svelte";
  import { searchBook } from "./open_lib_api/requester.ts";

  let { value = $bindable(), submitSearch } = $props();
</script>

<main>
  <form
    action=""
    method="GET"
    onsubmit={submitSearch}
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
    max-width: 500px;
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
</style>
