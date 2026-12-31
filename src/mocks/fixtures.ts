import type {
  PublicKeyCredentialCreationOptionsJSON,
  PublicKeyCredentialRequestOptionsJSON,
} from "@simplewebauthn/browser";
import type {
  AccessToken,
  Account,
  ActivityClient,
  ActivityFeed,
  ActivityRow,
  Health,
  ImageConfig,
  ImageDetail,
  LoginNext,
  Me,
  Mfa,
  Overview,
  Passkey,
  PasskeyAdded,
  Platform,
  Readme,
  ReadmeImage,
  RepoDetail,
  RepoPage,
  RepoPlatform,
  RepoSummary,
  RepoTag,
  Rules,
  Scan,
  Scans,
  TagsChanged,
  TotpSetup,
  Vulns,
} from "@/types/api";

export const FIXTURE_NOW = new Date("2026-10-26T16:30:00+07:00");

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const MB = 1_000_000;

function ago(ms: number) {
  return new Date(FIXTURE_NOW.getTime() - ms).toISOString();
}

const KB = 1_000;

function sha256(head: string, tail: string) {
  return `sha256:${head}${tail}${"0".repeat(56)}`;
}

const SYSTEM_ACCOUNTS = ["hub-bot", "ci-bot"];

export const me: Me = {
  username: "thomas",
  admin: true,
  passkeyCount: 3,
  registryHost: "registry.tom-box.stream",
  mfaSetupRequired: false,
  twoStep: true,
  systemAccounts: SYSTEM_ACCOUNTS,
};

export const member: Me = {
  username: "minh",
  admin: false,
  passkeyCount: 1,
  registryHost: "registry.tom-box.stream",
  mfaSetupRequired: false,
  twoStep: false,
  systemAccounts: SYSTEM_ACCOUNTS,
};

export const mfaLogin: LoginNext = {
  next: "mfa",
  methods: ["totp", "passkey", "recovery"],
};

export const mfa: Mfa = {
  enabled: true,
  required: true,
  totpSince: null,
  passkeyCount: 3,
  recoveryCodesLeft: 10,
  defaultMethod: "passkey",
};

export const appMfa: Mfa = {
  ...mfa,
  totpSince: ago(12 * DAY),
  defaultMethod: "totp",
};

export const memberMfa: Mfa = {
  enabled: false,
  required: false,
  totpSince: null,
  passkeyCount: 1,
  recoveryCodesLeft: 0,
  defaultMethod: null,
};

export const totpSetup: TotpSetup = {
  secret: "JBSWY3DPEHPK3PXP4QZEWM7K",
  uri: "otpauth://totp/Thomas'%20Hub:thomas?secret=JBSWY3DPEHPK3PXP4QZEWM7K&issuer=Thomas'%20Hub",
};

export const tokens: AccessToken[] = [
  {
    id: "workstation",
    name: "Workstation",
    scope: "write",
    createdAt: ago(61 * DAY),
    expiresAt: ago(-35 * DAY),
    lastUsedAt: ago(3 * HOUR),
    lastUsedAddr: "113.161.42.7",
  },
  {
    id: "jetson-orin",
    name: "Jetson Orin",
    scope: "read",
    createdAt: ago(62 * DAY),
    expiresAt: null,
    lastUsedAt: ago(DAY),
    lastUsedAddr: "27.72.98.110",
  },
  {
    id: "github-actions",
    name: "GitHub Actions",
    scope: "write",
    createdAt: ago(21 * DAY),
    expiresAt: ago(-60 * DAY),
    lastUsedAt: ago(20 * MINUTE),
    lastUsedAddr: "140.82.112.3",
  },
];

export const oldTokens: AccessToken[] = [
  {
    id: "old-laptop",
    name: "Old laptop",
    scope: "write",
    createdAt: ago(90 * DAY),
    expiresAt: ago(-3 * DAY),
    lastUsedAt: ago(14 * DAY),
    lastUsedAddr: "113.161.42.7",
  },
  {
    id: "test-runner",
    name: "Test runner",
    scope: "read",
    createdAt: ago(120 * DAY),
    expiresAt: ago(5 * DAY),
    lastUsedAt: ago(35 * DAY),
    lastUsedAddr: "10.0.4.12",
  },
];

export const NEW_TOKEN = "thub_8fK2mQ7xLr4Vb9Np1Tz6Hc3Wd5Ys0Ga2Je8UkQ7z";

export const recoveryCodes = [
  "7kq2m-x9d4f",
  "h3rz8-pl6wn",
  "b5tc1-qj7ve",
  "m8nys-4kd2a",
  "w2fg6-r9hxt",
  "c4pvj-1zb8q",
  "t7ek3-n5mry",
  "a9wd2-g6xqp",
  "r1hb7-v3tzk",
  "n6qx4-e8jcf",
];

