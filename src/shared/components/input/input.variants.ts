import { tv, VariantProps } from "tailwind-variants"

export const inputVariants = tv({
  slots: {
    container: "w-full",
    wrapper: "flex-row items-center border-b border-gray-200 py-3 gap-2",
    input: "bg-transparent text-gray-500 text-base flex-1",
    label: "text-xs text-gray-300 uppercase font-semibold",
    error: "text-sm text-danger mt-1.5",
  },
  variants: {
    isFocused: {
      true: {
        wrapper: "border-purple-base",
        label: "text-purple-base",
      },
    },
    isError: {
      true: {
        wrapper: "border-danger",
        label: "text-danger",
      },
    },
    isDisabled: {
      true: {
        wrapper: "opacity-50",
        input: "text-gray-300",
      },
    },
  },
  defaultVariants: {
    isDisabled: false,
    isError: false,
    isFocused: false,
  },
})

export type InputVariants = VariantProps<typeof inputVariants>
