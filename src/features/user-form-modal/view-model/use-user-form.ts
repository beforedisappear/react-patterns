import { ChangeEvent, useState } from "react";
import { UserFormData } from "../domain.ts";

export const useUserForm = (initialData: UserFormData) => {
  const [name, setName] = useState(initialData.name);
  const [email, setEmail] = useState(initialData.email);
  const [role, setRole] = useState(initialData.role);

  return {
    data: {
      name,
      email,
      role,
    },
    reset: () => {
      setName("");
      setEmail("");
      setRole("");
    },
    nameInputProps: {
      value: name,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setName(e.target.value),
    },
    emailInputProps: {
      value: email,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
    },
    roleInputProps: {
      value: role,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setRole(e.target.value),
    },
  };
};
