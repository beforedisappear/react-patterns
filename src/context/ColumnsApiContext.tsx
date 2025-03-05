import { createContext, ReactNode, useContext } from "react";
import { Column } from "../App";

export interface ColumnsApi {
  fetchColumns: () => Promise<Column[]>;
  createColumn: (newColumn: Column) => Promise<void>;
  updateColumn: (id: string, title: string, order: number) => Promise<Column>;
  deleteColumn: (id: string) => Promise<void>;
}

const ColumnsApiContext = createContext<ColumnsApi | null>(null);

export function useColumnsApi() {
  const api = useContext(ColumnsApiContext);

  if (!api) {
    throw new Error("useColumnsApi must be used within a ColumnsApiProvider");
  }

  return api;
}

export function ColumnsApiProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: ColumnsApi;
}) {
  return (
    <ColumnsApiContext.Provider value={value}>
      {children}
    </ColumnsApiContext.Provider>
  );
}
