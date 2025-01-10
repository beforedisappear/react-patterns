import { ModalForm } from "../../components/modals/modal-form";
import { Column } from "../../hooks/use-columns";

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
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            required
            autoFocus
          />
        </div>
      }
      formActions={
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
          >
            {submitText}
          </button>
        </div>
      }
    />
  );
}
