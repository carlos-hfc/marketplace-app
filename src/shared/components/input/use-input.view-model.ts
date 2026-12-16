import { useRef, useState } from "react"
import {
  BlurEvent,
  FocusEvent,
  TextInputInstance,
  TextInputProps,
} from "react-native"

import { colors } from "@/styles/colors"

interface InputViewModel extends TextInputProps {
  isError?: boolean
  isDisabled?: boolean
  mask?(text: string): string | void
}

export function useInputViewModel({
  isError,
  mask,
  onBlur,
  onChangeText,
  onFocus,
  secureTextEntry,
  value,
}: InputViewModel) {
  const [showPassword, setShowPassword] = useState(secureTextEntry)
  const [isFocused, setIsFocused] = useState(false)

  const inputRef = useRef<TextInputInstance>(null)

  const handleTogglePassword = () => setShowPassword(prev => !prev)
  const handleWrapperPress = () => inputRef.current?.focus()

  function handleFocus(event: FocusEvent) {
    setIsFocused(true)
    onFocus?.(event)
  }

  function handleBlur(event: BlurEvent) {
    setIsFocused(false)
    onBlur?.(event)
  }

  function getIconColor() {
    if (isError) return colors.danger
    if (isFocused) return colors["purple-base"]
    if (value) return colors["purple-base"]
    return colors.gray[200]
  }

  function handleTextChange(text: string) {
    if (mask) {
      onChangeText?.(mask(text) || "")
    } else {
      onChangeText?.(text)
    }
  }

  return {
    getIconColor,
    handleBlur,
    handleFocus,
    handleTogglePassword,
    handleWrapperPress,
    showPassword,
    handleTextChange,
    isFocused,
  }
}
