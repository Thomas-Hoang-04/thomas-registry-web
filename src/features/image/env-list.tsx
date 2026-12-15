import { Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CodePill, CodeWords, PILL_WRAP } from "@/components/ui/code-pill";
import { isSecret, masked } from "./env";

export function EnvList({ env }: { env: string[] }) {
  const t = useTranslations("image.envValue");
  const [shown, setShown] = useState(new Set<string>());
  const secrets = env.filter(isSecret);
  const allShown = secrets.every((line) => shown.has(line));

  function toggle(line: string) {
    setShown((prev) =>
      prev.has(line)
        ? new Set([...prev].filter((other) => other !== line))
        : new Set([...prev, line]),
    );
  }

  return (
    <div className="flex flex-col items-start gap-1">
      {env.map((line) =>
        isSecret(line) ? (
          <span
            key={line}
            className="inline-flex max-w-full items-center gap-1"
          >
            <CodePill className={PILL_WRAP}>
              <CodeWords>{shown.has(line) ? line : masked(line)}</CodeWords>
            </CodePill>
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              aria-label={shown.has(line) ? t("hide") : t("show")}
              onClick={() => toggle(line)}
            >
              {shown.has(line) ? <EyeOff /> : <Eye />}
            </Button>
          </span>
        ) : (
          <CodePill key={line} className={PILL_WRAP}>
            <CodeWords>{line}</CodeWords>
          </CodePill>
        ),
      )}
      {secrets.length > 0 && (
        <Button
          variant="ghost"
          size="sm"
          className="px-1.5"
          onClick={() => setShown(new Set(allShown ? [] : secrets))}
        >
          {allShown ? t("hideAll") : t("showAll")}
        </Button>
      )}
    </div>
  );
}
