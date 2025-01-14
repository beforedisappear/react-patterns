export function ColumnSearch({
  value,
  onSearch,
}: {
  value: string;
  onSearch: (query: string) => void;
}) {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search in column..."
        value={value}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
}
