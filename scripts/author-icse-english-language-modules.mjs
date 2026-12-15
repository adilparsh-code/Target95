#!/usr/bin/env node
// One-off authoring script: creates the missing ICSE Class IX/X English Language
// modules (notice and email for Class IX, vocabulary and summary for both classes).
// All content is original BoardPrep material and stays in draft until teacher review.
import fs from 'node:fs';
import path from 'node:path';

const CONTENT = path.join(process.cwd(), 'src/app/data/boardprep/content/icse');

const SOURCE_NOTE = {
  thirdParty: 'This lesson does not reproduce any textbook, commercial guide, specimen-paper answer or past-paper question. Use the official CISCE syllabus and the examination question instructions as the final authority.',
  boardprep: 'All explanations, examples, passages and questions in this lesson are original BoardPrep study material.',
};

function write(relativePath, lesson) {
  const target = path.join(CONTENT, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify(lesson, null, 2) + '\n');
  console.log(`wrote ${relativePath}`);
}

// ---------------------------------------------------------------- Class IX notice + email
const noticeEmail9 = {
  schemaVersion: 1,
  id: 'icse-9-eng-lang-notice-email',
  title: 'Notice and Email Writing',
  kind: 'composition',
  tagline: 'English Language · one situation, two short documents',
  reviewStatus: 'draft',
  sourceNote: SOURCE_NOTE,
  overview: {
    intro: 'The notice and email task asks you to write two short documents from one set of directions. The notice informs a group inside the school. The email informs people outside it. Both must give the same facts: what, when, where, who and what the reader must do.',
    facts: [
      { label: 'Task', value: 'A notice for students and an email on the same situation' },
      { label: 'Notice length', value: 'About 50 words, inside a box, in the third person' },
      { label: 'Email', value: 'About 120–150 words with a subject line and correct salutation' },
      { label: 'Key check', value: 'Date, time, venue and action must match in both documents' },
      { label: 'Review', value: 'Original draft; teacher review pending' },
    ],
  },
  learn: [
    {
      id: 'what-a-notice-does',
      title: 'What a notice does',
      blocks: [
        { type: 'paragraph', text: 'A notice is a short public message. It tells a group of people about an event, a change or an instruction. It is displayed on a board or sent as a circular, so it must be understood in a few seconds. A notice uses the third person: the school announces, the club informs. It does not say "I" or "you".' },
        { type: 'bullets', items: [
          'Write the name of the organisation first, then the heading NOTICE.',
          'Give a clear title, for example "Book Exchange Morning".',
          'Write the date of issue on the left and the writer\'s name and designation on the right.',
          'Answer the five questions: what, when, where, who and what to do next.',
          'Keep to about 50 words inside a box. Do not add a salutation or a subscription.',
        ] },
        { type: 'paragraph', text: 'A notice is not a letter. It has no "Dear students" and no "Yours sincerely". It also has no persuasive build-up. The reader wants the facts and the action, in that order.' },
      ],
    },
    {
      id: 'what-an-email-does',
      title: 'What an email does',
      blocks: [
        { type: 'paragraph', text: 'An email is a message sent to a named reader or group. A subject line tells the reader what the message is about before it is opened. A salutation names the reader. A short opening states the purpose, the body gives the details, and a closing states the action and thanks the reader.' },
        { type: 'bullets', items: [
          'Subject line: short and specific, for example "Book Exchange Morning — 18 July".',
          'Salutation: Dear Parents, Dear Sir or Madam, Dear Rohan.',
          'Opening: one sentence that states why you are writing.',
          'Body: the facts that the reader needs, in one or two short paragraphs.',
          'Closing: the action required, a thank-you and your name with your designation.',
        ] },
        { type: 'paragraph', text: 'Formal emails to parents, teachers or officials avoid slang, exclamation marks and abbreviations. Keep the tone polite and plain. Every fact in the email must agree with the notice.' },
      ],
    },
    {
      id: 'keeping-the-two-documents-consistent',
      title: 'Keeping the two documents consistent',
      blocks: [
        { type: 'paragraph', text: 'The examiner reads both documents together. If the notice says Saturday, 18 July, and the email says 19 July, the pair is marked wrong even when each document reads well on its own. Make a fact table before you write, and use it for both.' },
        { type: 'terms', items: [
          { term: 'Fact table', meaning: 'Five short lines: what, when, where, who, and the action or deadline. Fill it in from the question before writing either document.' },
          { term: 'Audience shift', meaning: 'The notice speaks to students in school. The email speaks to parents at home. The facts stay the same; the reason given for reading them may change.' },
          { term: 'Register', meaning: 'The notice is neutral and factual. The email to parents is respectful and slightly fuller, because parents need a reason to act.' },
        ] },
        { type: 'callout', tone: 'warning', text: 'Do not invent extra details such as a fee, a dress code or a chief guest. Add only what the question gives, and state it consistently.' },
      ],
    },
    {
      id: 'worked-pair',
      title: 'A worked pair',
      blocks: [
        { type: 'paragraph', text: 'Situation: the school library will hold a Book Exchange Morning on Saturday, 18 July, from 9:00 a.m. to 12:00 noon. Each student may bring up to three clean books and receive one token per book. Tokens can be exchanged for other books.' },
        { type: 'paragraph', text: 'Notice (model)\n\nGREENFIELD SCHOOL, PUNE\nNOTICE\n\nBOOK EXCHANGE MORNING\n\n12 July 20XX\n\nThe school library will hold a Book Exchange Morning on Saturday, 18 July, from 9:00 a.m. to 12:00 noon. Students of Classes VI to X may bring up to three clean books and will receive one token for each book accepted. Tokens may be exchanged for other books on the same day. Interested students should give their names to the class teacher by 16 July.\n\nAarav Mehta\nHead Boy' },
        { type: 'paragraph', text: 'Email (model)\n\nSubject: Book Exchange Morning — Saturday, 18 July\n\nDear Parents,\n\nGreenfield School is holding a Book Exchange Morning in the library on Saturday, 18 July, from 9:00 a.m. to 12:00 noon. Students of Classes VI to X may bring up to three clean books. Each accepted book earns one token, and tokens can be exchanged for other books on the same day. Books should reach the class teacher by 16 July. Please help your child choose books in good condition and label them with the student\'s name and class.\n\nThank you for your support.\n\nYours sincerely,\nAarav Mehta\nHead Boy' },
        { type: 'bullets', items: [
          'Both documents give the same day, date, time, venue, limit of three books and the 16 July deadline.',
          'The notice uses the third person and no salutation. The email uses a subject line and a salutation.',
          'Neither document adds a fee, a prize or an item that the question did not give.',
        ] },
      ],
    },
  ],
  keyPoints: [
    'Read the question twice and write a five-line fact table before drafting.',
    'A notice stays inside a box, uses the third person and has no salutation.',
    'An email needs a subject line, a salutation, a clear purpose and a closing action.',
    'Use the same date, time, venue and deadline in both documents.',
    'Add nothing that the question did not give.',
    'Respect the word limits: about 50 words for the notice and about 120–150 for the email.',
  ],
  examFocus: [
    'Notices are marked for format, content and brevity.',
    'Emails are marked for format, content, tone and accuracy.',
    'The pair is marked together, so a mismatch in facts costs marks twice.',
    'Official instructions in the question paper override any practice guidance here.',
    'Original draft; teacher review pending.',
  ],
  vocabulary: [
    { word: 'circular', meaning: 'a notice sent to many people at once', context: 'The circular about the trip was pinned on every class board.' },
    { word: 'venue', meaning: 'the place where an event happens', context: 'The venue for the exchange is the school library.' },
    { word: 'token', meaning: 'a small card used in place of money or as a right to choose something', context: 'Each accepted book earns one token.' },
    { word: 'designation', meaning: 'the official role or post of a person', context: 'Write your name and designation below the notice.' },
    { word: 'salutation', meaning: 'the greeting at the start of a letter or email', context: 'Dear Parents is the salutation of the email.' },
    { word: 'prior approval', meaning: 'permission given before the event', context: 'Electrical items require prior approval.' },
  ],
  questions: [
    { id: 'cisce-9-eng-q-notice-01', type: 'short', difficulty: 'easy', marks: 2, prompt: 'State the five facts that every notice must give.', answer: 'What the event or change is, when it happens, where it happens, who it concerns and what the reader must do next.', explanation: 'These five facts let a reader act without asking anyone. A notice that leaves one out is incomplete.', commonMistake: 'Writing only the event and the date and forgetting the action required.' },
    { id: 'cisce-9-eng-q-notice-02', type: 'mcq', difficulty: 'easy', marks: 1, prompt: 'Which line should NOT appear in a school notice?', options: ['GREENFIELD SCHOOL, PUNE', 'NOTICE', 'Dear students, I am happy to inform you...', 'Interested students should give their names to the class teacher by 16 July.'], correctIndex: 2, answer: 'Dear students, I am happy to inform you...', explanation: 'A notice uses the third person and has no salutation or personal greeting.', commonMistake: 'Writing a notice in the style of a friendly letter.' },
    { id: 'cisce-9-eng-q-notice-03', type: 'short', difficulty: 'easy', marks: 2, prompt: 'Why does a notice avoid the first person ("I") and the second person ("you")?', answer: 'A notice is displayed to a whole group, so it speaks for the organisation in the third person and addresses no single reader directly.', explanation: 'Third-person wording suits a public board notice and reads as an official announcement.', commonMistake: 'Assuming that notices are letters and must address the reader.' },
    { id: 'cisce-9-eng-q-notice-04', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Which subject line is most suitable for an email to parents about the Book Exchange Morning?', options: ['Hello', 'Information', 'Book Exchange Morning — Saturday, 18 July', 'Please read this message carefully'], correctIndex: 2, answer: 'Book Exchange Morning — Saturday, 18 July', explanation: 'A good subject line names the event and the date, so the reader knows what the message is about before opening it.', commonMistake: 'Using a vague subject line such as "Information".' },
    { id: 'cisce-9-eng-q-notice-05', type: 'long', difficulty: 'medium', marks: 5, prompt: 'Your school is holding a Tree Plantation Drive on Sunday, 9 August, from 7:00 a.m. to 10:00 a.m. on the school grounds. Students of Classes VIII to X may bring one sapling each and must register with the Eco-Club by 5 August. Write a notice of about 50 words.', answer: 'Model answer: GREENFIELD SCHOOL, PUNE\nNOTICE\n\nTREE PLANTATION DRIVE\n\n3 August 20XX\n\nThe Eco-Club will hold a Tree Plantation Drive on Sunday, 9 August, from 7:00 a.m. to 10:00 a.m. on the school grounds. Students of Classes VIII to X may bring one sapling each. Names must be registered with the Eco-Club by 5 August. Participants should carry a water bottle and wear sports shoes.\n\nSara Khan\nSecretary, Eco-Club', explanation: 'The notice gives the five facts, stays within about 50 words, uses the third person and names the writer and the post. Credit any notice that keeps these features and the given facts.', commonMistake: 'Adding a chief guest, a prize or a dress code that the question did not mention.' },
    { id: 'cisce-9-eng-q-notice-06', type: 'long', difficulty: 'medium', marks: 6, prompt: 'Using the Tree Plantation Drive situation above, write the email to parents in about 120–150 words. Keep every fact consistent with the notice.', answer: 'Model answer: Subject: Tree Plantation Drive — Sunday, 9 August\n\nDear Parents,\n\nGreenfield School is holding a Tree Plantation Drive on Sunday, 9 August, from 7:00 a.m. to 10:00 a.m. on the school grounds. Students of Classes VIII to X may bring one sapling each. Names must be registered with the Eco-Club by 5 August. Students should carry a water bottle and wear sports shoes. Parents are welcome to attend and may help the children plant the saplings. This activity is part of our effort to add shade and green cover to the school grounds.\n\nThank you for your support.\n\nYours sincerely,\nSara Khan\nSecretary, Eco-Club', explanation: 'The email uses the same date, time, venue and deadline as the notice, adds a courteous reason for parents, and closes with the writer\'s name and post.', commonMistake: 'Changing the date or the registration deadline in the email.' },
    { id: 'cisce-9-eng-q-notice-07', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Name two details that must match in the notice and the email of a paired task.', answer: 'Any two of: date, time, venue, eligibility, the action required and the deadline for that action.', explanation: 'The pair is read together, so a mismatch makes both documents look careless.', commonMistake: 'Matching the date but changing the time or the deadline.' },
    { id: 'cisce-9-eng-q-notice-08', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'The notice says "register by 5 August" but the email says "register by 6 August". How is this best described?', options: ['A minor spelling error', 'An inconsistency between the two documents', 'An acceptable variation in wording', 'A correct use of synonyms'], correctIndex: 1, answer: 'An inconsistency between the two documents', explanation: 'A different deadline changes what the reader must do, so the two documents disagree on a fact.', commonMistake: 'Treating changed facts as harmless rewording.' },
    { id: 'cisce-9-eng-q-notice-09', type: 'short', difficulty: 'medium', marks: 3, prompt: 'Rewrite this notice sentence so that it suits a notice board: "I want you all to bring your books to school on Friday because we are having an exchange."', answer: 'Students are requested to bring their books to school on Friday for the book exchange.', explanation: 'The rewrite removes the first and second person, keeps the facts and uses neutral official wording.', commonMistake: 'Keeping "you" but adding "please".' },
    { id: 'cisce-9-eng-q-notice-10', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Where does the date of issue usually appear on a notice?', options: ['Below the heading on the left', 'Inside the last line', 'In the subject line', 'It is not needed'], correctIndex: 0, answer: 'Below the heading on the left', explanation: 'The date of issue sits below the heading and opposite the writer\'s name and designation at the end of the notice.', commonMistake: 'Putting the event date in place of the date of issue.' },
    { id: 'cisce-9-eng-q-notice-11', type: 'short', difficulty: 'hard', marks: 3, prompt: 'Why should a notice be written in the passive or impersonal voice where possible? Give one example.', answer: 'It keeps attention on the information rather than the writer, for example "Names must be registered by 5 August" instead of "You must register your name by 5 August".', explanation: 'An impersonal notice reads as an official announcement to a whole group.', commonMistake: 'Using commands such as "Register now" in a school notice.' },
    { id: 'cisce-9-eng-q-notice-12', type: 'long', difficulty: 'hard', marks: 5, prompt: 'A notice reads: "Meeting tomorrow. All come." Rewrite it as a complete notice of about 50 words for a school quiz club, inventing no more than the necessary details.', answer: 'Model answer: GREENFIELD SCHOOL, PUNE\nNOTICE\n\nQUIZ CLUB MEETING\n\n12 July 20XX\n\nThe Quiz Club will meet tomorrow, 13 July, at 2:30 p.m. in Room 14. Members should bring their question notebooks and the list of topics chosen last week. The meeting will end by 3:30 p.m. Members who cannot attend must inform the secretary before noon.\n\nRohan Desai\nSecretary, Quiz Club', explanation: 'The rewrite supplies the five facts and a complete format while avoiding invented content such as prizes or guests.', commonMistake: 'Writing only a longer version of "All come".' },
    { id: 'cisce-9-eng-q-notice-13', type: 'short', difficulty: 'medium', marks: 2, prompt: 'State two differences between the audience of the notice and the audience of the email in a paired task.', answer: 'The notice is for people inside the school, usually students, and is displayed or circulated there. The email is for people outside the school, usually parents, and reaches them at home, so it gives a reason to act.', explanation: 'Recognising the audience change explains why the same facts are worded differently.', commonMistake: 'Writing the email in exactly the same words as the notice.' },
    { id: 'cisce-9-eng-q-notice-14', type: 'mcq', difficulty: 'hard', marks: 1, prompt: 'Which change is acceptable when the email restates a notice fact?', options: ['Changing the venue to a more convenient one', 'Adding a polite reason why parents should help', 'Changing the deadline to allow late entries', 'Adding a fee for the event'], correctIndex: 1, answer: 'Adding a polite reason why parents should help', explanation: 'A reason helps the audience without changing the facts. The venue, deadline and any fee must not be invented.', commonMistake: 'Improving the event by inventing details.' },
    { id: 'cisce-9-eng-q-notice-15', type: 'short', difficulty: 'hard', marks: 3, prompt: 'List three checks you would make on a finished notice and email pair.', answer: 'Check that the five facts are complete and identical in both documents; check that the notice has a box, third-person wording and no salutation; check that the email has a subject line, correct salutation, a clear action and a closing with the writer\'s name and post.', explanation: 'These three checks cover content, format and consistency, which are the usual marking points.', commonMistake: 'Checking spelling only.' },
  ],
};

// ------------------------------------------------------- shared passage for summary practice
const LIBRARY_PASSAGE = 'The school lost its library for six weeks after a water pipe burst above the reading room. Rather than wait for the repairs, the librarian, Mrs Rao, moved the collection into two unused classrooms. She sorted the books into four groups: reference, fiction, examination practice and magazines. Student volunteers carried the shelves and painted new labels on card. Because the temporary rooms were smaller, only forty students could sit at a time, so Mrs Rao introduced two lunchtime slots and a sign-up sheet. She also started a "book of the week" display at the entrance, changed every Monday by a different class. When the reading room reopened, the sign-up sheet and the display were kept, because both had increased the number of students who borrowed books.';

// --------------------------------------------------- Class IX vocabulary and summary
const vocabularySummary9 = {
  schemaVersion: 1,
  id: 'icse-9-eng-lang-vocabulary-summary',
  title: 'Vocabulary and Summary Writing',
  kind: 'comprehension',
  tagline: 'English Language · word meaning in context and a short, accurate summary',
  reviewStatus: 'draft',
  sourceNote: SOURCE_NOTE,
  overview: {
    intro: 'Two skills on Paper 1 depend on careful reading rather than memory. Vocabulary questions ask what a word means in the passage, not in a dictionary. Summary questions ask you to reduce a passage to its main points in your own words within a word limit.',
    facts: [
      { label: 'Vocabulary', value: 'Meaning must fit the sentence and the passage' },
      { label: 'Summary length', value: 'Follow the question; a common limit is about 50 words' },
      { label: 'Summary content', value: 'Main points only, in your own words' },
      { label: 'Method', value: 'Underline, group, then write one sentence per point' },
      { label: 'Review', value: 'Original draft; teacher review pending' },
    ],
  },
  learn: [
    {
      id: 'words-in-context',
      title: 'Words in context',
      blocks: [
        { type: 'paragraph', text: 'Many English words have more than one meaning. The passage decides which one. Read the whole sentence, then the sentence before and after it, and choose the meaning that fits the situation.' },
        { type: 'paragraph', text: 'Example: "The committee decided to table the proposal." Here table is a verb and means to postpone discussion, not a piece of furniture. Example: "Her tone was cool." Cool can mean slightly cold, calm, or unfriendly; only the surrounding sentences show which.' },
        { type: 'bullets', items: [
          'Replace the word with your suggested meaning and read the sentence again.',
          'Keep the same part of speech: a noun stays a noun, a verb stays a verb.',
          'Do not give a list of possible meanings. Choose one.',
          'For a phrase, explain the whole phrase rather than each word separately.',
        ] },
      ],
    },
    {
      id: 'how-to-summarise',
      title: 'How to summarise',
      blocks: [
        { type: 'paragraph', text: 'A summary states the main points of a passage briefly and in your own words. It does not comment, judge or add information. Marks usually reward the selected points and the accuracy of the rewriting, not length.' },
        { type: 'terms', items: [
          { term: 'Step 1 — Read for the whole', meaning: 'Read the passage once without writing. Ask what it is mainly about and what changes by the end.' },
          { term: 'Step 2 — Underline the points', meaning: 'Mark one sentence for each main step, cause, problem or result. Leave out examples, repeated ideas and descriptive detail.' },
          { term: 'Step 3 — Group and order', meaning: 'Put the underlined points in the order of the passage. Merge points that say the same thing.' },
          { term: 'Step 4 — Rewrite', meaning: 'Express each point in your own words in one short sentence. Join the sentences into a paragraph.' },
          { term: 'Step 5 — Check', meaning: 'Count the words, check that no fact changed and remove any opinion or example.' },
        ] },
        { type: 'callout', tone: 'warning', text: 'Copying whole sentences from the passage loses marks for language, even when the points are right. Change the structure, not the meaning.' },
      ],
    },
    {
      id: 'practice-passage',
      title: 'Practice passage',
      blocks: [
        { type: 'paragraph', text: LIBRARY_PASSAGE },
        { type: 'bullets', items: [
          'Find a word in the passage that means "people who offer to work without payment".',
          'Find a phrase that means "a list where people write their names to take a turn".',
          'Summarise in about 50 words what Mrs Rao did to keep the library working.',
        ] },
      ],
    },
  ],
  keyPoints: [
    'Choose the meaning that fits the sentence, not the first meaning you remember.',
    'Keep the part of speech of the word you explain.',
    'A summary gives main points only, in your own words.',
    'Leave out examples, repetition, description and personal opinion.',
    'Count the words and keep within the limit.',
    'Check that no fact changed when you rewrote the sentence.',
  ],
  examFocus: [
    'Vocabulary questions usually carry one mark each and expect a single clear meaning.',
    'Summary marks depend on the number of main points and on the quality of the rewriting.',
    'The word limit in the question is part of the task.',
    'Original draft; teacher review pending.',
  ],
  vocabulary: [
    { word: 'volunteer', meaning: 'a person who offers to do work without payment', context: 'Student volunteers carried the shelves.' },
    { word: 'temporary', meaning: 'lasting only for a short time', context: 'The books were kept in two temporary rooms.' },
    { word: 'reference', meaning: 'books used to look up facts rather than read from start to end', context: 'The reference books stayed on the lower shelves.' },
    { word: 'slot', meaning: 'a fixed period of time reserved for an activity', context: 'Two lunchtime slots were offered.' },
    { word: 'display', meaning: 'an arrangement of things put out for people to see', context: 'The book of the week display changed every Monday.' },
    { word: 'borrow', meaning: 'to take something for a time and return it later', context: 'More students borrowed books after the change.' },
  ],
  questions: [
    { id: 'cisce-9-eng-q-vocab-01', type: 'short', difficulty: 'easy', marks: 1, prompt: 'In the practice passage, which word means "people who offer to work without payment"?', answer: 'volunteers', explanation: 'The sentence "Student volunteers carried the shelves" shows students doing the work without payment.', commonMistake: 'Answering "students", which names the group but not the meaning asked.' },
    { id: 'cisce-9-eng-q-vocab-02', type: 'short', difficulty: 'easy', marks: 1, prompt: 'In the practice passage, which phrase means "a list where people write their names to take a turn"?', answer: 'sign-up sheet', explanation: 'The sheet was used so that only forty students sat at a time, which is exactly a turn-taking list.', commonMistake: 'Answering "display", which is a different arrangement.' },
    { id: 'cisce-9-eng-q-vocab-03', type: 'mcq', difficulty: 'medium', marks: 1, prompt: '"The committee decided to table the proposal." What does "table" mean here?', options: ['To place on a piece of furniture', 'To postpone discussion of it', 'To accept it at once', 'To write it down'], correctIndex: 1, answer: 'To postpone discussion of it', explanation: 'In committee usage table is a verb meaning to delay discussion. The furniture meaning does not fit the sentence.', commonMistake: 'Choosing the most familiar meaning of the word.' },
    { id: 'cisce-9-eng-q-vocab-04', type: 'mcq', difficulty: 'medium', marks: 1, prompt: '"Her tone was cool." Which meaning fits a passage about a disagreement?', options: ['Slightly cold in temperature', 'Calm and relaxed', 'Unfriendly and distant', 'Fashionable'], correctIndex: 2, answer: 'Unfriendly and distant', explanation: 'In a disagreement, cool describes manner rather than temperature, and the negative setting points to distance.', commonMistake: 'Choosing the physical meaning because it is the most common.' },
    { id: 'cisce-9-eng-q-vocab-05', type: 'short', difficulty: 'medium', marks: 1, prompt: 'Explain the phrase "a book of the week display" in your own words.', answer: 'A small exhibition that features one chosen book for a week so that students notice it.', explanation: 'The whole phrase is explained, including both the weekly choice and the showing of the book.', commonMistake: 'Explaining each word separately without giving the phrase meaning.' },
    { id: 'cisce-9-eng-q-vocab-06', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Which pair are synonyms?', options: ['temporary — permanent', 'borrow — lend', 'increase — rise', 'display — hide'], correctIndex: 2, answer: 'increase — rise', explanation: 'Increase and rise both mean to become greater. The other pairs are opposites or different actions.', commonMistake: 'Treating borrow and lend as synonyms; they describe opposite directions of the same action.' },
    { id: 'cisce-9-eng-q-vocab-07', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Give the antonym of "temporary" and use it in a sentence about the library.', answer: 'Permanent. Model sentence: The library moved back to its permanent reading room after the repairs.', explanation: 'Permanent means lasting, which is the opposite of temporary. The sentence must use it correctly.', commonMistake: 'Writing "temporarily" as an antonym, which is another form of the same word.' },
    { id: 'cisce-9-eng-q-vocab-08', type: 'long', difficulty: 'medium', marks: 4, prompt: 'Summarise in about 50 words what Mrs Rao did to keep the library working.', answer: 'Model answer: Mrs Rao moved the collection into two unused classrooms and sorted the books into four groups. Volunteers carried the shelves and labelled them. She allowed forty students at a time, using two lunchtime slots and a sign-up sheet, and began a weekly book display, which increased borrowing.', explanation: 'The summary keeps the main actions, drops the pipe and the painting detail, stays near 50 words and rewrites the passage.', commonMistake: 'Copying sentences from the passage or including the burst pipe as a main point.' },
    { id: 'cisce-9-eng-q-vocab-09', type: 'short', difficulty: 'medium', marks: 2, prompt: 'State two things a summary should leave out.', answer: 'Any two of: examples, descriptive detail, repeated ideas, the writer\'s opinion, direct speech and figures that do not change the main point.', explanation: 'A summary carries main points only. Examples and detail take space without adding a point.', commonMistake: 'Leaving out the main result instead of the examples.' },
    { id: 'cisce-9-eng-q-vocab-10', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Which sentence is the best summary opening for the practice passage?', options: ['A water pipe burst above the reading room.', 'When the library closed for repairs, the librarian kept it running in temporary rooms.', 'Mrs Rao is a very good librarian.', 'Student volunteers painted new labels on card.'], correctIndex: 1, answer: 'When the library closed for repairs, the librarian kept it running in temporary rooms.', explanation: 'It states the situation and the main action in one sentence, without detail.', commonMistake: 'Choosing the cause (the burst pipe) as the main point.' },
    { id: 'cisce-9-eng-q-vocab-11', type: 'short', difficulty: 'hard', marks: 3, prompt: 'Rewrite this sentence from the passage in your own words without changing the meaning: "Because the temporary rooms were smaller, only forty students could sit at a time, so Mrs Rao introduced two lunchtime slots and a sign-up sheet."', answer: 'The new rooms held only forty students, so she offered two lunch sittings and a list for taking turns.', explanation: 'The cause and result are kept, the wording is changed and no detail is added.', commonMistake: 'Keeping the same sentence structure and changing only one or two words.' },
    { id: 'cisce-9-eng-q-vocab-12', type: 'mcq', difficulty: 'hard', marks: 1, prompt: 'A summary is one word over the limit. What is the best action?', options: ['Leave it, one word does not matter', 'Remove a word without losing meaning', 'Add a sentence to explain the limit', 'Copy the question into the answer'], correctIndex: 1, answer: 'Remove a word without losing meaning', explanation: 'Word limits are part of the task, and small edits keep the meaning while meeting the limit.', commonMistake: 'Assuming that a small overrun is ignored.' },
    { id: 'cisce-9-eng-q-vocab-13', type: 'short', difficulty: 'hard', marks: 2, prompt: 'Why does a summary lose marks when whole sentences are copied?', answer: 'The task tests whether you can select points and express them in your own words, so copying shows neither selection nor rewriting.', explanation: 'Marks are given for the choice of points and for the language of the summary.', commonMistake: 'Believing that copied sentences are safer because they cannot be wrong.' },
    { id: 'cisce-9-eng-q-vocab-14', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Find a word in the practice passage that means "arranged in groups according to type" and explain how the passage uses it.', answer: 'Sorted. The passage uses it for dividing the books into reference, fiction, examination practice and magazines.', explanation: 'The meaning is drawn from what follows the word in the passage.', commonMistake: 'Giving a dictionary meaning that does not fit the passage.' },
    { id: 'cisce-9-eng-q-vocab-15', type: 'long', difficulty: 'hard', marks: 5, prompt: 'Write a summary of about 50 words of how the library changed, including the two changes that were kept after reopening.', answer: 'Model answer: During repairs, Mrs Rao moved the books to two classrooms, sorted them into four groups and used volunteers to shelve and label them. She limited sitting to forty students with lunchtime slots and a sign-up sheet, and started a weekly book display. The sign-up sheet and the display were kept because borrowing increased.', explanation: 'The summary keeps the actions, the two kept changes and their result, and stays close to the limit.', commonMistake: 'Writing a list of every action without the result.' },
  ],
};

// -------------------------------------------------- Class X vocabulary and summary
const vocabularySummary10 = {
  schemaVersion: 1,
  id: 'icse-10-eng-lang-vocabulary-summary',
  title: 'Vocabulary and Summary Writing',
  kind: 'comprehension',
  tagline: 'English Language · precise word choice and a controlled summary',
  reviewStatus: 'draft',
  sourceNote: SOURCE_NOTE,
  overview: {
    intro: 'Paper 1 tests vocabulary through the unseen passage and tests summary through the same passage. Both rewards come from close reading: an exact meaning in context and a short account that keeps the main points but not the wording.',
    facts: [
      { label: 'Vocabulary', value: 'One clear meaning that fits the sentence' },
      { label: 'Summary', value: 'Main points only, in your own words, within the limit' },
      { label: 'Typical limit', value: 'Follow the question; often about 50 words' },
      { label: 'Risk', value: 'Copying the passage or adding opinion' },
      { label: 'Review', value: 'Original draft; teacher review pending' },
    ],
  },
  learn: [
    {
      id: 'precision-in-context',
      title: 'Precision in context',
      blocks: [
        { type: 'paragraph', text: 'At Class X the vocabulary questions expect precision. A word such as "modest" can mean not large, not boastful, or not expensive, and only the passage decides. Use the grammar of the sentence as a clue: an adjective before a noun describes that noun, while a verb after a subject describes an action.' },
        { type: 'bullets', items: [
          'Read the sentence aloud with your meaning in place of the word.',
          'Check the word class and keep it in your answer.',
          'Explain a phrase as a whole, not word by word.',
          'Do not offer two meanings; the examiner cannot award both.',
          'For a figurative phrase, state what it suggests in this passage.',
        ] },
        { type: 'paragraph', text: 'Example: "The scheme was modest but effective." Here modest means small in scale, not humble in manner. The contrast with effective shows that the sentence is about size and results.' },
      ],
    },
    {
      id: 'summary-under-control',
      title: 'A summary under control',
      blocks: [
        { type: 'paragraph', text: 'Write the summary as one paragraph of short sentences in your own words. Each sentence should carry one main point. Keep the order of the passage, keep causes with their results, and do not comment on what you have read.' },
        { type: 'terms', items: [
          { term: 'Selection', meaning: 'Choose the points the question asks about. If it asks how a problem was solved, take the problem, the attempts and the result, not the scenery.' },
          { term: 'Compression', meaning: 'Merge points that repeat. "She asked the staff" and "she spoke to the teachers" are one point.' },
          { term: 'Rewriting', meaning: 'Change the grammar and vocabulary while keeping the facts. Use your own sentence shapes, not the passage\'s.' },
          { term: 'Control', meaning: 'Count the words, check the facts and remove any opinion, example or direct speech.' },
        ] },
        { type: 'callout', tone: 'warning', text: 'Do not begin with "The passage says that...". The summary should read as a piece of writing on its own.' },
      ],
    },
    {
      id: 'worked-summary',
      title: 'A worked summary',
      blocks: [
        { type: 'paragraph', text: LIBRARY_PASSAGE },
        { type: 'paragraph', text: 'Task: summarise in about 50 words the measures that kept the library working during the repairs.' },
        { type: 'paragraph', text: 'Model: The librarian moved the collection into two classrooms and sorted the books into four groups, with volunteers shelving and labelling them. She allowed forty students at a time through lunchtime slots and a sign-up sheet, and began a weekly display, which raised borrowing.' },
        { type: 'bullets', items: [
          'The model keeps five measures and their result.',
          'The burst pipe, the painting of labels and the Monday change are left out as detail.',
          'The sentences are original in structure, not copied.',
        ] },
      ],
    },
  ],
  keyPoints: [
    'Context decides meaning; test your answer by reading it in the sentence.',
    'Keep the word class of the word you explain.',
    'Select only the points the question asks for.',
    'Merge repeated points and keep causes with results.',
    'Rewrite in your own sentence shapes, not the passage\'s.',
    'Count the words and remove opinion, examples and direct speech.',
  ],
  examFocus: [
    'Vocabulary marks are lost by vague answers such as "good" or "bad".',
    'Summary marks depend on selected points, accuracy and language.',
    'Word limits are part of the task and are checked.',
    'Original draft; teacher review pending.',
  ],
  vocabulary: [
    { word: 'modest', meaning: 'small in size or scale', context: 'The scheme was modest but effective.' },
    { word: 'effective', meaning: 'producing the result that was wanted', context: 'The scheme was modest but effective.' },
    { word: 'compression', meaning: 'the act of making something shorter while keeping its main content', context: 'Compression is the central skill of a summary.' },
    { word: 'redundant', meaning: 'no longer needed because it repeats something else', context: 'Remove redundant sentences from the summary.' },
    { word: 'inference', meaning: 'a conclusion drawn from evidence rather than stated directly', context: 'The question asks for an inference about the librarian\'s method.' },
    { word: 'precise', meaning: 'exact and clear', context: 'A precise meaning fits the sentence exactly.' },
  ],
  questions: [
    { id: 'cisce-10-eng-q-vocab-01', type: 'mcq', difficulty: 'medium', marks: 1, prompt: '"The scheme was modest but effective." What does "modest" mean here?', options: ['Humble in manner', 'Small in scale', 'Inexpensive to buy', 'Carefully hidden'], correctIndex: 1, answer: 'Small in scale', explanation: 'The contrast with effective shows that the sentence compares the size of the scheme with its results.', commonMistake: 'Choosing the meaning about a person\'s manner, which does not fit a scheme.' },
    { id: 'cisce-10-eng-q-vocab-02', type: 'short', difficulty: 'easy', marks: 1, prompt: 'Explain the word "redundant" as it is used in the practice guidance.', answer: 'No longer needed because the same idea has already been stated.', explanation: 'The guidance asks the writer to remove sentences that repeat another sentence.', commonMistake: 'Explaining it as "unemployed", which is a different context.' },
    { id: 'cisce-10-eng-q-vocab-03', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Which answer best explains the phrase "a sign-up sheet"?', options: ['A sheet of paper used for drawing', 'A list on which people write their names to take a turn', 'A notice about the library rules', 'A record of books borrowed'], correctIndex: 1, answer: 'A list on which people write their names to take a turn', explanation: 'The passage says the sheet controlled how many students sat at a time, which is turn-taking.', commonMistake: 'Explaining each word separately instead of the phrase.' },
    { id: 'cisce-10-eng-q-vocab-04', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Give a synonym and an antonym for "increase" as it is used in the passage.', answer: 'Synonym: rise (or grow). Antonym: fall (or decrease).', explanation: 'The passage uses increase for the number of students borrowing books.', commonMistake: 'Giving another form of the same word, such as "increasing".' },
    { id: 'cisce-10-eng-q-vocab-05', type: 'mcq', difficulty: 'hard', marks: 1, prompt: 'In "She sorted the books into four groups", the word "sorted" is closest in meaning to:', options: ['repaired', 'classified', 'selected', 'covered'], correctIndex: 1, answer: 'classified', explanation: 'The passage names the four groups, so the books were arranged by type.', commonMistake: 'Choosing "selected", which means choosing some books rather than grouping all of them.' },
    { id: 'cisce-10-eng-q-vocab-06', type: 'long', difficulty: 'medium', marks: 4, prompt: 'Summarise in about 50 words the measures that kept the library working during the repairs.', answer: 'Model answer: The librarian moved the collection into two classrooms and sorted the books into four groups, with volunteers shelving and labelling them. She allowed forty students at a time through lunchtime slots and a sign-up sheet, and began a weekly display, which raised borrowing.', explanation: 'The summary keeps the measures, the limit and the result, and leaves out the burst pipe and other detail.', commonMistake: 'Including the cause of the closure as a main point.' },
    { id: 'cisce-10-eng-q-vocab-07', type: 'short', difficulty: 'medium', marks: 2, prompt: 'Name two features that show a summary is written in the writer\'s own words.', answer: 'Any two of: different sentence structure from the passage, different vocabulary, no copied phrases, a single paragraph built from short sentences.', explanation: 'Rewriting is visible in the grammar and vocabulary, not in the facts.', commonMistake: 'Changing one word in each copied sentence.' },
    { id: 'cisce-10-eng-q-vocab-08', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'A question asks you to summarise "the difficulties and how they were overcome". Which plan is best?', options: ['Describe the library and its books', 'List each difficulty with the measure that answered it', 'Explain why libraries are important', 'Copy the first and last paragraphs'], correctIndex: 1, answer: 'List each difficulty with the measure that answered it', explanation: 'The question names two elements, so the summary must pair them in order.', commonMistake: 'Writing only about the difficulties.' },
    { id: 'cisce-10-eng-q-vocab-09', type: 'short', difficulty: 'medium', marks: 3, prompt: 'Rewrite in your own words: "When the reading room reopened, the sign-up sheet and the display were kept, because both had increased the number of students who borrowed books."', answer: 'After the room reopened, the library retained the sign-up sheet and the weekly display since each had raised borrowing.', explanation: 'The cause and result are preserved and the grammatical structure is changed.', commonMistake: 'Keeping the clause order and changing only synonyms.' },
    { id: 'cisce-10-eng-q-vocab-10', type: 'short', difficulty: 'hard', marks: 3, prompt: 'What is an inference, and why is it needed in some comprehension answers?', answer: 'An inference is a conclusion drawn from evidence in the passage rather than a fact stated directly. It is needed when the question asks why a person acted or what a detail suggests.', explanation: 'Answers must still be supported by the passage, not by personal opinion.', commonMistake: 'Giving a personal opinion and calling it an inference.' },
    { id: 'cisce-10-eng-q-vocab-11', type: 'mcq', difficulty: 'hard', marks: 1, prompt: 'Which summary opening avoids a copied structure and an opinion?', options: ['In my opinion the librarian did a great job.', 'The passage says that the library was closed for six weeks.', 'To keep the library open during repairs, the librarian reorganised the collection and its routines.', 'A water pipe burst, which was very unfortunate.'], correctIndex: 2, answer: 'To keep the library open during repairs, the librarian reorganised the collection and its routines.', explanation: 'It states the problem and the main action, without opinion or the passage\'s own wording.', commonMistake: 'Choosing an opening that includes a judgement.' },
    { id: 'cisce-10-eng-q-vocab-12', type: 'short', difficulty: 'hard', marks: 2, prompt: 'Why should examples usually be left out of a summary?', answer: 'They support a point that is already stated, so they take space and words without adding a new main point.', explanation: 'A summary rewards main points, not illustration.', commonMistake: 'Leaving out the point and keeping the example.' },
    { id: 'cisce-10-eng-q-vocab-13', type: 'long', difficulty: 'hard', marks: 5, prompt: 'Write a summary of about 50 words of how the library changed, including the two changes that were kept after reopening.', answer: 'Model answer: During repairs the librarian moved the books to two classrooms, sorted them into four groups and used volunteers to shelve and label them. She limited seating to forty students through lunchtime slots and a sign-up sheet, and started a weekly book display. The sheet and the display were kept because borrowing increased.', explanation: 'The summary keeps the actions, the two retained changes and the result, and stays near the limit.', commonMistake: 'Listing every action without the outcome.' },
    { id: 'cisce-10-eng-q-vocab-14', type: 'mcq', difficulty: 'medium', marks: 1, prompt: 'Which word from the passage is closest in meaning to "a fixed period reserved for an activity"?', options: ['slot', 'sheet', 'display', 'group'], correctIndex: 0, answer: 'slot', explanation: 'The passage uses lunchtime slots for the times when students could sit in the temporary library.', commonMistake: 'Choosing "sheet", which is the list rather than the time.' },
    { id: 'cisce-10-eng-q-vocab-15', type: 'short', difficulty: 'hard', marks: 3, prompt: 'State three checks to make on a finished summary before you write it on the answer sheet.', answer: 'Check the word count; check that every selected point is a main point and no fact has changed; check that the wording and sentence structure are your own and that no opinion has been added.', explanation: 'These checks cover the usual marking criteria of selection, accuracy, rewriting and length.', commonMistake: 'Checking spelling only.' },
  ],
};

write('class-9/english/language/notice-email/notice-and-email-writing.json', noticeEmail9);
write('class-9/english/language/comprehension/vocabulary-and-summary.json', vocabularySummary9);
write('class-10/english/language/comprehension/vocabulary-and-summary.json', vocabularySummary10);
