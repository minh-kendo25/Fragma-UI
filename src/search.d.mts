export function normalizeSearch(text: string): string
export function searchPieces<T>(
  pieces: T[],
  query: string,
  taxonomy: unknown,
  extras?: ReadonlyMap<string, { title: string; tags: string }>,
): T[]
