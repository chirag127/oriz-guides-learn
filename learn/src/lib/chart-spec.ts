export interface ChartSeries {
  readonly key: string;
  readonly label: string;
}

export interface ChartSpec {
  readonly type: 'bar' | 'line';
  readonly title: string;
  readonly xKey: string;
  readonly yKey?: string;
  readonly series?: readonly ChartSeries[];
  readonly unit?: string;
  readonly data: readonly Record<string, string | number>[];
}

/** The series to draw: `series` when given, else one series from `yKey`. */
export function chartSeries(spec: ChartSpec): ChartSeries[] {
  if (spec.series && spec.series.length > 0) return [...spec.series];
  if (spec.yKey) return [{ key: spec.yKey, label: spec.unit ?? spec.yKey }];
  return [];
}

export function formatValue(value: string | number | undefined): string {
  if (typeof value === 'number') return value.toLocaleString('en-IN');
  return value ?? '';
}
