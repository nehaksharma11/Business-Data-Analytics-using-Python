// QueryBox.jsx — Natural language input component

import { useState } from "react";

export default function QueryBox({ onSubmit, loading }) {
  const [question, setQuestion] = useState("");

  const handleSubmit = () => {
    if (question.trim() && !loading) {
      onSubmit(question.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.label}>💬 Ask a business question in plain English:</div>
      <div style={styles.inputRow}>
        <textarea
          style={styles.textarea}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="e.g. What is the total revenue by region?"
          rows={2}
          disabled={loading}
        />
        <button
          style={loading ? styles.buttonDisabled : styles.button}
          onClick={handleSubmit}
          disabled={loading || !question.trim()}
        >
          {loading ? "⏳" : "🔍 Ask"}
        </button>
      </div>
      <div style={styles.hint}>Press Enter to submit</div>
    </div>
  );
}

const styles = {
  container: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" },
  label: { fontWeight: "bold", marginBottom: "10px", color: "#1F4E79", fontSize: "15px" },
  inputRow: { display: "flex", gap: "10px" },
  textarea: { flex: 1, padding: "10px 14px", borderRadius: "8px", border: "1.5px solid #ddd", fontSize: "15px", resize: "none", fontFamily: "Arial" },
  button: { padding: "0 24px", background: "#1F4E79", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "15px", fontWeight: "bold" },
  buttonDisabled: { padding: "0 24px", background: "#aaa", color: "white", border: "none", borderRadius: "8px", cursor: "not-allowed", fontSize: "15px" },
  hint: { marginTop: "6px", color: "#aaa", fontSize: "12px" },
};
