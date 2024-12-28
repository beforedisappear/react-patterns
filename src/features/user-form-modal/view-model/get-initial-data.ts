import { UserFormData, User } from "../domain.ts";

export const getInitialData = (editingUser: User | null): UserFormData =>
  editingUser
    ? {
        name: editingUser.name,
        email: editingUser.email,
        role: editingUser.role,
      }
    : { name: "", email: "", role: "" };
