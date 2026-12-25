export type Me = {
  username: string;
  admin: boolean;
  passkeyCount: number;
  registryHost: string;
  mfaSetupRequired: boolean;
  twoStep: boolean;
  systemAccounts: string[];
};

export type MfaMethod = "totp" | "passkey" | "recovery";

export type LoginNext = {
  next: "mfa";
  methods: MfaMethod[];
};

export type DefaultMethod = Exclude<MfaMethod, "recovery">;

export type Mfa = {
  enabled: boolean;
  required: boolean;
  totpSince: string | null;
  passkeyCount: number;
  recoveryCodesLeft: number;
  defaultMethod: DefaultMethod | null;
};

export type TotpSetup = {
  secret: string;
  uri: string;
};

export type NewCodes = {
  recoveryCodes: string[] | null;
};

export type TokenScope = "read" | "write";

export type AccessToken = {
  id: string;
  name: string;
  scope: TokenScope;
  createdAt: string;
  expiresAt: string | null;
  lastUsedAt: string | null;
  lastUsedAddr: string | null;
};

export type NewToken = {
  name: string;
  scope: TokenScope;
  expiresInDays: number | null;
};

export type CreatedToken = {
  id: string;
  name: string;
  token: string;
};

export type Health = {
  registry: "up" | "down";
  lastSyncAt: string | null;
};

export type Overview = {
  repositories: number;
  tags: number;
  images: number;
  storedBytes: number;
  diskTotalBytes: number;
  diskFreeBytes: number;
  recentPushes: {
    repo: string;
    tag: string;
    digest: string;
    pushedBy: string;
    pushedAt: string;
    alsoLatest: boolean;
  }[];
  gc: {
    finishedAt: string;
    dryRun: boolean;
    result: "ok" | "failed";
    removedFiles: number | null;
    nextRun: string | null;
  } | null;
  needsAttention: {
    repo: string;
    tag: string;
    digest: string;
    critical: number;
    high: number;
  }[];
  repoSizes: { name: string; sizeBytes: number }[];
  lastSyncAt: string | null;
  stale: boolean;
};

export type RepoSort = "name" | "pushed" | "size" | "pulls";

export type RepoSummary = {
  name: string;
  tagCount: number;
  sizeBytes: number;
  pullCount: number;
  lastPushedAt: string | null;
  lastPushedBy: string | null;
};

export type RepoPage = {
  items: RepoSummary[];
  total: number;
  stale: boolean;
};

export type Platform = {
  os: string;
  arch: string;
  variant: string | null;
};

export type Vulns = {
  status: "done" | "none" | "failed";
  critical: number;
  high: number;
};

export type Counts = {
  critical: number;
  high: number;
  medium: number;
  low: number;
};

export type ScanError =
  | "timeout"
  | "scanner_down"
  | "pull_failed"
  | "scan_error";

export type Finding = {
  id: string;
  severity: keyof Counts;
  pkg: string;
  installed: string;
  fixed: string | null;
  title: string | null;
  url: string | null;
  paths: string[];
  description: string | null;
  cvssScore: number | null;
  cvssVector: string | null;
  publishedAt: string | null;
  fixStatus: string | null;
};

export type Scan = {
  status: "none" | "queued" | "running" | "done" | "failed";
  scannedAt: string | null;
  dbUpdatedAt: string | null;
  counts: Counts | null;
  error: ScanError | null;
  findings: Finding[];
};

export type CheckRow = {
  ref: string;
  digest: string;
  platform: Platform;
};

export type QueuedCheck = CheckRow & {
  reason: "push" | "nightly" | "manual";
  requestedBy: string | null;
  status: "queued" | "running";
};

export type RecentCheck = CheckRow & {
  counts: Counts | null;
  tookMs: number;
  finishedAt: string;
  error: ScanError | null;
};

export type Scans = {
  scanner: "up" | "down";
  dbUpdatedAt: string | null;
  images: { checked: number; total: number };
  queue: QueuedCheck[];
  recent: RecentCheck[];
};

