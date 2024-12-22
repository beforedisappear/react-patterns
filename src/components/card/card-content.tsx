import { Card, DragHandle } from "../../App";

export function CardContent({ card }: { card: Card }) {
  return (
    <div className="flex gap-2">
      <div className="cursor-grab active:cursor-grabbing mt-1">
        <DragHandle />
      </div>
      <div>
        <h3 className="font-medium">{card.title}</h3>
        <p className="text-sm text-gray-600">{card.description}</p>
      </div>
    </div>
  );
}
