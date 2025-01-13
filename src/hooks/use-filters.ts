import { useState } from "react";


export default function useFilters() {
    const [searchQuery, setSearchQuery] = useState("");
    const [showUnassigned, setShowUnassigned] = useState(() => {
        const saved = localStorage.getItem("showUnassigned");
        return saved ? JSON.parse(saved) : false;
      });
  return {
    searchQuery,
    showUnassigned,
    setSearchQuery,
    setShowUnassigned
  }
}
