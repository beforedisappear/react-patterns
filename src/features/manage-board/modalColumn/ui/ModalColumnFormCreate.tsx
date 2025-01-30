import { ModalColumnFormBody } from "./ModalColumnFormBody";
import { useHandleSubmitCreate } from "../model/useHandleSubmitCreate";
import { useModalColumn } from "../model/useModalColumn";
import { Form } from "../../shared/Form";

type Props = {
  createColumn: (title: string) => Promise<void>;
};

export const ModalColumnFormCreate = ({ createColumn }: Props) => {
  const {
    toggleColumnModal,
    updateEditingColumn,
    columnTitle,
    updateColumnTitle,
  } = useModalColumn();
  const handleSubmit = useHandleSubmitCreate(createColumn);
  return (
    <Form handleSubmit={handleSubmit}>
      <ModalColumnFormBody
        title="create"
        toggleColumnModal={toggleColumnModal}
        updateEditingColumn={updateEditingColumn}
        columnTitle={columnTitle}
        updateColumnTitle={updateColumnTitle}
      />
    </Form>
  );
};
