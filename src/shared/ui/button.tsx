import { ButtonHTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/css.ts";

const buttonVariants = cva("rounded", {
  variants: {
    variant: {
      primary: "bg-blue-500 text-white hover:bg-blue-600",
      secondary:
        "border bg-white text-gray-700 border-gray-300 hover:bg-gray-100",
      destructive: "bg-red-500 text-white hover:bg-red-600",
      outline:
        "border bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300",
      "flat-neutral": "text-gray-600 hover:text-gray-800",
      "flat-destructive": "text-red-600 hover:text-red-800",
    },
    size: {
      sm: "px-2 py-1 text-sm",
      md: "px-4 py-2",
      lg: "",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </button>
  ),
);
