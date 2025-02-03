import { useState } from "react";
import { DefaultColumn } from "../common/types";

const initColumn: DefaultColumn = {
  title: "",
};

export function useAddColumnForm({
  createColumn,
  closeModal,
}: {
  createColumn: (title: string) => Promise<void>;
  closeModal: () => void;
}) {
  const [column, setColumn] = useState(initColumn);

  const handleColumnField = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColumn({ ...column, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await createColumn(column.title);
    resetColumn();
    closeModal();
  };

  const resetColumn = () => {
    setColumn(initColumn);
  };

  return {
    column,
    handleColumnField,
    handleSubmit,
  };
}
