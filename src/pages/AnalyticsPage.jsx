import { useState } from "react";
import { useLink } from "../hooks/useLink";
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from "recharts";

import {
  Link,
  MousePointer2,
  ChartNoAxesColumnIncreasing,
  Trophy,
  Minus,
  ChartNoAxesCombined,
  Clock,
} from "lucide-react";

import convertToDate from "../utils/convertToDate";
import parseUserAgent from "../utils/parseUserAgent";
import API_BASE_URL from "../api/api";

function AnalyticsPage() {
  const { links, isLoading, error } = useLink();
  const [selectedLink, setSelectedLink] = useState("");

  const formattedLinks = links.map(
    ({ id, url, code, created_at, clicks, clickData }) => ({
      id,
      url,
      code,
      createdAt: created_at,
      clicks: clicks,
      clickData: clickData,
    }),
  );

  const totalLinks = formattedLinks.length;

  const totalClicks = formattedLinks.reduce(
    (total, link) => total + link.clicks,
    0,
  );

  const topLink =
    formattedLinks.length > 0
      ? formattedLinks.toSorted((a, b) => b.clicks - a.clicks).at(0)
      : null;

  const today = new Date();
  const dates = [];

  for (let i = 0; i < 7; i++) {
    const newDate = new Date(today);
    const date = newDate.getDate();
    newDate.setDate(date - (6 - i));
    dates.push(newDate);
  }

  function convertToDateString(date) {
    return date.toLocaleDateString("en-CA");
  }

  const clickActivity = dates.map((date) => ({
    date: date,
    clicks: 0,
  }));

  clickActivity.forEach((activity) => {
    formattedLinks.forEach((link) => {
      link.clickData.forEach((click) => {
        const clickedDay = convertToDateString(new Date(click.clicked_at));
        const weekDay = convertToDateString(activity.date);

        if (weekDay === clickedDay) {
          activity.clicks += 1;
        }
      });
    });
  });

  const labeledClickActivity = clickActivity.map(({ date, clicks }) => ({
    date: date.toLocaleDateString("en-US", {
      weekday: "short",
    }),
    clicks: clicks,
  }));

  const clickData = labeledClickActivity;

  const selectedLinkData = formattedLinks.find(
    (link) => link.code === selectedLink,
  );

  const clickedData = selectedLinkData
    ? selectedLinkData.clickData.map(
        ({ referrer, id, link_id, clicked_at, user_agent }) => ({
          id: id,
          linkId: link_id,
          clickedAt: clicked_at,
          referrer: referrer,
          userAgent: user_agent,
        }),
      )
    : [];

  const recentClicks = formattedLinks.flatMap((link) =>
    link.clickData.map((click) => ({
      ...click,
      code: link.code,
    })),
  );

  const sortedRecentClicks = recentClicks
    .toSorted((a, b) => new Date(b.clicked_at) - new Date(a.clicked_at))
    .slice(0, 5);

  return (
    <div className="min-h-screen w-full bg-(--white)">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <div className="w-full flex flex-col rounded-xl bg-(--teal) text-(--white) shadow-md overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-5 sm:px-6">
            <ChartNoAxesColumnIncreasing size={25} strokeWidth={2.5} />
            <h1 className="text-xl sm:text-2xl font-bold">
              Analytics Overview
            </h1>
          </div>

          <div className="w-full px-5 pb-5 sm:px-6 sm:pb-6">
            <div className="w-full flex flex-col sm:flex-row border-y border-white/20">
              <div className="w-full flex items-center gap-4 py-5 sm:px-5 sm:border-r sm:border-white/20">
                <MousePointer2 size={36} strokeWidth={2} className="shrink-0" />

                <div className="flex flex-col gap-1 min-w-0">
                  <h2 className="text-sm sm:text-base font-medium text-white/75">
                    Total Clicks
                  </h2>

                  <p className="text-2xl sm:text-3xl font-bold">
                    {isLoading
                      ? "Loading..."
                      : error
                        ? "Unavailable"
                        : totalClicks}
                  </p>
                </div>
              </div>

              <div className="w-full flex items-center gap-4 py-5 sm:px-5">
                <Link size={36} strokeWidth={2} className="shrink-0" />

                <div className="flex flex-col gap-1 min-w-0">
                  <h2 className="text-sm sm:text-base font-medium text-white/75">
                    Active Links
                  </h2>

                  <p className="text-2xl sm:text-3xl font-bold">
                    {isLoading
                      ? "Loading..."
                      : error
                        ? "Unavailable"
                        : totalLinks}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-5">
              <Trophy size={38} strokeWidth={1.8} className="shrink-0" />

              <div className="flex flex-col gap-1 min-w-0">
                <h2 className="text-sm sm:text-base font-medium text-white/75">
                  Top Performing Link
                </h2>

                {isLoading ? (
                  <p className="text-lg sm:text-xl font-semibold">Loading...</p>
                ) : error ? (
                  <p className="text-lg sm:text-xl font-semibold">
                    Unable to load analytics
                  </p>
                ) : topLink && topLink.clicks > 0 ? (
                  <p className="flex flex-wrap items-center gap-2 text-lg sm:text-xl font-bold break-all">
                    /{topLink.code}
                    <Minus size={18} />
                    {topLink.clicks} clicks
                  </p>
                ) : formattedLinks.length > 0 ? (
                  <p className="text-base font-semibold">No clicks yet</p>
                ) : (
                  <p className="text-base font-semibold">No links yet</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col rounded-xl bg-(--teal) shadow-md overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-5 sm:px-6 text-white">
            <ChartNoAxesCombined size={24} />
            <h1 className="text-xl sm:text-2xl font-bold">Click Activity</h1>
          </div>

          <div className="w-full bg-(--white) px-4 py-5 sm:px-6 sm:py-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="text-lg font-semibold">
                Clicks <Minus size={16} className="inline mx-1" /> Last 7 Days
              </h2>
            </div>

            <div className="w-full h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={clickData}
                  margin={{
                    top: 5,
                    right: 8,
                    left: -15,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    vertical={false}
                    stroke="#e5e7eb"
                    strokeWidth={1}
                  />

                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={{ stroke: "#d1d5db" }}
                    tick={{
                      fontSize: 13,
                      fontWeight: 500,
                      fill: "#111827",
                    }}
                  />

                  <YAxis
                    width="auto"
                    type="number"
                    domain={[
                      0,
                      (dataMax) => Math.max(12, Math.ceil(dataMax / 4) * 4),
                    ]}
                    tickCount={4}
                    allowDataOverflow
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{
                      fontSize: 12,
                      fontWeight: 500,
                      fill: "#6b7280",
                    }}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="clicks"
                    fill="var(--teal)"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col rounded-xl bg-(--teal) shadow-md overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-5 sm:px-6 text-white">
            <Link size={24} strokeWidth={2.5} />
            <h1 className="text-xl sm:text-2xl font-bold">
              Individual Link Analytics
            </h1>
          </div>

          <div className="w-full flex flex-col gap-5 bg-(--white) px-4 py-5 sm:px-6 sm:py-6">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="links"
                className="text-sm font-semibold text-(--text-black)"
              >
                Select a link to inspect its performance
              </label>

              <select
                className="w-full max-w-2xl border border-(--border-gray) rounded-lg px-3 py-3 bg-(--white) text-(--text-black) focus:outline-2 focus:outline-(--teal)"
                value={selectedLink}
                name="links"
                id="links"
                onChange={(e) => setSelectedLink(e.target.value)}
              >
                <option value="" disabled>
                  Select a link to view its analytics.
                </option>

                {formattedLinks.length > 0 ? (
                  formattedLinks.toReversed().map(({ id, url, code }) => (
                    <option key={id} value={code}>
                      {url}
                    </option>
                  ))
                ) : (
                  <option value="none" disabled>
                    No links yet.
                  </option>
                )}
              </select>
            </div>

            <div className="w-full min-w-0 flex flex-col 2xl:flex-row gap-5 items-stretch">
              <div className="w-full min-w-0 2xl:flex-[0.8] rounded-lg border border-(--border-gray) overflow-hidden">
                <div className="min-h-16.25 px-4 py-3 bg-(--bg-nav) border-b border-(--border-gray)">
                  <h2 className="font-semibold">Link Details</h2>
                  <p className="text-xs text-(--slate-gray) mt-1">
                    Information about your selected link
                  </p>
                </div>

                <div className="h-80 overflow-y-auto">
                  {selectedLinkData ? (
                    <div className="p-4 sm:p-5 flex flex-col gap-5">
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="text-xs font-semibold tracking-wide text-(--slate-gray)">
                          SHORT LINK
                        </span>
                        <a
                          className="text-(--teal) font-semibold underline break-all"
                          href={`${API_BASE_URL}/${selectedLinkData.code}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          https://shortly.com/{selectedLinkData.code}
                        </a>
                      </div>

                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="text-xs font-semibold tracking-wide text-(--slate-gray)">
                          ORIGINAL URL
                        </span>
                        <a
                          className="text-sm underline break-all"
                          href={selectedLinkData.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {selectedLinkData.url}
                        </a>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-(--border-gray)">
                        <div className="flex-1 min-w-0 rounded-md p-3 bg-(--bg-nav)">
                          <span className="text-xs font-medium text-(--slate-gray)">
                            Total Clicks
                          </span>
                          <p className="text-2xl font-bold mt-1">
                            {selectedLinkData.clicks}
                          </p>
                        </div>

                        <div className="flex-1 min-w-0 rounded-md p-3 bg-(--bg-nav)">
                          <span className="text-xs font-medium text-(--slate-gray)">
                            Created
                          </span>
                          <p className="text-sm font-semibold mt-2">
                            {convertToDate(selectedLinkData.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center p-6 text-center">
                      <p className="text-sm text-(--slate-gray)">
                        Select a link to view its details.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="w-full min-w-0 2xl:flex-[1.6] rounded-lg border border-(--border-gray) overflow-hidden">
                <div className="min-h-16.25 px-4 py-3 bg-(--bg-nav) border-b border-(--border-gray)">
                  <h2 className="font-semibold">Click Records</h2>
                  <p className="text-xs text-(--slate-gray) mt-1">
                    {selectedLinkData
                      ? `${clickedData.length} recorded clicks`
                      : "Select a link to inspect its clicks"}
                  </p>
                </div>

                <div className="h-80 overflow-y-auto">
                  {selectedLinkData && clickedData.length > 0 ? (
                    <table className="w-full table-fixed border-separate border-spacing-0">
                      <thead className="sticky top-0 z-10 bg-(--bg-nav)">
                        <tr>
                          <th className="w-1/3 p-2 sm:p-3 text-left text-xs sm:text-sm font-semibold border-b border-(--border-gray)">
                            Referrer
                          </th>

                          <th className="w-1/3 p-2 sm:p-3 text-left text-xs sm:text-sm font-semibold border-b border-(--border-gray)">
                            User Agent
                          </th>

                          <th className="w-1/3 p-2 sm:p-3 text-left text-xs sm:text-sm font-semibold border-b border-(--border-gray)">
                            Clicked At
                          </th>
                        </tr>
                      </thead>

                      <tbody className="text-xs sm:text-sm font-medium">
                        {clickedData.map(
                          ({ id, referrer, clickedAt, userAgent }) => (
                            <tr key={id} className="hover:bg-(--bg-nav)">
                              <td className="p-2 sm:p-3 align-top border-b border-(--border-gray) break-all">
                                <a
                                  href={referrer}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline"
                                >
                                  {referrer}
                                </a>
                              </td>

                              <td className="p-2 sm:p-3 align-top border-b border-(--border-gray) wrap-anywhere">
                                {parseUserAgent(userAgent)}
                              </td>

                              <td className="p-2 sm:p-3 align-top border-b border-(--border-gray) wrap-anywhere">
                                {convertToDate(clickedAt)}
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  ) : (
                    <div className="h-full flex items-center justify-center p-6 text-center">
                      <p className="text-sm text-(--slate-gray)">
                        {selectedLinkData
                          ? "No click records available for this link yet."
                          : "Select a link to view its click records."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col rounded-xl bg-(--teal) shadow-md overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-5 sm:px-6 text-(--white)">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3 text-white">
                <Clock size={24} />
                <h1 className="text-xl sm:text-2xl font-bold">
                  Recent Click Activity
                </h1>
              </div>
              <p className="text-sm text-white/75">
                Latest interactions across all your links
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-center sm:border-l sm:border-white/25 sm:pl-5">
              <span className="text-sm text-white/75">Recent clicks</span>
              <span className="text-xl font-bold">
                {sortedRecentClicks.length}
              </span>
            </div>
          </div>

          <div className="w-full bg-(--white) p-4 sm:p-6">
            <div className="w-full overflow-x-auto rounded-lg border border-(--border-gray)">
              <table className="w-full min-w-212.5 table-fixed border-separate border-spacing-0">
                <thead>
                  <tr className="bg-(--bg-nav)">
                    <th className="w-[22%] p-3 sm:p-4 text-left text-sm font-semibold border-b border-(--border-gray)">
                      Short Link
                    </th>

                    <th className="w-[26%] p-3 sm:p-4 text-left text-sm font-semibold border-b border-(--border-gray)">
                      Referrer
                    </th>

                    <th className="w-[30%] p-3 sm:p-4 text-left text-sm font-semibold border-b border-(--border-gray)">
                      User Agent
                    </th>

                    <th className="w-[22%] p-3 sm:p-4 text-left text-sm font-semibold border-b border-(--border-gray)">
                      Clicked At
                    </th>
                  </tr>
                </thead>

                <tbody className="text-sm font-medium">
                  {sortedRecentClicks.length > 0 ? (
                    sortedRecentClicks.map(
                      ({ id, referrer, clicked_at, user_agent, code }) => (
                        <tr key={id}>
                          <td className="p-3 sm:p-4 align-top border-b border-(--border-gray) break-all">
                            <a
                              href={`${API_BASE_URL}/${code}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-(--teal) underline font-semibold"
                            >
                              {`https://shortly.com/${code}`}
                            </a>
                          </td>

                          <td className="p-3 sm:p-4 align-top border-b border-(--border-gray) break-all">
                            <a
                              href={referrer}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline"
                            >
                              {referrer}
                            </a>
                          </td>

                          <td className="p-3 sm:p-4 align-top border-b border-(--border-gray) wrap-break-word">
                            {parseUserAgent(user_agent)}
                          </td>

                          <td className="p-3 sm:p-4 align-top border-b border-(--border-gray)">
                            {convertToDate(clicked_at)}
                          </td>
                        </tr>
                      ),
                    )
                  ) : (
                    <tr>
                      <td colSpan={4} className="p-10 text-center">
                        <p className="font-semibold">No click activity yet</p>
                        <p className="text-sm text-(--slate-gray) mt-1">
                          Your recent link interactions will appear here.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-xs text-(--slate-gray)">
              Showing the latest {sortedRecentClicks.length} click records.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
