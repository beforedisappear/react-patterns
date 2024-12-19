import { useEffect, useState } from "react";

export function useShowUnassigned() {
  const [showUnassigned, setShowUnassigned] = useState<string | boolean>(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? !!JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  return {
    showUnassigned,
    setShowUnassigned,
  };
}
