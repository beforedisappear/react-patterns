import { ButtonCancel } from "../../shared/ButtonCancel";
import { FormActions } from "../../shared/FormActions";
import { Input } from "../../shared/Input";
import { ButtonSubmit } from "../../shared/ButtonSubmit";

interface Column {
  id: string;
  title: string;
  order: number;
}

type Props = {
  title: string;
  setIsColumnModalOpen: (value: boolean) => void;
  setEditingColumn: (value: Column | null) => void;
  columnTitle: string;
  setColumnTitle: (value: string) => void;
};

export const ModalColumnFormBody = ({
  title,
  setIsColumnModalOpen,
  setEditingColumn,
  columnTitle,
  setColumnTitle,
}: Props) => {
  return (
    <>
      <Input setCardTitle={setColumnTitle} label="Title" value={columnTitle} />
      <FormActions>
        <ButtonCancel
          text="Cancel"
          handleClick={() => {
            setIsColumnModalOpen(false);
            setEditingColumn(null);
          }}
        />
        <ButtonSubmit text={title} />
      </FormActions>
    </>
  );
};
