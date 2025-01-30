import { useState, useEffect } from "react";

export function useUnassignedStorage() {
  const [showUnassigned, setShowUnassigned] = useState<boolean>(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  const toggleShowUnassigned = () => {
    setShowUnassigned((prev) => !prev);
  };

  return {
    showUnassigned,
    toggleShowUnassigned,
  };
}
