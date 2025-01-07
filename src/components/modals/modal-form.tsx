export function ModalForm({
  formFields,
  formActions,
  onSubmit,
}: {
  formFields: React.ReactNode;
  formActions: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {formFields}
      {formActions}
    </form>
  );
}
