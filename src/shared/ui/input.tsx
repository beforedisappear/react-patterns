import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "../lib/merge-classes.ts";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500",
        className,
      )}
      {...props}
    />
  ),
);
