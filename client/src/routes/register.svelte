<script lang="ts">
  import { onMount } from "svelte";
  import { authStore } from "../lib/store/auth_store.svelte";
  import { registerUserSchema } from "../../../shared/schemas/auth_schemas";
  import { registerUser } from "../lib/api/requester";
  import type { User } from "../types/business";

  let errors = {};

  async function submitNewUser(event: SubmitEvent) {
    // On empêche le formulaire de recharger la page
    event.preventDefault();

    // On récupère les données du formulaire
    const form = event.currentTarget as HTMLFormElement;
    const data = new FormData(form);

    const newUser: User = {
      username: data.get("username"),
      email: data.get("email"),
      password: data.get("password"),
      confirmPassword: data.get("confirm"),
    };

    // On valide le nouvel utilisateur avec zod
    const result = registerUserSchema.safeParse(newUser);

    // Si les données ne sont pas valides on récupère les erreurs
    if (!result.success) {
      errors = result.error.flatten().fieldErrors; // Zod: result.error.flatten().fieldErrors retourne les messages d'erreur par champ (Record<string, string[]>).
      return;
    }

    const status = await registerUser(newUser);

    if (status === 201) {
      window.location.href = "/home";
    }
  }

  onMount(() => {
    if (authStore.isAuthenticated) {
      window.location.href = "/home";
    }
  });
</script>

<main>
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
          class="form-input"
          type="text"
          name="username"
          id="username"
          required
        />
        {#if errors.username}
          {#each errors.username as message}
            <p>{message}</p>
          {/each}
        {/if}
      </div>

      <div class="form-field">
        <label
          class="form-label"
          for="email"
          >Email
        </label>

        <input
          class="form-input"
          type="email"
          name="email"
          id="email"
          required
        />
        {#if errors.email}
          {#each errors.email as message}
            <p>{message}</p>
          {/each}
        {/if}
      </div>

      <div class="form-field">
        <label
          class="form-label"
          for="password"
          >Mot de passe
        </label>

        <input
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

  p {
    font-size: 0.85rem;
    color: red;
  }
</style>
