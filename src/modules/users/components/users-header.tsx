export function UsersHeader({
  q,
  onChangeQ,
  onAddUser,
}: {
  q: string;
  onChangeQ: (query: string) => void;
  onAddUser: () => void;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <input
        type="text"
        placeholder="Search users..."
        className="p-2 border rounded"
        value={q}
        onChange={(e) => onChangeQ(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={onAddUser}
      >
        Add User
      </button>
    </div>
  );
}
