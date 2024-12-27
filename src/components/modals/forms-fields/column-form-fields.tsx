export function ColumnFormFields({
  formData,
  setFormData,
}: {
  formData: {
    columnTitle: string;
  };
  setFormData: {
    setColumnTitle: React.Dispatch<React.SetStateAction<string>>;
  };
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">Title</label>
      <input
        type="text"
        value={formData.columnTitle}
        onChange={(e) => setFormData.setColumnTitle(e.target.value)}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
        required
        autoFocus
      />
    </div>
  );
}
