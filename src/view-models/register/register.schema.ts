import z from "zod"

export const registerSchema = z
  .object({
    name: z
      .string("O nome é obrigatório")
      .min(4, "O nome deve ter pelo menos 4 caracteres"),
    email: z.email("E-mail inválido"),
    password: z
      .string("A senha é obrigatória")
      .min(6, "A senha deve ter pelo menos 6 caracteres"),
    confirmPassword: z.string("A confirmação de senha é obrigatória"),
    phone: z
      .string("O telefone é obrigatório")
      .regex(/^\d{11}$/, "O telefone deve ter 11 dígitos (DDD + número)"),
  })
  .refine(data => data.password === data.confirmPassword, {
    error: "As senhas não coincidem",
    path: ["confirmPassword"],
  })

export type RegisterSchema = z.infer<typeof registerSchema>
