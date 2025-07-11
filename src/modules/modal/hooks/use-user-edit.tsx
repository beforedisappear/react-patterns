import { useCallback, useEffect, useState } from "react";

import type { User } from "@/interfaces/user-modal-events";

export function useUserEdit() {
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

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

  const resetForm = useCallback(() => {
    setEditingUser(null);
    setName("");
    setEmail("");
    setRole("");
  }, [setName, setEmail, setRole]);

  return {
    editingUser,
    setEditingUser,
    name,
    setName,
    email,
    setEmail,
    role,
    setRole,
    resetForm,
  };
}
