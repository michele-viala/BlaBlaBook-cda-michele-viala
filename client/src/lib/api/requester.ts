import type { User, LoginUser } from "../types/business";

export async function registerUser(newUser: User) {
  let error = "";

  const response = await fetch("http://localhost:3000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser),
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    error = data.error;
  }

  return response.status;
}

export async function logout() {
  await fetch("http://localhost:3000/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });
}

export async function login(loginUser: LoginUser) {
  try {
    console.log("📤 API Login - données:", loginUser);
    const response = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      credentials: "include",
      body: JSON.stringify(loginUser)
    });
    console.log("📤 API Login - status:", response.status);
    const data = await response.json();

    if (response.ok) {
      return { 
        success: true, 
        status: response.status,
        user: data.user 
      };
    } else {
      return {
        success: false,
        status: response.status,
        message: data?.message || "Erreur de connexion",
      };
    }
  } catch (error) {
    console.error("📤 API Login - erreur:", error);
    return {
      success: false,
      status: 0,
      message: "Impossible de contacter le serveur.",
    };
  }
}
