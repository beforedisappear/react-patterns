import { InputHTMLAttributes } from "react";

type InputPropss = {
  variant?: "primary" | "secondary";
} & Omit<InputHTMLAttributes<HTMLInputElement>, "className">;

const inputClasses: Record<"primary" | "secondary", string> = {
  primary:
    "w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500",
  secondary:
    "w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500",
};

export function Input({ variant = "primary", ...rest }: InputPropss) {
  return <input {...rest} className={inputClasses[variant]} />;
}
