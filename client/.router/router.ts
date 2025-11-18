import { createRouter } from "sv-router";
import BookId from "../src/routes/book.[id].svelte";
import Index from "../src/routes/index.svelte";
import Library from "../src/routes/library.svelte";
import Login from "../src/routes/login.svelte";
import Register from "../src/routes/register.svelte";
import Search from "../src/routes/search.svelte";
import TotoId from "../src/routes/toto.[id].svelte";

export const routes = {
  "/": Index,
  "/login": Login,
  "/register": Register,
  "/search": Search,
  "/library": Library,
  "/book/:id": BookId,
  "/toto/:id": TotoId,
};
export type Routes = typeof routes;
export const { p, navigate, isActive, preload, route } = createRouter(routes);
