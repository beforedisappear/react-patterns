import { globalEventEmitter } from "@/kernel/events";

export function UsersHeaderActions() {
  const openAddUserModal = globalEventEmitter.bindEmit("openAddUserModal");
  return (
    <button
      className="bg-blue-500 text-white px-4 py-2 rounded"
      onClick={() => openAddUserModal()}
    >
      Add User
    </button>
  );
}
