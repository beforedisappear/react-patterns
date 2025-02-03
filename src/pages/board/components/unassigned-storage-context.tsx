import React, { createContext, useContext } from "react";
import { useUnassignedStorage } from "../hooks/use-unassigned-storage";

export type UnassignedStorage = ReturnType<typeof useUnassignedStorage>;

export const unassignedStorageContext = createContext<UnassignedStorage | null>(
  null,
);

export const useUnassignedStorageContext = () => {
  const context = useContext(unassignedStorageContext);
  if (!context) {
    throw new Error(
      "useUnassignedStorage must be used within a UnassignedStorageProvider",
    );
  }

  return context;
};

export const UnassignedStorageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const value = useUnassignedStorage();
  return (
    <unassignedStorageContext.Provider value={value}>
      {children}
    </unassignedStorageContext.Provider>
  );
};
