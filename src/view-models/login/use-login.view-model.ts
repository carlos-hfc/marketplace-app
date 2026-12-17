import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { useLoginMutation } from "@/shared/queries/auth/use-login.mutation"

import { LoginSchema, loginSchema } from "./login.schema"

export function useLoginViewModel() {
  const { mutateAsync } = useLoginMutation()

  const { control, handleSubmit } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = handleSubmit(async data => {
    await mutateAsync(data)
  })

  return {
    control,
    onSubmit,
  }
}
