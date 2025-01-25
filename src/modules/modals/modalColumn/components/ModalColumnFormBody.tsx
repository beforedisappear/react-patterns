import { ButtonCancel } from "../../shared/ButtonCancel";
import { FormActions } from "../../shared/FormActions";
import { Input } from "../../shared/Input";
import { ButtonSubmit } from "../../shared/ButtonSubmit";
import { ColumnType } from "../../shared/types";

type Props = {
  title: string;
  toggleColumnModal: (value: boolean) => void;
  updateEditingColumn: (value: ColumnType | null) => void;
  columnTitle: string;
  updateColumnTitle: (value: string) => void;
};

export const ModalColumnFormBody = ({
  title,
  toggleColumnModal,
  updateEditingColumn,
  columnTitle,
  updateColumnTitle,
}: Props) => {
  return (
    <>
      <Input onChange={updateColumnTitle} label="Title" value={columnTitle} />
      <FormActions>
        <ButtonCancel
          text="Cancel"
          handleClick={() => {
            toggleColumnModal(false);
            updateEditingColumn(null);
          }}
        />
        <ButtonSubmit text={title} />
      </FormActions>
    </>
  );
};
