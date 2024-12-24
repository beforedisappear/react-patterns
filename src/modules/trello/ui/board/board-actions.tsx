export const BoardActions = ({
  searchQuery,
  onChangeSearchQuery,
  isShowUnassigned,
  onShowUnassigned,
  onAddColumn,
}: {
  onAddColumn: () => void;
  onShowUnassigned: () => void;
  isShowUnassigned: boolean;
  searchQuery: string;
  onChangeSearchQuery: (query: string) => void;
}) => {
  return (
    <>
      <div className="flex gap-4 items-center">
        <button
          onClick={onAddColumn}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Column
        </button>
        <button
          onClick={onShowUnassigned}
          className={`px-4 py-2 rounded border ${
            isShowUnassigned
              ? "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {isShowUnassigned ? "Hide Unassigned" : "Show Unassigned"}
        </button>
      </div>
      <div className="w-64">
        <input
          type="text"
          placeholder="Search cards..."
          value={searchQuery}
          onChange={(e) => onChangeSearchQuery(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </>
  );
};
