"use client";

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

const PROMPTS = [
  {
    icon: "🌊",
    text: "How do I find peace in chaos?",
    category: "Inner Peace",
  },
  {
    icon: "⚡",
    text: "How should I deal with failure?",
    category: "Resilience",
  },
  {
    icon: "🌿",
    text: "What does it mean to live virtuously?",
    category: "Virtue",
  },
  {
    icon: "🔥",
    text: "How do I control my anger?",
    category: "Emotions",
  },
  {
    icon: "⏳",
    text: "How should I think about death?",
    category: "Mortality",
  },
  {
    icon: "🌟",
    text: "What is the meaning of 'amor fati'?",
    category: "Stoic Concepts",
  },
];

export default function SuggestedPrompts({ onSelect }: SuggestedPromptsProps) {
  return (
    <div
      id="suggested-prompts"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "10px",
        width: "100%",
        maxWidth: "680px",
      }}
    >
      {PROMPTS.map((prompt, i) => (
        <button
          key={i}
          id={`prompt-${i}`}
          onClick={() => onSelect(prompt.text)}
          className={`animate-fade-in-up stagger-${i + 1}`}
          style={{
            padding: "14px 16px",
            borderRadius: "var(--radius)",
            border: "1px solid var(--border)",
            background: "var(--bg-secondary)",
            cursor: "pointer",
            transition: "all 0.25s ease",
            textAlign: "left",
            display: "flex",
            alignItems: "flex-start",
            gap: "10px",
            opacity: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--border-accent)";
            e.currentTarget.style.background = "var(--bg-tertiary)";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 4px 20px rgba(212, 175, 55, 0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(139, 128, 112, 0.15)";
            e.currentTarget.style.background = "var(--bg-secondary)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <span
            style={{ fontSize: "1.2rem", lineHeight: 1.4, flexShrink: 0 }}
          >
            {prompt.icon}
          </span>
          <div>
            <div
              style={{
                fontSize: "0.65rem",
                color: "var(--accent)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontWeight: 600,
                marginBottom: "4px",
              }}
            >
              {prompt.category}
            </div>
            <div
              style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                lineHeight: 1.4,
                fontWeight: 400,
              }}
            >
              {prompt.text}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
