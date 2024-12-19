import { FC, FormHTMLAttributes } from "react";
import { cn } from "../../../shared/lib/css.ts";

export const FormLayout: FC<FormHTMLAttributes<HTMLFormElement>> = ({
  children,
  className,
  ...restProps
}) => (
  <form className={cn("space-y-4", className)} {...restProps}>
    {children}
  </form>
);
