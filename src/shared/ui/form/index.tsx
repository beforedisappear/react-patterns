import {
  forwardRef,
  InputHTMLAttributes,
  LabelHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "../../lib/css.ts";

export const Label = forwardRef<
  HTMLLabelElement,
  LabelHTMLAttributes<HTMLLabelElement>
>(({ className, children, ...restProps }, ref) => (
  <label
    ref={ref}
    className={cn("mb-1 block text-sm font-medium text-gray-700", className)}
    {...restProps}
  >
    {children}
  </label>
));

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, ...restProps }, ref) => (
  <input
    ref={ref}
    className={cn(
      "block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500",
      className,
    )}
    {...restProps}
  />
));

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...restProps }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500",
      className,
    )}
    {...restProps}
  />
));

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...restProps }, ref) => (
  <select
    ref={ref}
    className={cn(
      "block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500",
      className,
    )}
    {...restProps}
  >
    {children}
  </select>
));
