type Props = {
    id: string;
    onClick: (id:string) => void
}
export const AddCardButton = ({id, onClick}: Props) => {
    return (<button
        onClick={() => {
            onClick(id)
        }}
        className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
    >
        + Add Card
    </button>)
}