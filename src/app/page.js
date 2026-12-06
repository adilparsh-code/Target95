import { Metadata } from "next";
import StitchHomeHub from "./StitchHomeHub";
import { getOtherSubjectGroups } from "@/lib/boardprepCurriculum.mjs";
import { getQuestionBankQuestions } from "@/lib/questionBank";

export const metadata = {
  title: "Target95+ - Master CISCE & CBSE Computer Science with AI",
  description: "Prepare for CISCE (ICSE & ISC) and CBSE Computer Science board exams with AI-powered learning. Practice board-style questions, solve Python programs, and score 95+ with our comprehensive platform.",
  keywords: "CISCE computer science, ICSE computer science, ISC computer science, CBSE computer science, board exam preparation, AI learning, Python programming, board-style practice questions, CISCE study material, CBSE study material",
  openGraph: {
    title: "Target95+ - Master CISCE & CBSE Computer Science with AI",
    description: "Prepare for CISCE (ICSE & ISC) and CBSE Computer Science board exams with AI-powered learning. Score 95+ with our comprehensive platform.",
    type: "website",
    locale: "en_IN",
    siteName: "Target95+",
  },
  twitter: {
    card: "summary_large_image",
    title: "Target95+ - Master CISCE & CBSE Computer Science with AI",
    description: "Prepare for CISCE (ICSE & ISC) and CBSE Computer Science board exams with AI-powered learning.",
  },
};

export default function Home() {
  const otherSubjectGroups = getOtherSubjectGroups();
  // Round down to the nearest ten so the headline never overstates the bank.
  const questionCount = Math.floor(getQuestionBankQuestions().length / 10) * 10;
  return (
    <div className="stitch-page relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-200/25 blur-3xl" />
        <div className="absolute -right-32 top-32 h-96 w-96 rounded-full bg-indigo-200/25 blur-3xl" />
        <div className="absolute left-1/2 top-0 h-px w-[min(80vw,1000px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-300/50 to-transparent" />
      </div>
      <StitchHomeHub otherSubjectGroups={otherSubjectGroups} questionCount={questionCount} />
    </div>
  );
}
