# src/components/Onboarding/

The onboarding questionnaire flow that learns about each partner's communication preferences.

## Components

### `Questionnaire.jsx`
The main questionnaire container. Steps through each question defined in `config/questions.js`, tracks answers in local state, and saves all responses to Supabase when complete. Updates the user's `onboarding_complete` flag on their profile.

Features:
- Progress bar showing completion
- Back/Next navigation
- Upsert-based saving (safe to re-run if updating answers)

### `QuestionCard.jsx`
Renders a single question. Supports two question types:
- **text** - Free-form textarea input with placeholder hints
- **choice** - Multiple choice buttons (select one)

## Flow
1. User sees questions one at a time
2. Must answer before proceeding
3. Can go back to change previous answers
4. On completion, all answers are batch-saved to `questionnaire_responses` table
5. User's profile is updated with `onboarding_complete = true`
