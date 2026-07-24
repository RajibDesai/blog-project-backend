// src/app/modules/blog/blog.validation.ts
import { z } from 'zod';

const objectIdSchema = z
  .string({ error: 'Invalid ID' })
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format');

const createBlogValidationSchema = z.object({
  body: z.object({
    title: z
      .string({ error: 'Blog title is required' })
      .trim()
      .min(1, 'Blog title is required'),

    content: z
      .string({ error: 'Blog content is required' })
      .trim()
      .min(1, 'Blog content is required'),
  }),
});

const updateBlogValidationSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
  body: z
    .object({
      title: z
        .string({ error: 'Blog title must be a string' })
        .trim()
        .min(1, 'Blog title cannot be empty')
        .optional(),

      content: z
        .string({ error: 'Blog content must be a string' })
        .trim()
        .min(1, 'Blog content cannot be empty')
        .optional(),
    })
    .refine((body) => body.title !== undefined || body.content !== undefined, {
      message: 'At least one field (title or content) is required to update',
    }),
});

const blogIdParamValidationSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});

const getBlogsValidationSchema = z.object({
  query: z.object({
    search: z.string().trim().optional(),
    sortBy: z.enum(['createdAt', 'title']).optional(),
    sortOrder: z.enum(['asc', 'desc']).optional(),
    filter: objectIdSchema.optional(),
  }),
});

export const BlogValidation = {
  createBlogValidationSchema,
  updateBlogValidationSchema,
  blogIdParamValidationSchema,
  getBlogsValidationSchema,
};