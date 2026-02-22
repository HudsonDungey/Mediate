import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { usePartner } from '../../hooks/usePartner'
import './PartnerLink.css'

export default function PartnerLink() {
  const { profile, refreshProfile } = useAuth()
  const { linkPartner, getPendingRequests, acceptRequest } = usePartner()
  const [inviteCode, setInviteCode] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [pendingRequests, setPendingRequests] = useState([])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (profile) loadPendingRequests()
  }, [profile])

  async function loadPendingRequests() {
    try {
      const requests = await getPendingRequests()
      setPendingRequests(requests)
    } catch (err) {
      console.error('Error loading requests:', err)
    }
  }

  async function handleSendRequest(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const targetProfile = await linkPartner(inviteCode)
      setSuccess(`Request sent to ${targetProfile.display_name}!`)
      setInviteCode('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleAccept(requestId) {
    try {
      await acceptRequest(requestId)
      await refreshProfile()
    } catch (err) {
      setError(err.message)
    }
  }

  function handleCopyCode() {
    if (!profile?.invite_code) return
    navigator.clipboard.writeText(profile.invite_code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="partner-link-container">
      <div className="partner-link-card">
        <h1>Connect with Your Partner</h1>
        <p className="partner-link-desc">
          Share your invite code with your partner, or enter theirs to connect.
        </p>

        <div className="invite-code-section">
          <h3>Your Invite Code</h3>
          <div className="invite-code-display">
            <code className="invite-code">{profile?.invite_code}</code>
            <button onClick={handleCopyCode} className="btn btn-secondary btn-small">
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <p className="invite-hint">Share this code with your partner</p>
        </div>

        <div className="divider">
          <span>or</span>
        </div>

        <form onSubmit={handleSendRequest} className="link-form">
          <h3>Enter Partner's Code</h3>
          {error && <div className="auth-error">{error}</div>}
          {success && <div className="auth-success">{success}</div>}

          <div className="form-group">
            <input
              type="text"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              placeholder="Enter their invite code"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Sending...' : 'Send Request'}
          </button>
        </form>

        {pendingRequests.length > 0 && (
          <div className="pending-requests">
            <h3>Pending Requests</h3>
            {pendingRequests.map((req) => (
              <div key={req.id} className="request-item">
                <span>
                  <strong>{req.profiles?.display_name}</strong> wants to connect
                </span>
                <button
                  onClick={() => handleAccept(req.id)}
                  className="btn btn-primary btn-small"
                >
                  Accept
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
