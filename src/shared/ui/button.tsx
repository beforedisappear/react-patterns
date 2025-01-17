import { HTMLAttributes } from "react";

export const Button = ({ ...rest }: {} & HTMLAttributes<HTMLButtonElement>) => {
  return <button {...rest} />;
};
