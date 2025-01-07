import { api } from "../../shared/api/api.ts";
import { User } from "./types.ts";

const getUsers = () => {
  return api.get<User[]>("/users");
};

const createUser = (createUserBody: Omit<User, "id">) => {
  return api.post("/users", createUserBody);
};

const updateUser = (updateUserBody: User) => {
  return api.put(`/users/${updateUserBody.id}`, updateUserBody);
};

const deleteUser = (id: string) => {
  return api.delete(`/users/${id}`);
};

export const userApi = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} as const;
