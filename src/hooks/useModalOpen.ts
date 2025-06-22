import { useEffect, useState } from "react";
import { ICard, IColumn } from "../App.tsx";
import { ModalTypes } from "../components/modal/types.ts";

const useModalOpen = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalType, setModalType] = useState<ModalTypes | null>(null);

  const [editingColumn, setEditingColumn] = useState<IColumn | null>(null)
  const [editingCard, setEditingCard] = useState<ICard | null>(null);

  const cardColumnIdState = useState<string>("");
  const [cardColumnId, setCardColumnId] = cardColumnIdState;

  const activeColumnIdState = useState<string | null>(null);
  const [activeColumnId, setActiveColumnId] = activeColumnIdState;

  const onModalClose = () => {
    setEditingColumn(null)
    setIsModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
    setCardColumnId("");
  }

  const onModalOpen = (
    { card, column, columnId, modalType }:
    { card?: ICard, column?: IColumn, columnId?: string, modalType: ModalTypes }
  ) => {
    if (card) setEditingCard(card);
    if (column) setEditingColumn(column);
    if (columnId) setActiveColumnId(columnId || '');

    setModalType(modalType);

    setIsModalOpen(true);
  }

  useEffect(() => {
    setCardColumnId(activeColumnId || "");
  }, [activeColumnId]);

  useEffect(() => {
    if (editingCard) {
      setCardColumnId(editingCard.columnId ?? "");
    }
  }, [editingCard, activeColumnId]);

  return {
    isModalOpen, editingCard,
    editingColumn, cardColumnId,
    activeColumnId, onModalClose,
    onModalOpen, modalType,
  };
}

export default useModalOpen;