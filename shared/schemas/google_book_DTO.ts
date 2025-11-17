import zod from "zod";

export const GoogleBookDTOSchema = zod.object({
  googleId: zod.string(),
  title: zod.string(),
  authors: zod.array(zod.string()),
  publisher: zod.string(),
  description: zod.string(),
  publishedDate: zod.string(),
  numberOfPages: zod.number(),
  language: zod.string(),
  coverUrl: zod.string(),
  selfLink: zod.string(),
  googleRating: zod.number().nullable(),
  themes: zod.array(zod.string()),
});

export const bookDeleteDTOSchema = zod.object({
  googleId: zod.string(),
});
