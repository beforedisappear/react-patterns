type Props<T> = {
    param: T
    onClick: (param: T) => void
    className?: string
    text: string
}
export const Button = <T,>({ param, onClick, className, text }: Props<T>) => {
    return (<button
        onClick={() => onClick(param)}
        className={className || ''}
    >
        {text}
    </button>)
}

// () => handleEdit(card)
// "text-gray-600 hover:text-gray-800 text-sm"