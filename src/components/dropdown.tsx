import { ReactNode, useState, FC } from "react";
import { User } from "../shared/types";
import { UserRow } from "./user-row";
import { useUsers } from "../hooks/use-users";
import { usersFilters } from "../shared/users-filters";

interface DropdownProps {
  title: string;
  renderDropdownItem: (onClick: () => void, searchQuery: string) => ReactNode;
}

export function Dropdown({ title, renderDropdownItem }: DropdownProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="relative">
      <div
        className="border rounded p-2 cursor-pointer flex justify-between items-center"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span>{title}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      {isDropdownOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border rounded shadow-lg">
          <input
            type="text"
            placeholder="Search users..."
            className="w-full p-2 border-b"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClick={(e) => e.stopPropagation()}
          />
          <div className="max-h-48 overflow-y-auto">
            {renderDropdownItem(() => setIsDropdownOpen(false), searchQuery)}
          </div>
        </div>
      )}
    </div>
  );
}

export const DropdownUserItem: FC<DropdownUserItemProps> = ({
  user,
  isSelected,
  onClick,
}) => (
  <div
    className={`p-2 cursor-pointer hover:bg-gray-100 ${
      isSelected ? "bg-blue-50" : ""
    }`}
    onClick={onClick}
  >
    <div className="font-medium">{user.name}</div>
    <div className="text-sm text-gray-600">{user.email}</div>
  </div>
);

type DropdownUserItemProps = {
  user: User;
  isSelected: boolean;
  onClick: () => void;
};

export const UsersListSelect: FC<UsersListSelectProps> = ({
  onSelect,
  selectedUserId,
}) => {
  const { users } = useUsers();

  const selectedUser = users.find((user) => user.id === selectedUserId);

  return (
    <Dropdown
      title={selectedUser ? selectedUser.name : "Select user"}
      renderDropdownItem={(closeDropdown, searchQuery) => {
        const { filteredUsers } = usersFilters(users, searchQuery);
        return filteredUsers.map((user) => (
          <DropdownUserItem
            user={user}
            onClick={() => {
              onSelect(user.id);
              closeDropdown();
            }}
            isSelected={selectedUserId === user.id}
          />
        ));
      }}
    />
  );
};

interface UsersListSelectProps {
  onSelect: (userId: User["id"]) => void;
  selectedUserId?: string;
}
