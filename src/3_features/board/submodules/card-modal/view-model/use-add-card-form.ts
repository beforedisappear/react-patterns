import { useCardFormValues } from './use-form-values';

export const useAddCardForm = ({
  activeColumnId,
  createCard,
}: {
  activeColumnId: string | null;
  createCard?: (
    columnId: string,
    cardTitle: string,
    cardDescription: string,
    workerId?: string
  ) => void;
}) => {
  const formState = useCardFormValues();

  const onAddCardSubmit = ({ title, description, workerId }: typeof formState.formData) => {
    if (!activeColumnId) return;
    createCard?.(activeColumnId, title ?? '', description ?? '', workerId);
    formState.dropForm();
  };

  return {
    onAddCardSubmit,
    ...formState,
  };
};
