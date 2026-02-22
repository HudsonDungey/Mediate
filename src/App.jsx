import { useState } from 'react'
import { useAuth } from './context/AuthContext'
import Login from './components/Auth/Login'
import SignUp from './components/Auth/SignUp'
import Questionnaire from './components/Onboarding/Questionnaire'
import PartnerLink from './components/PartnerLink/PartnerLink'
import Dashboard from './components/Dashboard/Dashboard'
import ChatInterface from './components/Chat/ChatInterface'
import Navbar from './components/Layout/Navbar'
import './App.css'

export default function App() {
  const { user, profile, loading } = useAuth()
  const [authMode, setAuthMode] = useState('login')
  const [currentPage, setCurrentPage] = useState('dashboard')

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-logo">Mediate</div>
        <div className="loading-spinner" />
      </div>
    )
  }

  // Not logged in — show auth
  if (!user) {
    if (authMode === 'login') {
      return <Login onToggle={() => setAuthMode('signup')} />
    }
    return <SignUp onToggle={() => setAuthMode('login')} />
  }

  // Logged in but hasn't completed onboarding
  if (profile && !profile.onboarding_complete) {
    return <Questionnaire />
  }

  // Logged in, onboarding done, no partner linked
  if (profile && !profile.partner_id && currentPage !== 'chat') {
    return (
      <>
        <Navbar currentPage="link" onNavigate={setCurrentPage} />
        {currentPage === 'link' || !profile.partner_id ? (
          <PartnerLink />
        ) : (
          <Dashboard onNavigate={setCurrentPage} />
        )}
      </>
    )
  }

  // Fully set up — show app
  return (
    <>
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="app-main">
        {currentPage === 'chat' && <ChatInterface />}
        {currentPage === 'dashboard' && (
          <Dashboard onNavigate={setCurrentPage} />
        )}
        {currentPage === 'link' && <PartnerLink />}
        {currentPage === 'questionnaire' && <Questionnaire />}
      </main>
    </>
  )
}
