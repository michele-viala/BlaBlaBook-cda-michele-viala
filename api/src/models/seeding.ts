import { prisma } from "./index.ts";

console.log("🌱 Début du seeding...");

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
      openLibraryId: "id151684",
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
      openLibraryId: "id151685"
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
      openLibraryId: "id151686"
    },
    {
      title: "1984",
      description:
        "Dystopie glaçante de George Orwell dépeignant un monde totalitaire où Big Brother surveille chaque pensée et chaque geste.",
      isbn: "9782070368228",
      publishDate: new Date("1949-06-08"),
      numberOfPages: 342,
      coverId: 4,
      publisherId: 1, // Gallimard
      openLibraryId: "id151687"
    },
    {
      title: "Le Seigneur des Anneaux",
      description:
        "Épopée fantastique de J.R.R. Tolkien narrant la quête de Frodon pour détruire l'Anneau unique et sauver la Terre du Milieu.",
      isbn: "9782266154345",
      publishDate: new Date("1954-07-29"),
      numberOfPages: 1216,
      coverId: 5,
      publisherId: 2, // Albin Michel
      openLibraryId: "id151688"
    },
    {
      title: "Cent ans de solitude",
      description:
        "Chef-d'œuvre de Gabriel García Márquez retraçant l'histoire tumultueuse de la famille Buendía sur plusieurs générations.",
      isbn: "9782020238113",
      publishDate: new Date("1967-05-30"),
      numberOfPages: 448,
      coverId: 6,
      publisherId: 3, // Actes Sud
      openLibraryId: "id151689"
    },
    {
      title: "Crime et Châtiment",
      description:
        "Roman psychologique de Dostoïevski explorant la conscience tourmentée d'un étudiant après avoir commis un meurtre.",
      isbn: "9782253098898",
      publishDate: new Date("1866-01-01"),
      numberOfPages: 695,
      coverId: 7,
      publisherId: 1, // Gallimard
      openLibraryId: "id151699"
    },
    {
      title: "Orgueil et Préjugés",
      description:
        "Roman romantique de Jane Austen suivant la relation complexe entre Elizabeth Bennet et Mr Darcy dans l'Angleterre du XIXe siècle.",
      isbn: "9782290349656",
      publishDate: new Date("1813-01-28"),
      numberOfPages: 528,
      coverId: 8,
      publisherId: 2, // Albin Michel
      openLibraryId: "id151610"
    },
    {
      title: "Les Misérables",
      description:
        "Fresque sociale de Victor Hugo dépeignant la France du XIXe siècle à travers le destin de Jean Valjean et sa quête de rédemption.",
      isbn: "9782253096337",
      publishDate: new Date("1862-04-03"),
      numberOfPages: 1664,
      coverId: 9,
      publisherId: 3, // Actes Sud
      openLibraryId: "id151698"
    },
    {
      title: "Harry Potter à l'école des sorciers",
      description:
        "Premier tome de la saga de J.K. Rowling introduisant le jeune Harry Potter dans le monde magique de Poudlard.",
      isbn: "9782070584628",
      publishDate: new Date("1997-06-26"),
      numberOfPages: 320,
      coverId: 10,
      publisherId: 1, // Gallimard
      openLibraryId: "id151777"
    },
    {
      title: "Le Comte de Monte-Cristo",
      description:
        "Roman d'aventures d'Alexandre Dumas narrant la vengeance méthodique d'Edmond Dantès après une injuste incarcération.",
      isbn: "9782253098805",
      publishDate: new Date("1844-08-28"),
      numberOfPages: 1344,
      coverId: 11,
      publisherId: 2, // Albin Michel
      openLibraryId: "id155555"
    },
    {
      title: "Fahrenheit 451",
      description:
        "Dystopie de Ray Bradbury où les livres sont interdits et brûlés par des pompiers dans une société obsédée par le divertissement.",
      isbn: "9782070360048",
      publishDate: new Date("1953-10-19"),
      numberOfPages: 256,
      coverId: 12,
      publisherId: 3, // Actes Sud
      openLibraryId: "id15161515"
    },
    {
      title: "L'Odyssée",
      description:
        "Épopée d'Homère racontant le périlleux voyage de retour d'Ulysse après la guerre de Troie, affrontant dieux et créatures mythiques.",
      isbn: "9782253080770",
      publishDate: new Date("-700-01-01"),
      numberOfPages: 432,
      coverId: 13,
      publisherId: 1, // Gallimard
      openLibraryId: "id151111"
    },
  ],
});

// Auteurs -------------------------------------------------------------------------
await prisma.author.createMany({
  data: [
    { firstname: "Albert", lastname: "Camus", openLibraryId: "12346" },
    { firstname: "Paulo", lastname: "Coelho", openLibraryId: "15151" },
    { firstname: "Antoine", lastname: "de Saint-Exupéry", openLibraryId: "1245555" },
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
    {
      userId: 1,
      bookId: 4,
      assignedBy: "thomas",
      note: 5,
      comment: "Stylé",
      status: "finished",
    },
    {
      userId: 1,
      bookId: 5,
      assignedBy: "thomas",
      note: 5,
      comment: "Hate de le lire",
      status: "toRead",
    },
    {
      userId: 2,
      bookId: 6,
      assignedBy: "thomas",
      note: 5,
      comment: "Hate de le lire",
      status: "toRead",
    },
    {
      userId: 3,
      bookId: 7,
      assignedBy: "thomas",
      note: 5,
      comment: "Hate de le lire",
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

console.log("✅ Seeding terminé !");
