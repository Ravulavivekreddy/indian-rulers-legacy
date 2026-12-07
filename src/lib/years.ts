/** Years are stored as numbers where negative values are BCE. */
export const formatYear = (year: number): string =>
  year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`;

export const formatRange = (start: number, end: number): string => {
  if (start < 0 && end < 0) return `${Math.abs(start)}–${Math.abs(end)} BCE`;
  if (start >= 0 && end >= 0) return `${start}–${end} CE`;
  return `${formatYear(start)} – ${formatYear(end)}`;
};

/** Length of a span in years, accounting for there being no year 0. */
export const spanYears = (start: number, end: number): number => {
  const span = end - start - (start < 0 && end > 0 ? 1 : 0);
  return Math.max(span, 1);
};
