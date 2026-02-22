/**
 * Onboarding questions for learning about each partner's
 * communication preferences, emotional needs, and relationship style.
 *
 * Each question has:
 * - key: unique identifier stored in the database
 * - text: the question displayed to the user
 * - category: groups questions for AI context
 * - placeholder: hint text for the answer input
 * - type: 'text' for free-form, 'choice' for predefined options
 */
export const onboardingQuestions = [
  {
    key: 'communication_when_upset',
    text: 'How do you prefer to be spoken to when you\'re upset?',
    category: 'communication',
    placeholder: 'e.g., I need a calm, gentle tone. Don\'t raise your voice...',
    type: 'text',
  },
  {
    key: 'love_language',
    text: 'What is your primary love language?',
    category: 'love',
    type: 'choice',
    options: [
      'Words of Affirmation',
      'Acts of Service',
      'Receiving Gifts',
      'Quality Time',
      'Physical Touch',
    ],
  },
  {
    key: 'difficult_topics_approach',
    text: 'How do you prefer difficult topics to be brought up?',
    category: 'communication',
    placeholder: 'e.g., Give me a heads up first, don\'t spring it on me...',
    type: 'text',
  },
  {
    key: 'conflict_triggers',
    text: 'What triggers cause you to shut down or get defensive in a conversation?',
    category: 'conflict',
    placeholder: 'e.g., Being blamed, feeling unheard, sarcastic tone...',
    type: 'text',
  },
  {
    key: 'conflict_resolution',
    text: 'How do you prefer to resolve conflicts?',
    category: 'conflict',
    type: 'choice',
    options: [
      'Talk it out immediately',
      'Take space first, then discuss',
      'Write out my thoughts first',
      'Have a calm sit-down conversation later',
    ],
  },
  {
    key: 'feeling_heard',
    text: 'What makes you feel truly heard and understood?',
    category: 'emotional_needs',
    placeholder: 'e.g., When they repeat back what I said, when they put their phone down...',
    type: 'text',
  },
  {
    key: 'receiving_feedback',
    text: 'How do you prefer to receive feedback or criticism?',
    category: 'communication',
    placeholder: 'e.g., Sandwich it with something positive, be direct but kind...',
    type: 'text',
  },
  {
    key: 'stress_communication',
    text: 'What is your communication style when you\'re stressed?',
    category: 'communication',
    type: 'choice',
    options: [
      'I withdraw and need space',
      'I want to talk and vent',
      'I get short-tempered and need patience',
      'I need physical comfort and reassurance',
      'I need help solving the problem',
    ],
  },
  {
    key: 'hard_topics',
    text: 'What topics are hardest for you to discuss with a partner?',
    category: 'vulnerability',
    placeholder: 'e.g., Finances, past relationships, family issues, intimacy...',
    type: 'text',
  },
  {
    key: 'reconnection_after_fight',
    text: 'How do you prefer to reconnect after a disagreement?',
    category: 'conflict',
    placeholder: 'e.g., A hug and saying sorry, doing something fun together...',
    type: 'text',
  },
  {
    key: 'appreciation_style',
    text: 'How do you like to be shown appreciation?',
    category: 'love',
    placeholder: 'e.g., Verbal thanks, a thoughtful gesture, being told specifically what they appreciate...',
    type: 'text',
  },
  {
    key: 'boundaries',
    text: 'What boundaries are most important to you in a relationship?',
    category: 'emotional_needs',
    placeholder: 'e.g., Personal space, time with friends, phone privacy...',
    type: 'text',
  },
]

export const questionCategories = {
  communication: 'Communication Style',
  love: 'Love & Appreciation',
  conflict: 'Conflict Resolution',
  emotional_needs: 'Emotional Needs',
  vulnerability: 'Vulnerability & Trust',
}
