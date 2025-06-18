import { PropsWithChildren, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ModalsProvider } from "./components/ModalsProvider.tsx";
import { EditCardModal } from "./modules/editCardModal/EditCardModal.tsx";
import { EditColumnModal } from "./modules/editColumnModal/EditColumnModal.tsx";
import { AddCardModal } from "./modules/addCardModal/AddCardModal.tsx";
import { AddColumnModal } from "./modules/addColumnModal/AddColumnModal.tsx";
import { Card, Column } from "./interfaces/index.ts";
import { useAddCardModal } from "./modules/addCardModal/useAddCardModal.ts";
import { useAddColumnModal } from "./modules/addColumnModal/useAddColumnModal.ts";
import { useEditColumnModal } from "./modules/editColumnModal/useEditColumnModal.ts";
import { useEditCardModal } from "./modules/editCardModal/useEditCardModal.ts";

const GlobalProviders = ({ children }: PropsWithChildren) => {
  const { editCard } = useEditCardModal();
  const { addCard } = useAddCardModal();
  const { editColumn } = useEditColumnModal();
  const { addColumn } = useAddColumnModal();

  const modals = {
    editCard: {
      action: editCard,
      render: (onUpdate: (card: Card) => void, columns: Column[]) => (
        <EditCardModal onUpdate={onUpdate} columns={columns} />
      ),
    },
    editColumn: {
      action: editColumn,
      render: (onUpdateColumn: (column: Column) => void) => (
        <EditColumnModal onUpdateColumn={onUpdateColumn} />
      ),
    },
    addCard: {
      action: addCard,
      render: (
        onAddCard: (
          card: Pick<Card, "title" | "description"> & {
            columnId: Card["columnId"];
          },
        ) => void,
      ) => <AddCardModal onAddCard={onAddCard} />,
    },
    addColumn: {
      action: addColumn,
      render: (onAddColumn: (column: Omit<Column, "id">) => void) => (
        <AddColumnModal onAddColumn={onAddColumn} />
      ),
    },
  };

  return <ModalsProvider modals={modals}>{children}</ModalsProvider>;
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GlobalProviders>
      <App />
    </GlobalProviders>
  </StrictMode>,
);
