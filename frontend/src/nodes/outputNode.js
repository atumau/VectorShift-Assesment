import { useState } from "react";
import { Handle, Position } from "reactflow";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [outputType, setOutputType] = useState(
    data?.outputType || "Text"
  );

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
      }}
    >
      {/* Left input handle */}
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-value`}
        style={{
          background: "#6366f1",
          width: 12,
          height: 12,
          borderRadius: "50%",
          border: "2px solid white",
        }}
      />

      {/* Title */}
      <div
        style={{
          fontWeight: 600,
          fontSize: 15,
          color: "#111827",
          letterSpacing: "-0.01em",
        }}
      >
        Output Node
      </div>

      {/* Name field */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label
          style={{
            fontSize: 12,
            color: "#667085",
            fontWeight: 500,
          }}
        >
          Name
        </label>

        <input
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #d0d5dd",
            fontSize: 14,
            outline: "none",
            transition: "all 0.15s ease",
            boxSizing: "border-box",
          }}
          onFocus={(e) => (e.target.style.border = "1px solid #6366f1")}
          onBlur={(e) => (e.target.style.border = "1px solid #d0d5dd")}
        />
      </div>

      {/* Type field */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label
          style={{
            fontSize: 12,
            color: "#667085",
            fontWeight: 500,
          }}
        >
          Output Type
        </label>

        <select
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #d0d5dd",
            fontSize: 14,
            background: "#fff",
            outline: "none",
            transition: "all 0.15s ease",
            boxSizing: "border-box",
          }}
          onFocus={(e) => (e.target.style.border = "1px solid #6366f1")}
          onBlur={(e) => (e.target.style.border = "1px solid #d0d5dd")}
        >
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </div>
    </div>
  );
};
