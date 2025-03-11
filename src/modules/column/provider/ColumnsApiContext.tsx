import { createContext, ReactNode, useContext } from "react";
import { Column } from "@/interfaces/Column";

export interface IColumnsApi {
  fetchColumns: () => Promise<Column[]>;
  createColumn: (newColumn: Column) => Promise<void>;
  updateColumn: (id: string, title: string, order: number) => Promise<Column>;
  deleteColumn: (id: string) => Promise<void>;
}

const ColumnsApiContext = createContext<IColumnsApi | null>(null);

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
  value: IColumnsApi;
}) {
  return (
    <ColumnsApiContext.Provider value={value}>
      {children}
    </ColumnsApiContext.Provider>
  );
}
