import { useState } from "react";

export function useUnasignhedColumn() {
  const [isShowUnassignedColumn, setIsShowUnassignedColumn] = useState<boolean>(
    () => {
      const saved = localStorage.getItem("showUnassigned");
      return saved ? JSON.parse(saved) : false;
    },
  );

  const toggleIsShowUnassignedColumn = () => {
    setIsShowUnassignedColumn(!isShowUnassignedColumn);

    localStorage.setItem(
      "showUnassigned",
      JSON.stringify(!isShowUnassignedColumn),
    );
  };

  return { isShowUnassignedColumn, toggleIsShowUnassignedColumn };
}
