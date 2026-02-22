import { useAuth } from '../../context/AuthContext'
import { usePartner } from '../../hooks/usePartner'
import './Layout.css'

export default function Navbar({ currentPage, onNavigate }) {
  const { profile, signOut } = useAuth()
  const { partner } = usePartner()

  return (
    <nav className="navbar">
      <button className="nav-logo" onClick={() => onNavigate('dashboard')}>
        Mediate
      </button>

      <div className="nav-links">
        <button
          className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          Home
        </button>
        <button
          className={`nav-link ${currentPage === 'chat' ? 'active' : ''}`}
          onClick={() => onNavigate('chat')}
        >
          Chat
        </button>
        {!partner && (
          <button
            className={`nav-link ${currentPage === 'link' ? 'active' : ''}`}
            onClick={() => onNavigate('link')}
          >
            Link Partner
          </button>
        )}
      </div>

      <div className="nav-user">
        <span className="nav-username">{profile?.display_name}</span>
        <button onClick={signOut} className="nav-signout">
          Sign Out
        </button>
      </div>
    </nav>
  )
}
