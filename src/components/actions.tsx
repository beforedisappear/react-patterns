export function Actions({
  firstTitle,
  secondTitle,
  firstHandler,
  secondHandler,
  firstClass,
  secondClass,
}: {
  firstTitle: string;
  secondTitle: string;
  firstHandler: () => void;
  secondHandler?: () => void;
  firstClass?: string;
  secondClass?: string;
}) {
  return (
    <>
      <button
        type="button"
        onClick={firstHandler}
        className={firstClass}
      >
        {firstTitle}
      </button>
      <button
        type={secondHandler ? "button" : "submit"}
        onClick={secondHandler}
        className={secondClass}
      >
        {secondTitle}
      </button>
    </>
  );
}