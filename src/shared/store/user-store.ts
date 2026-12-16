import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import { UserInterface } from "../interfaces/user"

interface SetSessionParams {
  user: UserInterface
  token: string
  refreshToken: string
}

interface UpdateTokensParams {
  token: string
  refreshToken: string
}

export interface UserStore {
  user: UserInterface | null
  token: string | null
  refreshToken: string | null
  setSession(data: SetSessionParams): void
  logout(): void
  updateTokens(data: UpdateTokensParams): void
}

export const useUserStore = create<UserStore>()(
  persist(
    set => ({
      user: null,
      token: null,
      refreshToken: null,
      logout() {
        set({ user: null, token: null, refreshToken: null })
      },
      setSession(data) {
        set({ ...data })
      },
      updateTokens(data) {
        set({ ...data })
      },
    }),
    {
      name: "marketplace-auth",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