export const health: Health = {
  registry: "up",
  lastSyncAt: ago(2 * MINUTE),
};

export const healthDown: Health = {
  registry: "down",
  lastSyncAt: ago(13 * HOUR + 30 * MINUTE),
};

export const overview: Overview = {
  repositories: 7,
  tags: 26,
  images: 19,
  storedBytes: 1_700 * MB,
  diskTotalBytes: 45_000 * MB,
  diskFreeBytes: 31_200 * MB,
  recentPushes: [
    {
      repo: "notiguide/backend",
      tag: "2.3.0",
      digest: "sha256:3f2a9c1e",
      pushedBy: "thomas",
      pushedAt: ago(3 * HOUR),
      alsoLatest: true,
    },
    {
      repo: "notiguide/backend",
      tag: "dev-7f3c2a1",
      digest: "sha256:0b6c5d18",
      pushedBy: "thomas",
      pushedAt: ago(26 * HOUR),
      alsoLatest: false,
    },
    {
      repo: "notiguide/admin-web",
      tag: "1.8.1",
      digest: "sha256:91c077ab",
      pushedBy: "thomas",
      pushedAt: ago(28 * HOUR),
      alsoLatest: true,
    },
    {
      repo: "notiguide/client-web",
      tag: "0.9.4",
      digest: "sha256:5be80d42",
      pushedBy: "minh",
      pushedAt: ago(2 * DAY),
      alsoLatest: true,
    },
    {
      repo: "hub/api",
      tag: "1.0.0",
      digest: "sha256:c41d2e90",
      pushedBy: "thomas",
      pushedAt: ago(4 * DAY),
      alsoLatest: false,
    },
  ],
  gc: {
    finishedAt: ago(22 * DAY + 13 * HOUR + 30 * MINUTE),
    dryRun: false,
    result: "ok",
    removedFiles: 17,
    nextRun: ago(-(5 * DAY + 10 * HOUR + 30 * MINUTE)),
  },
  needsAttention: [
    {
      repo: "notiguide/backend",
      tag: "2.3.0",
      digest: "sha256:3f2a9c1e",
      critical: 1,
      high: 2,
    },
    {
      repo: "infra/caddy",
      tag: "2.10.2",
      digest: "sha256:7d1e4a20",
      critical: 0,
      high: 2,
    },
    {
      repo: "jetson/edge-agent",
      tag: "0.6.1",
      digest: "sha256:a83f11c5",
      critical: 0,
      high: 1,
    },
  ],
  repoSizes: [
    { name: "jetson/edge-agent", sizeBytes: 690 * MB },
    { name: "notiguide/backend", sizeBytes: 412 * MB },
    { name: "notiguide/admin-web", sizeBytes: 236 * MB },
    { name: "hub/api", sizeBytes: 214 * MB },
    { name: "notiguide/client-web", sizeBytes: 188 * MB },
    { name: "infra/caddy", sizeBytes: 132 * MB },
    { name: "hub/web", sizeBytes: 71 * MB },
  ],
  lastSyncAt: ago(2 * MINUTE),
  stale: false,
};

export const repos: RepoPage = {
  items: [
    {
      name: "notiguide/backend",
      tagCount: 6,
      sizeBytes: 412 * MB,
      pullCount: 128,
      lastPushedAt: ago(3 * HOUR),
      lastPushedBy: "thomas",
    },
    {
      name: "notiguide/admin-web",
      tagCount: 5,
      sizeBytes: 236 * MB,
      pullCount: 64,
      lastPushedAt: ago(28 * HOUR),
      lastPushedBy: "thomas",
    },
    {
      name: "notiguide/client-web",
      tagCount: 4,
      sizeBytes: 188 * MB,
      pullCount: 51,
      lastPushedAt: ago(2 * DAY),
      lastPushedBy: "minh",
    },
    {
      name: "hub/api",
      tagCount: 2,
      sizeBytes: 214 * MB,
      pullCount: 9,
      lastPushedAt: ago(4 * DAY),
      lastPushedBy: "thomas",
    },
    {
      name: "hub/web",
      tagCount: 2,
      sizeBytes: 71 * MB,
      pullCount: 9,
      lastPushedAt: ago(4 * DAY + MINUTE),
      lastPushedBy: "thomas",
    },
    {
      name: "infra/caddy",
      tagCount: 3,
      sizeBytes: 132 * MB,
      pullCount: 22,
      lastPushedAt: ago(14 * DAY),
      lastPushedBy: "thomas",
    },
    {
      name: "jetson/edge-agent",
      tagCount: 4,
      sizeBytes: 690 * MB,
      pullCount: 37,
      lastPushedAt: ago(21 * DAY),
      lastPushedBy: "lan",
    },
  ],
  total: 7,
  stale: false,
};

