import { useEffect, useState } from "react";

export const useUnassignedToggler = () => {
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? !!JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  return {
    showUnassigned,
    toggleShowUnassigned: () => setShowUnassigned((prevState) => !prevState),
  };
};
