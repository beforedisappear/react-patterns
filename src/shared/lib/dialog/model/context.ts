import React, { createContext, useContext } from "react";

export type DialogParams<T extends object> = {
  itemLabel: React.ReactNode;
  mode: "Create" | "Update";
  initialData?: DialogData<T>;
};
export type DialogData<T extends object> = T;

export type DialogContextType<T extends object> = {
  params?: DialogParams<T>;
  isOpen: boolean;
  openDialog: (
    params: DialogParams<T>,
    throwOnCancel?: boolean,
  ) => Promise<DialogData<T>>;
  setDialogData: <K extends keyof T>(key: K, value: T[K]) => void;
  data: DialogData<T>;
  submit: () => void;
  cancel: () => void;
};

export const DialogContext = createContext<DialogContextType<any> | undefined>(
  undefined,
);

export const useDialog = <T extends object>() => {
  const context = useContext(
    DialogContext as React.Context<DialogContextType<T>>,
  );
  if (!context) {
    throw new Error("useDialog must be used within a DialogProvider");
  }
  return context;
};
