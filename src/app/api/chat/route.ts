import { AURELIUS_SYSTEM_PROMPT } from "@/app/lib/system-prompt";

export const runtime = "edge";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_MODEL = "llama-3.1-8b-instant";

function formatProviderError(status: number, bodyText: string) {
  if (status === 401) {
    return "Invalid Groq API key. Update GROQ_API_KEY in .env.local.";
  }
  if (status === 429) {
    return "Groq rate limit or quota exceeded. Wait and retry, or check your Groq project limits.";
  }
  if (status === 404) {
    return "Configured Groq model was not found. Set GROQ_MODEL to a valid model.";
  }

  try {
    const parsed = JSON.parse(bodyText) as {
      error?: { message?: string };
    };
    return parsed.error?.message || bodyText || "Upstream provider request failed";
  } catch {
    return bodyText || "Upstream provider request failed";
  }
}

function normalizeUnknownError(error: unknown) {
  if (!(error instanceof Error)) return "An unexpected error occurred";
  return error.message;
}

export async function POST(req: Request) {
  try {
    const { messages } = (await req.json()) as { messages: ChatMessage[] };

    if (!messages?.length) {
      return new Response(JSON.stringify({ error: "No messages provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "API key not configured. Please set GROQ_API_KEY." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const model = process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;
    const upstreamResponse = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        stream: true,
        messages: [
          { role: "system", content: AURELIUS_SYSTEM_PROMPT },
          ...messages.map((msg) => ({ role: msg.role, content: msg.content })),
        ],
      }),
    });

    if (!upstreamResponse.ok || !upstreamResponse.body) {
      const errorText = await upstreamResponse.text();
      const errorMessage = formatProviderError(upstreamResponse.status, errorText);
      return new Response(JSON.stringify({ error: errorMessage }), {
        status: upstreamResponse.status >= 400 ? upstreamResponse.status : 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const reader = upstreamResponse.body?.getReader();
          if (!reader) {
            throw new Error("No provider response stream");
          }

          let buffer = "";
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";

            for (const rawLine of lines) {
              const line = rawLine.trim();
              if (!line.startsWith("data:")) continue;

              const payload = line.slice(5).trim();
              if (!payload) continue;
              if (payload === "[DONE]") {
                controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                controller.close();
                return;
              }

              try {
                const parsed = JSON.parse(payload) as {
                  choices?: Array<{
                    delta?: { content?: string };
                  }>;
                };
                const text = parsed.choices?.[0]?.delta?.content;
                if (text) {
                  controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
                }
              } catch {
                continue;
              }
            }
          }

          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (error) {
          const errorMessage = normalizeUnknownError(error);
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ error: errorMessage })}\n\n`)
          );
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({
        error: normalizeUnknownError(error),
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
