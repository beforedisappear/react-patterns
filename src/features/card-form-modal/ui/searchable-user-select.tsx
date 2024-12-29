import { FC } from "react";

import { Label } from "@/shared/ui/form";
import { Button } from "@/shared/ui/button.tsx";
import { SearchableSelect } from "@/shared/ui/searchable-select.tsx";

import { User } from "../domain.ts";

type SearchableUserSelectProps = {
  users: User[];
  onSelect: (user: { id: string }) => void;
  selectedUserId: string | null;
  onRemove: () => void;
  getUserFilterBySearchQuery: (searchQuery: string) => (user: User) => boolean;
  className?: string;
};

export const SearchableUserSelect: FC<SearchableUserSelectProps> = ({
  onSelect,
  onRemove,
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
    {selectedUserId && (
      <Button
        className="mt-2"
        type="button"
        variant="destructive"
        size="sm"
        onClick={onRemove}
      >
        Unassign user
      </Button>
    )}
  </div>
);
