import { createRouter } from 'sv-router';
import Book_details from '../src/routes/book_details.svelte';
import Home from '../src/routes/home.svelte';
import Library from '../src/routes/library.svelte';
import Login from '../src/routes/login.svelte';
import Register from '../src/routes/register.svelte';
import Search from '../src/routes/search.svelte';

export const routes = {
  '/book_details': Book_details,
  '/home': Home,
  '/library': Library,
  '/login': Login,
  '/register': Register,
  '/search': Search
};
export type Routes = typeof routes;
export const { p, navigate, isActive, preload, route } = createRouter(routes);
