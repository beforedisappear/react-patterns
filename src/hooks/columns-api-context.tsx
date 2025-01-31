import { createContext, useContext } from "react";
import { Column } from "./use-columns";

export interface ColumnsApi {
  fetchColumns: () => Promise<Column[]>;
  createColumn: (newColumn: Column) => Promise<void>;
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
  deleteColumn: (id: string) => Promise<void>;
  moveColumn: (id: Column["id"], order: Column["order"]) => Promise<void>;
}

export const columnsApiContext = createContext<ColumnsApi | null>(null);

export function useColumnsApi() {
  const api = useContext(columnsApiContext);

  if (!api) {
    throw new Error("useColumnsApi must be used within a ColumnsApiProvider");
  }
  return api;
}

export function ColumnsApiProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: ColumnsApi;
}) {
  return (
    <columnsApiContext.Provider value={value}>
      {children}
    </columnsApiContext.Provider>
  );
}
