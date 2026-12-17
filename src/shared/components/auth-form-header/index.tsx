import { Image, Text, View } from "react-native"

interface AuthFormHeaderProps {
  title: string
  subtitle: string
}

export function AuthFormHeader({ subtitle, title }: AuthFormHeaderProps) {
  return (
    <View className="items-center">
      <Image
        source={require("@/assets/images/logo.png")}
        alt="Marketplace logo"
        resizeMode="contain"
        className="w-16 h-12 mb-8"
      />

      <Text className="text-2xl font-bold text-gray-500 mb-2">{title}</Text>
      <Text className="text-sm text-gray-300">{subtitle}</Text>
    </View>
  )
}
