import { SearchInput } from '@/shared/ui/search-input';

export const Header = ({
  searchQuery,
  onSearch,
  showUnassigned,
  onAddColumn,
  onUnassign,
}: {
  searchQuery: string;
  onSearch: (query: string) => void;
  showUnassigned: boolean;
  onAddColumn: VoidFunction;
  onUnassign: VoidFunction;
}) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">
        <button
          onClick={() => onAddColumn()}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Column
        </button>
        <button
          onClick={onUnassign}
          className={`px-4 py-2 rounded border ${
            showUnassigned
              ? 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
          }`}
        >
          {showUnassigned ? 'Hide Unassigned' : 'Show Unassigned'}
        </button>
      </div>
      <div className="w-64">
        <SearchInput
          value={searchQuery}
          placeholder="Search cards..."
          onChange={e => onSearch(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
};
