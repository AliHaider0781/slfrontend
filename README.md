# Shortly — Frontend

\<p align="center">
&#x20; \<img src="public/assets/shortly-logo.png" alt="Shortly Logo" width="190" />
\</p>

\<h3 align="center">Shorten links. Manage them. Understand their performance.\</h3>

\<p align="center">
&#x20; A full-stack URL shortening application with an authenticated dashboard, link management, and click analytics.
\</p>

\<p align="center">
&#x20; \<a href="[https://shortly-frontend-rose.vercel.app](https://shortly-frontend-rose.vercel.app)">Live Application\</a> ·
&#x20; \<a href="[https://github.com/AliHaider0781/slbackend](https://github.com/AliHaider0781/slbackend)">Backend Repository\</a>
\</p>

---

## Overview

Shortly is a full-stack URL shortening application that allows authenticated users to create, organize, and monitor shortened URLs through a centralized dashboard.

Rather than stopping at basic URL redirection, the application provides a complete link-management experience. Users can view their links, monitor click activity, inspect individual link performance, and understand where their traffic originates.

The frontend is built with React and communicates with a separately deployed FastAPI backend. Clerk handles authentication, while shared application state keeps link and analytics data accessible across the dashboard.

The project demonstrates the development of a complete client-side application, including authentication integration, API communication, state management, data visualization, error monitoring, and production deployment.

## Live Application

