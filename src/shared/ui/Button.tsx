import cx from "clsx";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "tertiary" | "quaternary";
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({
  children,
  onClick,
  variant = "primary",
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cx("px-4 py-2 rounded border", className, {
        "bg-blue-500 text-white border-blue-600 hover:bg-blue-600":
          variant === "primary",
        "bg-white text-gray-700 border-gray-300 hover:bg-gray-100":
          variant === "secondary",
        "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300":
          variant === "tertiary",
        "text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200":
          variant === "quaternary",
      })}
      {...props}
    >
      {children}
    </button>
  );
};
