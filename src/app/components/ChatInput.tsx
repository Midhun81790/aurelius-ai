"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
}

export default function ChatInput({
  onSend,
  disabled,
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        150
      )}px`;
    }
  }, [input]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (trimmed && !disabled) {
      onSend(trimmed);
      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      id="chat-input-container"
      style={{
        position: "sticky",
        bottom: 0,
        zIndex: 40,
        borderTop: "1px solid var(--border)",
        background: "rgba(10, 9, 8, 0.9)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        padding: "16px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: "10px",
            background: "var(--bg-secondary)",
            border: `1.5px solid ${
              isFocused ? "var(--border-accent)" : "var(--border)"
            }`,
            borderRadius: "var(--radius-lg)",
            padding: "6px 6px 6px 18px",
            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            boxShadow: isFocused
              ? "0 0 20px rgba(212, 175, 55, 0.06)"
              : "none",
          }}
        >
          <textarea
            ref={textareaRef}
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Ask Marcus Aurelius for wisdom..."
            disabled={disabled}
            rows={1}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "var(--text-primary)",
              fontFamily: "var(--font-body)",
              fontSize: "0.9rem",
              lineHeight: 1.6,
              resize: "none",
              padding: "10px 0",
              maxHeight: "150px",
              overflowY: "auto",
            }}
          />
          <button
            id="send-button"
            onClick={handleSend}
            disabled={disabled || !input.trim()}
            aria-label="Send message"
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "14px",
              border: "none",
              background:
                !input.trim() || disabled
                  ? "var(--bg-tertiary)"
                  : "linear-gradient(135deg, var(--gold-500), var(--gold-300))",
              color:
                !input.trim() || disabled
                  ? "var(--text-muted)"
                  : "var(--stone-900)",
              cursor: !input.trim() || disabled ? "default" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
              flexShrink: 0,
              fontSize: "1.1rem",
              fontWeight: 600,
              opacity: !input.trim() || disabled ? 0.5 : 1,
            }}
          >
            ↑
          </button>
        </div>
        <p
          style={{
            textAlign: "center",
            marginTop: "8px",
            fontSize: "0.65rem",
            color: "var(--stone-500)",
            letterSpacing: "0.02em",
          }}
        >
          Aurelius AI embodies Stoic philosophy • Responses are AI-generated •{" "}
          <span
            style={{ fontStyle: "italic", fontFamily: "var(--font-heading)" }}
          >
            &quot;The happiness of your life depends upon the quality of your
            thoughts&quot;
          </span>
        </p>
      </div>
    </div>
  );
}
