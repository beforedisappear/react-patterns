import React from "react";

import { createStrictContext, useStrictContext } from "../shared/react";
import { Column } from "../shared/types";

export interface ColumnsApi {
  fetchColumns: () => Promise<Column[]>;
  createColumn: (newColumn:Column ) => Promise<Response>;
  updateColumn: (column: Column) => Promise<Column>;
  deleteColumn: (columnId: Column["id"]) => void;
}

export const columnsApiContext = createStrictContext<ColumnsApi>();

export function useColumnsAPI() {
  return useStrictContext(columnsApiContext);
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
