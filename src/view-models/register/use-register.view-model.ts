import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { RegisterSchema, registerSchema } from "./register.schema"

export function useRegisterViewModel() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = handleSubmit(() => {})

  return {
    control,
    errors,
    onSubmit,
  }
}
