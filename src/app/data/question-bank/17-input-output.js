const chapter17 = {
  id: 17,
  title: "Input/Output",
  slug: "input-output",
  description: "Learn about Scanner, BufferedReader, System.in, System.out, and file I/O basics.",
  topics: ["Scanner", "BufferedReader", "System.in", "System.out", "File I/O"],
  mcqs: [
    { id: "CH17-MCQ-001", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Which class is used to read input from the user?", options: ["A) Scanner", "B) System", "C) InputStream", "D) BufferedReader"], correctAnswer: "A", explanation: "Scanner is used to read input from various sources including System.in.", hint: "It scans input.", estimatedTime: 10, marks: 1, tags: ["Scanner"] },
    { id: "CH17-MCQ-002", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "System.in", question: "What is System.in?", options: ["A) An output stream", "B) An input stream", "C) A class", "D) A method"], correctAnswer: "B", explanation: "System.in is a standard input stream that reads input from the keyboard.", hint: "Is it input or output?", estimatedTime: 10, marks: 1, tags: ["System.in", "input stream"] },
    { id: "CH17-MCQ-003", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Which method reads a line of text using Scanner?", options: ["A) next()", "B) nextString()", "C) readLine()", "D) nextLine()"], correctAnswer: "D", explanation: "nextLine() reads an entire line of text until Enter is pressed.", hint: "It reads a 'line'.", estimatedTime: 10, marks: 1, tags: ["nextLine"] },
    { id: "CH17-MCQ-004", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "BufferedReader", question: "Which class is faster for reading input?", options: ["A) Scanner", "B) System.in", "C) InputStream", "D) BufferedReader"], correctAnswer: "D", explanation: "BufferedReader is faster than Scanner because it reads larger chunks of data at once.", hint: "Which is more efficient?", estimatedTime: 15, marks: 1, tags: ["BufferedReader", "faster"] },
    { id: "CH17-MCQ-005", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "BufferedReader", question: "Which method reads a line using BufferedReader?", options: ["A) nextLine()", "B) readLine()", "C) readString()", "D) next()"], correctAnswer: "B", explanation: "readLine() is the method of BufferedReader that reads a line of text.", hint: "It 'reads' a 'line'.", estimatedTime: 10, marks: 1, tags: ["readLine", "BufferedReader"] },
    { id: "CH17-MCQ-006", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "What is System.out?", options: ["A) An input stream", "B) An output stream", "C) A class", "D) A method"], correctAnswer: "B", explanation: "System.out is a standard output stream that prints output to the console.", hint: "Is it input or output?", estimatedTime: 10, marks: 1, tags: ["System.out", "output stream"] },
    { id: "CH17-MCQ-007", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Which method reads an integer using Scanner?", options: ["A) next()", "B) nextInt()", "C) nextLine()", "D) nextInteger()"], correctAnswer: "B", explanation: "nextInt() reads the next integer value from the Scanner.", hint: "It reads an 'Int'.", estimatedTime: 10, marks: 1, tags: ["nextInt"] },
    { id: "CH17-MCQ-008", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "Which method prints a line with a newline?", options: ["A) print()", "B) printf()", "C) write()", "D) println()"], correctAnswer: "D", explanation: "println() prints the text and adds a newline at the end.", hint: "It 'prints a line'.", estimatedTime: 10, marks: 1, tags: ["println"] }
  ],
  assertionReasons: [
    { id: "CH17-AR-001", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Assertion (A): Scanner can read from any Readable source.\nReason (R): Scanner has constructors that accept InputStream, String, and File.", options: ["A) Both A and R are true, and R is the correct explanation of A", "B) Both A and R are true, but R is NOT the correct explanation of A", "C) A is true, but R is false", "D) A is false, but R is true"], correctAnswer: "A", explanation: "Scanner is flexible and can read from multiple sources.", hint: "What can Scanner read from?", estimatedTime: 15, marks: 2, tags: ["Scanner", "sources"] },
    { id: "CH17-AR-002", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "BufferedReader", question: "Assertion (A): BufferedReader is faster than Scanner.\nReason (R): BufferedReader uses a larger buffer size.", options: ["A) Both A and R are true, and R is the correct explanation of A", "B) Both A and R are true, but R is NOT the correct explanation of A", "C) A is true, but R is false", "D) A is false, but R is true"], correctAnswer: "A", explanation: "BufferedReader reads larger chunks, making it faster for large inputs.", hint: "Why is BufferedReader faster?", estimatedTime: 15, marks: 2, tags: ["BufferedReader", "faster"] },
    { id: "CH17-AR-003", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Assertion (A): After nextInt(), you should call nextLine() to consume the newline.\nReason (R): nextInt() does not consume the newline character.", options: ["A) Both A and R are true, and R is the correct explanation of A", "B) Both A and R are true, but R is NOT the correct explanation of A", "C) A is true, but R is false", "D) A is false, but R is true"], correctAnswer: "A", explanation: "nextInt() leaves the newline in the buffer. nextLine() consumes it.", hint: "What happens after nextInt()?", estimatedTime: 20, marks: 2, tags: ["nextInt", "newline"] },
    { id: "CH17-AR-004", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "Assertion (A): System.out.println() prints text and adds a newline.\nReason (R): The 'ln' in println stands for 'line'.", options: ["A) Both A and R are true, and R is the correct explanation of A", "B) Both A and R are true, but R is NOT the correct explanation of A", "C) A is true, but R is false", "D) A is false, but R is true"], correctAnswer: "A", explanation: "println prints text and adds a newline. 'ln' stands for 'line'.", hint: "What does 'ln' mean?", estimatedTime: 10, marks: 2, tags: ["println", "newline"] }
  ],
  trueFalse: [
    { id: "CH17-TF-001", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Scanner is faster than BufferedReader.", correctAnswer: "False", explanation: "BufferedReader is faster because it uses a larger buffer.", hint: "Which is faster?", estimatedTime: 10, marks: 1, tags: ["BufferedReader", "faster"] },
    { id: "CH17-TF-002", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "System.in", question: "System.in is used for output.", correctAnswer: "False", explanation: "System.in is for input. System.out is for output.", hint: "Is System.in input or output?", estimatedTime: 10, marks: 1, tags: ["System.in", "input"] },
    { id: "CH17-TF-003", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "nextLine() reads a single word.", correctAnswer: "False", explanation: "nextLine() reads an entire line. next() reads a single word.", hint: "What does nextLine read?", estimatedTime: 10, marks: 1, tags: ["nextLine", "line"] },
    { id: "CH17-TF-004", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "BufferedReader", question: "BufferedReader requires exception handling.", correctAnswer: "True", explanation: "BufferedReader's readLine() throws IOException, which must be handled.", hint: "What exception does readLine throw?", estimatedTime: 15, marks: 1, tags: ["BufferedReader", "IOException"] },
    { id: "CH17-TF-005", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Scanner must be closed after use.", correctAnswer: "True", explanation: "Scanner should be closed to free resources. Use sc.close().", hint: "Should you close Scanner?", estimatedTime: 10, marks: 1, tags: ["Scanner", "close"] }
  ],
  fillBlanks: [
    { id: "CH17-FIB-001", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "The ________ class is used to read input from the user.", correctAnswer: "Scanner", explanation: "Scanner (in java.util) reads text and numbers from System.in or from other sources.", hint: "It scans input.", estimatedTime: 10, marks: 1, tags: ["Scanner"] },
    { id: "CH17-FIB-002", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "System.in", question: "The ________ stream reads input from the keyboard.", correctAnswer: "System.in", explanation: "System.in is the standard input stream, which is connected to the keyboard.", hint: "It is the standard input.", estimatedTime: 10, marks: 1, tags: ["System.in"] },
    { id: "CH17-FIB-003", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "The ________ method of Scanner reads an integer value.", correctAnswer: "nextInt()", explanation: "Scanner's nextInt() reads the next token of input and converts it to an int.", hint: "It reads an 'Int'.", estimatedTime: 10, marks: 1, tags: ["nextInt"] },
    { id: "CH17-FIB-004", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "BufferedReader", question: "The ________ method of BufferedReader reads a line of text.", correctAnswer: "readLine()", explanation: "BufferedReader's readLine() reads a whole line as a String. It can throw an IOException.", hint: "It reads a 'line'.", estimatedTime: 10, marks: 1, tags: ["readLine"] },
    { id: "CH17-FIB-005", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "The ________ method prints text and adds a newline.", correctAnswer: "println()", explanation: "println() prints its argument and then moves to a new line, unlike print().", hint: "It prints a 'line'.", estimatedTime: 10, marks: 1, tags: ["println"] }
  ],
  outputQuestions: [
    { id: "CH17-OUT-001", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "What will be the output?\nSystem.out.print(\"Hello\");\nSystem.out.println(\"World\");", correctAnswer: "HelloWorld", explanation: "print does not add newline. println adds newline after World.", hint: "Does print add a newline?", estimatedTime: 10, marks: 1, tags: ["print", "println"] },
    { id: "CH17-OUT-002", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "What will be the output?\nSystem.out.println(5 + 3);", correctAnswer: "8", explanation: "5 + 3 = 8. println prints the result.", hint: "What is 5 + 3?", estimatedTime: 10, marks: 1, tags: ["println", "addition"] },
    { id: "CH17-OUT-003", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "What will be the output?\nSystem.out.println(\"5\" + 3);", correctAnswer: "53", explanation: "String concatenation: \"5\" + 3 = \"53\".", hint: "What happens when you add a String and an int?", estimatedTime: 15, marks: 1, tags: ["string concatenation"] },
    { id: "CH17-OUT-004", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "What will be the output?\nSystem.out.printf(\"Name: %s, Age: %d\", \"Rahul\", 17);", correctAnswer: "Name: Rahul, Age: 17", explanation: "printf uses format specifiers: %s for string, %d for integer.", hint: "What do %s and %d mean?", estimatedTime: 20, marks: 2, tags: ["printf", "format"] },
    { id: "CH17-OUT-005", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "What will be the output?\nSystem.out.println(1 + 2 + \"3\");", correctAnswer: "33", explanation: "1 + 2 = 3 (int), then 3 + \"3\" = \"33\" (string concatenation).", hint: "What is the order of operations?", estimatedTime: 20, marks: 2, tags: ["concatenation", "order"] }
  ],
  errorFinding: [
    { id: "CH17-ERR-001", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Find the error:\nScanner sc = new Scanner(System.in);\nint x = sc.nextLine();", correctAnswer: "nextLine() returns String, not int. Use nextInt() for integers.", explanation: "nextLine() returns a String, and a String cannot be assigned to an int (incompatible types). Use nextInt() or Integer.parseInt(sc.nextLine()).", hint: "What does nextLine return?", estimatedTime: 10, marks: 1, tags: ["type mismatch", "nextLine"] },
    { id: "CH17-ERR-002", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Find the error:\nScanner sc = new Scanner(System.in);\nint x = sc.nextInt();\nString s = sc.nextLine();\n// Input (two lines):\n// 10\n// Hello", correctAnswer: "After nextInt(), the line break is still in the buffer, so nextLine() returns an empty string instead of Hello. Call sc.nextLine() to consume it before reading the text.", explanation: "nextInt() reads only the number and leaves the Enter key press in the buffer. The next nextLine() reads that leftover empty line. An extra sc.nextLine() after nextInt() clears it.", hint: "What does nextInt() leave behind?", estimatedTime: 15, marks: 2, tags: ["newline", "buffer"] },
    { id: "CH17-ERR-003", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "BufferedReader", question: "Find the error:\nBufferedReader br = new BufferedReader(new InputStreamReader(System.in));\nString s = br.readLine();", correctAnswer: "readLine() throws IOException. Must add throws or try-catch.", explanation: "readLine() declares IOException, a checked exception. Handle it with try-catch or add throws IOException to the method.", hint: "What exception does readLine throw?", estimatedTime: 15, marks: 2, tags: ["IOException", "BufferedReader"] }
  ],
  programmingQuestions: [
    {
      id: "CH17-PRQ-001",
      difficulty: "easy",
      chapter: "Input/Output",
      chapterId: 17,
      topic: "Scanner",
      problemStatement: "Write a program that reads a name and age using Scanner and displays them.",
      input: "Name: Priya, Age: 16",
      output: "Hello Priya! You are 16 years old.",
      logic: "Use Scanner to read String and int from System.in.",
      solution: "import java.util.Scanner; public class UserInfo { public static void main(String[] args) { Scanner sc = new Scanner(System.in); System.out.print(\"Enter name: \"); String name = sc.nextLine(); System.out.print(\"Enter age: \"); int age = sc.nextInt(); System.out.println(\"Hello \" + name + \"! You are \" + age + \" years old.\"); sc.close(); } }",
      solutionExplanation: "Scanner reads name and age. Output displays them.",
      sampleTestCases: [{ input: "Priya, 16", output: "Hello Priya! You are 16 years old." }],
      estimatedTime: 300,
      marks: 5,
      tags: ["Scanner", "input"]
    },
    {
      id: "CH17-PRQ-002",
      difficulty: "medium",
      chapter: "Input/Output",
      chapterId: 17,
      topic: "BufferedReader",
      problemStatement: "Write a program using BufferedReader to read a line of text and print it in uppercase.",
      input: "hello world",
      output: "Enter text: HELLO WORLD",
      logic: "Use BufferedReader to read a line, then toUpperCase().",
      solution: "import java.io.*; public class UpperCase { public static void main(String[] args) throws IOException { BufferedReader br = new BufferedReader(new InputStreamReader(System.in)); System.out.print(\"Enter text: \"); String s = br.readLine(); System.out.println(s.toUpperCase()); } }",
      solutionExplanation: "BufferedReader reads a line. toUpperCase converts to uppercase.",
      sampleTestCases: [{ input: "hello world", output: "Enter text: HELLO WORLD" }],
      estimatedTime: 300,
      marks: 5,
      tags: ["BufferedReader", "toUpperCase"]
    },
    {
      id: "CH17-PRQ-003",
      difficulty: "hard",
      chapter: "Input/Output",
      chapterId: 17,
      topic: "Scanner",
      problemStatement: "Write a program that reads two numbers and prints their sum, difference, product, and quotient.",
      input: "10, 3",
      output: "Sum: 13\nDifference: 7\nProduct: 30\nQuotient: 3.33",
      logic: "Read two numbers, perform arithmetic operations.",
      solution: "import java.util.Scanner; public class Calculator { public static void main(String[] args) { Scanner sc = new Scanner(System.in); System.out.print(\"Enter first number: \"); int a = sc.nextInt(); System.out.print(\"Enter second number: \"); int b = sc.nextInt(); System.out.println(\"Sum: \" + (a+b)); System.out.println(\"Difference: \" + (a-b)); System.out.println(\"Product: \" + (a*b)); System.out.printf(\"Quotient: %.2f\\n\", (double)a/b); sc.close(); } }",
      solutionExplanation: "Reads two numbers, performs all four operations.",
      sampleTestCases: [{ input: "10, 3", output: "Sum: 13\nDifference: 7\nProduct: 30\nQuotient: 3.33" }],
      estimatedTime: 360,
      marks: 5,
      tags: ["Scanner", "calculator"]
    }
  ],
  debuggingQuestions: [
    { id: "CH17-DBG-001", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Identify and fix: Scanner sc = new Scanner(System.in); int x = sc.nextLine();", correctAnswer: "nextLine() returns String. Use nextInt() for integers.", explanation: "nextLine() returns a String, and a String cannot be assigned to an int (incompatible types). Use nextInt() for an integer.", hint: "What does nextLine return?", estimatedTime: 10, marks: 1, tags: ["type mismatch"] },
    { id: "CH17-DBG-002", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Identify and fix: the program should print the name the user types, but it prints nothing.\nScanner sc = new Scanner(System.in);\nint age = sc.nextInt();\nString name = sc.nextLine();\nSystem.out.println(name);\n// Input (two lines):\n// 15\n// Riya", correctAnswer: "Add sc.nextLine(); after nextInt() to consume the leftover line break before reading the name.", explanation: "nextInt() leaves the Enter key press in the buffer, so nextLine() returns an empty string. Consuming it with an extra sc.nextLine() fixes the problem.", hint: "What is still in the buffer after nextInt()?", estimatedTime: 15, marks: 2, tags: ["newline", "buffer"] },
    { id: "CH17-DBG-003", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "BufferedReader", question: "Identify and fix: BufferedReader br = new BufferedReader(new InputStreamReader(System.in)); String s = br.readLine();", correctAnswer: "Add throws IOException or wrap in try-catch.", explanation: "readLine() declares IOException, a checked exception. Add throws IOException to main or wrap the call in try-catch.", hint: "What exception does readLine throw?", estimatedTime: 15, marks: 2, tags: ["IOException"] }
  ],
  caseBasedQuestions: [
    { id: "CH17-CBQ-001", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "A student registration system needs to:\na) Read student name, age, and marks.\nb) Validate that age is positive.\nc) Calculate total and average.\nd) Display a formatted report.", correctAnswer: "Use Scanner for input. Validate age > 0. Calculate total/average. Use printf for formatted output.", hint: "How do you format output in Java?", estimatedTime: 60, marks: 5, tags: ["Scanner", "registration"] },
    { id: "CH17-CBQ-002", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "BufferedReader", question: "A text analysis tool needs to:\na) Read a paragraph from the user.\nb) Count the number of words.\nc) Count the number of characters.\nd) Find the longest word.", correctAnswer: "Use BufferedReader to read paragraph. Split by spaces for word count. Use length() for character count. Iterate to find longest word.", hint: "How do you split a string into words?", estimatedTime: 75, marks: 5, tags: ["BufferedReader", "text analysis"] }
  ],
  vivaQuestions: [
    {
      id: "CH17-VIV-001",
      question: "What is the difference between next() and nextLine() when using Scanner?",
      sampleAnswer: "next() reads the next token up to whitespace. nextLine() returns the remaining text on the current line up to the line separator.",
      explanation: "After nextInt(), a following nextLine() may consume the leftover newline; an extra nextLine() is commonly used to move to the next full line.",
      hint: "One reads a token; the other reads a complete line."
      },
    { id: "CH17-VIV-002", difficulty: "easy", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "What is the difference between next() and nextLine()?", sampleAnswer: "next() reads a single word (until whitespace). nextLine() reads an entire line (until Enter).", estimatedTime: 15, marks: 2, tags: ["next", "nextLine", "difference"] },
    { id: "CH17-VIV-003", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "BufferedReader", question: "What is the difference between Scanner and BufferedReader?", sampleAnswer: "Scanner is easier to use but slower. BufferedReader is faster but requires exception handling. Scanner has built-in parsing methods; BufferedReader requires manual parsing.", estimatedTime: 20, marks: 2, tags: ["Scanner", "BufferedReader", "difference"] },
    { id: "CH17-VIV-004", difficulty: "medium", chapter: "Input/Output", chapterId: 17, topic: "System.out", question: "What is the difference between print() and println()?", sampleAnswer: "print() prints text without a newline. println() prints text and adds a newline at the end.", estimatedTime: 15, marks: 2, tags: ["print", "println", "difference"] },
    { id: "CH17-VIV-005", difficulty: "hard", chapter: "Input/Output", chapterId: 17, topic: "Scanner", question: "Why should you close a Scanner after use?", sampleAnswer: "Closing a Scanner frees the underlying input stream and resources. Not closing can lead to resource leaks. Use sc.close() in a finally block or try-with-resources.", estimatedTime: 25, marks: 3, tags: ["Scanner", "close", "resources"] }
  ]
};

export default chapter17;