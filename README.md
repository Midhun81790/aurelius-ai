# Aurelius AI — Stoic Wisdom for the Modern Mind

A purpose-built chatbot where you converse with **Marcus Aurelius**, the Roman Emperor and Stoic philosopher. Ask about life, resilience, virtue, or any challenge — and receive thoughtful, character-authentic guidance drawn from *Meditations* and Stoic philosophy.

## Why Stoicism?

Stoicism is experiencing a modern renaissance. The philosophy of Marcus Aurelius — focused on what we can control, living virtuously, and finding peace in impermanence — speaks directly to the anxieties and challenges of modern life. Rather than building a generic chat wrapper, I wanted a chatbot that **feels like consulting a wise mentor** with a distinct voice and character.

## Features

- **In-character AI responses** — Marcus Aurelius speaks with warmth, wisdom, and occasional Latin phrases
- **Streaming responses** — Real-time text streaming for a natural conversational feel
- **Thoughtful UX states** — Hero welcome screen, suggested prompts, "Aurelius is contemplating..." typing indicator, graceful error handling with retry
- **Roman-inspired design** — Dark theme with gold accents, serif typography (Cormorant Garamond), marble textures, and atmospheric animations
- **Responsive design** — Works beautifully on desktop and mobile
- **Markdown rendering** — AI responses support rich formatting including quotes and emphasis

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, TypeScript)
- **AI**: [Groq API](https://console.groq.com/) via streaming chat completions
- **Styling**: CSS custom properties + Tailwind CSS
- **Markdown**: react-markdown
- **Deployment**: [Vercel](https://vercel.com/)

## Getting Started

### Prerequisites

- Node.js 18+
- A [Groq API key](https://console.groq.com/keys) (free tier available)

### Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/aurelius-ai.git
cd aurelius-ai

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your Groq API key

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start conversing with Aurelius.

### Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | Your Groq API key |
| `GROQ_MODEL` | Optional model override (default: `llama-3.1-8b-instant`) |

## Architecture

```
src/app/
├── api/chat/route.ts        # Streaming chat API (Edge Runtime)
├── components/
│   ├── Header.tsx            # App header with New Chat button
│   ├── MessageBubble.tsx     # User/AI message rendering
│   ├── ChatInput.tsx         # Auto-resize input with send
│   ├── TypingIndicator.tsx   # "Aurelius is contemplating..."
│   ├── SuggestedPrompts.tsx  # Clickable conversation starters
│   └── ErrorState.tsx        # Graceful error + retry
├── lib/system-prompt.ts      # Marcus Aurelius persona prompt
├── page.tsx                  # Main page (state management)
├── layout.tsx                # Root layout (SEO, fonts)
└── globals.css               # Design system (theme, animations)
```

## Design Decisions

- **Character-first design**: The entire UI is themed around ancient Rome — gold (#D4AF37), dark stone backgrounds, Cormorant Garamond serif font for headings, and subtle marble textures
- **Streaming for feel**: SSE streaming makes the bot feel responsive and "alive" rather than waiting for a full response
- **Guided first interaction**: Suggested prompts lower the barrier to entry and showcase the bot's personality
- **Micro-animations**: Fade-in, float, and pulse animations add polish without being distracting

## License

MIT
