
import { useColumnActions } from "@/services";
import { ModalColumnHeader } from "./ModalColumnHeader";
import { ModalColumnView } from "./ModalColumnView";
import { ModalColumnFormUpdate } from "./ModalColumnFormUpdate";
import { ModalColumnFormCreate } from "./ModalColumnFormCreate";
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
