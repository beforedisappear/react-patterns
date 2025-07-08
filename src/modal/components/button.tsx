import type { ButtonHTMLAttributes, FC, PropsWithChildren } from "react";

export const ButtonGray: FC<ButtonProps & PropsWithChildren> = ({
  children,

  type,
  ...rest
}) => (
  <button
    {...rest}
    type={type ?? "button"}
    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
  >
    {children}
  </button>
);

const largeBlue = "bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600";
const mediumBlue =
  "px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600";

export const ButtonBlue: FC<
  ButtonProps & PropsWithChildren & { size: "medium" | "large" }
> = ({ children, size, type, ...rest }) => (
  <button
    {...rest}
    type={type ?? "button"}
    className={size === "medium" ? mediumBlue : largeBlue}
  >
    {children}
  </button>
);

export const ButtonBlueSecondary: FC<ButtonProps> = ({ children, ...rest }) => (
  <button {...rest} className="bg-blue-500 text-white px-4 py-2 rounded">
    {children}
  </button>
);

export const ButtonGraySecondary: FC<ButtonProps> = ({ children, ...rest }) => (
  <button className="bg-gray-500 text-white px-4 py-2 rounded" {...rest}>
    {children}
  </button>
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const ButtonX: FC<ButtonProps> = (props) => (
  <button {...props} className="text-gray-500 hover:text-gray-700">
    ✕
  </button>
);
