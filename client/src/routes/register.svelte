<script lang="ts">
  import { onMount } from "svelte";
  import Loader from "../lib/Loader.svelte";
  import { authStore } from "../lib/store/auth_store.svelte";
  import { registerUserSchema } from "../../../shared/schemas/auth_schemas";
  import { registerUser } from "../lib/api/requester";
  import type { User } from "../types/business";

  const formData = $state({
    username: "",
    email: "",
    password: "",
    confirm: "",
  });

  let errors = $state({});
  let errorMessage = $state("");
  let isLoading = $state(false);

  async function submitNewUser(event: SubmitEvent) {
    // On empêche le formulaire de recharger la page
    event.preventDefault();
    isLoading = true;

    errorMessage = "";
    errors = {};

    // On récupère les données du formulaire
    // const form = event.currentTarget as HTMLFormElement;
    // const data = new FormData(form);

    const newUser: User = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirm,
    };

    // On valide le nouvel utilisateur avec zod
    const result = registerUserSchema.safeParse(newUser);

    console.log(result);

    // Si les données ne sont pas valides on récupère les erreurs
    if (!result.success) {
      errors = await result.error.flatten().fieldErrors; // Zod: result.error.flatten().fieldErrors retourne les messages d'erreur par champ (Record<string, string[]>).
      isLoading = false;
      return;
    }

    const apiResult = await registerUser(result.data);

    console.log(apiResult);

    if (apiResult.success) {
      authStore.isAuthenticated = true;
      authStore.user.id = apiResult.user.id;
      authStore.user.username = apiResult.user.username;
      authStore.user.email = apiResult.user.email;
      authStore.user.role = apiResult.user.role;
      window.location.href = "/home";
    } else {
      errorMessage = apiResult.message || "Erreur lors de l'inscription.";
    }

    isLoading = false;
  }
</script>

<main>
  {#if isLoading}
    <Loader />
  {:else}
    <form
      action="/home"
      method="POST"
      onsubmit={submitNewUser}
    >
      <h1 class="form-title">Inscrivez vous</h1>

      <div class="field-container">
        <div class="form-field">
          <label
            class="form-label"
            for="username"
            >Nom d'utilisateur
          </label>

          <input
            bind:value={formData.username}
            class="form-input"
            type="text"
            name="username"
            id="username"
            required
          />
          {#if errors.username}
            <p class="error-field">{errors.username[0]}</p>
          {/if}
        </div>

        <div class="form-field">
          <label
            class="form-label"
            for="email"
            >Email
          </label>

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
            for="password"
            >Mot de passe
          </label>

          <input
            bind:value={formData.password}
            class="form-input"
            type="password"
            name="password"
            id="password"
            required
          />
          {#if errors.password}
            <p>Le mot doit contenir :</p>
            {#each errors.password as message}
              <p>{message.replace("Le mot de passe doit contenir ", "")}</p>
            {/each}
          {/if}
        </div>

        <div class="form-field">
          <label
            class="form-label"
            for="confirm"
            >Confirmation
          </label>

          <input
            bind:value={formData.confirm}
            class="form-input"
            type="password"
            name="confirm"
            id="confirm"
            required
          />
        </div>
        {#if errors.confirmPassword}
          {#each errors.confirmPassword as message}
            <p>{message}</p>
          {/each}
        {/if}
      </div>

      {#if errorMessage}
        <p class="error">{errorMessage}</p>
      {/if}

      <button
        class="form-button"
        type="submit"
      >
        Inscription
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

  .error {
    font-size: 1rem;
    color: red;
  }
</style>
