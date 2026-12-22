"use client";

import { useState, useMemo } from "react";
import SearchBox from "../SearchBox";
import StatusBadge from "../StatusBadge";

function SortHeader({ label, sortKey: sk, activeSortKey, sortDir, onSort }) {
  return (
    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none hover:text-gray-700" onClick={() => onSort(sk)}>
      <span className="inline-flex items-center gap-1">
        {label}
        {activeSortKey === sk && <span className="text-blue-500">{sortDir === "asc" ? "↑" : "↓"}</span>}
      </span>
    </th>
  );
}

function formatDate(ms) {
  if (!ms) return "—";
  return new Date(ms).toLocaleDateString();
}

export default function StudentTable({ students = [], onViewProfile, onToggleStatus, pageSize = 10 }) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    if (!search.trim()) return students;
    const q = search.toLowerCase();
    return students.filter((s) =>
      [s.fullName, s.email, s.id, s.class, s.school, s.city].some((v) => v?.toLowerCase().includes(q))
    );
  }, [students, search]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const aVal = a[sortKey] ?? "";
      const bVal = b[sortKey] ?? "";
      const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const paged = sorted.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(0);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "text-emerald-600";
    if (score >= 60) return "text-blue-600";
    if (score >= 40) return "text-amber-600";
    return "text-rose-600";
  };

  const isInactive = (student) => student.disabled === true || student.status === "inactive";

  return (
    <div className="space-y-4">
      <div className="max-w-sm">
        <SearchBox placeholder="Search by name, email, class, school..." value={search} onChange={(v) => { setSearch(v); setPage(0); }} onClear={() => { setSearch(""); setPage(0); }} />
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <SortHeader label="Name" sortKey="fullName" activeSortKey={sortKey} sortDir={sortDir} onSort={handleSort} />
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
              <SortHeader label="Class" sortKey="class" activeSortKey={sortKey} sortDir={sortDir} onSort={handleSort} />
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Board</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">School</th>
              <SortHeader label="Solved" sortKey="questionsSolved" activeSortKey={sortKey} sortDir={sortDir} onSort={handleSort} />
              <SortHeader label="Avg. Score" sortKey="averageScore" activeSortKey={sortKey} sortDir={sortDir} onSort={handleSort} />
              <SortHeader label="Last Active" sortKey="lastActiveAt" activeSortKey={sortKey} sortDir={sortDir} onSort={handleSort} />
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Online</th>
              <SortHeader label="Status" sortKey="status" activeSortKey={sortKey} sortDir={sortDir} onSort={handleSort} />
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paged.length === 0 ? (
              <tr><td colSpan={11} className="px-4 py-12 text-center text-gray-400">No students found.</td></tr>
            ) : (
              paged.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <button onClick={() => onViewProfile?.(student)} className="font-medium text-gray-900 hover:text-blue-600 transition-colors text-left">
                      {student.fullName || "Unnamed student"}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{student.email}</td>
                  <td className="px-4 py-3 text-gray-600">{student.class || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{student.grade || "—"}</td>
                  <td className="px-4 py-3 text-gray-500 max-w-[150px] truncate">{student.school || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{student.questionsSolved ?? 0}</td>
                  <td className="px-4 py-3">
                    <span className={`font-medium ${getScoreColor(student.averageScore ?? 0)}`}>{student.averageScore ?? 0}%</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(student.lastActiveAt)}</td>
                  <td className="px-4 py-3">{student.isOnlineStudent ? <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600"><span className="h-2 w-2 rounded-full bg-emerald-500" />Online</span> : <span className="text-xs text-gray-400">Offline</span>}</td>
                  <td className="px-4 py-3"><StatusBadge status={isInactive(student) ? "inactive" : student.status || "active"} size="sm" /></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => onViewProfile?.(student)} className="min-h-[44px] min-w-[44px] p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors" aria-label={`View ${student.fullName || "student"} profile`}>
                        👁
                      </button>
                      {onToggleStatus && (
                        <button
                          onClick={() => onToggleStatus(student)}
                          className="min-h-[44px] min-w-[44px] p-2 rounded-xl transition-colors text-gray-600 hover:bg-gray-100"
                          aria-label={isInactive(student) ? `Reactivate ${student.fullName || "student"}` : `Deactivate ${student.fullName || "student"}`}
                          title={isInactive(student) ? "Reactivate account" : "Deactivate account"}
                        >
                          {isInactive(student) ? "✅" : "🚫"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Showing {safePage * pageSize + 1}–{Math.min((safePage + 1) * pageSize, sorted.length)} of {sorted.length}</span>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={safePage === 0} className="px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">Previous</button>
            <span className="px-2 font-medium text-gray-700">{safePage + 1} / {totalPages}</span>
            <button onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))} disabled={safePage >= totalPages - 1} className="px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
