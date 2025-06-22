import { ModalForm } from "../../components/form/form";
import { ModalFormActions } from "../../components/form/form-actions";
import { TextField } from "../../components/form/text-field";
import { TextAreaField } from "../../components/form/text-area-field";
import { FormElement } from "./use-update-card-form";
import { SelectField } from "../../components/form/select-field";
import { Card } from "../../shared/types";
import { Column } from "../../shared/types";

export function UpdateCardForm({
  submitText,
  formData,
  columns,
  formSubmit,
  handleChange,
  onCancel,
}: {
  submitText: string;
  formData: Omit<Card, "id" | "order">;
  columns: Column[];
  formSubmit: (e: React.FormEvent) => void;
  handleChange: (e: React.ChangeEvent<FormElement>) => void;
  onCancel: () => void;
}) {
  return (
    <ModalForm
      onSubmit={formSubmit}
      formFields={
        <>
          <TextField
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            isAutoFocus
          />

          <TextAreaField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />

          <SelectField
            label="Column"
            name="columnId"
            value={formData.columnId!}
            options={columns}
            emptyOptionTitle="No Column"
            onChange={handleChange}
          />
        </>
      }
      formActions={
        <ModalFormActions submitText={submitText} onCancel={onCancel} />
      }
    />
  );
}
