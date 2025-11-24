import axios from "axios";
import { generateAuthentificationTokens } from "../src/lib/tokens.ts";
import type { User } from "../src/models/index.ts";


const baseURL = `http://localhost:${process.env.PORT}/api`;

// HTTP REQUESTER : pour les appels HTTP non authentifiés (instance axios pour faciliter nos appel API dans nos tests)
export const httpRequester = axios.create({
  baseURL, // pour ne pas avoir à répéter http://localhost:XXX/api/ pour chaque requête
  validateStatus: () => true // pour éviter que Axios lève une exception lorsque la réponse est 4XX ou 5XX
});

let fakeUserId = 0;
export function generateFakeUser(user?: Partial<User>): User {
  fakeUserId++;
  return {
    id: fakeUserId,
    username:"usernameTest",
    email: `user${fakeUserId}@oclock.io`,
    password: "P4$$Mundo",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    ...user
  };
};
// BUILDER FOR HTTP AUTHED REQUESTER : pour les appels HTTP authentifiés en fournissant n'importe quel User
export function buildAuthedRequester(user: User) {
  const { accessToken } = generateAuthentificationTokens(user);
  return axios.create({
    baseURL,
    headers: { "Authorization": `Bearer ${accessToken.token}` },
    validateStatus: () => true
  });
}