export const ColumnSearch = ({
  search,
  onSearch,
}: {
  onSearch: (val: string) => void;
  search: string;
}) => {
  return (
    <input
      type="text"
      placeholder="Search in column..."
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
    />
  );
};
