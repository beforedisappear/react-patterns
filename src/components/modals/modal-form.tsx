export function ModalForm({
  formFields,
  formActions,
  handleFormSubmit,
}: {
  formFields: React.ReactNode;
  formActions: React.ReactNode;
  handleFormSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      {formFields}
      {formActions}
    </form>
  );
}
