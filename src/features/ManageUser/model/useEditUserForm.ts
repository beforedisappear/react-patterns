import { useState, useEffect } from "react";
import type { User } from "@/kernel/user";

interface Props {
  editingUser: User | null;
}

export const useEditUserForm = ({ editingUser }: Props) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    setName(editingUser?.name || "");
    setEmail(editingUser?.email || "");
    setRole(editingUser?.role || "");
  }, [editingUser]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRole(e.target.value);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setRole("");
  };

  return {
    name,
    email,
    role,
    handleNameChange,
    handleEmailChange,
    handleRoleChange,
    resetForm,
  };
};
