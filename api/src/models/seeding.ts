import { prisma } from "./index.ts";
import * as argon2 from "argon2";

console.log("Début du seeding...");

// Utilisateurs -------------------------------------------------------------------------
await prisma.user.createMany({
  data: [
    {
      username: "Thomas",
      email: "thomas@test.com",
      password: await argon2.hash("Passw0rd!!!"),
    },
    {
      username: "Dorian",
      email: "dorian@test.com",
      password: await argon2.hash("Passw0rd!!!"),
    },
    {
      username: "Michèle",
      email: "michele@test.com",
      password: await argon2.hash("Passw0rd!!!"),
    },
  ],
});

// Éditeurs (issus de Google Books) ------------------------------------------------------
await prisma.publisher.createMany({
  data: [
    { name: "Pottermore Publishing" }, // id 1
    { name: "Librofilio" }, // id 2
    { name: "Editions Gallimard" }, // id 3
    { name: "Simon and Schuster" }, // id 4
  ],
});

// Livres (uniquement ceux provenant de Google Books) ------------------------------------
await prisma.book.createMany({
  data: [
    // id 1 — Harry Potter à L'école des Sorciers
    {
      title: "Harry Potter à L'école des Sorciers",
      description:
        "Le jour de ses onze ans, Harry Potter, un orphelin élevé par un oncle et une tante qui le détestent, voit son existence bouleversée. Un géant vient le chercher pour l’emmener à Poudlard, une école de sorcellerie! Voler en balai, jeter des sorts, combattre les trolls : Harry Potter se révèle un sorcier doué. Mais un mystère entoure sa naissance et l’effroyable V..., le mage dont personne n’ose prononcer le nom. Amitié, surprises, dangers, scènes comiques, Harry découvre ses pouvoirs et la vie à Poudlard. Le premier tome des aventures du jeune héros vous ensorcelle aussitôt!",
      publishDate: "2015-12-08",
      numberOfPages: 322,
      coverUrl:
        "http://books.google.com/books/content?id=nvijsUyJYR4C&printsec=frontcover&img=1&zoom=4&edge=curl&imgtk=AFLRE73KZwZsiwDcEwELvSEAhguOgXlbWsIdq53FCR-5_QtDnM8iToRyky9DU64FxyLJsWKslKWmss86iiHBwL9rSDNeRACxhwyidEO_JfkZCXSeqxaJt8wSjqu8pxGJ-487QGrbI2PX&source=gbs_api",
      publisherId: 1,
      googleId: "nvijsUyJYR4C",
      googleRating: 4.6,
      language: "fr",
    },

    // id 2 — Les Aventures de Tom Sawyer
    {
      title: "Les Aventures de Tom Sawyer",
      description: `Préparez-vous à vivre des aventures palpitantes et inoubliables avec "Les Aventures de Tom Sawyer" de Mark Twain. Ce livre emblématique vous plonge dans l'univers fascinant de Tom Sawyer, un jeune garçon plein d'esprit et d'imagination. Suivez Tom et ses amis dans leurs péripéties dans la petite ville de Saint Petersburg, au bord du Mississippi. Ensemble, ils explorent des grottes mystérieuses, chassent les trésors cachés et se retrouvent mêlés à des mystères intrigants. Entre les farces espiègles, les escapades dangereuses et les rencontres avec des personnages hauts en couleur, ce roman vous transportera dans un monde d'aventures et de liberté. Vous serez captivé par les exploits malicieux de Tom et touché par son évolution en tant que personnage. Au-delà de l'action trépidante, "Les Aventures de Tom Sawyer" offre une réflexion sur l'enfance, l'amitié et la liberté. Mark Twain dépeint avec brio les joies et les défis de grandir, tout en explorant les valeurs et les conventions de la société de l'époque. Ce livre intemporel est un incontournable de la littérature jeunesse et de l'imaginaire collectif. Plongez dans les pages de "Les Aventures de Tom Sawyer" et laissez-vous emporter par cette histoire captivante, pleine de rebondissements, d'humour et de moments touchants. Une lecture qui ravira les petits et les grands, et vous fera revivre avec nostalgie les joies de l'enfance et l'esprit d'aventure.`,
      publishDate: "2023-07-24",
      numberOfPages: 222,
      coverUrl:
        "http://books.google.com/books/publisher/content?id=mtnMEAAAQBAJ&printsec=frontcover&img=1&zoom=3&edge=curl&imgtk=AFLRE71VjzaJtpY0Vs3lL-lI81rxfRTXZWkh9o01dbMnFGxtZCAd_N9VmIMMm69npbSAGoQbmqPaOf7mKkmvVYQ_WeWA-0wx0q1yV8UumV3WMD4OFCzN2ZlQVtb4MH9s8qpURB_3MYSD&source=gbs_api",
      publisherId: 2,
      googleId: "mtnMEAAAQBAJ",
      googleRating: 3.6,
      language: "fr",
    },

    // id 3 — Le Petit Prince
    {
      title: "Le Petit Prince",
      description:
        "\"J'ai ainsi vécu seul, sans personne avec qui parler véritablement, jusqu'à une panne dans le désert du Sahara, il y a six ans. Quelque chose s'était cassé dans mon moteur. Et comme je n'avais avec moi ni mécanicien, ni passagers, je me préparai à essayer de réussir, tout seul, une réparation difficile. C'était pour moi une question de vie ou de mort. J'avais à peine de l'eau à boire pour huit jours. Le premier soir je me suis donc endormi sur le sable à mille milles de toute terre habitée. J'étais bien plus isolé qu'un naufragé sur un radeau au milieu de l'océan. Alors vous imaginez ma surprise, au lever du jour, quand une drôle de petite voix m'a réveillé. Elle disait : ...\"",
      publishDate: "2012-07-17T00:00:00+02:00",
      numberOfPages: 98,
      coverUrl:
        "http://books.google.com/books/content?id=OYNOgPTtXF4C&printsec=frontcover&img=1&zoom=4&edge=curl&imgtk=AFLRE73qGGpqt-4h73cwnf62vdH331uydsl4NxaN8YXOCwIiKdsaLUW-gMR4nAqT8cwYQQf6r2Hm0Ddt9CENV9NFbnWcfLFGw9cMywjheMk2kpGlyB4WBeZk_8I0Utmrw32EPAZO05DA&source=gbs_api",
      publisherId: 3,
      googleId: "OYNOgPTtXF4C",
      googleRating: 4.8,
      language: "fr",
    },

    // id 4 — Harry Potter et la Coupe de Feu
    {
      title: "Harry Potter et la Coupe de Feu",
      description:
        "Harry Potter a quatorze ans et entre en quatrième année au collège de Poudlard. Une grande nouvelle attend Harry, Ron et Hermione à leur arrivée : la tenue d’un tournoi de magie exceptionnel entre les plus célèbres écoles de sorcellerie. Déjà les délégations étrangères font leur entrée. Harry se réjouit... Trop vite. Il va se trouver plongé au coeur des événements les plus dramatiques qu’il ait jamais eu à affronter. Dans ce quatrième tome bouleversant, drôle, fascinant, qui révèle la richesse des enjeux en cours, Harry Potter doit faire face et relever d’immenses défis.",
      publishDate: "2015-12-08",
      numberOfPages: 779,
      coverUrl:
        "http://books.google.com/books/content?id=ox9BiuVKM1cC&printsec=frontcover&img=1&zoom=4&edge=curl&imgtk=AFLRE73Lf_8LpxOk5aHw-WY6BkHRHi3Pe5CAHMHBfxQP6Xv5Jie17jIyGbuSEtJMbkoOTnAm333-Q4NxBrFBmaeraZZYA1M2C7c-kIJygj0n25-ztnqUFusHdNzwBKKw86Pbi4rpVIMs&source=gbs_api",
      publisherId: 1,
      googleId: "ox9BiuVKM1cC",
      googleRating: 2.3,
      language: "fr",
    },

    // id 5 — Les Miserables
    {
      title: "Les Miserables",
      description: `Les Miserables raconte l'histoire de l'ex-bagnard Jean Valjean et de sa lutte pour racheter son passé, sur fond de pauvreté, d'ignorance et de brutalité. Victor Hugo atteint ici le sommet de son art dans ce roman foisonnant de la France du XIXe siècle, mêlant fresque sociale, aventure et réflexion politique.`,
      publishDate: "2005-05-01",
      numberOfPages: 656,
      coverUrl:
        "http://books.google.com/books/content?id=8tAn3HYf898C&printsec=frontcover&img=1&zoom=2&edge=curl&imgtk=AFLRE73Yo6s2Z8iFzPMQrvkOyyaHAOrAGnFigScQI95PDmAnt1CV0ymNtyKy-aBXlXJGVjlgo4Mi0OYJ13qnwnwELTVEaHlZJEnDpDpi45_uJGW2yQH_d7V9XaB5Gl8tbEzvxUS-oVd8&source=gbs_api",
      publisherId: 4,
      googleId: "8tAn3HYf898C",
      googleRating: 3.7,
      language: "en",
    },
  ],
});

