// @ts-expect-error Expo handles this stylesheet import at runtime.
import "../styles/global.css"

import { Stack } from "expo-router"

export default function RootLayout() {
  return <Stack />
}
