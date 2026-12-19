"use client";

import { useState } from "react";
import type { MfaMethod } from "@/types/api";
import { LoginForm, type Notice } from "./login-form";
import { TwoStepForm } from "./two-step-form";

export function SignIn({ signedOut }: { signedOut: boolean }) {
  const [methods, setMethods] = useState<MfaMethod[] | null>(null);
  const [notice, setNotice] = useState<Notice>(
    signedOut ? "signedOut" : undefined,
  );

  function leave(next: Notice) {
    setMethods(null);
    setNotice(next);
  }

  if (methods) return <TwoStepForm methods={methods} onLeave={leave} />;
  return <LoginForm notice={notice} onTwoStep={setMethods} />;
}
