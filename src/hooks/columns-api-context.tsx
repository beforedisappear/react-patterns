import { Column } from "@/interfaces/todolist";
import { createContext, ReactNode, useContext } from "react";

export type ColumnsApiContextData = {
  fetchColumns: () => Promise<Column[]>;
  addColumn: (column: Column) => Promise<void>;
  deleteColumn: (columnId: string) => Promise<void>;
  updateColumn: (column: Column) => Promise<Column>;
};

const ColumnsApiContext = createContext<ColumnsApiContextData | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useColumnApiContext = () => {
  const api = useContext(ColumnsApiContext);

  if (!api) {
    throw new Error("can`t use without columnsApiContext");
  }

  return api;
};

export const ColumnsApiProvider = ({
  children,
  value,
}: {
  children: ReactNode;
  value: ColumnsApiContextData;
}) => {
  return (
    <ColumnsApiContext.Provider value={value}>
      {children}
    </ColumnsApiContext.Provider>
  );
};
