import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { colors, font } from "../../lib/theme.js";
import { FitBadge } from "../ui/FitBadge.jsx";

export function HistoryPage({ history }) {
  const [openId, setOpenId] = useState(null);

  if (history.length === 0) {
    return (
      <div style={{ maxWidth: 560 }}>
        <h1 style={{ fontSize: 30, marginBottom: 8, color: colors.white, ...font.display }}>History</h1>
        <p style={{ fontSize: 14, color: colors.mist, ...font.body }}>
          No runs yet. Head to <strong style={{ color: colors.signal }}>New analysis</strong> to start one.
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ fontSize: 30, marginBottom: 24, color: colors.white, ...font.display }}>History</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {history
          .slice()
          .reverse()
          .map((run) => (
            <div key={run.id}>
              <button
                onClick={() => setOpenId(openId === run.id ? null : run.id)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderRadius: 12,
                  padding: "12px 16px",
                  textAlign: "left",
                  background: colors.panel,
                  border: `1px solid ${colors.panelBorder}`,
                }}
              >
                <div>
                  <div style={{ color: colors.white, fontWeight: 500, ...font.body }}>{run.cvName}</div>
                  <div style={{ fontSize: 12, marginTop: 2, color: colors.mist, ...font.body }}>
                    {new Date(run.timestamp).toLocaleString()} · {run.preferences}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 12, color: colors.mist, ...font.body }}>{run.jobs.length} jobs</span>
                  <ChevronRight
                    size={16}
                    color={colors.mist}
                    style={{ transform: openId === run.id ? "rotate(90deg)" : "none" }}
                  />
                </div>
              </button>

              {openId === run.id && (
                <div style={{ marginTop: 8, marginBottom: 16, paddingLeft: 8, display: "flex", flexDirection: "column", gap: 8 }}>
                  {run.jobs.map((job, i) => (
                    <div
                      key={i}
                      style={{
                        borderRadius: 10,
                        padding: "8px 12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        background: colors.inkSoft,
                      }}
                    >
                      <div style={{ fontSize: 14, color: colors.white, ...font.body }}>
                        {job.title} <span style={{ color: colors.mist }}>· {job.company}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <FitBadge fit={job.fit} />
                        <span style={{ fontSize: 14, color: colors.signal, ...font.display }}>{job.score ?? "—"}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
