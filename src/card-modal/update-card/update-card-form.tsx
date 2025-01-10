import { ModalForm } from "../../components/modals/modal-form";
import { Card } from "../../hooks/use-cards";
import { Column } from "../../hooks/use-columns";
import { FormElement } from "./use-update-card-form";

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

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Column
            </label>
            <select
              name="columnId"
              value={formData.columnId!}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">No Column</option>
              {columns.map((column) => (
                <option key={column.id} value={column.id}>
                  {column.title}
                </option>
              ))}
            </select>
          </div>
        </>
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
