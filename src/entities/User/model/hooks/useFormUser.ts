import { useEffect, useState } from "react";
import { useUsers } from "../store/store";

export function useFormUser() {
  const { editingUser, setEditingUser } = useUsers();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const resetForm = () => {
    setEditingUser(null);
    setName("");
    setEmail("");
    setRole("");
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

    console.log(editingUser);
  }, [editingUser]);

  return {
    name,
    setName,
    email,
    setEmail,
    role,
    resetForm,
    setRole,
  };
}
