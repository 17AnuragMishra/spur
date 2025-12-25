# Spur AI Live Chat Agent

A production-ready AI support agent for live chat, deployable to Vercel.

## Features

- 🤖 **Multi-Provider LLM**: OpenAI → Gemini → Anthropic with auto-fallback
- 💬 **Modern Chat UI**: Glassmorphism design with React
- ⚡ **Serverless**: Vercel Edge Functions
- 🛡️ **Robust**: Input validation, error handling, fallback responses
- 🎨 **Beautiful**: Teal/cyan color scheme, smooth animations

## Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/spur-chat&env=OPENAI_API_KEY&envDescription=At%20least%20one%20LLM%20API%20key%20required)

## Project Structure

```
spur/
├── api/                      # Vercel Serverless Functions
│   ├── chat/
│   │   ├── message.ts        # POST /api/chat/message
│   │   └── [sessionId].ts    # GET /api/chat/:sessionId
│   ├── health.ts             # GET /api/health
│   ├── config.ts             # Configuration
│   ├── llm.ts                # LLM orchestration
│   ├── providers.ts          # OpenAI, Gemini, Anthropic
│   ├── knowledge.ts          # Store FAQ & prompts
│   ├── storage.ts            # In-memory storage
│   └── types.ts              # TypeScript types
├── frontend/                 # React + Vite
│   ├── src/
│   │   ├── components/       # UI components
│   │   ├── hooks/            # Custom hooks
│   │   ├── services/         # API layer
│   │   └── constants.js
│   └── ...
├── backend/                  # Local dev only (optional)
├── vercel.json
├── package.json
└── tsconfig.json
```

## Local Development

### Option 1: Vercel Dev (Recommended)

```bash
# Install dependencies
npm install
cd frontend && npm install && cd ..

# Create .env file
echo "OPENAI_API_KEY=sk-your-key" > .env

# Run with Vercel CLI
npm run dev
```

Open http://localhost:3000

### Option 2: Express Backend (Local)

```bash
# Install all dependencies
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..

# Create backend/.env
echo "OPENAI_API_KEY=sk-your-key" > backend/.env

# Run both servers
npm run local
```

Open http://localhost:5173

## Deploy to Vercel

### Via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Set environment variables
vercel env add OPENAI_API_KEY
```

### Via Dashboard

1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Add Environment Variables:

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | ✅ | OpenAI API key |
| `GEMINI_API_KEY` | Optional | Google Gemini key (free tier!) |
| `ANTHROPIC_API_KEY` | Optional | Anthropic Claude key |

## API Endpoints

### POST /api/chat/message

```json
// Request
{
  "message": "What's your return policy?",
  "sessionId": "optional-uuid"
}

// Response
{
  "reply": "You can return items within 30 days...",
  "sessionId": "uuid"
}
```

### GET /api/chat/:sessionId

Returns conversation history.

### GET /api/health

Health check endpoint.

## LLM Fallback Chain

```
1. OpenAI (gpt-3.5-turbo)
   ↓ on failure
2. Gemini (gemini-pro)
   ↓ on failure
3. Anthropic (claude-3-haiku)
   ↓ on failure
4. Fallback responses (keyword-based)
```

## Environment Variables

```env
# Required: At least one LLM key
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=...           # Free tier available!
ANTHROPIC_API_KEY=sk-ant-...

# Optional
OPENAI_MODEL=gpt-3.5-turbo
GEMINI_MODEL=gemini-pro
ANTHROPIC_MODEL=claude-3-haiku-20240307
MAX_TOKENS=500
```

## Tech Stack

- **Frontend**: React 18, Vite, CSS
- **Backend**: Vercel Serverless Functions, TypeScript
- **LLM**: OpenAI, Google Gemini, Anthropic Claude

## Architecture

- ✅ **Single Responsibility**: Each file has one purpose
- ✅ **DRY**: Shared types, config, and components
- ✅ **Open/Closed**: Easy to add new LLM providers
- ✅ **Graceful Degradation**: Auto-fallback on failures

## License

MIT