// Auteurs -------------------------------------------------------------------------
await prisma.author.createMany({
  data: [
    { name: "J.K. Rowling" }, // id 1
    { name: "Mark Twain" }, // id 2
    { name: "Antoine de Saint-Exupéry" }, // id 3
    { name: "Victor Hugo" }, // id 4
  ],
});

// Thèmes = catégories Google Books -------------------------------------------------
// ⚠️ l'ordre ici définit les themeId utilisés plus bas dans booksToThemes
await prisma.theme.createMany({
  data: [
    // Catégories HP1 / HP4
    { name: "Juvenile Fiction / Action & Adventure / General" }, // id 1
    { name: "Fiction / Action & Adventure" }, // id 2
    { name: "Fiction / Fantasy / Contemporary" }, // id 3
    { name: "Juvenile Fiction / Fantasy & Magic" }, // id 4
    { name: "Young Adult Fiction / Action & Adventure / General" }, // id 5
    { name: "Young Adult Fiction / Fantasy / Wizards & Witches" }, // id 6
    {
      name: "Young Adult Fiction / School & Education / Boarding School & Prep School",
    }, // id 7
    { name: "Juvenile Fiction / School & Education" }, // id 8
    { name: "Fiction / Fantasy / General" }, // id 9

    // Catégories Tom Sawyer
    { name: "Literary Collections / Ancient & Classical" }, // id 10
    { name: "Literary Collections / Essays" }, // id 11
    { name: "Literary Collections / American / General" }, // id 12
    { name: "Literary Criticism / Reference" }, // id 13
    { name: "Literary Collections / General" }, // id 14
    { name: "Language Arts & Disciplines / Literacy" }, // id 15
    { name: "Fiction / Classics" }, // id 16
    { name: "Fiction / General" }, // id 17

    // Catégories Le Petit Prince
    { name: "Juvenile Fiction / General" }, // id 18

    // Catégories Les Miserables
    { name: "Fiction / Historical / General" }, // id 19
    { name: "Fiction / Literary" }, // id 20
    { name: "Fiction / Political" }, // id 21
  ],
});

