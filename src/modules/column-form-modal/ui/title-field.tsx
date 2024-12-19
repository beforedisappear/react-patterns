import { FC, InputHTMLAttributes } from "react";
import { Input, Label } from "../../../shared/ui/form";

export const TitleField: FC<InputHTMLAttributes<HTMLInputElement>> = ({
  className,
  ...restProps
}) => (
  <div className={className}>
    <Label>Title</Label>
    <Input type="text" required autoFocus {...restProps} />
  </div>
);
