import { ICard, IColumn } from "../App.tsx";

export default function Modal(
{
  type,
  editing,
  onModalClose,
  cardColumnIdState,
  onSubmitCard,
  columns,
  onCancel,
  titleState,
  cardDescriptionState,
}:
{
  columns?: IColumn[] | []
  onSubmitCard: (e: React.FormEvent<HTMLFormElement>) => void;
  cardColumnIdState?:  [string, React.Dispatch<React.SetStateAction<string>>];
  type: 'Card' | 'ColumnHeader';
  editing?: ICard | IColumn | null,
  onModalClose: () => void
  onCancel: () => void
  titleState:  [string, React.Dispatch<React.SetStateAction<string>>]
  cardDescriptionState?:  [string, React.Dispatch<React.SetStateAction<string>>]
}) {
  const [title, setTitle] = titleState;
  const [cardDescription, setCardDescription] = cardDescriptionState || [];
  const [cardColumnId, setCardColumnId] = cardColumnIdState || []

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {editing ? `Edit ${type}` : `Add ${type}`}
          </h2>
          <button
            onClick={onModalClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        <form
          onSubmit={onSubmitCard}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              required
              autoFocus
            />
          </div>
          {
            type === 'Card' && (
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  value={cardDescription}
                  onChange={(e) => setCardDescription?.(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  rows={3}
                  required
                />
              </div>
            )
          }
          {type === 'Card' && editing && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Column
              </label>
              <select
                value={cardColumnId}
                onChange={(e) => setCardColumnId?.(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="">No Column</option>
                {columns?.map((column) => (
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
              onClick={onCancel}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              {editing ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}