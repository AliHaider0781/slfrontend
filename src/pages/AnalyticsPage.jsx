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

  const isObject = (value) => {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  };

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

  const clickActivity = dates.map((date) => ({ date: date, clicks: 0 }));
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
    date: date.toLocaleDateString("en-US", { weekday: "short" }),
    clicks: clicks,
  }));

  const clickData = labeledClickActivity;

  const selectedLinkData = formattedLinks.find(
    (link) => link.code === selectedLink,
  );

  const clickedData = selectedLinkData
    ? selectedLinkData.clickData.map(
        ({ referrer, id, link_id, clicked_at, user_agent }) => {
          return {
            id: id,
            linkId: link_id,
            clickedAt: clicked_at,
            referrer: referrer,
            userAgent: user_agent,
          };
        },
      )
    : [];

  const recentClicks = formattedLinks.flatMap((link) =>
    link.clickData.map((click) => {
      return {
        ...click,
        code: link.code,
      };
    }),
  );

  const sortedRecentClicks = recentClicks
    .toSorted((a, b) => new Date(b.clicked_at) - new Date(a.clicked_at))
    .slice(0, 10);

  return (
    <div className="h-screen w-full m-0 bg-(--white)">
      <div className="w-full flex flex-col gap-4 px-6 py-2">
        <div className="w-full flex flex-col gap-2 items-start rounded-md p-6 bg-(--teal) text-(--white) shadow-xl">
          <h1 className="flex gap-2 items-center text-2xl font-bold">
            <ChartNoAxesColumnIncreasing size="24px" strokeWidth="4" />
            Analytics Overview
          </h1>
          <div className="w-full rounded-md p-2 flex flex-col gap-6 justify-center">
            <div className="w-full flex gap-6 justify-between border-b-2 border-(--border-gray) px-2 py-4">
              <div className="w-full flex gap-4 items-center border-r-2 border-(--border-gray)">
                <MousePointer2 size="45px" fill="white" />
                <div className="flex flex-col gap-2 justify-center">
                  <h2 className="text-lg font-medium">Total Clicks</h2>
                  <h1 className="text-2xl font-bold">
                    {isLoading
                      ? "Loading..."
                      : error
                        ? "Unable to load analytics"
                        : totalClicks}
                  </h1>
                </div>
              </div>
              <div className="w-full flex gap-4 items-center">
                <Link size="45px" strokeWidth="3" />
                <div className="flex flex-col gap-2 justify-center">
                  <h2 className="text-lg font-medium">Active Links</h2>
                  <h1 className="text-2xl font-bold">
                    {isLoading
                      ? "Loading..."
                      : error
                        ? "Unable to load analytics"
                        : totalLinks}
                  </h1>
                </div>
              </div>
            </div>
            <div className="w-full flex gap-4 items-center p-2">
              <Trophy size="60px" />
              <div className="flex flex-col gap-2 justify-center">
                <h2 className="text-lg font-medium">Top Performing Link</h2>
                {isLoading ? (
                  <p className="flex gap-2 items-center text-2xl font-bold">
                    Loading...
                  </p>
                ) : error ? (
                  <p className="flex gap-2 items-center text-2xl font-bold">
                    Unable to load analytics
                  </p>
                ) : isObject(topLink) ? (
                  <p className="flex gap-2 items-center text-2xl font-bold">
                    /{topLink.code} <Minus /> {topLink.clicks} clicks
                  </p>
                ) : (
                  "No Links Yet"
                )}
              </div>
            </div>
          </div>
        </div>
        <div className=" w-full flex flex-col gap-2 items-start rounded-md pt-6 shadow-xl bg-(--teal)">
          <h1 className="flex gap-2 items-center px-6 mb-4 text-2xl font-bold text-white">
            <ChartNoAxesCombined size="24px" />
            Click Activity
          </h1>
          <div className="w-full h-96 flex flex-col justify-center items-center p-6 gap-4 bg-(--white) rounded-b-md">
            <h1 className="flex gap-2 items-center text-2xl font-bold">
              Clicks <Minus /> Last 7 Days
            </h1>

            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={clickData}
                margin={{
                  top: 5,
                  right: 0,
                  left: 0,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  vertical={false}
                  stroke="#e5e7eb"
                  strokeWidth={2}
                />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  tick={{ fontSize: 18, fontWeight: 500, fill: "#111827" }}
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
                  tick={{ fontSize: 18, fontWeight: 500, fill: "#111827" }}
                />
                <Tooltip />
                <Bar
                  dataKey="clicks"
                  fill="var(--teal)"
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className=" w-full flex flex-col gap-2 items-start rounded-md p-6 bg-(--teal) text-(--white)">
          <h1 className="text-2xl font-bold">Individual Link Analytics</h1>
          <div className="w-full flex flex-col gap-4">
            <p className="text-lg font-semibold">
              Select a link to inspect its performance
            </p>
            <div className="flex flex-col p-10 border-2 rounded-md text-(--text-black)">
              <label className="text-sm font-medium">Select a short link</label>
              <select
                className="outline-2 rounded-sm p-2 m-2"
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
                  <option> No links yet.</option>
                )}
              </select>
              <div className="w-full flex gap-8">
                {selectedLinkData && (
                  <div>
                    <p>
                      Short Link:
                      <a
                        className="underline"
                        href={`${API_BASE_URL}/${selectedLinkData.code}`}
                      >
                        https://shortly.com/{selectedLinkData.code}
                      </a>
                    </p>
                    <p>
                      Original URL:
                      <a className="underline" href={`${selectedLinkData.url}`}>
                        {selectedLinkData.url}
                      </a>
                    </p>
                    <p>Total Clicks: {selectedLinkData.clicks}</p>
                    <p>
                      Creation Date: {convertToDate(selectedLinkData.createdAt)}
                    </p>
                  </div>
                )}
                {selectedLinkData && clickedData.length > 0 ? (
                  <table className="w-fit border-separate border-spacing-0 border-2 rounded-md overflow-hidden border-(--border-gray) shadow-lg">
                    <thead>
                      <tr className="bg-(--bg-nav)">
                        <th className="p-3 text-left border-b-2 border-(--border-gray)">
                          <div className="flex items-center gap-2 ">
                            Referrer
                          </div>
                        </th>
                        <th className="p-3 text-left border-b-2 border-(--border-gray)">
                          <div className="flex items-center gap-2 ">
                            User Agent
                          </div>
                        </th>
                        <th className="p-3 text-left border-b-2 border-(--border-gray)">
                          <div className="flex items-center gap-2 ">
                            Clicked At
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="font-medium">
                      {clickedData.map(
                        ({ id, referrer, clickedAt, userAgent }) => (
                          <tr key={id} className="group">
                            <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0 underline">
                              <a href={referrer}>{referrer}</a>
                            </td>
                            <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0">
                              {parseUserAgent(userAgent)}
                            </td>
                            <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0">
                              {convertToDate(clickedAt)}
                            </td>
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                ) : (
                  selectedLinkData && (
                    <table>
                      <tbody>
                        <tr>
                          <td
                            colSpan={3}
                            className="p-6 text-center text-(--slate-gray)"
                          >
                            No clicks recorded yet.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-col gap-2 items-start rounded-md p-6 bg-(--teal) text-(--white)">
          <div className="w-full flex flex-col gap-2">
            <h1 className="text-2xl font-bold">Recent Click Activity.</h1>
            <div className="flex flex-col p-10 border-2 rounded-md">
              <table className="w-fit border-separate border-spacing-0 border-2 rounded-md overflow-hidden border-(--border-gray) shadow-lg">
                <thead>
                  <tr className="bg-(--bg-nav)">
                    <th className="p-3 text-left border-b-2 border-(--border-gray)">
                      <div className="flex items-center gap-2 ">Short Link</div>
                    </th>
                    <th className="p-3 text-left border-b-2 border-(--border-gray)">
                      <div className="flex items-center gap-2 ">Referrer</div>
                    </th>
                    <th className="p-3 text-left border-b-2 border-(--border-gray)">
                      <div className="flex items-center gap-2 ">User Agent</div>
                    </th>
                    <th className="p-3 text-left border-b-2 border-(--border-gray)">
                      <div className="flex items-center gap-2 ">Clicked At</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="font-medium">
                  {sortedRecentClicks.length > 0 ? (
                    sortedRecentClicks.map(
                      ({ id, referrer, clicked_at, user_agent, code }) => (
                        <tr key={id} className="group">
                          <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0 underline">
                            <a
                              href={`${API_BASE_URL}/${code}`}
                            >{`${API_BASE_URL}/${code}`}</a>
                          </td>
                          <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0 underline">
                            <a href={referrer}>{referrer}</a>
                          </td>
                          <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0">
                            {parseUserAgent(user_agent)}
                          </td>
                          <td className="p-3 text-left border-b-2 border-(--border-gray) group-last:border-b-0">
                            {convertToDate(clicked_at)}
                          </td>
                        </tr>
                      ),
                    )
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-6 text-center text-(--slate-gray)"
                      >
                        No clicks activity yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AnalyticsPage;
