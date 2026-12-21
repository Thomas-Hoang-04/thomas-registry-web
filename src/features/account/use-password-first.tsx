import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";
import { errorKey } from "@/lib/errors";
import { ConfirmDialog } from "./confirm-dialog";

function passwordRequired(error: Error) {
  return error instanceof ApiError && error.code === "password_required";
}

export function usePasswordFirst<T, V = void>(
  run: (variables: V) => Promise<T>,
  onDone: (result: T) => void,
  confirmBody: string,
  shownHere?: (error: Error) => boolean,
) {
  const t = useTranslations();
  const [waiting, setWaiting] = useState<{ variables: V } | null>(null);
  const mutation = useMutation({
    mutationFn: run,
    gcTime: 0,
    onSuccess: onDone,
    onError: (error, variables) => {
      if (passwordRequired(error)) setWaiting({ variables });
      else if (!shownHere?.(error)) toast.error(t(`error.${errorKey(error)}`));
    },
  });
  const confirm = waiting && (
    <ConfirmDialog
      body={confirmBody}
      onClose={() => setWaiting(null)}
      onConfirmed={() => {
        setWaiting(null);
        mutation.mutate(waiting.variables);
      }}
    />
  );
  return { mutation, confirm };
}
