"use client";

import { CSPProvider } from "@base-ui/react/csp-provider";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { type ReactNode, useState } from "react";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { ApiError } from "@/lib/api";
import { MockApi } from "@/mocks/mock-api";

const RETRIES = 3;
const NO_RETRY = new Set(["not_found", "mfa_setup_required"]);
const ME_KEY = ["me"];

function retry(failures: number, error: Error) {
  return (
    !(error instanceof ApiError && NO_RETRY.has(error.code)) &&
    failures < RETRIES
  );
}

function toSignIn(error: Error) {
  if (error instanceof ApiError && error.code === "not_signed_in")
    window.location.assign(`/${document.documentElement.lang}/login?signedOut`);
}

function toSetup(error: Error, client: QueryClient) {
  if (error instanceof ApiError && error.code === "mfa_setup_required")
    void client.invalidateQueries({ queryKey: ME_KEY });
}

function newClient() {
  const client: QueryClient = new QueryClient({
    defaultOptions: { queries: { retry } },
    queryCache: new QueryCache({
      onError: (error) => {
        toSignIn(error);
        toSetup(error, client);
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _result, { meta }) =>
        meta?.pendingSignIn || toSignIn(error),
    }),
  });
  return client;
}

type ProvidersProps = {
  nonce: string | undefined;
  children: ReactNode;
};

export function Providers({ nonce, children }: ProvidersProps) {
  const [queryClient] = useState(newClient);
  return (
    <ThemeProvider nonce={nonce}>
      <CSPProvider nonce={nonce}>
        <QueryClientProvider client={queryClient}>
          <MockApi>{children}</MockApi>
          <Toaster />
        </QueryClientProvider>
      </CSPProvider>
    </ThemeProvider>
  );
}
