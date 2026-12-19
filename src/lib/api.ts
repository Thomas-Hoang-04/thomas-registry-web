const JSON_TYPE = "application/json";
const CODE_WITHOUT_BODY: Record<number, string> = { 429: "rate_limited" };

type Options = { method?: string; body?: unknown };

export class ApiError extends Error {
  // noinspection JSUnusedGlobalSymbols
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly data?: unknown,
  ) {
    super(message);
  }
}

export class NetworkError extends Error {}

function unreachable(): never {
  throw new NetworkError();
}

export async function api<T = void>(
  path: string,
  { method = "GET", body }: Options = {},
): Promise<T> {
  const json = body !== undefined && !(body instanceof Blob);
  const response = await fetch(path, {
    method,
    headers: json ? { "Content-Type": JSON_TYPE } : undefined,
    body: json ? JSON.stringify(body) : body,
  }).catch(unreachable);
  const isJson = response.headers.get("Content-Type")?.startsWith(JSON_TYPE);
  const data = isJson ? await response.json().catch(unreachable) : undefined;
  if (response.ok) return data;
  throw new ApiError(
    response.status,
    data?.code ?? CODE_WITHOUT_BODY[response.status] ?? "",
    data?.message ?? "",
    data,
  );
}
