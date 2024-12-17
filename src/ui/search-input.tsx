import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "../lib/css.ts";

type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  size?: "sm" | "md";
};

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, size = "sm", ...restProps }, ref) => (
    <input
      ref={ref}
      type="text"
      className={cn(
        "w-full px-3 border focus:outline-none focus:ring-blue-500",
        size === "md"
          ? "py-2  rounded-lg  focus:ring-2 "
          : "py-1 text-sm  rounded focus:outline-none focus:ring-1 ",
        className,
      )}
      {...restProps}
    />
  ),
);
