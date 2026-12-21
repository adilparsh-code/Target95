import assert from "node:assert/strict";
import test from "node:test";
import { createBoardPrepSearchAdapter } from "../src/lib/web-engine/boardprepSearch.mjs";

function createSources() {
  const reads = { chapter: 0 };
  return {
    reads,
    getBoards: () => [
      { slug: "icse", classes: [{ slug: "class-10", label: "X" }] },
      { slug: "isc", classes: [{ slug: "class-11", label: "XI" }] },
      { slug: "cbse", classes: [{ slug: "class-12", label: "XII" }] },
    ],
    getSubjects: (board) => board === "icse"
      ? [{ slug: "computer-applications", title: "Computer Applications" }, { slug: "artificial-intelligence", title: "Artificial Intelligence" }]
      : board === "isc"
        ? [{ slug: "computer-science", title: "Computer Science" }]
        : [{ slug: "artificial-intelligence", title: "Artificial Intelligence" }],
    getPublishedChapters: (board, classSlug, subject) => [{ slug: `${subject}-basics`, title: subject === "artificial-intelligence" ? "AI Basics" : "Programming Basics" }],
    getChapter: (board, classSlug, subject) => {
      reads.chapter += 1;
      return {
        intro: "Learn the core concepts and fundamentals.",
        concepts: ["Variables", "Loops"],
        questions: [
          { id: "Q1", question: "Explain artificial intelligence in a school example.", answer: "SECRET ANSWER", explanation: "SECRET EXPLANATION", difficulty: "easy", type: "short" },
          { id: "Q2", question: "Explain loops in Java.", answer: "ANOTHER SECRET", difficulty: "medium", type: "short" },
        ],
      };
    },
  };
}

test("BoardPrep search returns published chapter and prompt-only question DTOs", () => {
  const sources = createSources();
  const search = createBoardPrepSearchAdapter(sources);
  const results = search("artificial intelligence", { board: "icse", class: "icse-class-10", subject: "ai" });
  assert.ok(results.some((item) => item.type === "chapter" && item.title === "AI Basics"));
  const question = results.find((item) => item.type === "question");
  assert.ok(question);
  assert.match(question.title, /artificial intelligence/i);
  assert.doesNotMatch(JSON.stringify(results), /SECRET ANSWER|SECRET EXPLANATION|ANOTHER SECRET/);
});

test("BoardPrep search enforces CISCE board/class and AI subject filters", () => {
  const search = createBoardPrepSearchAdapter(createSources());
  const icse = search("programming", { board: "icse", class: "icse-class-10", subject: "computer-applications" });
  assert.ok(icse.length > 0);
  const iscWrongClass = search("programming", { board: "isc", class: "isc-class-11", subject: "computer-applications" });
  assert.equal(iscWrongClass.length, 0);
  const cisceAi = search("artificial intelligence", { board: "cisce", subject: "ai" });
  assert.ok(cisceAi.length > 0);
});

test("BoardPrep search maps CBSE subject code 843 to Artificial Intelligence", () => {
  const search = createBoardPrepSearchAdapter(createSources());
  const results = search("artificial intelligence", { board: "cbse", class: "cbse-class-12", subject: "843" });
  assert.ok(results.length > 0);
  assert.ok(results.every((item) => item.board === "CBSE"));
});

test("BoardPrep search lazily caches its published content index", () => {
  const sources = createSources();
  const search = createBoardPrepSearchAdapter(sources);
  search("loops", {});
  const firstReadCount = sources.reads.chapter;
  search("artificial intelligence", {});
  assert.equal(sources.reads.chapter, firstReadCount);
});
