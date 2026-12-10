import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import * as Sentry from "@sentry/react";
import { ClerkProvider } from "@clerk/react";
import NavBarLayout from "./components/NavBarLayout";
import DashboardPage from "./pages/DashboardPage";
import LinksPage from "./pages/LinksPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import NotFoundPage from "./pages/NotFoundPage";
import { LinkProvider } from "./context/LinkContext";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key!");
}

function App() {
  return (
    <Sentry.ErrorBoundary
      fallback={<p>Something went wrong. Please refresh the page.</p>}
    >
      <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        <LinkProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<NavBarLayout />}>
                <Route
                  path="/"
                  element={<Navigate to="/dashboard" replace />}
                />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/links" element={<LinksPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <Analytics />
          </BrowserRouter>
        </LinkProvider>
      </ClerkProvider>
    </Sentry.ErrorBoundary>
  );
}

export default App;
