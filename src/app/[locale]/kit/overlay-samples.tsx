"use client";

import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  Dialog,
  DialogCancel,
  DialogDescription,
} from "@/components/ui/dialog";
import { Toaster } from "@/components/ui/toaster";

const MESSAGES = [
  "error.notAllowed",
  "error.notYours",
  "error.busy",
  "error.tooMany",
  "error.network",
  "error.generic",
  "passkeys.cancelled",
] as const;

export function OverlaySamples() {
  const t = useTranslations();
  const toasterId = useId();
  const passwordId = useId();
  const [removeOpen, setRemoveOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button variant="danger" onClick={() => setRemoveOpen(true)}>
          {t("repo.removeTag.label")}
        </Button>
        <Button onClick={() => setConfirmOpen(true)}>
          {t("passkeys.add")}
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={() =>
            toast.success(t("repo.removed", { tag: "2.2.0" }), { toasterId })
          }
        >
          repo.removed
        </Button>
        {MESSAGES.map((key) => (
          <Button
            key={key}
            size="sm"
            onClick={() => toast.error(t(key), { toasterId })}
          >
            {key}
          </Button>
        ))}
      </div>
      <Toaster id={toasterId} />
      <AlertDialog
        open={removeOpen}
        onOpenChange={setRemoveOpen}
        width={420}
        title={t("repo.removeTag.title", { tag: "2.2.0" })}
        footer={
          <>
            <DialogCancel />
            <Button variant="danger" onClick={() => setRemoveOpen(false)}>
              {t("repo.removeTag.label")}
            </Button>
          </>
        }
      >
        <DialogDescription>{t("repo.removeTag.body")}</DialogDescription>
      </AlertDialog>
      <Dialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        width={420}
        title={t("passkeys.confirm.title")}
        className="gap-4"
        footer={
          <>
            <DialogCancel />
            <Button variant="primary" onClick={() => setConfirmOpen(false)}>
              {t("common.continue")}
            </Button>
          </>
        }
      >
        <DialogDescription>{t("passkeys.confirm.body")}</DialogDescription>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={passwordId} className="font-medium text-sm">
            {t("auth.password")}
          </label>
          <input
            id={passwordId}
            type="password"
            autoComplete="current-password"
            className="h-9 rounded-lg border border-input bg-surface px-3 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1"
          />
        </div>
      </Dialog>
    </div>
  );
}
