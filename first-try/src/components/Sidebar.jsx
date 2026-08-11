import { PlayCircle, Clock, BarChart3, Settings2 } from "lucide-react";
import { colors, font } from "../lib/theme.js";

const NAV_ITEMS = [
  { id: "run", label: "New analysis", icon: PlayCircle },
  { id: "history", label: "History", icon: Clock },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Connection", icon: Settings2 },
];

export function Sidebar({ page, onNavigate, flowId }) {
  return (
    <aside
      style={{
        width: 236,
        flexShrink: 0,
        padding: 20,
        display: "flex",
        flexDirection: "column",
        background: colors.inkSoft,
        borderRight: `1px solid ${colors.panelBorder}`,
      }}
    >
      <div style={{ marginBottom: 32, padding: "0 4px" }}>
        <div style={{ fontSize: 20, color: colors.white, ...font.display }}>Signal</div>
        <div style={{ fontSize: 12, marginTop: 2, color: colors.mist, ...font.body }}>
          CV → job match dashboard
        </div>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {NAV_ITEMS.map((item) => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                borderRadius: 10,
                padding: "10px 12px",
                fontSize: 14,
                textAlign: "left",
                background: active ? colors.panel : "transparent",
                color: active ? colors.white : colors.mist,
                fontWeight: active ? 500 : 400,
                ...font.body,
              }}
            >
              <item.icon size={16} color={active ? colors.signal : colors.mistFaint} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: "auto", fontSize: 11, padding: "0 4px", color: colors.mistFaint, ...font.mono }}>
        {flowId ? `flow: ${flowId.slice(0, 8)}…` : "flow: not configured"}
      </div>
    </aside>
  );
}
