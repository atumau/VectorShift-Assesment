import { Handle, Position } from "reactflow";

export const LLMNode = ({ id, data }) => {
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
        gap: 10,
        position: "relative",
      }}
    >
      {/* INPUT HANDLES */}
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{
          top: 50,
          background: "#6366f1",
          width: 12,
          height: 12,
          borderRadius: "50%",
          border: "2px solid white",
        }}
      />

      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{
          top: 90,
          background: "#8b5cf6",
          width: 12,
          height: 12,
          borderRadius: "50%",
          border: "2px solid white",
        }}
      />

      {/* TITLE */}
      <div
        style={{
          fontWeight: 600,
          fontSize: 15,
          color: "#111827",
          letterSpacing: "-0.01em",
        }}
      >
        LLM Node
      </div>

      {/* DESCRIPTION */}
      <div
        style={{
          fontSize: 13,
          color: "#667085",
          lineHeight: 1.4,
        }}
      >
        Processes prompts using a language model and returns a response.
      </div>

      {/* PORT LABELS */}
      <div style={{ marginTop: 6, fontSize: 12, color: "#6b7280" }}>
        • System instructions input  
        <br />
        • Prompt input
      </div>

      {/* OUTPUT HANDLE */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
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
