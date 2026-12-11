const chapter20 = {
  id: 20,
  title: "Disruptive Technologies",
  slug: "disruptive-technologies",
  description: "ICSE Class X learning and practice on AI, machine learning, cloud computing, IoT, big data, cybersecurity, applications and ethical impact.",

  mcqs: [
    { id: "CH20-MCQ-001", difficulty: "easy", chapter: "Disruptive Technologies", chapterId: 20, topic: "Artificial Intelligence", question: "Which statement best describes Artificial Intelligence (AI)?", options: ["A) Enabling computers to perform tasks that normally require human intelligence", "B) Storing files only on a local disk", "C) Increasing the physical size of a computer", "D) Replacing every computer network with the Internet"], correctAnswer: "A", explanation: "AI refers to computer systems performing tasks such as learning, reasoning, perception or decision-making that normally require human intelligence.", marks: 1, estimatedTime: 15, tags: ["AI", "concept"] },
    { id: "CH20-MCQ-002", difficulty: "easy", chapter: "Disruptive Technologies", chapterId: 20, topic: "Machine Learning", question: "Machine Learning is best described as a technique in which computers:", options: ["A) Learn patterns from data to make predictions or decisions", "B) Always follow only hard-coded output statements", "C) Work without any input data", "D) Convert every program into hardware"], correctAnswer: "A", explanation: "Machine learning uses data and algorithms to learn patterns and improve predictions or decisions without every rule being explicitly programmed.", marks: 1, estimatedTime: 15, tags: ["machine learning", "AI"] },
    { id: "CH20-MCQ-003", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "Cloud Computing", question: "Which is a major advantage of cloud computing?", options: ["A) Resources can be accessed over a network on demand", "B) It removes the need for all passwords", "C) It guarantees that data can never be lost", "D) It works only without an Internet connection"], correctAnswer: "A", explanation: "Cloud computing provides on-demand access to computing resources such as storage and processing through a network. It does not guarantee zero data loss.", marks: 1, estimatedTime: 15, tags: ["cloud", "computing"] },
    { id: "CH20-MCQ-004", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "IoT", question: "What is the Internet of Things (IoT)?", options: ["A) A collection of unrelated websites", "B) A network of physical devices that collect and exchange data", "C) A programming language for mobile phones", "D) A type of computer virus"], correctAnswer: "B", explanation: "IoT connects physical devices, sensors and systems so that they can collect, communicate and sometimes act on data.", marks: 1, estimatedTime: 15, tags: ["IoT", "sensors"] },
    { id: "CH20-MCQ-005", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "Big Data", question: "Which characteristic is commonly associated with Big Data?", options: ["A) Very small data sets only", "B) Data that can never be analysed", "C) Data stored only on paper", "D) Large, complex and rapidly generated data"], correctAnswer: "D", explanation: "Big Data involves data sets whose volume, velocity and/or variety can make conventional processing difficult.", marks: 1, estimatedTime: 15, tags: ["big data", "data"] },
    { id: "CH20-MCQ-006", difficulty: "hard", chapter: "Disruptive Technologies", chapterId: 20, topic: "Cybersecurity", question: "Which practice provides the strongest basic protection against account takeover?", options: ["A) Reusing one password everywhere", "B) Sharing an OTP with a caller", "C) Using a unique strong password and multi-factor authentication", "D) Saving passwords in a public document"], correctAnswer: "C", explanation: "Unique strong passwords reduce password-reuse risk, while multi-factor authentication adds another verification factor. OTPs should never be shared.", marks: 1, estimatedTime: 20, tags: ["cybersecurity", "MFA", "password"] },
    { id: "CH20-MCQ-007", difficulty: "hard", chapter: "Disruptive Technologies", chapterId: 20, topic: "Ethics", question: "An AI system produces systematically unfair results for one group because its training data is unbalanced. This is an example of:", options: ["A) Algorithmic or data bias", "B) Cloud storage", "C) Encryption", "D) Compression"], correctAnswer: "A", explanation: "Biased training data or design can cause an AI system to produce systematically unfair outcomes. This is a key ethical concern in AI.", marks: 1, estimatedTime: 20, tags: ["AI ethics", "bias"] },
    { id: "CH20-MCQ-008", difficulty: "hard", chapter: "Disruptive Technologies", chapterId: 20, topic: "Cybersecurity", question: "A message creates urgency and asks a student to click a link and enter a password. What is the safest response?", options: ["A) Click quickly before the link expires", "B) Reply with the password", "C) Verify the request independently and avoid the suspicious link", "D) Forward the message to classmates"], correctAnswer: "C", explanation: "Urgency, credential requests and suspicious links are common phishing indicators. Verify through an independent trusted channel instead of using the supplied link.", marks: 1, estimatedTime: 20, tags: ["phishing", "cyber safety"] },
    { id: "CH20-MCQ-009", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "AI", question: "Which task is a suitable example of natural language processing?", options: ["A) Translating a sentence between languages", "B) Increasing monitor brightness", "C) Formatting a hard disk", "D) Charging a battery"], correctAnswer: "A", explanation: "Natural language processing enables computers to analyse, understand or generate human language.", marks: 1, estimatedTime: 15, tags: ["NLP", "AI"] },
    { id: "CH20-MCQ-010", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "Cloud Computing", question: "Which cloud service model provides a ready-to-use application over the Internet?", options: ["A) IaaS", "B) SaaS", "C) LAN", "D) BIOS"], correctAnswer: "B", explanation: "Software as a Service provides access to a provider-managed application, usually through a browser or app.", marks: 1, estimatedTime: 15, tags: ["SaaS", "cloud"] },
    { id: "CH20-MCQ-011", difficulty: "hard", chapter: "Disruptive Technologies", chapterId: 20, topic: "Cybersecurity", question: "Why is encryption used when sensitive data is transmitted?", options: ["A) To make the data larger", "B) To convert data into a protected form readable with the appropriate key", "C) To remove the need for authentication", "D) To publish the data publicly"], correctAnswer: "B", explanation: "Encryption protects confidentiality by making data unintelligible without the appropriate decryption key.", marks: 1, estimatedTime: 20, tags: ["encryption", "security"] },
    { id: "CH20-MCQ-012", difficulty: "hard", chapter: "Disruptive Technologies", chapterId: 20, topic: "Big Data", question: "In Big Data, what does velocity describe?", options: ["A) The speed at which data is generated and processed", "B) The colour of stored data", "C) The number of passwords", "D) The physical size of a server"], correctAnswer: "A", explanation: "Velocity refers to the rate at which data is produced, received and processed.", marks: 1, estimatedTime: 20, tags: ["big data", "velocity"] },  ],
  trueFalse: [
    { id: "CH20-TF-001", difficulty: "easy", chapter: "Disruptive Technologies", chapterId: 20, topic: "AI", question: "Artificial Intelligence and Machine Learning mean exactly the same thing.", correctAnswer: "False", explanation: "Machine learning is one approach within the broader field of AI; AI also includes other techniques.", marks: 1, estimatedTime: 10 },
    { id: "CH20-TF-002", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "Cloud", question: "Cloud computing means that a user can access computing resources remotely through a network.", correctAnswer: "True", explanation: "Remote, on-demand access to computing resources is a central characteristic of cloud computing.", marks: 1, estimatedTime: 10 },
    { id: "CH20-TF-003", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "Cybersecurity", question: "A legitimate organisation will always ask you to share your OTP over the phone.", correctAnswer: "False", explanation: "OTP codes are authentication secrets and should not be shared with callers or messages claiming to be support staff.", marks: 1, estimatedTime: 10 }
  ],

  caseBasedQuestions: [
    { id: "CH20-CB-001", difficulty: "hard", chapter: "Disruptive Technologies", chapterId: 20, topic: "IoT and Cloud", question: "A smart classroom uses temperature sensors connected to a gateway. The readings are sent to a cloud dashboard for analysis. Identify the IoT components and explain one benefit and one risk of this system.", answer: "The sensors and connected gateway/devices form the IoT layer; the cloud dashboard provides remote storage/processing and visualisation. A benefit is remote monitoring and automated analysis. A risk is unauthorised access or exposure of collected data if the system is insecure.", marks: 4, estimatedTime: 35, tags: ["IoT", "cloud", "case study"] },
    { id: "CH20-CB-002", difficulty: "hard", chapter: "Disruptive Technologies", chapterId: 20, topic: "AI Ethics", question: "A school uses an AI system to recommend students for a programme, but the training data contains historical bias. State two concerns and two safeguards.", answer: "Concerns include unfair outcomes and reduced trust/transparency. Safeguards include representative training data, bias testing, human review of important decisions and periodic monitoring of outcomes.", marks: 4, estimatedTime: 35, tags: ["AI", "ethics", "bias"] }
  ],

  programmingQuestions: [
    {
      id: "CH20-PRQ-001",
      difficulty: "medium",
      chapter: "Disruptive Technologies",
      chapterId: 20,
      topic: "Artificial Intelligence",
      question: "Write a Java program that reads three subject marks using Scanner, calculates their average, and prints whether the student has met an average score of 50 or more. Use the sample input shown.",
      input: "70 60 50",
      output: "Average: 60.0\nEligible: Yes",
      solution: `import java.util.Scanner;

public class StudentAverage {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m1 = sc.nextInt();
        int m2 = sc.nextInt();
        int m3 = sc.nextInt();

        double average = (m1 + m2 + m3) / 3.0;
        System.out.println("Average: " + average);
        if (average >= 50) {
            System.out.println("Eligible: Yes");
        } else {
            System.out.println("Eligible: No");
        }
        sc.close();
    }
}`,
      explanation: "The program reads three numeric values, computes the mean using 3.0 to avoid integer division, and applies a simple decision rule.",
      hint: "Use Scanner, divide by 3.0, and compare the average with 50.",
      estimatedTime: 35,
      marks: 5,
      tags: ["Java", "Scanner", "decision making", "data"]
    },
    {
      id: "CH20-PRQ-002",
      difficulty: "hard",
      chapter: "Disruptive Technologies",
      chapterId: 20,
      topic: "Internet of Things",
      question: "A smart classroom sensor records temperature readings. Write a Java program that accepts five readings, calculates the average, and prints an alert when the average temperature is above 30°C.",
      input: "29 31 32 28 30",
      output: "Average temperature: 30.0\nAlert: No",
      solution: `import java.util.Scanner;

public class TemperatureMonitor {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double total = 0;

        for (int i = 1; i <= 5; i++) {
            total += sc.nextDouble();
        }

        double average = total / 5;
        System.out.println("Average temperature: " + average);
        if (average > 30) {
            System.out.println("Alert: Yes");
        } else {
            System.out.println("Alert: No");
        }
        sc.close();
    }
}`,
      explanation: "The loop collects five sensor readings and computes their mean. The alert condition is strictly greater than 30, so an average of exactly 30 does not trigger it.",
      hint: "Use a for loop to add five readings and compare the average with 30.",
      estimatedTime: 40,
      marks: 5,
      tags: ["IoT", "sensor", "loop", "average"]
    }
  ],
  outputQuestions: [],
  errorFinding: [],
  debuggingQuestions: [],
  fillBlanks: [],
  assertionReasons: [],
  vivaQuestions: [
    { id: "CH20-VIVA-001", difficulty: "easy", chapter: "Disruptive Technologies", chapterId: 20, topic: "Artificial Intelligence", question: "What is Artificial Intelligence?", correctAnswer: "AI is the field of building computer systems that perform tasks normally requiring human intelligence, such as learning, reasoning, perception and decision-making.", explanation: "AI is the broad field; machine learning is one approach within it.", marks: 2, estimatedTime: 10, tags: ["AI", "definition"] },
    { id: "CH20-VIVA-002", difficulty: "easy", chapter: "Disruptive Technologies", chapterId: 20, topic: "Machine Learning", question: "How is machine learning different from ordinary programming?", correctAnswer: "A normal program follows rules written by a programmer, while a machine-learning model learns patterns from data and uses them to make predictions or decisions.", explanation: "The rules emerge from data instead of being coded line by line.", marks: 2, estimatedTime: 10, tags: ["machine learning", "data"] },
    { id: "CH20-VIVA-003", difficulty: "easy", chapter: "Disruptive Technologies", chapterId: 20, topic: "Cloud Computing", question: "What is cloud computing?", correctAnswer: "Cloud computing is the on-demand delivery of computing resources such as storage, processing and software over a network instead of owning them locally.", explanation: "Access is network-based and usually pay-as-you-use.", marks: 2, estimatedTime: 10, tags: ["cloud", "definition"] },
    { id: "CH20-VIVA-004", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "Internet of Things", question: "What is the Internet of Things (IoT)? Give one example.", correctAnswer: "IoT is a network of physical devices with sensors that collect and exchange data. Example: temperature sensors in a smart classroom sending readings to a cloud dashboard.", explanation: "Sensors collect data, connected devices share it, and systems may act on it.", marks: 2, estimatedTime: 12, tags: ["IoT", "sensors"] },
    { id: "CH20-VIVA-005", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "Big Data", question: "What is Big Data?", correctAnswer: "Big Data refers to data sets whose volume, velocity or variety is large enough that ordinary tools struggle to store or process them efficiently.", explanation: "Volume, velocity and variety are the three usual characteristics.", marks: 2, estimatedTime: 12, tags: ["big data", "volume"] },
    { id: "CH20-VIVA-006", difficulty: "medium", chapter: "Disruptive Technologies", chapterId: 20, topic: "Cybersecurity", question: "Why should you never share an OTP with a caller?", correctAnswer: "An OTP is an authentication secret. Anyone who has it can complete a login, so it must never be read out or forwarded, even to someone claiming to be support staff.", explanation: "Real organisations never ask a customer to disclose an OTP.", marks: 2, estimatedTime: 12, tags: ["cybersecurity", "OTP"] },
    { id: "CH20-VIVA-007", difficulty: "hard", chapter: "Disruptive Technologies", chapterId: 20, topic: "Ethics", question: "What is data bias and how can it be reduced?", correctAnswer: "Data bias occurs when training data is unbalanced or unrepresentative, so a model produces systematically unfair results for some groups. It can be reduced with representative data, bias testing, human review and periodic monitoring.", explanation: "Fairness needs both good data and human oversight of decisions.", marks: 3, estimatedTime: 15, tags: ["ethics", "bias", "fairness"] },
    { id: "CH20-VIVA-008", difficulty: "hard", chapter: "Disruptive Technologies", chapterId: 20, topic: "Impact on Society", question: "Give one benefit and one risk of AI in education.", correctAnswer: "Benefit: personalised feedback and instant help that a teacher cannot always provide to every student. Risk: over-reliance on generated answers, unfair outcomes from biased data, or reduced student effort if the tool replaces learning.", explanation: "A balanced answer states both the advantage and the caution.", marks: 3, estimatedTime: 15, tags: ["society", "education", "impact"] }
  ]
};

export default chapter20;
