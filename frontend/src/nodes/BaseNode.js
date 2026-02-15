import { Handle, Position } from "reactflow";

export const BaseNode = ({ title, children, id }) => {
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
        transition: "all 0.15s ease",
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
        {title}
      </div>

      {/* CONTENT */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {children}
      </div>

      {/* INPUT HANDLE */}
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-in`}
        style={{
          background: "#6366f1",
          width: 12,
          height: 12,
          borderRadius: "50%",
          border: "2px solid white",
        }}
      />

      {/* OUTPUT HANDLE */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-out`}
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
