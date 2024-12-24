export function TodoAppSearch({
    onChange,
    value,
}: {
    value: string;
    onChange: (value: string) => void;
}) {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    return (
        <input
            type="text"
            placeholder="Search cards..."
            value={value}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
    );
}
