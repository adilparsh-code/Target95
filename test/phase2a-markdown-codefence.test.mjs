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
  const programming = content.programmingQuestions;
  assert.deepEqual(programming, { easy: [], medium: [], hard: [] });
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
  const { content } = markdown.parseMarkdownContent(fixture);
  assert.equal(content.examples.length, 1);
  assert.equal(content.programmingQuestions.easy.length, 1);
  assert.equal(content.programmingQuestions.easy[0].code, "class EasyTask {}");
  assert.equal(content.programmingQuestions.hard.length, 1);
  assert.equal(content.programmingQuestions.hard[0].code, "class HardTask {}");
  assert.equal(content.programmingQuestions.medium.length, 0);
});
