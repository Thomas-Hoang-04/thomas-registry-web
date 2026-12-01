import {
  CircleAlert,
  Copy,
  LogOut,
  Terminal,
  TriangleAlert,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodePill } from "@/components/ui/code-pill";
import { KeyValue } from "@/components/ui/key-value";
import { Meter } from "@/components/ui/meter";
import { Panel } from "@/components/ui/panel";
import { Spinner } from "@/components/ui/spinner";

export function Samples() {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary">{t("common.save")}</Button>
        <Button>{t("common.cancel")}</Button>
        <Button variant="ghost">{t("common.refresh")}</Button>
        <Button variant="danger">{t("repo.deleteImage.label")}</Button>
        <Button disabled>{t("common.edit")}</Button>
        <Button size="sm">
          <Terminal />
          {t("repos.howToPush")}
        </Button>
        <Button variant="ghost" size="icon" aria-label={t("common.copy")}>
          <Copy />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="danger">{t("security.critical", { count: 2 })}</Badge>
        <Badge variant="warning">{t("security.high", { count: 5 })}</Badge>
        <Badge variant="info">{t("severity.medium")}</Badge>
        <Badge variant="success">{t("security.ok")}</Badge>
        <Badge variant="muted">{t("repo.artifact")}</Badge>
        <Badge variant="primary">amd64</Badge>
        <Badge variant="action" className="font-code font-semibold">
          latest
        </Badge>
        <Badge>{t("security.notChecked")}</Badge>
        <CodePill>sha256:3f2a…9c1e</CodePill>
      </div>
      <Alert tone="danger" icon={CircleAlert}>
        {t("auth.wrong")}
      </Alert>
      <Alert tone="warning" icon={TriangleAlert}>
        {t("error.changed")}
      </Alert>
      <Alert tone="strong" icon={LogOut}>
        {t("error.signedOut")}
      </Alert>
      <Card className="flex flex-col gap-3">
        <span className="font-medium text-[11px] text-muted-foreground uppercase tracking-[0.05em]">
          {t("overview.used")}
        </span>
        <span className="font-bold font-numbers text-[28px] tabular-nums tracking-[-0.02em]">
          48.3 GB
        </span>
        <Meter percent={31} label={t("overview.diskUsed", { percent: 31 })} />
      </Card>
      <Card>
        <KeyValue
          rows={[
            { term: t("image.platform"), value: "linux/arm64/v8" },
            {
              term: t("image.startCommand"),
              value: <CodePill>["/app/server","--port","8080"]</CodePill>,
            },
            { term: t("image.runsAs"), value: "app" },
          ]}
        />
      </Card>
      <Panel className="flex items-center gap-2 p-3 font-medium text-primary-text">
        <Spinner />
        {t("security.checking")}
      </Panel>
    </div>
  );
}
