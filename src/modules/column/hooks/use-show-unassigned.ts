import { useEffect, useState } from "react";

export function useShowUnassigned() {
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  const toggleUnassignedColumn = () => setShowUnassigned(!showUnassigned);

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  return { showUnassigned, toggleUnassignedColumn };
}
