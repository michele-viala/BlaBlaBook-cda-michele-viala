import { prisma } from "./index.ts";

// Entités -------------------------------------------------------------------------
await prisma.user.createMany({
  data: [
    { username: "Alice", email: "alice@test.com", password: "alice" },
    { username: "Bob", email: "bob@test.com", password: "bob" },
    { username: "Charlie", email: "charlie@test.com", password: "charlie" },
  ],
});

await prisma.publisher.createMany({
  data: [{ name: "éditeur 1" }, { name: "éditeur 2" }, { name: "éditeur 3" }],
});

await prisma.book.createMany({
  data: [
    {
      title: "titre 1",
      description: "description 1",
      isbn: "1234567890",
      publishDate: new Date(),
      numberOfPages: 500,
      coverId: 1,
      publisherId: 1,
    },
    {
      title: "titre 2",
      description: "description 2",
      isbn: "1234567891",
      publishDate: new Date(),
      numberOfPages: 400,
      coverId: 2,
      publisherId: 2,
    },
    {
      title: "titre 3",
      description: "description 3",
      isbn: "1234567893",
      publishDate: new Date(),
      numberOfPages: 300,
      coverId: 3,
      publisherId: 3,
    },
  ],
});

await prisma.author.createMany({
  data: [
    { firstname: "john", lastname: "coucou" },
    { firstname: "james", lastname: "hello" },
    { firstname: "william", lastname: "hey" },
  ],
});

// Relations --------------------------------------------------------------------------
await prisma.theme.createMany({
  data: [{ name: "theme 1" }, { name: "theme 2" }, { name: "theme 3" }],
});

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
      note: 4,
      comment: "commentaire 1",
      status: "toRead",
    },
    {
      userId: 2,
      bookId: 2,
      assignedBy: "thomas",
      note: 3,
      comment: "commentaire 2",
      status: "inProgress",
    },
    {
      userId: 3,
      bookId: 3,
      assignedBy: "thomas",
      note: 5,
      comment: "commentaire 3",
      status: "finished",
    },
  ],
});

await prisma.booksToThemes.createMany({
  data: [
    { bookId: 1, themeId: 1, assignedBy: "thomas" },
    { bookId: 2, themeId: 2, assignedBy: "thomas" },
    { bookId: 3, themeId: 3, assignedBy: "thomas" },
  ],
});
