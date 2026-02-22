# src/components/PartnerLink/

Partner invitation and account linking system.

## Components

### `PartnerLink.jsx`
Handles the partner connection flow:

1. **Display invite code** - Shows the user's unique invite code with a copy button
2. **Enter partner's code** - Input field to send a partner request using their code
3. **Pending requests** - Lists incoming partner requests with accept buttons

## How Partner Linking Works

1. Each user gets a unique `invite_code` on signup (random hex string)
2. User A shares their code with User B
3. User B enters the code, which creates a `partner_request` in the database
4. User A sees the pending request and accepts it
5. The `accept_partner_request` Supabase function links both profiles by setting `partner_id` on each

## Security
- Users can only create requests from their own account
- Users can only accept requests sent to them
- The linking function runs as `security definer` to safely update both profiles
