import { ModalColumnFormBody } from "./ModalColumnFormBody";
import { useHandleSubmitCreate } from "../hooks/useHandleSubmitCreate";
import { useModalColumn } from "../hooks/useModalColumn";
import { Form } from "../../shared/Form";

type Props = {
  createColumn: (title: string) => Promise<void>;
};

export const ModalColumnFormCreate = ({ createColumn }: Props) => {
  const {
    setIsColumnModalOpen,
    setEditingColumn,
    columnTitle,
    setColumnTitle,
  } = useModalColumn();
  const handleSubmit = useHandleSubmitCreate(createColumn);
  return (
    <Form handleSubmit={handleSubmit}>
      <ModalColumnFormBody
        title="create"
        setIsColumnModalOpen={setIsColumnModalOpen}
        setEditingColumn={setEditingColumn}
        columnTitle={columnTitle}
        setColumnTitle={setColumnTitle}
      />
    </Form>
  );
};
