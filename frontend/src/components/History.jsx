// History.jsx — Query history sidebar

export default function History({ history, onSelect }) {
  if (!history.length) return null;

  return (
    <div style={styles.container}>
      <div style={styles.title}>🕐 Recent Queries</div>
      {history.slice(0, 8).map((item, i) => (
        <div key={i} style={styles.item} onClick={() => onSelect(item)}>
          <div style={styles.question}>{item.question}</div>
          <div style={styles.meta}>{item.count} rows</div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { background: "white", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", marginTop: "16px" },
  title: { fontWeight: "bold", color: "#1F4E79", marginBottom: "10px", fontSize: "14px" },
  item: { padding: "8px 10px", borderRadius: "6px", cursor: "pointer", marginBottom: "4px", border: "1px solid #f0f0f0", transition: "background 0.2s" },
  question: { fontSize: "13px", color: "#333", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  meta: { fontSize: "11px", color: "#aaa", marginTop: "2px" },
};
