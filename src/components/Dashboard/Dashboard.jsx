import { useAuth } from '../../context/AuthContext'
import { usePartner } from '../../hooks/usePartner'
import PartnerInsights from './PartnerInsights'
import './Dashboard.css'

export default function Dashboard({ onNavigate }) {
  const { profile } = useAuth()
  const { partner, partnerResponses } = usePartner()

  return (
    <div className="dashboard-container">
      <div className="dashboard-welcome">
        <h1>Hey, {profile?.display_name}</h1>
        <p>
          {partner
            ? `Connected with ${partner.display_name}`
            : 'Connect with your partner to get started'}
        </p>
      </div>

      <div className="dashboard-grid">
        <button className="dashboard-card card-chat" onClick={() => onNavigate('chat')}>
          <div className="card-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h3>Ask Mediate</h3>
          <p>Get help communicating with {partner?.display_name || 'your partner'}</p>
        </button>

        <button className="dashboard-card card-questions" onClick={() => onNavigate('questionnaire')}>
          <div className="card-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </div>
          <h3>Update Answers</h3>
          <p>Refine your communication preferences</p>
        </button>

        {!partner && (
          <button className="dashboard-card card-link" onClick={() => onNavigate('link')}>
            <div className="card-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
            </div>
            <h3>Link Partner</h3>
            <p>Connect with your partner to unlock full features</p>
          </button>
        )}

        <div className="dashboard-card card-invite">
          <div className="card-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h3>Your Code</h3>
          <code className="dashboard-code">{profile?.invite_code}</code>
          <p>Share with your partner</p>
        </div>
      </div>

      {partner && partnerResponses.length > 0 && (
        <PartnerInsights partner={partner} responses={partnerResponses} />
      )}
    </div>
  )
}
