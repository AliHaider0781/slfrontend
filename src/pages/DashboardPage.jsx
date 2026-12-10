import {
  Globe,
  Link2,
  TrendingUp,
  Calendar,
  ArrowRight,
  Settings2,
} from "lucide-react";

import { useLink } from "../hooks/useLink";
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import API_BASE_URL from "../api/api";
import convertToDate from "../utils/convertToDate";
import ToastNotification from "../components/ToastNotification";
import CopyButton from "../components/CopyButton";
import DeleteButton from "../components/DeleteButton";

function DashboardPage() {
  const [newLink, setNewLink] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const { links, refresh, isLoading, error } = useLink();
  const { getToken } = useAuth();

  const formattedLinks = links.map(({ id, url, code, created_at, clicks }) => ({
    id,
    url,
    code,
    createdAt: created_at,
    clicks,
  }));

  const totalClicks = formattedLinks.reduce(
    (total, link) => total + link.clicks,
    0,
  );

  const totalLinks = formattedLinks.length;

  const topLink =
    formattedLinks.length > 0
      ? formattedLinks.toSorted((a, b) => b.clicks - a.clicks).at(0)
      : null;

  const isObject = (value) => {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  };

  const postEndpoint = `${API_BASE_URL}/links`;

  const createNewLink = async (url) => {
    const trimmedUrl = url.trim();

    if (!trimmedUrl || isCreating) return;

    try {
      setIsCreating(true);
      const token = await getToken();

      if (!token) {
        setAlertMessage("Your session has expired. Please sign in again.");
        setShowAlert(true);
        return;
      }

      const response = await fetch(postEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ url: trimmedUrl }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      await refresh();
      setAlertMessage("Your URL is shortened!");
      setShowAlert(true);
      setNewLink("");
    } catch {
      setAlertMessage("Unable to shorten this URL. Please try again.");
      setShowAlert(true);
    } finally {
      setIsCreating(false);
    }
  };

  useEffect(() => {
    if (!showAlert) return;

    const timer = setTimeout(() => {
      setShowAlert(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [showAlert, alertMessage]);

  return (
    <div className="w-full min-w-0 flex flex-col items-center gap-8">
      <div className="w-full min-w-0 px-4 py-2 sm:px-6 flex flex-col gap-6">
        {showAlert && (
          <ToastNotification
            message={alertMessage}
            onClose={() => setShowAlert(false)}
          />
        )}

        <div className="w-full min-w-0 px-5 py-6 sm:px-8 bg-(--white) flex flex-col justify-center items-start gap-5 border-[3px] border-(--teal) rounded-lg shadow-lg">
          <h1 className="text-xl sm:text-2xl font-bold text-(--text-black)">
            Shorten a Link
          </h1>

          <form
            className="w-full min-w-0 flex flex-col sm:flex-row gap-3 sm:gap-5 items-stretch sm:items-center"
            onSubmit={(e) => {
              e.preventDefault();
              createNewLink(newLink);
            }}
          >
            <input
              type="url"
              value={newLink}
              onChange={(e) => setNewLink(e.target.value)}
              placeholder="Enter your long URL here..."
              className="min-w-0 flex-1 text-(--text-black) border-2 border-(--border-gray) bg-(--white) px-4 sm:px-5 py-3 text-base sm:text-lg rounded-lg placeholder:text-(--text-black)/70 focus:outline-none focus:border-(--teal)"
            />

            <button
              type="submit"
              disabled={isCreating || !newLink.trim()}
              className="shrink-0 bg-(--teal) text-(--white) px-5 py-3 rounded-lg font-semibold transition duration-300 hover:bg-(--teal)/80 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCreating ? "Shortening..." : "Shorten Link"}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 w-full min-w-0">
          <div className="min-w-0 flex flex-col justify-center items-start gap-2 border-2 border-(--border-gray) rounded-md px-4 py-5 sm:px-5 sm:py-6 shadow-lg">
            <h2 className="text-base sm:text-lg font-medium">Total Clicks</h2>
            <p className="text-2xl sm:text-3xl font-semibold tabular-nums">
              {isLoading ? "..." : error ? "—" : totalClicks}
            </p>
          </div>

          <div className="min-w-0 flex flex-col justify-center items-start gap-2 border-2 border-(--border-gray) rounded-md px-4 py-5 sm:px-5 sm:py-6 shadow-lg">
            <h2 className="text-base sm:text-lg font-medium">Active Links</h2>
            <p className="text-2xl sm:text-3xl font-semibold tabular-nums">
              {isLoading ? "..." : error ? "—" : totalLinks}
            </p>
          </div>

          <div className="min-w-0 flex flex-col justify-center items-start gap-2 border-2 border-(--border-gray) rounded-md px-4 py-5 sm:px-5 sm:py-6 shadow-lg sm:col-span-2 xl:col-span-1">
            <h2 className="text-base sm:text-lg font-medium">
              Top Performing Link
            </h2>
            <p className="w-full min-w-0 text-xl sm:text-2xl font-semibold truncate">
              {isLoading
                ? "Loading..."
                : error
                  ? "Unable to load"
                  : isObject(topLink)
                    ? `/${topLink.code}`
                    : "No Links Yet"}
            </p>
          </div>
        </div>

        <div className="w-full min-w-0 flex flex-col items-center gap-5">
          <div className="w-full min-w-0 overflow-x-auto">
            <table className="w-full min-w-175 border-separate border-spacing-0 border-2 rounded-md overflow-hidden border-(--border-gray) shadow-lg">
              <thead>
                <tr>
                  <th
                    colSpan={5}
                    className="p-4 text-left border-b-2 border-(--border-gray) text-xl sm:text-2xl"
                  >
                    Recent Links
                  </th>
                </tr>

                <tr className="bg-(--bg-nav)">
                  <th className="p-3 text-left border-b-2 border-(--border-gray)">
                    <div className="flex items-center gap-2">
                      <Globe className="shrink-0" />
                      Original Link
                    </div>
                  </th>

                  <th className="p-3 text-left border-b-2 border-(--border-gray)">
                    <div className="flex items-center gap-2">
                      <Link2 className="shrink-0" />
                      Short Link
                    </div>
                  </th>

                  <th className="p-3 text-center border-b-2 border-(--border-gray)">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="shrink-0" />
                      Clicks
                    </div>
                  </th>

                  <th className="p-3 text-left border-b-2 border-(--border-gray)">
                    <div className="flex items-center gap-2">
                      <Calendar className="shrink-0" />
                      Created Date
                    </div>
                  </th>
                  <th className="p-3 text-center border-b-2 border-(--border-gray)">
                    <div className="flex items-center gap-2">
                      <Settings2 />
                      Actions
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody className="font-medium">
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="p-6 text-center text-(--slate-gray)"
                    >
                      Loading Links...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="p-6 text-center text-(--slate-gray)"
                    >
                      Unable to load links. Please try again.
                    </td>
                  </tr>
                ) : formattedLinks.length > 0 ? (
                  formattedLinks
                    .slice(-5)
                    .toReversed()
                    .map(({ id, url, code, createdAt, clicks }) => (
                      <tr key={id} className="group">
                        <td className="max-w-0 p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0 underline break-all">
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {url}
                          </a>
                        </td>

                        <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0 text-(--teal) underline break-all">
                          <a
                            href={`${API_BASE_URL}/${code}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            https://shortly.com/{code}
                          </a>
                        </td>

                        <td className="p-3 text-center border-b-2 border-(--border-gray) group-last:border-b-0 tabular-nums">
                          {clicks}
                        </td>

                        <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0 whitespace-nowrap">
                          {convertToDate(createdAt)}
                        </td>
                        <td className="p-3 text-center border-b-2 border-(--border-gray) group-last:border-b-0 whitespace-nowrap">
                          <div className="flex justify-center items-center gap-4">
                            <CopyButton code={code} />
                            <DeleteButton
                              code={code}
                              onDeleted={refresh}
                              onNotify={(message) => {
                                setAlertMessage(message);
                                setShowAlert(true);
                              }}
                            />
                          </div>
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="p-6 text-center text-(--slate-gray)"
                    >
                      No links yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <a
            href="/links"
            className="font-semibold text-sm text-center underline flex gap-1 items-center transition-colors hover:text-(--teal)"
          >
            View more links
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
