"use client";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import HomeResumeCard from "./components/HomeResumeCard";
import HomeHero from "./components/home/HomeHero";
import CurriculumLauncher from "./components/home/CurriculumLauncher";
import ChapterDirectory from "./components/home/ChapterDirectory";
import PracticeTools from "./components/home/PracticeTools";
import MoreToLearn from "./components/home/MoreToLearn";
import HomeFaq from "./components/home/HomeFaq";

export default function StitchHomeHub({ otherSubjectGroups = [], questionCount = 0 }) {
  return (
    <div className="stitch-home-hub min-h-screen bg-[#f8f8fc] text-slate-900 dark:bg-[#0b1018] dark:text-slate-100">
      <Navbar />
      <main id="main-content">
        <ErrorBoundary>
          <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-4 sm:px-6 lg:px-8">
            <HomeResumeCard />
            <HomeHero questionCount={questionCount} />
            <CurriculumLauncher />
            <ChapterDirectory />
            <PracticeTools />
            <MoreToLearn otherSubjectGroups={otherSubjectGroups} />
            <HomeFaq />
          </div>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
