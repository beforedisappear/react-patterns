import { ButtonCancel } from "../../shared/ButtonCancel";
import { Form } from "../../shared/Form";
import { FormActions } from "../../shared/FormActions";
import { Input } from "../../shared/Input";
import { TextArea } from "../../shared/TextArea";
import { ButtonSubmit } from "../../shared/ButtonSubmit";
import { useHandleSubmitCreate } from "../hooks/useHandleSubmitCreate";
import { useModalCard } from "../hooks/useModalCard";

type Props = {
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
};

export const ModalCardFormCreate = ({ createCard }: Props) => {
  const {
    toggleCardModal,
    updateEditingCard,
    updateActiveColumnId,
    updateCardTitle,
    updateCardDescription,
    cardTitle,
    cardDescription,
  } = useModalCard();
  const handleSubmit = useHandleSubmitCreate(createCard);
  return (
    <Form handleSubmit={handleSubmit}>
      <Input onChange={updateCardTitle} label="Title" value={cardTitle} />
      <TextArea
        label="Description"
        value={cardDescription}
        onChange={updateCardDescription}
      />
      <FormActions>
        <ButtonCancel
          text="Cancel"
          handleClick={() => {
            toggleCardModal(false);
            updateEditingCard(null);
            updateActiveColumnId(null);
          }}
        />
        <ButtonSubmit text="Create" />
      </FormActions>
    </Form>
  );
};
