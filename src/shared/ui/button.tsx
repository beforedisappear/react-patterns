import { ButtonHTMLAttributes } from "react";
import { cva, VariantProps } from "class-variance-authority";
import { cn } from "../lib/css.ts";

const buttonVariants = cva("text-sm", {
  variants: {
    variant: {
      default: "text-gray-600 hover:text-gray-800",
      danger: "text-red-600 hover:text-red-800",
    },
  },
});
interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}
export const Button = ({
  variant = "default",
  className,
  ...rest
}: ButtonProps) => {
  return (
    <button className={cn(buttonVariants({ variant }), className)} {...rest} />
  );
};
