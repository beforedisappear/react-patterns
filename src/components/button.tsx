import { ButtonHTMLAttributes, ReactNode } from "react";

const buttonVariants: Record<ButtonVariants, string> = {
  ["text"]: "w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2",
  ["gray-outlined"]:
    "px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200",
  ["blue-outlined"]:
    "px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600",
};

type ButtonVariants = "text" | "gray-outlined" | "blue-outlined";

export function Button({
  onClick,
  children,
  variant = "text",
  type = "button",
  form,
}: {
  onClick?: () => void;
  variant: ButtonVariants;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  form?: ButtonHTMLAttributes<HTMLButtonElement>["form"];
  children: ReactNode;
}) {
  return (
    <button
      form={form}
      onClick={onClick}
      className={buttonVariants[variant]}
      type={type}
    >
      {children}
    </button>
  );
}
