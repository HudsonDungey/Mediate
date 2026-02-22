# src/components/Dashboard/

The home dashboard showing quick actions and partner insights.

## Components

### `Dashboard.jsx`
The main landing page after login. Displays:
- **Welcome message** with the user's name and partner connection status
- **Quick action cards:**
  - Ask Mediate (navigate to chat)
  - Update Answers (re-do questionnaire)
  - Link Partner (if no partner connected)
  - Your Code (shows invite code)
- **Partner Insights** section (if partner is connected and has responses)

### `PartnerInsights.jsx`
Displays the linked partner's questionnaire responses, grouped by category (Communication Style, Love & Appreciation, Conflict Resolution, etc.). Helps users understand their partner's preferences at a glance.

## Design
Cards use a grid layout that adapts to screen size. Each card has an icon, title, and description. The partner insights section groups responses into categorized cards.
