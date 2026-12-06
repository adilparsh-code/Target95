// Static copy and link data for the homepage. Kept out of the components so wording and
// routes can change without touching layout code. Nothing here may claim a number or a
// learner state (progress, mastery, counts) that the data layer cannot back up.

export const homeBoards = [
  { id: "cisce", label: "CISCE", detail: "ICSE / ISC" },
  { id: "cbse", label: "CBSE", detail: "IX – XII" },
];

export const featuredChapters = {
  heading: "ICSE Class 10 · Java",
  items: [
    { no: "01", title: "Revision of Class IX Java Concepts", detail: "Tokens, data types, operator precedence and flow of control.", href: "/Java/introduction-to-java" },
    { no: "02", title: "User-Defined Methods & Constructors", detail: "Parameters, return values, overloading, default vs parameterised constructors.", href: "/Java/methods" },
    { no: "03", title: "Class as the Basis of All Computation", detail: "Objects as instances, abstraction, encapsulation, primitive vs composite types.", href: "/Java/classes-objects" },
    { no: "04", title: "Arrays: Single & Double Dimensional", detail: "Indexing, binary search, bubble and selection sort, array manipulation.", href: "/Java/arrays-1d" },
    { no: "05", title: "String Handling & Library Classes", detail: "String methods, character checks and common library operations.", href: "/Java/strings" },
  ],
};

export const practiceTools = [
  { key: "bank", icon: "▣", title: "Question Bank", description: "Topic-by-topic questions written in CISCE and CBSE board style, with answers.", cta: "Browse questions", href: "/question-bank" },
  { key: "exam", icon: "◷", title: "Timed Mock Tests", description: "Exam-style tests with a countdown so you practise finishing on time.", cta: "Start a mock test", href: "/practice/setup" },
  { key: "ai", icon: "✦", title: "AI Tutor", description: "Step-by-step explanations and debugging help when a concept does not click.", cta: "Ask the tutor", href: "/ai-tutor" },
];

export const officeLessons = [
  { title: "Word", description: "Create, format and refine professional documents.", href: "/office/word", icon: "W", tone: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300" },
  { title: "Excel", description: "Work with data, formulas, tables and charts.", href: "/office/excel", icon: "X", tone: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" },
  { title: "PowerPoint", description: "Design clear presentations with purposeful visuals.", href: "/office/powerpoint", icon: "P", tone: "bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300" },
];

export const sampleQuestion = {
  marks: "2 Marks",
  prompt: "What is the output of the code below?",
  code: "int a = 5, b = 2;\nint res = a + (b * 3);\nSystem.out.println(res);",
  options: ["A. 30", "B. 11", "C. 24", "D. 32"],
  answerIndex: 1,
  explanation: "Multiplication binds tighter than addition: 2 × 3 = 6, then 5 + 6 = 11.",
};

export const homeFaqs = [
  {
    q: "How are the questions aligned with ICSE, ISC and CBSE papers?",
    a: "Board, class and chapter pathways are kept separate, so what you practise follows the syllabus of the board and class you pick. Coverage differs by class and is expanding as chapters are verified.",
  },
  {
    q: "Can I switch between boards and classes?",
    a: "Yes. Change the board or class in the launcher at any time. Your selection is remembered on this device and the rest of the site follows it.",
  },
  {
    q: "Does Target95+ reprint old board question papers?",
    a: "No. Practice questions are written for the platform in the style of board exams. Official past papers are published by CISCE and CBSE on their own websites.",
  },
  {
    q: "Do I need an account?",
    a: "Chapters and the question bank can be browsed without one. Mock tests, the AI tutor, the dashboard and progress tracking need you to be signed in.",
  },
];
