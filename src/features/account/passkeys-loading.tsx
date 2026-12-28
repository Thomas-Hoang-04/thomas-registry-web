const ROWS = [1, 2];

const bone = "inline-block h-3 max-w-full rounded-md bg-muted align-middle";

export function PasskeysLoading() {
  return (
    <ul aria-busy className="m-0 flex list-none flex-col gap-2 p-0">
      {ROWS.map((row) => (
        <li
          key={row}
          aria-hidden
          className="flex items-center gap-3 rounded-[12px] border border-row-line bg-row px-3.5 py-3"
        >
          <span className="size-9 rounded-lg bg-muted" />
          <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-0.5">
            <span>
              <span className={`${bone} w-36`} />
            </span>
            <span className="text-xs">
              <span className={`${bone} w-52`} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
