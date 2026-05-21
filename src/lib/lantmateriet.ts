type TokenCache = {
  accessToken: string;
  expiresAt: number;
};

let cache: TokenCache | null = null;

async function getAccessToken(): Promise<string> {
  if (cache && cache.expiresAt > Date.now() + 10_000) {
    return cache.accessToken;
  }

  const clientId = process.env.LANTMATERIET_CLIENT_ID;
  const clientSecret = process.env.LANTMATERIET_CLIENT_SECRET;
  const scope = process.env.LANTMATERIET_SCOPE ?? "ogc-features:ngp.read";
  const tokenUrl =
    process.env.LANTMATERIET_TOKEN_URL ??
    "https://api.lantmateriet.se/oauth2/token";

  if (!clientId || !clientSecret) {
    throw new Error("Saknar LANTMATERIET_CLIENT_ID / LANTMATERIET_CLIENT_SECRET");
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const res = await fetch(tokenUrl, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      scope,
    }).toString(),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Lantmäteriet OAuth-fel: ${res.status} ${res.statusText}`);
  }

  const data = (await res.json()) as {
    access_token: string;
    expires_in: number;
  };

  cache = {
    accessToken: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };

  return cache.accessToken;
}

export async function lmFetch<T = unknown>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const base =
    process.env.LANTMATERIET_API_BASE ??
    "https://api.lantmateriet.se/ogc-features/v1";
  const token = await getAccessToken();

  const url = path.startsWith("http") ? path : `${base}${path}`;

  const res = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/geo+json",
      Authorization: `Bearer ${token}`,
      ...(init?.headers ?? {}),
    },
    cache: init?.cache ?? "no-store",
  });

  if (!res.ok) {
    throw new Error(
      `Lantmäteriet API-fel: ${res.status} ${res.statusText} (${url})`,
    );
  }

  return (await res.json()) as T;
}
