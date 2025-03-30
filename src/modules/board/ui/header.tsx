import { SearchInput } from '@/shared/ui/search-input';
import { ReactNode } from 'react';

export const Header = ({
  actions,
  searchQuery,
  onSearch,
}: {
  actions: ReactNode;
  searchQuery: string;
  onSearch: (query: string) => void;
}) => {
  return (
    <div className="flex justify-between items-center mb-4">
      {actions}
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
