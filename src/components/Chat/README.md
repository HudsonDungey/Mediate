# src/components/Chat/

The AI-powered chat interface where users get help communicating with their partner.

## Components

### `ChatInterface.jsx`
The main chat view. Features:
- **Welcome screen** with suggested conversation starters when no messages exist
- **Message history** loaded from Supabase on mount
- **Real-time messaging** with typing indicators
- **AI responses** via the `/api/chat` serverless function
- **Context-aware** - sends both partners' questionnaire responses to the AI

The AI receives:
- The user's message and recent conversation history
- Both partners' profiles (names)
- Both partners' questionnaire responses (communication preferences)

This allows the AI to give personalized advice like "Since your partner prefers difficult topics to be brought up gently, try saying..."

### `MessageBubble.jsx`
Renders a single chat message with different styling for user (purple, right-aligned) and assistant (white, left-aligned with avatar) messages. Handles multi-line content.

## API Integration
Messages are sent to `/api/chat` (Vercel serverless function) which proxies to the Anthropic Claude API. The API key is kept server-side for security. See `api/README.md` for details.
