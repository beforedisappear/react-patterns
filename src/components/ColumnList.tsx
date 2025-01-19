import { FC, ReactNode } from "react";

interface ColumnListProps {
  children: ReactNode;
}

const ColumnList: FC<ColumnListProps> = ({ children }) => {
  return <div className="flex gap-4 overflow-x-auto">{children}</div>;
};

export default ColumnList;
