import {
  startAuthentication,
  WebAuthnAbortService,
} from "@simplewebauthn/browser";
import { afterEach, expect, test, vi } from "vitest";
import { cancelPasskeyLogin, passkeyLogin } from "./api";

vi.mock("@simplewebauthn/browser", () => ({
  startAuthentication: vi.fn(),
  WebAuthnAbortService: { cancelCeremony: vi.fn() },
}));

const OPTIONS = { challenge: "abc" };

function holdFetch() {
  const answers: ((response: Response) => void)[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(() => new Promise<Response>((resolve) => answers.push(resolve))),
  );
  return (call: number) =>
    answers[call](
      Response.json(OPTIONS, {
        headers: { "Content-Type": "application/json" },
      }),
    );
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

test("a request that a newer one overtakes never starts its prompt", async () => {
  const answer = holdFetch();
  const older = passkeyLogin(true);
  void passkeyLogin(false);
  answer(1);
  await vi.waitFor(() => expect(startAuthentication).toHaveBeenCalledOnce());
  answer(0);
  await expect(older).rejects.toThrow("Superseded");
  expect(startAuthentication).toHaveBeenCalledOnce();
  expect(startAuthentication).toHaveBeenCalledWith({
    optionsJSON: OPTIONS,
    useBrowserAutofill: false,
  });
});

test("leaving Sign in stops a request still waiting for its options", async () => {
  const answer = holdFetch();
  const pending = passkeyLogin(true);
  cancelPasskeyLogin();
  answer(0);
  await expect(pending).rejects.toThrow("Superseded");
  expect(WebAuthnAbortService.cancelCeremony).toHaveBeenCalledOnce();
  expect(startAuthentication).not.toHaveBeenCalled();
});
