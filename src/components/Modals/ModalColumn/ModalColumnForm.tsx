import { ModalColumnFormCreate } from "./ModalColumnFormCreate";
import { ModalColumnFormUpdate } from "./ModalColumnFormUpdate";
import { useModalColumn } from "./useModalColumn";

type Props = {
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
};

export const ModalColumnForm = ({
  updateColumn,
  createColumn,
}: Props) => {
  const { editingColumn } = useModalColumn()
  return editingColumn ? (
    <ModalColumnFormUpdate updateColumn={updateColumn} />
  ) : (
    <ModalColumnFormCreate createColumn={createColumn} />
  );
};
