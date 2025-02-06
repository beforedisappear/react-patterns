import { createContext, useContext } from "react";
import { Column } from "../../../features/board/types";

export type ColumnsApi = {
  fetchColumns: () => Promise<Column[]>;
  createColumn: (column: Column) => Promise<void>;
  updateColumn: (column: Column) => Promise<void>;
  deleteColumn: (id: string) => Promise<void>;
};

const columnsApiContext = createContext<ColumnsApi | null>(null);

export const useColumnsApi = () => {
  const api = useContext(columnsApiContext);
  if (!api) {
    throw new Error("useColumnsApi must be used within a ColumnsApiProvider");
  }
  return api;
};

export const ColumnsApiProvider = ({
  children,
  value,
}: {
  children: React.ReactNode;
  value: ColumnsApi;
}) => {
  return (
    <columnsApiContext.Provider value={value}>
      {children}
    </columnsApiContext.Provider>
  );
};
