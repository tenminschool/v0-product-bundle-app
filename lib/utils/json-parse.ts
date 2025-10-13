export const JSONparse = <T = any>(
  str: string | null | undefined,
  fallback: T | null = null
): T | null => {
  if (!str) return fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
};
