import { useEffect, useState } from 'react';
import { Column } from '../App';

export function TodoColumnModal({
  isEditingColumn,
  actions,
  onClose,
  editedColumn,
  createColumn,
  updateColumn,
}: {
  isEditingColumn: boolean;
  actions: React.ReactNode;
  onClose: () => void;
  editedColumn: Column | null;
  updateColumn: (id: string, title: string, order: number) => void;
  createColumn: (title: string) => void;
}) {
  const [columnTitle, setColumnTitle] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editedColumn !== null) {
      updateColumn(editedColumn.id, columnTitle, editedColumn.order);
    } else {
      createColumn(columnTitle);
    }

    onClose();
  };

  useEffect(() => {
    if (editedColumn) {
      setColumnTitle(editedColumn.title);
    } else {
      setColumnTitle('');
    }
  }, [editedColumn]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {isEditingColumn ? 'Edit Column' : 'Add Column'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              value={columnTitle}
              onChange={(e) => setColumnTitle(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              required
              autoFocus
            />
          </div>
          <div className="flex justify-end gap-2">{actions}</div>
        </form>
      </div>
    </div>
  );
}
