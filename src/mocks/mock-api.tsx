"use client";

import { type ReactNode, useEffect, useState } from "react";

const MOCKED = process.env.NODE_ENV === "development";

let started: Promise<unknown> | undefined;

function start() {
  if (typeof window !== "undefined")
    started ??= import("./browser").then(({ worker }) =>
      worker.start({ onUnhandledFrame: "bypass", quiet: true }),
    );
  return started;
}

export function MockApi({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(!MOCKED);
  useEffect(() => {
    if (MOCKED) start()?.then(() => setReady(true));
  }, []);
  return ready ? children : null;
}
