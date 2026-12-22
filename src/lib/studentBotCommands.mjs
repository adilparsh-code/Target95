export const STUDENT_BOT_COMMANDS = Object.freeze([
  "HELP", "SUBJECTS", "CHAPTERS", "EXPLAIN", "QUIZ", "PRACTICE",
  "HINT", "SOLUTION", "MY PROGRESS", "REVISION"
]);

const HELP_TEXT = [
  "Target95 Student Bot commands:",
  "HELP — show this guide",
  "SUBJECTS — subjects available for your selected board and class",
  "CHAPTERS — chapters available for the selected subject",
  "EXPLAIN <topic> — explain a topic with the AI tutor",
  "QUIZ — start a practice quiz (where a verified question bank is available)",
  "PRACTICE — open practice for your selected subject",
  "HINT <question> — ask for a hint without requesting the final answer",
  "SOLUTION <question> — request a worked explanation",
  "MY PROGRESS — view your saved learning progress",
  "REVISION — get a focused revision plan"
].join("\n");

export function parseStudentBotCommand(raw) {
  if (typeof raw !== "string") return { kind: "message", text: "" };
  const text = raw.trim();
  if (!text) return { kind: "message", text: "" };

  const normalized = text.replace(/^\/+/, "").trim();
  const match = normalized.match(/^(MY\s+PROGRESS|HELP|SUBJECTS|CHAPTERS|EXPLAIN|QUIZ|PRACTICE|HINT|SOLUTION|REVISION)\b\s*(.*)$/i);
  if (!match) {
    if (/^\//.test(text)) return { kind: "unknown_command", text: HELP_TEXT };
    return { kind: "message", text };
  }

  const command = match[1].toUpperCase().replace(/\s+/g, " ");
  const argument = (match[2] || "").trim();
  if (["EXPLAIN", "HINT", "SOLUTION"].includes(command) && !argument) {
    return { kind: "missing_argument", command, text: `Please add a topic or question after ${command}.` };
  }
  return { kind: "command", command, argument, help: command === "HELP" ? HELP_TEXT : undefined };
}
