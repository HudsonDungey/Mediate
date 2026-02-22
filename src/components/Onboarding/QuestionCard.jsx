import './Onboarding.css'

export default function QuestionCard({ question, value, onChange }) {
  if (question.type === 'choice') {
    return (
      <div className="question-card">
        <h2 className="question-text">{question.text}</h2>
        <div className="choice-grid">
          {question.options.map((option) => (
            <button
              key={option}
              className={`choice-btn ${value === option ? 'selected' : ''}`}
              onClick={() => onChange(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="question-card">
      <h2 className="question-text">{question.text}</h2>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={question.placeholder}
        className="question-input"
        rows={4}
      />
    </div>
  )
}
