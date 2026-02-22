# supabase/

Database schema and configuration for Supabase.

## Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Open the **SQL Editor** in your Supabase dashboard
3. Paste the contents of `schema.sql` and run it
4. Copy your project URL and anon key from **Project Settings > API**

## Schema

### Tables

#### `profiles`
Extends Supabase auth users with app-specific data.

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | References auth.users |
| `email` | text | User's email |
| `display_name` | text | Name shown in the app |
| `partner_id` | uuid (FK) | Linked partner's profile ID |
| `invite_code` | text (unique) | Random code for partner linking |
| `onboarding_complete` | boolean | Whether the questionnaire is done |
| `avatar_emoji` | text | Display emoji (default: happy face) |
| `created_at` | timestamptz | Account creation time |
| `updated_at` | timestamptz | Last profile update |

#### `questionnaire_responses`
Stores answers to onboarding questions.

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | Auto-generated |
| `user_id` | uuid (FK) | The user who answered |
| `question_key` | text | Unique question identifier |
| `question_text` | text | The full question text |
| `answer` | text | The user's answer |
| `category` | text | Question category |
| `created_at` | timestamptz | When first answered |
| `updated_at` | timestamptz | When last updated |

#### `chat_messages`
AI conversation history per user.

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | Auto-generated |
| `user_id` | uuid (FK) | The user who owns this conversation |
| `role` | text | Either 'user' or 'assistant' |
| `content` | text | The message content |
| `created_at` | timestamptz | When the message was sent |

#### `partner_requests`
Partner linking invitations.

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | Auto-generated |
| `from_user_id` | uuid (FK) | Who sent the request |
| `to_user_id` | uuid (FK) | Who should receive it |
| `status` | text | 'pending', 'accepted', or 'rejected' |
| `created_at` | timestamptz | When the request was sent |

### Row Level Security (RLS)

All tables have RLS enabled. Key policies:
- Users can only read/write their own data
- Users can read their linked partner's questionnaire responses
- Partner requests can be created by the sender and accepted by the recipient
- Profile lookup by invite code is allowed for partner linking

### Functions & Triggers

- **`handle_new_user()`** - Auto-creates a profile when a new user signs up
- **`update_updated_at()`** - Auto-updates the `updated_at` column on changes
- **`accept_partner_request()`** - Accepts a request and links both profiles atomically
