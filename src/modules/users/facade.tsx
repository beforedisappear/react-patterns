import { useState, useEffect } from "react";
import { globalEventEmmiter } from "@/interfaces/event-emmiter";
import { API_BASE_URL } from "@/shared/utils/constants";
import { Root } from "@/shared/ui/root";
import { HeaderLayout } from "@/shared/ui/header-layout";
import { HeaderActions } from "./components/header-actions";
import { HeaderSearch } from "./components/header-search";
import { UserTable } from "./components/user-table";
import { TableHeader } from "./components/table-header";
import { TableBody } from "./components/table-body";
import { type User, useUser } from "./hooks/use-user";
import { UserContent } from "./components/user-content";

interface UsersListSelectProps {
  onSelect: (user: User) => void;
  selectedUserId?: string;
}

export function UsersListSelect({
  onSelect,
  selectedUserId,
}: UsersListSelectProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const selectedUser = users.find((user) => user.id === selectedUserId);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
}

export function Facade() {
  const [searchQuery, setSearchQuery] = useState("");
  const handleUserSearch = (query: string) => setSearchQuery(query);

  const { filteredUsers, deleteUser } = useUser({
    searchQuery,
  });

  const handleCreateUserModalOpen = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "createUserModal",
  );
  const handleEditUserModalOpen = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "editUserModal",
  );

  return (
    <Root>
      <HeaderLayout
        headerSearch={
          <HeaderSearch searchQuery={searchQuery} onSearch={handleUserSearch} />
        }
        headerActions={
          <HeaderActions
            onCreateUser={handleCreateUserModalOpen}
            actionText="Add User"
          />
        }
      />

      <UserContent>
        <UserTable
          tableHeader={<TableHeader />}
          tableBody={
            <TableBody
              users={filteredUsers}
              onEditUser={handleEditUserModalOpen}
              onDeleteUser={deleteUser}
            />
          }
        />
      </UserContent>
    </Root>
  );
}
