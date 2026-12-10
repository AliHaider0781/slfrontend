import {
  Globe,
  Link2,
  TrendingUp,
  Calendar,
  Link,
  Settings2,
  Trash,
} from "lucide-react";

import { useLink } from "../hooks/useLink";
import API_BASE_URL from "../api/api";
import convertToDate from "../utils/convertToDate";
import { useRef, useState, useEffect } from "react";
import { useAuth } from "@clerk/react";
import ToastNotification from "../components/ToastNotification";
import CopyButton from "../components/CopyButton";

function LinksPage() {
  const { links, isLoading, error, refresh } = useLink();
  const [deleteLinkCode, setDeleteLinkCode] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const dialogRef = useRef(null);

  const { getToken } = useAuth();

  const formattedLinks = links.map(({ id, url, code, created_at, clicks }) => ({
    id,
    url,
    code,
    createdAt: created_at,
    clicks,
  }));

  const openDialog = (code) => {
    setDeleteLinkCode(code);
    dialogRef.current?.showModal();
  };
  const closeDialog = () => {
    if (deleteLinkCode) {
      setDeleteLinkCode(null);
    }
    dialogRef.current?.close();
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current && !isDeleting) {
      closeDialog();
    }
  };

  const deleteEndpoint = `${API_BASE_URL}/links`;

  const deleteShortLink = async () => {
    if (!deleteLinkCode) {
      return;
    }
    try {
      setIsDeleting(true);
      const token = await getToken();
      if (!token) {
        setAlertMessage("Your session has expired. Please sign in again.");
        setShowAlert(true);
        return;
      }

      const response = await fetch(`${deleteEndpoint}/${deleteLinkCode}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      await refresh();
      closeDialog();
      setDeleteLinkCode(null);
      setAlertMessage("Your URL is Deleted!");
      setShowAlert(true);
    } catch {
      setAlertMessage("Unable to Delete this URL. Please try again.");
      setShowAlert(true);
    } finally {
      setIsDeleting(false);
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
                        <button
                          type="button"
                          aria-label="Delete short link."
                          className="text-red-600 cursor-pointer transition-colors duration-300 hover:text-red-300"
                          onClick={() => openDialog(code)}
                        >
                          <Trash size={20} />
                        </button>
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
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          if (isDeleting) e.preventDefault();
        }}
        onClick={handleBackdropClick}
        className="w-fit m-auto rounded-xl px-20 py-10 shadow-xl backdrop:bg-black/50 backdrop-blur-sm"
      >
        <div className="flex flex-col gap-8 justify-center items-center">
          <div className="flex flex-col gap-4 justify-center items-center">
            <h1 className="text-xl font-semibold text-gray-900">
              Confirm Action
            </h1>
            <p className="text-sm text-gray-600 text-center">
              Are you sure you want to delete this short link "/{deleteLinkCode}
              ".
              <br />
              This action cannot be undone.
            </p>
          </div>
          <div className="flex gap-4 items-center justify-center">
            <button
              type="button"
              aria-label="Cancel Deletion"
              className="rounded-md border-2 border-(--teal) px-4 py-2 text-sm font-medium text-(--teal) hover:text-(--white) hover:bg-(--teal) cursor-pointer transition-colors duration-300"
              onClick={closeDialog}
              disabled={isDeleting}
            >
              Cancel
            </button>
            <button
              type="button"
              aria-label="Delete link"
              onClick={deleteShortLink}
              disabled={isDeleting}
              className="rounded-md bg-red-600 border-2 border-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-300 hover:border-red-300 cursor-pointer transition-colors duration-300"
            >
              {isDeleting ? (
                "Deleting..."
              ) : (
                <span className="flex gap-2 items-center">
                  Delete
                  <Trash size={14} />
                </span>
              )}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default LinksPage;
