// Suggestions.jsx — Query suggestions sidebar

export default function Suggestions({ suggestions, onSelect }) {
  if (!suggestions.length) return null;

  return (
    <div style={styles.container}>
      <div style={styles.title}>💡 Try asking:</div>
      {suggestions.slice(0, 6).map((suggestion, i) => (
        <div key={i} style={styles.item} onClick={() => onSelect(suggestion)}>
          {suggestion}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { background: "white", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" },
  title: { fontWeight: "bold", color: "#1F4E79", marginBottom: "10px", fontSize: "14px" },
  item: { padding: "8px 10px", borderRadius: "6px", cursor: "pointer", marginBottom: "4px", fontSize: "13px", color: "#444", border: "1px solid #f0f0f0", lineHeight: "1.4" },
};
