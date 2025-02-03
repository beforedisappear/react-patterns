import { createContext, useContext } from "react";

export type Card = {
  id: string;
  title: string;
  description: string;
  columnId: string | null;
  order: number;
};

export type Column = {
  id: string;
  title: string;
  order: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export type GlobalModalContext = {
  openAddCardModal: (columnId: string) => void;
  openEditCardModal: (card: Card) => void;
  openAddColumnModal: () => void;
  openEditColumnModal: (column: Column) => void;
  openAddUserModal: () => void;
  openEditUserModal: (user: User) => void;
};

const globalModalContext = createContext<GlobalModalContext | null>(null);

export function useGlobalModalContext() {
  const context = useContext(globalModalContext);
  if (!context) {
    throw new Error(
      "useGlobalModalContext must be used within a GlobalModalProvider",
    );
  }
  return context;
}

export function GlobalModalProvider({
  children,
  globalModal,
}: {
  children: React.ReactNode;
  globalModal: GlobalModalContext;
}) {
  return (
    <globalModalContext.Provider value={globalModal}>
      {children}
    </globalModalContext.Provider>
  );
}
