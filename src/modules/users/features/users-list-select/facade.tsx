import { useState } from "react";
import { useUser, type User } from "../../hooks/use-user";
import { SelectButton } from "./components/select-button";
import { SelectDropdown } from "./components/select-dropdown";
import { DropdownSearch } from "./components/dropdown-search";
import { DropdownList } from "./components/dropdown-list";
import { SelectLayout } from "./components/select-layout";

export function Facade({
  onSelect,
  selectedUserId,
}: {
  onSelect: (user: User) => void;
  selectedUserId?: string;
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeDropdown = () => setIsDropdownOpen(false);

  const [searchQuery, setSearchQuery] = useState("");
  const handleSearchUser = (query: string) => setSearchQuery(query);

  const { filteredUsers } = useUser({ searchQuery });

  const selectedUser = filteredUsers.find((user) => user.id === selectedUserId);

  const handleSelectUser = (user: User) => {
    onSelect(user);
    closeDropdown();
  };

  return (
    <SelectLayout
      selectAction={
        <SelectButton
          onClick={toggleDropdown}
          selectedValue={selectedUser?.name || "Select user"}
          isOpen={isDropdownOpen}
        />
      }
      selectDropdown={
        <SelectDropdown
          isOpen={isDropdownOpen}
          dropdownSearch={
            <DropdownSearch
              searchQuery={searchQuery}
              onSearch={handleSearchUser}
            />
          }
          dropdownList={
            <DropdownList
              users={filteredUsers}
              onSelect={handleSelectUser}
              selectedUserId={selectedUserId}
            />
          }
        />
      }
    />
  );
}
