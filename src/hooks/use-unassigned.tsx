import { useEffect, useState } from "react";

export function useUnassigned() {
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  return {
    showUnassigned,
    toggleUnassigned: () => setShowUnassigned(!showUnassigned),
  };
}
