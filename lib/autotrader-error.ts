export class AutotraderError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "AutotraderError";
    this.status = status;
  }
}

/**
 * Plain, serializable result for an Autotrader call. Server Actions must
 * *return* expected errors like this rather than throw them — a thrown
 * AutotraderError loses its class identity crossing the server/client
 * boundary (it arrives as a generic Error), so `instanceof` checks on the
 * client would silently fail.
 */
export type AutotraderResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string };

interface AutotraderErrorBody {
  message?: string;
  errors?: { message?: string }[];
}

const STATUS_FALLBACK: Record<number, string> = {
  401: "You're not authenticated with Autotrader. Please contact support.",
  403: "You're not authorised to do that. Please contact support.",
  404: "No stock was found.",
};

/**
 * Call this from a Server Action and `return` it — do not throw it.
 */
export async function readAutotraderError<T = never>(
  response: Response,
): Promise<AutotraderResult<T>> {
  let body: AutotraderErrorBody | undefined;
  try {
    body = (await response.json()) as AutotraderErrorBody;
  } catch {
    body = undefined;
  }

  const fallback =
    STATUS_FALLBACK[response.status] ??
    `Autotrader API error (${response.status}). Please try again.`;

  const message =
    body?.message?.trim() || body?.errors?.[0]?.message?.trim() || fallback;

  return { ok: false, status: response.status, message };
}

/** Client-side only: unwraps an AutotraderResult, throwing a real AutotraderError instance for a failed result. Safe to use with `instanceof` since the throw never crosses the server boundary. */
export function unwrapAutotraderResult<T>(result: AutotraderResult<T>): T {
  if (!result.ok) {
    throw new AutotraderError(result.status, result.message);
  }
  return result.data;
}
