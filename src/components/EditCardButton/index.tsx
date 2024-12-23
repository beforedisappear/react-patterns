import { Card } from "../../types"

type Props = {
    card: Card // а зачем нам каждый раз прокидывать Card? не нужно, как убрать?
    onClick: (card: Card) => void 
}
export const EditCardButton = ({card, onClick}: Props) => {
    return (<button
        onClick={() => onClick(card)}
        className="text-gray-600 hover:text-gray-800 text-sm"
    >
        Edit
    </button>)
}

// () => handleEdit(card)