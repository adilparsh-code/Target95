const chapter19 = {
  id: 19,
  title: "OOP Concepts Overview",
  slug: "oop-concepts",
  description: "Comprehensive review of OOP principles: Encapsulation, Inheritance, Polymorphism, and Abstraction.",
  topics: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction", "OOP Principles"],
  mcqs: [
    {
      id: "CH19-MCQ-001",
      difficulty: "easy",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "OOP Principles",
      question: "Which is NOT one of the four pillars of OOP?",
      options: ["A) Encapsulation", "B) Inheritance", "C) Polymorphism", "D) Compilation"],
      correctAnswer: "D",
      explanation: "The four pillars are Encapsulation, Inheritance, Polymorphism and Abstraction.",
      hint: "Recall the four pillars.",
      estimatedTime: 15,
      marks: 1,
      tags: ["oop", "pillars"]
    },
    {
      id: "CH19-MCQ-002",
      difficulty: "easy",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Encapsulation",
      question: "Which concept restricts direct access to an object's internal data?",
      options: ["A) Inheritance", "B) Encapsulation", "C) Polymorphism", "D) Compilation"],
      correctAnswer: "B",
      explanation: "Encapsulation protects internal state by controlling access to class members.",
      hint: "Think data hiding.",
      estimatedTime: 15,
      marks: 1,
      tags: ["encapsulation"]
    },
    {
      id: "CH19-MCQ-003",
      difficulty: "medium",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Inheritance",
      question: "Which relationship is represented by inheritance?",
      options: ["A) HAS-A", "B) USES-A", "C) IS-A", "D) PART-OF"],
      correctAnswer: "C",
      explanation: "Inheritance represents an IS-A relationship between a subclass and superclass.",
      hint: "Dog is an Animal.",
      estimatedTime: 15,
      marks: 1,
      tags: ["inheritance", "is-a"]
    },
    {
      id: "CH19-MCQ-004",
      difficulty: "medium",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Polymorphism",
      question: "Method overriding is an example of which concept?",
      options: ["A) Encapsulation", "B) Abstraction", "C) Polymorphism", "D) Compilation"],
      correctAnswer: "C",
      explanation: "Overriding enables runtime polymorphism.",
      hint: "One interface, different behaviour.",
      estimatedTime: 15,
      marks: 1,
      tags: ["polymorphism", "overriding"]
    },
    {
      id: "CH19-MCQ-005",
      difficulty: "medium",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Abstraction",
      question: "What does abstraction primarily hide?",
      options: ["A) Implementation details", "B) All objects", "C) Class names", "D) Source files"],
      correctAnswer: "A",
      explanation: "Abstraction exposes essential behaviour while hiding unnecessary implementation details.",
      hint: "Focus on what, not how.",
      estimatedTime: 15,
      marks: 1,
      tags: ["abstraction"]
    },
    {
      id: "CH19-MCQ-006", difficulty: "medium", chapter: "OOP Concepts Overview", chapterId: 19, topic: "Encapsulation",
      question: "Which access modifier is commonly used to hide an instance variable from direct outside access?",
      options: ["A) public", "B) private", "C) protected", "D) static"], correctAnswer: "B",
      explanation: "A private field can be accessed directly only within its declaring class; controlled access can be provided through methods.", hint: "Think about data hiding.", estimatedTime: 15, marks: 1, tags: ["encapsulation", "private"]
    },
    {
      id: "CH19-MCQ-007", difficulty: "easy", chapter: "OOP Concepts Overview", chapterId: 19, topic: "Abstraction",
      question: "Which Java construct can declare abstract methods?",
      options: ["A) Abstract class", "B) Constructor", "C) Package", "D) Object"], correctAnswer: "A",
      explanation: "An abstract class can declare abstract methods that concrete subclasses must implement.", hint: "It cannot be instantiated directly.", estimatedTime: 15, marks: 1, tags: ["abstraction", "abstract class"]
    },
    {
      id: "CH19-MCQ-008", difficulty: "medium", chapter: "OOP Concepts Overview", chapterId: 19, topic: "Polymorphism",
      question: "Which binding is associated with an overridden instance method call?",
      options: ["A) Compile-time only", "B) Runtime", "C) Link-time only", "D) No binding"], correctAnswer: "B",
      explanation: "The implementation selected for an overridden instance method depends on the actual object at runtime.", hint: "The object type matters.", estimatedTime: 15, marks: 1, tags: ["polymorphism", "runtime"]
    },
    {
      id: "CH19-MCQ-009", difficulty: "medium", chapter: "OOP Concepts Overview", chapterId: 19, topic: "Encapsulation",
      question: "Which method pair is commonly used to provide controlled access to a private field?",
      options: ["A) main() and start()", "B) get() and set()", "C) print() and scan()", "D) run() and stop()"], correctAnswer: "B",
      explanation: "Getter and setter methods allow a class to expose controlled reading and updating of private data.", hint: "One reads; the other updates.", estimatedTime: 15, marks: 1, tags: ["getter", "setter"]
    },
    {
      id: "CH19-MCQ-010", difficulty: "hard", chapter: "OOP Concepts Overview", chapterId: 19, topic: "Inheritance",
      question: "If class B extends class A, which statement is correct?",
      options: ["A) A is the subclass", "B) B is the superclass", "C) B is the subclass of A", "D) A and B must be unrelated"], correctAnswer: "C",
      explanation: "The class after extends is the superclass; the class being declared is the subclass.", hint: "Read the extends declaration from left to right.", estimatedTime: 15, marks: 1, tags: ["inheritance", "subclass"]
    },  ],
  assertionReasons: [
    {
      id: "CH19-AR-001",
      difficulty: "medium",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Encapsulation",
      question: "Assertion (A): Encapsulation improves data security.\nReason (R): It can restrict direct access to fields.",
      options: [
        "A) Both A and R are true, and R is the correct explanation of A",
        "B) Both A and R are true, but R is NOT the correct explanation of A",
        "C) A is true, but R is false",
        "D) A is false, but R is true"
      ],
      correctAnswer: "A",
      explanation: "Access control supports the protection of object state.",
      hint: "Consider private fields.",
      estimatedTime: 20,
      marks: 2,
      tags: ["encapsulation"]
    }
  ],
  trueFalse: [
    {
      id: "CH19-TF-001",
      difficulty: "easy",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Inheritance",
      question: "Inheritance creates an IS-A relationship.",
      correctAnswer: "True",
      explanation: "A subclass is a specialized form of its superclass.",
      hint: "Dog IS-A Animal.",
      estimatedTime: 10,
      marks: 1,
      tags: ["inheritance"]
    },
    {
      id: "CH19-TF-002",
      difficulty: "easy",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Polymorphism",
      question: "Polymorphism means one form only.",
      correctAnswer: "False",
      explanation: "Polymorphism means many forms.",
      hint: "Poly means many.",
      estimatedTime: 10,
      marks: 1,
      tags: ["polymorphism"]
    }
  ],
  fillBlanks: [
    {
      id: "CH19-FIB-001",
      difficulty: "easy",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "OOP Principles",
      question: "The four pillars include Encapsulation, Inheritance, Polymorphism and ________.",
      correctAnswer: "Abstraction",
      explanation: "The four pillars of OOP are encapsulation, inheritance, polymorphism and abstraction. Abstraction shows only essential features and hides the implementation details.",
      hint: "It starts with A.",
      estimatedTime: 10,
      marks: 1,
      tags: ["abstraction"]
    },
    {
      id: "CH19-FIB-002",
      difficulty: "easy",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Inheritance",
      question: "Inheritance represents an ________ relationship.",
      correctAnswer: "IS-A",
      explanation: "Inheritance models an IS-A relationship: a Dog is an Animal, so Dog extends Animal.",
      hint: "Dog is an Animal.",
      estimatedTime: 10,
      marks: 1,
      tags: ["inheritance"]
    }
  ],
  outputQuestions: [
    {
      id: "CH19-OUT-001",
      difficulty: "easy",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "OOP Principles",
      question: 'Output?\nclass A { void show() { System.out.println("A"); } }\nclass B extends A { void show() { System.out.println("B"); } }\npublic class Test { public static void main(String[] args) { A a = new B(); a.show(); } }',
      correctAnswer: "B",
      explanation: "Runtime polymorphism: A reference, B object. B's show() is called.",
      hint: "Which show() is called at runtime?",
      estimatedTime: 15,
      marks: 1,
      tags: ["polymorphism", "overriding"]
    },
    {
      id: "CH19-OUT-002",
      difficulty: "medium",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Inheritance",
      question: 'Output?\nclass A { int x = 10; }\nclass B extends A { int x = 20; void show() { System.out.println(x + " " + super.x); } }\nclass Test { public static void main(String[] args) { new B().show(); } }',
      correctAnswer: "20 10",
      explanation: "x refers to B's field while super.x refers to A's field.",
      hint: "What does super.x mean?",
      estimatedTime: 20,
      marks: 2,
      tags: ["inheritance", "super"]
    }
  ],
  errorFinding: [],
  programmingQuestions: [
    {
      id: "CH19-PRQ-001",
      difficulty: "medium",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Encapsulation",
      question: "Write a Java program containing a Student class with private name and marks fields, a constructor, and public getter and setter methods. In main(), create one student, update the marks, and display the details.",
      input: "No keyboard input is required. Use sample values such as Aisha and 88.",
      output: "Name: Aisha\nMarks: 88",
      solution: `class Student {
    private String name;
    private int marks;

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }

    public int getMarks() {
        return marks;
    }

    public void setMarks(int marks) {
        if (marks >= 0 && marks <= 100) {
            this.marks = marks;
        }
    }
}

public class Test {
    public static void main(String[] args) {
        Student s = new Student("Aisha", 75);
        s.setMarks(88);
        System.out.println("Name: " + s.getName());
        System.out.println("Marks: " + s.getMarks());
    }
}`,
      explanation: "The fields are private and are accessed through public methods. The setter also validates that marks remain between 0 and 100.",
      hint: "Use this.name and this.marks in the constructor. Keep the fields private.",
      estimatedTime: 35,
      marks: 5,
      tags: ["encapsulation", "classes", "getter", "setter"]
    },
    {
      id: "CH19-PRQ-002",
      difficulty: "hard",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Polymorphism",
      question: "Write a Java program with an abstract Shape class declaring area(). Create Circle and Rectangle subclasses that override area(). Store both objects in Shape references and display their areas.",
      input: "No keyboard input is required. Use a circle radius of 2 and a rectangle of length 4 and breadth 3.",
      output: "Circle area: 12.56\nRectangle area: 12.0",
      solution: `abstract class Shape {
    abstract double area();
}

class Circle extends Shape {
    private double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    double area() {
        return 3.14 * radius * radius;
    }
}

class Rectangle extends Shape {
    private double length;
    private double breadth;

    Rectangle(double length, double breadth) {
        this.length = length;
        this.breadth = breadth;
    }

    double area() {
        return length * breadth;
    }
}

public class Test {
    public static void main(String[] args) {
        Shape s1 = new Circle(2);
        Shape s2 = new Rectangle(4, 3);
        System.out.println("Circle area: " + s1.area());
        System.out.println("Rectangle area: " + s2.area());
    }
}`,
      explanation: "Shape provides an abstract contract. The subclasses implement area(). Calls made through Shape references are dispatched to the actual object's overridden method at runtime.",
      hint: "Declare area() abstract in Shape and override it in both subclasses.",
      estimatedTime: 45,
      marks: 5,
      tags: ["abstraction", "inheritance", "polymorphism", "overriding"]
    }
  ],
  debuggingQuestions: [],
  caseBasedQuestions: [],
  vivaQuestions: [
    {
      id: "CH19-VIVA-001",
      difficulty: "medium",
      chapter: "OOP Concepts Overview",
      chapterId: 19,
      topic: "Abstraction",
      question: "Why is abstraction useful when designing a class hierarchy?",
      correctAnswer: "Abstraction exposes essential behaviour while hiding implementation details. An abstract class can define a common contract and leave selected method implementations to concrete subclasses.",
      explanation: "A Shape abstract class may declare area(); Circle and Rectangle provide their own area() implementations.",
      hint: "Think about what a class exposes and what it hides.",
      estimatedTime: 20,
      marks: 2,
      tags: ["abstraction", "abstract class", "design"]
    }
  ]
};

export default chapter19;
