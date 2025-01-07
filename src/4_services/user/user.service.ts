import { TUser } from '@/kernel/user';

import { $api } from '@/shared/api';
export class UserService {
  static async getUsers() {
    const response = await $api.get<TUser[]>('users');
    return response.data;
  }

  static async deleteUser(id: string) {
    const response = await $api.delete<TUser>(`users/${id}`);
    return response.data;
  }

  static async createUser(user: Omit<TUser, 'id'>) {
    const response = await $api.post<TUser>('users', user);
    return response.data;
  }

  static async updateUser(user: TUser) {
    const response = await $api.put<TUser>(`users/${user.id}`, user);
    return response.data;
  }
}
