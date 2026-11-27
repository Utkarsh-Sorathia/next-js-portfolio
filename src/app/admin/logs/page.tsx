"use client";

import { useState, useEffect, useCallback } from "react";
import { RefreshCw, LogOut, X, Braces } from "lucide-react";
import GlassCard from "@/Components/v2/fx/GlassCard";
import SessionHeartbeat from "@/Components/admin/SessionHeartbeat";
import { useRouter } from "next/navigation";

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

  const field =
    "rounded-full border border-glass-line bg-glass px-4 py-2.5 text-sm text-ink focus:border-highlight focus:outline-none";
  const label = "mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-muted";
  const rowNumber = (i: number) => (currentPage - 1) * 10 + i + 1;

  return (
    <section className="mx-auto max-w-[84rem] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-10">
      <SessionHeartbeat />

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-highlight">Admin</span>
            <span className="h-px w-10 bg-line" />
            {totalLogs.toLocaleString()} records
          </p>
          <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
            Visitor <em className="font-serif font-normal normal-case italic text-highlight">logs.</em>
          </h1>
        </div>
        <button
          onClick={logout}
          className="glass glass-lite inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-ink transition-colors hover:text-red-700"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>

      {/* Settings */}
      <GlassCard className="mt-10 p-6" contentClassName="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Site setting</p>
          <p className="mt-1.5 font-display text-lg font-bold text-ink">Open to work badge</p>
          <p className="mt-1 text-sm text-muted">Show or hide the &ldquo;Open to work&rdquo; pill in the hero.</p>
        </div>
        <button
          role="switch"
          aria-checked={isOpenToWork}
          aria-label="Open to work badge"
          onClick={toggleOpenToWork}
          disabled={isUpdatingSettings}
          className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${
            isOpenToWork ? "bg-highlight" : "bg-ink/20"
          }`}
        >
          <span
            className={`inline-block h-6 w-6 rounded-full bg-white shadow transition-transform ${
              isOpenToWork ? "translate-x-7" : "translate-x-1"
            }`}
          />
        </button>
      </GlassCard>

      {/* Filters */}
      <form onSubmit={handleFilter} className="mt-4 flex flex-wrap items-end gap-3">
        <label>
          <span className={label}>Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as "asc" | "desc")} className={field}>
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </label>
        <label>
          <span className={label}>From</span>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className={field} />
        </label>
        <label>
          <span className={label}>To</span>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className={field} />
        </label>
        <div className="flex gap-2">
          <button type="submit" className="rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-on-accent">
            Apply
          </button>
          <button
            type="button"
            onClick={() => fetchLogs(currentPage)}
            disabled={loading}
            title="Refresh logs"
            className="glass glass-lite inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-ink disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </form>

      {loading && ipapiLogs.length === 0 ? (
        <div className="flex justify-center py-20">
          <RefreshCw className="h-8 w-8 animate-spin text-muted" aria-label="Loading" />
        </div>
      ) : error ? (
        <p role="alert" className="py-20 text-center font-medium text-red-800">{error}</p>
      ) : (
        <>
          {/* Desktop table */}
          <div className="glass glass-lite thin-scroll mt-6 hidden overflow-x-auto rounded-3xl md:block">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <th className="px-6 py-4 font-normal">#</th>
                  <th className="px-6 py-4 font-normal">IP &amp; time</th>
                  <th className="px-6 py-4 font-normal">Location</th>
                  <th className="px-6 py-4 font-normal">Extra</th>
                  <th className="px-6 py-4 font-normal"><span className="sr-only">Raw data</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ipapiLogs.map((log, i) => (
                  <tr key={i} className="transition-colors hover:bg-white/40">
                    <td className="px-6 py-4 font-mono text-xs text-muted">{rowNumber(i)}</td>
                    <td className="px-6 py-4">
                      <div className="font-mono text-ink">{log.ip}</div>
                      <div className="text-xs text-muted">{new Date(log.timestamp).toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-ink">{log.fullResponse.city}, {log.fullResponse.region_name}</div>
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <span>{log.fullResponse.location?.country_flag_emoji}</span>
                        {log.fullResponse.country_name}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-muted">
                      <div>Zip: {log.fullResponse.zip}</div>
                      <div>{log.fullResponse.continent_name}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedRawLog(log)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-glass-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-highlight hover:text-highlight"
                      >
                        <Braces className="h-3.5 w-3.5" />
                        JSON
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <ul className="mt-6 space-y-3 md:hidden">
            {ipapiLogs.map((log, i) => (
              <li key={i} className="glass glass-lite rounded-3xl p-5">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] text-canvas">#{rowNumber(i)}</span>
                  <span className="text-[11px] text-muted">{new Date(log.timestamp).toLocaleString()}</span>
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3 text-xs">
                  <div>
                    <dt className={label}>IP</dt>
                    <dd className="font-mono text-ink">{log.ip}</dd>
                  </div>
                  <div>
                    <dt className={label}>Location</dt>
                    <dd className="text-ink">
                      {log.fullResponse.location?.country_flag_emoji} {log.fullResponse.city}, {log.fullResponse.country_name}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className={label}>Extra</dt>
                    <dd className="text-ink">Zip: {log.fullResponse.zip} · {log.fullResponse.continent_name}</dd>
                  </div>
                </dl>
                <button
                  onClick={() => setSelectedRawLog(log)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-glass-line py-2 text-xs font-semibold text-ink"
                >
                  <Braces className="h-3.5 w-3.5" />
                  View raw JSON
                </button>
              </li>
            ))}
          </ul>

          {/* Pagination */}
          <nav aria-label="Pagination" className="mt-10 flex select-none items-center justify-center gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="glass glass-lite rounded-full px-4 py-2 text-sm font-semibold text-ink transition-colors hover:text-highlight disabled:pointer-events-none disabled:opacity-40"
            >
              &larr; Prev
            </button>

            <div className="no-scrollbar flex max-w-[150px] gap-1 overflow-x-auto md:max-w-none">
              {[...Array(totalPages)].map((_, i) => {
                const pageNum = i + 1;
                if (totalPages > 5 && Math.abs(pageNum - currentPage) > 1 && pageNum !== 1 && pageNum !== totalPages) {
                  if (pageNum === 2 || pageNum === totalPages - 1) return <span key={i} className="px-1 text-muted">…</span>;
                  return null;
                }
                return (
                  <button
                    key={i}
                    onClick={() => goToPage(pageNum)}
                    aria-current={pageNum === currentPage ? "page" : undefined}
                    className={`h-9 min-w-9 rounded-full px-2 font-mono text-xs transition-colors ${
                      pageNum === currentPage ? "bg-ink text-canvas" : "text-muted hover:text-ink"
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
              className="glass glass-lite rounded-full px-4 py-2 text-sm font-semibold text-ink transition-colors hover:text-highlight disabled:pointer-events-none disabled:opacity-40"
            >
              Next &rarr;
            </button>
          </nav>

          <p className="mt-5 text-center text-sm text-muted">
            Showing <span className="font-semibold text-ink">{ipapiLogs.length}</span> of{" "}
            <span className="font-semibold text-ink">{totalLogs.toLocaleString()}</span> records
          </p>
        </>
      )}

      {/* Raw JSON modal */}
      {selectedRawLog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="raw-log-title"
          onClick={() => setSelectedRawLog(null)}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-ink/35 p-4 backdrop-blur-[3px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-canvas/95"
          >
            <div className="flex items-center justify-between bg-ink px-5 py-4 text-canvas">
              <h2 id="raw-log-title" className="font-display text-sm font-bold uppercase tracking-wide">Raw log data</h2>
              <button
                onClick={() => setSelectedRawLog(null)}
                aria-label="Close"
                className="rounded-full p-1.5 transition-colors hover:bg-canvas/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <pre className="thin-scroll flex-1 overflow-auto bg-[#14201A] p-5 font-mono text-xs leading-relaxed text-[#E9E5DA]">
              {JSON.stringify(selectedRawLog, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}
