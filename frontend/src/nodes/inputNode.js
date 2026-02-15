import { useState } from "react";
import { Handle, Position } from "reactflow";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [inputType, setInputType] = useState(data?.inputType || "Text");

  return (
    <div
      style={{
        padding: 18,
        borderRadius: 16,
        background: "#ffffff",
        border: "1px solid #e6e8ec",
        boxShadow: "0 6px 18px rgba(16,24,40,0.06)",
        minWidth: 260,
        fontFamily: "Inter, system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      {/* TITLE */}
      <div
        style={{
          fontWeight: 600,
          fontSize: 15,
          color: "#111827",
          letterSpacing: "-0.01em",
        }}
      >
        Input Node
      </div>

      {/* NAME */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label style={{ fontSize: 12, color: "#6b7280" }}>Name</label>
        <input
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
          style={{
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid #e5e7eb",
            fontSize: 13,
            outline: "none",
            background: "#fafafa",
            width: "100%",
            boxSizing: "border-box",
          }}
        />
      </div>

      {/* TYPE */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label style={{ fontSize: 12, color: "#6b7280" }}>Type</label>
        <select
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
          style={{
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid #e5e7eb",
            fontSize: 13,
            outline: "none",
            background: "#fafafa",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>

      {/* OUTPUT HANDLE */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-value`}
        style={{
          background: "#22c55e",
          width: 12,
          height: 12,
          borderRadius: "50%",
          border: "2px solid white",
        }}
      />
    </div>
  );
};
