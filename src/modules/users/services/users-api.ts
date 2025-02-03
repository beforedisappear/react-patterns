import { UsersApi } from "../components/users-api-context";
import { User } from "../types";

const USERS_URL = "http://localhost:3001/users";

export const usersApi: UsersApi = {
  fetchUsers: async () => {
    try {
      const response = await fetch(USERS_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  },
  createUser: async (user: User) => {
    try {
      const response = await fetch(USERS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      if (!response.ok) {
        throw new Error("Failed to create user");
      }
    } catch (error) {
      console.error("Error creating user:", error);
    }
  },

  updateUser: async (user: User) => {
    try {
      const response = await fetch(`${USERS_URL}/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      if (!response.ok) {
        throw new Error("Failed to update user");
      }
    } catch (error) {
      console.error("Error updating user:", error);
    }
  },
  deleteUser: async (id: string) => {
    try {
      const response = await fetch(`${USERS_URL}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete user");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  },
};
