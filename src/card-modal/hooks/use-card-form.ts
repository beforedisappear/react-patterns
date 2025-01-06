import { useEffect, useState } from "react";
import { Card } from "../../hooks/use-cards";

export function useCardForm({
  editingCard,
  activeColumnId,
  closeCardModal,
  createCard,
  updateCard,
}: {
  editingCard: Card | null;
  activeColumnId: string | null;
  closeCardModal: () => void;
  createCard: (columnId: string, title: string, description: string) => void;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => void;
}) {
  const [formData, setFormData] = useState<Record<string, string>>({
    cardTitle: "",
    cardDescription: "",
    cardColumnId: "",
  });

  useEffect(() => {
    if (editingCard) {
      setFormData({
        cardTitle: editingCard.title,
        cardDescription: editingCard.description,
        cardColumnId: editingCard.columnId ?? "",
      });
    } else {
      setFormData({
        cardTitle: "",
        cardDescription: "",
        cardColumnId: activeColumnId || "",
      });
    }
  }, [editingCard, activeColumnId]);

  type FormElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

  const handleChange = <T extends FormElement>(e: React.ChangeEvent<T>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const cardFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const columnId = editingCard ? formData.cardColumnId : activeColumnId;

    if (editingCard) {
      updateCard(
        editingCard.id,
        formData.cardTitle,
        formData.cardDescription,
        columnId === "" ? null : columnId,
        editingCard.order,
      );
    } else {
      if (!columnId) {
        return;
      }
      createCard(columnId, formData.cardTitle, formData.cardDescription);
    }

    closeCardModal();
    setFormData({
      cardTitle: "",
      cardDescription: "",
      cardColumnId: "",
    });
  };

  return {
    editingCard,
    formData,
    handleChange,
    cardFormSubmit,
  };
}
