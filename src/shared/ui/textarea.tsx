import { forwardRef, TextareaHTMLAttributes } from "react";
import { cn } from "../lib/merge-classes.ts";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500",
      className,
    )}
    {...props}
  />
));
