import { FC, TextareaHTMLAttributes } from "react";
import { Label, Textarea } from "../../../shared/ui/form";

export const DescriptionField: FC<
  TextareaHTMLAttributes<HTMLTextAreaElement>
> = ({ className, ...restProps }) => (
  <div className={className}>
    <Label>Description</Label>
    <Textarea rows={3} required {...restProps} />
  </div>
);
