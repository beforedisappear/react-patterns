import { useContext } from "react";
import { UserListContextApi } from "../model/UserListContextApi";

export const useUserListApi = () => {
  const context = useContext(UserListContextApi);

  if (!context) {
    throw new Error("useUserListApi must be used within a UserListContextApi");
  }

  return context;
};
