import { useState } from 'react'
import { supabase } from '../../config/supabase'
import { useAuth } from '../../context/AuthContext'
import { onboardingQuestions } from '../../config/questions'
import QuestionCard from './QuestionCard'
import './Onboarding.css'

export default function Questionnaire() {
  const { user, refreshProfile } = useAuth()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const question = onboardingQuestions[currentIndex]
  const totalQuestions = onboardingQuestions.length
  const progress = ((currentIndex) / totalQuestions) * 100

  function handleAnswer(key, value) {
    setAnswers((prev) => ({ ...prev, [key]: value }))
  }

  function handleNext() {
    if (!answers[question.key]) return
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  function handleBack() {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
    }
  }

  async function handleComplete() {
    if (!answers[question.key]) return
    setSaving(true)
    setError('')

    try {
      const responses = onboardingQuestions.map((q) => ({
        user_id: user.id,
        question_key: q.key,
        question_text: q.text,
        answer: answers[q.key] || '',
        category: q.category,
      }))

      const { error: insertError } = await supabase
        .from('questionnaire_responses')
        .upsert(responses, { onConflict: 'user_id,question_key' })

      if (insertError) throw insertError

      const { error: profileError } = await supabase
        .from('profiles')
        .update({ onboarding_complete: true })
        .eq('id', user.id)

      if (profileError) throw profileError

      await refreshProfile()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const isLastQuestion = currentIndex === totalQuestions - 1
  const hasAnswer = !!answers[question.key]

  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        <div className="onboarding-header">
          <h1>Let's Get to Know You</h1>
          <p>
            Your answers help us understand how you communicate so we can help
            you and your partner connect better.
          </p>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="progress-text">
          Question {currentIndex + 1} of {totalQuestions}
        </p>

        {error && <div className="auth-error">{error}</div>}

        <QuestionCard
          question={question}
          value={answers[question.key] || ''}
          onChange={(value) => handleAnswer(question.key, value)}
        />

        <div className="onboarding-actions">
          <button
            onClick={handleBack}
            className="btn btn-secondary"
            disabled={currentIndex === 0}
          >
            Back
          </button>

          {isLastQuestion ? (
            <button
              onClick={handleComplete}
              className="btn btn-primary"
              disabled={!hasAnswer || saving}
            >
              {saving ? 'Saving...' : 'Complete'}
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="btn btn-primary"
              disabled={!hasAnswer}
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
