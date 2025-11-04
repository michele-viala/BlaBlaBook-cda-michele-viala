<script>
  function handleSubmit() {
    console.log("form submitted!");
  }
</script>

<main>
  <form
    action="/"
    method="POST"
    onsubmit={handleSubmit}
  >
    <h1 class="form-title">Identifiez vous</h1>

    <div class="field-container">
      <div class="form-field">
        <label
          class="form-label"
          for="username">Identifiant</label
        >
        <input
          class="form-input"
          type="text"
          name="username"
          id="username"
        />
      </div>

      <div class="form-field">
        <label
          class="form-label"
          for="password">Mot de passe</label
        >
        <input
          class="form-input"
          type="password"
          name="password"
          id="password"
        />
      </div>
    </div>

    <button type="submit"> Connexion </button>
  </form>
</main>

<style>
  main {
    height: 100%;
    width: 100%;
  }

  form {
    height: 75%;
    width: 100%;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 4rem;
  }

  .field-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2rem;
  }
</style>
