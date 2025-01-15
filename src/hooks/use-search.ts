import { useState } from "react";

export function useSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  return {
    searchQuery,
    columnSearchQueries,
    setSearchQuery,
    setColumnSearchQueries,
  };
}
