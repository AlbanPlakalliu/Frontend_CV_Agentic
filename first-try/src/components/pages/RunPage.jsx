import { useState, useCallback } from "react";
import { Upload, Briefcase, PlayCircle, Loader2, AlertTriangle, CheckCircle2, Sparkles, FileText, X } from "lucide-react";
import { colors, font } from "../../lib/theme.js";
import { LangflowClient } from "../../lib/langflowClient.js";
import { parseResult } from "../../lib/parseResult.js";
import { Field } from "../ui/Field.jsx";
import { TextInput } from "../ui/TextInput.jsx";
import { FitBadge } from "../ui/FitBadge.jsx";
import { ScoreLadder } from "../ui/ScoreLadder.jsx";

const STATUS = {
  IDLE: "idle",
  UPLOADING: "uploading",
  RUNNING: "running",
  DONE: "done",
  ERROR: "error",
};

export function RunPage({ config, onComplete }) {
  const [file, setFile] = useState(null);
  const [preferences, setPreferences] = useState("gb, London, backend developer, full time");
  const [status, setStatus] = useState(STATUS.IDLE);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const busy = status === STATUS.UPLOADING || status === STATUS.RUNNING;

  const handleRun = useCallback(async () => {
    if (!file) return setError("Attach a CV before running the analysis.");
    if (!config.flowId) return setError("Set a Flow ID on the Connection page first.");

    setError("");
    setStatus(STATUS.UPLOADING);

    try {
      const client = new LangflowClient(config);
      setStatus(STATUS.RUNNING);
      const text = await client.analyze({ file, preferences });
      const parsed = parseResult(text);

      const record = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        preferences,
        cvName: file.name,
        rawResult: text,
        ...parsed,
      };

      setResult(record);
      setStatus(STATUS.DONE);
      onComplete(record);
    } catch (e) {
      setError(e.message || String(e));
      setStatus(STATUS.ERROR);
    }
  }, [file, preferences, config, onComplete]);

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ fontSize: 30, marginBottom: 4, color: colors.white, ...font.display }}>New analysis</h1>
      <p style={{ fontSize: 14, marginBottom: 32, color: colors.mist, ...font.body }}>
        Attach a CV and your job-search preferences — the flow parses the CV, pulls live job
        listings, and returns a scored gap-closing plan.
      </p>

      <div style={{ borderRadius: 16, padding: 24, marginBottom: 24, background: colors.panel, border: `1px solid ${colors.panelBorder}` }}>
        <Field label="CV (PDF / DOCX)" icon={FileText}>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderRadius: 10,
              padding: "12px 12px",
              fontSize: 14,
              cursor: "pointer",
              background: colors.inkSoft,
              border: `1px dashed ${colors.panelBorder}`,
              color: file ? colors.white : colors.mist,
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Upload size={15} /> {file ? file.name : "Choose a file…"}
            </span>
            {file && (
              <X
                size={14}
                onClick={(e) => {
                  e.preventDefault();
                  setFile(null);
                }}
              />
            )}
            <input
              type="file"
              accept=".pdf,.docx,.doc,.txt"
              style={{ display: "none" }}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </label>
        </Field>

        <Field label="Search preferences" icon={Briefcase}>
          <TextInput
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            placeholder="e.g. gb, London, backend developer, full time"
          />
        </Field>

        <button
          onClick={handleRun}
          disabled={busy}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            borderRadius: 10,
            padding: "13px 0",
            fontSize: 14,
            fontWeight: 500,
            marginTop: 6,
            background: busy ? colors.signalDim : colors.signal,
            color: colors.ink,
            cursor: busy ? "not-allowed" : "pointer",
            ...font.body,
          }}
        >
          {busy ? <Loader2 size={16} className="spin" /> : <PlayCircle size={16} />}
          {status === STATUS.UPLOADING
            ? "Uploading CV…"
            : status === STATUS.RUNNING
            ? "Agents are working… (20–60s)"
            : "Run analysis"}
        </button>

        {error && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              marginTop: 16,
              fontSize: 14,
              borderRadius: 10,
              padding: 12,
              background: colors.rustDim,
              color: colors.paper,
              ...font.body,
            }}
          >
            <AlertTriangle size={16} style={{ marginTop: 2, flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}
      </div>

      {result && <ResultSummary result={result} />}
    </div>
  );
}

function ResultSummary({ result }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: colors.sage, ...font.body }}>
        <CheckCircle2 size={16} /> Analysis complete — {result.jobs.length} matching jobs found.
      </div>

      {result.jobs.map((job, i) => (
        <div
          key={i}
          style={{
            borderRadius: 14,
            padding: 16,
            display: "flex",
            alignItems: "center",
            gap: 16,
            background: colors.panel,
            border: `1px solid ${colors.panelBorder}`,
          }}
        >
          <ScoreLadder score={job.score} fit={job.fit} />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: colors.white, fontWeight: 500, ...font.body }}>{job.title}</span>
              <FitBadge fit={job.fit} />
            </div>
            <div style={{ fontSize: 12, marginTop: 2, color: colors.mist, ...font.body }}>{job.company}</div>
          </div>
          <div style={{ fontSize: 26, color: colors.signal, ...font.display }}>{job.score ?? "—"}</div>
        </div>
      ))}

      {result.actions.length > 0 && (
        <div style={{ borderRadius: 14, padding: 16, background: colors.panel, border: `1px solid ${colors.panelBorder}` }}>
          <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 10, color: colors.mist, ...font.body }}>
            Recommended actions
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {result.actions.map((action, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 14, color: colors.white, ...font.body }}>
                <Sparkles size={14} style={{ marginTop: 2, flexShrink: 0, color: colors.signal }} />
                <div>
                  <span style={{ fontWeight: 500 }}>{action.name}</span>
                  <span style={{ color: colors.mist }}> — {action.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <details style={{ borderRadius: 14, padding: 16, background: colors.inkSoft, border: `1px solid ${colors.panelBorder}` }}>
        <summary style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em", cursor: "pointer", color: colors.mist, ...font.body }}>
          Raw agent output
        </summary>
        <pre style={{ fontSize: 12, marginTop: 12, whiteSpace: "pre-wrap", color: colors.mist, ...font.mono }}>{result.rawResult}</pre>
      </details>
    </div>
  );
}
