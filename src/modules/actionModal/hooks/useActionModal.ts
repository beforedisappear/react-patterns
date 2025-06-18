import { useCallback, useContext, useEffect } from "react";
import { ActionModalContext } from "../context/ActionModalContext";
import { useStore } from "zustand";
import { ModalStore } from "../store/ModalStore";

const useActionModalStore = <T extends keyof ModalStore>(
  selector: (state: ModalStore) => ModalStore[T],
): ModalStore[T] => {
  const store = useContext(ActionModalContext);

  if (store === null) {
    throw new Error("Missing StoreProvider");
  }

  return useStore(store, selector);
};

export const useActionModal = (
  listener: (
    isOpen: boolean,
    openModal: () => void,
    closeModal: () => void,
  ) => void = () => {},
) => {
  const isOpen = useActionModalStore<"isOpen">((state) => state.isOpen);
  const setIsOpen = useActionModalStore<"setIsOpen">(
    (state) => state.setIsOpen,
  );

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, [setIsOpen]);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, [setIsOpen]);

  useEffect(() => {
    if (listener) {
      listener(isOpen, openModal, closeModal);
    }
  }, [closeModal, isOpen, listener, openModal]);

  return { isOpen, openModal, closeModal };
};
