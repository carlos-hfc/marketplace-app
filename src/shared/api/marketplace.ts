import axios, { AxiosInstance } from "axios"
import { Platform } from "react-native"

import { env } from "@/env"

function getBaseURL() {
  const isAndroid = Platform.OS === "android"
  const isPhysicalDevice = true

  if (isAndroid && isPhysicalDevice) {
    return env.EXPO_PUBLIC_PHYSICAL_API_URL
  }

  return Platform.select({
    android: env.EXPO_PUBLIC_ANDROID_API_URL,
    ios: env.EXPO_PUBLIC_IOS_API_URL,
  })
}

const baseURL = getBaseURL()

export class MarketplaceApiClient {
  #instance: AxiosInstance
  #isRefreshing = false

  constructor() {
    this.#instance = axios.create({
      baseURL,
    })
  }

  public getInstance() {
    return this.#instance
  }
}

export const api = new MarketplaceApiClient().getInstance()
