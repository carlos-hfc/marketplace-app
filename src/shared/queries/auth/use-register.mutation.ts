import { useMutation } from "@tanstack/react-query"

import { register } from "@/shared/services/auth.service"

export function useRegisterMutation() {
  const mutation = useMutation({
    mutationFn: register,
    onSuccess(data, variables, onMutateResult, context) {
      console.log(data)
    },
    onError(error, variables, onMutateResult, context) {
      console.log(error)
    },
  })

  return mutation
}
