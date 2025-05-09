export default function Search(
  {
    id,
    onSearch,
    placeHolder,
    className,
    columnSearchQueries
  }:
  {
    id: string;
    onSearch: (e:  React.ChangeEvent<HTMLInputElement>) => void;
    placeHolder: string;
    columnSearchQueries?: Record<string, string>;
    className: string;
  }) {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder={placeHolder}
        value={columnSearchQueries?.[id]}
        onChange={onSearch}
        className={className}
      />
    </div>
  );
}
