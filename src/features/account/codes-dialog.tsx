import { Check, Copy, Download, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

const CODES_FILE = "thomas-hub-recovery-codes.txt";
const COPIED_MS = 2000;

const keepOpen = () => undefined;

function codesText(codes: string[]) {
  return `${codes.join("\n")}\n`;
}

function download(codes: string[]) {
  const url = URL.createObjectURL(
    new Blob([codesText(codes)], { type: "text/plain" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = CODES_FILE;
  link.click();
  URL.revokeObjectURL(url);
}

type CodesDialogProps = {
  codes: string[];
  onDone: () => void;
};

export function CodesDialog({ codes, onDone }: CodesDialogProps) {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(codesText(codes));
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  }

  return (
    <Dialog
      open
      onOpenChange={keepOpen}
      width={480}
      title={t("mfa.codes.save.title")}
      className="gap-3.5"
      footer={
        <Button variant="primary" disabled={!saved} onClick={onDone}>
          {t("common.done")}
        </Button>
      }
    >
      <Alert tone="strong" icon={TriangleAlert}>
        {t("mfa.codes.save.body")}
      </Alert>
      <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-2 rounded-lg bg-code-bg px-4 py-3.5 font-code text-sm">
        {codes.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ul>
      <div className="flex gap-2">
        <Button size="sm" aria-label={t("mfa.codes.copy")} onClick={copy}>
          {copied ? <Check className="text-success" /> : <Copy />}
          {t("common.copy")}
        </Button>
        <Button size="sm" onClick={() => download(codes)}>
          <Download />
          {t("mfa.codes.save.download")}
        </Button>
      </div>
      <span aria-live="polite" className="sr-only">
        {copied ? t("common.copied") : ""}
      </span>
      <label className="flex cursor-pointer items-center gap-2.5 font-medium text-sm">
        <input
          type="checkbox"
          checked={saved}
          onChange={(event) => setSaved(event.target.checked)}
          className="m-0 size-4 accent-primary"
        />
        {t("mfa.codes.save.saved")}
      </label>
    </Dialog>
  );
}
