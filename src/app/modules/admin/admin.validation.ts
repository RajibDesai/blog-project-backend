import { z } from 'zod';

const objectIdSchema = z
  .string({ error: 'Invalid ID' })
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format');

const userIdParamValidationSchema = z.object({
  params: z.object({
    userId: objectIdSchema,
  }),
});

const blogIdParamValidationSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});

export const AdminValidation = {
  userIdParamValidationSchema,
  blogIdParamValidationSchema,
};
