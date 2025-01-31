import { useEffect, useState } from "react";
import { Card } from "../../../hooks/use-cards";

const DEFAULT_FORM_DATA = {
  columnId: "",
  description: "",
  title: "",
} as Omit<Card, "id" | "order">;

export const useFormCard = ({
  createCard,
  activeColumnId,
}: {
  activeColumnId: string | null;
  createCard: (
    columnId: Card["columnId"],
    card: Omit<Card, "id" | "order">,
  ) => void;
}) => {
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);

  useEffect(() => {
    resetCardForm(activeColumnId || "");
  }, [activeColumnId]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetCardForm = (activeColumnId = "") =>
    setFormData({ ...DEFAULT_FORM_DATA, columnId: activeColumnId });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const columnId = activeColumnId;

    if (!columnId) {
      return;
    }
    createCard(columnId, {
      title: formData.title,
      description: formData.description,
      columnId: null,
    });

    resetCardForm();
  };

  return {
    cardFormData: formData,
    handleCardSubmit: handleSubmit,
    handleInputCardChange: handleInputChange,
  };
};
