import React from "react";
import { useSearch } from "../hooks/use-search";

type UsersSearchContext = ReturnType<typeof useSearch>;

const usersSearchContext = React.createContext<UsersSearchContext | null>(null);

export const useUsersSearchContext = () => {
  const context = React.useContext(usersSearchContext);
  if (context === null) {
    throw new Error("useUsersSearch must be used within a UsersSearchProvider");
  }
  return context;
};

export const UsersSearchProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const value = useSearch();
  return (
    <usersSearchContext.Provider value={value}>
      {children}
    </usersSearchContext.Provider>
  );
};
