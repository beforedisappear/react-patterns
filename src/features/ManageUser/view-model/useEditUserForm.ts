import { useState } from "react";
import type { User } from "@/kernel/user";

interface Props {
  editingUser: User | null;
}

const initialFormValues = {
  name: "",
  email: "",
  role: "",
};

export const useEditUserForm = ({ editingUser }: Props) => {
  const [formValues, setFormValues] = useState({});

  const defaultFormValues = {
    name: editingUser?.name || "",
    email: editingUser?.email || "",
    role: editingUser?.role || "",
  };

  const formData = {
    ...initialFormValues,
    ...defaultFormValues,
    ...formValues,
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({ ...formValues, name: e.target.value });
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({ ...formValues, email: e.target.value });
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({ ...formValues, role: e.target.value });
  };

  const resetForm = () => {
    setFormValues({ ...initialFormValues, ...defaultFormValues });
  };

  const clearFormValues = () => {
    setFormValues({});
  };

  return {
    formData,
    handleNameChange,
    handleEmailChange,
    handleRoleChange,
    resetForm,
    clearFormValues,
  };
};
