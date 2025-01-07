import { useEffect, useState } from "react";
import { Card } from "../../hooks/use-cards";

export type FormElement =
  | HTMLInputElement
  | HTMLTextAreaElement
  | HTMLSelectElement;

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
  const [formData, setFormData] = useState<Omit<Card, "id" | "order">>({
    title: "",
    description: "",
    columnId: "",
  });

  useEffect(() => {
    if (editingCard) {
      setFormData({
        title: editingCard.title,
        description: editingCard.description,
        columnId: editingCard.columnId ?? "",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        columnId: activeColumnId || "",
      });
    }
  }, [editingCard, activeColumnId]);

  const handleChange = <T extends FormElement>(e: React.ChangeEvent<T>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const cardFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const columnId = editingCard ? formData.columnId : activeColumnId;

    if (editingCard) {
      updateCard(
        editingCard.id,
        formData.title,
        formData.description,
        columnId === "" ? null : columnId,
        editingCard.order,
      );
    } else {
      if (!columnId) {
        return;
      }
      createCard(columnId, formData.title, formData.description);
    }

    closeCardModal();
    setFormData({
      title: "",
      description: "",
      columnId: "",
    });
  };

  const isEdit = editingCard !== null;

  return {
    isEdit,
    formData,
    handleChange,
    cardFormSubmit,
  };
}
