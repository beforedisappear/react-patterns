import { ModalForm } from "../../components/form/form";
import { ModalFormActions } from "../../components/form/form-actions";
import { TextField } from "../../components/form/text-field";
import { TextAreaField } from "../../components/form/text-area-field";
import { Card } from "../../shared/types";
import { FormElement } from "../update-card/use-update-card-form";

export function CreateCardForm({
  submitText,
  formData,
  formSubmit,
  handleChange,
  onCancel,
}: {
  submitText: string;
  formData: Omit<Card, "id" | "order">;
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
        </>
      }
      formActions={
        <ModalFormActions submitText={submitText} onCancel={onCancel} />
      }
    />
  );
}