export const olderRepos: RepoSummary[] = [
  {
    name: "jetson/camera-bridge",
    tagCount: 3,
    sizeBytes: 58 * MB,
    pullCount: 12,
    lastPushedAt: ago(42 * DAY),
    lastPushedBy: "lan",
  },
  {
    name: "infra/postgres-backup",
    tagCount: 2,
    sizeBytes: 46 * MB,
    pullCount: 4,
    lastPushedAt: ago(60 * DAY),
    lastPushedBy: "thomas",
  },
  {
    name: "test/alpine",
    tagCount: 1,
    sizeBytes: 3.6 * MB,
    pullCount: 2,
    lastPushedAt: ago(90 * DAY),
    lastPushedBy: "thomas",
  },
  ...Array.from({ length: 15 }, (_, i) => ({
    name: `scratch/build-${String(i + 1).padStart(2, "0")}`,
    tagCount: 1,
    sizeBytes: 5 * MB,
    pullCount: 0,
    lastPushedAt: null,
    lastPushedBy: null,
  })),
];

const AMD64: Platform = { os: "linux", arch: "amd64", variant: null };
const ARM64: Platform = { os: "linux", arch: "arm64", variant: "v8" };

const ADMIN_RIGHTS = {
  canRemoveTag: true,
  canDeleteImage: true,
  canCheck: true,
};

function onPlatforms(
  vulns: Vulns,
  ...platforms: [Platform, string, number][]
): RepoPlatform[] {
  return platforms.map(([platform, digest, sizeBytes]) => ({
    ...platform,
    digest,
    sizeBytes,
    vulns,
    canCheck: true,
  }));
}

const CURRENT = onPlatforms(
  { status: "done", critical: 1, high: 2 },
  [AMD64, sha256("a91e", "44c0"), 168 * MB],
  [ARM64, sha256("7d02", "be31"), 166.9 * MB],
);
const DEV = onPlatforms({ status: "none", critical: 0, high: 0 }, [
  ARM64,
  sha256("0b6c", "5d18"),
  171 * MB,
]);
const PREVIOUS = onPlatforms(
  { status: "done", critical: 0, high: 0 },
  [AMD64, sha256("c2e8", "71a9"), 166 * MB],
  [ARM64, sha256("5f43", "0d6e"), 165.2 * MB],
);
const OLD = onPlatforms({ status: "failed", critical: 0, high: 0 }, [
  AMD64,
  sha256("44f0", "e7b2"),
  158 * MB,
]);

export const repo: RepoDetail = {
  ...repos.items[0],
  tags: [
    {
      tag: "latest",
      digest: sha256("3f2a", "9c1e"),
      kind: "image",
      platforms: CURRENT,
      sizeBytes: 168 * MB,
      pullCount: 41,
      createdAt: ago(3 * HOUR + 12 * MINUTE),
      pushedAt: ago(3 * HOUR),
      pushedBy: "thomas",
      approximate: false,
      vulns: { status: "done", critical: 1, high: 2 },
      ...ADMIN_RIGHTS,
    },
    {
      tag: "2.3.0",
      digest: sha256("3f2a", "9c1e"),
      kind: "image",
      platforms: CURRENT,
      sizeBytes: 168 * MB,
      pullCount: 12,
      createdAt: ago(3 * HOUR + 12 * MINUTE),
      pushedAt: ago(3 * HOUR + MINUTE),
      pushedBy: "thomas",
      approximate: false,
      vulns: { status: "done", critical: 1, high: 2 },
      ...ADMIN_RIGHTS,
    },
    {
      tag: "dev-7f3c2a1",
      digest: sha256("0b6c", "5d18"),
      kind: "image",
      platforms: DEV,
      sizeBytes: 171 * MB,
      pullCount: 4,
      createdAt: ago(26 * HOUR + 9 * MINUTE),
      pushedAt: ago(26 * HOUR),
      pushedBy: "thomas",
      approximate: false,
      vulns: { status: "none", critical: 0, high: 0 },
      ...ADMIN_RIGHTS,
    },
    {
      tag: "2.2.1",
      digest: sha256("8d17", "a4c3"),
      kind: "image",
      platforms: PREVIOUS,
      sizeBytes: 166 * MB,
      pullCount: 37,
      createdAt: ago(6 * DAY + 14 * MINUTE),
      pushedAt: ago(6 * DAY),
      pushedBy: "thomas",
      approximate: false,
      vulns: { status: "done", critical: 0, high: 0 },
      ...ADMIN_RIGHTS,
    },
    {
      tag: "2.2.0",
      digest: sha256("8d17", "a4c3"),
      kind: "image",
      platforms: PREVIOUS,
      sizeBytes: 166 * MB,
      pullCount: 19,
      createdAt: ago(6 * DAY + 14 * MINUTE),
      pushedAt: ago(21 * DAY),
      pushedBy: "minh",
      approximate: false,
      vulns: { status: "done", critical: 0, high: 0 },
      ...ADMIN_RIGHTS,
    },
    {
      tag: "2.1.4",
      digest: sha256("44f0", "e7b2"),
      kind: "image",
      platforms: OLD,
      sizeBytes: 158 * MB,
      pullCount: 14,
      createdAt: ago(60 * DAY + 11 * MINUTE),
      pushedAt: ago(60 * DAY),
      pushedBy: "thomas",
      approximate: false,
      vulns: { status: "failed", critical: 0, high: 0 },
      ...ADMIN_RIGHTS,
    },
  ],
  stale: false,
};

