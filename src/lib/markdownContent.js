import fs from "fs";
import path from "path";

/**
 * Registry mapping chapter slugs to Markdown filenames.
 *
 * Keep this mapping pointed at files that actually exist in the repository.
 * The Introduction to Java chapter previously referenced a non-existent
 * `Introduction_to_Java_Class9_Theory.md`, which made the study page fall
 * through to an empty rich-content registry entry.
 */
const chapterRegistry = {
  introduction: "Introduction_to_Java_Class9.md",
  "introduction-to-java": "Introduction_to_Java_Class9.md",
};

function readMarkdownFile(slug) {
  if (!slug || typeof slug !== "string") return null;
  const filename = Object.prototype.hasOwnProperty.call(chapterRegistry, slug) ? chapterRegistry[slug] : null;
  if (!filename) return null;

  try {
    const filePath = path.join(process.cwd(), "docs", "02_Academic", filename);
    if (!fs.existsSync(filePath)) {
      console.warn(`[Markdown Loader] File not found: ${filePath}`);
      return null;
    }
    return fs.readFileSync(filePath, "utf8");
  } catch (error) {
    console.error(`[Markdown Loader] Failed to read chapter "${slug}":`, error);
    return null;
  }
}

function splitTopLevelSections(markdown) {
  const sections = [];
  let current = null;

  for (const line of markdown.split("\n")) {
    if (line.startsWith("## ")) {
      if (current) sections.push(current);
      current = { heading: line.slice(3).trim(), body: [] };
    } else if (current) {
      current.body.push(line);
    }
  }

  if (current) sections.push(current);
  return sections;
}

function splitSubsections(lines) {
  const subsections = [];
  let current = { heading: null, lines: [] };

  for (const line of lines) {
    if (line.startsWith("### ")) {
      if (current.lines.length > 0 || current.heading) subsections.push(current);
      current = { heading: line.slice(4).trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  }

  if (current.lines.length > 0 || current.heading) subsections.push(current);
  return subsections;
}

function normalizeHeading(heading) {
  return String(heading || "")
    .replace(/^\d+(?:\.\d+)*[.)]?\s*/, "")
    .trim()
    .toLowerCase();
}

function extractListItems(lines) {
  const items = [];
  for (const line of lines) {
    const trimmed = line.trim();
    const match =
      trimmed.match(/^[-*]\s+(.+)$/) ||
      trimmed.match(/^\d+[.)]\s+(.+)$/) ||
      trimmed.match(/^[⭐❌✅]\s*(.+)$/);
    if (match) items.push(match[1].trim());
  }
  return items;
}

/**
 * Markdown allows both backtick and tilde fences. The parser used to recognise
 * only backticks, so tilde-fenced code was invisible to the study page and to
 * the programming-practice builder.
 */
