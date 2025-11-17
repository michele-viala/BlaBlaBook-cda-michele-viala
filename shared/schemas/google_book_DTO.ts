import zod from "zod";

export const GoogleBookDTOSchema = zod.object({
  googleId: zod.string(),
  title: zod.string(),
  authors: zod.array(zod.string()).nullable(),
  publisher: zod.string().nullable(),
  description: zod.string().nullable(),
  publishedDate: zod.string().nullable(),
  numberOfPages: zod.number().nullable(),
  language: zod.string().nullable(),
  coverUrl: zod.string().nullable(),
  selfLink: zod.string(),
  googleRating: zod.number().nullable(),
  themes: zod.array(zod.string()).nullable(),
});

export const bookDeleteDTOSchema = zod.object({
  googleId: zod.string(),
});
