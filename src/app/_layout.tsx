// @ts-expect-error Expo handles this stylesheet import at runtime.
import "../styles/global.css"

import { QueryClientProvider } from "@tanstack/react-query"
import { Stack } from "expo-router"

import { queryClient } from "@/lib/react-query"

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="(private)" />
      </Stack>
    </QueryClientProvider>
  )
}
