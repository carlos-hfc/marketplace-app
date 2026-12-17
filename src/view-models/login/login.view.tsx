import { router } from "expo-router"
import { Text, TouchableOpacity, View } from "react-native"

import { AuthFormHeader } from "@/shared/components/auth-form-header"

export function LoginView() {
  return (
    <View>
      <AuthFormHeader
        title="Acesse sua conta"
        subtitle="Informe o seu e-mail e senha para entrar"
      />

      <TouchableOpacity onPress={() => router.push("register")}>
        <Text>Registro</Text>
      </TouchableOpacity>
    </View>
  )
}
