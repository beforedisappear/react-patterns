import { useCardFormValues } from './use-form-values';

export const useAddCardForm = ({
  activeColumnId,
  createCard,
}: {
  activeColumnId: string | null;
  createCard?: (
    columnId: string,
    cardTitle: string,
    cardDescription: string
  ) => void;
}) => {
  const formState = useCardFormValues();

  const onAddCardSubmit = ({
    title,
    description,
  }: typeof formState.formData) => {
    if (!activeColumnId) return;
    createCard?.(activeColumnId, title, description);
    formState.dropForm();
  };

  return {
    onAddCardSubmit,
    ...formState,
  };
};
