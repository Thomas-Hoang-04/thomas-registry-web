export type Me = {
  username: string;
  admin: boolean;
  passkeyCount: number;
  registryHost: string;
};

export type Health = {
  registry: "up" | "down";
  lastSyncAt: string | null;
};
