import { useState } from "react";

export function useModal() {
  const [modalState, setModalState] = useState<{ [key: string]: boolean }>({
    column: false,
    card: false,
  });

  const openModal = (modalName: string) =>
    setModalState((prev) => ({ ...prev, [modalName]: true }));
  const closeModal = (modalName: string) =>
    setModalState((prev) => ({ ...prev, [modalName]: false }));

  const checkIsModalOpen = (modalName: string) => modalState[modalName];

  return {
    checkIsModalOpen,
    openModal,
    closeModal,
  };
}
