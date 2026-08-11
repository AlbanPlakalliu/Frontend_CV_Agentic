import { colors, font } from "../../lib/theme.js";

export function TextInput(props) {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        borderRadius: 10,
        padding: "10px 12px",
        fontSize: 14,
        outline: "none",
        background: colors.inkSoft,
        border: `1px solid ${colors.panelBorder}`,
        color: colors.white,
        transition: "border-color 120ms ease",
        ...font.body,
        ...props.style,
      }}
      onFocus={(e) => {
        e.target.style.borderColor = colors.signal;
        props.onFocus?.(e);
      }}
      onBlur={(e) => {
        e.target.style.borderColor = colors.panelBorder;
        props.onBlur?.(e);
      }}
    />
  );
}
