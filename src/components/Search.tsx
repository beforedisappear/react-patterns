export default function Search(
  {
    id,
    onSearch,
    placeHolder,
    className,
  }:
  {
    id: string;
    onSearch: (e:  React.ChangeEvent<HTMLInputElement>, id: string) => void
    placeHolder: string;
    className: string;
  }) {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder={placeHolder}
        value={id}
        onChange={(e) => onSearch(e, id)}
        className={className}
      />
    </div>
  );
}