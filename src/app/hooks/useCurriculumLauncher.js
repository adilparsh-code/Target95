"use client";

import { usePersonalization } from "./usePersonalization";
import { curriculumClasses, getSubjectsForBoardClass } from "../lib/curriculumLauncher";

const DEFAULT_BOARD = "cisce";
const DEFAULT_CLASS_ID = "icse-class-10";

/**
 * Board -> class -> subject selection for the homepage launcher.
 * A first-time visitor has no saved choice yet, so the displayed defaults are derived here
 * and persisted on the first interaction (setSubject ignores subjects until a board and
 * class exist).
 */
export function useCurriculumLauncher() {
  const { board, class: savedClass, subject, setBoard, setClass, setSubject } = usePersonalization();

  const activeBoard = board || DEFAULT_BOARD;
  const classOptions = curriculumClasses[activeBoard];
  const selectedClassId = savedClass?.id || DEFAULT_CLASS_ID;
  const currentClass = classOptions.find((item) => item.id === selectedClassId) || classOptions[0];
  const subjectOptions = getSubjectsForBoardClass(activeBoard, currentClass.id);
  const selectedSubjectId =
    subject && subjectOptions.some((item) => item.id === subject) ? subject : subjectOptions[0]?.id;
  const activeSubject = subjectOptions.find((item) => item.id === selectedSubjectId) || subjectOptions[0];

  const chooseBoard = (boardId) => {
    setBoard(boardId);
    setClass(null);
    setSubject(null);
  };

  const chooseClass = (classOption) => {
    setClass({ id: classOption.id, title: classOption.title });
    setSubject(null);
  };

  const chooseSubject = (subjectId) => {
    if (!board) setBoard(activeBoard);
    if (!savedClass?.id) setClass({ id: currentClass.id, title: currentClass.title });
    setSubject(subjectId);
  };

  return {
    activeBoard,
    classOptions,
    currentClass,
    subjectOptions,
    selectedSubjectId,
    activeSubject,
    chooseBoard,
    chooseClass,
    chooseSubject,
  };
}
