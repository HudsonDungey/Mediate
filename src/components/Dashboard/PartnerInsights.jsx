import { questionCategories } from '../../config/questions'
import './Dashboard.css'

export default function PartnerInsights({ partner, responses }) {
  const grouped = responses.reduce((acc, r) => {
    const cat = r.category || 'general'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(r)
    return acc
  }, {})

  return (
    <div className="insights-section">
      <h2>About {partner.display_name}</h2>
      <p className="insights-subtitle">
        Understanding your partner's preferences helps you communicate better.
        This is what they shared about themselves.
      </p>

      <div className="insights-grid">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="insight-card">
            <h4>{questionCategories[category] || category}</h4>
            {items.map((item) => (
              <div key={item.id} className="insight-item">
                <p className="insight-question">{item.question_text}</p>
                <p className="insight-answer">{item.answer}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
