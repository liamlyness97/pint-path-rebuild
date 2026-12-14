import { z } from "zod";

export const signUpSchema = z
    .object({
        name: z.string().trim().min(1, 'Enter your name'),
        email: z.email('Enter a valid email address'),
        username: z.string().min(4, 'Enter a username of at least 4 characters'),
        password: z.string().min(8, 'Use at least 8 characters'),
        confirmPassword: z.string().min(1, 'Confirm your password')
    }).refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword']
    })

export const loginSchema = z
    .object({
        email: z.email('Enter a valid email address'),
        password: z.string().min(8, 'Password incorrect')
    })

export type SignUp = z.infer<typeof signUpSchema>;
export type Login = z.infer<typeof loginSchema>;