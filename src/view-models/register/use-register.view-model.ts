import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { useRegisterMutation } from "@/shared/queries/auth/use-register.mutation"
import { useUserStore } from "@/shared/store/user-store"

import { RegisterSchema, registerSchema } from "./register.schema"

export function useRegisterViewModel() {
  const { mutateAsync } = useRegisterMutation()
  const { setSession } = useUserStore()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      confirmPassword: "123456",
      password: "123456",
      email: "test@example.com",
      name: "John Doe",
      phone: "11111111111",
    },
  })

  const onSubmit = handleSubmit(async data => {
    const { confirmPassword, ...registerData } = data

    const response = await mutateAsync(registerData)

    setSession(response)
  })

  return {
    control,
    errors,
    onSubmit,
  }
}