export const signature: RepoTag = {
  tag: "sha256-3f2a8c41.sig",
  digest: sha256("9a0e", "11d4"),
  kind: "artifact",
  platforms: [],
  sizeBytes: 1_200,
  pullCount: 9,
  createdAt: null,
  pushedAt: ago(3 * HOUR + 2 * MINUTE),
  pushedBy: "thomas",
  approximate: false,
  vulns: null,
  ...ADMIN_RIGHTS,
  canCheck: false,
};

const IMAGE_CONFIG: ImageConfig = {
  created: ago(DAY + HOUR + 18 * MINUTE),
  entrypoint: ["java", "-jar", "/app/app.jar"],
  cmd: null,
  user: "10001",
  workingDir: "/app",
  ports: ["8080/tcp"],
  env: [
    "JAVA_HOME=/opt/java/openjdk",
    "TZ=Asia/Ho_Chi_Minh",
    "APP_ENV=production",
    "JAVA_TOOL_OPTIONS=-XX:MaxRAMPercentage=75 -XX:+UseZGC -Dfile.encoding=UTF-8 -Dspring.profiles.active=production,metrics -Duser.timezone=Asia/Ho_Chi_Minh",
    "DB_PASSWORD=n0tiguide-db-2026",
    "SMTP_TOKEN=sg_live_4f9c2e71",
  ],
  labels: {
    "org.opencontainers.image.version": "2.3.0",
    "org.opencontainers.image.created": "2026-10-25T08:12:44Z",
  },
};

const BUILD_STEPS = [
  "# ubuntu:24.04  ADD file:… in /",
  "RUN apt-get update && apt-get install -y --no-install-recommends tzdata curl ca-certificates",
  "COPY /opt/java/openjdk /opt/java/openjdk  # eclipse-temurin:21-jre",
  "RUN useradd --uid 10001 --no-create-home app",
  "COPY build/libs/app.jar /app/app.jar",
];

function layers(tail: string, sizes: number[]) {
  return sizes.map((sizeBytes, i) => ({
    digest: sha256(`1a7${i}`, tail),
    sizeBytes,
    compression: "zstd",
    command: BUILD_STEPS[i],
  }));
}

export const image: ImageDetail = {
  digest: sha256("3f2a", "9c1e"),
  mediaType: "application/vnd.oci.image.index.v1+json",
  tags: ["latest", "2.3.0"],
  attestations: 2,
  pushedAt: ago(3 * HOUR + MINUTE),
  approximate: false,
  pushedBy: "thomas",
  pullCount: 53,
  canDeleteImage: true,
  platforms: [
    {
      ...AMD64,
      digest: sha256("a91e", "44c0"),
      sizeBytes: 168 * MB,
      config: IMAGE_CONFIG,
      layers: layers("44c0", [
        29.1 * MB,
        18.6 * MB,
        55.1 * MB,
        1.6 * KB,
        65.2 * MB,
      ]),
    },
    {
      ...ARM64,
      digest: sha256("7d02", "be31"),
      sizeBytes: 166.9 * MB,
      config: IMAGE_CONFIG,
      layers: layers("be31", [
        28.9 * MB,
        18.2 * MB,
        54.6 * MB,
        1.6 * KB,
        65.2 * MB,
      ]),
    },
  ],
  stale: false,
};

export const accounts: Account[] = [
  {
    username: "thomas",
    role: "admin",
    twoStep: "on",
    description: null,
    scopes: null,
    lastUsedAt: null,
    createdBy: null,
    passkeyCount: 3,
    imageCount: 13,
    lastSignInAt: ago(0),
    canReset: false,
    canRemove: false,
  },
  {
    username: "lan",
    role: "member",
    twoStep: "on",
    description: null,
    scopes: null,
    lastUsedAt: null,
    createdBy: null,
    passkeyCount: 2,
    imageCount: 4,
    lastSignInAt: ago(5 * HOUR),
    canReset: true,
    canRemove: true,
  },
  {
    username: "minh",
    role: "member",
    twoStep: "off",
    description: null,
    scopes: null,
    lastUsedAt: null,
    createdBy: null,
    passkeyCount: 1,
    imageCount: 2,
    lastSignInAt: ago(2 * DAY),
    canReset: true,
    canRemove: true,
  },
  {
    username: "hub-bot",
    role: "system",
    twoStep: null,
    description: null,
    scopes: null,
    lastUsedAt: null,
    createdBy: null,
    passkeyCount: 0,
    imageCount: 0,
    lastSignInAt: null,
    canReset: false,
    canRemove: false,
  },
  {
    username: "ci-bot",
    role: "system",
    twoStep: null,
    description: "GitHub Actions for notiguide",
    scopes: [
      { pattern: "notiguide/*", access: "push" },
      { pattern: "jetson/*", access: "pull" },
    ],
    lastUsedAt: ago(2 * HOUR),
    createdBy: "thomas",
    passkeyCount: 0,
    imageCount: 1,
    lastSignInAt: null,
    canReset: true,
    canRemove: true,
  },
];

