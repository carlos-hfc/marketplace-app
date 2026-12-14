import z from "zod"

const envSchema = z.object({
  EXPO_PUBLIC_PHYSICAL_API_URL: z.url(),
  EXPO_PUBLIC_ANDROID_API_URL: z.url(),
  EXPO_PUBLIC_IOS_API_URL: z.url(),
})

export const env = envSchema.parse(process.env)
