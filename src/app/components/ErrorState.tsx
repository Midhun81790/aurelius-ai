"use client";

interface ErrorStateProps {
  error: string;
  onRetry: () => void;
}

export default function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div
      id="error-state"
      className="animate-fade-in-up"
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "12px",
        padding: "0 20px",
        maxWidth: "900px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          background: "rgba(180, 60, 60, 0.15)",
          border: "1.5px solid rgba(180, 60, 60, 0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "14px",
          flexShrink: 0,
        }}
      >
        ⚠️
      </div>

      <div
        style={{
          background: "var(--bg-secondary)",
          border: "1px solid rgba(180, 60, 60, 0.2)",
          borderRadius: "var(--radius)",
          padding: "16px 20px",
          maxWidth: "75%",
        }}
      >
        <p
          style={{
            fontSize: "0.85rem",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
            marginBottom: "12px",
          }}
        >
          {error || "The philosopher's thoughts were interrupted. The path of wisdom sometimes has obstacles."}
        </p>
        <button
          id="retry-button"
          onClick={onRetry}
          style={{
            padding: "8px 20px",
            borderRadius: "var(--radius-full)",
            border: "1px solid var(--border-accent)",
            background: "var(--accent-glow)",
            color: "var(--accent)",
            fontFamily: "var(--font-body)",
            fontSize: "0.8rem",
            fontWeight: 500,
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(212, 175, 55, 0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--accent-glow)";
          }}
        >
          ↻ Try Again
        </button>
      </div>
    </div>
  );
}