export const NEW_PASSWORD = "Xk7mPq2vRt9wNb4cHs6dJf8g";

export const NEW_SECRET = "thub_sys_Q4m8Zx2Lr7Vb1Np9Tc5Hd3Wy6Fs0Ka2Je4U";

export const passkeys: Passkey[] = [
  {
    id: "aWNsb3VkLWtleWNoYWlu",
    nickname: "iCloud Keychain",
    createdAt: ago(23 * DAY),
    lastUsedAt: ago(2 * DAY),
    backedUp: true,
    provider: "iCloud",
  },
  {
    id: "d2luZG93cy1oZWxsbw",
    nickname: "Windows Hello · DESKTOP-THOMAS",
    createdAt: ago(14 * DAY),
    lastUsedAt: ago(2 * HOUR),
    backedUp: false,
    provider: "Windows Hello",
  },
  {
    id: "c2Ftc3VuZy1wYXNz",
    nickname: "Samsung Pass · Galaxy S24",
    createdAt: ago(8 * DAY),
    lastUsedAt: ago(DAY),
    backedUp: false,
    provider: "Samsung Pass",
  },
];

export const memberPasskeys: Passkey[] = [
  {
    id: "Z29vZ2xlLXBhc3N3b3Jk",
    nickname: "Google Password Manager",
    createdAt: ago(6 * DAY),
    lastUsedAt: ago(2 * DAY),
    backedUp: true,
    provider: "Google",
  },
];

export const passkeyAdded: PasskeyAdded = {
  id: "bmV3LXBhc3NrZXk",
  nickname: "Chrome on Windows",
};

const RP_ID = "localhost";
const CHALLENGE = "Zml4dHVyZS1jaGFsbGVuZ2U";
const PASSKEY_TIMEOUT_MS = 5 * MINUTE;

export function creationOptions(
  username: string,
): PublicKeyCredentialCreationOptionsJSON {
  return {
    rp: { id: RP_ID, name: "Thomas' Hub" },
    user: { id: btoa(username), name: username, displayName: username },
    challenge: CHALLENGE,
    pubKeyCredParams: [
      { type: "public-key", alg: -7 },
      { type: "public-key", alg: -257 },
    ],
    timeout: PASSKEY_TIMEOUT_MS,
    authenticatorSelection: {
      residentKey: "required",
      userVerification: "required",
    },
    attestation: "none",
  };
}

export const requestOptions: PublicKeyCredentialRequestOptionsJSON = {
  challenge: CHALLENGE,
  rpId: RP_ID,
  userVerification: "required",
  timeout: PASSKEY_TIMEOUT_MS,
};

export const gcDryRun: Overview["gc"] = {
  finishedAt: ago(22 * DAY + 13 * HOUR + 30 * MINUTE),
  dryRun: true,
  result: "ok",
  removedFiles: 17,
  nextRun: ago(-(5 * DAY + 10 * HOUR + 30 * MINUTE)),
};

export const gcFailed: Overview["gc"] = {
  finishedAt: ago(22 * DAY + 13 * HOUR + 30 * MINUTE),
  dryRun: false,
  result: "failed",
  removedFiles: null,
  nextRun: ago(-(5 * DAY + 10 * HOUR + 30 * MINUTE)),
};

const MEMBER_DIGEST = sha256("8d17", "a4c3");

export const memberRepo: RepoDetail = {
  ...repo,
  tags: repo.tags.map((row) => ({
    ...row,
    canRemoveTag: row.pushedBy === member.username,
    canDeleteImage: false,
    canCheck: row.digest === MEMBER_DIGEST,
    platforms: row.platforms.map((platform) => ({
      ...platform,
      canCheck: row.digest === MEMBER_DIGEST,
    })),
  })),
};

export const tagsChanged: TagsChanged = {
  code: "tags_changed",
  message: "The tags on this image changed",
  tags: ["latest", "2.3.0", "stable"],
};

export const README_IMAGE =
  "/api/readme-images/7c1e0b9a4f2d4e61a0c3b8d5e9f1a270";

