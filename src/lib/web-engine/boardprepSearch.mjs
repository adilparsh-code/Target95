const SUBJECT_SLUGS = Object.freeze({
  java: ["computer-applications", "computer-science"],
  "computer-applications": ["computer-applications"],
  "computer-science": ["computer-science"],
  ai: ["artificial-intelligence", "ai"],
  "402": ["information-technology"],
  "802": ["information-technology"],
  "083": ["computer-science"],
  "065": ["informatics-practices"],
  "843": ["artificial-intelligence"],
});

function classSlugFromFilter(value) {
  const match = String(value || "").toLowerCase().match(/^(?:cbse|icse|isc)-class-(9|10|11|12)$/);
  return match ? `class-${match[1]}` : "";
}

function matchesBoard(boardSlug, selectedBoard) {
  if (!selectedBoard) return true;
  if (selectedBoard === "cisce") return boardSlug === "icse" || boardSlug === "isc";
  return boardSlug === selectedBoard;
}

function matchesSubject(subjectSlug, selectedSubject) {
  if (!selectedSubject) return true;
  const allowed = SUBJECT_SLUGS[selectedSubject] || [selectedSubject];
  return allowed.includes(subjectSlug);
}

function searchableChapterText(chapter, metadata) {
  return [
    metadata.title,
    metadata.description,
    chapter.intro,
    chapter.summary,
    ...(Array.isArray(chapter.concepts) ? chapter.concepts : []),
    ...(Array.isArray(chapter.learningObjectives) ? chapter.learningObjectives : []),
  ].filter((value) => typeof value === "string").join(" ").toLowerCase();
}

function score(title, query) {
  const value = String(title || "").toLowerCase();
  if (value === query) return 1;
  if (value.startsWith(query)) return 0.9;
  if (value.includes(query)) return 0.8;
  return 0.6;
}

/**
 * Lazy, published-only BoardPrep index. The index stores display-safe text only:
 * question prompts are searchable, but answers, explanations and marking keys
 * are deliberately never copied into the search index or result DTOs.
 */
export function createBoardPrepSearchAdapter(sources) {
  const { getBoards, getSubjects, getPublishedChapters, getChapter } = sources;
  let index = null;

  function getIndex() {
    if (index) return index;
    const chapters = [];
    for (const board of getBoards()) {
      for (const classInfo of board.classes || []) {
        for (const subject of getSubjects(board.slug, classInfo.slug) || []) {
          for (const metadata of getPublishedChapters(board.slug, classInfo.slug, subject.slug) || []) {
            const chapter = getChapter(board.slug, classInfo.slug, subject.slug, metadata.slug);
            if (!chapter) continue;
            chapters.push({
              board: board.slug,
              classSlug: classInfo.slug,
              classLabel: classInfo.label || classInfo.slug,
              subject: subject.slug,
              subjectTitle: subject.title || subject.slug,
              chapter: metadata,
              searchableText: searchableChapterText(chapter, metadata),
              questions: (chapter.questions || []).map((question) => ({
                id: question.id,
                prompt: typeof question.question === "string" ? question.question : typeof question.prompt === "string" ? question.prompt : "",
                title: typeof question.title === "string" ? question.title : "",
                difficulty: question.difficulty || "",
                type: question.type || question.questionType || "",
              })).filter((question) => question.id && (question.prompt || question.title)),
            });
          }
        }
      }
    }
    index = chapters;
    return index;
  }

  return function searchBoardPrepContent(rawQuery, filters = {}) {
    const query = String(rawQuery || "").trim().toLowerCase();
    if (!query) return [];
    const classSlug = classSlugFromFilter(filters.class);
    const selectedBoard = String(filters.board || "").toLowerCase();
    const selectedSubject = String(filters.subject || "").toLowerCase();
    const results = [];

    for (const item of getIndex()) {
      if (!matchesBoard(item.board, selectedBoard)) continue;
      if (classSlug && item.classSlug !== classSlug) continue;
      if (!matchesSubject(item.subject, selectedSubject)) continue;

      const href = `/learn/${encodeURIComponent(item.board)}/${encodeURIComponent(item.classSlug)}/${encodeURIComponent(item.subject)}`;
      const chapterTitle = String(item.chapter.title || item.chapter.slug || "Chapter");
      if (item.searchableText.includes(query)) {
        results.push({
          id: `boardprep-chapter-${item.board}-${item.classSlug}-${item.subject}-${item.chapter.slug}`,
          type: "chapter",
          title: chapterTitle,
          snippet: item.chapter.description || ` ${item.subjectTitle} · ${item.classLabel}`,
          href,
          board: item.board.toUpperCase(),
          class: item.classLabel,
          chapterId: item.chapter.slug,
          score: score(chapterTitle, query),
        });
      }

      for (const question of item.questions) {
        const prompt = question.prompt || question.title;
        if (!prompt.toLowerCase().includes(query)) continue;
        results.push({
          id: `boardprep-question-${item.board}-${item.classSlug}-${item.subject}-${question.id}`,
          type: "question",
          title: prompt,
          snippet: [chapterTitle, item.subjectTitle, question.difficulty, question.type].filter(Boolean).join(" · "),
          href,
          board: item.board.toUpperCase(),
          class: item.classLabel,
          chapterId: item.chapter.slug,
          score: score(prompt, query),
        });
      }
    }
    return results.sort((a, b) => b.score - a.score).slice(0, 40);
  };
}
