import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CommandBox } from "@/components/ui/command-box";
import type { Me } from "@/types/api";

export function AccountCard({ me }: { me: Me }) {
  const t = useTranslations();

  return (
    <Card className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          aria-hidden
          className="inline-flex size-10 items-center justify-center rounded-full bg-primary font-bold text-base text-primary-foreground"
        >
          {me.username.charAt(0).toUpperCase()}
        </span>
        <div className="flex flex-col">
          <span className="font-semibold text-[15px]">{me.username}</span>
          <span className="text-muted-foreground text-xs">
            {t(me.admin ? "account.canManageAll" : "account.canManageOwn")}
          </span>
        </div>
        <Badge variant={me.admin ? "primary" : "muted"} className="ml-auto">
          {t(me.admin ? "role.admin" : "role.member")}
        </Badge>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="font-medium text-[13px]">{t("account.docker")}</span>
        <CommandBox
          value={`docker login ${me.registryHost} -u ${me.username}`}
          copyLabel={t("common.copyDockerLogin")}
        />
      </div>
    </Card>
  );
}
