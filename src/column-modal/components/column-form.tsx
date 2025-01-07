import { ModalForm } from "../../components/modals/modal-form";
import { ModalFormActions } from "../../components/modals/modal-form-actions";
import { Column } from "../../hooks/use-columns";

export function ColumnForm({
  isEdit,
  formData,
  formSubmit,
  handleChange,
  closeColumnModal,
}: {
  isEdit: boolean;
  formData: Omit<Column, "id" | "order">;
  formSubmit: (e: React.FormEvent) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  closeColumnModal: () => void;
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
        <ModalFormActions isEditing={isEdit} onCancel={closeColumnModal} />
      }
    />
  );
}
