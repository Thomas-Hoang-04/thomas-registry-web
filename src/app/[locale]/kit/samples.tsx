"use client";

import {
  Activity,
  CircleAlert,
  Copy,
  LogOut,
  RotateCcwClock,
  Tag,
  Terminal,
  TriangleAlert,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodePill } from "@/components/ui/code-pill";
import { CommandBox } from "@/components/ui/command-box";
import { KeyValue } from "@/components/ui/key-value";
import { LevelPills, type Severity } from "@/components/ui/level-pills";
import { Meter } from "@/components/ui/meter";
import { Panel } from "@/components/ui/panel";
import { ResponsiveOptions } from "@/components/ui/responsive-options";
import { SearchField } from "@/components/ui/search-field";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Spinner } from "@/components/ui/spinner";
import { ToggleGroup } from "@/components/ui/toggle-group";
import { Tooltip } from "@/components/ui/tooltip";
import { DataSamples } from "./data-samples";
import { OverlaySamples } from "./overlay-samples";

const DIGEST =
  "sha256:3f2a9c1e5b7d4f608192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d69c1e";

export function Samples() {
  const t = useTranslations();
  const [section, setSection] = useState("tags");
  const [sort, setSort] = useState("pushed");
  const [tagSort, setTagSort] = useState("newest");
  const [levels, setLevels] = useState<Severity[]>(["critical", "high"]);
  const [query, setQuery] = useState("");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary">{t("common.save")}</Button>
        <Button>{t("common.cancel")}</Button>
        <Button variant="ghost">{t("common.refresh")}</Button>
        <Button variant="danger">{t("repo.deleteImage.label")}</Button>
        <Tooltip content={t("users.tip.self")}>
          <Button disabled>{t("common.edit")}</Button>
        </Tooltip>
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
        <Badge variant="arm">arm64</Badge>
        <Badge variant="action" className="font-code font-semibold">
          latest
        </Badge>
        <Badge>{t("security.notChecked")}</Badge>
        <CodePill>{DIGEST}</CodePill>
      </div>
      <CommandBox
        value="docker pull registry.tom-box.stream/notiguide/backend"
        copyLabel={t("repo.copyPull")}
        className="w-fit"
      />
      <SegmentedControl
        variant="full"
        label={t("repo.sections")}
        value={section}
        onValueChange={setSection}
        items={[
          {
            value: "tags",
            label: t("repo.tab.tags"),
            icon: Tag,
          },
          {
            value: "activity",
            label: t("repo.tab.activity"),
            icon: Activity,
          },
          {
            value: "cleanup",
            label: t("repo.tab.cleanup.label"),
            shortLabel: t("repo.tab.cleanup.short"),
            icon: RotateCcwClock,
          },
        ]}
      />
      <Panel className="flex flex-wrap items-center justify-between gap-3 p-3">
        <SearchField
          label={t("repos.search")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-[0_1_320px]"
        />
        <ResponsiveOptions
          label={t("repos.sort.label")}
          value={sort}
          onValueChange={setSort}
          options={[
            { value: "name", label: t("repos.sort.name") },
            { value: "pushed", label: t("repos.sort.recent") },
            { value: "size", label: t("repos.sort.size") },
            { value: "pulls", label: t("repos.sort.pulls") },
          ]}
        />
      </Panel>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToggleGroup
          label={t("repo.sortTags")}
          value={tagSort}
          onValueChange={setTagSort}
          options={[
            { value: "newest", label: t("repo.sort.newest") },
            { value: "tag", label: t("repo.sort.tag") },
          ]}
        />
        <LevelPills
          counts={{ critical: 1, high: 2, medium: 2, low: 2 }}
          selected={levels}
          onChange={setLevels}
        />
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
        <span className="font-medium text-[11px] text-muted-foreground uppercase tracking-wider">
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
      <DataSamples />
      <OverlaySamples />
    </div>
  );
}
