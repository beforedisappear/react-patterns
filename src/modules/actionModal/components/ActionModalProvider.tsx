import { useRef } from "react";
import { PropsWithChildren } from "react";
import { createStore, StoreApi } from "zustand";
import { ModalStore } from "../store/ModalStore";
import { ActionModalContext } from "../context/ActionModalContext";

export const ActionModalProvider: React.FC<PropsWithChildren> = ({
  children,
}) => {
  const storeRef = useRef<StoreApi<ModalStore> | null>(null);

  if (storeRef.current === null) {
    storeRef.current = createStore<ModalStore>()((set) => ({
      isOpen: false,
      setIsOpen: (isOpen) => set({ isOpen }),
    }));
  }

  return (
    <ActionModalContext.Provider value={storeRef.current}>
      {children}
    </ActionModalContext.Provider>
  );
};
