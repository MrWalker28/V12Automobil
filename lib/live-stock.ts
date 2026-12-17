// DealerKit supplies free-text statuses. Keep unknown and non-live states out.
const liveStatuses = new Set([
  "active",
  "advertised",
  "available",
  "for sale",
  "in stock",
  "live",
  "published",
]);

export function isLiveStatus(value: unknown) {
  return (
    typeof value === "string" &&
    liveStatuses.has(
      value
        .trim()
        .toLowerCase()
        .replace(/[-_\s]+/g, " "),
    )
  );
}

// Use the same public addresses on guides and in the sitemap.
export function liveAdvertPath(id: unknown, status: unknown) {
  if (
    typeof id === "string" &&
    /^[A-Za-z0-9_-]+$/.test(id) &&
    isLiveStatus(status)
  ) {
    return `/inventory/${id}`;
  }
}
