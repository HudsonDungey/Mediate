# src/context/

React Context providers for managing global application state.

## Files

### `AuthContext.jsx`
Manages authentication state across the entire app.

**Provides:**
- `user` - The Supabase auth user object (or null)
- `profile` - The user's profile from the `profiles` table
- `loading` - Whether the auth state is still being determined
- `signUp(email, password, displayName)` - Create a new account
- `signIn(email, password)` - Sign in to an existing account
- `signOut()` - Sign out the current user
- `refreshProfile()` - Re-fetch the profile from the database

**Usage:**
```jsx
import { useAuth } from '../context/AuthContext'

function MyComponent() {
  const { user, profile, signOut } = useAuth()
  // ...
}
```

The `AuthProvider` wraps the entire app in `main.jsx` and listens for auth state changes via Supabase's `onAuthStateChange` listener.
