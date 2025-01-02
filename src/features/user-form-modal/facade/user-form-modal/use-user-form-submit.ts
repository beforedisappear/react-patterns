import { useUpsertUser } from "@/entities/users";

import { User, UserFormData } from "../../domain";

export const useUserFormSubmit = (editingUser: User | null) => {
  const { createUser, updateUser } = useUpsertUser();

  const submit = ({ name, email, role }: UserFormData) => {
    if (editingUser) {
      updateUser({ id: editingUser.id, name, email, role });
      return;
    }
    createUser({ name, email, role });
  };

  return submit;
};
