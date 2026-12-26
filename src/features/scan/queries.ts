import {
  queryOptions,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { toast } from "sonner";
import { editErrorKey } from "@/lib/errors";
import type { RecentCheck } from "@/types/api";
import { type CheckTarget, readScan, readScans, requestCheck } from "./api";
import { isOpen, splitRef } from "./check";

const SCAN_POLL_MS = 5_000;

type Ask = { target: CheckTarget; digests: string[] };

export function scanQuery(name: string, digest: string) {
  return queryOptions({
    queryKey: ["scan", name, digest],
    queryFn: () => readScan(name, digest),
    refetchInterval: ({ state }) => isOpen(state.data) && SCAN_POLL_MS,
  });
}

function openScanQuery(name: string, digest: string) {
  return queryOptions({
    ...scanQuery(name, digest),
    enabled: ({ state }) => isOpen(state.data),
  });
}

export function useScan(name: string, digest: string) {
  return useQuery(scanQuery(name, digest));
}

export function useScans() {
  return useQuery({
    queryKey: ["scans"],
    queryFn: readScans,
    refetchInterval: SCAN_POLL_MS,
  });
}

export function useRetryCheck() {
  const t = useTranslations();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ ref, digest }: RecentCheck) =>
      requestCheck(splitRef(ref).name, { digest }),
    onSuccess: () => {
      toast.success(t("security.queued"));
      return queryClient.invalidateQueries({ queryKey: ["scans"] });
    },
    onError: (error) => toast.error(t(`error.${editErrorKey(error)}`)),
  });
}

export function useRequestCheck(name: string) {
  const t = useTranslations("error");
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ target }: Ask) => requestCheck(name, target),
    onSuccess: (_data, { digests }) =>
      Promise.all(
        digests.map((digest) => queryClient.query(scanQuery(name, digest))),
      ),
    onError: (error) => toast.error(t(editErrorKey(error))),
  });
}

export function useOpenChecks(name: string, digests: string[]) {
  const queryClient = useQueryClient();
  const unique = [...new Set(digests)];
  const open = useQueries({
    queries: unique.map((digest) => openScanQuery(name, digest)),
    combine: (scans) => unique.filter((_, i) => isOpen(scans[i].data)),
  });
  const waiting = open.join();

  useEffect(() => {
    if (!waiting) return;
    return () => {
      void queryClient.invalidateQueries({ queryKey: ["repo", name] });
    };
  }, [queryClient, name, waiting]);

  return open;
}
