import entries from "@/content/buyers-guides.json";
import { isLiveStatus } from "@/lib/live-stock";
import type { stockIdentity } from "@/lib/stock-title";

type Check = { question: string; answer: string; variant?: string };
type Guide = {
  make: string;
  model: string;
  generation?: string;
  slug: string;
  intro: string;
  checks: Check[];
  draft?: boolean;
};

const library: Guide[] = entries;

// One catalogue powers the index, static routes, advert links and sitemap.
export const guides = library
  .filter((entry) => !entry.draft)
  .map((entry) => ({
    ...entry,
    name: [entry.make, entry.model, entry.generation && `(${entry.generation})`]
      .filter(Boolean)
      .join(" "),
    href: `/buyers-guides/${entry.slug}`,
  }));

// DealerKit can supply Huracan without the accent and split xDrive 40d.
function words(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[-\s]+/g, " ")
    .replace(/\bxdrive (?=\d)/g, "xdrive")
    .trim();
}

export function advertGuide(
  car: ReturnType<typeof stockIdentity>,
  status: unknown,
) {
  if (!isLiveStatus(status)) return;
  const matches = guides.filter(
    (guide) =>
      words(guide.make) === words(car.make) &&
      words(guide.model) === words(car.model) &&
      guide.generation === car.generation?.split(".")[0],
  );
  if (matches.length !== 1) return;
  const [guide] = matches;
  const name = ` ${words(car.name)} `;
  const check =
    guide.checks.find(
      (item) => item.variant && name.includes(` ${words(item.variant)} `),
    ) ?? guide.checks.find((item) => !item.variant);
  if (check) return { guide, check };
}
