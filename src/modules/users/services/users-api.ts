import { API_BASE_URL } from "@/shared";
import { UsersApi } from "../hooks/users-api-context";

import type { User } from "@/interfaces/user-modal-events";

export const usersApi: UsersApi = {
  fetchUsers: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      return await response.json();
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  },
  createUser: async ({ name, email, role }: Omit<User, "id">) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role }),
      });
      return await response.json();
    } catch (error) {
      console.error("Error creating user:", error);
    }
  },
  updateUser: async ({ name, email, role, id }: User) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role }),
      });
      return await response.json();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  },
  deleteUser: async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: "DELETE",
      });
      return await response.json();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  },
};
