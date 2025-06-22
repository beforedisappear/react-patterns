export function HeaderSearch({
  searchQuery,
  onSearch,
}: {
  searchQuery: string;
  onSearch: (query: string) => void;
}) {
  return (
    <input
      type="text"
      placeholder="Search users..."
      className="p-2 border rounded"
      value={searchQuery}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}
