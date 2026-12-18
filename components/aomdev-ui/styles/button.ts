import { cva } from "cva";

export const buttonStyles = cva(
  `inline-flex h-max items-center justify-center whitespace-nowrap rounded-lg font-semibold disabled:grayscale
    appearance-none outline-none disabled:opacity-50 focus-within:ring focus-within:ring-offset-2 ring-0
    disabled:cursor-not-allowed ring-offset-neutral-50 dark:ring-offset-neutral-900
    [&_svg]:pointer-events-none [&_svg]:shrink-0`,
  {
    variants: {
      variant: {
        primary: `bg-primary-600 text-primary-50 dark:bg-primary-500
          dark:ring-primary-400 ring-primary-500`,
        neutral: `bg-white ring-1 ring-neutral-200 dark:bg-white/10
          dark:ring-white/10 dark:text-neutral-100`,
        cta: "bg-gradient-to-r from-primary-500 to-tertiary-400 text-primary-50",
        error: "bg-error-600 text-neutral-50 ring-error-500",
        outline: `bg-transparent ring-1 ring-primary-500 text-primary-500
        dark:bg-transparent dark:text-primary-300 dark:ring-primary-300`,
      },
      size: {
        sm: "gap-1 px-3 py-2 text-sm [&_svg:not([class*='size-'])]:size-5",
        md: "gap-1 px-3.5 py-2.5 text-sm [&_svg:not([class*='size-'])]:size-5",
        lg: "gap-1.5 px-4 py-2.5 text-base [&_svg:not([class*='size-'])]:size-5",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);