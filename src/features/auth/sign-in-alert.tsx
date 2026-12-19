import { CircleAlert, LogOut, ShieldAlert, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";

const ALERTS = {
  wrong: { tone: "danger", icon: CircleAlert, text: "auth.wrong" },
  tooMany: { tone: "strong", icon: TriangleAlert, text: "auth.tooMany" },
  blocked: { tone: "danger", icon: ShieldAlert, text: "auth.blocked" },
  systemAccount: {
    tone: "danger",
    icon: CircleAlert,
    text: "auth.systemAccount",
  },
  signedOut: { tone: "strong", icon: LogOut, text: "error.signedOut" },
  passkeyFailed: {
    tone: "danger",
    icon: CircleAlert,
    text: "auth.passkeyFailed",
  },
  mfaWrong: { tone: "danger", icon: CircleAlert, text: "auth.mfa.wrong" },
  expired: { tone: "strong", icon: LogOut, text: "auth.mfa.expired" },
} as const;

export type AlertKind = keyof typeof ALERTS;

export function SignInAlert({ kind }: { kind: AlertKind | undefined }) {
  const t = useTranslations();
  if (!kind) return null;
  const { tone, icon, text } = ALERTS[kind];
  return (
    <Alert tone={tone} icon={icon}>
      {t(text)}
    </Alert>
  );
}
