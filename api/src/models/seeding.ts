import { prisma } from "./index.ts";

// Utilisateurs -------------------------------------------------------------------------
await prisma.user.createMany({
  data: [
    { username: "Alice", email: "alice@test.com", password: "alice" },
    { username: "Bob", email: "bob@test.com", password: "bob" },
    { username: "Charlie", email: "charlie@test.com", password: "charlie" },
  ],
});

// Éditeurs -------------------------------------------------------------------------
await prisma.publisher.createMany({
  data: [
    { name: "Gallimard" },
    { name: "Albin Michel" },
    { name: "Actes Sud" },
  ],
});

// Livres -------------------------------------------------------------------------
await prisma.book.createMany({
  data: [
    {
      title: "L'Étranger",
      description:
        "Roman philosophique d'Albert Camus qui explore l'absurdité de la condition humaine à travers l’histoire de Meursault.",
      isbn: "9782070360024",
      publishDate: new Date("1942-05-19"),
      numberOfPages: 184,
      coverId: 1,
      publisherId: 1, // Gallimard
    },
    {
      title: "L'Alchimiste",
      description:
        "Conte initiatique de Paulo Coelho suivant le voyage spirituel d’un berger andalou à la recherche de sa légende personnelle.",
      isbn: "9782221088309",
      publishDate: new Date("1988-04-15"),
      numberOfPages: 210,
      coverId: 2,
      publisherId: 2, // Albin Michel
    },
    {
      title: "Le Petit Prince",
      description:
        "Ode poétique et philosophique d’Antoine de Saint-Exupéry sur l’enfance, l’amour et la perte.",
      isbn: "9782070612758",
      publishDate: new Date("1943-04-06"),
      numberOfPages: 96,
      coverId: 3,
      publisherId: 3, // Actes Sud
    },
  ],
});

// Auteurs -------------------------------------------------------------------------
await prisma.author.createMany({
  data: [
    { firstname: "Albert", lastname: "Camus" },
    { firstname: "Paulo", lastname: "Coelho" },
    { firstname: "Antoine", lastname: "de Saint-Exupéry" },
  ],
});

// Thèmes -------------------------------------------------------------------------
await prisma.theme.createMany({
  data: [{ name: "Philosophie" }, { name: "Spiritualité" }, { name: "Poésie" }],
});

// Relations --------------------------------------------------------------------------
await prisma.booksToAuthors.createMany({
  data: [
    { bookId: 1, authorId: 1, assignedBy: "thomas" },
    { bookId: 2, authorId: 2, assignedBy: "thomas" },
    { bookId: 3, authorId: 3, assignedBy: "thomas" },
  ],
});

await prisma.usersToBooks.createMany({
  data: [
    {
      userId: 1,
      bookId: 1,
      assignedBy: "thomas",
      note: 5,
      comment: "Un classique intemporel sur l’absurde et la liberté.",
      status: "finished",
    },
    {
      userId: 2,
      bookId: 2,
      assignedBy: "thomas",
      note: 4,
      comment: "Inspirant et accessible, une belle fable sur la quête de soi.",
      status: "inProgress",
    },
    {
      userId: 3,
      bookId: 3,
      assignedBy: "thomas",
      note: 5,
      comment: "Poétique, profond et universel. À relire à tout âge.",
      status: "toRead",
    },
  ],
});

await prisma.booksToThemes.createMany({
  data: [
    { bookId: 1, themeId: 1, assignedBy: "thomas" }, // Philosophie
    { bookId: 2, themeId: 2, assignedBy: "thomas" }, // Spiritualité
    { bookId: 3, themeId: 3, assignedBy: "thomas" }, // Poésie
  ],
});
