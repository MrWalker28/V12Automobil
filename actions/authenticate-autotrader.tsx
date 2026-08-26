"use server";

import { cookies } from "next/headers";

const BASE_URL = process.env.AUTOTRADER_BASE_URL!;
const KEY = process.env.AUTOTRADER_KEY!;
const SECRET = process.env.AUTOTRADER_SECRET!;

export const AUTOTRADER_TOKEN_COOKIE = "autotrader_access_token";
export const AUTOTRADER_TOKEN_EXPIRES_COOKIE = "autotrader_token_expires_at";

// Re-authenticate a little before the real expiry so an in-flight request
// never gets handed a token that expires mid-call.
const EXPIRY_BUFFER_MS = 60_000;

interface AutotraderAuthResponse {
  access_token: string;
  expires_at: string;
}

async function authenticate(): Promise<AutotraderAuthResponse> {
  const response = await fetch(`${BASE_URL}/authenticate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ key: KEY, secret: SECRET }).toString(),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Autotrader authentication failed (${response.status}): ${response.statusText}`,
    );
  }

  return response.json() as Promise<AutotraderAuthResponse>;
}

/**
 * Returns a valid Autotrader access token, reusing the one cached in
 * cookies until it's close to expiry and re-authenticating otherwise.
 */
export async function getAutotraderToken(): Promise<string> {
  const cookieStore = await cookies();
  const cachedToken = cookieStore.get(AUTOTRADER_TOKEN_COOKIE)?.value;
  const cachedExpiresAt = cookieStore.get(
    AUTOTRADER_TOKEN_EXPIRES_COOKIE,
  )?.value;

  if (cachedToken && cachedExpiresAt) {
    const expiresAt = new Date(cachedExpiresAt).getTime();
    if (expiresAt - EXPIRY_BUFFER_MS > Date.now()) {
      return cachedToken;
    }
  }

  const { access_token, expires_at } = await authenticate();

  try {
    const cookieOptions = {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      expires: new Date(expires_at),
    };
    cookieStore.set(AUTOTRADER_TOKEN_COOKIE, access_token, cookieOptions);
    cookieStore.set(
      AUTOTRADER_TOKEN_EXPIRES_COOKIE,
      expires_at,
      cookieOptions,
    );
  } catch {
    // Cookies can only be written from a Server Action or Route Handler.
    // If this ran during a page render, the freshly fetched token above is
    // still returned and used for this request — it just won't be cached
    // for the next one.
  }

  return access_token;
}
