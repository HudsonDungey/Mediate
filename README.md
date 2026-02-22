# Mediate

**Better Conversations, Stronger Bonds**

Mediate is a couples communication app that helps partners understand each other's communication styles and provides AI-powered guidance for navigating difficult conversations.

## How It Works

1. **Sign Up** - Both you and your partner create accounts
2. **Learn About Each Other** - Complete a questionnaire about your communication preferences, conflict resolution style, love language, and emotional needs
3. **Link Your Accounts** - Share your invite code with your partner to connect
4. **Get AI-Powered Help** - When you need to have a difficult conversation, ask Mediate for help. The AI knows both your and your partner's communication preferences and can:
   - Suggest how to bring up sensitive topics
   - Help you phrase things in a way your partner will best receive
   - Provide guidance on how to respond to your partner
   - Help translate what you're feeling into constructive communication

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React** (Vite) | Frontend framework |
| **Supabase** | Authentication, database, and row-level security |
| **Claude AI** (Anthropic) | AI-powered communication assistant |
| **Vercel** | Hosting and serverless functions |
| **Yarn** | Package manager |

## Project Structure

```
Mediate/
├── api/                    # Vercel serverless functions
│   └── chat.js             # AI chat endpoint (proxies to Claude API)
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Auth/           # Login and signup
│   │   ├── Chat/           # AI chat interface
│   │   ├── Dashboard/      # Home dashboard and partner insights
│   │   ├── Layout/         # Navbar and layout
│   │   ├── Onboarding/     # Questionnaire flow
│   │   └── PartnerLink/    # Partner invitation system
│   ├── config/             # App configuration
│   │   ├── questions.js    # Onboarding question definitions
│   │   └── supabase.js     # Supabase client setup
│   ├── context/            # React context providers
│   │   └── AuthContext.jsx # Authentication state management
│   ├── hooks/              # Custom React hooks
│   │   └── usePartner.js   # Partner data and linking logic
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── supabase/
│   └── schema.sql          # Database schema and RLS policies
├── .env.example            # Environment variable template
├── vercel.json             # Vercel deployment config
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite build configuration
```

## Getting Started

### Prerequisites

- Node.js 18+
- Yarn
- A [Supabase](https://supabase.com) account (free tier works)
- An [Anthropic](https://console.anthropic.com) API key
- A [Vercel](https://vercel.com) account (for deployment)

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd Mediate
yarn install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor and run the contents of `supabase/schema.sql`
3. Go to Project Settings > API and copy your **URL** and **anon key**

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and fill in:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
ANTHROPIC_API_KEY=your-anthropic-api-key
```

### 4. Run Locally

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add your environment variables in the Vercel dashboard under Project Settings > Environment Variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `ANTHROPIC_API_KEY`

## Features

### Communication Questionnaire
- 12 thoughtful questions about communication preferences
- Covers: love languages, conflict resolution, stress responses, boundaries
- Answers inform the AI's personalized advice

### Partner Linking
- Unique invite codes for each user
- Partner request/accept flow
- See your partner's communication profile on the dashboard

### AI Chat Assistant
- Powered by Claude (Anthropic)
- Knows both partners' communication profiles
- Suggested conversation starters
- Persistent chat history
- Contextual advice based on real preferences

### Security
- Row-Level Security (RLS) on all database tables
- API key kept server-side in Vercel serverless functions
- Users can only access their own data and their linked partner's questionnaire responses
- Supabase auth handles all authentication

## License

MIT
