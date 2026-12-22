'use client';

import { useState } from 'react';
import MathText from './MathText';

const TYPE_LABELS = {
  mcq: 'Multiple choice',
  'fill-blank': 'Fill in the blank',
  short: 'Short answer',
  long: 'Long answer',
  analytical: 'Analytical',
  hots: 'Higher order thinking',
  transformation: 'Transformation',
  extract: 'Extraction',
};

const DIFFICULTY_STYLES = {
  easy: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  medium: 'bg-amber-50 text-amber-700 ring-amber-200',
  hard: 'bg-rose-50 text-rose-700 ring-rose-200',
};

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

// One practice question, used at the foot of every BoardPrep chapter page.
// MCQs can be attempted: the student picks an option, checks it and sees the
// explanation. Other question types show the model answer on request.
export default function PracticeCard({ question, number }) {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);

  if (!question) return null;

  const typeLabel = TYPE_LABELS[question.type] || question.type;
  const difficultyStyle = DIFFICULTY_STYLES[question.difficulty] || DIFFICULTY_STYLES.medium;
  const isMcq = question.type === 'mcq' && question.options?.length > 0;
  const isCorrect = checked && selected === question.correctIndex;

  return (
    <article className="rounded-xl border border-slate-200 p-4">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
          Q{number}. {typeLabel}
        </span>
        <span className={`rounded-full px-2.5 py-1 ring-1 ${difficultyStyle}`}>{question.difficulty}</span>
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-800">{question.marks} mark{question.marks === 1 ? '' : 's'}</span>
      </div>
      <p className="mt-3 font-semibold"><MathText>{question.prompt}</MathText></p>

      {isMcq ? (
        <div className="mt-3">
          <fieldset>
            <legend className="sr-only">Choose one answer</legend>
            <div className="space-y-2">
              {question.options.map((option, index) => {
                const isChosen = selected === index;
                const showCorrect = checked && index === question.correctIndex;
                const showWrong = checked && isChosen && index !== question.correctIndex;
                return (
                  <label
                    key={`${option}-${index}`}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm ${
                      showCorrect
                        ? 'border-emerald-300 bg-emerald-50'
                        : showWrong
                          ? 'border-rose-300 bg-rose-50'
                          : isChosen
                            ? 'border-blue-300 bg-blue-50'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={index}
                      checked={isChosen}
                      disabled={checked}
                      onChange={() => setSelected(index)}
                      className="mt-0.5 h-4 w-4 accent-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 disabled:cursor-not-allowed"
                    />
                    <span>
                      <span className="mr-2 font-semibold text-slate-500">{OPTION_LABELS[index] || index + 1}.</span>
                      <MathText>{option}</MathText>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            {!checked ? (
              <button
                type="button"
                onClick={() => setChecked(true)}
                disabled={selected === null}
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Check answer
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setChecked(false);
                  setSelected(null);
                }}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Try again
              </button>
            )}
            {checked && (
              <p className={`text-sm font-semibold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`} role="status">
                {isCorrect ? 'Correct.' : `Not quite. The correct answer is ${OPTION_LABELS[question.correctIndex] || question.correctIndex + 1}.`}
              </p>
            )}
          </div>

          {checked && (
            <div className="mt-3 rounded-lg bg-slate-50 p-3">
              <p className="font-medium"><MathText>{question.answer}</MathText></p>
              <p className="mt-2 text-sm text-slate-600"><MathText>{question.explanation}</MathText></p>
              {question.commonMistake && (
                <p className="mt-2 text-sm text-amber-800">
                  <span className="font-semibold">Common mistake: </span>
                  <MathText>{question.commonMistake}</MathText>
                </p>
              )}
            </div>
          )}
        </div>
      ) : (
        <details className="mt-3">
          <summary className="cursor-pointer font-medium text-blue-700">Show answer</summary>
          <p className="mt-2"><MathText>{question.answer}</MathText></p>
          <p className="mt-2 text-sm text-slate-600"><MathText>{question.explanation}</MathText></p>
          {question.commonMistake && (
            <p className="mt-2 text-sm text-amber-800">
              <span className="font-semibold">Common mistake: </span>
              <MathText>{question.commonMistake}</MathText>
            </p>
          )}
        </details>
      )}
    </article>
  );
}
