import React from "react";
import { ButtonColor, ButtonSize, ButtonView } from "./types";
import { BUTTON_COLORS, BUTTON_SIZE, BUTTON_VIEWS } from "./constants";
import clsx from "clsx";

type ButtonProps = {
  color?: ButtonColor;
  view?: ButtonView;
  size?: ButtonSize;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = React.forwardRef<
  HTMLButtonElement,
  React.PropsWithChildren<ButtonProps>
>(
  (
    {
      color = ButtonColor.Gray,
      view = ButtonView.Default,
      type = "button",
      size = ButtonSize.Medium,
      children,
      className,
      ...buttonProps
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={clsx(BUTTON_COLORS[view][color], BUTTON_VIEWS[view], BUTTON_SIZE[size], className)}
        {...buttonProps}
      >
        {children}
      </button>
    );
  },
);
