import { useState } from "react";

export function useSearchBoard() {
  const [searchQuery, setSearchQuery] = useState("");

  return {
    searchQuery,
    setSearchQuery,
  };
}
