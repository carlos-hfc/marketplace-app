import z from "zod"

export const loginSchema = z.object({
  email: z.email("E-mail inválido"),
  password: z
    .string("A senha é obrigatória")
    .min(6, "A senha deve ter pelo menos 6 caracteres"),
})

export type LoginSchema = z.infer<typeof loginSchema>
