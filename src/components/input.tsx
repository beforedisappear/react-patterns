import { InputHTMLAttributes } from "react";
import { InputVariant } from "../hooks/types";

type InputPropss = {
  variant?: InputVariant;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "className">;

const inputClasses: Record<InputVariant, string> = {
  [InputVariant.PRIMARY]:
    "w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500",
  [InputVariant.SECONDARY]:
    "w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500",
};

export function Input({
  variant = InputVariant.PRIMARY,
  ...rest
}: InputPropss) {
  return <input {...rest} className={inputClasses[variant]} />;
}
