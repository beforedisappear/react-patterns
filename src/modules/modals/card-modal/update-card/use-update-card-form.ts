import { useEffect } from "react";
import { type Card } from "../../shared/types";
import { useFormData } from "../common/use-form-data";

export type FormElement =
  | HTMLInputElement
  | HTMLTextAreaElement
  | HTMLSelectElement;

export function useUpdateCardForm({
  editingCard,
  updateCard,
  onSubmit,
}: {
  editingCard: Card;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  onSubmit?: () => void;
}) {
  const { formData, setFormData, handleChange, resetFormData } = useFormData();

  useEffect(() => {
    if (editingCard) {
      setFormData({
        title: editingCard.title,
        description: editingCard.description,
        columnId: editingCard.columnId ?? "",
      });
    } else {
      resetFormData();
    }
  }, [editingCard]);

  const cardFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCard(
      editingCard.id,
      formData.title,
      formData.description,
      formData.columnId === "" ? null : formData.columnId,
      editingCard.order,
    ).finally(() => {
      resetFormData();
      onSubmit?.();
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
