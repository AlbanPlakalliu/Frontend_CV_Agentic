import { colors, fitColor } from "../../lib/theme.js";

/**
 * Signature element. Eight rungs, rising in height like a ladder —
 * filled rungs (colored by fit) stand in for "how much of the gap
 * is already closed." It is the one deliberately illustrative shape
 * on the page; everything else stays quiet by comparison.
 */
export function ScoreLadder({ score, fit }) {
  const color = fitColor[fit?.toLowerCase()] || colors.mist;
  const filledCount = Math.max(1, Math.round(((score ?? 0) / 100) * 8));

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 28 }}>
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 5,
            height: 8 + i * 2.4,
            borderRadius: 2,
            background: i < filledCount ? color : colors.panelBorder,
            opacity: i < filledCount ? 1 : 0.5,
          }}
        />
      ))}
    </div>
  );
}
