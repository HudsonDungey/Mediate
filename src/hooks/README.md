# src/hooks/

Custom React hooks for reusable business logic.

## Files

### `usePartner.js`
Manages partner-related data and actions.

**Returns:**
- `partner` - The linked partner's profile (or null)
- `partnerResponses` - The partner's questionnaire responses
- `loading` - Whether partner data is still loading
- `linkPartner(inviteCode)` - Send a partner link request using an invite code
- `getPendingRequests()` - Fetch pending partner requests sent to the current user
- `acceptRequest(requestId)` - Accept a partner request, linking both accounts
- `refreshPartner()` - Re-fetch partner profile
- `refreshPartnerResponses()` - Re-fetch partner's questionnaire responses

**Usage:**
```jsx
import { usePartner } from '../hooks/usePartner'

function MyComponent() {
  const { partner, partnerResponses, linkPartner } = usePartner()
  // ...
}
```

This hook depends on `AuthContext` and will automatically fetch partner data when the user's profile has a `partner_id`.
