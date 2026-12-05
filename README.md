# Poridhi Clickable Prototype

A frontend-only, single-page React prototype for the Poridhi engineering learning ecosystem.

## Requirements
- Node.js 20+ (Node.js 22 recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Included screens
- Homepage and platform overview
- Career track catalog and track details
- Course catalog and course details
- Labs catalog and lab detail / simulated launch
- PUKU IDE, PUKU AI and AI Studio product pages
- Knowledge Hub, article details, roadmaps, project library and resources
- Pricing, plan comparison and simulated checkout
- Skill assessment and interactive skill graph
- Student dashboard, learning, labs, portfolio and subscriptions
- Team workspace
- Sales CRM with lead creation and editable lead statuses
- Marketing analytics
- Internal customer journey and sales funnel flow (sales and marketing only)
- Persistent floating Poridhi AI chatbot

## Internal sales and marketing area
The CRM, marketing analytics and customer journey pages are restricted to the
sales and marketing teams. A role switcher in the topbar lets you enter as
`Sales`, `Marketing` or `Learner`. Learners who reach these routes directly see
an access-gate screen instead of internal data.

The customer journey page shows a five-stage flow (Awareness, Interest,
Activation, Conversion, Retention) with per-stage channels and metrics, plus a
cross-cutting tracking pipeline that both teams read from.

## Prototype behavior and limitations
- Navigation and in-page interactions use local React state.
- The checkout is simulated; no payment is collected.
- The chatbot uses deterministic demo responses; it is not connected to an LLM.
- Labs and PUKU launch actions are demonstrations, not connected to production services.
- Data is local demo data and resets when the page is refreshed.
- The UI uses illustrative subscription prices and metrics. Confirm actual prices, plan entitlements, product capabilities and usage limits before production use.
- No authentication, CRM persistence, payment gateway, analytics pipeline or backend API is connected.
- The sales and marketing role switch is a front-end simulation only. It is not a real access control mechanism and does not authenticate anyone.

## Stack
- React 18
- Vite 6
- TypeScript-free JSX for easy editing
- Lucide React icons
- Custom responsive CSS

## Suggested engineering next steps
1. Replace demo data with API-backed data.
2. Connect authentication and role-based access.
3. Implement subscription checkout and server-verified webhooks.
4. Integrate the existing Labs and PUKU services.
5. Connect the chatbot to an approved knowledge base and permission-aware tools.
6. Persist CRM leads and activities in the backend.
7. Add analytics event tracking and accessibility testing.
