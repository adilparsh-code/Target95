import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { canonicalJavaPathname } from "../src/lib/javaRouteCanonicalization.mjs";

const root = process.cwd();

test("lowercase Java index redirects to the canonical route", () => {
  assert.equal(canonicalJavaPathname("/java"), "/Java");
});

test("lowercase chapter routes redirect before filesystem resolution", () => {
  assert.equal(
    canonicalJavaPathname("/java/introduction-to-java"),
    "/Java/introduction-to-java"
  );
  assert.equal(
    canonicalJavaPathname("/java/introduction-to-java/question/CH01-MCQ-001"),
    "/Java/introduction-to-java/question/CH01-MCQ-001"
  );
});

test("mixed-case Java paths normalize without changing the remaining path", () => {
  assert.equal(
    canonicalJavaPathname("/jAvA/introduction-to-java/question/CH01-MCQ-001"),
    "/Java/introduction-to-java/question/CH01-MCQ-001"
  );
});

test("canonical Java paths and unrelated paths are not redirected", () => {
  assert.equal(canonicalJavaPathname("/Java"), null);
  assert.equal(canonicalJavaPathname("/Java/introduction-to-java"), null);
  assert.equal(canonicalJavaPathname("/javascript"), null);
  assert.equal(canonicalJavaPathname("/javaScript"), null);
});

test("only uppercase canonical Java route files remain", () => {
  const canonicalChapter = "src/app/Java/[chapter]/page.jsx";
  const canonicalQuestion = "src/app/Java/[chapter]/question/[id]/page.jsx";
  const lowercaseRoutes = [
    "src/app/java/page.jsx",
    "src/app/java/[chapter]/page.jsx",
    "src/app/java/[chapter]/question/[id]/page.jsx",
  ];

  assert.equal(existsSync(`${root}/${canonicalChapter}`), true);
  assert.equal(existsSync(`${root}/${canonicalQuestion}`), true);
  for (const route of lowercaseRoutes) {
    assert.equal(existsSync(`${root}/${route}`), false, `${route} must be removed`);
  }
});

test("the canonical question route can resolve CH01-MCQ-001 from the Java introduction bank", () => {
  const bankPath = `${root}/src/app/data/question-bank/01-introduction.js`;
  const bankSource = readFileSync(bankPath, "utf8");
  const questionRoute = readFileSync(
    `${root}/src/app/Java/[chapter]/question/[id]/page.jsx`,
    "utf8"
  );

  assert.match(bankSource, /id:\\s*["']CH01-MCQ-001["']/);
  assert.match(questionRoute, /getQuestionContent\\("java", chapter, id\\)/);
  assert.match(questionRoute, /chapterQuestionBankBySlug\\[chapter\\]/);
});
