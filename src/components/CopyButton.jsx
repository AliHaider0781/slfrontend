import { CopyCheck, CopyX, Copy } from "lucide-react";
import API_BASE_URL from "../api/api";
import { useState } from "react";

function CopyButton({ code }) {
  const [isCopied, setIsCopied] = useState(null);
  const [copyError, setCopyError] = useState(null);

  const copyShortLink = async (code) => {
    try {
      const fullUrl = `${API_BASE_URL}/${code}`;
      await navigator.clipboard.writeText(fullUrl);
      setIsCopied(code);
      setTimeout(() => setIsCopied(null), 2000);
    } catch {
      setCopyError(code);
      setIsCopied(null);
      setTimeout(() => setCopyError(null), 2000);
    }
  };
  return (
    <button
      type="button"
      disabled={isCopied === code || copyError === code}
      aria-label="Copy short link."
      className={`cursor-pointer transition-colors duration-300 ${
        copyError === code
          ? "text-red-600 hover:text-red-300"
          : "text-(--teal) hover:text-(--teal)/50"
      }`}
      onClick={() => copyShortLink(code)}
    >
      {isCopied === code ? (
        <CopyCheck size={20} />
      ) : copyError === code ? (
        <CopyX size={20} />
      ) : (
        <Copy size={20} />
      )}
    </button>
  );
}

export default CopyButton;
