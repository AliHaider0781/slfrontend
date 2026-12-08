const OS_RULES = [
  { name: "Windows 10/11", regex: /Windows NT 10\.0/ },
  { name: "Windows", regex: /Windows/ },
  { name: "Android", regex: /Android/ },
  { name: "iOS", regex: /iPhone|iPad|iPod/ },
  { name: "macOS", regex: /Mac OS X/ },
  { name: "ChromeOS", regex: /CrOS/ },
  { name: "Linux", regex: /Linux/ },
];

const BROWSER_RULES = [
  { name: "Microsoft Edge", regex: /Edg\// },
  { name: "Opera", regex: /OPR\/|Opera/ },
  { name: "Samsung Internet", regex: /SamsungBrowser\// },
  { name: "Firefox", regex: /Firefox\/|FxiOS\// },
  { name: "Google Chrome", regex: /Chrome\/|CriOS\// },
  { name: "Safari", regex: /Safari\// },
];

function parseUserAgent(userAgent) {
  if (!userAgent || typeof userAgent !== "string") {
    return "Browser: Unknown on Operating System: Unknown";
  }
  const browser =
    BROWSER_RULES.find((rule) => rule.regex.test(userAgent))?.name || "Unknown";
  const os =
    OS_RULES.find((rule) => rule.regex.test(userAgent))?.name || "Unknown";
  return `${browser} on ${os}`;
}

export default parseUserAgent;
