#!/usr/bin/env node
// One-off repair script for ICSE English content:
// 1. Moves each integrated Paper 1 mock out of its host composition lesson into a
//    dedicated chapter file, so every registry entry owns exactly one file.
// 2. Repairs Class X question records whose fields were stored in the wrong keys.
// 3. Replaces truncated registry blurbs with complete sentences.
// 4. Registers the new Language modules and the dedicated mock files.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, 'src/app/data/boardprep/content/icse');
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const writeJson = (p, value) => fs.writeFileSync(p, JSON.stringify(value, null, 2) + '\n');

const SOURCE_NOTE = {
  thirdParty: 'This lesson does not reproduce any textbook, commercial guide, specimen-paper answer or past-paper question. Use the official CISCE syllabus and the examination question instructions as the final authority.',
  boardprep: 'All explanations, examples, passages and questions in this lesson are original BoardPrep study material.',
};

const MOCK_QUESTIONS = {
  'class-9': [
    { id: 'cisce-9-eng-q-mock-01', type: 'short', difficulty: 'easy', marks: 2, prompt: 'State the five Paper 1 task areas covered by this mock.', answer: 'Composition, letter writing, notice and email, comprehension with summary, and functional grammar.', explanation: 'The mock mirrors the five language task areas rather than a single skill.', commonMistake: 'Listing Literature tasks such as scene analysis.' },
    { id: 'cisce-9-eng-q-mock-02', type: 'short', difficulty: 'medium', marks: 2, prompt: 'What word limit applies to Task 1 in this mock, and why does the limit matter?', answer: 'About 300–350 words. The limit is part of the task: a piece far outside it is either undeveloped or not selective, and both cost marks.', explanation: 'Composition marks reward a complete, organised piece, not length on its own.', commonMistake: 'Believing that a longer answer always earns more marks.' },
    { id: 'cisce-9-eng-q-mock-03', type: 'mcq', difficulty: 'easy', marks: 1, prompt: 'Which pair of documents does Task 3 ask for?', options: ['A report and a letter', 'A notice for students and an email to parents', 'An essay and a summary', 'A speech and a notice'], correctIndex: 1, answer: 'A notice for students and an email to parents', explanation: 'Task 3 gives one situation and asks for two documents with consistent facts.', commonMistake: 'Writing two notices instead of one notice and one email.' },
    { id: 'cisce-9-eng-q-mock-04', type: 'short', difficulty: 'medium', marks: 3, prompt: 'In Task 3, list the facts that must agree in the notice and the email.', answer: 'The event (Book Exchange Morning), the day and date (Saturday, 18 July), the time (9:00 a.m. to 12:00 noon), the venue (the library), the limit (up to three clean books) and the token system.', explanation: 'Every given fact must appear in both documents without change.', commonMistake: 'Changing the day or the number of books in one document.' },
    { id: 'cisce-9-eng-q-mock-05', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Why does Task 4 ask you to answer "in your own words where appropriate"?', answer: 'Because comprehension marks reward understanding rather than copying, and the instruction allows you to quote only where exact wording matters.', explanation: 'Rewriting shows that the answer comes from comprehension, not transcription.', commonMistake: 'Copying whole sentences for every answer.' },
    { id: 'cisce-9-eng-q-mock-06', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Task 4 asks why the students were advised not to touch the equipment. Which answer is best?', options: ['The equipment was new', 'The wiring needed checking by a qualified electrician', 'The clock belonged to the school', 'The students were too young to help'], correctIndex: 1, answer: 'The wiring needed checking by a qualified electrician', explanation: 'The passage states that the science teacher told them to ask a qualified electrician before any repair.', commonMistake: 'Choosing an answer that sounds sensible but is not in the passage.' },
    { id: 'cisce-9-eng-q-mock-07', type: 'long', difficulty: 'medium', marks: 4, prompt: 'Write the summary asked for in Task 4: in about 50 words, summarise the steps taken to diagnose and fix the clock problem.', answer: 'Model answer: The students interviewed residents and found that the five-minute delay affected classes and meetings. They learned that an old timer controlled the clock, asked an electrician to inspect it, and proposed repairing the clock and displaying a temporary timetable. The electrician adjusted the timer, and a volunteer began a monthly check.', explanation: 'The summary keeps the problem, the investigation, the plan and the repair, and stays near the limit.', commonMistake: 'Retelling the whole passage with examples and quotations.' },
    { id: 'cisce-9-eng-q-mock-08', type: 'short', difficulty: 'medium', marks: 3, prompt: 'Answer Task 5(a): fill in "The electrician arrived ___ the hall ___ 8 a.m." and name the rule you used.', answer: 'The electrician arrived at the hall at 8 a.m. Use at for a point or building seen as a point of arrival, and at for clock time.', explanation: 'Both blanks take at: one for place as a point, one for exact time.', commonMistake: 'Using in for the hall and on for the time.' },
    { id: 'cisce-9-eng-q-mock-09', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Task 5(b): choose the correct verb. "Neither of the clocks ___ the correct time."', options: ['show', 'shows', 'showing', 'have shown'], correctIndex: 1, answer: 'shows', explanation: 'Neither is singular, so the verb takes the singular form even though "clocks" is plural.', commonMistake: 'Making the verb agree with the nearest noun.' },
    { id: 'cisce-9-eng-q-mock-10', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Answer Task 5(c): join "The rain stopped. The volunteers resumed work." in two different ways.', answer: 'When the rain stopped, the volunteers resumed work. / The rain stopped, so the volunteers resumed work.', explanation: 'Both versions show the time or the cause-and-result link between the sentences.', commonMistake: 'Joining with "and" only, which hides the relationship.' },
    { id: 'cisce-9-eng-q-mock-11', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Answer Task 5(d): change "The committee repaired the bench" to the passive voice.', answer: 'The bench was repaired by the committee.', explanation: 'The object becomes the subject, the verb becomes was repaired and the doer follows by.', commonMistake: 'Writing "The bench was repair by the committee".' },
    { id: 'cisce-9-eng-q-mock-12', type: 'short', difficulty: 'hard', marks: 3, prompt: 'Answer Task 5(e): change Sara\'s words to indirect speech. Sara said, "I have completed the notice."', answer: 'Sara said that she had completed the notice.', explanation: 'The present perfect becomes past perfect, the pronoun changes to she and the comma is replaced by that.', commonMistake: 'Keeping "have completed" after a past reporting verb.' },
    { id: 'cisce-9-eng-q-mock-13', type: 'mcq', difficulty: 'hard', marks: 1, prompt: 'Which planning choice gives the best composition in Task 1?', options: ['Start writing at once and plan at the end', 'Choose the prompt with the clearest material, state a central idea and order three or four points', 'Copy a story you have read before', 'Write about all three prompts briefly'], correctIndex: 1, answer: 'Choose the prompt with the clearest material, state a central idea and order three or four points', explanation: 'A short plan prevents wandering and supports a complete, organised piece.', commonMistake: 'Attempting more than one composition task.' },
    { id: 'cisce-9-eng-q-mock-14', type: 'short', difficulty: 'hard', marks: 3, prompt: 'Name three things the teacher-use review guide asks you to check in this mock.', answer: 'Any three of: task fulfilment, organisation, format, tone, evidence-based comprehension, summary selection and grammatical accuracy.', explanation: 'The guide lists these areas and states that it is not an official CISCE mark allocation.', commonMistake: 'Treating the practice rubric as an official board mark scheme.' },
    { id: 'cisce-9-eng-q-mock-15', type: 'short', difficulty: 'easy', marks: 1, prompt: 'Is this mock an official CISCE paper? Support your answer.', answer: 'No. It is original BoardPrep practice material, and the lesson states that it is not an official paper or mark scheme.', explanation: 'Honest labelling matters: practice material must not be presented as a board paper.', commonMistake: 'Assuming that a paper shaped like the board paper is an official one.' },
  ],
  'class-10': [
    { id: 'cisce-10-eng-q-mock-01', type: 'short', difficulty: 'easy', marks: 2, prompt: 'State the five Paper 1 task areas covered by this mock.', answer: 'Composition, letter writing, notice and email, comprehension with summary, and functional grammar.', explanation: 'The mock covers the five language task areas of Paper 1.', commonMistake: 'Listing Literature tasks instead of Language tasks.' },
    { id: 'cisce-10-eng-q-mock-02', type: 'mcq', difficulty: 'easy', marks: 1, prompt: 'Which task in this mock asks for two linked documents?', options: ['Task 1', 'Task 2', 'Task 3', 'Task 5'], correctIndex: 2, answer: 'Task 3', explanation: 'Task 3 gives one situation and asks for a notice for students and an email to parents.', commonMistake: 'Writing a single document for Task 3.' },
    { id: 'cisce-10-eng-q-mock-03', type: 'short', difficulty: 'medium', marks: 3, prompt: 'In Task 3, list the facts that must agree in both documents.', answer: 'The event (Repair and Reuse Fair), the day and date (Friday, 21 August), the time (10:00 a.m. to 1:00 p.m.), the venue (the multipurpose hall), the limit (one small item) and the condition that electrical items need prior approval.', explanation: 'A mismatch in any given fact breaks the consistency the task tests.', commonMistake: 'Adding a fee or a different venue.' },
    { id: 'cisce-10-eng-q-mock-04', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Task 2 offers a formal and a friendly letter. State one difference in tone between them.', answer: 'The formal letter to the editor is impersonal and measured, with a clear request for action. The friendly letter is warm and personal, offering advice and encouragement with a conversational close.', explanation: 'Tone follows the reader and the purpose, not the length.', commonMistake: 'Writing the friendly letter in official jargon.' },
    { id: 'cisce-10-eng-q-mock-05', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Why must a formal letter to the editor include a concrete suggestion, not only a complaint?', answer: 'The task asks for the risks and for practical action, and a suggestion shows that the writer understands the problem well enough to propose a workable step.', explanation: 'Task fulfilment includes every instruction in the prompt.', commonMistake: 'Writing only about how bad the problem is.' },
    { id: 'cisce-10-eng-q-mock-06', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Task 4 asks why Farah doubted that the problem was simply a lack of interest in reading. Which reason is in the passage?', options: ['The library had too many books', 'The building was near the market', 'Visitors and non-visitors reported practical barriers', 'The council wanted to close the library'], correctIndex: 2, answer: 'Visitors and non-visitors reported practical barriers', explanation: 'Farah asked people what stopped them and found barriers such as opening hours and a hard-to-search catalogue.', commonMistake: 'Choosing an answer that is plausible but not stated.' },
    { id: 'cisce-10-eng-q-mock-07', type: 'short', difficulty: 'medium', marks: 3, prompt: 'Name two barriers residents reported and the measure Farah proposed for each.', answer: 'Opening hours did not suit people who worked late, so the library stayed open later on two evenings. The catalogue was hard to search, so a volunteer was arranged to help visitors search the catalogue and reliable online sources.', explanation: 'The answer pairs each problem with its measure, as the question asks.', commonMistake: 'Listing measures without the problems they answer.' },
    { id: 'cisce-10-eng-q-mock-08', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Why did the committee ask Farah to record attendance and collect feedback?', answer: 'So the trial was judged on evidence rather than on the assumption that the changes would work.', explanation: 'The passage states that the committee asked for records instead of assuming success.', commonMistake: 'Answering that the committee opposed the plan.' },
    { id: 'cisce-10-eng-q-mock-09', type: 'long', difficulty: 'medium', marks: 4, prompt: 'Write the summary asked for in Task 4: in about 50 words, summarise the measures Farah introduced to make the library more accessible and useful.', answer: 'Model answer: Farah asked users and non-users what stopped them visiting. She then tested later opening on two evenings, volunteer help with the catalogue and online information, a supervised children\'s corner at a fixed time and a clearer schedule, recording attendance and feedback to judge the trial.', explanation: 'The summary keeps the investigation, the measures and the review method, and stays near the limit.', commonMistake: 'Including the market location and other scene-setting detail.' },
    { id: 'cisce-10-eng-q-mock-10', type: 'short', difficulty: 'medium', marks: 3, prompt: 'Answer Task 5(a): fill in "The proposal was discussed ___ the committee ___ Monday." and name the rules used.', answer: 'The proposal was discussed by the committee on Monday. Use by for the doer in a passive sentence and on for a day.', explanation: 'By introduces the agent, and on is used with days and dates.', commonMistake: 'Using with for the doer and at for the day.' },
    { id: 'cisce-10-eng-q-mock-11', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Task 5(b): choose the correct verb. "Each of the volunteers ___ received the schedule."', options: ['have', 'has', 'having', 'were'], correctIndex: 1, answer: 'has', explanation: 'Each is singular, so the verb takes the singular form even before a plural phrase.', commonMistake: 'Making the verb agree with "volunteers".' },
    { id: 'cisce-10-eng-q-mock-12', type: 'short', difficulty: 'hard', marks: 2, prompt: 'Answer Task 5(c): join "The instructions were clear. Some visitors were confused." so that the contrast is clear.', answer: 'Although the instructions were clear, some visitors were confused.', explanation: 'Although signals contrast, which is the relationship between the two statements.', commonMistake: 'Joining with "and", which hides the contrast.' },
    { id: 'cisce-10-eng-q-mock-13', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Answer Task 5(d): change "The volunteers have reorganised the catalogue" to the passive voice.', answer: 'The catalogue has been reorganised by the volunteers.', explanation: 'The present perfect passive uses has been plus the past participle, and the object becomes the subject.', commonMistake: 'Writing "has reorganised by the volunteers".' },
    { id: 'cisce-10-eng-q-mock-14', type: 'short', difficulty: 'hard', marks: 3, prompt: 'Answer Task 5(e): rewrite beginning with "No sooner". "As soon as the library opened, the visitors entered."', answer: 'No sooner had the library opened than the visitors entered.', explanation: 'No sooner is followed by had and the subject, then than plus the second clause. The order of clauses is inverted.', commonMistake: 'Writing "No sooner the library opened than...".' },
    { id: 'cisce-10-eng-q-mock-15', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Is this mock an official CISCE paper, and how should you use a practice rubric?', answer: 'No. It is original BoardPrep practice. A practice rubric should be used for feedback only, because the official instructions and mark allocation come from CISCE.', explanation: 'The lesson says that the rubric is instructional and not an official CISCE allocation.', commonMistake: 'Treating practice marks as board marks.' },
  ],
};

function buildMock(classSlug, subject, hostRelative, mockId) {
  const hostPath = path.join(CONTENT, classSlug, 'english', hostRelative);
  const host = readJson(hostPath);
  const index = host.learn.findIndex((entry) => entry.id === 'integrated-paper-1-mock');
  if (index === -1) throw new Error(`${hostRelative}: integrated mock section not found`);
  const [section] = host.learn.splice(index, 1);
  writeJson(hostPath, host);

  const lesson = {
    schemaVersion: 1,
    id: mockId,
    title: classSlug === 'class-9' ? 'Integrated Paper 1 Mock (Class IX)' : 'Integrated Paper 1 Mock (Class X)',
    kind: 'comprehension',
    tagline: 'English Language · five-task timed practice set',
    reviewStatus: 'draft',
    sourceNote: SOURCE_NOTE,
    overview: {
      intro: 'This practice set covers the five ICSE English Language Paper 1 task areas in one sitting: composition, letter, notice and email, comprehension with summary, and functional grammar. It is original BoardPrep material, not an official CISCE paper.',
      facts: [
        { label: 'Tasks', value: 'Five: composition, letter, notice and email, comprehension and summary, functional grammar' },
        { label: 'Suggested time', value: 'About 1 hour 45 minutes in one sitting' },
        { label: 'Status', value: 'Original practice material; not an official paper' },
        { label: 'Review', value: 'Teacher review pending' },
      ],
    },
    learn: [
      { id: 'how-to-use-this-mock', title: 'How to use this mock', blocks: [
        { type: 'paragraph', text: 'Attempt every task in one sitting and respect the stated word limits. Write the notice and the email from the same fact table so that the details agree. Read the passage twice before answering the comprehension questions.' },
        { type: 'bullets', items: [
          'Spend about 30 minutes on the composition and 20 minutes on the letter.',
          'Allow 20 minutes for the notice and email pair.',
          'Allow 25 minutes for the passage, the questions and the summary.',
          'Allow 10 minutes for the grammar task and a final proofread.',
        ] },
      ] },
      section,
    ],
    keyPoints: [
      'Every task area of Paper 1 appears once in this set.',
      'The notice and email must share identical facts.',
      'Comprehension answers use your own words where the question says so.',
      'The summary stays within the word limit and keeps main points only.',
      'Grammar answers must match the tense, voice or structure requested.',
      'This is original practice material, not an official paper.',
    ],
    examFocus: [
      'Task fulfilment across five different formats.',
      'Accuracy of facts and consistency between linked documents.',
      'Selection and rewriting in the summary.',
      'Grammar accuracy under time pressure.',
      'Original practice; teacher review pending.',
    ],
    vocabulary: [
      { word: 'task fulfilment', meaning: 'doing everything the question asks, in the format it asks for', context: 'Both documents are judged on task fulfilment and consistency.' },
      { word: 'consistency', meaning: 'agreement between details in two places', context: 'Consistency between the notice and the email decides many marks.' },
      { word: 'proofread', meaning: 'to read a finished piece to find and correct errors', context: 'Reserve ten minutes to proofread.' },
      { word: 'concise', meaning: 'short and clear, with no wasted words', context: 'A notice must be concise.' },
      { word: 'rubric', meaning: 'a guide that lists what is assessed', context: 'The teacher-use rubric lists the assessed areas.' },
    ],
    questions: MOCK_QUESTIONS[classSlug],
  };

  const relative = 'language/composition/integrated-paper-1-mock.json';
  writeJson(path.join(CONTENT, classSlug, 'english', relative), lesson);
  return relative;
}

function repairSwappedQuestions(filePath) {
  const lesson = readJson(filePath);
  let fixed = 0;
  lesson.questions = lesson.questions.map((question) => {
    if (typeof question.type !== 'number') return question;
    const marks = question.type * 3 >= 9 ? question.type : question.type;
    const repaired = {
      id: question.id,
      type: question.type <= 3 ? 'short' : 'long',
      difficulty: question.difficulty,
      marks,
      prompt: question.marks,
      answer: question.prompt,
      explanation: question.answer,
      commonMistake: question.explanation,
    };
    fixed += 1;
    return repaired;
  });
  if (fixed) writeJson(filePath, lesson);
  return fixed;
}

const BLURBS = {
  'the-pedestrian': 'Leonard Mead is the only person who still walks at night in a city where everyone stays indoors watching television. An automated police car stops him, and the story shows how a society that stops noticing becomes a society that stops asking questions.',
  'the-last-lesson': 'Franz arrives at school to find the classroom silent and the village changed. The story follows his last French lesson and the realisation that a language carries a people\'s identity.',
  'haunted-houses': 'Longfellow turns the ghost story around: every house where people have lived and died holds the memory of those lives. The poem is about time, loss and the traces people leave behind.',
  'the-glove-and-the-lions': 'King Francis watches lions fight for court entertainment. A lady drops her glove into the arena to test her lover, and his response exposes the difference between courage and vanity.',
  'when-great-trees-fall': 'Maya Angelou compares the death of great people to the fall of great trees. The poem moves from the shock felt by the natural world to the quieter, lasting grief that follows.',
  'a-considerable-speck': 'The poet notices a tiny creature crawling across his page and prepares to brush it aside. Its small, sensible movements make him pause and reconsider what counts as a life worth noticing.',
};

const NEW_ENTRIES = {
  'class-9': [
    { groupId: 'icse-9-eng-notice-email', groupTitle: 'Notice and email', chapter: { id: 'icse-9-eng-lang-notice-email', slug: 'notice-and-email-writing', title: 'Notice and Email Writing', kind: 'composition', status: 'draft', syllabusStatus: 'listed', examYears: [2027], blurb: 'A paired notice and email task: one situation, two documents and consistent facts.', file: 'language/notice-email/notice-and-email-writing.json' } },
    { groupId: 'icse-9-eng-vocabulary-summary', groupTitle: 'Vocabulary and summary', chapter: { id: 'icse-9-eng-lang-vocabulary-summary', slug: 'vocabulary-and-summary-writing', title: 'Vocabulary and Summary Writing', kind: 'comprehension', status: 'draft', syllabusStatus: 'listed', examYears: [2027], blurb: 'Word meaning in context, selection of main points and summary writing within a word limit.', file: 'language/comprehension/vocabulary-and-summary.json' } },
  ],
  'class-10': [
    { groupId: 'icse-10-eng-vocabulary-summary', groupTitle: 'Vocabulary and summary', chapter: { id: 'icse-10-eng-lang-vocabulary-summary', slug: 'vocabulary-and-summary-writing', title: 'Vocabulary and Summary Writing', kind: 'comprehension', status: 'draft', syllabusStatus: 'listed', examYears: [2027], blurb: 'Precise meaning in context, main-point selection and a controlled summary within the word limit.', file: 'language/comprehension/vocabulary-and-summary.json' } },
  ],
};

for (const classSlug of ['class-9', 'class-10']) {
  const subjectPath = path.join(CONTENT, classSlug, 'english', 'subject.json');
  const subject = readJson(subjectPath);
  const languageSection = subject.sections.find((section) => section.slug === 'language');
  const mockRegistry = languageSection.groups.flatMap((group) => group.chapters).find((chapter) => chapter.slug === 'integrated-paper-1-mock');
  const hostRelative = classSlug === 'class-9' ? 'language/composition/essay-writing.json' : 'language/composition/composition-writing.json';
  const mockRelative = buildMock(classSlug, subject, hostRelative, mockRegistry.id);
  mockRegistry.file = mockRelative;
  mockRegistry.kind = 'comprehension';
  mockRegistry.blurb = 'Original five-task timed practice set covering composition, letter, notice and email, comprehension with summary, and functional grammar.';

  for (const entry of NEW_ENTRIES[classSlug]) {
    const exists = languageSection.groups.some((group) => group.id === entry.groupId);
    if (!exists) languageSection.groups.splice(languageSection.groups.length - 1, 0, { id: entry.groupId, title: entry.groupTitle, chapters: [entry.chapter] });
  }

  if (classSlug === 'class-10') {
    for (const group of subject.sections.flatMap((section) => section.groups)) {
      for (const chapter of group.chapters) {
        if (BLURBS[chapter.slug]) chapter.blurb = BLURBS[chapter.slug];
      }
    }
  }

  const dryRun = process.argv.includes('--check') ? false : true;
  if (dryRun) writeJson(subjectPath, subject);
  console.log(`${classSlug}: mock -> ${mockRelative}; groups: ${languageSection.groups.length}`);
}

const repairedComposition = repairSwappedQuestions(path.join(CONTENT, 'class-10/english/language/composition/composition-writing.json'));
const repairedLetter = repairSwappedQuestions(path.join(CONTENT, 'class-10/english/language/composition/letter-writing.json'));
console.log(`repaired question records: composition ${repairedComposition}, letter ${repairedLetter}`);
