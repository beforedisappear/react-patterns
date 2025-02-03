export function BoardHeaderActions({
  showUnassigned,
  onShowUnassigned,
  onAddColumn,
}: {
  showUnassigned: boolean;
  onShowUnassigned: () => void;
  onAddColumn: () => void;
}) {
  return (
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
          showUnassigned
            ? "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
      </button>
    </div>
  );
}
