import { useModalStore } from "@/shared/ui/Modal";
import { useFormUser } from "../model/hooks/useFormUser";
import { useUsersActions } from "../model/hooks/useUsersActions";
import { useUsers } from "../model/store/store";

export const UserForm = () => {
  const { toggleModal } = useModalStore();
  const { name, setName, email, setEmail, role, setRole, resetForm } =
    useFormUser();
  const { editingUser } = useUsers();
  const { createUser, updateUser } = useUsersActions();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-xl mb-4">
          {editingUser ? "Edit User" : "Add User"}
        </h2>
        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 mb-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          placeholder="Role"
          className="w-full p-2 mb-4 border rounded"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button
            className="bg-gray-500 text-white px-4 py-2 rounded"
            onClick={() => {
              resetForm();
              toggleModal("user");
            }}
          >
            Cancel
          </button>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={
              editingUser
                ? () => updateUser(name, email, role)
                : () => createUser(name, email, role)
            }
          >
            {editingUser ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};
