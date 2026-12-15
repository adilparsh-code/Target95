#!/usr/bin/env node
// One-off repair: align Class X MCQ answer text with the option at correctIndex,
// and fill the empty vocabulary lists in the Class X Language lessons.
import fs from 'node:fs';
import path from 'node:path';

const BASE = path.join(process.cwd(), 'src/app/data/boardprep/content/icse/class-10/english/language');
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const write = (p, v) => fs.writeFileSync(p, JSON.stringify(v, null, 2) + '\n');

const VOCABULARY = {
  'composition/composition-writing.json': [
    { word: 'coherence', meaning: 'the quality of holding together as one clear whole', context: 'Coherence depends on paragraph order and linking words.' },
    { word: 'mode', meaning: 'the kind of writing a task asks for, such as narrative or argumentative', context: 'Choose the mode from the wording of the topic.' },
    { word: 'topic sentence', meaning: 'the sentence that states the main idea of a paragraph', context: 'A topic sentence guides the reader through the composition.' },
    { word: 'relevance', meaning: 'the quality of being connected to the question asked', context: 'Relevance is checked before vocabulary is considered.' },
    { word: 'proofread', meaning: 'to read a finished piece to find and correct errors', context: 'Proofread for tense, agreement and punctuation.' },
  ],
  'composition/letter-writing.json': [
    { word: 'salutation', meaning: 'the greeting at the start of a letter', context: 'Use Dear Sir or Madam in a formal letter.' },
    { word: 'subscription', meaning: 'the closing phrase and signature at the end of a letter', context: 'Yours faithfully is the subscription when the reader is unnamed.' },
    { word: 'register', meaning: 'the level of formality in language', context: 'A letter to an official needs a formal register.' },
    { word: 'courteous', meaning: 'polite and considerate', context: 'A request is more effective when it is courteous.' },
    { word: 'recipient', meaning: 'the person who receives a letter', context: 'The recipient decides the tone of the letter.' },
  ],
  'notice-email/notice-and-email-writing.json': [
    { word: 'notice', meaning: 'a short public message displayed or circulated to a group', context: 'The notice was pinned on the class board.' },
    { word: 'circular', meaning: 'a notice sent to many people at once', context: 'The circular went to every parent.' },
    { word: 'venue', meaning: 'the place where an event happens', context: 'The venue must match in both documents.' },
    { word: 'salutation', meaning: 'the greeting at the start of an email', context: 'Dear Parents is the salutation of the email.' },
    { word: 'consistency', meaning: 'agreement between details in two places', context: 'Check consistency of date, time and venue.' },
  ],
  'comprehension/comprehension-skills.json': [
    { word: 'inference', meaning: 'a conclusion drawn from evidence rather than stated directly', context: 'The question asks for an inference about the writer\'s attitude.' },
    { word: 'context', meaning: 'the words and ideas around a word that fix its meaning', context: 'Explain the word as it is used in context.' },
    { word: 'paraphrase', meaning: 'to express the same meaning in different words', context: 'Paraphrase the sentence instead of copying it.' },
    { word: 'summary', meaning: 'a short account of the main points', context: 'The summary must stay within the word limit.' },
    { word: 'tone', meaning: 'the writer\'s attitude as shown by the language', context: 'The tone of the passage is cautious rather than angry.' },
  ],
  'grammar/functional-grammar-and-usage.json': [
    { word: 'concord', meaning: 'agreement between subject and verb', context: 'Concord errors appear when the subject is separated from its verb.' },
    { word: 'preposition', meaning: 'a word that shows the relation of a noun to another word', context: 'The preposition in a fixed pair must be learnt with its word.' },
    { word: 'conjunction', meaning: 'a word that joins words, phrases or clauses', context: 'Choose a conjunction that shows the real relationship.' },
    { word: 'voice', meaning: 'the form of a verb that shows whether the subject acts or is acted on', context: 'Change the sentence to the passive voice.' },
    { word: 'reported speech', meaning: 'speech written as a report rather than as a direct quotation', context: 'Reported speech changes the tense and the pronouns.' },
  ],
};

let aligned = 0;
for (const file of Object.keys(VOCABULARY)) {
  const target = path.join(BASE, file);
  const lesson = read(target);
  if (!Array.isArray(lesson.vocabulary) || lesson.vocabulary.length === 0) {
    lesson.vocabulary = VOCABULARY[file];
  }
  for (const question of lesson.questions || []) {
    if (Array.isArray(question.options) && Number.isInteger(question.correctIndex)) {
      const option = question.options[question.correctIndex];
      if (question.answer !== option) { question.answer = option; aligned += 1; }
    }
  }
  write(target, lesson);
  console.log(`updated ${file}`);
}
console.log(`aligned MCQ answers: ${aligned}`);