// Relations livres ↔ auteurs ------------------------------------------------------------
await prisma.booksToAuthors.createMany({
  data: [
    { bookId: 1, authorId: 1, assignedBy: "thomas" }, // HP1 → Rowling
    { bookId: 2, authorId: 2, assignedBy: "thomas" }, // Tom Sawyer → Twain
    { bookId: 3, authorId: 3, assignedBy: "thomas" }, // Le Petit Prince → Saint-Ex
    { bookId: 4, authorId: 1, assignedBy: "thomas" }, // HP4 → Rowling
    { bookId: 5, authorId: 4, assignedBy: "thomas" }, // Les Miserables → Hugo
  ],
});

// Relations utilisateurs ↔ livres (exemples de data de démo) ----------------------------
await prisma.usersToBooks.createMany({
  data: [
    {
      userId: 1,
      bookId: 1,
      assignedBy: "thomas",
      note: 5,
      comment: "Découverte magique de Poudlard ✨",
      status: "finished",
    },
    {
      userId: 2,
      bookId: 2,
      assignedBy: "thomas",
      note: 4,
      comment: "Ambiance aventure et nostalgie d’enfance.",
      status: "inProgress",
    },
    {
      userId: 3,
      bookId: 3,
      assignedBy: "thomas",
      note: 5,
      comment: "Poétique, à relire à tout âge.",
      status: "toRead",
    },
    {
      userId: 1,
      bookId: 4,
      assignedBy: "thomas",
      note: 5,
      comment: "Tournoi de magie épique, énorme pavé mais incroyable.",
      status: "toRead",
    },
    {
      userId: 2,
      bookId: 5,
      assignedBy: "thomas",
      note: 5,
      comment: "Classique massif, mais culte.",
      status: "toRead",
    },
  ],
});

