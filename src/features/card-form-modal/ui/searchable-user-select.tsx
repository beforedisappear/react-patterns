import { FC } from "react";

import { SearchableSelect } from "@/shared/ui/searchable-select.tsx";

import { User } from "../domain.ts";
import { Label } from "@/shared/ui/form";

type SearchableUserSelectProps = {
  users: User[];
  onSelect: (user: { id: string }) => void;
  selectedUserId: string | null;
  getUserFilterBySearchQuery: (searchQuery: string) => (user: User) => boolean;
  className?: string;
};

export const SearchableUserSelect: FC<SearchableUserSelectProps> = ({
  onSelect,
  selectedUserId,
  users,
  getUserFilterBySearchQuery,
  className,
}) => (
  <div className={className}>
    <Label>Assigned to</Label>
    <SearchableSelect
      items={users}
      onSelect={onSelect}
      selectedItemId={selectedUserId}
      placeholder="Select user"
      getItemFilterBySearchQuery={getUserFilterBySearchQuery}
      getSelectedItemLabel={(user) => user.name}
      renderItemOptionContent={(user) => (
        <>
          <div className="font-medium">{user.name}</div>
          <div className="text-sm text-gray-600">{user.email}</div>
        </>
      )}
    />
  </div>
);
