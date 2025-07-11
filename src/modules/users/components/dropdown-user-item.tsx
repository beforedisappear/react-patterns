import {  FC } from "react";

import { usersFilters } from "@/modules/users";

import { useUsers } from "../hooks/use-users";
import { Dropdown } from "./dropdown";

import type { User } from "@/interfaces/user-modal-events";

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
            key={user.id}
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
