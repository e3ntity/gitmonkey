import { useEffect, useState } from "react";
import { getMatchingFeatures } from "../registry";
import type { Feature } from "../types";

export default function App() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [status, setStatus] = useState("");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      if (tab?.url) setFeatures(getMatchingFeatures(tab.url));
    });
  }, []);

  async function run(name: string) {
    setRunning(true);
    setStatus("Running...");
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      const response = await chrome.tabs.sendMessage(tab.id!, {
        type: "EXECUTE_FEATURE",
        featureName: name,
      });
      setStatus(response.error ?? response.result);
    } catch (err) {
      setStatus(String(err));
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="p-4 space-y-3">
      <h1 className="text-lg font-bold tracking-tight">GitMonkey</h1>

      {features.length === 0 && (
        <p className="text-sm text-gray-400">No actions for this page.</p>
      )}

      {features.map((f) => (
        <button
          key={f.name}
          disabled={running}
          onClick={() => run(f.name)}
          className="w-full rounded bg-green-600 px-3 py-2 text-sm font-medium hover:bg-green-500 disabled:opacity-50 disabled:cursor-wait"
        >
          {running ? "Running..." : f.name}
        </button>
      ))}

      {status && (
        <p className="text-xs text-gray-300 bg-gray-800 rounded p-2">{status}</p>
      )}
    </div>
  );
}
