export function UsersHeaderActions({ onAddUser }: { onAddUser: () => void }) {
  return (
    <button
      className="bg-blue-500 text-white px-4 py-2 rounded"
      onClick={onAddUser}
    >
      Add User
    </button>
  );
}
