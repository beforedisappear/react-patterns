import { FC } from "react";

import { Modal } from "../../../shared/ui/modal.tsx";

import { getInitialData } from "../view-model/get-initial-data.ts";
import { useColumnFormModalStore } from "../view-model/column-form-modal-store.ts";

import { ColumnForm } from "./column-form.tsx";
import { useColumnFormSubmit } from "./use-column-form-submit.ts";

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
