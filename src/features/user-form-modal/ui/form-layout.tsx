import { FC, FormHTMLAttributes, ReactNode } from "react";

type FormLayoutProps = FormHTMLAttributes<HTMLFormElement> & {
  fields: ReactNode;
  actions: ReactNode;
};

export const FormLayout: FC<FormLayoutProps> = ({
  fields,
  actions,
  ...restProps
}) => (
  <form autoComplete="off" {...restProps}>
    <div className={"mb-4 flex flex-col gap-2"}>{fields}</div>
    {actions}
  </form>
);
