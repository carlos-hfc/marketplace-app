import axios, { AxiosInstance } from "axios"

export class MarketplaceApiClient {
  #instance: AxiosInstance
  #isRefreshing = false

  constructor() {
    this.#instance = axios.create({
      baseURL: "",
    })
  }

  public getInstance() {
    return this.#instance
  }
}

export const api = new MarketplaceApiClient().getInstance()
