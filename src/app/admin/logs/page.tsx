"use client";

import { useState, useEffect, useCallback } from "react";
import Head from "next/head";
import { RefreshCw, LogOut } from "lucide-react";
import SessionHeartbeat from "@/Components/admin/SessionHeartbeat";
import { useRouter } from "next/navigation";
import {
  CHRISTMAS_DEFAULTS,
  type ChristmasSettings,
} from "@/Components/seasonal/christmas/config";

const CHRISTMAS_EFFECTS: { key: Exclude<keyof ChristmasSettings, "christmasEnabled">; label: string; hint: string }[] = [
  { key: "snowfallEnabled", label: "Snowfall", hint: "Soft falling snow behind the content (off on blog posts)." },
  { key: "santaHatEnabled", label: "Santa Hat", hint: "Hat on the navbar, About, footer and chat avatars." },
  { key: "christmasLightsEnabled", label: "Navbar Lights", hint: "Tiny twinkling lights under the navbar." },
  { key: "decorationsEnabled", label: "Festive Decorations", hint: "Holly on headings, snow-capped cards (incl. experience & contact), timeline ornaments, hero baubles, warm glow, 404 scene, pop-up gift." },
];

function Switch({ on, disabled, onClick, label }: { on: boolean; disabled?: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors focus:outline-none disabled:opacity-40 ${on ? "bg-emerald-600" : "bg-zinc-700"}`}
    >
      <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${on ? "translate-x-7" : "translate-x-1"}`} />
    </button>
  );
}

interface IPAPILog {
  timestamp: string;
  ip: string;
  fullResponse: any;
}

