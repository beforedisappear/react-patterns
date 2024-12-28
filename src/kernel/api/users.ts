import { apiClient } from "@/shared/api/client.ts";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

const USERS_ENDPOINT = "/users";

export const getApiUsers = (): Promise<User[]> => apiClient.get(USERS_ENDPOINT);

export const postApiUser = (createUserDto: {
  name: string;
  email: string;
  role: string;
}): Promise<User> => apiClient.post(USERS_ENDPOINT, createUserDto);

export const putApiUser = (
  userId: string,
  updateUserDto: {
    name: string;
    email: string;
    role: string;
  },
): Promise<User> => apiClient.put(`${USERS_ENDPOINT}/${userId}`, updateUserDto);

export const deleteApiUser = (userId: string): Promise<void> =>
  apiClient.delete(`${USERS_ENDPOINT}/${userId}`);
