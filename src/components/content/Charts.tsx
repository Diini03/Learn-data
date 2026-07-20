import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, Legend } from "recharts";

const primary = "hsl(158 62% 40%)";
const info = "hsl(210 85% 55%)";
const warning = "hsl(32 92% 55%)";
const muted = "hsl(220 8% 55%)";

const axisStyle = { fill: "hsl(var(--muted-foreground))", fontSize: 11 } as const;
const gridStroke = "hsl(var(--border))";

function ChartFrame({
  title,
  caption,
  children,
  height = 240,
}: {
  title?: string;
  caption?: string;
  children: React.ReactNode;
  height?: number;
}) {
  return (
    <figure className="not-prose my-8 rounded-xl border border-border/70 bg-card shadow-soft overflow-hidden">
      {title && (
        <div className="px-5 pt-4 pb-2 flex items-center justify-between gap-4 border-b border-border/50">
          <div>
            <h4 className="text-sm font-semibold text-foreground">{title}</h4>
            {caption && <p className="text-xs text-muted-foreground mt-0.5">{caption}</p>}
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Chart</span>
        </div>
      )}
      <div className="p-4" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children as any}
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

export function BarChartCard({
  data,
  xKey,
  yKey,
  title,
  caption,
}: {
  data: any[];
  xKey: string;
  yKey: string;
  title?: string;
  caption?: string;
}) {
  return (
    <ChartFrame title={title} caption={caption}>
      <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
        <XAxis dataKey={xKey} tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
        <Bar dataKey={yKey} fill={primary} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartFrame>
  );
}

export function LineChartCard({
  data,
  xKey,
  yKeys,
  title,
  caption,
}: {
  data: any[];
  xKey: string;
  yKeys: string[];
  title?: string;
  caption?: string;
}) {
  const colors = [primary, info, warning];
  return (
    <ChartFrame title={title} caption={caption}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
        <XAxis dataKey={xKey} tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        {yKeys.map((k, i) => (
          <Line key={k} type="monotone" dataKey={k} stroke={colors[i % colors.length]} strokeWidth={2} dot={false} />
        ))}
      </LineChart>
    </ChartFrame>
  );
}

export function AreaChartCard({
  data,
  xKey,
  yKey,
  title,
  caption,
}: {
  data: any[];
  xKey: string;
  yKey: string;
  title?: string;
  caption?: string;
}) {
  return (
    <ChartFrame title={title} caption={caption}>
      <AreaChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="area-p" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={primary} stopOpacity={0.4} />
            <stop offset="100%" stopColor={primary} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
        <XAxis dataKey={xKey} tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
        <Area type="monotone" dataKey={yKey} stroke={primary} strokeWidth={2} fill="url(#area-p)" />
      </AreaChart>
    </ChartFrame>
  );
}

export function DonutChartCard({
  data,
  title,
  caption,
}: {
  data: { name: string; value: number }[];
  title?: string;
  caption?: string;
}) {
  const palette = [primary, info, warning, muted, "hsl(280 60% 55%)"];
  return (
    <ChartFrame title={title} caption={caption} height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={2}
          stroke="hsl(var(--card))"
          strokeWidth={2}
        >
          {data.map((_, i) => <Cell key={i} fill={palette[i % palette.length]} />)}
        </Pie>
        <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 11 }} verticalAlign="bottom" />
      </PieChart>
    </ChartFrame>
  );
}
