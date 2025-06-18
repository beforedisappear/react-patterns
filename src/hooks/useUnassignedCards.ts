import { useEffect, useState } from "react";

const SHOW_UNASSIGNED_LOCAL_STORAGE_KEY = "showUnassigned";

export const useUnassignedCards = () => {
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem(SHOW_UNASSIGNED_LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem(
      SHOW_UNASSIGNED_LOCAL_STORAGE_KEY,
      JSON.stringify(showUnassigned),
    );
  }, [showUnassigned]);

  return { showUnassigned, setShowUnassigned };
};
