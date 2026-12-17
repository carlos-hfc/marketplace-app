import { api } from "../api/marketplace"
import { AuthResponse } from "../interfaces/http/auth-response"
import { LoginHttpRequest } from "../interfaces/http/login"
import { RegisterHttpRequest } from "../interfaces/http/register"

export async function register(data: RegisterHttpRequest) {
  const response = await api.post<AuthResponse>("/auth/register", data)

  return response.data
}

export async function login(data: LoginHttpRequest) {
  const response = await api.post<AuthResponse>("/auth/login", data)

  return response.data
}
