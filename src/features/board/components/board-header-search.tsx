import { useSearchBoardContext } from "./search-board-context";

export function BoardHeaderSearch() {
  const { searchQuery, setSearchQuery } = useSearchBoardContext();
  return (
    <div className="w-64">
      <input
        type="text"
        placeholder="Search cards..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
