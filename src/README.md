# src/

This is the main source directory for the Mediate React application.

## Structure

| File/Directory | Description |
|---|---|
| `main.jsx` | App entry point. Wraps the app in `AuthProvider` and renders to the DOM |
| `App.jsx` | Root component. Handles routing between auth, onboarding, and main app views |
| `App.css` | Styles for the main app layout |
| `index.css` | Global styles, button classes, loading screen, and scrollbar styling |
| `config/` | Configuration files (Supabase client, question definitions) |
| `context/` | React Context providers for global state |
| `hooks/` | Custom React hooks for reusable logic |
| `components/` | All UI components, organized by feature |

## App Flow

1. **Auth Check** - `App.jsx` checks if the user is logged in via `AuthContext`
2. **Onboarding** - If logged in but onboarding is incomplete, shows the `Questionnaire`
3. **Partner Link** - If no partner is linked, prompts the user to connect
4. **Dashboard** - Main view with quick actions and partner insights
5. **Chat** - AI-powered communication assistant
