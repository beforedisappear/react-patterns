type Props = {
    id: string
    onClick: (id: string) => void
}

export const DeleteCardButton = ({id, onClick}: Props ) => {
    return (<button
        onClick={() => onClick(id)}
        className="text-red-600 hover:text-red-800 text-sm"
    >
        Delete
    </button>)
}