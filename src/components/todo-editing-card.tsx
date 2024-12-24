export function TodoEditingCard({
  cardColumnId,
  setCardColumnId,
  columns,
}: {
  cardColumnId: string;
  setCardColumnId: (columnId: string) => void;
  columns: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">Column</label>
      <select
        value={cardColumnId}
        onChange={(e) => setCardColumnId(e.target.value)}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      >
        <option value="">No Column</option>
        {columns}
      </select>
    </div>
  );
}
