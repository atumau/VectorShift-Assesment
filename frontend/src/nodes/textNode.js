import { useState, useEffect, useRef } from "react";
import { Handle, Position } from "reactflow";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "");
  const [vars, setVars] = useState([]);
  const textareaRef = useRef(null);

  // Detect {{variables}} + auto height
  useEffect(() => {
    const matches = [...text.matchAll(/{{\s*(\w+)\s*}}/g)].map(m => m[1]);
    setVars(matches);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [text]);

  return (
    <div
      style={{
        padding: 18,
        borderRadius: 16,
        background: "#ffffff",
        border: "1px solid #e6e8ec",
        boxShadow: "0 6px 18px rgba(16,24,40,0.06)",
        minWidth: 280,
        overflow: "hidden",
        fontFamily: "Inter, system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      {/* Title */}
      <div
        style={{
          fontWeight: 600,
          fontSize: 15,
          color: "#111827",
          letterSpacing: "-0.01em",
        }}
      >
        Text Node
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something like: Hello {{name}}"
        style={{
          width: "100%",
          minWidth: 0,
          resize: "none",
          borderRadius: 12,
          border: "1px solid #d0d5dd",
          padding: "12px 14px",
          fontSize: 13,
          lineHeight: 1.5,
          fontFamily:
            "ui-monospace, SFMono-Regular, Menlo, monospace",
          background: "#fafbfc",
          outline: "none",
          transition: "all 0.15s ease",
          boxSizing: "border-box",
          overflowWrap: "break-word",
          wordBreak: "break-word",
        }}
        onFocus={e =>
          (e.target.style.border = "1px solid #6366f1")
        }
        onBlur={e =>
          (e.target.style.border = "1px solid #d0d5dd")
        }
      />

      {/* Left variable handles */}
      {vars.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={`${id}-${v}`}
          style={{
            top: 54 + i * 26,
            background: "#6366f1",
            width: 10,
            height: 10,
            borderRadius: "50%",
            border: "2px solid white",
          }}
        />
      ))}

      {/* Right output handle */}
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