export type RepoPlatform = Platform & {
  digest: string;
  sizeBytes: number;
  vulns: Vulns | null;
  canCheck: boolean;
};

export type RepoTag = {
  tag: string;
  digest: string;
  kind: "image" | "artifact";
  platforms: RepoPlatform[];
  sizeBytes: number;
  pullCount: number;
  createdAt: string | null;
  pushedAt: string;
  pushedBy: string | null;
  approximate: boolean;
  vulns: Vulns | null;
  canRemoveTag: boolean;
  canDeleteImage: boolean;
  canCheck: boolean;
};

export type RepoDetail = RepoSummary & {
  tags: RepoTag[];
  stale: boolean;
};

export type Readme = {
  markdown: string | null;
  updatedBy: string | null;
  updatedAt: string | null;
  canEdit: boolean;
};

export type ReadmeImage = {
  id: string;
  url: string;
  sizeBytes: number;
};

export type ImageConfig = {
  created: string | null;
  entrypoint: string[] | null;
  cmd: string[] | null;
  user: string | null;
  workingDir: string | null;
  ports: string[];
  env: string[];
  labels: Record<string, string>;
};

export type Layer = {
  digest: string;
  sizeBytes: number;
  compression: string;
  command: string;
};

export type ImagePlatform = Platform & {
  digest: string;
  sizeBytes: number;
  config: ImageConfig;
  layers: Layer[];
};

export type ImageDetail = {
  digest: string;
  mediaType: string;
  tags: string[];
  attestations: number;
  pushedAt: string;
  approximate: boolean;
  pushedBy: string | null;
  pullCount: number;
  canDeleteImage: boolean;
  platforms: ImagePlatform[];
  stale: boolean;
};

export type ActivityClient =
  | { type: "tool"; label: string }
  | { type: "hub" }
  | { type: "rule"; rule: RuleKind };

export type ActivityRow = {
  id: number;
  at: string;
  action: "push" | "pull" | "delete" | "cleanup";
  repo: string;
  tag: string | null;
  digest: string | null;
  actor: string | null;
  client: ActivityClient | null;
  tagExists: boolean;
  unexpected: "address" | "client" | "request" | "timing" | null;
};

export type ActivityFeed = {
  items: ActivityRow[];
  next: string | null;
};

export type RuleMode = "preview" | "live";

export type RuleFields = {
  keepNewest: number;
  olderThanDays: number | null;
  protect: string[];
};

export type Rule = RuleFields & {
  mode: RuleMode;
  updatedBy: string | null;
  updatedAt: string | null;
};

export type RepoRule = Rule & { name: string };

export type Rules = {
  default: Rule;
  repos: RepoRule[];
};

export type RuleKind = "general" | "custom";

export type Removal = {
  repo: string;
  tag: string;
  pushedAt: string;
  approximate: boolean;
  rule: RuleKind;
};

export type Scope = {
  pattern: string;
  access: "pull" | "push";
};

export type Account = {
  username: string;
  role: "admin" | "member" | "system";
  twoStep: "on" | "off" | "required" | null;
  description: string | null;
  scopes: Scope[] | null;
  lastUsedAt: string | null;
  createdBy: string | null;
  passkeyCount: number;
  imageCount: number;
  lastSignInAt: string | null;
  canReset: boolean;
  canRemove: boolean;
};

export type AccountPassword = {
  username: string;
  password: string;
};

export type SystemAccountBody = {
  description: string | null;
  scopes: Scope[];
};

export type SystemSecret = {
  username: string;
  secret: string;
};

export type Passkey = {
  id: string;
  nickname: string;
  createdAt: string;
  lastUsedAt: string | null;
  backedUp: boolean;
  provider: string | null;
};

export type PasskeyAdded = Pick<Passkey, "id" | "nickname">;

export type TagsChanged = {
  code: string;
  message: string;
  tags: string[];
};
