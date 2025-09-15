import {
  UserListApiContext,
  UserListContextApiType,
} from "./UserListApiContext";

export function UserListApiProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: UserListContextApiType;
}) {
  return (
    <UserListApiContext.Provider value={value}>
      {children}
    </UserListApiContext.Provider>
  );
}
