import { type User } from "../../../hooks/use-user";

export function DropdownList({
  users,
  onSelect,
  selectedUserId,
}: {
  users: User[];
  onSelect: (user: User) => void;
  selectedUserId?: string;
}) {
  return (
    <div className="max-h-48 overflow-y-auto">
      {users.map((user) => (
        <div
          key={user.id}
          className={`p-2 cursor-pointer hover:bg-gray-100 ${
            selectedUserId === user.id ? "bg-blue-50" : ""
          }`}
          onClick={() => onSelect(user)}
        >
          <div className="font-medium">{user.name}</div>
          <div className="text-sm text-gray-600">{user.email}</div>
        </div>
      ))}
    </div>
  );
}
