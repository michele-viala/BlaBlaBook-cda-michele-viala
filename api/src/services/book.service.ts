import { prisma } from "../models/index.ts"
import type { OpenLibraryBookData, AddBookResult } from '../types/book.types.ts';

/**
 * Ajoute un livre à la bibliothèque d'un utilisateur
 * Crée le livre s'il n'existe pas, ainsi que ses relations
 */
export async function addBookToUserLibrary(userId: number,bookData: OpenLibraryBookData): Promise<AddBookResult> {

    // 1. Vérifier si le livre existe déjà dans la bibliothèque du user
    const existingUserBook = await prisma.usersToBooks.findFirst({
    where: {
      userId: userId,
      book: {
        OR: [
          { isbn: bookData.isbn },
          { openLibraryId: bookData.openLibraryId }
        ]
      }
    },
    include: {
      book: {
        include: {
          authors: { include: { author: true } },
          publisher: true,
          themes: { include: { theme: true } }
        }
      }
    }
  });

  // Si le user a déjà ce livre → STOP
  if (existingUserBook) {
    return {
      success: false,
      message: 'Ce livre est déjà dans votre bibliothèque',
      book: existingUserBook.book,
      alreadyInLibrary: true
    };
  }
    
    // 2. Vérifier si le livre existe en BDD mais n'est pas rattaché au user
    let book = await prisma.book.findUnique({
      where: {openLibraryId: bookData.openLibraryId},
      include: {
        authors: { include: { author: true } },
        publisher: true,
        themes: { include: { theme: true } }
      }
    });

    // 3. Si le livre n'existe pas, le créer avec ses relations
    if (!book) {
      // 3a. Gérer le Publisher
      const publisher = await prisma.publisher.upsert({
        where: { name: bookData.publisher.name },
        update: {},
        create: {
          name: bookData.publisher.name,
        }
      });

      // 3b. Gérer les Authors
      const authorIds: number[] = [];
      for (const authorData of bookData.authors) {
        const author = await prisma.author.upsert({
          where: { openLibraryId: authorData.openLibraryId },
          update: {},
          create: {
            firstname: authorData.firstname,
            lastname: authorData.lastname,
            openLibraryId: authorData.openLibraryId
          }
        });
        authorIds.push(author.id);
      }

      // 3c. Gérer les Themes 
      const themeIds: number[] = [];
      if (bookData.themes && bookData.themes.length > 0) {
        for (const themeData of bookData.themes) {
          const theme = await prisma.theme.upsert({
            where: { name: themeData.name },
            update: {},
            create: { name: themeData.name }
          });
          themeIds.push(theme.id);
        }
      }

      // 3d. Créer le livre avec ses relations
      book = await prisma.book.create({
        data: {
          title: bookData.title,
          description: bookData.description,
          isbn: bookData.isbn,
          publishDate: new Date(bookData.publishDate),
          numberOfPages: bookData.numberOfPages,
          coverId: bookData.coverId,
          openLibraryId: bookData.openLibraryId,
          publisherId: publisher.id,
          authors: {
            create: authorIds.map(authorId => ({
              author: { connect: { id: authorId } }
            }))
          },
          themes: {
            create: themeIds.map(themeId => ({
              theme: { connect: { id: themeId } }
            }))
          }
        },
        include: {
          authors: { include: { author: true } },
          publisher: true,
          themes: { include: { theme: true } }
        }
      });
    }

    // 4. Ajouter à la bibliothèque
    await prisma.usersToBooks.create({
      data: {
        userId: userId,
        bookId: book.id
      }
    });

    return {
      success: true,
      message: 'Livre ajouté à votre bibliothèque avec succès',
      book: book,
      alreadyInLibrary: false
    };
}

/**
 * Récupère tous les livres de la bibliothèque d'un utilisateur
 */
export async function getUserLibrary(userId: number) {
    const userBooks = await prisma.usersToBooks.findMany({
      where: { userId },
      include: {
        book: {
          include: {
            authors: { include: { author: true } },
            publisher: true,
            themes: { include: { theme: true } }
          }
        }
      },
      orderBy: { assignedAt: 'desc' }
    });

    type UserBook = typeof userBooks[0];

    return userBooks.map((userBook: UserBook) => ({
      ...userBook.book,
      addedAt: userBook.assignedAt
    }));
}