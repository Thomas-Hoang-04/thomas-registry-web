"use client";

import { Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodePill } from "@/components/ui/code-pill";
import { type Column, DataTable } from "@/components/ui/data-table";
import { PatternChips } from "@/components/ui/pattern-chips";
import { RowMenu } from "@/components/ui/row-menu";

type TagRow = {
  tag: string;
  digest: string;
  platforms: string[];
  size: string;
  pulls: number;
  canRemoveTag: boolean;
  canDeleteImage: boolean;
};

const ROWS: TagRow[] = [
  {
    tag: "2.3.0",
    digest:
      "sha256:3f2a9c1e5b7d4f608192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d69c1e",
    platforms: ["amd64", "arm64"],
    size: "48.2 MB",
    pulls: 128,
    canRemoveTag: true,
    canDeleteImage: true,
  },
  {
    tag: "2.2.0",
    digest:
      "sha256:9b1d4e7a2c5f8e3b6d9a1c4f7e2b5d8a3c6f9e1b4d7a2c5f8e3b6d9a1c4f7e2b",
    platforms: ["amd64"],
    size: "47.9 MB",
    pulls: 3,
    canRemoveTag: true,
    canDeleteImage: false,
  },
];

export function DataSamples() {
  const t = useTranslations();
  const [patterns, setPatterns] = useState(["latest", "v*"]);

  const columns: Column<TagRow>[] = [
    {
      key: "tag",
      header: t("repo.col.tag"),
      kind: "main",
      cell: (row) => (
        <span className="font-code font-semibold text-[13px]">{row.tag}</span>
      ),
    },
    {
      key: "id",
      header: t("repo.col.id"),
      cell: (row) => <CodePill>{row.digest}</CodePill>,
    },
    {
      key: "platforms",
      header: t("repo.col.platforms"),
      cell: (row) => (
        <span className="inline-flex flex-wrap gap-1.5">
          {row.platforms.map((platform) => (
            <Badge key={platform} variant="primary">
              {platform}
            </Badge>
          ))}
        </span>
      ),
    },
    {
      key: "size",
      header: t("repo.col.size"),
      numeric: true,
      cell: (row) => row.size,
    },
    {
      key: "pulls",
      header: t("repo.col.pulls"),
      numeric: true,
      hideSm: true,
      cell: (row) => row.pulls,
    },
    {
      key: "actions",
      header: t("a11y.actions"),
      kind: "act",
      cell: (row) => (
        <span className="inline-flex">
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("repo.copyPullFor", { tag: row.tag })}
          >
            <Copy />
          </Button>
          <RowMenu
            label={t("repo.deleteOptions", { tag: row.tag })}
            onRemoveTag={row.canRemoveTag ? () => {} : undefined}
            onDeleteImage={row.canDeleteImage ? () => {} : undefined}
          />
        </span>
      ),
    },
  ];

  return (
    <>
      <Card className="p-0">
        <DataTable
          columns={columns}
          rows={ROWS}
          rowKey={(row) => row.tag}
          minWidth={720}
          empty={t("repo.noTags")}
        />
      </Card>
      <Card className="p-0">
        <DataTable
          columns={columns}
          rows={[]}
          rowKey={(row) => row.tag}
          minWidth={720}
          empty={t("repo.noTags")}
          compact
        />
      </Card>
      <Card>
        <PatternChips patterns={patterns} onChange={setPatterns} />
      </Card>
    </>
  );
}
