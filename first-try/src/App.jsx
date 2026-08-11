import { useState, useCallback } from "react";
import { colors } from "./lib/theme.js";
import { Sidebar } from "./components/Sidebar.jsx";
import { RunPage } from "./components/pages/RunPage.jsx";
import { HistoryPage } from "./components/pages/HistoryPage.jsx";
import { AnalyticsPage } from "./components/pages/AnalyticsPage.jsx";
import { SettingsPage } from "./components/pages/SettingsPage.jsx";

export default function App() {
  const [page, setPage] = useState("run");
  const [history, setHistory] = useState([]);
  const [config, setConfig] = useState({
    baseUrl: "http://localhost:7860",
    flowId: "",
    apiKey: "",
  });

  const addToHistory = useCallback((record) => {
    setHistory((prev) => [...prev, record]);
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: colors.ink }}>
      <Sidebar page={page} onNavigate={setPage} flowId={config.flowId} />

      <main style={{ flex: 1, padding: 40, overflowY: "auto" }}>
        {page === "run" && <RunPage config={config} onComplete={addToHistory} />}
        {page === "history" && <HistoryPage history={history} />}
        {page === "analytics" && <AnalyticsPage history={history} />}
        {page === "settings" && <SettingsPage config={config} setConfig={setConfig} history={history} />}
      </main>
    </div>
  );
}
