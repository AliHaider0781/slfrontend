import { X } from "lucide-react";

function ToastNotification({ message, onClose }) {
  return (
    <div
      role="status"
      className="w-full flex items-center justify-between gap-4 bg-(--teal) text-(--white) p-4 rounded-md"
    >
      <span className="min-w-0 wrap-break-word">{message}</span>
      <button
        onClick={() => onClose()}
        className="shrink-0 text-(--white) transition duration-300 hover:text-(--white)/60"
        aria-label="Close notification"
      >
        <X />
      </button>
    </div>
  );
}

export default ToastNotification;
