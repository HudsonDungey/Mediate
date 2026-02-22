# api/

Vercel serverless functions that run on the server side.

## Endpoints

### `POST /api/chat`

AI chat endpoint that proxies requests to the Anthropic Claude API.

**Why a serverless function?**
The Anthropic API key must be kept secret. By routing requests through this server-side function, the API key never reaches the client browser.

**Request Body:**
```json
{
  "message": "How should I bring up that I need more quality time?",
  "history": [
    { "role": "user", "content": "previous message" },
    { "role": "assistant", "content": "previous response" }
  ],
  "userProfile": { "display_name": "Alex" },
  "partnerProfile": { "display_name": "Jordan" },
  "userResponses": [
    {
      "question_text": "How do you prefer to be spoken to when upset?",
      "answer": "Calmly and gently",
      "category": "communication"
    }
  ],
  "partnerResponses": [
    {
      "question_text": "How do you prefer difficult topics to be brought up?",
      "answer": "Give me a heads up first",
      "category": "communication"
    }
  ]
}
```

**Response:**
```json
{
  "message": "Given that Jordan prefers a heads up before difficult topics..."
}
```

**Environment Variables Required:**
- `ANTHROPIC_API_KEY` - Your Anthropic API key (set in Vercel dashboard)

**Model:** Uses `claude-sonnet-4-20250514` for fast, high-quality responses.

**System Prompt:** Builds a detailed context with both partners' communication profiles, instructing Claude to be warm, empathetic, non-judgmental, and provide specific actionable advice.
