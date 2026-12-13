export interface PageSlice<T> {
  readonly items: readonly T[];
  readonly currentPage: number;
  readonly totalPages: number;
  readonly totalItems: number;
}

export function totalPageCount(totalItems: number, pageSize: number): number {
  if (pageSize <= 0) throw new Error('pageSize must be positive');
  return Math.max(1, Math.ceil(totalItems / pageSize));
}

export function paginate<T>(items: readonly T[], page: number, pageSize: number): PageSlice<T> {
  const totalPages = totalPageCount(items.length, pageSize);
  const currentPage = Math.min(Math.max(1, Math.trunc(page)), totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    currentPage,
    totalPages,
    totalItems: items.length,
  };
}

export function pageHref(baseHref: string, page: number): string {
  const clean = baseHref === '/' ? '/' : `${baseHref.replace(/\/+$/, '')}/`;
  if (page <= 1) return clean;
  return clean === '/' ? `/page/${page}/` : `${clean}page/${page}/`;
}
