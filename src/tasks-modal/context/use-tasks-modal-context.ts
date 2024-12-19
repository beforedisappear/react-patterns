import { useContext } from "react";
import { TasksModalContext } from "./tasks-modal-context";

export function useTasksModalContext() {
  const context = useContext(TasksModalContext);

  if (!context) {
    throw new Error(
      "useTasksModalContext must be used within a TasksModalProvider",
    );
  }

  return context;
}
