import { useState } from "react";

export const useColumnAddForm = () => {
  const [columnTitle, setColumnTitle] = useState("");

  const handleColumnTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColumnTitle(e.target.value);
  };

  const resetForm = () => {
    setColumnTitle("");
  };

  return { columnTitle, handleColumnTitleChange, resetForm };
};