export const readme: Readme = {
  markdown: [
    "# notiguide/backend",
    "",
    "The API behind Notiguide: notification rules, delivery and the admin endpoints. Built for `linux/amd64` and `linux/arm64` (Jetson Orin).",
    "",
    "## Run it",
    "",
    "```",
    "docker run -d -p 8080:8080 \\",
    "  -e DATABASE_URL=postgres://… \\",
    "  registry.tom-box.stream/notiguide/backend:2.3.0",
    "```",
    "",
    "## Tags",
    "",
    "| Tag | Meaning |",
    "| --- | --- |",
    "| `latest` | The newest release |",
    "| `2.x.y` | Releases, never overwritten |",
    "| `dev-*` | Builds from `main`, for testing |",
    "",
    `![How a notification flows: rule, queue, delivery](${README_IMAGE})`,
    "",
    "## How it fits together",
    "",
    "```mermaid",
    "flowchart LR",
    "  Admin([Admin]) --> API[backend]",
    "  API --> DB[(Postgres)]",
    "  API -->|email| SMTP[Mail server]",
    "```",
    "",
    "## Before you deploy",
    "",
    "> [!WARNING]",
    "> `2.3.0` changes the database. Back it up first.",
    "",
    "- [x] Run the migrations",
    "- [ ] Set `SMTP_HOST`",
  ].join("\n"),
  updatedBy: "thomas",
  updatedAt: ago(2 * DAY),
  canEdit: true,
};

export const noReadme: Readme = {
  markdown: null,
  updatedBy: null,
  updatedAt: null,
  canEdit: true,
};

export const memberNoReadme: Readme = { ...noReadme, canEdit: false };

export const readmeImageSvg = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 200">',
  '<rect width="640" height="200" rx="12" fill="#e1edf1"/>',
  '<rect x="40" y="60" width="150" height="80" rx="10" fill="#00b8db"/>',
  '<rect x="245" y="60" width="150" height="80" rx="10" fill="#6d28d9" fill-opacity="0.7"/>',
  '<rect x="450" y="60" width="150" height="80" rx="10" fill="#047857" fill-opacity="0.7"/>',
  '<path d="M190 100h55M395 100h55" stroke="#526075" stroke-width="3"/>',
  "</svg>",
].join("");

export const readmeImage: ReadmeImage = {
  id: README_IMAGE.slice(README_IMAGE.lastIndexOf("/") + 1),
  url: README_IMAGE,
  sizeBytes: 48_213,
};

const BUILDX = "buildx 0.19 · linux/amd64";
const DOCKER = "docker 27.3 · linux/arm64";
const HUB: ActivityClient = { type: "hub" };
const GENERAL: ActivityClient = { type: "rule", rule: "general" };
const CUSTOM: ActivityClient = { type: "rule", rule: "custom" };
const GONE = { tagExists: false };

function event(
  age: number,
  action: ActivityRow["action"],
  ref: string,
  actor: string,
  client: string | ActivityClient,
  more: Partial<ActivityRow> = {},
): ActivityRow {
  const [name, tag = null] = ref.split(":");
  return {
    id: -age,
    at: ago(age),
    action,
    repo: name,
    tag,
    digest: image.digest,
    actor,
    client:
      typeof client === "string" ? { type: "tool", label: client } : client,
    tagExists: true,
    unexpected: null,
    ...more,
  };
}

export const activity: ActivityFeed = {
  items: [
    event(3 * MINUTE, "pull", "notiguide/backend:latest", "lan", DOCKER),
    event(
      42 * MINUTE,
      "pull",
      "hub/web",
      "thomas",
      "docker compose 2.31 · linux/arm64",
      { digest: sha256("6e1b", "f27a") },
    ),
    event(
      HOUR,
      "pull",
      "notiguide/backend:2.3.0",
      "hub-bot",
      "docker 27.3 · linux/amd64",
      { unexpected: "address" },
    ),
    event(
      2 * HOUR,
      "push",
      "notiguide/backend:dev-7f3c2a1",
      "ci-bot",
      "buildx 0.19 · linux/arm64",
    ),
    event(3 * HOUR, "push", "notiguide/backend:latest", "thomas", BUILDX),
    event(
      3 * HOUR + MINUTE,
      "push",
      "notiguide/backend:2.3.0",
      "thomas",
      BUILDX,
    ),
    event(
      5 * HOUR,
      "pull",
      "jetson/edge-agent:0.6.1",
      "lan",
      "containerd 1.7 · linux/arm64",
    ),
    event(25 * HOUR, "delete", "notiguide/backend:2.0.3", "thomas", HUB, GONE),
    event(26 * HOUR, "push", "notiguide/backend:dev-7f3c2a1", "thomas", BUILDX),
    event(
      27 * HOUR,
      "cleanup",
      "notiguide/backend:dev-1a9e0c4",
      "retention",
      GENERAL,
      GONE,
    ),
    event(
      2 * DAY,
      "cleanup",
      "jetson/edge-agent:0.4.9",
      "retention",
      CUSTOM,
      GONE,
    ),
    event(2 * DAY + HOUR, "push", "notiguide/client-web:0.9.4", "minh", DOCKER),
    event(
      2 * DAY + 2 * HOUR,
      "pull",
      "notiguide/backend:2.2.1",
      "minh",
      DOCKER,
    ),
    event(4 * DAY, "push", "hub/api:1.0.0", "thomas", BUILDX),
    event(
      4 * DAY + HOUR,
      "pull",
      "notiguide/backend",
      "lan",
      "containerd 1.7 · linux/arm64",
    ),
    event(5 * DAY, "delete", "notiguide/backend", "thomas", HUB, {
      ...GONE,
      digest: sha256("b04d", "92fe"),
    }),
    event(6 * DAY, "push", "notiguide/backend:2.2.1", "thomas", BUILDX),
    event(21 * DAY, "push", "notiguide/backend:2.2.0", "minh", DOCKER),
  ],
  next: null,
};

