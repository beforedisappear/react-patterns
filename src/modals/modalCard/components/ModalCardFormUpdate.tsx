import { ButtonCancel } from "../../shared/ButtonCancel";
import Dropdown from "../../shared/Dropdown";
import { Form } from "../../shared/Form";
import { FormActions } from "../../shared/FormActions";
import { Input } from "../../shared/Input";
import { TextArea } from "../../shared/TextArea";
import { ButtonSubmit } from "../../shared/ButtonSubmit";
import { useHandleSubmitUpdate } from "../hooks/useHandleSubmitUpdate";
import { useModalCard } from "../hooks/useModalCard";

interface Column {
  id: string;
  title: string;
  order: number;
}

type Props = {
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  columns: Column[];
};

export const ModalCardFormUpdate = ({ updateCard, columns }: Props) => {
  const {
    setIsCardModalOpen,
    setEditingCard,
    setActiveColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    cardTitle,
    cardDescription,
    cardColumnId,
  } = useModalCard();
  const handleSubmit = useHandleSubmitUpdate(updateCard);
  return (
    <Form handleSubmit={handleSubmit}>
      <Input setCardTitle={setCardTitle} label="Title" value={cardTitle} />
      <TextArea
        label="Description"
        value={cardDescription}
        onChange={setCardDescription}
      />
      <Dropdown
        options={columns}
        value={cardColumnId}
        handleSelect={setCardColumnId}
        label="Column"
      />
      <FormActions>
        <ButtonCancel
          text="Cancel"
          handleClick={() => {
            setIsCardModalOpen(false);
            setEditingCard(null);
            setActiveColumnId(null);
          }}
        />
        <ButtonSubmit text="Update" />
      </FormActions>
    </Form>
  );
};
