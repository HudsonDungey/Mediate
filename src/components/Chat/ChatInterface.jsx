import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../config/supabase'
import { useAuth } from '../../context/AuthContext'
import { usePartner } from '../../hooks/usePartner'
import MessageBubble from './MessageBubble'
import './Chat.css'

const SUGGESTED_PROMPTS = [
  "How should I bring up that I need more quality time?",
  "My partner said something that hurt me. How should I respond?",
  "Help me express that I'm feeling overwhelmed without starting a fight",
  "How do I apologize sincerely for forgetting something important?",
  "I want to talk about finances. How should I start that conversation?",
  "My partner seems distant lately. How can I check in with them?",
]

export default function ChatInterface() {
  const { user, profile } = useAuth()
  const { partner, partnerResponses } = usePartner()
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [userResponses, setUserResponses] = useState([])
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (user) {
      loadMessages()
      loadUserResponses()
    }
  }, [user])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  async function loadMessages() {
    const { data } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .limit(50)

    setMessages(data || [])
  }

  async function loadUserResponses() {
    const { data } = await supabase
      .from('questionnaire_responses')
      .select('*')
      .eq('user_id', user.id)

    setUserResponses(data || [])
  }

  function scrollToBottom() {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  async function sendMessage(content) {
    if (!content.trim() || loading) return

    const userMessage = { role: 'user', content: content.trim() }
    setMessages((prev) => [...prev, { ...userMessage, id: 'temp-user', created_at: new Date().toISOString() }])
    setInput('')
    setLoading(true)

    try {
      // Save user message to DB
      await supabase.from('chat_messages').insert({
        user_id: user.id,
        role: 'user',
        content: content.trim(),
      })

      // Call AI endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content.trim(),
          history: messages.slice(-20).map((m) => ({ role: m.role, content: m.content })),
          userProfile: profile,
          partnerProfile: partner,
          userResponses,
          partnerResponses,
        }),
      })

      if (!response.ok) throw new Error('Failed to get AI response')

      const data = await response.json()
      const assistantMessage = { role: 'assistant', content: data.message }

      // Save assistant message to DB
      await supabase.from('chat_messages').insert({
        user_id: user.id,
        role: 'assistant',
        content: data.message,
      })

      setMessages((prev) => [
        ...prev.filter((m) => m.id !== 'temp-user'),
        { ...userMessage, id: 'saved-user', created_at: new Date().toISOString() },
        { ...assistantMessage, id: 'saved-assistant', created_at: new Date().toISOString() },
      ])
    } catch (err) {
      console.error('Chat error:', err)
      setMessages((prev) => [
        ...prev,
        {
          id: 'error',
          role: 'assistant',
          content: 'Sorry, I had trouble responding. Please try again.',
          created_at: new Date().toISOString(),
        },
      ])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    sendMessage(input)
  }

  function handleSuggestion(prompt) {
    sendMessage(prompt)
  }

  const showSuggestions = messages.length === 0

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>Mediate AI</h2>
        <p>
          {partner
            ? `Helping you communicate with ${partner.display_name}`
            : 'Your relationship communication assistant'}
        </p>
      </div>

      <div className="chat-messages">
        {showSuggestions && (
          <div className="chat-welcome">
            <div className="welcome-icon">
              <svg width="48" height="48" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="45" fill="url(#grad)" />
                <path d="M35 55 C35 40, 50 30, 50 45 C50 30, 65 40, 65 55 C65 70, 50 80, 50 80 C50 80, 35 70, 35 55Z" fill="white" opacity="0.9"/>
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7c5cbf" />
                    <stop offset="100%" stopColor="#b88fd0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h3>How can I help you communicate today?</h3>
            <p>I know both your and your partner's communication preferences and can help you navigate any conversation.</p>
            <div className="suggestions-grid">
              {SUGGESTED_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  className="suggestion-btn"
                  onClick={() => handleSuggestion(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <MessageBubble key={msg.id || i} message={msg} />
        ))}

        {loading && (
          <div className="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="chat-input-form">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for help with a conversation..."
          disabled={loading}
          className="chat-input"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="chat-send-btn"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
          </svg>
        </button>
      </form>
    </div>
  )
}