export default function AdminLogs() {
  const [ipapiLogs, setIPAPILogs] = useState<IPAPILog[]>([]);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalLogs, setTotalLogs] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedRawLog, setSelectedRawLog] = useState<any>(null);
  const [isOpenToWork, setIsOpenToWork] = useState(false);
  const [isUpdatingSettings, setIsUpdatingSettings] = useState(false);
  const [christmas, setChristmas] = useState<ChristmasSettings>(CHRISTMAS_DEFAULTS);
  const [isUpdatingChristmas, setIsUpdatingChristmas] = useState(false);
  const router = useRouter();

  // Filters
  const [sort, setSort] = useState<"asc" | "desc">("desc");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const fetchSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/settings");
      if (res.ok) {
        const data = await res.json();
        setIsOpenToWork(data.openToWork);
        setChristmas({
          christmasEnabled: data.christmasEnabled ?? CHRISTMAS_DEFAULTS.christmasEnabled,
          snowfallEnabled: data.snowfallEnabled ?? CHRISTMAS_DEFAULTS.snowfallEnabled,
          santaHatEnabled: data.santaHatEnabled ?? CHRISTMAS_DEFAULTS.santaHatEnabled,
          christmasLightsEnabled: data.christmasLightsEnabled ?? CHRISTMAS_DEFAULTS.christmasLightsEnabled,
          decorationsEnabled: data.decorationsEnabled ?? CHRISTMAS_DEFAULTS.decorationsEnabled,
        });
      } else if (res.status === 401) {
        router.push("/admin/login");
      }
    } catch (err) {
      console.error("Failed to fetch settings", err);
    }
  }, [router]);

  const fetchLogs = useCallback(async (
    page: number,
    sortOrder = sort,
    from = dateFrom,
    to = dateTo
  ) => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        sort: sortOrder,
      });
      if (from) params.append("dateFrom", from);
      if (to) params.append("dateTo", to);

      const res = await fetch(`/api/logs?${params.toString()}`);

      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }

      if (!res.ok) throw new Error("Failed to fetch logs");
      const data = await res.json();

      setIPAPILogs(data.logs);
      setTotalPages(data.totalPages);
      setCurrentPage(data.currentPage);
      setTotalLogs(data.totalRecords);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error fetching logs");
      setIPAPILogs([]);
      setTotalPages(1);
      setCurrentPage(1);
    } finally {
      setLoading(false);
    }
  }, [sort, dateFrom, dateTo, router]);

  useEffect(() => {
    fetchSettings();
    fetchLogs(1);
  }, [fetchSettings, fetchLogs]);

  const toggleOpenToWork = async () => {
    setIsUpdatingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ openToWork: !isOpenToWork }),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!res.ok) throw new Error("Failed to update settings");
      setIsOpenToWork(!isOpenToWork);
    } catch (err) {
      alert("Failed to update status");
    } finally {
      setIsUpdatingSettings(false);
    }
  };

  const toggleChristmas = async (key: keyof ChristmasSettings) => {
    const value = !christmas[key];
    setIsUpdatingChristmas(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [key]: value }),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!res.ok) throw new Error("Failed to update settings");
      setChristmas((prev) => ({ ...prev, [key]: value }));
    } catch (err) {
      alert("Failed to update Christmas settings");
    } finally {
      setIsUpdatingChristmas(false);
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    fetchLogs(page, sort, dateFrom, dateTo);
  };

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLogs(1, sort, dateFrom, dateTo);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 text-gray-900 bg-zinc-950">
      <SessionHeartbeat />
      <Head>
        <title>Admin Logs</title>
        <meta name="robots" content="noindex" />
      </Head>

      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center py-6 md:py-12">
          <div className="w-10 md:w-20"></div> {/* Spacer for symmetry */}
          <h1 className="text-2xl md:text-3xl font-bold text-center text-[var(--primaryColor)]">
            Visitor Logs
          </h1>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-600/10 hover:bg-red-600/20 text-red-500 font-bold py-2 px-4 rounded-xl border border-red-500/30 transition-all active:scale-95"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>

        {/* Settings Section */}
        <div className="mb-8 p-6 bg-zinc-900/50 rounded-2xl border border-[var(--primaryColor)]/30 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-[var(--primaryColor)] rounded-full animate-pulse"></span>
            Global Settings
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-semibold">Open to Work Badge</p>
              <p className="text-sm text-zinc-400">Show or hide the "Open to Work" banner on your profile picture.</p>
            </div>
            <button
              onClick={toggleOpenToWork}
              disabled={isUpdatingSettings}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none ${isOpenToWork ? 'bg-emerald-600' : 'bg-zinc-700'
                }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${isOpenToWork ? 'translate-x-7' : 'translate-x-1'
                  }`}
              />
            </button>
          </div>
        </div>

        {/* Christmas Mode (seasonal, see src/Components/seasonal/christmas) */}
        <div className="mb-8 p-6 bg-zinc-900/50 rounded-2xl border border-[#DC5252]/30 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span aria-hidden="true">🎄</span>
            Christmas Mode
          </h2>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-white font-semibold">Enable Christmas Effects</p>
              <p className="text-sm text-zinc-400">Master switch for all seasonal effects and the footer greeting. Switches itself off after 10 Jan 2027.</p>
            </div>
            <Switch
              label="Enable Christmas effects"
              on={christmas.christmasEnabled}
              disabled={isUpdatingChristmas}
              onClick={() => toggleChristmas("christmasEnabled")}
            />
          </div>
          <div className={`mt-4 pt-4 border-t border-white/5 space-y-4 transition-opacity ${christmas.christmasEnabled ? "" : "opacity-50"}`}>
            {CHRISTMAS_EFFECTS.map(({ key, label, hint }) => (
              <div key={key} className="flex items-center justify-between gap-4 pl-4">
                <div>
                  <p className="text-white font-medium">{label}</p>
                  <p className="text-sm text-zinc-400">{hint}</p>
                </div>
                <Switch
                  label={label}
                  on={christmas[key]}
                  disabled={isUpdatingChristmas || !christmas.christmasEnabled}
                  onClick={() => toggleChristmas(key)}
                />
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-zinc-500">Changes go live on the next page load; no redeploy needed.</p>
        </div>

        {/* Filter Controls */}
        <form
          onSubmit={handleFilter}
          className="flex flex-wrap gap-4 items-end justify-center mb-6 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800"
        >
          <div className="flex flex-col">
            <label className="text-xs mb-1 text-zinc-500 font-semibold uppercase tracking-wider">
              Sort
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "asc" | "desc")}
              className="p-2 border rounded border-zinc-700 bg-zinc-950 text-white text-sm focus:border-[var(--primaryColor)] focus:outline-none"
            >
              <option value="desc">Newest First</option>
              <option value="asc">Oldest First</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-xs mb-1 text-zinc-500 font-semibold uppercase tracking-wider">
              From
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="p-2 border rounded border-zinc-700 bg-zinc-950 text-white text-sm focus:border-[var(--primaryColor)] focus:outline-none"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-xs mb-1 text-zinc-500 font-semibold uppercase tracking-wider">
              To
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="p-2 border rounded border-zinc-700 bg-zinc-950 text-white text-sm focus:border-[var(--primaryColor)] focus:outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-[var(--primaryColor)] hover:opacity-90 text-white font-semibold py-2 px-6 rounded-lg transition shrink-0"
            >
              Apply
            </button>
            <button
              type="button"
              onClick={() => fetchLogs(currentPage)}
              disabled={loading}
              className="bg-zinc-800 hover:bg-zinc-700 text-white font-semibold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50"
              title="Refresh logs"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span className="md:hidden lg:inline">Refresh</span>
            </button>
          </div>
        </form>

        {loading && ipapiLogs.length === 0 ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primaryColor)]"></div>
          </div>
        ) : error ? (
          <p className="text-center text-red-500 py-20">{error}</p>
        ) : (
          <>
            {/* Desktop View */}
            <div className="overflow-x-auto rounded-xl shadow-2xl border border-zinc-800 md:block hidden">
              <table className="min-w-full bg-zinc-900/50 backdrop-blur-sm">
                <thead>
                  <tr className="bg-zinc-800/50">
                    <th className="px-6 py-4 text-left font-bold text-[var(--primaryColor)] uppercase tracking-wider text-xs">#</th>
                    <th className="px-6 py-4 text-left font-bold text-[var(--primaryColor)] uppercase tracking-wider text-xs">IP & Time</th>
                    <th className="px-6 py-4 text-left font-bold text-[var(--primaryColor)] uppercase tracking-wider text-xs">Location</th>
                    <th className="px-6 py-4 text-left font-bold text-[var(--primaryColor)] uppercase tracking-wider text-xs">Extra Info</th>
                    <th className="px-6 py-4 text-left font-bold text-[var(--primaryColor)] uppercase tracking-wider text-xs">Raw</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {ipapiLogs.map((log, i) => (
                    <tr key={i} className="hover:bg-zinc-800/30 transition-colors">
                      <td className="px-6 py-4 text-zinc-500">{(currentPage - 1) * 10 + i + 1}</td>
                      <td className="px-6 py-4">
                        <div className="text-white font-mono text-sm">{log.ip}</div>
                        <div className="text-xs text-zinc-500">{new Date(log.timestamp).toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-white">{log.fullResponse.city}, {log.fullResponse.region_name}</div>
                        <div className="text-xs text-zinc-500 flex items-center gap-2">
                          <span>{log.fullResponse.location?.country_flag_emoji}</span>
                          {log.fullResponse.country_name}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-xs text-zinc-500">Zip: {log.fullResponse.zip}</div>
                        <div className="text-xs text-zinc-500">Cont: {log.fullResponse.continent_name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedRawLog(log)}
                          className="text-[var(--primaryColor)] hover:underline text-xs bg-[var(--primaryColor)]/10 px-2 py-1 rounded"
                        >
                          Full JSON
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View */}
            <div className="md:hidden space-y-4">
              {ipapiLogs.map((log, i) => (
                <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 shadow-lg">
                  <div className="flex justify-between items-start mb-3 border-b border-zinc-800 pb-2">
                    <span className="bg-[var(--primaryColor)] text-white text-[10px] px-2 py-0.5 rounded-full">
                      #{(currentPage - 1) * 10 + i + 1}
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-3 gap-x-2">
                    <div className="col-span-1">
                      <p className="text-[10px] text-zinc-500 uppercase font-bold">IP Address</p>
                      <p className="text-xs text-white font-mono">{log.ip}</p>
                    </div>
                    <div className="col-span-1">
                      <p className="text-[10px] text-zinc-500 uppercase font-bold">Location</p>
                      <p className="text-xs text-white flex items-center gap-1">
                        <span>{log.fullResponse.location?.country_flag_emoji}</span>
                        {log.fullResponse.city}, {log.fullResponse.country_name}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] text-zinc-500 uppercase font-bold">Extra</p>
                      <p className="text-xs text-white">Zip: {log.fullResponse.zip} | Cont: {log.fullResponse.continent_name}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedRawLog(log)}
                    className="w-full mt-4 bg-zinc-800/50 text-[var(--primaryColor)] text-[10px] py-1.5 rounded-lg border border-zinc-700 font-bold uppercase tracking-wider"
                  >
                    View Raw JSON Data
                  </button>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center mt-10 space-x-2 select-none">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-lg border text-sm transition-all ${currentPage === 1
                  ? "opacity-30 cursor-not-allowed border-zinc-800 text-zinc-600"
                  : "border-[var(--primaryColor)] text-[var(--primaryColor)] hover:bg-[var(--primaryColor)] hover:text-white"
                  }`}
              >
                &larr; Prev
              </button>

              <div className="flex gap-1 overflow-x-auto max-w-[150px] md:max-w-none no-scrollbar">
                {[...Array(totalPages)].map((_, i) => {
                  const pageNum = i + 1;
                  if (totalPages > 5 && Math.abs(pageNum - currentPage) > 1 && pageNum !== 1 && pageNum !== totalPages) {
                    if (pageNum === 2 || pageNum === totalPages - 1) return <span key={i} className="px-1 text-zinc-700">.</span>;
                    return null;
                  }
                  return (
                    <button
                      key={i}
                      onClick={() => goToPage(pageNum)}
                      className={`min-w-[32px] h-8 rounded-lg border text-xs transition-all ${pageNum === currentPage
                        ? "bg-[var(--primaryColor)] border-[var(--primaryColor)] text-white shadow-lg"
                        : "border-zinc-800 text-zinc-500 hover:border-zinc-600"
                        }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-lg border text-sm transition-all ${currentPage === totalPages
                  ? "opacity-30 cursor-not-allowed border-zinc-800 text-zinc-600"
                  : "border-[var(--primaryColor)] text-[var(--primaryColor)] hover:bg-[var(--primaryColor)] hover:text-white"
                  }`}
              >
                Next &rarr;
              </button>
            </div>

            <div className="text-zinc-500 text-sm mt-6 text-center">
              Displaying <span className="text-white font-bold">{ipapiLogs.length}</span> results of <span className="text-white font-bold">{totalLogs}</span> total records
            </div>
          </>
        )}

        {/* Raw JSON Modal */}
        {selectedRawLog && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[10000] p-4 backdrop-blur-sm">
            <div className="bg-zinc-900 border border-zinc-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
              <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-800/20">
                <h3 className="text-white font-bold uppercase tracking-widest text-sm">Full Raw Log Data</h3>
                <button
                  onClick={() => setSelectedRawLog(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800 text-white hover:bg-red-500 transition-colors"
                >
                  &times;
                </button>
              </div>
              <div className="p-6 overflow-y-auto flex-grow bg-zinc-950">
                <pre className="text-emerald-400 font-mono text-xs whitespace-pre-wrap">
                  {JSON.stringify(selectedRawLog, null, 2)}
                </pre>
              </div>
              <div className="p-4 border-t border-zinc-800 flex justify-end">
                <button
                  onClick={() => setSelectedRawLog(null)}
                  className="px-6 py-2 bg-[var(--primaryColor)] text-white rounded-lg font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
