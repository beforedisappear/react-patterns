import { createContext } from "react";

export type TasksModalType =
  | "createColumn"
  | "createCard"
  | "updateColumn"
  | "updateCard";

interface ITasksModalContext {
  isOpen: {
    [key in TasksModalType]: boolean;
  };
  onToggleModal: ({
    isOpen,
    modal,
  }: {
    isOpen: boolean;
    modal: TasksModalType;
  }) => void;
}

export const TasksModalContext = createContext<ITasksModalContext>({
  isOpen: {
    createColumn: false,
    createCard: false,
    updateColumn: false,
    updateCard: false,
  },
  onToggleModal: () => {},
});
