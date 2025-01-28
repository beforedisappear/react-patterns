
import { useColumnActions } from "@/services";
import { ModalColumnForm } from "./ModalColumnForm";
import { ModalColumnHeader } from "./ModalColumnHeader";
import { ModalColumnView } from "./ModalColumnView";

export const ModalColumn = () => {
  const { createColumn, updateColumn } = useColumnActions();
  return (
    <ModalColumnView
      modalHeader={<ModalColumnHeader />}
      modalForm={
        <ModalColumnForm
          updateColumn={updateColumn}
          createColumn={createColumn}
        />
      }
    />
  );
};
