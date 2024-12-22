import { FormField } from "./form-field";

export function ModalForm({
  formFields,
  formActions,
  handleFormSubmit,
}: {
  formFields: { id: number; title: string; input: React.ReactNode }[];
  formActions: React.ReactNode;
  handleFormSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      {formFields.map((field) => (
        <FormField key={field.id} title={field.title} input={field.input} />
      ))}
      {formActions}
    </form>
  );
}
