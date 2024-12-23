import { DragHandle } from "../DragHandle";

// FIXME move types to separati file and fix imports
type Card = {
    id: string;
    columnId: string | null;
    title: string;
    description: string;
    order: number;
}

type Props = {
    card: Card
    deleteCardButton: React.ReactNode
    editCardButton: React.ReactNode
    dragHandle: React.ReactNode
    handleCardDragOver: (e: React.DragEvent, cardId?: string) => void
    handleCardDragStart: (e: React.DragEvent, card: Card) => void
    handleCardDrop: (e: React.DragEvent, targetColumnId: string, targetCardId?: string) => Promise<void>
    handleDragEnd: () => void
    columnId: string
    draggedCard: Card | null
    dragOverCardId: string | null
    // [key: string]: any
}

export const Card = ({ card, deleteCardButton, editCardButton, dragHandle, handleCardDragStart, handleCardDragOver, handleCardDrop, handleDragEnd, columnId, draggedCard, dragOverCardId }: Props) => {
    return (<div
        draggable
        onDragStart={(e) => handleCardDragStart(e, card)}
        onDragOver={(e) => handleCardDragOver(e, card.id)}
        onDrop={(e) => handleCardDrop(e, columnId, card.id)}
        onDragEnd={handleDragEnd}
        className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${draggedCard?.id === card.id ? "opacity-50" : ""
            } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
    >
        <div className="flex justify-between items-start">
            <div className="flex gap-2">
                <div className="cursor-grab active:cursor-grabbing mt-1">
                    {dragHandle}
                </div>
                <div>
                    <h3 className="font-medium">{card.title}</h3>
                    <p className="text-sm text-gray-600">
                        {card.description}
                    </p>
                </div>
            </div>
            <div className="flex gap-2">

                {editCardButton}
                {deleteCardButton}
            </div>
        </div>
    </div>)
}


// <div
//     key={card.id}
//     draggable
//     onDragStart={(e) => handleCardDragStart(e, card)}
//     onDragOver={(e) => handleCardDragOver(e, card.id)}
//     onDrop={(e) => handleCardDrop(e, column.id, card.id)}
//     onDragEnd={handleDragEnd}
//     className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${draggedCard?.id === card.id ? "opacity-50" : ""
//         } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
//     >
//     <div className="flex justify-between items-start">
//         <div className="flex gap-2">
//         <div className="cursor-grab active:cursor-grabbing mt-1">
//             <DragHandle />
//         </div>
//         <div>
//             <h3 className="font-medium">{card.title}</h3>
//             <p className="text-sm text-gray-600">
//             {card.description}
//             </p>
//         </div>
//         </div>
//         <div className="flex gap-2">
//         <button
//             onClick={() => {
//             setEditingCard(card);
//             setIsCardModalOpen(true);
//             }}
//             className="text-gray-600 hover:text-gray-800 text-sm"
//         >
//             Edit
//         </button>
//         <button
//             onClick={() => deleteCard(card.id)}
//             className="text-red-600 hover:text-red-800 text-sm"
//         >
//             Delete
//         </button>
//         </div>
//     </div>
//     </div>