// ResultTable.jsx — Display query results as a table

export default function ResultTable({ columns, rows }) {
  if (!columns.length) return <div style={styles.empty}>No results found</div>;

  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i} style={styles.th}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={i % 2 === 0 ? styles.rowEven : styles.rowOdd}>
              {row.map((cell, j) => (
                <td key={j} style={styles.td}>{cell !== null ? String(cell) : "—"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "14px" },
  th: { background: "#1F4E79", color: "white", padding: "10px 14px", textAlign: "left", fontWeight: "600" },
  td: { padding: "9px 14px", borderBottom: "1px solid #eee" },
  rowEven: { background: "white" },
  rowOdd: { background: "#f8f9fa" },
  empty: { textAlign: "center", padding: "32px", color: "#aaa" },
};
