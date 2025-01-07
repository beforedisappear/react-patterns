import { useModalColumn } from "../hooks/useModalColumn";
import { ModalColumnFormCreate } from "./ModalColumnFormCreate";
import { ModalColumnFormUpdate } from "./ModalColumnFormUpdate";

type Props = {
  updateColumn: (id: string, order: number, title?: string) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
};

export const ModalColumnForm = ({ updateColumn, createColumn }: Props) => {
  const { editingColumn } = useModalColumn();
  return editingColumn ? (
    <ModalColumnFormUpdate updateColumn={updateColumn} />
  ) : (
    <ModalColumnFormCreate createColumn={createColumn} />
  );
};
