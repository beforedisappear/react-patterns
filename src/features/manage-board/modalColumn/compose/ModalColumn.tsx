
import { useColumnActions } from "@/services";
import { ModalColumnHeader } from "../ui/ModalColumnHeader";
import { ModalColumnView } from "../ui/ModalColumnView";
import { ModalColumnFormUpdate } from "../ui/ModalColumnFormUpdate";
import { ModalColumnFormCreate } from "../ui/ModalColumnFormCreate";
import { useModalColumn } from "../model/useModalColumn";

export const ModalColumn = () => {
  const { createColumn, updateColumn } = useColumnActions();
  const { editingColumn } = useModalColumn();
  return (
    <ModalColumnView
      modalHeader={<ModalColumnHeader />}
      modalForm={
        editingColumn ? (
          <ModalColumnFormUpdate updateColumn={updateColumn} />
        ) : (
          <ModalColumnFormCreate createColumn={createColumn} />
        )
      }
    />
  );
};
