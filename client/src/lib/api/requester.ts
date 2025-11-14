import type { User, LoginUser } from "../types/business";
import type { bookDTO, bookDeleteDTO } from "../../../../shared/types/bookTypes";

const baseApiURL = import.meta.env.VITE_BASE_API_URL;

if (!baseApiURL) {
  throw new Error("Missing VITE_BASE_API_URL environment variable");
}

export async function registerUser(newUser: User) {
  try {
    const response = await fetch(`${baseApiURL}auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || data.error || "Erreur lors de l'inscription",
      };
    }

    return {
      success: true,
      user: data.user, // si ton backend renvoie un user
      message: data.message || "Inscription réussie !",
    };
  } catch (error) {
    console.error("Erreur dans registerUser:", error);
    return {
      success: false,
      message: "Erreur réseau ou serveur.",
    };
  }
}

export async function logout() {
  await fetch(`${baseApiURL}auth/logout`, {
    method: "POST",
    credentials: "include",
  });
}

export async function login(loginUser: LoginUser) {
  try {
    const response = await fetch(`${baseApiURL}auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(loginUser),
    });
    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        status: response.status,
        user: data.user,
      };
    } else {
      return {
        success: false,
        status: response.status,
        message: data?.message || data?.error || "Erreur de connexion",
      };
    }
  } catch (error) {
    return {
      success: false,
      status: 0,
      message: "Impossible de contacter le serveur.",
    };
  }
}

export async function getUserLibrary() {
  const response = await fetch(`${baseApiURL}library/mine`, {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();

  return data;
}

export async function addBookToLibrary(bookDTO: bookDTO) {
  try {
    const response = await fetch(`${baseApiURL}library/mine`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookDTO),
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message:
          data?.message || data?.error || "Erreur lors de l'ajout du livre",
      };
    }

    return {
      success: true,
      status: response.status,
      data,
    };
  } catch (error) {
    console.error("Erreur dans addBookToLibrary:", error);
    return {
      success: false,
      status: 0,
      message: "Erreur réseau ou serveur.",
    };
  }
}

<<<<<<< HEAD
export async function removeBookFromLibrary(bookId: string) {
=======
export async function removeBookToLibrary(googleId: string) {
>>>>>>> 9de581cfdb504b31cba95345d0c0e22582afc676
  try {
    const response = await fetch(`${baseApiURL}library/mine`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
<<<<<<< HEAD
      body: JSON.stringify({ bookId }),
=======
      body: JSON.stringify(googleId),
>>>>>>> 9de581cfdb504b31cba95345d0c0e22582afc676
      credentials: "include",
    });

    if (!response.ok) {
      return {
        success: false,
        message: "Erreur lors de la suppression du livre",
      };
    }

    return { success: true, message: "Livre retiré de votre bibliothèque" };
  } catch (error) {
    return { success: false, message: "Erreur réseau" };
  }
}

export async function getBook(id: string) {
  try {
    const response = await fetch(`${baseApiURL}books/${id}`, {
      method: "GET",
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message:
          data?.message ||
          data?.error ||
          "Erreur lors de la récupération du livre",
      };
    }

    return {
      success: true,
      status: response.status,
      data,
    };
  } catch (error) {
    console.error("Erreur dans getBook:", error);
    return {
      success: false,
      status: 0,
      message: "Erreur réseau ou serveur.",
    };
  }
}
