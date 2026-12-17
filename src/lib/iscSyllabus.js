/**
 * ISC 2028 Computer Science syllabus registry.
 * Source of truth for ISC XI/XII academic routing and completion tracking.
 */

export const ISC_BOARD = "ISC";
export const ISC_CLASS_XI = { board: ISC_BOARD, class: "ISC XI", subject: "Computer Science" };
export const ISC_CLASS_XII = { board: ISC_BOARD, class: "ISC XII", subject: "Computer Science" };

export const ISC_XI_TOPICS = [
  { id: "xi-system-of-numeration", section: "A", title: "System of Numeration", class: "ISC XI", estimatedTime: 90 },
  { id: "xi-encodings", section: "A", title: "Encodings", class: "ISC XI", estimatedTime: 60 },
  { id: "xi-propositional-logic-hardware", section: "A", title: "Propositional Logic, Hardware Implementation and Arithmetic Operations", class: "ISC XI", estimatedTime: 120 },
  { id: "xi-oop-java", section: "B", title: "Introduction to Object Oriented Programming using Java", class: "ISC XI", estimatedTime: 90 },
  { id: "xi-objects", section: "B", title: "Objects", class: "ISC XI", estimatedTime: 75 },
  { id: "xi-primitive-wrapper-casting", section: "B", title: "Primitive Values, Wrapper Classes, Types and Casting", class: "ISC XI", estimatedTime: 90 },
  { id: "xi-variables-expressions", section: "B", title: "Variables, Expressions", class: "ISC XI", estimatedTime: 75 },
  { id: "xi-statements-scope", section: "B", title: "Statements, Scope", class: "ISC XI", estimatedTime: 100 },
  { id: "xi-methods-constructors", section: "B", title: "Methods and Constructors", class: "ISC XI", estimatedTime: 110 },
  { id: "xi-arrays-strings", section: "B", title: "Arrays, Strings", class: "ISC XI", estimatedTime: 120 },
  { id: "xi-text-file-handling", section: "B", title: "Basic Input/Output and Text File Handling", class: "ISC XI", estimatedTime: 100 },
  { id: "xi-python", section: "C", title: "Introduction to Python", class: "ISC XI", estimatedTime: 120 },
  { id: "xi-trends-ethics", section: "C", title: "Trends in Computing and Ethical Issues", class: "ISC XI", estimatedTime: 75 },
  { id: "xi-recursion-debugging", section: "C", title: "Recursion: Tracing and Debugging", class: "ISC XI", estimatedTime: 80 },
];

export const ISC_XI_PRACTICAL = {
  javaAssignmentsMinimum: 15,
  pythonAssignmentsMinimum: 5,
  totalAssignmentsMinimum: 20,
  projects: 1,
  practicalLanguage: "Java",
};

// ISC Examination Year 2028 official top-level theory distribution.
// Canonical forms and K-maps are assessed within Boolean Algebra; adders,
// encoders, decoders and multiplexers are assessed within Computer Hardware.
export const ISC_XII_TOPICS = [
  { id: "xii-boolean-algebra", section: "A", title: "Boolean Algebra", class: "ISC XII", estimatedTime: 150 },
  { id: "xii-computer-hardware", section: "A", title: "Computer Hardware", class: "ISC XII", estimatedTime: 120 },
  { id: "xii-methods-object-parameter-return", section: "B", title: "Methods – Object as a Parameter and Return Data Type", class: "ISC XII", estimatedTime: 100 },
  { id: "xii-arrays-strings", section: "B", title: "Arrays (Single and Double Dimensional), String Handling", class: "ISC XII", estimatedTime: 120 },
  { id: "xii-recursion", section: "B", title: "Recursion", class: "ISC XII", estimatedTime: 90 },
  { id: "xii-inheritance-interface", section: "B", title: "Inheritance and Interface", class: "ISC XII", estimatedTime: 130 },
  { id: "xii-python", section: "C", title: "Programming in Python", class: "ISC XII", estimatedTime: 120 },
  { id: "xii-data-structures", section: "C", title: "Data Structures", class: "ISC XII", estimatedTime: 100 },
  { id: "xii-stack", section: "C", title: "Stack", class: "ISC XII", estimatedTime: 90 },
  { id: "xii-queue", section: "C", title: "Queue", class: "ISC XII", estimatedTime: 90 },
  { id: "xii-trees", section: "C", title: "Trees", class: "ISC XII", estimatedTime: 110 },
  { id: "xii-complexity-big-o", section: "C", title: "Complexity and Big O Notation", class: "ISC XII", estimatedTime: 90 },
];

export const ISC_XII_PRACTICAL = {
  projects: 1,
  practicalLanguage: "Java",
};

// No ISC chapter is student-publishable until chapter-level academic,
// provenance, answer/code and route QA has been recorded in the release matrix.
export const ISC_XI_VERIFIED_CHAPTER_IDS = [];
export const ISC_XII_VERIFIED_CHAPTER_IDS = [];
export const ISC_XII_VERIFICATION_REQUIRED = true;

export const isISCChapterVerified = (className, topicId) => {
  if (className === "ISC XI") return ISC_XI_VERIFIED_CHAPTER_IDS.includes(topicId);
  if (className === "ISC XII") return ISC_XII_VERIFIED_CHAPTER_IDS.includes(topicId);
  return false;
};

export const getISCClassXITopic = (id) => ISC_XI_TOPICS.find((topic) => topic.id === id) ?? null;
export const getISCClassXIITopic = (id) => ISC_XII_TOPICS.find((topic) => topic.id === id) ?? null;
export const getISCClassTopics = (className) => className === "ISC XII" ? ISC_XII_TOPICS : ISC_XI_TOPICS;
