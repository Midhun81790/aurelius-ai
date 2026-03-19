"use client";

interface HeaderProps {
  onNewChat: () => void;
  hasMessages: boolean;
}

export default function Header({ onNewChat, hasMessages }: HeaderProps) {
  return (
    <header
      id="app-header"
      className="animate-slide-down"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid var(--border)",
        background: "rgba(10, 9, 8, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Laurel wreath icon */}
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "var(--accent-glow)",
              border: "1.5px solid var(--border-accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
            }}
          >
            🏛️
          </div>
          <div>
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.3rem",
                fontWeight: 600,
                color: "var(--gold-200)",
                letterSpacing: "0.02em",
                lineHeight: 1.2,
              }}
            >
              Aurelius AI
            </h1>
            <p
              style={{
                fontSize: "0.7rem",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              Stoic Wisdom
            </p>
          </div>
        </div>

        {hasMessages && (
          <button
            id="back-button"
            onClick={onNewChat}
            className="animate-fade-in"
            style={{
              padding: "8px 16px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--border-accent)",
              background: "transparent",
              color: "var(--accent)",
              fontFamily: "var(--font-body)",
              fontSize: "0.8rem",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s ease",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--accent-glow)";
              e.currentTarget.style.borderColor = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(212, 175, 55, 0.3)";
            }}
          >
            ← Back
          </button>
        )}
      </div>
    </header>
  );
}
