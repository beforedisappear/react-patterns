import { ModalForm } from "../../components/form/form";
import { ModalFormActions } from "../../components/form/form-actions";
import { TextField } from "../../components/form/text-field";
import { type User } from "../../shared/types";

export function UserForm({
  submitText,
  formData,
  formSubmit,
  handleChange,
  onCancel,
}: {
  submitText: string;
  formData: Omit<User, "id">;
  formSubmit: (e: React.FormEvent) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCancel: () => void;
}) {
  return (
    <ModalForm
      onSubmit={formSubmit}
      formFields={
        <>
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            isAutoFocus
          />
          <TextField
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <TextField
            label="Role"
            name="role"
            value={formData.role}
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
