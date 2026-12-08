import { Outlet, NavLink } from "react-router-dom";
import { UserButton, Show, useUser } from "@clerk/react";
import { LayoutDashboard, Link, BarChart3 } from "lucide-react";
import OnboardingPage from "../pages/OnboardingPage";

function NavBarLayout() {
  const { user, isLoaded, isSignedIn } = useUser();

  const linkStyles = `
    flex flex-1 min-w-0 flex-col md:flex-row
    justify-center md:justify-start items-center
    gap-1 md:gap-2
    rounded-lg
    text-xs sm:text-sm md:text-lg
    font-medium text-(--text-black)
    transition-colors duration-200
    py-2.5 px-1 md:py-3 md:px-5
    hover:text-(--teal)
    aria-[current=page]:bg-(--teal)
    aria-[current=page]:text-(--white)
    aria-[current=page]:hover:text-(--white)
  `;

  if (!isLoaded) {
    return null;
  }

  return (
    <>
      <Show when="signed-out">
        <OnboardingPage />
      </Show>

      <Show when="signed-in">
        <div
          className="h-screen w-full flex flex-col md:flex-row overflow-hidden"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <aside className="w-full shrink-0 md:w-64 lg:w-70 md:h-screen flex flex-col justify-start items-center md:items-start px-4 sm:px-6 md:px-5 lg:px-8 py-3 md:py-5 bg-(--bg-nav) text-(--slate) border-b md:border-b-0 md:border-r border-(--border-gray)">
            <div className="w-full flex flex-col gap-3 md:gap-12">
              <a
                href="/"
                className="flex justify-center md:justify-start items-center"
              >
                <img
                  className="w-28 sm:w-32 md:w-36 h-auto object-contain"
                  src="/assets/shortly-logo.png"
                  alt="Shortly"
                />
              </a>

              <nav className="w-full flex flex-row md:flex-col justify-between md:justify-start items-stretch gap-2 md:gap-5">
                <NavLink to="/dashboard" end className={linkStyles}>
                  <LayoutDashboard className="w-5 h-5 shrink-0" />
                  <span className="truncate">Dashboard</span>
                </NavLink>

                <NavLink to="/links" className={linkStyles}>
                  <Link className="w-5 h-5 shrink-0" />
                  <span className="truncate">My Links</span>
                </NavLink>

                <NavLink to="/analytics" className={linkStyles}>
                  <BarChart3 className="w-5 h-5 shrink-0" />
                  <span className="truncate">Analytics</span>
                </NavLink>
              </nav>
            </div>
          </aside>

          <main className="min-w-0 min-h-0 flex-1 flex flex-col border-l border-(--border-gray) shadow-xl overflow-y-auto overflow-x-hidden">
            <header className="sticky top-0 z-50 w-full min-h-16 shrink-0 flex justify-between items-center gap-3 px-4 sm:px-6 lg:px-8 py-3 bg-(--teal) text-(--white) border-b border-(--border-gray) shadow-xs">
              <h1 className="min-w-0 text-base sm:text-lg md:text-xl font-semibold truncate">
                Welcome back, {isSignedIn ? user.fullName : null}
              </h1>

              <div className="shrink-0">
                <UserButton />
              </div>
            </header>

            <div className="w-full min-w-0 flex-1">
              <Outlet />
            </div>
          </main>
        </div>
      </Show>
    </>
  );
}

export default NavBarLayout;
