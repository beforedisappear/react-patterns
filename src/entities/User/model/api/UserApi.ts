import { API_BASE_URL } from "@/kernel/const";
import { IUsersApi } from "../provider/UsersApiContext";

export const UsersApi: IUsersApi = {
  fetchUsers: async () => {
    const response = await fetch(`${API_BASE_URL}/users`);

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    return response.json();
  },
  createUser: async (newUser) => {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    if (!response.ok) {
      throw new Error("Failed to create user");
    }

    return response.json();
  },
  updateUser: async (updatingUser) => {
    const response = await fetch(`${API_BASE_URL}/users/${updatingUser.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatingUser),
    });

    if (!response.ok) {
      throw new Error("Failed to update user");
    }

    return response.json();
  },
  deleteUser: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to remove user");
    }

    return response.json();
  },
};