// Relations livres ↔ thèmes (catégories Google) ----------------------------------------
// bookId 1 = HP1 (nvijsUyJYR4C) → catégories 1 à 9
// bookId 4 = HP4 (ox9BiuVKM1cC) → mêmes catégories
// bookId 2 = Tom Sawyer (mtnMEAAAQBAJ) → 10 à 16 + 17
// bookId 3 = Le Petit Prince (OYNOgPTtXF4C) → 17, 18
// bookId 5 = Les Miserables (8tAn3HYf898C) → 16, 19, 20, 21
await prisma.booksToThemes.createMany({
  data: [
    // Harry Potter à L'école des Sorciers
    { bookId: 1, themeId: 1, assignedBy: "thomas" },
    { bookId: 1, themeId: 2, assignedBy: "thomas" },
    { bookId: 1, themeId: 3, assignedBy: "thomas" },
    { bookId: 1, themeId: 4, assignedBy: "thomas" },
    { bookId: 1, themeId: 5, assignedBy: "thomas" },
    { bookId: 1, themeId: 6, assignedBy: "thomas" },
    { bookId: 1, themeId: 7, assignedBy: "thomas" },
    { bookId: 1, themeId: 8, assignedBy: "thomas" },
    { bookId: 1, themeId: 9, assignedBy: "thomas" },

    // Les Aventures de Tom Sawyer
    { bookId: 2, themeId: 10, assignedBy: "thomas" },
    { bookId: 2, themeId: 11, assignedBy: "thomas" },
    { bookId: 2, themeId: 12, assignedBy: "thomas" },
    { bookId: 2, themeId: 13, assignedBy: "thomas" },
    { bookId: 2, themeId: 14, assignedBy: "thomas" },
    { bookId: 2, themeId: 15, assignedBy: "thomas" },
    { bookId: 2, themeId: 16, assignedBy: "thomas" },
    { bookId: 2, themeId: 17, assignedBy: "thomas" },

    // Le Petit Prince
    { bookId: 3, themeId: 17, assignedBy: "thomas" },
    { bookId: 3, themeId: 18, assignedBy: "thomas" },

    // Harry Potter et la Coupe de Feu
    { bookId: 4, themeId: 1, assignedBy: "thomas" },
    { bookId: 4, themeId: 2, assignedBy: "thomas" },
    { bookId: 4, themeId: 3, assignedBy: "thomas" },
    { bookId: 4, themeId: 4, assignedBy: "thomas" },
    { bookId: 4, themeId: 5, assignedBy: "thomas" },
    { bookId: 4, themeId: 6, assignedBy: "thomas" },
    { bookId: 4, themeId: 7, assignedBy: "thomas" },
    { bookId: 4, themeId: 8, assignedBy: "thomas" },
    { bookId: 4, themeId: 9, assignedBy: "thomas" },

    // Les Miserables
    { bookId: 5, themeId: 16, assignedBy: "thomas" }, // Fiction / Classics
    { bookId: 5, themeId: 19, assignedBy: "thomas" }, // Fiction / Historical / General
    { bookId: 5, themeId: 20, assignedBy: "thomas" }, // Fiction / Literary
    { bookId: 5, themeId: 21, assignedBy: "thomas" }, // Fiction / Political
  ],
});

console.log("Seeding terminé");
