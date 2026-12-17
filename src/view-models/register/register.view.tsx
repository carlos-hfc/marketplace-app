import { ScrollView, Text, TouchableOpacity, View } from "react-native"

import { AuthFormHeader } from "@/shared/components/auth-form-header"
import { InputController } from "@/shared/components/input-controller"
import { KeyboardContainer } from "@/shared/components/keyboard-container"

import { useRegisterViewModel } from "./use-register.view-model"

export function RegisterView({
  onSubmit,
  control,
}: ReturnType<typeof useRegisterViewModel>) {
  return (
    <KeyboardContainer>
      <ScrollView className="flex-1 items-center justify-center px-10">
        <AuthFormHeader
          title="Crie sua conta"
          subtitle="Informe os seus dados pessoais e de acesso"
        />

        <View className="w-full">
          <InputController
            control={control}
            name="name"
            label="Nome"
            leftIcon="person-outline"
            placeholder="Seu nome completo"
          />

          <InputController
            control={control}
            name="phone"
            label="Telefone"
            leftIcon="call-outline"
          />
        </View>

        <View className="w-full">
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

          <InputController
            control={control}
            name="confirmPassword"
            label="Confirmar Senha"
            leftIcon="lock-closed-outline"
            placeholder="Confirme sua senha"
            secureTextEntry
          />
        </View>

        <TouchableOpacity onPress={() => onSubmit()}>
          <Text>Registrar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardContainer>
  )
}
