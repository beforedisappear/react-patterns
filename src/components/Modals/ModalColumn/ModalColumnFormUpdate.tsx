import { Form } from "../../shared/Form";
import { ModalColumnFormBody } from "./ModalColumnFormBody";
import { useHandleSubmitUpdate } from "./useHandleSubmitUpdate";
import { useModalColumn } from "./useModalColumn";

type Props = {
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
};
export const ModalColumnFormUpdate = ({
  updateColumn,
}: Props) => {
  const { setIsColumnModalOpen, setEditingColumn, columnTitle, setColumnTitle } = useModalColumn()
  const handleSubmit = useHandleSubmitUpdate(updateColumn)
  return (
    <Form handleSubmit={handleSubmit}>
      <ModalColumnFormBody
        title="update"
        setIsColumnModalOpen={setIsColumnModalOpen}
        setEditingColumn={setEditingColumn}
        columnTitle={columnTitle}
        setColumnTitle={setColumnTitle}
      />
    </Form>
  );
};
