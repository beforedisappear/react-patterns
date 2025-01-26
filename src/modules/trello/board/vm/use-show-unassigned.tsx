import { useState } from "react";

export const useShowUnassigned = () => {
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  const toggleShowUnassigned = () => {
    localStorage.setItem("showUnassigned", JSON.stringify(!showUnassigned));
    setShowUnassigned(!showUnassigned);
  };

  return {
    showUnassigned,
    toggleShowUnassigned,
  };
};
