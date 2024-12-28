import { FC, useState } from "react";
import { getUserFilterBySearchQuery, useUsers } from "@/entities/users";
import { User } from "../domain.ts";

type UsersListSelectProps = {
  onSelect: (user: User) => void;
  selectedUserId?: string;
};

export const UsersListSelect: FC<UsersListSelectProps> = ({
  onSelect,
  selectedUserId,
}) => {
  const users = useUsers();

  const [searchQuery, setSearchQuery] = useState("");
  const filteredUsers = users.filter(getUserFilterBySearchQuery(searchQuery));

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const selectedUser = users.find((user) => user.id === selectedUserId);

  return (
    <div className="relative">
      <div
        className="border rounded p-2 cursor-pointer flex justify-between items-center"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span>{selectedUser ? selectedUser.name : "Select user"}</span>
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
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className={`p-2 cursor-pointer hover:bg-gray-100 ${
                  selectedUserId === user.id ? "bg-blue-50" : ""
                }`}
                onClick={() => {
                  onSelect(user);
                  setIsDropdownOpen(false);
                }}
              >
                <div className="font-medium">{user.name}</div>
                <div className="text-sm text-gray-600">{user.email}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
