import { useState } from "react";

const useModalsAddColumn
  = (
  {
    createColumn,
    onModalClose,
  }:
  {
    createColumn: (
      title: string,
    ) => Promise<void>;
    onModalClose: () => void;
  }
) => {
  const columnTitleState = useState("");
  const [columnTitle, setColumnTitle] = columnTitleState;

  const resetModal = () => {
    setColumnTitle("");
  }

  const submitColumn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    createColumn(columnTitle);

    resetModal();
    onModalClose()
  };

  return { submitColumn, columnTitle, setColumnTitle }
}

export default useModalsAddColumn
