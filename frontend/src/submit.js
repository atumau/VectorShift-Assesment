import { useStore } from "./store";
import { useState } from "react";
import Swal from "sweetalert2";


export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await res.json();

      Swal.fire({
        title: "Pipeline Analysis",
        html: `
          <div class="analysis-grid">
            <div class="label">Nodes</div>
            <div class="value">${data.num_nodes}</div>

            <div class="label">Edges</div>
            <div class="value">${data.num_edges}</div>

            <div class="label">Structure</div>
            <div>
              <span class="badge ${
                data.is_dag ? "badge-success" : "badge-fail"
              }">
                ${data.is_dag ? "DAG ✓" : "Not DAG ✕"}
              </span>
            </div>
          </div>
        `,
        icon: "success",
        confirmButtonText: "Great!",
        confirmButtonColor: "#6366f1",
        width: 420,
        padding: "1.8em",
        background: "#ffffff",
        backdrop: "rgba(15,23,42,0.35)",
        customClass: {
          popup: "fancy-alert",
        },
        showClass: {
          popup: "swal2-show swal2-animate-scale",
        },
        hideClass: {
          popup: "swal2-hide swal2-animate-scale",
        },
      });
    } catch (err) {
      Swal.fire({
        title: "Submission Failed",
        text: "Something went wrong while submitting pipeline.",
        icon: "error",
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: 24,
      }}
    >
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          padding: "12px 22px",
          borderRadius: 10,
          border: "1px solid #6366f1",
          background: loading ? "#a5b4fc" : "#6366f1",
          color: "white",
          fontWeight: 600,
          fontSize: 14,
          letterSpacing: "0.01em",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "all 0.15s ease",
          boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
        onMouseEnter={(e) => {
          if (!loading) e.target.style.background = "#4f46e5";
        }}
        onMouseLeave={(e) => {
          if (!loading) e.target.style.background = "#6366f1";
        }}
      >
        {loading ? "Analyzing Pipeline..." : "Submit Pipeline"}
      </button>
    </div>
  );
};
