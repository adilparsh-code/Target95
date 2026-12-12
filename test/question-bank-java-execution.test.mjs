import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import assert from 'node:assert/strict';
const cases = [{"id":"CH19-PRQ-001","source":"class Student {\n    private String name;\n    private int marks;\n\n    Student(String name, int marks) {\n        this.name = name;\n        this.marks = marks;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public int getMarks() {\n        return marks;\n    }\n\n    public void setMarks(int marks) {\n        if (marks >= 0 && marks <= 100) {\n            this.marks = marks;\n        }\n    }\n}\n\npublic class Test {\n    public static void main(String[] args) {\n        Student s = new Student(\"Aisha\", 75);\n        s.setMarks(88);\n        System.out.println(\"Name: \" + s.getName());\n        System.out.println(\"Marks: \" + s.getMarks());\n    }\n}","output":"Circle area: 12.56\\nRectangle area: 12.0"},{"id":"CH20-PRQ-001","input":"70 60 50","output":"Average: 60.0\\nEligible: Yes","source":"import java.util.Scanner;\n\npublic class StudentAverage {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int m1 = sc.nextInt();\n        int m2 = sc.nextInt();\n        int m3 = sc.nextInt();\n\n        double average = (m1 + m2 + m3) / 3.0;\n        System.out.println(\"Average: \" + average);\n        if (average >= 50) {\n            System.out.println(\"Eligible: Yes\");\n        } else {\n            System.out.println(\"Eligible: No\");\n        }\n        sc.close();\n    }\n}"},{"id":"CH20-PRQ-002","input":"29 31 32 28 30","output":"Average temperature: 30.0\\nAlert: No","source":"import java.util.Scanner;\n\npublic class TemperatureMonitor {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double total = 0;\n\n        for (int i = 1; i <= 5; i++) {\n            total += sc.nextDouble();\n        }\n\n        double average = total / 5;\n        System.out.println(\"Average temperature: \" + average);\n        if (average > 30) {\n            System.out.println(\"Alert: Yes\");\n        } else {\n            System.out.println(\"Alert: No\");\n        }\n        sc.close();\n    }\n}"}];
test('new Chapter 19-20 Java samples compile and match their documented output', () => {
  for (const item of cases) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'target95-java-'));
    try {
      const classMatch = item.source.match(/public\\s+class\\s+(\\w+)/);
      assert.ok(classMatch, item.id + ' must contain one public class');
      fs.writeFileSync(path.join(dir, classMatch[1] + '.java'), item.source);
      execFileSync('javac', [classMatch[1] + '.java'], { cwd: dir, stdio: 'pipe' });
      const actual = execFileSync('java', [classMatch[1]], { cwd: dir, input: item.input || '', encoding: 'utf8' }).trim();
      assert.equal(actual, item.output.replace(/\\n/g, '\\n').trim(), item.id + ' output mismatch');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});
