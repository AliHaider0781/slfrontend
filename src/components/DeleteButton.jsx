import { useState, useRef } from "react";
import { Trash } from "lucide-react";
import { useAuth } from "@clerk/react";
import API_BASE_URL from "../api/api";

function DeleteButton({ code, onDeleted, onNotify }) {
  const { getToken } = useAuth();
  const dialogRef = useRef(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const deleteEndpoint = `${API_BASE_URL}/links`;

  const deleteShortLink = async () => {
    if (!code) {
      return;
    }
    try {
      setIsDeleting(true);
      const token = await getToken();
      if (!token) {
        onNotify("Your session has expired. Please sign in again.");
        return;
      }

      const response = await fetch(`${deleteEndpoint}/${code}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      await onDeleted();
      closeDialog();
      onNotify("Your URL is Deleted!");
    } catch {
      onNotify("Unable to Delete this URL. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const openDialog = () => {
    dialogRef.current?.showModal();
  };
  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current && !isDeleting) {
      closeDialog();
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="Delete short link."
        className="text-red-600 cursor-pointer transition-colors duration-300 hover:text-red-300"
        onClick={() => openDialog()}
      >
        <Trash size={20} />
      </button>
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
              Are you sure you want to delete this short link "/{code}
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
    </>
  );
}

export default DeleteButton;
