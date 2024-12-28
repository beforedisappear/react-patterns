import { useEffect, useState } from "react";
import { useUpsertUser } from "@/entities/users";
import { User } from "../domain.ts";

export const UserFormModal = () => {
  const upsertUser = useUpsertUser();

  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const resetForm = () => {
    setEditingUser(null);
    setName("");
    setEmail("");
    setRole("");
  };

  const createUser = async () => {
    try {
      await upsertUser.createUser({ name, email, role });

      setIsModalOpen(false);
      resetForm();
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  const updateUser = async () => {
    if (!editingUser) return;
    try {
      await upsertUser.updateUser({
        id: editingUser.id,
        name,
        email,
        role,
      });

      setIsModalOpen(false);
      resetForm();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
      setRole(editingUser.role);
    } else {
      setName("");
      setEmail("");
      setRole("");
    }
  }, [editingUser]);

  if (!isModalOpen) {
    return null;
  }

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
              setIsModalOpen(false);
              resetForm();
            }}
          >
            Cancel
          </button>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={editingUser ? updateUser : createUser}
          >
            {editingUser ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};
