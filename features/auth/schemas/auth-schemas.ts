import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().min(1, 'Email requis').email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis')
});

export const registerSchema = z.object({
  name: z.string().min(1, 'Nom requis'),
  email: z.string().min(1, 'Email requis').email('Email invalide'),
  password: z.string().min(6, '6 caracteres minimum')
});

export const profileSchema = z.object({
  name: z.string().min(1, 'Nom requis'),
  email: z.string().min(1, 'Email requis').email('Email invalide'),
  password: z.string().optional()
}).refine((value) => !value.password || value.password.length >= 6, {
  message: '6 caracteres minimum',
  path: ['password']
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ProfileFormValues = z.infer<typeof profileSchema>;
