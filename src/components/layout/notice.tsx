import { Lock, SearchX } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";

const KINDS = {
  adminsOnly: { icon: Lock, title: "state.adminsOnly" },
  notFound: { icon: SearchX, title: "state.notFound" },
} as const;

export function Notice({ kind }: { kind: keyof typeof KINDS }) {
  const t = useTranslations();
  const { icon: Icon, title } = KINDS[kind];

  return (
    <div className="flex flex-1 items-center justify-center">
      <Card className="flex w-full max-w-110 flex-col items-center gap-4 px-6 py-8 text-center">
        <span
          aria-hidden
          className="inline-flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground"
        >
          <Icon className="size-6" />
        </span>
        <h1 className="font-semibold text-[18px]">{t(title)}</h1>
        <Link href="/" className={buttonVariants({ variant: "primary" })}>
          {t("state.home")}
        </Link>
      </Card>
    </div>
  );
}
