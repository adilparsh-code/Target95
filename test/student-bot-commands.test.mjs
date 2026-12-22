import test from "node:test";
import assert from "node:assert/strict";
import { parseStudentBotCommand } from "../src/lib/studentBotCommands.mjs";
import { getStudentBotSubjects, normalizeStudentBotContext } from "../src/lib/studentBotCurriculum.mjs";

test("parses supported commands case-insensitively and preserves arguments", () => {
  assert.deepEqual(parseStudentBotCommand("  quiz  "), { kind: "command", command: "QUIZ", argument: "", help: undefined });
  assert.equal(parseStudentBotCommand("/hint arrays").argument, "arrays");
  assert.equal(parseStudentBotCommand("MY progress").command, "MY PROGRESS");
  assert.equal(parseStudentBotCommand("explain Java loops").command, "EXPLAIN");
});

test("free-form natural language stays a message", () => {
  assert.deepEqual(parseStudentBotCommand("Please explain arrays"), { kind: "message", text: "Please explain arrays" });
});

test("unknown slash commands return help and required arguments are enforced", () => {
  assert.equal(parseStudentBotCommand("/unknown").kind, "unknown_command");
  assert.equal(parseStudentBotCommand("HINT").kind, "missing_argument");
  assert.equal(parseStudentBotCommand("SOLUTION loops").argument, "loops");
});

test("curriculum mapping includes canonical CBSE subject tracks and rejects unknown subjects", () => {
  assert.equal(getStudentBotSubjects("cisce", "isc-class-12").length, 2);
  const cbseSubjects = getStudentBotSubjects("cbse", "class-12");
  assert.ok(cbseSubjects.some((subject) => subject.id === "083"));
  assert.ok(cbseSubjects.some((subject) => subject.id === "065"));
  assert.ok(cbseSubjects.some((subject) => subject.id === "843"));
  assert.equal(normalizeStudentBotContext({ board: "cisce", classId: "isc-class-12", subjectId: "ai" }).subjectId, "ai");
  assert.equal(normalizeStudentBotContext({ board: "cbse", classId: "class-12", subjectId: "ai" }), null);
});

test("slash-prefixed command help is available", () => {
  const help = parseStudentBotCommand("HELP");
  assert.equal(help.kind, "command");
  assert.match(help.help, /MY PROGRESS/);
});
