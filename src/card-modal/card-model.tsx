import { useCardModalContext } from './providers/use-card-modal-context';

export const CardModal = ({
  updateCard,
  createCard,
  columns,
}: {
  updateCard: (id: string, title: string, description: string, columnId: string | null, order: number) => Promise<void>;
  createCard: (columnId: string, title: string, description: string) => Promise<void>;
  columns: Column[];
}) => {
  const {
    isCardModalOpen,
    closeCardModal,
    editingCard,
    cardTitle,
    setCardTitle: onChangeTitle,
    cardDescription,
    setCardDescription: onChangeDescription,
    cardColumnId,
    setCardColumnId: onChangeColumnId,
    activeColumnId,
  } = useCardModalContext();

  if (!isCardModalOpen) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const columnId = editingCard ? cardColumnId : activeColumnId;
    if (editingCard) {
      await updateCard(
        editingCard.id,
        cardTitle,
        cardDescription,
        columnId === '' ? null : columnId,
        editingCard.order,
      );
    } else {
      if (!columnId) {
        return;
      }
      await createCard(columnId, cardTitle, cardDescription);
    }

    closeCardModal({ clearAll: true });
  };

  const handleCLose = () => closeCardModal({});

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{editingCard ? 'Edit Card' : 'Add Card'}</h2>
          <button onClick={handleCLose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              value={cardTitle}
              onChange={e => onChangeTitle(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              required
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={cardDescription}
              onChange={e => onChangeDescription(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              rows={3}
              required
            />
          </div>
          {editingCard && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Column</label>
              <select
                value={cardColumnId}
                onChange={e => onChangeColumnId(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="">No Column</option>
                {columns.map(column => (
                  <option key={column.id} value={column.id}>
                    {column.title}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleCLose}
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
          </div>
        </form>
      </div>
    </div>
  );
};
