import { useState } from "react";
import { DefaultUser } from "../common/types";

export function useAddUserForm({
  createUser,
  closeModal,
}: {
  createUser: (user: DefaultUser) => Promise<void>;
  closeModal: () => void;
}) {
  const defaultUser: DefaultUser = {
    name: "",
    email: "",
    role: "",
  };

  const [user, setUser] = useState<DefaultUser>(defaultUser);

  const handleUserField = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await createUser(user);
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
