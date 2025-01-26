import { Form } from "../../shared/Form";
import { FormActions } from "../../shared/FormActions";
import { useHandleSubmitUpdate } from "../hooks/useHandleSubmitUpdate";
import { useModalCard } from "../hooks/useModalCard";
import { ColumnType } from "../../shared/types";
import { Button } from "@/shared/ui/button";
import { Dropdown } from "@/shared/ui/Dropdown";
import { TextArea } from "@/shared/ui/TextArea";
import { Input } from "@/shared/ui/Input";

type Props = {
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  columns: ColumnType[];
};

export const ModalCardFormUpdate = ({ updateCard, columns }: Props) => {
  const {
    toggleCardModal,
    updateEditingCard,
    updateActiveColumnId,
    updateCardTitle,
    updateCardDescription,
    updateCardColumnId,
    cardTitle,
    cardDescription,
    cardColumnId,
  } = useModalCard();
  const handleSubmit = useHandleSubmitUpdate(updateCard);
  return (
    <Form handleSubmit={handleSubmit}>
      <Input onChange={updateCardTitle} label="Title" value={cardTitle} />
      <TextArea
        label="Description"
        value={cardDescription}
        onChange={updateCardDescription}
      />
      <Dropdown
        options={columns}
        value={cardColumnId}
        handleSelect={updateCardColumnId}
        label="Column"
      />
      <FormActions>
        <Button
          kind="Cancel"
          text="Cancel"
          handleClick={() => {
            toggleCardModal(false);
            updateEditingCard(null);
            updateActiveColumnId(null);
          }}
        />
        <Button kind="Submit" text="Update" />
      </FormActions>
    </Form>
  );
};
