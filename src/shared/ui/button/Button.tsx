import { ButtonCancel } from "./ButtonCancel";
import { ButtonClose } from "./ButtonClose";
import { ButtonSubmit } from "./ButtonSubmit";

type Props = {
  text: string;
  kind: "Cancel" | "Close" | "Submit";
  handleClick?: () => void;
};

const buttonComponents = {
  Cancel: ButtonCancel,
  Close: ButtonClose,
  Submit: ButtonSubmit,
};

export const Button = ({ text, handleClick, kind }: Props) => {
  const ButtonComponent = buttonComponents[kind];

  return (
    <ButtonComponent text={text} handleClick={handleClick} />
  );
};