export const retention: Rules = {
  default: {
    mode: "preview",
    keepNewest: 10,
    olderThanDays: 30,
    protect: ["latest", "v*"],
    updatedBy: null,
    updatedAt: null,
  },
  repos: [
    {
      name: "jetson/edge-agent",
      mode: "live",
      keepNewest: 3,
      olderThanDays: 14,
      protect: ["latest", "v*"],
      updatedBy: "thomas",
      updatedAt: ago(12 * DAY),
    },
  ],
};

export const scan: Scan = {
  status: "done",
  scannedAt: ago(2 * HOUR),
  dbUpdatedAt: ago(6 * HOUR),
  counts: { critical: 1, high: 2, medium: 2, low: 2 },
  error: null,
  findings: [
    {
      id: "CVE-2022-42889",
      severity: "critical",
      pkg: "org.apache.commons:commons-text",
      installed: "1.9",
      fixed: "1.10.0",
      title: "Variable interpolation allows remote code execution",
      url: "https://nvd.nist.gov/vuln/detail/CVE-2022-42889",
      paths: ["app/app.jar → BOOT-INF/lib/commons-text-1.9.jar"],
      description:
        "Apache Commons Text performs variable interpolation that can run code from untrusted input through the script, dns and url lookups.",
      cvssScore: 9.8,
      cvssVector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
      publishedAt: "2022-10-13T13:15:10Z",
      fixStatus: "fixed",
    },
    {
      id: "CVE-2022-25647",
      severity: "high",
      pkg: "com.google.code.gson:gson",
      installed: "2.8.6",
      fixed: "2.8.9",
      title: "Deserializing untrusted data can exhaust memory",
      url: "https://nvd.nist.gov/vuln/detail/CVE-2022-25647",
      paths: ["app/app.jar → BOOT-INF/lib/gson-2.8.6.jar"],
      description:
        "Deserializing untrusted JSON with Gson's writeReplace can use too much memory.",
      cvssScore: 7.5,
      cvssVector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
      publishedAt: "2022-05-01T16:15:08Z",
      fixStatus: "fixed",
    },
    {
      id: "CVE-2023-44487",
      severity: "high",
      pkg: "io.netty:netty-codec-http2",
      installed: "4.1.94.Final",
      fixed: "4.1.100.Final",
      title: "HTTP/2 rapid reset can exhaust server resources",
      url: "https://nvd.nist.gov/vuln/detail/CVE-2023-44487",
      paths: ["app/app.jar → BOOT-INF/lib/netty-codec-http2-4.1.94.Final.jar"],
      description:
        "The HTTP/2 protocol lets a client open and cancel streams quickly, which can exhaust the server.",
      cvssScore: 7.5,
      cvssVector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
      publishedAt: "2023-10-10T14:15:10Z",
      fixStatus: "fixed",
    },
    {
      id: "CVE-2024-29025",
      severity: "medium",
      pkg: "io.netty:netty-codec-http",
      installed: "4.1.94.Final",
      fixed: "4.1.108.Final",
      title: "Multipart decoder can run out of memory",
      url: "https://nvd.nist.gov/vuln/detail/CVE-2024-29025",
      paths: ["app/app.jar → BOOT-INF/lib/netty-codec-http-4.1.94.Final.jar"],
      description:
        "Netty's HttpPostRequestDecoder can collect fields without a limit.",
      cvssScore: 5.3,
      cvssVector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L",
      publishedAt: "2024-03-25T20:15:08Z",
      fixStatus: "fixed",
    },
    {
      id: "CVE-2024-26308",
      severity: "medium",
      pkg: "org.apache.commons:commons-compress",
      installed: "1.21",
      fixed: "1.26.0",
      title: "Broken Pack200 file can run out of memory",
      url: "https://nvd.nist.gov/vuln/detail/CVE-2024-26308",
      paths: ["app/app.jar → BOOT-INF/lib/commons-compress-1.21.jar"],
      description:
        "A broken Pack200 file can make Commons Compress run out of memory.",
      cvssScore: 5.5,
      cvssVector: "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:N/I:N/A:H",
      publishedAt: "2024-02-19T09:15:38Z",
      fixStatus: "fixed",
    },
    {
      id: "CVE-2016-2781",
      severity: "low",
      pkg: "coreutils",
      installed: "9.4-3ubuntu6",
      fixed: null,
      title: "chroot --userspec can let a shell escape the session",
      url: "https://nvd.nist.gov/vuln/detail/CVE-2016-2781",
      paths: [],
      description:
        "chroot in coreutils, with --userspec, lets a local user escape to the parent session.",
      cvssScore: 6.5,
      cvssVector: "CVSS:3.0/AV:L/AC:L/PR:L/UI:N/S:C/C:N/I:H/A:N",
      publishedAt: "2017-02-07T15:59:00Z",
      fixStatus: "will_not_fix",
    },
    {
      id: "CVE-2022-3219",
      severity: "low",
      pkg: "gpgv",
      installed: "2.4.4-2ubuntu17",
      fixed: null,
      title: "Crafted compressed packets can stall gpg",
      url: "https://nvd.nist.gov/vuln/detail/CVE-2022-3219",
      paths: [],
      description: "gpg can be stalled by a crafted compressed packet.",
      cvssScore: 3.3,
      cvssVector: "CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:N/I:N/A:L",
      publishedAt: "2023-02-23T20:15:12Z",
      fixStatus: "affected",
    },
  ],
};

