# Signal — CV ↔ job match dashboard

A small React app that talks live to a self-hosted Langflow flow: upload a
CV, get scored job matches and a gap-closing plan back.

## Project structure

```
src/
  lib/
    theme.js            design tokens (colors, fonts, flow node IDs)
    langflowClient.js    API client (upload CV, run flow)
    parseResult.js       turns the agent's free-text output into data
  components/
    Sidebar.jsx
    ui/
      Field.jsx
      TextInput.jsx
      FitBadge.jsx
      ScoreLadder.jsx     the signature visual element
    pages/
      RunPage.jsx         upload + run + results
      HistoryPage.jsx     past runs (in-memory, this session only)
      AnalyticsPage.jsx   charts across runs
      SettingsPage.jsx    Langflow connection settings
  App.jsx                 wires sidebar + pages + shared state
  main.jsx                React entry point
```

## Setup in VS Code

1. **Open the folder.** In VS Code: `File → Open Folder…` → select this
   `signal-dashboard` folder.

2. **Install dependencies.** Open a terminal in VS Code
   (`` Ctrl+` `` / `` Cmd+` ``) and run:

   ```bash
   npm install
   ```

3. **Start the dev server:**

   ```bash
   npm run dev
   ```

   Vite will print a local URL (usually `http://localhost:5173`). Open it
   in your browser.

4. **Point it at your Langflow flow.** In the running app, go to the
   **Connection** page and set:
   - **Base URL** — where Langflow is running, e.g. `http://localhost:7860`
   - **Flow ID** — the UUID in your flow's URL bar in Langflow
     (`.../flow/<this-part>`)
   - **API key** — create one in Langflow under
     `Settings → API Keys`

5. **Enable CORS on Langflow**, or requests from this app will be blocked
   by the browser. The simplest option locally: start Langflow with

   ```bash
   langflow run --backend-only false --cors-origins "http://localhost:5173"
   ```

   (exact flag name may differ by Langflow version — check
   `langflow run --help` if it's not recognized).

6. **Run an analysis.** Go to **New analysis**, attach a CV, adjust the
   search preferences text, and click **Run analysis**.

## Updating the flow node IDs

`src/lib/theme.js` hardcodes two node IDs from the exported flow JSON:

```js
export const FLOW_NODE_IDS = {
  file: "File-OUKxE",
  chatInput: "ChatInput-qgQOe",
};
```

If you re-export the flow from Langflow and the IDs change, open the
exported `.json`, find the `"Read File"` node's `id`, and update
`FLOW_NODE_IDS.file` to match — otherwise the uploaded CV won't reach the
right node.
