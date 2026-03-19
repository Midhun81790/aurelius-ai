"use client";

export default function TypingIndicator() {
  return (
    <div
      id="typing-indicator"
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
          background: "var(--accent-glow)",
          border: "1.5px solid var(--border-accent)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "14px",
          flexShrink: 0,
        }}
      >
        🏛️
      </div>

      <div
        style={{
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "16px 20px",
          maxWidth: "75%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Animated dots */}
          <div style={{ display: "flex", gap: "4px" }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "var(--accent)",
                  animation: `pulse-dot 1.4s ease-in-out ${i * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
          <span
            style={{
              fontSize: "0.8rem",
              color: "var(--text-muted)",
              fontStyle: "italic",
              fontFamily: "var(--font-heading)",
              letterSpacing: "0.02em",
            }}
          >
            Aurelius is contemplating...
          </span>
        </div>
      </div>
    </div>
  );
}
