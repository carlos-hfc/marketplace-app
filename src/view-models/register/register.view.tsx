import { Text, View } from "react-native"

import { useRegisterViewModel } from "./use-register.view-model"

export function RegisterView({}: ReturnType<typeof useRegisterViewModel>) {
  return (
    <View>
      <Text>Registro</Text>
    </View>
  )
}
