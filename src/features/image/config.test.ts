import { expect, test } from "vitest";
import { image } from "@/mocks/fixtures";
import { labelLines, platformLabel, startCommand } from "./config";

const [amd64, arm64] = image.platforms;
const { config } = amd64;

test("a platform reads as os/arch", () => {
  expect(platformLabel(amd64)).toBe("linux/amd64");
  expect(platformLabel(arm64)).toBe("linux/arm64");
});

test("the start command is the entrypoint, then cmd, as one JSON array", () => {
  expect(startCommand(config)).toBe('["java", "-jar", "/app/app.jar"]');
  expect(startCommand({ ...config, cmd: ["--port", "8080"] })).toBe(
    '["java", "-jar", "/app/app.jar", "--port", "8080"]',
  );
  expect(startCommand({ ...config, entrypoint: null })).toBeNull();
});

test("each label is one key=value line", () => {
  expect(labelLines(config)).toEqual([
    "org.opencontainers.image.version=2.3.0",
    "org.opencontainers.image.created=2026-10-25T08:12:44Z",
  ]);
});
