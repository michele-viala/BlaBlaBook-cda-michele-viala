<script>
  function handleSubmit() {
    console.log("form submitted!");
  }
</script>

<main>
  <form
    action="/home"
    method="POST"
    onsubmit={handleSubmit}
  >
    <h1 class="form-title">Inscrivez vous</h1>

    <div class="field-container">
      <div class="form-field">
        <label
          class="form-label"
          for="username">Nom d'utilisateur</label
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
          for="email">Email</label
        >
        <input
          class="form-input"
          type="email"
          name="email"
          id="email"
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

      <div class="form-field">
        <label
          class="form-label"
          for="password-confirm">Confirmation</label
        >
        <input
          class="form-input"
          type="password"
          name="password-confirm"
          id="password-confirm"
        />
      </div>
    </div>

    <button
      class="form-button"
      type="submit"
    >
      Inscription
    </button>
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
    margin-top: 4rem;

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
