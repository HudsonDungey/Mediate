# src/components/

All UI components, organized by feature area.

## Directory Structure

| Directory | Description |
|---|---|
| `Auth/` | Login and signup forms |
| `Chat/` | AI chat interface for communication help |
| `Dashboard/` | Home dashboard and partner insights |
| `Layout/` | Navigation bar and app layout |
| `Onboarding/` | Questionnaire flow for learning communication preferences |
| `PartnerLink/` | Partner invitation and linking system |

Each feature directory contains:
- Component `.jsx` files
- A co-located `.css` file for styling
- A `README.md` explaining the components

## Component Hierarchy

```
App
├── Login / SignUp (when not authenticated)
├── Questionnaire (when onboarding is incomplete)
└── Navbar + Main Content (when fully set up)
    ├── Dashboard
    │   └── PartnerInsights
    ├── ChatInterface
    │   └── MessageBubble
    ├── PartnerLink
    └── Questionnaire (for updating answers)
```
