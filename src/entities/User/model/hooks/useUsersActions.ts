import { useUsersApi } from "../provider/UsersApiContext";
import { useUsers } from "../store/store";
import { useModalStore } from "@/shared/ui/Modal";

export function useUsersActions() {
  const api = useUsersApi();
  const { users, setUsers, setEditingUser, editingUser } = useUsers();
  const { toggleModal } = useModalStore();

  const fetchUsers = async () => {
    const users = await api.fetchUsers();
    setUsers(users);
  };

  const createUser = async (name: string, email: string, role: string) => {
    const newUser = await api.createUser({
      name,
      email,
      role,
      id: crypto.randomUUID(),
    });

    setUsers([...users, newUser]);
    toggleModal("user");
  };

  const updateUser = async (name: string, email: string, role: string) => {
    if (!editingUser) return;

    const updatedUser = await api.updateUser({
      name,
      email,
      role,
      id: editingUser.id,
    });

    setUsers(
      users.map((user) => (user.id === editingUser.id ? updatedUser : user)),
    );
    toggleModal("user");
  };

  const deleteUser = async (id: string) => {
    await api.deleteUser(id);
    setUsers(users.filter((user) => user.id !== id));
  };

  return {
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    setEditingUser,
  };
}
