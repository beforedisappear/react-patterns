import React from "react";

type SlotProps = {
  children?: React.ReactNode;
} & Record<string, unknown> &
  React.HTMLAttributes<HTMLElement>;

export const Slot = ({ children, ...rest }: SlotProps) => {
  if (React.Children.count(children) !== 1) {
    return null;
  }

  const child = React.Children.only(children);

  if (!React.isValidElement(child)) {
    throw new Error("Слот должен быть валидным React-элементом");
  }

  return React.cloneElement(child, rest);
};
