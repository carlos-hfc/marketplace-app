import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form"

import { Input, InputProps } from "../input"

interface InputControllerProps<T extends FieldValues> extends Omit<
  InputProps,
  "value" | "onChangeText" | "error"
> {
  control: Control<T>
  name: Path<T>
  errors?: FieldErrors<T>
}

export function InputController<T extends FieldValues>({
  control,
  name,
  errors,
  ...props
}: InputControllerProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => (
        <Input
          {...props}
          value={field.value}
          onChangeText={field.onChange}
          onBlur={field.onBlur}
          error={fieldState.error?.message}
          isDisabled={formState.isSubmitting || props.isDisabled}
        />
      )}
    />
  )
}
