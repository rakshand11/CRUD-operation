import z from "zod"

export const signupBody = z.object({
    firstName: z.string().trim(),
    lastName: z.string().trim(),
    email: z.email().trim(),
    password: z.string().min(6).trim()
})

export const signinBody = z.object({
    email: z.email().trim(),
    password: z.string().min(6).trim()
})

export const updateBody = z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional()
})