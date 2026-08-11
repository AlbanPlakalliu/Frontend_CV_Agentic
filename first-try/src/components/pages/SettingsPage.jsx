import { Link2, ArrowUpRight, KeyRound, AlertTriangle, Clock } from "lucide-react";
import { colors, font } from "../../lib/theme.js";
import { Field } from "../ui/Field.jsx";
import { TextInput } from "../ui/TextInput.jsx";

export function SettingsPage({ config, setConfig, history }) {
  return (
    <div style={{ maxWidth: 520 }}>
      <h1 style={{ fontSize: 30, marginBottom: 4, color: colors.white, ...font.display }}>Connection</h1>
      <p style={{ fontSize: 14, marginBottom: 32, color: colors.mist, ...font.body }}>
        These values let the dashboard talk to your locally running Langflow flow.
      </p>

      <div style={{ borderRadius: 16, padding: 24, marginBottom: 24, background: colors.panel, border: `1px solid ${colors.panelBorder}` }}>
        <Field label="Base URL" icon={Link2}>
          <TextInput
            value={config.baseUrl}
            onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })}
            placeholder="http://localhost:7860"
          />
        </Field>

        <Field label="Flow ID" icon={ArrowUpRight}>
          <TextInput
            value={config.flowId}
            onChange={(e) => setConfig({ ...config, flowId: e.target.value })}
            placeholder="e.g. 95011f84-bc5e-4f16-8dca-89f4b3299cab"
          />
        </Field>

        <Field label="API key (Langflow → Settings → API Keys)" icon={KeyRound}>
          <TextInput
            type="password"
            value={config.apiKey}
            onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
            placeholder="sk-..."
          />
        </Field>
      </div>

      <div
        style={{
          borderRadius: 16,
          padding: 20,
          fontSize: 14,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          background: colors.inkSoft,
          border: `1px solid ${colors.panelBorder}`,
          color: colors.mist,
          ...font.body,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
          <AlertTriangle size={14} style={{ marginTop: 2, flexShrink: 0, color: colors.signal }} />
          <span>
            If requests fail with a CORS error, Langflow is rejecting this dashboard's origin — enable CORS on
            the local server or serve this app from the same origin.
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
          <Clock size={14} style={{ marginTop: 2, flexShrink: 0 }} />
          <span>History ({history.length} runs) lives only in this browser session — refreshing clears it.</span>
        </div>
      </div>
    </div>
  );
}
