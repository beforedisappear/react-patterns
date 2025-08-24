import { Search } from "@/shared/ui/Search";
import { Button } from "@/shared/ui/Button";

import { globalEventEmmiter } from "@/kernel/events";

export const UserListHeader = ({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <Search
        value={searchQuery}
        placeholder="Search users..."
        className="!w-64 !h-10 !p-2 !border !rounded"
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <Button
        onClick={() => globalEventEmmiter.emit("openAddUserModal")}
        variant="primary"
      >
        Add User
      </Button>
    </div>
  );
};
