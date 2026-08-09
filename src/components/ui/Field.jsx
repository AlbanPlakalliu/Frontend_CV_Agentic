import { colors, font } from "../../lib/theme.js";

export function Field({ label, icon: Icon, children }) {
  return (
    <label style={{ display: "block", marginBottom: 16 }}>
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          marginBottom: 6,
          color: colors.mist,
          ...font.body,
        }}
      >
        {Icon && <Icon size={13} />} {label}
      </span>
      {children}
    </label>
  );
}
