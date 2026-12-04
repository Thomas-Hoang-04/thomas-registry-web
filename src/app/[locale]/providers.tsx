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

function toSignIn(error: Error) {
  if (error instanceof ApiError && error.code === "not_signed_in")
    window.location.assign(`/${document.documentElement.lang}/login?signedOut`);
}

type ProvidersProps = {
  nonce: string | undefined;
  children: ReactNode;
};

export function Providers({ nonce, children }: ProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({ onError: toSignIn }),
        mutationCache: new MutationCache({ onError: toSignIn }),
      }),
  );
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
