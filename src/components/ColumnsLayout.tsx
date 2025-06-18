import { PropsWithChildren } from "react";

export const ColumnsLayout = ({ children }: PropsWithChildren) => {
  return <div className="flex gap-4 overflow-x-auto">{children}</div>;
};
