import { FC } from "react";

import { Modal } from "@/shared/ui/modal.tsx";
import { handleSubmit } from "@/shared/lib/form.ts";

import { useUpsertColumn } from "@/entities/board";

import { Column, ColumnFormData } from "../domain.ts";

import { getInitialData } from "../view-model/get-initial-data.ts";
import { useColumnForm } from "../view-model/use-column-form.ts";
import { getSubmitLabel } from "../view-model/get-submit-label.tsx";
import { useColumnFormModalStore } from "../view-model/column-form-modal-store.ts";

import { FormLayout } from "../ui/form-layout.tsx";
import { TitleField } from "../ui/title-field.tsx";
import { FormActions } from "../ui/form-actions.tsx";

const useColumnFormSubmit = (editingColumn: Column | null) => {
  const { createColumn, updateColumn } = useUpsertColumn();

  const submit = ({ columnTitle }: ColumnFormData) => {
    if (editingColumn) {
      updateColumn({
        id: editingColumn.id,
        title: columnTitle,
        order: editingColumn.order,
      });
      return;
    }
    createColumn({ title: columnTitle });
  };

  return submit;
};

type ColumnFormProps = {
  isEdit: boolean;
  initialData: ColumnFormData;
  submit: (data: ColumnFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

const ColumnForm: FC<ColumnFormProps> = ({
  initialData,
  submit,
  isEdit,
  cancel,
  onSuccess,
}) => {
  const { reset, data, titleInputProps } = useColumnForm(initialData);

  const onSubmit = handleSubmit({
    data,
    reset,
    submit,
    onSuccess,
  });

  return (
    <FormLayout onSubmit={onSubmit}>
      <TitleField {...titleInputProps} />
      <FormActions onCancel={cancel} submitLabel={getSubmitLabel({ isEdit })} />
    </FormLayout>
  );
};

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
