import { Input } from "@/shared/ui/form";
import { FC, InputHTMLAttributes } from "react";

export const NameField: FC<InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <Input type="text" placeholder="Name" {...props} />
);

export const EmailField: FC<InputHTMLAttributes<HTMLInputElement>> = (
  props,
) => <Input type="email" placeholder="Email" {...props} />;

export const RoleField: FC<InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <Input type="text" placeholder="Role" {...props} />
);
