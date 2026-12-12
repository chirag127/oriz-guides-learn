import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { type ChartSpec, chartSeries } from '../../lib/chart-spec';

const COLORS = ['#2563eb', '#16a34a', '#d97706', '#9333ea', '#dc2626'];

function compact(value: number): string {
  return new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(value);
}

export default function ChartImpl({ spec }: { readonly spec: ChartSpec }) {
  const series = chartSeries(spec);
  const data = spec.data as Record<string, string | number>[];
  const axis = { stroke: 'currentColor', fontSize: 12 };
  const tooltip = (
    <Tooltip
      formatter={(value) => (typeof value === 'number' ? value.toLocaleString('en-IN') : String(value))}
      contentStyle={{ background: 'var(--popover)', color: 'var(--popover-foreground)', borderRadius: 8 }}
    />
  );

  return (
    <ResponsiveContainer width="100%" height="100%">
      {spec.type === 'line' ? (
        <LineChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
          <CartesianGrid strokeOpacity={0.2} />
          <XAxis dataKey={spec.xKey} {...axis} />
          <YAxis tickFormatter={compact} {...axis} />
          {tooltip}
          {series.length > 1 && <Legend />}
          {series.map((s, index) => (
            <Line key={s.key} dataKey={s.key} name={s.label} stroke={COLORS[index % COLORS.length]} strokeWidth={2} />
          ))}
        </LineChart>
      ) : (
        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
          <CartesianGrid strokeOpacity={0.2} vertical={false} />
          <XAxis dataKey={spec.xKey} {...axis} interval={0} tick={{ fontSize: 11 }} />
          <YAxis tickFormatter={compact} {...axis} />
          {tooltip}
          {series.length > 1 && <Legend />}
          {series.map((s, index) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.label}
              fill={COLORS[index % COLORS.length]}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}
