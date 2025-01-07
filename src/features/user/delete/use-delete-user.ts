import { userApi } from "../../../services/user";

export const useDeleteUser = () => {
  return async (id: string, onSuccess?: () => void) => {
    try {
      await userApi.deleteUser(id);
      onSuccess?.();
    } catch (e) {
      console.error(e);
    }
  };
};
