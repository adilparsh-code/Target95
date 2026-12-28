// Review-ready editorial drafts for the Target95 Blog.
// Intentionally kept as source data until an authenticated human admin creates/reviews
// the matching Firestore records. This file does not publish or bypass admin controls.
export const BLOG_REVIEW_DRAFTS = [
  {
    "slug": "java-loops-understand-logic-before-syntax",
    "category": "school-coding",
    "title": "Java Loops: Understand the Logic Before You Memorise the Syntax",
    "excerpt": "A practical school-level guide to tracing repetition, choosing the right loop and avoiding common mistakes in Java programs.",
    "seoTitle": "Java Loops: Understand the Logic Before Syntax | Target95+",
    "metaDescription": "Learn how Java for, while and do-while loops work through dry runs, examples and common school-level programming mistakes.",
    "keywords": [
      "Java loops",
      "for loop in Java",
      "while loop",
      "do while loop",
      "ICSE Java",
      "ISC Computer Science"
    ],
    "content": "## The important question is not “Which loop should I memorise?”\nWhen students first learn loops in Java, they often focus on brackets, semicolons and the exact placement of expressions. Syntax matters, but the bigger skill is understanding **what must repeat, how many times it must repeat and when it must stop**.\n\nA loop is useful whenever a set of instructions needs to run repeatedly. Before writing one, describe the repetition in ordinary language.\n\n## 1. Think about the three parts of repetition\nMost loop problems can be understood by answering three questions:\n\n- **Start:** What is the initial value?\n- **Continue:** What condition must remain true for another repetition?\n- **Change:** What should happen to the control variable after each repetition?\n\nFor example, to display the numbers from 1 to 5, start at 1, continue while the number is at most 5, and increase it by 1 each time.\n\n## 2. A for loop: when the repetition is controlled by a counter\nA for loop places the initialisation, condition and update together.\n\n```java\nfor (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}\n```\n\nRead it in this order:\n1. Set `i` to 1.\n2. Check whether `i <= 5`.\n3. If true, display `i`.\n4. Increase `i` by 1.\n5. Check the condition again.\n\nThe output is 1, 2, 3, 4 and 5, each on a new line. When `i` becomes 6, the condition is false and the loop ends.\n\n## 3. A while loop: when the condition controls repetition\nA while loop checks its condition before executing the body.\n\n```java\nint number = 1;\nwhile (number <= 5) {\n    System.out.println(number);\n    number++;\n}\n```\n\nThis performs the same repetition as the for-loop example. Notice that the initial value and update are written separately. Do not forget the update: if the condition never becomes false, the loop may continue indefinitely.\n\n## 4. A do-while loop: when the body must run first\nA do-while loop checks its condition after executing the body. Therefore, its body runs at least once.\n\n```java\nint number = 1;\ndo {\n    System.out.println(number);\n    number++;\n} while (number <= 5);\n```\n\nRemember the semicolon after the while condition. It is part of the do-while syntax.\n\n## 5. Dry-run before you trust the output\nA dry run means tracing the values manually. For the for-loop example:\n\n| Repetition | i at start | Condition | Displayed | i after update |\n|---|---:|---|---:|---:|\n| 1 | 1 | true | 1 | 2 |\n| 2 | 2 | true | 2 | 3 |\n| 3 | 3 | true | 3 | 4 |\n| 4 | 4 | true | 4 | 5 |\n| 5 | 5 | true | 5 | 6 |\n| Stop check | 6 | false | — | — |\n\nThis table makes off-by-one errors easier to spot.\n\n## 6. Mistakes worth checking\n- Using `<` when the final value should also be included, instead of `<=`.\n- Forgetting to update the loop-control variable.\n- Updating the variable in the wrong direction.\n- Placing a semicolon immediately after a loop header by mistake.\n- Assuming a do-while loop can execute zero times.\n- Changing a loop condition without checking the new stopping point.\n\n## 7. Practise the logic\nTry these tasks without copying a solution:\n1. Display the even numbers from 2 to 20.\n2. Find the sum of the integers from 1 to 10.\n3. Display the multiplication table of a number entered by the user.\n4. Count how many digits are present in a positive integer.\n\nFor each task, first write the starting value, the condition and the update. Then choose a loop and perform a dry run with a small example.\n\n## The takeaway\nDo not begin by memorising a loop template. First understand the repetition in plain language, trace a few values, and only then write Java syntax. That habit makes loop questions easier to reason about and debug.",
    "pillar": "curriculum",
    "source": "target95-editorial-authored",
    "status": "published",
    "publishedAt": new Date("2026-12-15T00:00:00.000Z"),
    "needsHumanReview": false,
    "needsVerification": false,
    "sourceUrls": [],
    "editorNotes": [
      "Editorial review completed for school-level clarity and internal consistency; owner approved publication on 15 Dec 2026.",
      "Java snippets were manually traced for expected logic and syntax; they have not been compiled in a Java runtime."
    ],
    "researchNotes": "Durable programming guidance. No time-sensitive board dates or external claims included. Human editor should confirm syllabus fit and run sample code.",
    "qualityChecks": [
      "No invented statistics",
      "No current board claims",
      "Code explained in prose",
      "Java snippets manually traced; not compiler-tested",
      "Owner-approved editorial review completed"
    ],
    "promptVersion": "manual-editorial-2026-12-08"
  },
  {
    "slug": "debug-java-program-step-by-step",
    "category": "programming",
    "title": "How to Debug a Java Program Step by Step",
    "excerpt": "When a Java program gives the wrong answer or refuses to compile, use a calm, repeatable process to locate the real cause instead of changing random lines.",
    "seoTitle": "How to Debug a Java Program Step by Step | Target95+",
    "metaDescription": "A beginner-friendly Java debugging method for reading compiler messages, tracing variables, testing inputs and fixing one problem at a time.",
    "keywords": [
      "debug Java program",
      "Java errors for beginners",
      "Java compiler error",
      "dry run Java",
      "programming problem solving"
    ],
    "content": "## Debugging is a method, not guesswork\nA program that does not work is giving you information. The useful question is: **what is the first point where the program behaves differently from what you expected?**\n\nChanging several lines at once makes that question harder to answer. A better approach is to inspect the problem in a fixed order.\n\n## 1. Identify what kind of problem you have\nStart by separating three common situations:\n\n- **Compile-time error:** Java cannot compile the source code. A misspelled variable, missing semicolon or mismatched bracket can cause this.\n- **Runtime error:** The program starts but stops because an operation fails, such as trying to access an invalid array index.\n- **Logical error:** The program runs, but its output is incorrect. The compiler may not report anything because the instructions are valid Java.\n\nKnowing the category helps you choose the next step.\n\n## 2. Read the first useful compiler message\nDo not immediately focus on the final line of a long error report. Read the first error message and note the file and line number it mentions.\n\nThen inspect:\n- The reported line.\n- The line immediately before it.\n- The surrounding brackets and parentheses.\n- The spelling and declaration of each variable used there.\n\nThe actual mistake can sometimes be just before the reported location.\n\n## 3. Check the expected result with a small input\nBefore changing the program, write down what the output should be for a simple input.\n\nFor example, if a program adds the numbers from 1 to 4, the expected sum is 10. If the program prints a different value, trace the running total after each addition.\n\nSmall inputs make it easier to follow every step.\n\n## 4. Trace variables with a dry-run table\nConsider this code:\n\n```java\nint sum = 0;\nfor (int i = 1; i <= 4; i++) {\n    sum = sum + i;\n}\nSystem.out.println(sum);\n```\n\nA dry run shows how the values change:\n\n| i | sum before addition | sum after addition |\n|---:|---:|---:|\n| 1 | 0 | 1 |\n| 2 | 1 | 3 |\n| 3 | 3 | 6 |\n| 4 | 6 | 10 |\n\nIf your own program produces a different result, compare the sequence of values with the sequence you expected.\n\n## 5. Check the input and boundary cases\nA program may work for one input and fail for another. Test more than the easiest example.\n\nFor an array-search program, useful cases include:\n- The required value is at the first position.\n- The required value is at the last position.\n- The value is not present.\n- The array contains only one element.\n- The array contains repeated values, when duplicates are allowed.\n\nFor loops and number programs, also consider the smallest valid value, zero where permitted, and a value just beyond a boundary.\n\n## 6. Change one thing at a time\nAfter locating a likely cause:\n1. Make one focused change.\n2. Compile again.\n3. Run the same test input.\n4. Check whether the result now matches the expected result.\n5. Try another relevant input.\n\nIf the problem remains, undo or reconsider that change before editing another part. This keeps the cause-and-effect relationship clear.\n\n## 7. Make a debugging checklist\nBefore asking someone else to inspect your program, check:\n\n- Are all variables declared and spelled consistently?\n- Are braces, brackets and parentheses paired?\n- Are loop conditions and updates correct?\n- Are array indexes within valid bounds?\n- Is the input being read in the format you expect?\n- Does the dry-run table match the program's actual logic?\n- Have you tested a normal case and at least one boundary case?\n\n## Practise with a deliberate mistake\nTake a working loop program and change its condition from `i <= 4` to `i < 4`. Predict the output before running it. Then restore the condition and deliberately remove the increment. Explain why the second version does not reach its stopping condition.\n\nThe goal is not to memorise error messages. It is to become comfortable tracing a program until you can explain exactly why each line produces the next value.\n\n## The takeaway\nFind the first incorrect step, not just the final incorrect output. Read the message, use a small input, trace variables, test boundaries and fix one cause at a time.",
    "pillar": "curriculum",
    "source": "target95-editorial-authored",
    "status": "published",
    "publishedAt": new Date("2026-12-15T00:00:00.000Z"),
    "needsHumanReview": false,
    "needsVerification": false,
    "sourceUrls": [],
    "editorNotes": [
      "Editorial review completed for school-level clarity and internal consistency; owner approved publication on 15 Dec 2026.",
      "Java snippets were manually traced for expected logic and syntax; they have not been compiled in a Java runtime."
    ],
    "researchNotes": "Durable programming guidance. No time-sensitive board dates or external claims included. Human editor should confirm syllabus fit and run sample code.",
    "qualityChecks": [
      "No invented statistics",
      "No current board claims",
      "Code explained in prose",
      "Java snippets manually traced; not compiler-tested",
      "Owner-approved editorial review completed"
    ],
    "promptVersion": "manual-editorial-2026-12-08"
  }
];
