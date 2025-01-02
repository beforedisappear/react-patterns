import { FC } from "react";

import { Modal } from "@/shared/ui/modal";

import { getInitialData } from "../../view-model/get-initial-data";
import { useColumnFormModalStore } from "../../view-model/column-form-modal-store";

import { ColumnForm } from "./column-form";
import { useColumnFormSubmit } from "./use-column-form-submit";

export const ColumnFormModal: FC = () => {
  const { editingColumn, isColumnModalOpen, onClose } =
    useColumnFormModalStore();

  const submit = useColumnFormSubmit(editingColumn);

  return (
    <Modal
      isOpen={isColumnModalOpen}
      onClose={onClose}
      title={editingColumn ? "Edit column" : "Add column"}
    >
      <ColumnForm
        initialData={getInitialData(editingColumn)}
        isEdit={!!editingColumn}
        submit={submit}
        cancel={onClose}
        onSuccess={onClose}
      />
    </Modal>
  );
};
