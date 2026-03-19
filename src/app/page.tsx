"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Header from "./components/Header";
import MessageBubble from "./components/MessageBubble";
import ChatInput from "./components/ChatInput";
import TypingIndicator from "./components/TypingIndicator";
import SuggestedPrompts from "./components/SuggestedPrompts";
import ErrorState from "./components/ErrorState";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const shouldAutoScrollRef = useRef(true);

  const scrollToBottom = useCallback(() => {
    if (scrollContainerRef.current && shouldAutoScrollRef.current) {
      requestAnimationFrame(() => {
        scrollContainerRef.current?.scrollTo({
          top: scrollContainerRef.current.scrollHeight,
          behavior: "smooth",
        });
      });
    }
  }, []);

  // Auto-scroll when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  // Detect manual scroll to disable auto-scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      shouldAutoScrollRef.current =
        scrollHeight - scrollTop - clientHeight < 100;
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      setError(null);
      shouldAutoScrollRef.current = true;

      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content,
      };

      const newMessages = [...messages, userMessage];
      setMessages(newMessages);
      setIsLoading(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: newMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.error || `Request failed with status ${response.status}`
          );
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No response stream");

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "",
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setIsLoading(false);

        const decoder = new TextDecoder();
        let buffer = "";
        let streamError: string | null = null;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") break;

              try {
                const parsed = JSON.parse(data);
                if (parsed.error) {
                  streamError = parsed.error;
                  break;
                }
                if (parsed.text) {
                  assistantMessage.content += parsed.text;
                  setMessages((prev) =>
                    prev.map((m) =>
                      m.id === assistantMessage.id
                        ? { ...m, content: assistantMessage.content }
                        : m
                    )
                  );
                }
              } catch (e) {
                if (e instanceof Error && e.message !== "Unexpected end of JSON input") {
                  console.error("Parse error:", e);
                }
              }
            }
          }

          if (streamError) {
            throw new Error(streamError);
          }
        }
      } catch (err) {
        setIsLoading(false);
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred"
        );
      }
    },
    [messages]
  );

  const handleNewChat = () => {
    setMessages([]);
    setError(null);
    setIsLoading(false);
  };

  const handlePromptSelect = (prompt: string) => {
    sendMessage(prompt);
  };

  const handleRetry = () => {
    if (messages.length > 0) {
      const lastUserMsg = [...messages]
        .reverse()
        .find((m) => m.role === "user");
      if (lastUserMsg) {
        // Remove the last user message and resend
        setMessages((prev) => prev.slice(0, -1));
        setError(null);
        sendMessage(lastUserMsg.content);
      }
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "relative",
        zIndex: 1,
      }}
    >
      <Header onNewChat={handleNewChat} hasMessages={!isEmpty} />

      {/* Chat / Welcome Area */}
      <div
        ref={scrollContainerRef}
        id="chat-scroll-container"
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {isEmpty ? (
          /* Welcome Screen */
          <div
            id="welcome-screen"
            className="bg-marble"
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px 20px",
              gap: "32px",
            }}
          >
            {/* Hero Section */}
            <div
              className="animate-fade-in-up"
              style={{
                textAlign: "center",
                maxWidth: "600px",
              }}
            >
              {/* Icon */}
              <div
                className="animate-float"
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
                  border: "2px solid var(--border-accent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "36px",
                  margin: "0 auto 24px",
                  boxShadow: "0 0 40px rgba(212, 175, 55, 0.1)",
                }}
              >
                🏛️
              </div>

              <h1
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  fontWeight: 600,
                  color: "var(--gold-200)",
                  marginBottom: "8px",
                  lineHeight: 1.2,
                  letterSpacing: "0.02em",
                }}
              >
                Aurelius AI
              </h1>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
                  color: "var(--text-muted)",
                  fontStyle: "italic",
                  marginBottom: "8px",
                }}
              >
                Stoic Wisdom for the Modern Mind
              </p>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--stone-400)",
                  lineHeight: 1.6,
                  maxWidth: "480px",
                  margin: "0 auto",
                }}
              >
                Seek counsel from Marcus Aurelius, Roman Emperor and author of{" "}
                <em
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--stone-300)",
                  }}
                >
                  Meditations
                </em>
                . Ask about life, virtue, resilience, or any challenge you face.
              </p>
            </div>

            {/* Decorative divider */}
            <div
              className="animate-fade-in stagger-2"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                width: "100%",
                maxWidth: "300px",
                opacity: 0,
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: "1px",
                  background:
                    "linear-gradient(to right, transparent, var(--border-accent))",
                }}
              />
              <span style={{ color: "var(--accent)", fontSize: "0.8rem" }}>
                ✦
              </span>
              <div
                style={{
                  flex: 1,
                  height: "1px",
                  background:
                    "linear-gradient(to left, transparent, var(--border-accent))",
                }}
              />
            </div>

            {/* Suggested prompts */}
            <SuggestedPrompts onSelect={handlePromptSelect} />
          </div>
        ) : (
          /* Messages */
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              padding: "20px 0",
            }}
          >
            {messages.map((msg, i) => (
              <MessageBubble
                key={msg.id}
                role={msg.role}
                content={msg.content}
                isLatest={i === messages.length - 1}
              />
            ))}
            {isLoading && <TypingIndicator />}
            {error && <ErrorState error={error} onRetry={handleRetry} />}
          </div>
        )}
      </div>

      {/* Input */}
      <ChatInput
        onSend={sendMessage}
        disabled={isLoading}
      />
    </div>
  );
}
