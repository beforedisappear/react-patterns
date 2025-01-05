import { ButtonCancel } from "../../shared/ButtonCancel";
import { ButtonSubmit } from "../ButtonSubmit";
import { Form } from "../../shared/Form";
import { FormActions } from "../../shared/FormActions";
import { Input } from "../../shared/Input";
import { TextArea } from "../../shared/TextArea";
import { useHandleSubmitCreate } from "./useHandleSubmitCreate";
import { useModalCard } from "./useModalCard";

type Props = {
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
};

export const ModalCardFormCreate = ({
  createCard,
}: Props) => {
  const {
    setIsCardModalOpen,
    setEditingCard,
    setActiveColumnId,
    setCardTitle,
    setCardDescription,
    cardTitle,
    cardDescription,
  } = useModalCard()
  const handleSubmit = useHandleSubmitCreate(createCard)
  return (
    <Form handleSubmit={handleSubmit}>
      <Input setCardTitle={setCardTitle} label="Title" value={cardTitle} />
      <TextArea label="Description" value={cardDescription} onChange={setCardDescription} />
      <FormActions>
        <ButtonCancel text="Cancel" handleClick={() => {
          setIsCardModalOpen(false);
          setEditingCard(null);
          setActiveColumnId(null);
        }} />
        <ButtonSubmit text="Create" />
      </FormActions>
    </Form>
  );
};
