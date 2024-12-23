import { Card } from "../../../../shared/api/todo-api.ts";

type Props = {
  columnsSelect: React.ReactNode;
  titleInput: React.ReactNode;
  description: React.ReactNode;
  editingCard: Card | null;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
};
export const CardModal = ({
  editingCard,
  onClose,
  columnsSelect,
  titleInput,
  description,
  onSubmit,
}: Props) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {editingCard ? "Edit Card" : "Add Card"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            {titleInput}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            {description}
          </div>
          {editingCard && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Column
              </label>
              {columnsSelect}
            </div>
          )}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              {editingCard ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
