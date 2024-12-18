import { FC } from "react";
import { Button } from "../../../shared/ui/button.tsx";

export const AddCardButton: FC<{ onClick: () => void }> = ({ onClick }) => (
  <Button
    onClick={onClick}
    variant={"flat-neutral"}
    size={"sm"}
    className="w-full text-left mt-2"
  >
    + Add Card
  </Button>
);
