import { FLOW_NODE_IDS } from "./theme.js";

/**
 * Thin client around a self-hosted Langflow instance.
 *
 * Requests go to relative "/api/..." paths, not the full Base URL.
 * The Vite dev server proxies "/api" to Langflow (see vite.config.js),
 * so the browser sees a same-origin request and never triggers CORS —
 * this sidesteps a Langflow CORS bug that blocks file-upload preflight
 * requests even when LANGFLOW_CORS_ORIGINS is set correctly.
 */
export class LangflowClient {
  constructor({ baseUrl, flowId, apiKey }) {
    this.baseUrl = baseUrl; // kept for display purposes only, not used in fetch calls
    this.flowId = flowId;
    this.apiKey = apiKey;
  }

  get authHeaders() {
    return this.apiKey ? { "x-api-key": this.apiKey } : {};
  }

  async uploadFile(file) {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`/api/v1/files/upload/${this.flowId}`, {
      method: "POST",
      headers: this.authHeaders,
      body: formData,
    });

    if (!res.ok) {
      throw new Error(`File upload failed (HTTP ${res.status}). Check Flow ID / API Key.`);
    }

    const data = await res.json();
    const path = data.file_path || data.path || (Array.isArray(data.files) ? data.files[0] : null);
    if (!path) throw new Error("Upload response did not contain a file_path.");
    return path;
  }

  async run({ filePath, preferences }) {
    const tweaks = { [FLOW_NODE_IDS.file]: { path: [filePath] } };

    const res = await fetch(`/api/v1/run/${this.flowId}?stream=false`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...this.authHeaders },
      body: JSON.stringify({
        input_value: preferences,
        output_type: "chat",
        input_type: "chat",
        tweaks,
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`Flow run failed (HTTP ${res.status}). ${body.slice(0, 180)}`);
    }

    return extractMessageText(await res.json());
  }

  async analyze({ file, preferences }) {
    const filePath = await this.uploadFile(file);
    return this.run({ filePath, preferences });
  }
}

function extractMessageText(payload) {
  try {
    for (const output of payload?.outputs?.[0]?.outputs || []) {
      const message = output?.results?.message;
      if (message?.text) return message.text;
      if (typeof message === "string") return message;
      if (output?.messages?.[0]?.message) return output.messages[0].message;
    }
  } catch (_) {
    /* fall through to raw dump below */
  }
  return JSON.stringify(payload, null, 2);
}