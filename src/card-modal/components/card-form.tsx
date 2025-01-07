import { ModalForm } from "../../components/modals/modal-form";
import { ModalFormActions } from "../../components/modals/modal-form-actions";
import { Card } from "../../hooks/use-cards";
import { Column } from "../../hooks/use-columns";
import { FormElement } from "../hooks/use-card-form";

export function CardForm({
  isEdit,
  formData,
  columns,
  formSubmit,
  handleChange,
  closeCardModal,
}: {
  isEdit: boolean;
  formData: Omit<Card, "id" | "order">;
  columns: Column[];
  formSubmit: (e: React.FormEvent) => void;
  handleChange: <T extends FormElement>(e: React.ChangeEvent<T>) => void;
  closeCardModal: () => void;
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

          {isEdit && (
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
          )}
        </>
      }
      formActions={
        <ModalFormActions isEditing={isEdit} onCancel={closeCardModal} />
      }
    />
  );
}
