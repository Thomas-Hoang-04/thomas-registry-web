"use client";

import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { StaleAlert } from "@/components/layout/stale-alert";
import { TagActivity } from "@/features/activity/tag-activity";
import { useMe } from "@/features/auth/queries";
import { SecurityCard } from "@/features/scan/security-card";
import { isNotFound } from "@/lib/not-found";
import { BuildSteps } from "./build-steps";
import { DetailsCard } from "./details-card";
import { ImageHeader } from "./image-header";
import { PlatformCard } from "./platform-card";
import { PlatformPicker } from "./platform-picker";
import { useImage } from "./queries";

export function ImagePage({ name, tag }: { name: string; tag: string }) {
  const t = useTranslations("nav");
  const { data, error } = useImage(name, tag);
  const { data: me } = useMe();
  const [picked, setPicked] = useState<string>();

  if (isNotFound(error)) notFound();

  const platform =
    data?.platforms.find(({ digest }) => digest === picked) ??
    data?.platforms[0];

  return (
    <div className="flex flex-col gap-5 max-md:gap-4">
      <StaleAlert stale={data?.stale} />
      <Breadcrumb
        trail={[
          { label: t("repositories"), href: "/repos" },
          { label: name, href: `/r/${name}/-/tags` },
        ]}
        current={tag}
      />
      <ImageHeader name={name} tag={tag} image={data} platform={platform} />
      {data && platform && (
        <>
          <PlatformPicker
            platforms={data.platforms}
            attestations={data.attestations}
            value={platform.digest}
            onValueChange={setPicked}
          />
          <div className="flex flex-wrap items-stretch gap-5">
            <DetailsCard config={platform.config} />
            <PlatformCard platform={platform} />
          </div>
          <TagActivity name={name} tag={tag} />
          <BuildSteps layers={platform.layers} />
          {me && (
            <SecurityCard
              name={name}
              tag={tag}
              image={data}
              digest={platform.digest}
              canCheck={me.admin || data.pushedBy === me.username}
            />
          )}
        </>
      )}
    </div>
  );
}
