import { FC } from "react";

import { Modal } from "@/shared/ui/modal";
import { handleSubmit } from "@/shared/lib/form";

import { useUpsertColumn } from "@/entities/board";

import { Column, ColumnFormData } from "../domain";

import { getInitialData } from "../view-model/get-initial-data";
import { useColumnForm } from "../view-model/use-column-form";
import { getSubmitLabel } from "../view-model/get-submit-label";
import { useColumnFormModalStore } from "../view-model/column-form-modal-store";

import { FormLayout } from "../ui/form-layout";
import { TitleField } from "../ui/title-field";
import { FormActions } from "../ui/form-actions";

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
