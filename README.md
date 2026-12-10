# Shortly: Frontend

<img src="public/assets/shortly-logo-white.png" alt="Shortly logo" width="140" />

<h3>Shorten links. Manage them. Understand their performance.</h3>

A full-stack URL shortener with an authenticated dashboard, link management, and per-link click analytics.

This repository is the **React frontend**. The backend lives in a [separate FastAPI repo](https://github.com/AliHaider0781/slbackend).

[**Live Application**](https://shortly-frontend-rose.vercel.app) · [**Backend Repository**](https://github.com/AliHaider0781/slbackend) · [**Report a Bug**](https://github.com/AliHaider0781/slfrontend/issues)

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Clerk](https://img.shields.io/badge/Clerk_Auth-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)
![Sentry](https://img.shields.io/badge/Sentry-362D59?style=for-the-badge&logo=sentry&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

<div align="center">
  <img src="public/images/onboardingpage.png" alt="Shortly landing page" width="880" />
</div>

---

## At a Glance

- **Complete product, not a demo.** Authentication, link creation, management, and analytics, deployed and live.
- **Decoupled architecture.** React SPA on Vercel talking to an independently deployed FastAPI + PostgreSQL backend.
- **Analytics that mean something.** Seven-day click chart, per-link drill-down, and parsed browser, OS, and referrer data for every click.
- **Production habits.** Error monitoring, web analytics, SPA routing config, secret hygiene, and a dependency audit.

## Contents

[Screenshots](#screenshots) · [Features](#features) · [Engineering Highlights](#engineering-highlights) · [Architecture](#architecture) · [Tech Stack](#tech-stack) · [Project Structure](#project-structure) · [Getting Started](#getting-started) · [Deployment](#deployment) · [Project Status](#project-status) · [Author](#author)

---

## Screenshots

<div align="center">
  <img src="public/images/dashboard.png" alt="Dashboard with link creation, stats and recent links" width="880" />
  <br />
  <sub><b>Dashboard:</b> create links, see key stats, copy or delete recent links</sub>
</div>

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <img src="public/images/analyticsoverview.png" alt="Analytics overview" />
      <br /><sub><b>Analytics overview:</b> total clicks, active links, top performer</sub>
    </td>
    <td align="center" width="50%">
      <img src="public/images/clickactivity.png" alt="Seven-day click activity chart" />
      <br /><sub><b>Click activity:</b> daily clicks over the last 7 days</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="public/images/individuallink.png" alt="Individual link analytics" />
      <br /><sub><b>Per-link analytics:</b> pick any link and inspect its performance</sub>
    </td>
    <td align="center">
      <img src="public/images/recentclicks.png" alt="Recent click activity" />
      <br /><sub><b>Recent activity:</b> browser, OS and timestamp for each click</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="public/images/linkpage.png" alt="Link management page" />
      <br /><sub><b>Link management:</b> every link, its clicks and creation date</sub>
    </td>
    <td align="center">
      <img src="public/images/deletedialog.png" alt="Delete confirmation dialog" />
      <br /><sub><b>Safe deletes:</b> destructive actions need confirmation</sub>
    </td>
  </tr>
</table>

---

## Features

### Authentication & Onboarding

- Landing and onboarding experience for signed-out visitors.
- Clerk-powered sign-in and sign-up with distinct signed-in and signed-out interface states.
- Account controls through Clerk's `UserButton`.

### Dashboard

A single view of everything a user owns.

- Create shortened URLs directly from the dashboard.
- At-a-glance stats: **total clicks**, **active links**, and the **top-performing link**.
- Quick list of recent links with one-click **copy** and **delete**.
- Loading, error, and empty states, with toast feedback on every action.

### Link Management

- Full list of the user's links with original URL, short URL, click count, and creation date.
- Copy to clipboard with visual confirmation.
- Delete behind a **confirmation dialog**, with data refreshing automatically afterward.

### Analytics

- **Overview:** total clicks, active links, and top-performing link.
- **Click activity:** daily click totals for the last seven days, charted with Recharts.
- **Per-link drill-down:** select any link to inspect its URLs, total clicks, creation date, and individual click records.
- **Click details:** referrer, browser, operating system, and timestamp for each click.
- **Recent activity:** the five most recent clicks across all of the user's links.

### Experience & Monitoring

- Responsive layouts for dashboard and navigation, styled consistently with Tailwind CSS.
- Reusable components for copy, delete, navigation, and toast notifications.
- **Sentry** for frontend error monitoring, **Vercel Web Analytics** for usage insight, plus a React error boundary and runtime error handlers.

---

## Engineering Highlights

The decisions behind the code, not just the feature list.

| Area                                | Approach                                                                                                                                                                                                                                             |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Single source of truth for data** | A shared `LinkProvider` (React Context) fetches the user's links, then requests click statistics for each one and merges them into enriched link objects. Pages read this through a custom `useLink` hook instead of each re-implementing retrieval. |
| **Predictable refresh**             | The context exposes a refresh mechanism, so deleting a link updates the dashboard, link list, and analytics together without a page reload.                                                                                                          |
| **Authenticated API layer**         | Clerk session tokens are attached to protected requests. The backend verifies the token and enforces user ownership, so the client is never trusted to decide who can see what.                                                                      |
| **Turning raw data into insight**   | A `parseUserAgent` utility converts raw user-agent strings into readable browser and OS values, and `convertToDate` normalizes timestamps for display and charting.                                                                                  |
| **Resilient UX**                    | Every async view has loading, error, and empty states. Destructive actions require confirmation, and outcomes surface as toast notifications.                                                                                                        |
| **Observability**                   | Sentry is initialized early via `instrument.js`, backed by an error boundary and runtime handlers, so production failures are visible instead of silent.                                                                                             |
| **Deployment correctness**          | A Vercel rewrite sends client-side routes to the React entry point, so deep links like `/dashboard`, `/links`, and `/analytics` work on direct access and refresh.                                                                                   |
| **Secret hygiene**                  | Only publishable keys and the API base URL live in frontend env vars. Secret keys and database credentials stay server-side.                                                                                                                         |

---

## Architecture

Shortly is split into a client application and an independent API.

```mermaid
flowchart LR
    U([User]) --> F["React 19 SPA<br/>Vite · Tailwind · React Router"]
    F <-->|"sign-in and session token"| C["Clerk"]
    F -->|"authenticated REST requests"| B["FastAPI backend"]
    B --> D[("PostgreSQL")]
```

**Frontend responsibilities:** UI, authentication experience, client-side routing, shared state, API requests, and analytics presentation.
**Backend responsibilities:** URL generation and redirection, token verification, database operations, and click-event collection.

### Request flow

1. The user authenticates through Clerk.
2. The frontend obtains a session token.
3. Authenticated requests go to the FastAPI backend.
4. The backend verifies the token and enforces ownership.
5. Link and click data come back to the frontend.
6. The frontend organizes and renders it across the dashboard, links page, and analytics page.

---

## Tech Stack

| Technology                     | Role                                  |
| ------------------------------ | ------------------------------------- |
| **React 19**                   | UI and component architecture         |
| **JavaScript**                 | Application logic                     |
| **Vite**                       | Dev environment and production builds |
| **Tailwind CSS 4**             | Styling and responsive layouts        |
| **React Router**               | Client-side routing                   |
| **Clerk**                      | Authentication and session management |
| **Context API + custom hooks** | Shared application state              |
| **Recharts**                   | Analytics visualization               |
| **Lucide React**               | Icons                                 |
| **Sentry**                     | Error monitoring                      |
| **Vercel Analytics**           | Web analytics                         |
| **Vercel**                     | Hosting and deployment                |

---

## Project Structure

```text
slfrontend/
├── public/
│   ├── assets/                 # Logo, icons, hero background
│   └── images/                 # README screenshots
├── src/
│   ├── api/
│   │   └── api.js              # Centralized backend base URL config
│   ├── components/
│   │   ├── CopyButton.jsx
│   │   ├── DeleteButton.jsx
│   │   ├── NavBarLayout.jsx
│   │   └── ToastNotification.jsx
│   ├── context/
│   │   └── LinkContext.jsx     # LinkProvider: shared link + click data
│   ├── hooks/
│   │   └── useLink.jsx         # Access to shared link state
│   ├── pages/
│   │   ├── OnboardingPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── LinksPage.jsx
│   │   ├── AnalyticsPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── utils/
│   │   ├── convertToDate.js
│   │   └── parseUserAgent.js
│   ├── App.jsx                 # Routing
│   ├── instrument.js           # Sentry initialization
│   └── main.jsx
├── eslint.config.js
├── vercel.json                 # SPA rewrites
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js and npm
- A [Clerk](https://clerk.com) application
- A running instance of the [Shortly backend](https://github.com/AliHaider0781/slbackend)

### Setup

```bash
# 1. Clone
git clone https://github.com/AliHaider0781/slfrontend.git
cd slfrontend

# 2. Install dependencies
npm install

# 3. Configure environment (see below)
#    create .env.local in the project root

# 4. Start the dev server
npm run dev
```

### Environment variables

Create `.env.local`:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_BASE_URL=http://127.0.0.1:8001
```

| Variable                     | Description                                         |
| ---------------------------- | --------------------------------------------------- |
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk publishable key used by the frontend          |
| `VITE_API_BASE_URL`          | Base URL of the Shortly backend (local or deployed) |

> Never put Clerk secret keys or database credentials in frontend environment variables.

### Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite development server    |
| `npm run build`   | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint checks                    |

---

## Deployment

The frontend is deployed on **Vercel**, with this GitHub repository as the deployment source. The backend is deployed independently.

- `vercel.json` rewrites client-side routes to the React entry point so direct navigation and refresh work on every route.
- Production configuration (Clerk publishable key and deployed API URL) is managed through Vercel environment settings.

**Production:** [shortly-frontend-rose.vercel.app](https://shortly-frontend-rose.vercel.app)

---

## Project Status

- ✅ Frontend and backend deployed and connected
- ✅ Clerk authentication integrated
- ✅ Link creation, management, and deletion
- ✅ Click analytics and charts
- ✅ Sentry error monitoring and Vercel Web Analytics
- ✅ Dependency audit completed and production build verified

**Known limitation:** the live deployment currently uses a Clerk _Development_ instance. A Clerk _Production_ instance requires a custom domain, which is the next planned step.

### Roadmap

- [ ] Custom domain and Clerk Production instance
- [ ] Automated tests for the data layer and key user flows

---

## Related Project

**[Shortly Backend](https://github.com/AliHaider0781/slbackend)** is built with Python and FastAPI. It handles token verification, URL operations, PostgreSQL persistence, redirection, and click tracking.

---

## Author

<div align="center">

**Ali Haider** · Full-Stack Developer

I build complete, deployed applications and care about clean architecture and a polished user experience.

[![GitHub](https://img.shields.io/badge/GitHub-AliHaider0781-181717?style=for-the-badge&logo=github)](https://github.com/AliHaider0781)

**Open to full-time, remote, and freelance opportunities.**

⭐ If this project was useful or interesting, a star on the repo is appreciated.

</div>
