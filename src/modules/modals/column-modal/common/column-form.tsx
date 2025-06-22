import { Column } from "../../shared/types";
import { ModalForm } from "../../components/form/form";
import { ModalFormActions } from "../../components/form/form-actions";
import { TextField } from "../../components/form/text-field";

export function ColumnForm({
  submitText,
  formData,
  formSubmit,
  handleChange,
  onCancel,
}: {
  submitText: string;
  formData: Omit<Column, "id" | "order">;
  formSubmit: (e: React.FormEvent) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCancel: () => void;
}) {
  return (
    <ModalForm
      onSubmit={formSubmit}
      formFields={
        <TextField
          label="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          isAutoFocus
        />
      }
      formActions={
        <ModalFormActions submitText={submitText} onCancel={onCancel} />
      }
    />
  );
}
