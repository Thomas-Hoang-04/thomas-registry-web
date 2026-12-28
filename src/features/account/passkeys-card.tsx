import { useMutation } from "@tanstack/react-query";
import { FingerprintPattern, KeyRound, Pencil, Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadFailed } from "@/features/cleanup/load-failed";
import { useFormat } from "@/hooks/use-format";
import { ApiError } from "@/lib/api";
import { errorKey } from "@/lib/errors";
import { passkeyFailed } from "@/lib/passkey";
import type { Passkey, PasskeyAdded } from "@/types/api";
import { addPasskey } from "./api";
import { ConfirmDialog } from "./confirm-dialog";
import { NameDialog } from "./name-dialog";
import { PasskeysLoading } from "./passkeys-loading";
import { usePasskeys, useRefreshPasskeys } from "./queries";
import { RemovePasskeyDialog } from "./remove-passkey-dialog";

type Open =
  | { kind: "confirm" }
  | { kind: "name"; passkey: PasskeyAdded; renaming: boolean }
  | { kind: "remove"; id: string };

function passwordRequired(error: Error) {
  return error instanceof ApiError && error.code === "password_required";
}

export function PasskeysCard() {
  const t = useTranslations();
  const format = useFormat();
  const { data, isPending, isError, refetch } = usePasskeys();
  const refresh = useRefreshPasskeys();
  const [open, setOpen] = useState<Open | null>(null);
  const close = () => setOpen(null);
  const add = useMutation({
    mutationFn: addPasskey,
    onSuccess: (added) => {
      toast.success(t("passkeys.added"));
      void refresh();
      setOpen({ kind: "name", passkey: added, renaming: false });
    },
    onError: (error) => {
      if (passwordRequired(error)) setOpen({ kind: "confirm" });
      else if (passkeyFailed(error)) toast.error(t("passkeys.cancelled"));
      else toast.error(t(`error.${errorKey(error)}`));
    },
  });

  function meta({ createdAt, lastUsedAt }: Passkey) {
    const date = format.added(new Date(createdAt));
    return lastUsedAt
      ? t("passkeys.meta", { date, time: format.daysAgo(new Date(lastUsedAt)) })
      : t("passkeys.unused", { date });
  }

  return (
    <Card className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex-[1_1_260px]">
          <h2 className="font-semibold text-base">{t("passkeys.title")}</h2>
          <p className="m-0 text-muted-foreground text-xs">
            {t("passkeys.hint")}
          </p>
        </div>
        <Button disabled={add.isPending} onClick={() => add.mutate()}>
          <FingerprintPattern aria-hidden />
          {t("passkeys.add")}
        </Button>
      </div>
      {isPending && <PasskeysLoading />}
      {isError && <LoadFailed onRetry={refetch} />}
      {data &&
        (data.length === 0 ? (
          <p className="m-0 p-5 text-center text-[13px] text-muted-foreground">
            {t("passkeys.empty")}
          </p>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {data.map((passkey) => (
              <li
                key={passkey.id}
                className="flex flex-wrap items-center gap-3 rounded-[12px] border border-row-line bg-row px-3.5 py-3"
              >
                <span
                  aria-hidden
                  className="inline-flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary-text"
                >
                  <KeyRound className="size-4.5" />
                </span>
                <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-0.5">
                  <span className="inline-flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{passkey.nickname}</span>
                    {passkey.backedUp && (
                      <Badge variant="success">
                        {passkey.provider
                          ? t("passkeys.syncedWith", {
                              provider: passkey.provider,
                            })
                          : t("passkeys.synced")}
                      </Badge>
                    )}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {meta(passkey)}
                  </span>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t("passkeys.rename.label", {
                      name: passkey.nickname,
                    })}
                    onClick={() =>
                      setOpen({ kind: "name", passkey, renaming: true })
                    }
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t("passkeys.remove.label", {
                      name: passkey.nickname,
                    })}
                    onClick={() => setOpen({ kind: "remove", id: passkey.id })}
                    className="text-destructive-text hover:text-destructive-text"
                  >
                    <Trash />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ))}
      {open?.kind === "confirm" && (
        <ConfirmDialog
          body={t("passkeys.confirm.body")}
          onClose={close}
          onConfirmed={() => {
            close();
            add.mutate();
          }}
        />
      )}
      {open?.kind === "name" && (
        <NameDialog
          passkey={open.passkey}
          renaming={open.renaming}
          onClose={close}
        />
      )}
      {open?.kind === "remove" && (
        <RemovePasskeyDialog id={open.id} onClose={close} />
      )}
    </Card>
  );
}