const FENCE_LINE = /^\s*(?:```|~~~)/;

function isFenceLine(line) {
  return FENCE_LINE.test(String(line || ""));
}

function extractCodeBlocks(lines) {
  const blocks = [];
  let inBlock = false;
  let current = [];

  for (const line of lines) {
    if (isFenceLine(line)) {
      if (inBlock) {
        blocks.push(current.join("\n").trim());
        current = [];
        inBlock = false;
      } else {
        inBlock = true;
      }
    } else if (inBlock) {
      current.push(line);
    }
  }

  if (inBlock && current.length) blocks.push(current.join("\n").trim());
  return blocks;
}

function extractParagraphs(lines) {
  const paragraphs = [];
  let current = [];
  let inCode = false;

  const flush = () => {
    if (current.length) {
      paragraphs.push(current.join(" ").trim());
      current = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (isFenceLine(trimmed)) {
      flush();
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    if (!trimmed) {
      flush();
      continue;
    }
    if (
      trimmed.startsWith("-") ||
      trimmed.startsWith("*") ||
      /^\d+[.)]\s/.test(trimmed) ||
      trimmed.startsWith("|")
    ) {
      flush();
      continue;
    }
    current.push(trimmed);
  }

  flush();
  return paragraphs;
}

function parseDefinitions(lines) {
  const definitions = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("|") || trimmed.startsWith("---")) continue;
    const match = trimmed.match(/^\*\*(.+?):\*\*\s*(.+)$/);
    if (match) definitions.push(`${match[1].trim()}: ${match[2].trim()}`);
  }
  return definitions;
}

function parseKeyTerms(lines) {
  const terms = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|") || trimmed.includes("---")) continue;
    const cells = trimmed.split("|").map((cell) => cell.trim()).filter(Boolean);
    if (cells.length >= 2 && !/^term$/i.test(cells[0])) terms.push(cells[0]);
  }
  return terms;
}

function parseMcqs(lines) {
  const mcqs = [];
  const seenIds = new Set();
  let current = null;
  let options = [];

  const flush = () => {
    if (!current) return;
    const keyed = [];
    options.forEach((option, index) => {
      if (/✓|\*\*?correct\*\*/i.test(option)) keyed.push(index);
    });
    // Exactly one marked option is a valid key. Missing or ambiguous keys are
    // reported as invalid; they are never defaulted to option A.
    let error = null;
    if (options.length < 2) error = "fewer than 2 options";
    else if (keyed.length === 0) error = "missing answer key (no ✓ on any option)";
    else if (keyed.length > 1) error = `ambiguous answer key (${keyed.length} options marked)`;
    if (!error && seenIds.has(current.id)) error = "duplicate question number";
    seenIds.add(current.id);
    mcqs.push({
      id: current.id,
      question: current.question,
      options: options.map((option) =>
        option.replace(/^[-*]\s+[A-D][.)]\s*/i, "").replace(/\s*✓\s*$/, "").trim()
      ),
      answer: error ? null : keyed[0],
      valid: !error,
      error,
      explanation: current.explanation || "",
    });
    current = null;
    options = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const questionMatch = trimmed.match(/^(\d+)\.\s+\*\*(.+?)\*\*\s*$/);
    if (questionMatch) {
      flush();
      current = { id: `md-mcq-${questionMatch[1]}`, question: questionMatch[2], explanation: "" };
      continue;
    }

    if (current && /^[-*]\s+[A-D][.)]\s+/i.test(trimmed)) {
      options.push(trimmed);
      continue;
    }

    // Sub-headings and rules ("### Application-Based MCQs", "---") are
    // structure, not the previous question's explanation.
    if (current && options.length && !trimmed.startsWith("-") && !trimmed.startsWith("*") && !trimmed.startsWith("#")) {
      current.explanation = trimmed;
    }
  }

  flush();
  return mcqs;
}

const MCQ_SECTION_HEADING = /^(mcqs?|multiple[- ]choice(?: questions)?)\b/;

/**
 * Parse only the real MCQ section (the "## MCQs" top-level section), so
 * numbered practice, programming or output questions elsewhere in the file are
 * never mistaken for MCQs. Returns every parsed item (valid or not) plus the
 * list of validation errors.
 */
export function parseMarkdownMcqs(markdown) {
  const section = splitTopLevelSections(String(markdown || "")).find((item) =>
    MCQ_SECTION_HEADING.test(normalizeHeading(item.heading))
  );
  const mcqs = section ? parseMcqs(section.body) : [];
  const errors = mcqs.filter((q) => !q.valid).map((q) => ({ id: q.id, error: q.error }));
  return { mcqs, errors };
}

const PROGRAMMING_SECTION_HEADING = /^(programming(?: questions| practice)?|coding practice|practice programs)$/;

/**
 * Only code fences authored under an explicit programming/practice section
 * become programming questions. Examples, diagrams and lifecycle snippets in
 * theory sections remain examples instead of appearing as duplicate cards.
 */
function parseProgrammingQuestions(markdown) {
  const result = { easy: [], medium: [], hard: [] };
  const lines = String(markdown || "").split("\n");
  let activeSection = false;
  let currentDifficulty = "medium";
  let fencedCode = false;
  let codeLines = [];

  const flushCode = () => {
    if (!activeSection || !codeLines.length) {
      codeLines = [];
      return;
    }
    const code = codeLines.join("\n").trim();
    if (code) {
      result[currentDifficulty].push({
        id: `md-programming-${currentDifficulty}-${result[currentDifficulty].length + 1}`,
        title: `${currentDifficulty[0].toUpperCase()}${currentDifficulty.slice(1)} Programming Practice`,
        code,
      });
    }
    codeLines = [];
  };

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (fencedCode) {
        // Do not carry an unfinished fence across a top-level section.
        fencedCode = false;
        codeLines = [];
      }
      activeSection = PROGRAMMING_SECTION_HEADING.test(normalizeHeading(line.slice(3)));
      currentDifficulty = "medium";
      continue;
    }

    if (line.startsWith("### ")) {
      if (fencedCode) {
        // A subsection boundary inside a programming section closes any
        // incomplete code block rather than letting it bleed into the next.
        flushCode();
        fencedCode = false;
      }
      const heading = normalizeHeading(line.slice(4));
      if (heading.includes("basic") || heading.includes("easy")) currentDifficulty = "easy";
      else if (heading.includes("advanced") || heading.includes("hard") || heading.includes("difficult")) currentDifficulty = "hard";
      else if (heading.includes("intermediate") || activeSection) currentDifficulty = "medium";
      continue;
    }

    if (!activeSection) continue;
    if (isFenceLine(line)) {
      if (fencedCode) {
        flushCode();
        fencedCode = false;
      } else {
        fencedCode = true;
        codeLines = [];
      }
      continue;
    }
    if (fencedCode) codeLines.push(line);
  }

  if (fencedCode) flushCode();
  return result;
}

function parseMarkdownContentInternal(markdown) {
  const sections = splitTopLevelSections(markdown);
  const content = {
    title: "",
    intro: "",
    learningObjectives: [],
    sections: [],
    theory: [],
    examples: [],
    definitions: [],
    keyTerms: [],
    importantNotes: [],
    commonMistakes: [],
    examTips: [],
    quickRevision: [],
    mcqs: [],
    programmingQuestions: { easy: [], medium: [], hard: [] },
  };

  const titleMatch = markdown.match(/^#\s+(.+)$/m);
  if (titleMatch) content.title = titleMatch[1].trim();

  const objectiveSection = sections.find((section) => normalizeHeading(section.heading).includes("learning objectives"));
  if (objectiveSection) content.learningObjectives = extractListItems(objectiveSection.body);

  const examplePattern = /###\s+example\s*([\s\S]*?)(?=###\s+|##\s+|$)/gi;
  let exampleMatch;
  while ((exampleMatch = examplePattern.exec(markdown))) {
    const body = exampleMatch[1].trim();
    if (body) content.examples.push({ title: "Example", text: body, code: extractCodeBlocks(body.split("\n"))[0] || "" });
  }

  for (const section of sections) {
    const normalized = normalizeHeading(section.heading);
    const body = section.body;
    const paragraphs = extractParagraphs(body);
    const lists = extractListItems(body);
    const codes = extractCodeBlocks(body);
    const definitions = parseDefinitions(body);

    if (normalized.includes("evolution") || normalized.includes("theory") || normalized.includes("feature") || normalized.includes("architecture") || normalized.includes("life cycle")) {
      content.theory.push(...paragraphs);
    }
    if (normalized.includes("important notes")) content.importantNotes.push(...lists);
    if (normalized.includes("common mistakes")) content.commonMistakes.push(...lists);
    if (normalized.includes("exam tips")) content.examTips.push(...lists);
    if (normalized.includes("quick revision")) content.quickRevision.push(...lists);
    if (normalized.includes("definition")) content.definitions.push(...definitions);

    // Programming practice belongs to programmingQuestions only. Copying its
    // fences into examples showed every authored program twice: once as a
    // theory example and once as a practice card.
    if (codes.length && !PROGRAMMING_SECTION_HEADING.test(normalized)) {
      codes.forEach((code, index) => {
        content.examples.push({ title: `${section.heading} Example ${index + 1}`, text: "", code });
      });
    }

    content.sections.push({
      heading: section.heading,
      paragraphs,
      bullets: lists,
      definitions,
      codeBlocks: codes,
    });
  }

  const parsedMcqs = parseMarkdownMcqs(markdown);
  content.mcqs = parsedMcqs.mcqs;
  content.mcqErrors = parsedMcqs.errors;
  content.programmingQuestions = parseProgrammingQuestions(markdown);

  const introSection = sections.find((section) => normalizeHeading(section.heading).includes("evolution"));
  content.intro = introSection ? extractParagraphs(introSection.body).slice(0, 2).join(" ") : content.theory.slice(0, 2).join(" ");

  return content;
}

// Diagrams for markdown-driven chapters. The markdown parser has no native
// image syntax, and normalizeDiagrams() only ever looks at studyData.diagrams
// (always empty for legacy javaChapters.js entries) or content.diagrams -
// so without this, hasSectionContent(sections.diagrams) is false and
// DiagramsSection never mounts, regardless of the visual registry.
const chapterDiagrams = {
  introduction: [
    {
      type: "image",
      title: "Java Platform Architecture: JDK, JRE and JVM",
      explanation: "The JDK contains the JRE plus development tools; the JRE contains the JVM plus libraries needed to run a program; the JVM is what actually executes bytecode.",
      src: "/visuals/icse-java/java-platform-stack.svg",
      alt: "Nested diagram showing JDK containing JRE, and JRE containing the JVM, with development tools and libraries labeled at each layer.",
      caption: "Writing and compiling code needs the JDK; running a compiled .class file only needs the JRE."
    },
    {
      type: "image",
      title: "Java Program Life Cycle",
      explanation: "A Java source file (.java) is compiled into platform-independent bytecode (.class), which the JVM then interprets and executes to produce output.",
      src: "/visuals/icse-java/java-program-life-cycle.svg",
      alt: "Flowchart showing a .java source file compiled into bytecode by javac, then executed by the JVM to produce output.",
      caption: "The same .class bytecode file runs unchanged on any platform that has a JVM - this is WORA (Write Once, Run Anywhere)."
    }
  ],
};
chapterDiagrams["introduction-to-java"] = chapterDiagrams.introduction;

/**
 * Parsed-chapter contract: Markdown in, normalized chapter content out
 * (the same object `getMarkdownChapterContent().content` exposes).
 */
export function parseMarkdownContent(markdown) { return parseMarkdownContentInternal(markdown); }

export function getMarkdownChapterContent(slug) {
  const markdown = readMarkdownFile(slug);
  if (!markdown) return null;
  const content = parseMarkdownContentInternal(markdown);
  const diagrams = chapterDiagrams[slug];
  if (diagrams) content.diagrams = diagrams;
  return { content, source: chapterRegistry[slug] };
}

export default getMarkdownChapterContent;
