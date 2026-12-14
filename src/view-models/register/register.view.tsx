import { Text, TouchableOpacity, View } from "react-native"

import { useRegisterViewModel } from "./use-register.view-model"

export function RegisterView({
  onSubmit,
}: ReturnType<typeof useRegisterViewModel>) {
  return (
    <View className="flex-1 items-center justify-center">
      <Text>Registro</Text>

      <TouchableOpacity onPress={() => onSubmit()}>
        <Text>Registrar</Text>
      </TouchableOpacity>
    </View>
  )
}
