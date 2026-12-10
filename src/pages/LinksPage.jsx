import {
  Globe,
  Link2,
  TrendingUp,
  Calendar,
  Link,
  Settings2,
} from "lucide-react";

import { useLink } from "../hooks/useLink";
import API_BASE_URL from "../api/api";
import convertToDate from "../utils/convertToDate";
import { useState, useEffect } from "react";
import ToastNotification from "../components/ToastNotification";
import CopyButton from "../components/CopyButton";
import DeleteButton from "../components/DeleteButton";

function LinksPage() {
  const { links, isLoading, error, refresh } = useLink();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const formattedLinks = links.map(({ id, url, code, created_at, clicks }) => ({
    id,
    url,
    code,
    createdAt: created_at,
    clicks,
  }));

  useEffect(() => {
    if (!showAlert) return;

    const timer = setTimeout(() => {
      setShowAlert(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [showAlert, alertMessage]);

  return (
    <div className="w-full min-w-0 flex flex-col items-center gap-8 px-4 py-2 sm:px-6">
      {showAlert && (
        <ToastNotification
          message={alertMessage}
          onClose={() => setShowAlert(false)}
        />
      )}
      <div className="w-full min-w-0 overflow-x-auto">
        <table className="w-full min-w-175 border-separate border-spacing-0 border-2 rounded-md overflow-hidden border-(--border-gray) shadow-lg">
          <thead>
            <tr>
              <th
                colSpan={5}
                className="p-4 text-left border-b-2 border-(--border-gray) text-2xl"
              >
                <div className="flex items-center gap-2">
                  <Link size={24} strokeWidth={3} />
                  All Links
                </div>
              </th>
            </tr>
            <tr className="bg-(--bg-nav)">
              <th className="p-3 text-left border-b-2 border-(--border-gray)">
                <div className="flex items-center gap-2">
                  <Globe />
                  Original Link
                </div>
              </th>
              <th className="p-3 text-left border-b-2 border-(--border-gray)">
                <div className="flex items-center gap-2">
                  <Link2 />
                  Short Link
                </div>
              </th>
              <th className="p-3 text-center border-b-2 border-(--border-gray)">
                <div className="flex items-center gap-2">
                  <TrendingUp />
                  Clicks
                </div>
              </th>
              <th className="p-3 text-left border-b-2 border-(--border-gray)">
                <div className="flex items-center gap-2">
                  <Calendar />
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
                <td colSpan={5} className="p-6 text-center text-(--slate-gray)">
                  Loading Links...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-(--slate-gray)">
                  Unable to load links. Please try again.
                </td>
              </tr>
            ) : formattedLinks.length > 0 ? (
              [...formattedLinks]
                .reverse()
                .map(({ id, url, code, createdAt, clicks }) => (
                  <tr key={id} className="group">
                    <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0 underline break-all">
                      <a href={url} target="_blank" rel="noopener noreferrer">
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
                <td colSpan={5} className="p-6 text-center text-(--slate-gray)">
                  No links yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LinksPage;
