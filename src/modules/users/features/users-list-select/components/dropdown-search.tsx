export function DropdownSearch({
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
      className="w-full p-2 border-b"
      value={searchQuery}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}
