import { Modal } from "../../../../../shared/ui/modal.tsx";
import { useColumnModalContext } from "../model/column-modal-context.tsx";
import { ColumnForm } from "./column-form.tsx";
import { useColumnFormData } from "../model/use-column-form-data.ts";
import { Column } from "../../../../../services/board/domain";

export const UpdateColumnForm = ({
  onUpdateColumn,
}: {
  onUpdateColumn: (formData: Omit<Column, "id" | "order">) => Promise<void>;
}) => {
  const { onClose, isOpen } = useColumnModalContext();
  const { formData, onChangeFormData } = useColumnFormData();
  if (!isOpen) {
    return null;
  }
  return (
    <Modal title={"Edit column"} onClose={onClose}>
      <ColumnForm
        onChange={onChangeFormData}
        formData={formData}
        onSubmit={async () => {
          await onUpdateColumn({
            title: formData.title,
          });
        }}
        onCancel={onClose}
        submitTitle={"Save"}
      />
    </Modal>
  );
};
