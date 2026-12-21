"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getStudyChapters, resolveStudyChapter, searchStudyContent } from "../../lib/studyCenter";
import { questions as practiceQuestions } from "../data/questions";
import { getCBSEChapters } from "../data/cbse/chapters";
import { getCBSEPracticeQuestions } from "../data/cbse/question-bank-2026-27";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";

import { searchOfficeContent } from "@/data/office";

const typeIcons = {
  topic: "📚",
  chapter: "📖",
  question: "❓",
  subject: "📘",
};

const typeColors = {
  topic: "text-blue-600 bg-blue-50",
  chapter: "text-emerald-600 bg-emerald-50",
  question: "text-amber-600 bg-amber-50",
  subject: "text-indigo-600 bg-indigo-50",
};


const MAX_RESULTS_PER_LANE = 8;

function academicFilters(personalization) {
  const rawBoard = typeof personalization?.board === "string"
    ? personalization.board
    : personalization?.board?.id || personalization?.board?.value;
  const board = String(rawBoard || "").trim().toUpperCase();
  const rawClass = typeof personalization?.class === "string"
    ? personalization.class
    : personalization?.class?.id || personalization?.class?.value;
  const classValue = String(rawClass || "").trim().toLowerCase();
  const rawSubject = typeof personalization?.subject === "string"
    ? personalization.subject
    : personalization?.subject?.code || personalization?.subject?.id || personalization?.subject?.value;
  const subjectValue = String(rawSubject || "").trim().toLowerCase();

  const supportedBoards = new Set(["CBSE", "CISCE", "ICSE", "ISC"]);
  if (board && !supportedBoards.has(board)) return null;

  let classId = /^((cbse|icse|isc)-class-(9|10|11|12))$/.test(classValue) ? classValue : "";
  if (!classId && classValue) {
    const numberMatch = classValue.match(/(9|10|11|12)/);
    const roman = classValue.match(/\b(ix|xii|xi|x)\b/);
    const classNumber = Number(numberMatch?.[1] || ({ ix: 9, x: 10, xi: 11, xii: 12 }[roman?.[1]] || 0));
    if (classNumber) {
      if (board === "CBSE") classId = `cbse-class-${classNumber}`;
      else if (board === "ISC" || (board === "CISCE" && classNumber >= 11)) classId = `isc-class-${classNumber}`;
      else if (board === "ICSE" || board === "CISCE") classId = `icse-class-${classNumber}`;
    }
  }

  const derivedBoard = classId.startsWith("cbse-") ? "CBSE" : classId.startsWith("icse-") ? "ICSE" : classId.startsWith("isc-") ? "ISC" : board;
  if (derivedBoard === "CBSE" && !classId.startsWith("cbse-")) return null;
  if (derivedBoard === "ICSE" && classId && !classId.startsWith("icse-")) return null;
  if (derivedBoard === "ISC" && classId && !classId.startsWith("isc-")) return null;

  let subject = "";
  if (subjectValue) {
    if (/^\d{3}$/.test(subjectValue)) subject = subjectValue;
    else if (subjectValue.includes("computer application")) subject = "computer-applications";
    else if (subjectValue.includes("computer science")) subject = "computer-science";
    else if (subjectValue.includes("artificial intelligence") || subjectValue === "ai") subject = "ai";
    else if (subjectValue.includes("java")) subject = "java";
    else if (subjectValue.match(/(?:^|[^0-9])(402|083|065|802|843)(?:[^0-9]|$)/)) subject = subjectValue.match(/(?:^|[^0-9])(402|083|065|802|843)(?:[^0-9]|$)/)[1];
    else return null;
  }

  if (subject && !derivedBoard) return null;
  if (subject && derivedBoard === "CBSE" && !["402", "083", "065", "802", "843"].includes(subject)) return null;
  if (subject && derivedBoard !== "CBSE") {
    const valid = derivedBoard === "ICSE"
      ? ["java", "computer-applications"].includes(subject)
      : derivedBoard === "ISC"
        ? ["java", "computer-science"].includes(subject)
        : ["java", "computer-applications", "computer-science"].includes(subject);
    if (!valid) return null;
  }

  const filters = {};
  if (derivedBoard) filters.board = derivedBoard;
  if (classId) filters.class = classId;
  if (subject) filters.subject = subject;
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
  const href = typeof item.href === "string" && item.href.startsWith("/") && !item.href.startsWith("//") && !item.href.includes("\\") ? item.href : null;
  if (!href || !item.id || !item.title) return null;
  return { id: item.id, type: item.type, title: item.title, description: item.snippet || "", href, lane: "internal" };
}

