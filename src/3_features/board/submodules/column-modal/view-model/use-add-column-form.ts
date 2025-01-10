import { useFormValues } from './use-form-values';

export const useAddColumnForm = ({
  createColumn,
}: {
  createColumn?: (columnTitle: string) => void;
}) => {
  const { columnTitle, dropForm, setColumnTitle } = useFormValues();

  const onSubmitCreateColumnForm = ({ columnTitle }: { columnTitle: string }) => {
    createColumn?.(columnTitle);
    dropForm();
  };

  return {
    onSubmitCreateColumnForm,
    setColumnTitle,
    dropForm,
    columnTitle,
  };
};
