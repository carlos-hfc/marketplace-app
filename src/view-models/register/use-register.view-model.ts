import { useState } from "react"

export function useRegisterViewModel() {
  const [user, setUser] = useState(null)

  return { user, setUser }
}
