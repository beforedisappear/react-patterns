import { ReactNode, useState } from "react";
import { TasksModalContext, TasksModalType } from "./tasks-modal-context";

export function TasksModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState<{ [key in TasksModalType]: boolean }>({
    createColumn: false,
    createCard: false,
    updateColumn: false,
    updateCard: false,
  });

  const onToggleModal = ({
    isOpen,
    modal,
  }: {
    isOpen: boolean;
    modal: string;
  }) => {
    setIsOpen((prev) => {
      const updatedState = Object.keys(prev).reduce(
        (acc, key) => {
          if (key === modal) {
            acc[key as TasksModalType] = isOpen;
          } else {
            acc[key as TasksModalType] = false;
          }
          return acc;
        },
        {} as { [key in TasksModalType]: boolean },
      );

      return updatedState;
    });
  };

  return (
    <TasksModalContext.Provider value={{ isOpen, onToggleModal }}>
      {children}
    </TasksModalContext.Provider>
  );
}
