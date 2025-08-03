import { userListApi } from "../api/userList.api";
import { UserListContextApi } from "../model/UserListContextApi";
import { UserModalProvider } from "@/modules/userModal";

interface UserListLayoutProps {
  children: React.ReactNode;
}

export function UserListLayout({ children }: UserListLayoutProps) {
  return (
    <UserListContextApi.Provider value={userListApi}>
      <UserModalProvider>{children}</UserModalProvider>
    </UserListContextApi.Provider>
  );
}
