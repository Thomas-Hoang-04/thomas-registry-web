"use client";

import { notFound } from "next/navigation";
import { useEffect } from "react";
import { useRouter } from "@/i18n/navigation";
import { isNotFound } from "@/lib/not-found";
import { useImage } from "./queries";

type ImageByDigestProps = { name: string; digest: string };

export function ImageByDigest({ name, digest }: ImageByDigestProps) {
  const router = useRouter();
  const { data, error } = useImage(name, digest);
  const tag = data?.tags[0];

  useEffect(() => {
    if (tag) router.replace(`/r/${name}/-/tags/${tag}`);
  }, [router, name, tag]);

  if (isNotFound(error)) notFound();
  return null;
}
