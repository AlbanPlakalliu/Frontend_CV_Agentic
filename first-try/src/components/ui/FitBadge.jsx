import { colors, font, fitColor } from "../../lib/theme.js";

export function FitBadge({ fit }) {
  const color = fitColor[fit?.toLowerCase()] || colors.mist;
  return (
    <span
      style={{
        fontSize: 11,
        padding: "2px 9px",
        borderRadius: 999,
        textTransform: "uppercase",
        letterSpacing: "0.03em",
        fontWeight: 500,
        color,
        background: `${color}22`,
        ...font.body,
      }}
    >
      {fit || "—"}
    </span>
  );
}
