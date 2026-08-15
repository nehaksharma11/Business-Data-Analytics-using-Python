// Charts.jsx — Visualize query results as bar chart

import { useEffect, useRef } from "react";

export default function Charts({ columns, rows }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!columns.length || !rows.length) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Find numeric column for values
    const labelCol = 0;
    const valueCol = columns.findIndex((col, i) => {
      if (i === 0) return false;
      return rows.some(row => !isNaN(parseFloat(row[i])));
    });

    if (valueCol === -1) return;

    const labels = rows.map(row => String(row[labelCol]));
    const values = rows.map(row => parseFloat(row[valueCol]) || 0);
    const maxVal = Math.max(...values);

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padding = 60;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const barWidth = Math.min(60, chartWidth / labels.length - 10);

    // Draw bars
    const colors = ["#1F4E79", "#2980b9", "#3498db", "#5dade2", "#85c1e9"];

    labels.forEach((label, i) => {
      const x = padding + i * (chartWidth / labels.length) + (chartWidth / labels.length - barWidth) / 2;
      const barHeight = (values[i] / maxVal) * chartHeight;
      const y = padding + chartHeight - barHeight;

      // Bar
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(x, y, barWidth, barHeight);

      // Label
      ctx.fillStyle = "#333";
      ctx.font = "11px Arial";
      ctx.textAlign = "center";
      ctx.fillText(label.substring(0, 10), x + barWidth / 2, canvas.height - 10);

      // Value
      ctx.fillStyle = "#1F4E79";
      ctx.font = "bold 11px Arial";
      ctx.fillText(values[i].toLocaleString(), x + barWidth / 2, y - 5);
    });

    // Y-axis label
    ctx.fillStyle = "#666";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.fillText(columns[valueCol], canvas.width / 2, 20);

  }, [columns, rows]);

  if (!columns.length) return <div style={{ textAlign: "center", color: "#aaa", padding: "32px" }}>No data to chart</div>;

  return (
    <div style={{ textAlign: "center" }}>
      <canvas ref={canvasRef} width={700} height={350} style={{ maxWidth: "100%", border: "1px solid #eee", borderRadius: "8px" }} />
    </div>
  );
}
