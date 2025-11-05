<script lang="ts">
  import { Search } from "@lucide/svelte";
  import { searchBook } from "./open_lib_api/requester.ts";

  async function handleSubmit(event: SubmitEvent) {
    // Get query string
    const formData = new FormData(event.currentTarget as HTMLFormElement);

    const data = Object.fromEntries(formData);
    console.log("query: ", data.query);
  }
</script>

<main>
  <form
    action="/search"
    method="GET"
    onsubmit={handleSubmit}
  >
    <input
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
    background-color: var(--green);
    padding: 0.33rem 1rem;
    border-radius: 40px;
    color: var(--yellow);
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
    color: var(--yellow);
  }

  button {
    color: var(--yellow);
    opacity: 0.5;
    transition: 100ms;
  }

  button:hover {
    opacity: 1;
  }
</style>
