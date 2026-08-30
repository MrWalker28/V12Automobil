export const INVENTORY_PER_PAGE_COOKIE = "inventory_per_page";
export const INVENTORY_PER_PAGE_OPTIONS = [9, 10, 15, 25, 50] as const;

export const INVENTORY_FILTERS_OPEN_COOKIE = "inventory_filters_open";

// The filter sidebar changes how many cards fit per row (2 when open, 3
// when closed), so the per-page default follows the same grid: 9 divides
// evenly into the 3-per-row layout, 10 suits the narrower 2-per-row one.
export function getDefaultInventoryPerPage(filtersOpen: boolean) {
  return filtersOpen ? 10 : 9;
}
