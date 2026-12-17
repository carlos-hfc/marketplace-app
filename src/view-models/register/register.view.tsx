import { Text, TouchableOpacity, View } from "react-native"

import { AuthFormHeader } from "@/shared/components/auth-form-header"
import { InputController } from "@/shared/components/input-controller"

import { useRegisterViewModel } from "./use-register.view-model"

export function RegisterView({
  onSubmit,
  control,
}: ReturnType<typeof useRegisterViewModel>) {
  return (
    <View className="flex-1 items-center justify-center">
      <AuthFormHeader
        title="Crie sua conta"
        subtitle="Informe os seus dados pessoais e de acesso"
      />

      <InputController
        control={control}
        name="name"
        label="Nome"
        leftIcon="person-outline"
      />

      <TouchableOpacity onPress={() => onSubmit()}>
        <Text>Registrar</Text>
      </TouchableOpacity>
    </View>
  )
}
