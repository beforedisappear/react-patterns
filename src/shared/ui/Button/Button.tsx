import { HTMLAttributes } from "react";

interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  varinat: "primary" | "secondary";
}

export const Button = (props: ButtonProps) => {
  const { varinat, children } = props;
  return (
    <button
      className={
        varinat === "primary"
          ? "bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          : "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
      }
      {...props}
    >
      {children}
    </button>
  );
};
