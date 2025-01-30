import { useState } from "react";

export function useSearchColumn() {
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  return {
    columnSearchQueries,
    setColumnSearchQueries,
  };
}
