<script>
  let data = $props();
</script>

<main>
  <a
    href="/"
    aria-label="button"
  >
    <span class="text">{data.text}</span>
  </a>
</main>

<style>
  a {
    background-color: var(--dark-green);
    padding: 0.75rem 1.33rem;
    border-radius: 50px;
    transition: 150ms;
  }

  a:hover {
    background-color: var(--green);
  }

  .text {
    font-family: "Quicksand", Arial;
    font-weight: 700;
    color: var(--yellow);
  }
</style>
