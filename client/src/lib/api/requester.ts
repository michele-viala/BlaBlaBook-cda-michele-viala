import type { User } from "../types/business";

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

  if (response.status === 201) {
    console.log("Inscription réussie");
  }
}