export const secretScan: Scan = {
  ...scan,
  counts: { critical: 1, high: 0, medium: 0, low: 0 },
  findings: [
    {
      id: "aws-access-key-id",
      severity: "critical",
      pkg: "AWS",
      installed: "",
      fixed: null,
      title: "AWS Access Key ID",
      url: null,
      paths: ["config.json"],
      description: null,
      cvssScore: null,
      cvssVector: null,
      publishedAt: null,
      fixStatus: null,
    },
  ],
};

export const scans: Scans = {
  scanner: "up",
  dbUpdatedAt: scan.dbUpdatedAt,
  images: { checked: 17, total: 19 },
  queue: [
    {
      ref: "notiguide/backend:dev-7f3c2a1",
      digest: DEV[0].digest,
      platform: ARM64,
      reason: "push",
      requestedBy: null,
      status: "running",
    },
    {
      ref: "hub/api:1.0.0",
      digest: sha256("c41d", "2e90"),
      platform: ARM64,
      reason: "manual",
      requestedBy: "thomas",
      status: "queued",
    },
  ],
  recent: [
    {
      ref: "notiguide/backend:2.3.0",
      digest: CURRENT[1].digest,
      platform: ARM64,
      counts: scan.counts,
      tookMs: 48_000,
      finishedAt: ago(2 * HOUR),
      error: null,
    },
    {
      ref: "notiguide/backend:2.3.0",
      digest: CURRENT[0].digest,
      platform: AMD64,
      counts: scan.counts,
      tookMs: 51_000,
      finishedAt: ago(2 * HOUR + MINUTE),
      error: null,
    },
    {
      ref: "jetson/edge-agent:0.6.0",
      digest: sha256("b7e2", "19f0"),
      platform: ARM64,
      counts: null,
      tookMs: 600_000,
      finishedAt: ago(12 * HOUR + 18 * MINUTE),
      error: "timeout",
    },
    {
      ref: "infra/caddy:2.10.2",
      digest: sha256("7d1e", "4a20"),
      platform: ARM64,
      counts: { critical: 0, high: 2, medium: 1, low: 4 },
      tookMs: 19_000,
      finishedAt: ago(12 * HOUR + 24 * MINUTE),
      error: null,
    },
    {
      ref: "notiguide/admin-web:1.8.1",
      digest: sha256("91c0", "77ab"),
      platform: ARM64,
      counts: { critical: 0, high: 0, medium: 0, low: 0 },
      tookMs: 12_000,
      finishedAt: ago(12 * HOUR + 27 * MINUTE),
      error: null,
    },
  ],
};

export const scansDown: Scans = {
  ...scans,
  scanner: "down",
  dbUpdatedAt: null,
  queue: [
    ...scans.queue.map((check) => ({ ...check, status: "queued" as const })),
    {
      ref: "infra/caddy:2.10.2",
      digest: sha256("e05a", "8c13"),
      platform: AMD64,
      reason: "nightly",
      requestedBy: null,
      status: "queued",
    },
  ],
};
