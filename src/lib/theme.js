/**
 * Design tokens — "Signal & Paper"
 *
 * A CV is a piece of paper trying to signal fit for a role.
 * Ink-navy surfaces read like a dim office at night; the amber
 * accent stands in for a highlighter dragged across a resume.
 * Sage marks what already matches, rust marks the gap.
 */
export const colors = {
  ink: "#12161D",
  inkSoft: "#171C24",
  panel: "#1D232D",
  panelBorder: "#2A3140",
  paper: "#F4F1E9",
  signal: "#F2B84B",
  signalDim: "#8A6A2A",
  sage: "#7FB88F",
  sageDim: "#3E5A46",
  rust: "#D9694F",
  rustDim: "#5C3229",
  mist: "#8A94A6",
  mistFaint: "#5A6274",
  white: "#EDEFF3",
};

export const font = {
  display: { fontFamily: "'Fraunces', Georgia, serif" },
  body: { fontFamily: "'IBM Plex Sans', system-ui, sans-serif" },
  mono: { fontFamily: "'IBM Plex Mono', ui-monospace, monospace" },
};

export const fitColor = {
  strong: colors.sage,
  good: colors.sage,
  partial: colors.signal,
  weak: colors.rust,
  not_a_fit: colors.rust,
  unknown: colors.mist,
};

/**
 * Node IDs from the underlying Langflow flow. These must match
 * the component IDs inside the exported flow JSON — update them
 * here if you re-export the flow and the IDs change.
 */
export const FLOW_NODE_IDS = {
  file: "File-OUKxE",
  chatInput: "ChatInput-qgQOe",
};
