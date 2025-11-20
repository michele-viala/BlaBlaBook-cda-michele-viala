<script lang="ts">
  import { authStore } from "../lib/store/auth_store.svelte";
  import { login } from "../lib/api/requester";
  import { loginUserSchema } from "../../../shared/schemas/auth_schemas";
  import Loader from "../lib/Loader.svelte";
  import { navigate } from "sv-router/generated";

  const formData = $state({
    email: "",
    password: "",
  });

  // let email = "";
  // let password = "";
  let errorMessage = $state("");
  let errors = $state({});
  let isLoading = $state(false);

  async function handleSubmitLogin(event: SubmitEvent) {
    event.preventDefault();
    isLoading = true;
    errorMessage = "";
    errors = {};

    // const form = event.currentTarget as HTMLFormElement;
    // const data = new FormData(form);

    const loginUser = {
      email: formData.email,
      password: formData.password,
    };

    const dataLoginUser = loginUserSchema.safeParse(loginUser);

    if (!dataLoginUser.success) {
      errors = await dataLoginUser.error.flatten().fieldErrors;
      isLoading = false;
      return;
    }

    const result = await login(dataLoginUser.data);

    if (result.success) {
      authStore.isAuthenticated = true;
      authStore.user.id = result.user.id;
      authStore.user.username = result.user.username;
      authStore.user.email = result.user.email;
      authStore.user.role = result.user.role;

      navigate("/");
    } else {
      errorMessage = result.message || "Identifiants invalides.";
    }

    isLoading = false;
  }
</script>

<main>
  {#if isLoading}
    <Loader />
  {:else}
    <form
      action="/"
      method="POST"
      onsubmit={handleSubmitLogin}
    >
      <h1 class="form-title">Identifiez vous</h1>

      <div class="field-container">
        <div class="form-field">
          <label
            class="form-label"
            for="email">Email</label
          >
          <input
            bind:value={formData.email}
            class="form-input"
            type="email"
            name="email"
            id="email"
            required
          />
          {#if errors.email}
            <p class="error-field">{errors.email[0]}</p>
          {/if}
        </div>

        <div class="form-field">
          <label
            class="form-label"
            for="password">Mot de passe</label
          >
          <input
            bind:value={formData.password}
            class="form-input"
            type="password"
            name="password"
            id="password"
            required
          />
          {#if errors.password}
            <p class="error-field">{errors.password[0]}</p>
          {/if}
        </div>
        {#if errorMessage}
          <p class="error-message">{errorMessage}</p>
        {/if}
      </div>

      <button
        class="form-button"
        type="submit"
        disabled={isLoading}
      >
        {isLoading ? "Connexion..." : "Connexion"}
      </button>
    </form>
  {/if}
</main>

<style>
  main {
    height: 100%;
    width: 100%;

    display: flex;
    justify-content: center;
    align-items: center;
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
  p {
    font-size: 1rem;
    color: red;
  }
</style>
