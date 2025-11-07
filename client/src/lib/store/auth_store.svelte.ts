export const authStore = $state({
  isLoading: false,
  isAuthenticated: false,
  user: {
    id: null,
    username: null,
    email: null,
    role: null,
  },
});

export async function initAuth() {
  authStore.isLoading = true;
  try {
    // On envoie la requete API
    const res = await fetch("http://localhost:3000/api/auth/profile", {
      method: "GET",
      credentials: "include",
    });

    if (!res.ok) {
      authStore.isLoading = false;
      authStore.isAuthenticated = false;
      authStore.user.id = null;
      authStore.user.username = null;
      authStore.user.email = null;
      authStore.user.role = null;
      return;
    }

    const data = await res.json();

    // Selon la réponse on enregistre les infos utilisateurs ou pas
    authStore.user.id = data.id;
    authStore.user.username = data.username;
    authStore.user.email = data.email;
    authStore.user.role = data.role;

    authStore.isAuthenticated = true;
    authStore.isLoading = false;
  } catch (error) {
    authStore.isLoading = false;
  }
}
