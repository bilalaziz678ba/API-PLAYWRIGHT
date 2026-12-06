import { z } from 'zod';

export const ArticleSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: z.object({
    checkin: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    checkout: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  }),
  additionalneeds: z.string().optional(),
});

export const CreateArticleResponseSchema = z.object({
  articleid: z.number(),
  article: ArticleSchema,
});

export const ArticleIdListSchema = z.array(z.object({ articleid: z.number() }));

export const TokenSchema = z.object({ token: z.string().min(1) });

export type Article = z.infer<typeof ArticleSchema>;