[**Open Shortly**](https://shortly-frontend-rose.vercel.app)

The application is deployed on Vercel and communicates with its independently deployed backend.

## Features

### 1. Authentication & Onboarding

- Dedicated onboarding and landing experience.
- Clerk-powered sign-in and sign-up.
- Authenticated and signed-out interface states.
- User account controls through Clerk's UserButton component.

### 2. Dashboard

A centralized overview of a user's shortened URLs and their performance.

- Create shortened URLs directly from the dashboard.
- View total clicks across owned links.
- Monitor the number of active links.
- Identify the top-performing link.
- Browse the five most recently displayed links.
- Copy short URLs and delete existing links.
- Loading, error, and empty states.
- User feedback through toast notifications.

### 3. Link Management

A dedicated page for managing the user's complete link collection.

- View all created links.
- Access original and shortened URLs.
- View individual click counts.
- See link creation dates.
- Copy shortened URLs to the clipboard.
- Delete links through a confirmation dialog.
- Automatically refresh link data after deletion.

### 4. Analytics Dashboard

A dedicated analytics interface that turns recorded click activity into useful information.

#### Performance overview

- Total clicks.
- Active links.
- Top-performing link.

#### Click activity

- Visualize click activity over the last seven days.
- Display daily click totals using Recharts.

#### Individual link analytics

- Select a specific shortened URL.
- Inspect its original and shortened URLs.
- View its total clicks and creation date.
- Examine individual click records.

#### Click details

- Referrer information.
- Browser identification.
- Operating system identification.
- Click timestamps.

#### Recent activity

- Review the five most recent click records across the user's links.

### 5. User Experience

- Responsive dashboard and navigation layouts.
- Reusable interface components.
- Loading, error, and empty-state handling.
- Confirmation dialogs for destructive actions.
- Clipboard feedback and toast notifications.
- Consistent visual styling with Tailwind CSS.

### 6. Monitoring

- Sentry integration for frontend error monitoring.
- Vercel Web Analytics for application usage insights.
- React error boundary and runtime error handlers.

---

## Technology Stack

| Technology         | Role                                          |
| ------------------ | --------------------------------------------- |
| React 19           | Frontend UI and component architecture        |
| JavaScript         | Application logic                             |
| Vite               | Development environment and production builds |
| Tailwind CSS 4     | Styling and responsive layouts                |
| React Router       | Client-side routing                           |
| Clerk              | Authentication and session management         |
| React Context API  | Shared application state                      |
| Custom React Hooks | Reusable state access                         |
| Recharts           | Analytics charts and visualization            |
| Lucide React       | Interface icons                               |
| Inter              | Application typography                        |
| Sentry             | Error monitoring                              |
| Vercel Analytics   | Web analytics                                 |
| Vercel             | Hosting and deployment                        |

## Application Architecture

Shortly follows a decoupled frontend/backend architecture.

The frontend is responsible for the user interface, authentication experience, client-side routing, application state, API requests, and analytics presentation.

The backend handles URL generation, redirection, authentication verification, database operations, and click-event collection.

### Data Flow

The application uses Clerk to obtain authenticated session tokens. These tokens are attached to protected API requests.

The shared `LinkProvider` retrieves the authenticated user's links and then requests click statistics for each link. The resulting data is enriched with click counts and individual click records before being exposed through the `useLink` hook.

Dashboard, link-management, and analytics pages consume this shared data rather than independently implementing the entire retrieval process.

**High-level request flow:**

1. User authenticates through Clerk.
2. Frontend obtains a session token.
3. Frontend sends authenticated requests to the FastAPI backend.
4. Backend verifies the token and enforces user ownership.
5. Backend returns link and click data.
6. Frontend organizes and displays the returned information.

## Project Structure

```text
slfrontend/
│
├── public/
│   └── assets/
│       ├── hero-bg-main.jpg
│       ├── link-icon.png
│       └── shortly-logo.png
│
├── src/
│   ├── api/
│   │   └── api.js
│   │
│   ├── components/
│   │   ├── CopyButton.jsx
│   │   ├── DeleteButton.jsx
│   │   ├── NavBarLayout.jsx
│   │   └── ToastNotification.jsx
│   │
│   ├── context/
│   │   └── LinkContext.jsx
│   │
│   ├── hooks/
│   │   └── useLink.jsx
│   │
│   ├── pages/
│   │   ├── AnalyticsPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── LinksPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── OnboardingPage.jsx
│   │
│   ├── utils/
│   │   ├── convertToDate.js
│   │   └── parseUserAgent.js
│   │
│   ├── App.jsx
│   ├── index.css
│   ├── instrument.js
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── vite.config.js
```

### Architecture Highlights

| Layer           | Responsibility                                         |
| --------------- | ------------------------------------------------------ |
| Pages           | Application screens and feature-specific UI            |
| Components      | Reusable interface elements and actions                |
| Context         | Shared link data, loading state, and refresh mechanism |
| Hooks           | Access to shared application state                     |
| API             | Centralized backend base URL configuration             |
| Utilities       | Date formatting and user-agent parsing                 |
| Instrumentation | Sentry initialization                                  |

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- A Clerk application
- A running Shortly backend

### 1. Clone the repository

```bash
git clone https://github.com/AliHaider0781/slfrontend.git
cd slfrontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_BASE_URL=http://127.0.0.1:8001
```

**Environment variables:**

| Variable                     | Description                                |
| ---------------------------- | ------------------------------------------ |
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk publishable key used by the frontend |
| `VITE_API_BASE_URL`          | Base URL of the Shortly backend            |

For local development, point the API URL to your running local backend. For production, configure the deployed backend URL through the Vercel environment settings.

Never place Clerk secret keys or database credentials in frontend environment variables.

### 4. Start the development server

```bash
npm run dev
```

Vite will display the local development address in your terminal.

### 5. Build for production

```bash
npm run build
```

The production-ready frontend is generated inside the `dist/` directory.

### 6. Preview the production build

```bash
npm run preview
```

---

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite development server    |
| `npm run build`   | Generate a production build          |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint checks                    |

## Deployment

The frontend is deployed on **Vercel**, with the GitHub repository serving as its deployment source.

The application uses a Vercel rewrite configuration to direct client-side routes to the React entry point, allowing routes such as `/dashboard`, `/links`, and `/analytics` to work when accessed directly.

Production environment configuration includes the Clerk publishable key and deployed backend API base URL.

**Production URL:**
[https://shortly-frontend-rose.vercel.app](https://shortly-frontend-rose.vercel.app)

## Related Project

Shortly's backend is maintained in a separate repository.

[**Shortly Backend — GitHub Repository**](https://github.com/AliHaider0781/slbackend)

The backend is built with Python and FastAPI and is responsible for authentication verification, URL operations, PostgreSQL persistence, redirection, and click tracking.

---

## Current Project Status

- Frontend deployed and accessible.
- Backend deployed separately.
- Clerk authentication integrated.
- Link creation and management implemented.
- Click analytics integrated.
- Frontend error monitoring configured.
- Vercel Web Analytics integrated.
- Frontend dependency audit completed.
- Production build verified.

**Authentication deployment note:** The currently deployed Clerk configuration uses a Development instance. A dedicated Clerk Production instance has not yet been configured because the current deployment does not have a custom domain.

---

\<p align="center">
&#x20; \<strong>Shortly\</strong>
&#x20; \<br />
&#x20; A full-stack project focused on link management, analytics, and practical application development.
\</p>
