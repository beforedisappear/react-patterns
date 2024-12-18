import { ReactNode } from "react";
import { Card } from "../App";

interface Props {
  card: Card;
  dragHandle: ReactNode;
  actions: ReactNode;
}

export const TaskCard = ({ card, dragHandle, actions }: Props) => {
  return (
    <>
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            {dragHandle}
          </div>
        </div>
        <h3 className="font-medium">{card.title}</h3>
        <p className="text-sm text-gray-600">{card.description}</p>
      </div>
      <div className="flex gap-2">{actions}</div>
    </>
  );
};
