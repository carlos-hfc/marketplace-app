import { api } from "../api/marketplace"
import {
  RegisterHttpRequest,
  RegisterHttpResponse,
} from "../interfaces/http/register"

export async function register(data: RegisterHttpRequest) {
  const response = await api.post<RegisterHttpResponse>("/auth/register", data)

  return response.data
}
