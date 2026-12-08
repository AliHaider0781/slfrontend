import { SignInButton, SignUpButton } from "@clerk/react";

function OnboardingPage() {
  return (
    <div
      className="min-h-dvh w-full flex flex-col"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <header className="h-19 shrink-0 w-full flex justify-between items-center px-5 sm:px-8 lg:px-12 bg-(--white) border-b border-(--border-gray)">
        <a href="/" className="shrink-0">
          <img
            className="w-32 sm:w-36 h-auto"
            src="/assets/shortly-logo.png"
            alt="Shortly"
          />
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <SignInButton mode="redirect">
            <button className="px-3 sm:px-4 py-2 text-sm sm:text-base font-semibold text-(--slate-gray) transition-colors hover:text-(--teal)">
              Sign In
            </button>
          </SignInButton>

          <SignUpButton mode="redirect">
            <button className="px-4 sm:px-6 py-2.5 text-sm sm:text-base font-semibold rounded-md bg-(--teal) text-(--white) transition-colors hover:opacity-90">
              Sign Up
            </button>
          </SignUpButton>
        </div>
      </header>

      <main className="relative flex-1 min-h-[calc(100dvh-76px)] w-full flex items-center justify-center px-4 py-8 sm:px-8 lg:px-12 bg-[url('/assets/hero-bg-main.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/10" />

        <section className="relative w-full max-w-5xl flex flex-col items-center justify-center gap-6 sm:gap-7 lg:gap-6 px-5 py-8 sm:px-10 sm:py-10 lg:px-16 lg:py-9 bg-(--white) rounded-lg border border-(--border-gray) shadow-xl">
          <img
            className="w-28 sm:w-32 h-auto"
            src="/assets/shortly-logo.png"
            alt="Shortly"
          />

          <div className="w-full flex flex-col items-center text-center gap-3 sm:gap-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-(--text-black)">
              Simply Your Links.
              <br />
              <span className="text-(--teal)">Amplify Your Reach.</span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-(--slate-gray)">
              Create, track, and manage your shortened URLs with ease.
            </p>
          </div>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch justify-center gap-3 sm:gap-4 pt-1">
            <SignInButton mode="redirect">
              <button className="w-full sm:w-52 px-8 py-3.5 border-2 border-(--teal) rounded-md text-(--teal) font-bold transition-colors hover:bg-(--teal) hover:text-(--white)">
                Sign In
              </button>
            </SignInButton>

            <SignUpButton mode="redirect">
              <button className="w-full sm:w-52 px-8 py-3.5 border-2 border-(--teal) rounded-md bg-(--teal) text-(--white) font-bold transition-colors hover:bg-transparent hover:text-(--teal)">
                Get Started
              </button>
            </SignUpButton>
          </div>
        </section>
      </main>
    </div>
  );
}

export default OnboardingPage;
