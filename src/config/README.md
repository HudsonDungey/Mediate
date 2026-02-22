# src/config/

Application configuration files.

## Files

### `supabase.js`
Initializes the Supabase client using environment variables (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`). This client is imported throughout the app for database queries and authentication.

### `questions.js`
Defines the onboarding questionnaire questions. Each question has:
- `key` - Unique identifier stored in the database
- `text` - The question displayed to the user
- `category` - Groups questions (communication, love, conflict, emotional_needs, vulnerability)
- `type` - Either `text` (free-form) or `choice` (predefined options)
- `placeholder` / `options` - Input hints or selection choices

To add new questions, add an entry to the `onboardingQuestions` array. The AI chat will automatically incorporate new responses into its context.
