import './Chat.css'

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`message-row ${isUser ? 'user' : 'assistant'}`}>
      {!isUser && (
        <div className="message-avatar">
          <svg width="24" height="24" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" fill="url(#msgGrad)" />
            <path d="M35 55 C35 40, 50 30, 50 45 C50 30, 65 40, 65 55 C65 70, 50 80, 50 80 C50 80, 35 70, 35 55Z" fill="white" opacity="0.9"/>
            <defs>
              <linearGradient id="msgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7c5cbf" />
                <stop offset="100%" stopColor="#b88fd0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}
      <div className={`message-bubble ${isUser ? 'user-bubble' : 'assistant-bubble'}`}>
        {message.content.split('\n').map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  )
}
