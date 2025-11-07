<script lang="ts">
  import { authStore } from "../lib/store/auth_store.svelte";
  import { login } from "../lib/api/requester";

  let email = "";
  let password = "";
  let errorMessage = "";
  let isLoading = $state(false);

  async function handleSubmitLogin(event: SubmitEvent) {
    event.preventDefault();
    isLoading = true;
    errorMessage = "";

    const form = event.currentTarget as HTMLFormElement;
    const data = new FormData(form);

    const loginUser = {
      email: data.get("email") as string,
      password: data.get("password") as string,
    };

    console.log("🔵 1. Données envoyées:", loginUser);
    const result = await login(loginUser);

    if (result.success) {
      console.log("🔵 Données reçues:", result.user);
      console.log("🔵 Store avant mise à jour:", authStore);
      authStore.isAuthenticated = true;
      authStore.user.id = result.user.id;
      authStore.user.username = result.user.username;
      authStore.user.email = result.user.email;
      authStore.user.role = result.user.role;
      console.log("🔵 Store après mise à jour:", authStore)
      window.location.href = "/home";
    } else {
      errorMessage = result.message || "Identifiants invalides.";
    }
    isLoading = false;
  }
</script>

<main>
  <form action="/" method="POST" onsubmit={handleSubmitLogin}>
    <h1 class="form-title">Identifiez vous</h1>

    <div class="field-container">
      <div class="form-field">
        <label class="form-label" for="email">Email</label>
        <input class="form-input" type="email" name="email" id="email" />
      </div>

      <div class="form-field">
        <label class="form-label" for="password">Mot de passe</label>
        <input
          class="form-input"
          type="password"
          name="password"
          id="password"
        />
      </div>
    </div>

    <button class="form-button" type="submit"> Connexion </button>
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
