import { useMutation } from "@tanstack/react-query"

import { login } from "@/shared/services/auth.service"

export function useLoginMutation() {
  const mutation = useMutation({
    mutationFn: login,
    onSuccess(data, variables, onMutateResult, context) {
      console.log(data)
    },
    onError(error, variables, onMutateResult, context) {
      console.log(error)
    },
  })

  return mutation
}
