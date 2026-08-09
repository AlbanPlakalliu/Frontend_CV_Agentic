import { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line,
} from "recharts";
import { colors, font, fitColor } from "../../lib/theme.js";

export function AnalyticsPage({ history }) {
  const allJobs = useMemo(() => history.flatMap((run) => run.jobs), [history]);

  const scoreByJob = allJobs.map((job) => ({
    name: job.title.length > 16 ? `${job.title.slice(0, 16)}…` : job.title,
    score: job.score ?? 0,
  }));

  const fitDistribution = useMemo(() => {
    const counts = {};
    for (const job of allJobs) {
      const key = (job.fit || "unknown").toLowerCase();
      counts[key] = (counts[key] || 0) + 1;
    }
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [allJobs]);

  const trendAcrossRuns = history.map((run, i) => ({
    run: `#${i + 1}`,
    avg: run.jobs.length ? Math.round(run.jobs.reduce((sum, j) => sum + (j.score || 0), 0) / run.jobs.length) : 0,
  }));

  if (allJobs.length === 0) {
    return (
      <div style={{ maxWidth: 560 }}>
        <h1 style={{ fontSize: 30, marginBottom: 8, color: colors.white, ...font.display }}>Analytics</h1>
        <p style={{ fontSize: 14, color: colors.mist, ...font.body }}>Run at least one analysis to see charts here.</p>
      </div>
    );
  }

  const tooltipStyle = { background: colors.inkSoft, border: `1px solid ${colors.panelBorder}`, fontSize: 12 };

  return (
    <div style={{ maxWidth: 920 }}>
      <h1 style={{ fontSize: 30, marginBottom: 24, color: colors.white, ...font.display }}>Analytics</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Score by job">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={scoreByJob}>
              <CartesianGrid stroke={colors.panelBorder} vertical={false} />
              <XAxis dataKey="name" tick={{ fill: colors.mist, fontSize: 10 }} axisLine={{ stroke: colors.panelBorder }} tickLine={false} />
              <YAxis tick={{ fill: colors.mist, fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.white }} />
              <Bar dataKey="score" fill={colors.signal} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Fit distribution">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={fitDistribution} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={2}>
                {fitDistribution.map((entry, i) => (
                  <Cell key={i} fill={fitColor[entry.name] || colors.mist} stroke={colors.panel} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {trendAcrossRuns.length > 1 && (
        <ChartCard title="Average score across runs">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={trendAcrossRuns}>
              <CartesianGrid stroke={colors.panelBorder} vertical={false} />
              <XAxis dataKey="run" tick={{ fill: colors.mist, fontSize: 11 }} axisLine={{ stroke: colors.panelBorder }} tickLine={false} />
              <YAxis tick={{ fill: colors.mist, fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="avg" stroke={colors.sage} strokeWidth={2} dot={{ fill: colors.sage, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      )}
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div style={{ borderRadius: 14, padding: 16, background: colors.panel, border: `1px solid ${colors.panelBorder}` }}>
      <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 12, color: colors.mist, ...font.body }}>
        {title}
      </div>
      {children}
    </div>
  );
}
