"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlassIcon, XMarkIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

const typeIcons = {
  topic: "📚",
  chapter: "📖",
  question: "❓",
  subject: "📘",
  document: "📄",
  web: "🌐",
};
const typeColors = {
  topic: "text-blue-600 bg-blue-50",
  chapter: "text-emerald-600 bg-emerald-50",
  question: "text-amber-600 bg-amber-50",
  subject: "text-indigo-600 bg-indigo-50",
  document: "text-slate-600 bg-slate-50",
};
const MAX_RESULTS_PER_LANE = 8;

function academicFilters(personalization) {
  const board = personalization?.board;
  const rawClass = personalization?.class;
  const classId = typeof rawClass === "string" ? rawClass : rawClass?.id;
  const rawSubject = personalization?.subject;
  const subject = typeof rawSubject === "string" ? rawSubject : rawSubject?.id || rawSubject?.code;
  const filters = {};
  if (board) filters.board = String(board).toUpperCase();
  if (classId) filters.class = String(classId);
  if (subject) filters.subject = String(subject);
  return filters;
}

function safeExternalHref(value) {
  if (typeof value !== "string" || value.length > 2048) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function toInternalItem(item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return null;
  const href = typeof item.href === "string" && item.href.startsWith("/") && !item.href.startsWith("//") && !item.href.includes("\\\\") ? item.href : null;
  if (!href || !item.id || !item.title) return null;
  return {
    id: item.id,
    type: item.type,
    title: item.title,
    description: item.snippet || "",
    href,
    lane: "internal",
  };
}

function toExternalItem(item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return null;
  const href = safeExternalHref(item.url);
  if (!href || !item.title) return null;
  return {
    id: item.id || href,
    type: "web",
    title: item.title,
    description: item.snippet || item.domain || "",
    href,
    domain: new URL(href).hostname,
    lane: "web",
  };
}

export default function StudentGlobalSearch({ isOpen, onClose, personalization }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [internalResults, setInternalResults] = useState([]);
  const [webResults, setWebResults] = useState([]);
  const [webStatus, setWebStatus] = useState("idle");
  const [requestStatus, setRequestStatus] = useState("idle");
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [errorMessage, setErrorMessage] = useState("");
  const inputRef = useRef(null);
  const router = useRouter();

  const allResults = [...internalResults, ...webResults];
  const activeResult = selectedIndex >= 0 ? allResults[selectedIndex] : null;

  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      inputRef.current?.focus();
    }
    if (!isOpen) {
      setQuery("");
      setDebouncedQuery("");
      setInternalResults([]);
      setWebResults([]);
      setWebStatus("idle");
      setRequestStatus("idle");
      setSelectedIndex(-1);
      setErrorMessage("");
    }
    return () => {
      const previous = previousFocusRef.current;
      if (previous?.isConnected) previous.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setDebouncedQuery("");
      return undefined;
    }
    const timeoutId = window.setTimeout(() => setDebouncedQuery(query), 300);
    return () => window.clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    const term = debouncedQuery.trim();
    if (!term || !isOpen) {
      setInternalResults([]);
      setWebResults([]);
      setRequestStatus("idle");
      setWebStatus("idle");
      setErrorMessage("");
      return undefined;
    }

    const controller = new AbortController();
    let cancelled = false;
    setRequestStatus("loading");
    setErrorMessage("");

    const runSearch = async () => {
      try {
        const response = await fetch("/api/search", {
          method: "POST",
          credentials: "same-origin",
          cache: "no-store",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ query: term, filters: academicFilters(personalization) }),
          signal: controller.signal,
        });
        const payload = await response.json().catch(() => null);
        if (!response.ok || !payload?.ok) {
          const message = payload?.error || "Search is temporarily unavailable.";
          throw new Error(message);
        }
        if (cancelled) return;

        const firstParty = Array.isArray(payload.internalResults)
          ? payload.internalResults.map(toInternalItem).filter(Boolean).slice(0, MAX_RESULTS_PER_LANE)
          : [];
        const external = Array.isArray(payload.webResults)
          ? payload.webResults.map(toExternalItem).filter(Boolean).slice(0, MAX_RESULTS_PER_LANE)
          : [];
        const safeWebStatus = new Set(["ok", "empty", "provider_unconfigured", "provider_unavailable", "provider_timeout", "provider_invalid_response"]);
        const resolvedWebStatus = safeWebStatus.has(payload.webStatus)
          ? payload.webStatus
          : (external.length ? "ok" : "provider_unavailable");
        setInternalResults(firstParty);
        setWebResults(external);
        setWebStatus(resolvedWebStatus);
        setRequestStatus("success");
        setSelectedIndex(-1);
      } catch (error) {
        if (cancelled || error?.name === "AbortError") return;
        setInternalResults([]);
        setWebResults([]);
        setWebStatus("unavailable");
        setRequestStatus("error");
        setErrorMessage(error?.message || "Search is temporarily unavailable.");
      }
    };

    runSearch();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [debouncedQuery, isOpen, personalization?.board, typeof personalization?.class === "string" ? personalization.class : personalization?.class?.id, typeof personalization?.subject === "string" ? personalization.subject : personalization?.subject?.id || personalization?.subject?.code]);

  const openResult = (item) => {
    if (!item) return;
    if (item.lane === "web") {
      const safeHref = safeExternalHref(item.href);
      if (safeHref) window.open(safeHref, "_blank", "noopener,noreferrer");
    } else if (typeof item.href === "string" && item.href.startsWith("/") && !item.href.startsWith("//")) {
      router.push(item.href);
    }
    onClose();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Tab") {
      const focusable = dialogRef.current?.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) { event.preventDefault(); dialogRef.current?.focus(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      return;
    }
    if (event.key === "ArrowDown" && allResults.length) {
      event.preventDefault();
      setSelectedIndex((previous) => (previous < allResults.length - 1 ? previous + 1 : 0));
    } else if (event.key === "ArrowUp" && allResults.length) {
      event.preventDefault();
      setSelectedIndex((previous) => (previous > 0 ? previous - 1 : allResults.length - 1));
    } else if (event.key === "Enter" && activeResult) {
      event.preventDefault();
      openResult(activeResult);
    } else if (event.key === "Escape") {
      onClose();
    }
  };

  if (!isOpen) return null;

  const renderResult = (item, index) => (
    <button
      id={`target95-search-result-${index}`}
      role="option"
      aria-current={index === selectedIndex ? "true" : undefined}
      aria-selected={index === selectedIndex}
      key={item.id}
      type="button"
      onClick={() => openResult(item)}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
        index === selectedIndex ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
      }`}
    >
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs ${typeColors[item.type] || "bg-gray-50 text-gray-600"}`}>
        {item.lane === "web" ? "🌐" : typeIcons[item.type] || "📄"}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{item.title}</span>
        <span className="block truncate text-xs text-gray-400">{item.description}</span>
      </span>
      {item.lane === "web" ? (
        <ArrowTopRightOnSquareIcon className="h-4 w-4 shrink-0 text-gray-300" aria-hidden="true" />
      ) : (
        <span className="text-gray-300" aria-hidden="true">›</span>
      )}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] sm:pt-[15vh]">
      <button type="button" className="absolute inset-0 cursor-default bg-black/40 backdrop-blur-sm" onClick={onClose} aria-label="Close search" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Target95 search"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="relative mx-4 w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl animate-fade-in"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3">
          <MagnifyingGlassIcon className="h-5 w-5 shrink-0 text-gray-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics, chapters, questions and the web..."
            className="flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
            aria-label="Search Target95"
            aria-controls="target95-search-results"
            aria-haspopup="listbox"
            aria-activedescendant={activeResult ? `target95-search-result-${selectedIndex}` : undefined}
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="rounded-full p-1 text-gray-400 hover:bg-gray-100" aria-label="Clear search">
              <XMarkIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-2 py-1 text-xs text-gray-400 sm:inline-flex">ESC</kbd>
        </div>

        <div id="target95-search-results" role="listbox" aria-label="Search results" className="max-h-[60vh] overflow-y-auto p-2">
          {requestStatus === "loading" && (
            <p className="px-3 py-6 text-center text-sm text-gray-500">Searching Target95…</p>
          )}
          {requestStatus === "error" && (
            <p role="alert" className="px-3 py-6 text-center text-sm text-red-600">{errorMessage}</p>
          )}
          {requestStatus === "success" && internalResults.length > 0 && (
            <section aria-label="Target95 results" className="mb-2">
              <h3 className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Target95 results</h3>
              {internalResults.map((item, index) => renderResult(item, index))}
            </section>
          )}
          {requestStatus === "success" && webResults.length > 0 && (
            <section aria-label="Web results" className="border-t border-gray-100 pt-2">
              <h3 className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Web references</h3>
              {webResults.map((item, index) => renderResult(item, internalResults.length + index))}
            </section>
          )}
          {requestStatus === "success" && internalResults.length === 0 && webResults.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-3xl mb-2">🔍</p>
              <p className="text-sm font-medium text-gray-900">No results found</p>
              <p className="mt-1 text-xs text-gray-500">Try another topic, chapter or keyword</p>
              {webStatus === "provider_unconfigured" && (
                <p className="mt-2 text-xs text-gray-400">External web search is not configured yet.</p>
              )}
              {webStatus === "provider_unavailable" && (
                <p className="mt-2 text-xs text-amber-600">External web search is temporarily unavailable.</p>
              )}
            </div>
          )}
          {requestStatus === "success" && internalResults.length > 0 && webStatus === "provider_unconfigured" && (
            <p className="px-3 py-2 text-xs text-gray-400">External web search is not configured yet.</p>
          )}
          {requestStatus === "success" && internalResults.length > 0 && webStatus === "provider_unavailable" && (
            <p className="px-3 py-2 text-xs text-amber-600">Web references are temporarily unavailable. Target95 results are still available.</p>
          )}
          {requestStatus === "idle" && !query.trim() && (
            <div className="p-6 text-center">
              <p className="mb-2 text-2xl">🔎</p>
              <p className="text-sm text-gray-500">Start typing to search Target95 and external references</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["Variables", "Loops", "Arrays", "Inheritance"].map((term) => (
                  <button key={term} type="button" onClick={() => setQuery(term)} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600 hover:bg-gray-200">
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-4 py-2.5">
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span><kbd className="rounded border border-gray-200 bg-white px-1.5 py-0.5 font-mono">↑↓</kbd> Navigate</span>
            <span><kbd className="rounded border border-gray-200 bg-white px-1.5 py-0.5 font-mono">↵</kbd> Open</span>
          </div>
          {(internalResults.length + webResults.length) > 0 && (
            <span className="text-xs text-gray-400">{internalResults.length + webResults.length} results</span>
          )}
        </div>
      </div>
    </div>
  );
}
