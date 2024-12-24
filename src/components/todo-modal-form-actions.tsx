import { Card } from '../App';

export function TodoModalFormActions({
  editingCard,
  cancelForm,
}: {
  editingCard: Card | null;
  cancelForm: () => void;
}) {
  return (
    <>
      <button
        type="button"
        onClick={cancelForm}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
      >
        {editingCard ? 'Update' : 'Create'}
      </button>
    </>
  );
}
