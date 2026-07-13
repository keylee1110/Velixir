export function isValidMarketplaceUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function isValidProductMarketplaceUrl(value: unknown): value is string {
  if (!isValidMarketplaceUrl(value)) return false;
  const url = new URL(value);
  const path = url.pathname.replace(/\/+$/, "");
  return path.length > 0 || url.search.length > 1;
}
