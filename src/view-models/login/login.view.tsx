import { router } from "expo-router"
import { Text, TouchableOpacity, View } from "react-native"

import { AuthFormHeader } from "@/shared/components/auth-form-header"
import { InputController } from "@/shared/components/input-controller"
import { KeyboardContainer } from "@/shared/components/keyboard-container"

import { useLoginViewModel } from "./use-login.view-model"

export function LoginView({
  control,
  onSubmit,
}: ReturnType<typeof useLoginViewModel>) {
  return (
    <KeyboardContainer>
      <View className="flex-1 items-center justify-center px-10">
        <AuthFormHeader
          title="Acesse sua conta"
          subtitle="Informe o seu e-mail e senha para entrar"
        />

        <View className="w-full gap-5">
          <InputController
            control={control}
            name="email"
            label="E-mail"
            leftIcon="mail-outline"
            placeholder="mail@example.com"
          />

          <InputController
            control={control}
            name="password"
            label="Senha"
            leftIcon="lock-closed-outline"
            placeholder="Sua senha"
            secureTextEntry
          />
        </View>

        <TouchableOpacity onPress={() => onSubmit()}>
          <Text>Registrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("register")}>
          <Text>Registro</Text>
        </TouchableOpacity>
      </View>
    </KeyboardContainer>
  )
}
