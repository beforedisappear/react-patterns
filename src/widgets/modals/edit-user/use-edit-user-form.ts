import { useEffect, useState } from "react";
import { DefaultUser, User } from "../common/types";

export function useEditUserForm({
  editingUser,
  updateUser,
  closeModal,
}: {
  editingUser: User | null;
  updateUser: (user: User) => Promise<void>;
  closeModal: () => void;
}) {
  const defaultUser: DefaultUser = {
    name: "",
    email: "",
    role: "",
  };

  const [user, setUser] = useState<User | DefaultUser>(defaultUser);

  useEffect(() => {
    if (editingUser) {
      setUser(editingUser);
    }
  }, [editingUser]);

  const handleUserField = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await updateUser(user as User);
    resetUser();
    closeModal();
  };

  const resetUser = () => {
    setUser(defaultUser);
  };

  return {
    user,
    handleUserField,
    handleSubmit,
  };
}
