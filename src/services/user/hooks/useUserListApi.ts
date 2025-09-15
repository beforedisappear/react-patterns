import { useContext } from "react";
import { UserListApiContext } from "../context/UserListApiContext";

export const useUserListApi = () => {
  const context = useContext(UserListApiContext);

  if (!context) {
    throw new Error("useUserListApi must be used within a UserListContextApi");
  }

  return context;
};
