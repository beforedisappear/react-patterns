import { InputHTMLAttributes } from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value" | "required" | "autoFocus" | "className" | "type"
>;

export const TextField = ({ value, onChange, ...rest }: Props) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      required
      autoFocus
      {...rest}
    />
  );
};
