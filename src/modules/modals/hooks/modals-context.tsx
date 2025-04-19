import { createContext, useContext } from "react";
import { Card } from "../../../modules/card";
import { Column } from "@/modules/column";

export interface ModalsService {
  activeColumnId: string | null;
  isCreateCardModalOpen: boolean;
  openCreateCardModal: (columnId: string) => void;
  closeCreateCardModal: () => void;

  editingCard: Card | null;
  isEditCardModalOpen: boolean;
  openEditCardModal: (card: Card) => void;
  closeEditCardModal: () => void;

  isCreateColumnModalOpen: boolean;
  openCreateColumnModal: () => void;
  closeCreateColumnModal: () => void;

  editingColumn: Column | null;
  isEditColumnModalOpen: boolean;
  openEditColumnModal: (column: Column) => void;
  closeEditColumnModal: () => void;
}

export const modalsContext = createContext<ModalsService | null>(null);

export const useModalsContext = () => {
  const context = useContext(modalsContext);
  if (!context) {
    throw new Error("useModalsContext must be used within a ModalsProvider");
  }
  return context;
};

export const ModalsProvider = ({
  children,
  value,
}: {
  children: React.ReactNode;
  value: ModalsService;
}) => {
  return (
    <modalsContext.Provider value={value}>{children}</modalsContext.Provider>
  );
};
