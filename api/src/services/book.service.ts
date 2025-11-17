import { prisma } from "../models/index.ts";
import type { AddBookResult } from "../types/book.types.ts";
import type { GoogleBookDTO } from "../../../shared/types/bookTypes.ts";
import { BadRequestError, NotFoundError } from "../lib/error.ts";

/**
 * Fonction qui ajoute un livre à la bibliothèque d'un utilisateur
 * Ou qui crée le livre s'il n'existe pas, ainsi que ses relations
 */
export async function addBookToUserLibrary(
  userId: number,
  GoogleBookDTO: GoogleBookDTO
): Promise<AddBookResult> {
  // 1. Vérifier si le livre existe déjà dans la bibliothèque du user
  const existingUserBook = await prisma.usersToBooks.findFirst({
    where: {
      userId: userId,
      book: { googleId: GoogleBookDTO.googleId },
    },
  });

  if (!userId) {
    throw new NotFoundError ("L'utilisateur n'existe pas");
  }

  if (!GoogleBookDTO.googleId || !GoogleBookDTO.title) {
    throw new BadRequestError("Le googleId et le titre sont obligatoires")
  }

  // Si le user a déjà ce livre → STOP
  if (existingUserBook) {
    return {
      success: false,
      message: "Ce livre est déjà dans votre bibliothèque",
      alreadyInLibrary: true,
    };
  }

  // 2. Vérifier si le livre existe en BDD mais n'est pas rattaché au user
  let book = await prisma.book.findUnique({
    where: { googleId: GoogleBookDTO.googleId },
    include: {
      authors: { include: { author: true } },
      publisher: true,
      themes: { include: { theme: true } },
    },
  });
  
  // 3. Si le livre n'existe pas, le créer avec ses relations
  if (!book) {
    // 3a. Gérer le Publisher
    const publisher = await prisma.publisher.upsert({
      where: { name: GoogleBookDTO.publisher },
      update: {},
      create: {
        name: GoogleBookDTO.publisher,
      },
    });
    if (!publisher) {
      throw new BadRequestError("Impossible de créer/retrouver l'éditeur.")
    }

    // 3b. Gérer les Authors
    const authorIds: number[] = [];

    for (const authorData of GoogleBookDTO.authors) {
      const author = await prisma.author.upsert({
        where: { name: authorData },
        update: {},
        create: { name: authorData },
      });

      authorIds.push(author.id);
    }
    if (!GoogleBookDTO.authors || GoogleBookDTO.authors.length===0) {
      throw new BadRequestError("L'auteur est obligatoire.")
    }

    // 3c. Gérer les Themes
    const themeIds: number[] = [];

    if (GoogleBookDTO.themes && GoogleBookDTO.themes.length > 0) {
      for (const themeData of GoogleBookDTO.themes) {
        const theme = await prisma.theme.upsert({
          where: { name: themeData },
          update: {},
          create: { name: themeData },
        });
        if (!theme) {
          throw new NotFoundError("Impossible de créer/retrouver le thème.")
        };
        themeIds.push(theme.id);
      }
    }
    
    if (!GoogleBookDTO.publishedDate || !GoogleBookDTO.language) {
      throw new BadRequestError("La date de publication et la langue sont obligatoires.");
    }
  
    // 3d. Créer le livre avec ses relations
    book = await prisma.book.create({
      data: {
        title: GoogleBookDTO.title,
        description: GoogleBookDTO.description || "",
        publishDate: GoogleBookDTO.publishedDate,
        numberOfPages: GoogleBookDTO.numberOfPages || 0,
        language: GoogleBookDTO.language,
        googleRating: GoogleBookDTO.googleRating,
        coverUrl: GoogleBookDTO.coverUrl || null,
        googleId: GoogleBookDTO.googleId,
        publisherId: publisher.id,
        authors: {
          create: authorIds.map(authorId => ({
            author: { connect: { id: authorId } },
          })),
        },
        themes: {
          create: themeIds.map(themeId => ({
            theme: { connect: { id: themeId } },
          })),
        },
      },
      include: {
        authors: { include: { author: true } },
        publisher: true,
        themes: { include: { theme: true } },
      },
    });
    if (!book) {
      throw new NotFoundError("Impossible de créer le livre.")
    };

  }

  // 4. Ajouter à la bibliothèque
  await prisma.usersToBooks.create({
    data: {
      userId: userId,
      bookId: book.id,
    },
  });


  return {
    success: true,
    message: "Livre ajouté à votre bibliothèque avec succès",
    book: book,
    alreadyInLibrary: false,
  };
}
