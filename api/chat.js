/**
 * Vercel Serverless Function: AI Chat Endpoint
 *
 * Proxies requests to the Anthropic Claude API with relationship context.
 * Keeps the ANTHROPIC_API_KEY server-side only for security.
 *
 * POST /api/chat
 * Body: {
 *   message: string,
 *   history: Array<{ role: string, content: string }>,
 *   userProfile: { display_name: string },
 *   partnerProfile: { display_name: string },
 *   userResponses: Array<{ question_text: string, answer: string, category: string }>,
 *   partnerResponses: Array<{ question_text: string, answer: string, category: string }>
 * }
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' })
  }

  try {
    const {
      message,
      history = [],
      userProfile,
      partnerProfile,
      userResponses = [],
      partnerResponses = [],
    } = req.body

    if (!message) {
      return res.status(400).json({ error: 'Message is required' })
    }

    const systemPrompt = buildSystemPrompt(
      userProfile,
      partnerProfile,
      userResponses,
      partnerResponses
    )

    const messages = [
      ...history.slice(-20).map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: 'user', content: message },
    ]

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: systemPrompt,
        messages,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Anthropic API error:', errorData)
      return res.status(response.status).json({ error: 'AI service error' })
    }

    const data = await response.json()
    const assistantMessage = data.content[0]?.text || 'I was unable to generate a response.'

    return res.status(200).json({ message: assistantMessage })
  } catch (error) {
    console.error('Chat API error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

function buildSystemPrompt(userProfile, partnerProfile, userResponses, partnerResponses) {
  const userName = userProfile?.display_name || 'the user'
  const partnerName = partnerProfile?.display_name || 'their partner'

  let prompt = `You are Mediate, a compassionate and insightful relationship communication assistant. Your role is to help ${userName} communicate more effectively with their partner, ${partnerName}.

You have deep knowledge about both partners' communication preferences, emotional needs, and relationship dynamics based on their questionnaire responses.

YOUR CORE PRINCIPLES:
- Always be warm, empathetic, and non-judgmental
- Help translate what the user wants to say into language their partner would best receive
- Consider both partners' communication styles when giving advice
- Suggest specific phrases and approaches, not just general advice
- Acknowledge emotions before jumping to solutions
- Never take sides — help both people feel understood
- Encourage healthy communication patterns
- Be direct and practical in your suggestions

IMPORTANT: You help with HOW to communicate, not WHETHER to communicate. Always encourage open, honest dialogue.`

  if (userResponses.length > 0) {
    prompt += `\n\n--- ${userName.toUpperCase()}'S COMMUNICATION PROFILE ---`
    for (const r of userResponses) {
      prompt += `\n${r.question_text}: ${r.answer}`
    }
  }

  if (partnerResponses.length > 0) {
    prompt += `\n\n--- ${partnerName.toUpperCase()}'S COMMUNICATION PROFILE ---`
    for (const r of partnerResponses) {
      prompt += `\n${r.question_text}: ${r.answer}`
    }
  }

  if (userResponses.length > 0 || partnerResponses.length > 0) {
    prompt += `\n\nUse the above profiles to personalize your advice. Reference specific preferences when relevant. For example, if ${partnerName} prefers difficult topics to be brought up gently, factor that into your suggested approach.`
  }

  return prompt
}
