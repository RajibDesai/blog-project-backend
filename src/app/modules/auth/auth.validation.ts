// src/app/modules/auth/auth.validation.ts
import { z } from 'zod';

const emailSchema = z
  .string({ error: 'Email is required' })
  .trim()
  .pipe(z.email({ error: 'Invalid email address' }));

const registerPasswordSchema = z
  .string({ error: 'Password is required' })
  .min(6, 'Password must be at least 6 characters long');

const loginPasswordSchema = z
  .string({ error: 'Password is required' })
  .min(1, 'Password is required');

const registerValidationSchema = z.object({
  body: z.object({
    name: z
      .string({ error: 'Name is required' })
      .trim()
      .min(1, 'Name is required'),
    email: emailSchema,
    password: registerPasswordSchema,
  }),
});

const loginValidationSchema = z.object({
  body: z.object({
    email: emailSchema,
    password: loginPasswordSchema,
  }),
});

export const AuthValidation = {
  registerValidationSchema,
  loginValidationSchema,
};