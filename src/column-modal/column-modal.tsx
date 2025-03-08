import { useColumnModalContext } from './providers/use-column-modal-context';

export const ColumnModal = ({
  updateColumn,
  createColumn,
}: {
  updateColumn: ({
    id,
    order,
    title,
  }: {
    id: string;
    title: string;
    order: number;
  }) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
}) => {
  const {
    isColumnModalOpen,
    closeColumnModal,
    editingColumn,
    columnTitle,
    setColumnTitle: onChangeTitle,
  } = useColumnModalContext();

  if (!isColumnModalOpen) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn({ id: editingColumn.id, title: columnTitle, order: editingColumn.order });
    } else {
      createColumn(columnTitle);
    }

    closeColumnModal({ clearTitle: true });
  };

  const handleClose = () => closeColumnModal({});

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{editingColumn ? 'Edit Column' : 'Add Column'}</h2>
          <button onClick={handleClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              value={columnTitle}
              onChange={e => onChangeTitle(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              required
              autoFocus
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              {editingColumn ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
