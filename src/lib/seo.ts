export const DEFAULT_META_DESCRIPTION_MAX_LENGTH = 155;
export const DEFAULT_TITLE_MAX_LENGTH = 60;

export function clampMetaDescription(
  description: string,
  maxLength = DEFAULT_META_DESCRIPTION_MAX_LENGTH,
): string {
  const normalized = (description || "").replace(/\s+/g, " ").trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }

  const maxTextLength = Math.max(0, maxLength - 3);
  const truncated = normalized.slice(0, maxTextLength).trimEnd();
  const lastWordBoundary = truncated.lastIndexOf(" ");
  const safeBoundary = Math.floor(maxLength * 0.6);
  const cutText =
    lastWordBoundary >= safeBoundary
      ? truncated.slice(0, lastWordBoundary).trimEnd()
      : truncated;

  return `${cutText}...`;
}

export function clampSeoTitle(
  title: string,
  maxLength = DEFAULT_TITLE_MAX_LENGTH,
): string {
  const normalized = (title || "").replace(/\s+/g, " ").trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }

  const maxTextLength = Math.max(0, maxLength - 3);
  const truncated = normalized.slice(0, maxTextLength).trimEnd();
  const lastWordBoundary = truncated.lastIndexOf(" ");
  const safeBoundary = Math.floor(maxLength * 0.6);
  const cutText =
    lastWordBoundary >= safeBoundary
      ? truncated.slice(0, lastWordBoundary).trimEnd()
      : truncated;

  return `${cutText}...`;
}
