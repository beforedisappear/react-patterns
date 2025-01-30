import { Form } from "../../shared/Form";
import { FormActions } from "../../shared/FormActions";
import { useHandleSubmitCreate } from "../model/useHandleSubmitCreate";
import { useModalCard } from "../model/useModalCard";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/Input";
import { TextArea } from "@/shared/ui/TextArea";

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
        <Button
          kind="Cancel"
          text="Cancel"
          handleClick={() => {
            toggleCardModal(false);
            updateEditingCard(null);
            updateActiveColumnId(null);
          }}
        />
        <Button kind="Submit" text="Create" />
      </FormActions>
    </Form>
  );
};
