import { test } from "node:test";
import assert from "node:assert/strict";
import { register } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";

let markdown;

test("Markdown Introduction examples are not misclassified as programming practice", async () => {
  register(pathToFileURL(path.join(process.cwd(), "test/helpers/extensionlessLoader.mjs")));
  markdown = await import("../src/lib/markdownContent.js");
  const { content } = markdown.getMarkdownChapterContent("introduction-to-java");
  assert.ok(content.examples.length > 0, "authored code examples remain available");

  // The regression: every fence in the chapter (lifecycle shell blocks, theory
  // syntax samples) became a programming card, and the authored programs were
  // also duplicated into examples. Programming cards may only come from the
  // chapter's own "## Programming Questions" section.
  const programming = content.programmingQuestions;
  const cards = [...programming.easy, ...programming.medium, ...programming.hard];
  const authored = cards.map((card) => card.code);

  // Authored structure of the chapter: 3 basic programs, 2 intermediate
  // questions (one carries a pattern fence, one a broken + corrected skeleton),
  // 1 advanced question with its output fence.
  assert.equal(programming.easy.length, 3, "Basic Level Programs: 3 authored programs");
  assert.equal(programming.medium.length, 4, "Intermediate Level Programs: 2 questions, 4 fences");
  assert.equal(programming.hard.length, 2, "Advanced Level Program: 1 program plus its output fence");
  assert.ok(authored.some((code) => code.includes("class SumCalculation")), "basic program kept");
  assert.ok(authored.some((code) => code.includes("class TemperatureConverter")), "advanced program kept");
  assert.ok(
    !authored.some((code) => code.includes("class HelloWorld")),
    "a theory-section sample must not become a programming card"
  );

  const exampleCodes = new Set(content.examples.map((example) => example.code).filter(Boolean));
  for (const code of authored) {
    assert.ok(!exampleCodes.has(code), `programming card duplicated as a theory example: ${code.split("\n")[0]}`);
  }
  assert.ok(
    !content.examples.some((example) => String(example.code || "").includes("class TemperatureConverter")),
    "programming practice must not be copied into examples"
  );
});

test("explicit Programming section code fences still become programming questions", async () => {
  if (!markdown) {
    register(pathToFileURL(path.join(process.cwd(), "test/helpers/extensionlessLoader.mjs")));
    markdown = await import("../src/lib/markdownContent.js");
  }
  const fixture = [
    "# Example Chapter",
    "",
    "## Theory",
    "",
    "~~~java",
    "class TheoryExample {}",
    "~~~",
    "",
    "## Programming Questions",
    "",
    "### Basic Level Programs",
    "",
    "~~~java",
    "class EasyTask {}",
    "~~~",
    "",
    "### Advanced Level Program",
    "",
    "~~~java",
    "class HardTask {}",
    "~~~",
  ].join("\n");
  const content = markdown.parseMarkdownContent(fixture);
  assert.equal(content.examples.length, 1);
  assert.equal(content.programmingQuestions.easy.length, 1);
  assert.equal(content.programmingQuestions.easy[0].code, "class EasyTask {}");
  assert.equal(content.programmingQuestions.hard.length, 1);
  assert.equal(content.programmingQuestions.hard[0].code, "class HardTask {}");
  assert.equal(content.programmingQuestions.medium.length, 0);
});
