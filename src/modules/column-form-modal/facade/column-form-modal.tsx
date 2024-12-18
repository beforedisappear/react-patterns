import { FC } from "react";

import { useStore } from "../../../shared/store";
import { Modal } from "../../../shared/ui/modal.tsx";

import { useUpsertColumn } from "../../../entities/board";

import { getInitialData } from "../view-model/get-initial-data.ts";
import { useColumnFormSubmit } from "../view-model/use-column-form-submit.ts";

import { Column } from "../domain.ts";

import { ColumnForm } from "./column-form.tsx";

type ColumnFormModalProps = {
  isOpen: boolean;
  editingColumn: Column | null;
  onClose: () => void;
};

export const ColumnFormModal: FC<ColumnFormModalProps> = ({
  isOpen,
  editingColumn,
  onClose,
}) => {
  const store = useStore();

  const { createColumn, updateColumn } = useUpsertColumn(store);

  const submit = useColumnFormSubmit(
    editingColumn,
    createColumn,
    updateColumn,
    onClose,
  );

  return (
    <Modal
      isOpen={isOpen}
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