function toExternalItem(item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return null;
  const href = safeExternalHref(item.url);
  if (!href || !item.title) return null;
  return { id: item.id || href, type: "web", title: item.title, description: item.snippet || item.domain || "", href, domain: new URL(href).hostname, lane: "web" };
}

function normalizeSubjectLabel(value) {
  return String(value?.id || value?.code || value?.value || value || "").toLowerCase().replace(/[_-]+/g, " ").trim();
}

export default function StudentGlobalSearch({ isOpen, onClose, personalization }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState([]);
  const [serverResults, setServerResults] = useState([]);
  const [webResults, setWebResults] = useState([]);
  const [apiStatus, setApiStatus] = useState("idle");
  const [webStatus, setWebStatus] = useState("idle");
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);
  const router = useRouter();
  
  const activeBoard = personalization?.board;
  const activeClass = personalization?.class;
  const activeSubject = personalization?.subject;
  const isCBSEContext = String(activeBoard || "").toLowerCase() === "cbse";
  const cbseClassNumber = Number(String(activeClass?.id || activeClass || "").match(/(9|10|11|12)$/)?.[1] || 0);
  const cbseSubjectCode = String(activeSubject || "").match(/(?:^|[^0-9])(402|083|065|802|843)(?:[^0-9]|$)/)?.[1] || (cbseClassNumber <= 10 ? "402" : "083");
  
  const searchFilters = useMemo(() => academicFilters(personalization), [activeBoard, activeClass, activeSubject]);

  const chapters = useMemo(() => {
    if (isCBSEContext && cbseClassNumber && cbseSubjectCode) {
      return getCBSEChapters(cbseClassNumber, cbseSubjectCode);
    }
    return getStudyChapters({ board: activeBoard, class: activeClass });
  }, [activeBoard, activeClass, isCBSEContext, cbseClassNumber, cbseSubjectCode]);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      inputRef.current?.focus();
      return () => {
        const previous = previousFocusRef.current;
        if (previous?.isConnected) previous.focus();
      };
    }
    setQuery("");
    setDebouncedQuery("");
    setResults([]);
    setServerResults([]);
    setWebResults([]);
    setApiStatus("idle");
    setWebStatus("idle");
    setSelectedIndex(-1);
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setDebouncedQuery("");
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }

    const term = debouncedQuery.toLowerCase();
    const hasAcademicFilters = Boolean(activeBoard || activeClass || activeSubject);
    const matched = hasAcademicFilters ? [] : searchOfficeContent(term);
    const filters = { board: activeBoard, class: activeClass };
    const selectedSubject = normalizeSubjectLabel(activeSubject);
    const matchesSubject = (candidate) => {
      if (!selectedSubject) return true;
      const actual = normalizeSubjectLabel(candidate?.subject || candidate?.subjectCode);
      if (!actual) return false;
      if (selectedSubject === "java") return actual.includes("java");
      return actual.includes(selectedSubject);
    };

    const searchResults = isCBSEContext
      ? { chapters: chapters.filter((chapter) => [chapter.title, chapter.unitTitle, ...(chapter.learningObjectives || [])].join(" ").toLowerCase().includes(term)) }
      : searchStudyContent(term, filters);
    
    // Convert chapter results to search results
    searchResults.chapters.filter(matchesSubject).forEach((chapter) => {
      matched.push({
        id: `chapter-${chapter.slug}`,
        title: chapter.title,
        description: chapter.studyData?.intro || "",
        href: isCBSEContext
          ? `/cbse/class/${cbseClassNumber}/subject/${cbseSubjectCode}/unit/${chapter.unitId}`
          : `/study/${chapter.slug}`,
        type: "chapter",
        chapter: chapter.slug,
      });

      // Add matching concepts
      if (chapter.studyData?.concepts) {
        chapter.studyData.concepts.forEach((concept, idx) => {
          if (concept.toLowerCase().includes(term)) {
            matched.push({
              id: `concept-${chapter.slug}-${idx}`,
              title: concept,
              description: `Concept in ${chapter.title}`,
              href: isCBSEContext
                ? `/cbse/class/${cbseClassNumber}/subject/${cbseSubjectCode}/unit/${chapter.unitId}`
                : `/study/${chapter.slug}`,
              type: "topic",
              chapter: chapter.slug,
            });
          }
        });
      }
    });

    // Search practice questions with board/class filtering
    const searchableQuestions = isCBSEContext
      ? getCBSEPracticeQuestions(cbseClassNumber, cbseSubjectCode)
      : practiceQuestions;
    searchableQuestions.forEach((q, idx) => {
      const searchText = [
        q.title,
        q.question,
        q.chapter,
        q.subject,
        ...(q.tags || []),
      ]
        .join(" ")
        .toLowerCase();

      if (searchText.includes(term)) {
        // Filter by board if personalization is active
        if (activeBoard && !isCBSEContext) {
          const questionBoard = q.board || (q.subject === 'python' ? 'cbse' : 'cisce');
          if (questionBoard !== activeBoard) {
            return;
          }
        }

        const questionChapterSlug = q.chapter
          ? String(q.chapter).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
          : "";
        const resolvedQuestionChapter = questionChapterSlug ? resolveStudyChapter(questionChapterSlug) : null;
        if (activeSubject && !matchesSubject({ subject: q.subject || resolvedQuestionChapter?.subject })) return;

        matched.push({
          id: `question-${q.slug || idx}`,
          title: q.title,
          description: `${q.chapter} · ${q.difficulty} · ${q.type}`,
          href: isCBSEContext
            ? `/practice/setup?board=CBSE&class=${cbseClassNumber}&subjectCode=${encodeURIComponent(cbseSubjectCode)}`
            : resolvedQuestionChapter ? `/Java/${resolvedQuestionChapter.slug}` : "/question-bank",
          type: "question",
          chapter: q.chapter,
          difficulty: q.difficulty,
        });
      }
    });

    setResults(matched.slice(0, 12));
    setSelectedIndex(-1);
  }, [debouncedQuery, chapters, activeBoard, activeClass, activeSubject, isCBSEContext, cbseClassNumber, cbseSubjectCode]);


  useEffect(() => {
    const term = debouncedQuery.trim();
    if (!term || !isOpen || searchFilters === null) {
      setServerResults([]);
      setWebResults([]);
      setApiStatus(term && isOpen ? "fallback" : "idle");
      setWebStatus("idle");
      return undefined;
    }

    const controller = new AbortController();
    let cancelled = false;
    setApiStatus("loading");

    const runSearch = async () => {
      try {
        const response = await fetch("/api/search", {
          method: "POST",
          credentials: "same-origin",
          cache: "no-store",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ query: term, filters: searchFilters }),
          signal: controller.signal,
        });
        const payload = await response.json().catch(() => null);
        if (!response.ok || !payload?.ok) throw new Error(payload?.error || "Search is temporarily unavailable.");
        if (cancelled) return;

        const firstParty = Array.isArray(payload.internalResults)
          ? payload.internalResults.map(toInternalItem).filter(Boolean).slice(0, MAX_RESULTS_PER_LANE)
          : [];
        const external = Array.isArray(payload.webResults)
          ? payload.webResults.map(toExternalItem).filter(Boolean).slice(0, MAX_RESULTS_PER_LANE)
          : [];
        setServerResults(firstParty);
        setWebResults(external);
        setWebStatus(["ok", "empty", "provider_unconfigured", "provider_unavailable", "provider_timeout", "provider_invalid_response"].includes(payload.webStatus)
          ? payload.webStatus
          : (external.length ? "ok" : "provider_unavailable"));
        setApiStatus("success");
        setSelectedIndex(-1);
      } catch (error) {
        if (cancelled || error?.name === "AbortError") return;
        setServerResults([]);
        setWebResults([]);
        setWebStatus("unavailable");
        setApiStatus("fallback");
      }
    };

    runSearch();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [debouncedQuery, isOpen, searchFilters]);

  const localResults = results.map((item) => ({ ...item, lane: "internal" }));
  const internalResults = serverResults.length
    ? [...serverResults, ...localResults.filter((item) => !serverResults.some((serverItem) => serverItem.id === item.id))].slice(0, MAX_RESULTS_PER_LANE)
    : localResults.slice(0, MAX_RESULTS_PER_LANE);
  const allResults = [...internalResults, ...webResults];
  const activeResult = selectedIndex >= 0 ? allResults[selectedIndex] : null;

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
    if (!allResults.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((previous) => (previous < allResults.length - 1 ? previous + 1 : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((previous) => (previous > 0 ? previous - 1 : results.length - 1));
    } else if (event.key === "Enter" && selectedIndex >= 0 && activeResult) {
      event.preventDefault();
      router.push(results[selectedIndex].href);
      onClose();
    }
  };

  const handleDialogKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = dialogRef.current?.querySelectorAll(
      'input:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable?.length) {
      event.preventDefault();
      dialogRef.current?.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] sm:pt-[15vh]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="target95-global-search-title"
        tabIndex={-1}
        onKeyDown={handleDialogKeyDown}
        className="relative w-full max-w-2xl mx-4 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-in outline-none"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="target95-global-search-title" className="sr-only">Search Target95</h2>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
          <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search topics, chapters, questions..."
            className="flex-1 text-sm text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
            aria-label="Search topics, chapters, and questions"
            aria-controls="target95-search-results"
            aria-expanded={allResults.length > 0}
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-full p-1 text-gray-400 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-label="Clear search"
            >
              <XMarkIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center px-2 py-1 text-xs text-gray-400 bg-gray-50 rounded border border-gray-200">
            ESC
          </kbd>
        </div>

        {apiStatus === "loading" && <p role="status" className="px-4 py-2 text-xs text-gray-500">Searching Target95…</p>}
        {apiStatus === "fallback" && <p role="status" className="px-4 py-2 text-xs text-amber-700">Search service is unavailable; showing local results.</p>}
        {webStatus === "provider_unconfigured" && <p className="px-4 py-2 text-xs text-gray-400">External web search is not configured. Target95 results remain available.</p>}
        {allResults.length > 0 && (
          <div id="target95-search-results" aria-label="Search results" aria-live="polite" className="max-h-[60vh] overflow-y-auto p-2">
            {allResults.map((item, index) => {
              const className = `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${
                index === selectedIndex ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
              }`;
              const content = (
                <>
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs shrink-0 ${typeColors[item.type] || "bg-gray-50 text-gray-600"}`}>
                    {item.lane === "web" ? "🌐" : typeIcons[item.type] || "📄"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.title}</p>
                    <p className="text-xs text-gray-400 truncate">{item.description}</p>
                  </div>
                  {item.lane === "web" && <span className="text-[10px] text-gray-400">{item.domain}</span>}
                  <svg className="w-4 h-4 text-gray-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </>
              );
              return item.lane === "web" ? (
                <a id={`target95-search-result-${index}`} key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClose} className={className}>
                  {content}
                </a>
              ) : (
                <Link id={`target95-search-result-${index}`} key={item.id} href={item.href} onClick={onClose} className={className}>
                  {content}
                </Link>
              );
            })}
          </div>
        )}

        {query.trim() && allResults.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-3xl mb-2">🔍</p>
            <p className="text-sm font-medium text-gray-900">No results found</p>
            <p className="text-xs text-gray-500 mt-1">Try searching for a topic, chapter, or keyword</p>
          </div>
        )}

        {!query.trim() && (
          <div className="p-6 text-center">
            <p className="text-2xl mb-2">🔎</p>
            <p className="text-sm text-gray-500">Start typing to search across topics, chapters, and questions</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">Variables</span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">Loops</span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">Arrays</span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">Inheritance</span>
            </div>
          </div>
        )}

        <div className="px-4 py-2.5 border-t border-gray-100 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span>
                <kbd className="px-1.5 py-0.5 bg-white rounded border border-gray-200 font-mono">↑↓</kbd> Navigate
              </span>
              <span>
                <kbd className="px-1.5 py-0.5 bg-white rounded border border-gray-200 font-mono">↵</kbd> Open
              </span>
            </div>
            {allResults.length > 0 && (
              <span className="text-xs text-gray-400">{allResults.length} result{allResults.length > 1 ? "s" : ""}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
