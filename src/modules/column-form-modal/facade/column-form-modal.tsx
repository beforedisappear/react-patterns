import { FC } from "react";

import { useStore } from "../../../shared/store";
import { Modal } from "../../../shared/ui/modal.tsx";

import { useUpsertColumn } from "../../../entities/board";

import { getInitialData } from "../view-model/get-initial-data.ts";
import { useColumnFormSubmit } from "../view-model/use-column-form-submit.ts";
import { useColumnFormModalStore } from "../view-model/column-form-modal-store.ts";

import { ColumnForm } from "./column-form.tsx";

export const ColumnFormModal: FC = () => {
  const store = useStore();
  const { editingColumn, isColumnModalOpen, onClose } =
    useColumnFormModalStore();

  const { createColumn, updateColumn } = useUpsertColumn(store);

  const submit = useColumnFormSubmit(
    editingColumn,
    createColumn,
    updateColumn,
    onClose,
  );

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
      />
    </Modal>
  );
};
