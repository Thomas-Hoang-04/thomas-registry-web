export function Meter({ percent, label }: { percent: number; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="h-1.5 overflow-hidden rounded-full bg-muted"
    >
      <div
        className="h-full rounded-full bg-primary"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
