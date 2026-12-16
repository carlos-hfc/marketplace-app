import { Ionicons } from "@expo/vector-icons"
import {
  Pressable,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native"

import { InputVariants, inputVariants } from "./input.variants"
import { useInputViewModel } from "./use-input.view-model"

export interface InputProps extends TextInputProps, InputVariants {
  label?: string
  leftIcon?: keyof typeof Ionicons.glyphMap
  rightIcon?: keyof typeof Ionicons.glyphMap
  containerClassName?: string
  mask?(value: string): string | void
  error?: string
}

export function Input({
  label,
  leftIcon,
  rightIcon,
  containerClassName,
  className,
  mask,
  error,
  isDisabled,
  secureTextEntry,
  ...props
}: InputProps) {
  const {
    isFocused,
    getIconColor,
    handleBlur,
    handleFocus,
    handleTextChange,
    handleTogglePassword,
    showPassword,
  } = useInputViewModel({
    ...props,
    mask,
    isError: Boolean(error),
  })

  const styles = inputVariants({
    isFocused,
    isError: Boolean(error),
    isDisabled,
  })

  return (
    <View className={styles.container({ className: containerClassName })}>
      <Text className={styles.label()}>{label}</Text>

      <Pressable className={styles.wrapper()}>
        {leftIcon && (
          <Ionicons
            color={getIconColor()}
            size={24}
            name={leftIcon}
          />
        )}

        <TextInput
          className={styles.input({ className })}
          onBlur={handleBlur}
          onFocus={handleFocus}
          onChangeText={handleTextChange}
          secureTextEntry={showPassword}
          readOnly={isDisabled}
          {...props}
        />

        {secureTextEntry && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleTogglePassword}
          >
            <Ionicons
              color={getIconColor()}
              size={24}
              name={showPassword ? "eye-outline" : "eye-off-outline"}
            />
          </TouchableOpacity>
        )}
      </Pressable>

      {error && (
        <Text className={styles.error()}>
          <Ionicons
            size={16}
            name="alert-circle-outline"
          />{" "}
          {error}
        </Text>
      )}
    </View>
  )
}
