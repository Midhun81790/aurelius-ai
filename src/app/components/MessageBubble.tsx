"use client";

import ReactMarkdown from "react-markdown";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  isLatest?: boolean;
}

export default function MessageBubble({
  role,
  content,
  isLatest,
}: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <div
      className={isLatest ? "animate-fade-in-up" : ""}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "12px",
        padding: "0 20px",
        maxWidth: "900px",
        margin: "0 auto",
        width: "100%",
        flexDirection: isUser ? "row-reverse" : "row",
      }}
    >
      {/* Avatar */}
      {!isUser && (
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
            marginTop: "2px",
          }}
        >
          🏛️
        </div>
      )}

      {/* Message bubble */}
      <div
        style={{
          maxWidth: isUser ? "70%" : "75%",
          padding: isUser ? "12px 18px" : "16px 20px",
          borderRadius: isUser
            ? "var(--radius) var(--radius) 4px var(--radius)"
            : "var(--radius) var(--radius) var(--radius) 4px",
          background: isUser
            ? "linear-gradient(135deg, var(--gold-600), var(--gold-500))"
            : "var(--bg-secondary)",
          border: isUser ? "none" : "1px solid var(--border)",
          color: isUser ? "var(--stone-50)" : "var(--text-secondary)",
          fontSize: isUser ? "0.9rem" : "0.88rem",
          lineHeight: 1.7,
          fontFamily: isUser ? "var(--font-body)" : "var(--font-body)",
          position: "relative",
        }}
      >
        {isUser ? (
          <p style={{ margin: 0, wordBreak: "break-word" }}>{content}</p>
        ) : (
          <div className="markdown-content">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        )}
      </div>

      {/* User avatar */}
      {isUser && (
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background:
              "linear-gradient(135deg, var(--gold-500), var(--gold-300))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "13px",
            fontWeight: 600,
            color: "var(--stone-900)",
            flexShrink: 0,
            marginTop: "2px",
          }}
        >
          You
        </div>
      )}
    </div>
  );
}
