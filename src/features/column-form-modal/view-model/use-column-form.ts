import { ChangeEvent, useState } from "react";
import { ColumnFormData } from "../domain.ts";

export const useColumnForm = (initialData: ColumnFormData) => {
  const [columnTitle, setColumnTitle] = useState(initialData.columnTitle);

  return {
    data: {
      columnTitle,
    },
    reset: () => {
      setColumnTitle("");
    },
    titleInputProps: {
      value: columnTitle,
      onChange: (e: ChangeEvent<HTMLInputElement>) =>
        setColumnTitle(e.target.value),
    },
  };
};
