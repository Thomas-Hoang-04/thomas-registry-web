import { CodePill } from "@/components/ui/code-pill";

export function ProtectPills({ patterns }: { patterns: string[] }) {
  return (
    <span className="inline-flex flex-wrap gap-1.5">
      {patterns.map((pattern) => (
        <CodePill key={pattern}>{pattern}</CodePill>
      ))}
    </span>
  );
}
