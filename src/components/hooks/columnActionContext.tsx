import React from "react";

interface Column {
  id: string;
  title: string;
  order: number;
}

export interface ColumnsApi {
  fetchColumns: () => Promise<Column[]>;
  createColumn: ({
    id,
    title,
    order,
  }: {
    id: string;
    title: string;
    order: number;
  }) => void;
  updateColumn: (id: string, order: number, title?: string) => Promise<Column>;
  deleteColumn: (id: string) => void;
}

export const columnApiContext = React.createContext<ColumnsApi | null>(null);

export function useColumnsApi() {
  const api = React.useContext(columnApiContext);

  if (!api) {
    throw new Error("useCardApi must be used within a cardApiProvider");
  }

  return api;
}

export function ColumnApiProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: ColumnsApi;
}) {
  return (
    <columnApiContext.Provider value={value}>
      {children}
    </columnApiContext.Provider>
  );
}
