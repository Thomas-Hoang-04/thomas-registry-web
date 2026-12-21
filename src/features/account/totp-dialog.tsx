import Image from "next/image";
import { useTranslations } from "next-intl";
import { toDataURL } from "qrcode";
import { type SubmitEvent, useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { CommandBox } from "@/components/ui/command-box";
import { Dialog, DialogCancel } from "@/components/ui/dialog";
import { wrongCode } from "@/features/auth/two-step-alert";
import type { TotpSetup } from "@/types/api";
import { enableTotp } from "./api";
import { Field } from "./field";
import { usePasswordFirst } from "./use-password-first";

const QR_SIZE = 184;
const QR_PIXELS = 2 * QR_SIZE;
const QR_MARGIN = 2;
const KEY_GROUP = /.{1,4}/g;

const codeField =
  "h-9 w-full max-w-50 rounded-lg border border-input bg-surface px-3 font-code text-[18px] text-foreground tracking-[0.2em] outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 aria-invalid:border-destructive-text";

type TotpDialogProps = {
  setup: TotpSetup;
  onClose: () => void;
  onEnabled: (recoveryCodes: string[] | null) => void;
};

export function TotpDialog({ setup, onClose, onEnabled }: TotpDialogProps) {
  const t = useTranslations();
  const id = useId();
  const [code, setCode] = useState("");
  const [qr, setQr] = useState("");
  const { mutation, confirm } = usePasswordFirst(
    enableTotp,
    ({ recoveryCodes }) => onEnabled(recoveryCodes),
    t("mfa.confirmBody"),
    wrongCode,
  );

  useEffect(() => {
    void toDataURL(setup.uri, { margin: QR_MARGIN, width: QR_PIXELS }).then(
      setQr,
    );
  }, [setup.uri]);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    mutation.mutate(code);
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={480}
      title={t("mfa.app.setupTitle")}
      className="gap-3.5"
      footer={
        <>
          <DialogCancel />
          <Button
            type="submit"
            form={`${id}-form`}
            variant="primary"
            disabled={code === "" || mutation.isPending}
          >
            {t("mfa.app.turnOn")}
          </Button>
        </>
      }
    >
      <p className="m-0">{t("mfa.app.scan")}</p>
      {qr && (
        <Image
          src={qr}
          alt={t("mfa.app.qr")}
          width={QR_SIZE}
          height={QR_SIZE}
          unoptimized
          className="self-center rounded-[10px]"
        />
      )}
      <p className="m-0 text-[13px] text-muted-foreground">
        {t("mfa.app.cantScan")}
      </p>
      <CommandBox
        value={setup.secret}
        shown={setup.secret.match(KEY_GROUP)?.join(" ")}
      />
      <form id={`${id}-form`} onSubmit={submit}>
        <Field
          label={t("mfa.app.enterCode")}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder={t("auth.mfa.codePlaceholder")}
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            mutation.reset();
          }}
          error={
            mutation.error && wrongCode(mutation.error)
              ? t("mfa.app.wrong")
              : undefined
          }
          className={codeField}
        />
      </form>
      {confirm}
    </Dialog>
  );
}
