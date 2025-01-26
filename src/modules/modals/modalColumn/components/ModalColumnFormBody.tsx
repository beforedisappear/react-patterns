
import { Input } from "@/shared/ui/Input";
import { FormActions } from "../../shared/FormActions";
import { ColumnType } from "../../shared/types";
import { Button } from "@/shared/ui/button";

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
        <Button
          kind="Cancel"
          text="Cancel"
          handleClick={() => {
            toggleColumnModal(false);
            updateEditingColumn(null);
          }}
        />
        <Button kind="Submit" text={title} />
      </FormActions>
    </>
  );
};
