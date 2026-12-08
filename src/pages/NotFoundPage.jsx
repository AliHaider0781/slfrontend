import { Link as LinkIcon, ArrowLeft } from "lucide-react";

function NotFoundPage() {
  return (
    <div className="min-h-screen w-full flex justify-center items-center p-4 sm:p-6">
      <div className="w-full max-w-xl flex flex-col items-center text-center gap-6 sm:gap-8 px-6 py-10 sm:px-10 sm:py-12 border-2 border-(--border-gray) rounded-lg shadow-lg">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-(--teal)/10 text-(--teal)">
          <LinkIcon size={32} strokeWidth={2.5} />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-5xl sm:text-6xl font-bold text-(--teal)">404</h1>

          <h2 className="text-xl sm:text-2xl font-bold">Page Not Found</h2>

          <p className="text-sm sm:text-base font-medium text-(--slate-gray) leading-relaxed">
            Oops! The page you're looking for doesn't exist or may have been
            moved.
          </p>
        </div>

        <a
          href="/dashboard"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-(--teal) transition duration-300 rounded-md hover:bg-(--teal)/80 text-(--white) font-semibold"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </a>
      </div>
    </div>
  );
}

export default NotFoundPage;
