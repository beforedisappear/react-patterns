import type { Column } from "../../types";

interface Props {
  cardTitle: string;
  cardDescription: string;
  cardColumnId?: string;
  setCardTitle: (title: string) => void;
  setCardDescription: (description: string) => void;
  setCardColumnId?: (columnId: string) => void;
  columns?: Column[];
  changeButtonText: string;
  onSubmit: () => void;
  onCancel: () => void;
}
export function ColumnModalCardChange(props: Props) {
  const {
    cardTitle,
    cardDescription,
    cardColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    changeButtonText,
    onSubmit,
    onCancel,
    columns,
  } = props;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={cardTitle}
          onChange={(e) => setCardTitle(e.target.value)}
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
          value={cardDescription}
          onChange={(e) => setCardDescription(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          rows={3}
          required
        />
      </div>
      {columns && (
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
            {columns.map((column) => (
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
          {changeButtonText}
        </button>
      </div>
    </form>
  );
}
