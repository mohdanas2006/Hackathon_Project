export function parseChallengeDay(value, totalDays, fallbackDay = 12) {
  const maximum = Number(totalDays);
  const fallback = Number(fallbackDay);
  const candidate = typeof value === 'string' ? value.trim() : value;

  if (!Number.isInteger(maximum) || maximum < 1) return 1;
  if (candidate === '' || candidate === null || candidate === undefined) {
    return Number.isInteger(fallback) && fallback >= 1 && fallback <= maximum
      ? fallback
      : 1;
  }

  const parsed = Number(candidate);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > maximum) {
    return Number.isInteger(fallback) && fallback >= 1 && fallback <= maximum
      ? fallback
      : 1;
  }

  return parsed;
}
