import { useEffect, useState } from "react";

export function useUnassignedCards(): {
  showUnassignedCards: boolean;
  setShowUnassignedCards: (value: boolean) => void;
} {
  const [showUnassignedCards, setShowUnassignedCards] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassignedCards));
  }, [showUnassignedCards]);

  return {
    showUnassignedCards,
    setShowUnassignedCards,
  };
}
