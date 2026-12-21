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

export default function StudentGlobalSearch({ isOpen, onClose, personalization }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState([]);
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
  const cbseSubjectCode = String(activeSubject || (cbseClassNumber <= 10 ? "402" : "083"));
  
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
    }
    if (!isOpen) {
      setQuery("");
      setDebouncedQuery("");
      setResults([]);
      setSelectedIndex(-1);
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
    const matched = searchOfficeContent(term);
    const filters = { board: activeBoard, class: activeClass };

    const searchResults = isCBSEContext
      ? { chapters: chapters.filter((chapter) => [chapter.title, chapter.unitTitle, ...(chapter.learningObjectives || [])].join(" ").toLowerCase().includes(term)) }
      : searchStudyContent(term, filters);
    
    // Convert chapter results to search results
    searchResults.chapters.forEach((chapter) => {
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
  }, [debouncedQuery, chapters, activeBoard, activeClass, isCBSEContext, cbseClassNumber, cbseSubjectCode]);

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      const focusable = dialogRef.current?.querySelectorAll(
        'input:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable?.[0];
      const last = focusable?.[focusable.length - 1];
      if (!first) {
        e.preventDefault();
        dialogRef.current?.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    if (e.key === "ArrowDown" && results.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp" && results.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === "Enter") {
      const selected = selectedIndex >= 0 ? results[selectedIndex] : results.length === 1 ? results[0] : null;
      if (selected) {
        e.preventDefault();
        router.push(selected.href);
        onClose();
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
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
        aria-label="Target95 search"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="relative w-full max-w-2xl mx-4 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
          <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, chapters, questions..."
            className="flex-1 text-sm text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
            aria-label="Search topics, chapters, and questions"
            aria-controls="target95-search-results"
            aria-haspopup="listbox"
            aria-activedescendant={selectedIndex >= 0 ? `target95-search-result-${selectedIndex}` : undefined}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-full p-1 text-gray-400 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Clear search"
            >
              <XMarkIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center px-2 py-1 text-xs text-gray-400 bg-gray-50 rounded border border-gray-200">
            ESC
          </kbd>
        </div>

        {results.length > 0 && (
          <div id="target95-search-results" role="listbox" aria-label="Search results" className="max-h-[60vh] overflow-y-auto p-2">
            {results.map((item, index) => (
              <Link
                key={item.id}
                id={`target95-search-result-${index}`}
                role="option"
                aria-selected={index === selectedIndex}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  index === selectedIndex
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs shrink-0 ${
                    typeColors[item.type] || "bg-gray-50 text-gray-600"
                  }`}
                >
                  {typeIcons[item.type] || "📄"}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{item.title}</p>
                  <p className="text-xs text-gray-400 truncate">{item.description}</p>
                </div>
                <svg
                  className="w-4 h-4 text-gray-300 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        )}

        {query.trim() && results.length === 0 && (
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
            {results.length > 0 && (
              <span className="text-xs text-gray-400">{results.length} result{results.length > 1 ? "s" : ""}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
