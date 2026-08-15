// App.jsx — Main React Application

import { useState, useEffect } from "react";
import QueryBox from "./components/QueryBox";
import ResultTable from "./components/ResultTable";
import Charts from "./components/Charts";
import History from "./components/History";
import Suggestions from "./components/Suggestions";

const API_URL = "http://localhost:8000";

export default function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [activeTab, setActiveTab] = useState("table");

  // Load suggestions on startup
  useEffect(() => {
    fetch(`${API_URL}/suggestions`)
      .then(res => res.json())
      .then(data => setSuggestions(data.suggestions))
      .catch(err => console.error("Failed to load suggestions:", err));
  }, []);

  // Handle query submission
  const handleQuery = async (question) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch(`${API_URL}/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Query failed");
      }

      setResults(data);
      setHistory(prev => [data, ...prev].slice(0, 20));

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>📊 NLQ Analytics</h1>
        <p style={styles.subtitle}>
          Ask business questions in plain English — get instant insights!
        </p>
      </div>

      <div style={styles.main}>
        {/* Left Sidebar */}
        <div style={styles.sidebar}>
          <Suggestions
            suggestions={suggestions}
            onSelect={handleQuery}
          />
          <History
            history={history}
            onSelect={(q) => handleQuery(q.question)}
          />
        </div>

        {/* Main Content */}
        <div style={styles.content}>
          {/* Query Box */}
          <QueryBox onSubmit={handleQuery} loading={loading} />

          {/* Error */}
          {error && (
            <div style={styles.error}>
              ❌ {error}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div style={styles.loading}>
              ⏳ Processing your question...
            </div>
          )}

          {/* Results */}
          {results && (
            <div style={styles.results}>
              {/* SQL Query Display */}
              <div style={styles.sqlBox}>
                <strong>Generated SQL:</strong>
                <code style={styles.sqlCode}>{results.sql_query}</code>
              </div>

              {/* Stats */}
              <div style={styles.stats}>
                <span>✅ {results.count} rows returned</span>
                <span style={styles.timestamp}>
                  {new Date(results.timestamp).toLocaleTimeString()}
                </span>
              </div>

              {/* Tabs */}
              <div style={styles.tabs}>
                <button
                  style={activeTab === "table" ? styles.activeTab : styles.tab}
                  onClick={() => setActiveTab("table")}
                >
                  📋 Table
                </button>
                <button
                  style={activeTab === "chart" ? styles.activeTab : styles.tab}
                  onClick={() => setActiveTab("chart")}
                >
                  📈 Chart
                </button>
              </div>

              {/* Table or Chart */}
              {activeTab === "table" ? (
                <ResultTable
                  columns={results.columns}
                  rows={results.rows}
                />
              ) : (
                <Charts
                  columns={results.columns}
                  rows={results.rows}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { fontFamily: "Arial, sans-serif", minHeight: "100vh", background: "#f5f6fa" },
  header: { background: "linear-gradient(135deg, #1F4E79, #2980b9)", color: "white", padding: "24px 32px" },
  title: { margin: 0, fontSize: "28px" },
  subtitle: { margin: "8px 0 0", opacity: 0.85, fontSize: "15px" },
  main: { display: "flex", gap: "20px", padding: "20px", maxWidth: "1400px", margin: "0 auto" },
  sidebar: { width: "280px", flexShrink: 0 },
  content: { flex: 1 },
  error: { background: "#ffe0e0", border: "1px solid #ff4444", borderRadius: "8px", padding: "12px 16px", marginTop: "12px", color: "#c0392b" },
  loading: { textAlign: "center", padding: "24px", color: "#666", fontSize: "16px" },
  results: { background: "white", borderRadius: "12px", padding: "20px", marginTop: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" },
  sqlBox: { background: "#f8f9fa", borderRadius: "8px", padding: "12px 16px", marginBottom: "12px", fontSize: "14px" },
  sqlCode: { display: "block", marginTop: "6px", color: "#1F4E79", fontFamily: "monospace", whiteSpace: "pre-wrap" },
  stats: { display: "flex", justifyContent: "space-between", marginBottom: "12px", color: "#666", fontSize: "13px" },
  timestamp: { color: "#aaa" },
  tabs: { display: "flex", gap: "8px", marginBottom: "16px" },
  tab: { padding: "8px 20px", border: "1px solid #ddd", borderRadius: "6px", cursor: "pointer", background: "white" },
  activeTab: { padding: "8px 20px", border: "none", borderRadius: "6px", cursor: "pointer", background: "#1F4E79", color: "white" },
};
