#!/usr/bin/env node
// One-off authoring script: adds learning outcomes to every ICSE English chapter.
// The outcomes are chapter-specific and stay in draft with the rest of the content.
import fs from 'node:fs';
import path from 'node:path';

const BASE = path.join(process.cwd(), 'src/app/data/boardprep/content/icse');
const OUTCOMES = {
  'class-9/tenses': [
    'Choose the correct tense for a given time and aspect.',
    'Use the present perfect and past perfect correctly in sentences.',
    'Avoid common tense errors such as shifting tense without a reason.',
    'Rewrite a short passage in a different tense without changing its meaning.',
  ],
  'class-9/subject-verb-agreement': [
    'Match the verb to the true subject in a sentence.',
    'Handle tricky subjects such as neither, each and collective nouns.',
    'Correct agreement errors in a short passage.',
    'Explain why an agreement choice is right in an examination answer.',
  ],
  'class-9/active-and-passive-voice': [
    'Change sentences between the active and passive voice across tenses.',
    'Keep the meaning and tense unchanged when you change the voice.',
    'Decide when the passive voice suits the purpose of a sentence.',
    'Avoid common passive errors such as a missing auxiliary verb.',
  ],
  'class-9/direct-and-indirect-speech': [
    'Report statements, questions, commands and requests accurately.',
    'Make the correct tense, pronoun and time-word changes.',
    'Punctuate direct speech correctly.',
    'Convert a short dialogue into reported speech.',
  ],
  'class-9/prepositions': [
    'Use at, on and in correctly for time and place.',
    'Recall fixed word-preposition pairs such as depend on and fond of.',
    'Recognise verbs that take no preposition, such as discuss and reach.',
    'Correct preposition errors in a short passage.',
  ],
  'class-9/essay-writing': [
    'Identify the mode a composition topic asks for.',
    'Plan a composition with a central idea and ordered points.',
    'Write a complete composition within a word limit.',
    'Edit your own writing for relevance, organisation and accuracy.',
  ],
  'class-9/letter-writing': [
    'Choose the correct layout for a formal or friendly letter.',
    'Match tone and vocabulary to the reader and purpose.',
    'Include every content point the question gives.',
    'Check the salutation, subscription and paragraphing before submission.',
  ],
  'class-9/comprehension-skills': [
    'Answer comprehension questions in your own words where the question asks.',
    'Support answers with evidence from the passage.',
    'Explain word meaning from context.',
    'Select main points and write a summary within a word limit.',
  ],
  'class-9/notice-and-email-writing': [
    'Write a notice in the correct format and about 50 words.',
    'Write an email with a subject line, salutation and closing action.',
    'Keep the facts identical in a paired notice and email.',
    'Adjust tone for readers inside and outside the school.',
  ],
  'class-9/vocabulary-and-summary-writing': [
    'Explain a word or phrase as it is used in a passage.',
    'Keep the word class of the word you explain.',
    'Select main points and leave out examples and opinion.',
    'Write a summary in your own words within the word limit.',
  ],
  'class-9/integrated-paper-1-mock': [
    'Attempt all five Paper 1 task areas in one sitting.',
    'Keep the notice and email facts consistent.',
    'Answer comprehension questions with evidence and a summary.',
    'Apply functional grammar rules accurately under time pressure.',
  ],
  'class-9/julius-caesar-acts-1-2': [
    'Explain the political situation in Rome at the opening of the play.',
    'Analyse how Cassius persuades Brutus to join the conspiracy.',
    'Describe Brutus and Cassius as characters, with evidence from Acts I and II.',
    'Comment on Shakespeare\'s use of rhetoric, imagery and dramatic irony in these acts.',
  ],
  'class-9/bonku-babus-friend': [
    'Retell the main events of the story in order.',
    'Explain how Bonku Babu changes from the start to the end.',
    'Comment on Satyajit Ray\'s use of humour and the visitor from space.',
    'Answer extract-based questions with close reference to the text.',
  ],
  'class-9/oliver-asks-for-more': [
    'Describe the conditions in the workhouse and the boys\' hunger.',
    'Explain why Oliver\'s request shocks the authorities.',
    'Comment on Dickens\'s satire and his use of description.',
    'Answer questions on character, setting and theme with textual support.',
  ],
  'class-9/the-model-millionaire': [
    'Retell the story\'s main events, including the misunderstanding about the model.',
    'Explain how Wilde contrasts appearance with generosity.',
    'Comment on the story\'s irony and its ending.',
    'Answer questions on character and theme with evidence from the text.',
  ],
  'class-9/the-home-coming': [
    'Explain why Phatik runs away and what he hopes to find.',
    'Describe the difference between Phatik\'s home and his uncle\'s house.',
    'Comment on Tagore\'s treatment of childhood, belonging and loss.',
    'Answer extract and essay questions with textual support.',
  ],
  'class-9/the-boy-who-broke-the-bank': [
    'Trace how a small rumour grows into a bank run.',
    'Explain how Ruskin Bond uses humour and small-town characters.',
    'Comment on the theme of rumour and public panic.',
    'Answer questions on cause, effect and character with evidence.',
  ],
  'class-9/the-night-mail': [
    'Describe the journey of the night mail as the poem presents it.',
    'Explain how Auden uses rhythm and sound to suggest movement.',
    'Comment on the poem\'s view of ordinary work and communication.',
    'Quote and explain lines that create the poem\'s atmosphere.',
  ],
  'class-9/skimbleshanks-the-railway-cat': [
    'Describe Skimbleshanks\'s role on the night train.',
    'Explain how Eliot uses rhythm, repetition and comic detail.',
    'Comment on the poem\'s tone and its portrait of order and routine.',
    'Answer questions on sound devices with lines from the poem.',
  ],
  'class-9/i-remember-i-remember': [
    'Describe the childhood scenes the speaker remembers.',
    'Explain the change in tone between the poem\'s opening and its close.',
    'Comment on Hood\'s use of imagery and contrast.',
    'Answer questions on theme and feeling with textual evidence.',
  ],
  'class-9/a-doctors-journal-entry-for-august-6-1945': [
    'Describe what the doctor sees in the aftermath of the Hiroshima bombing.',
    'Explain how the poem uses a clinical voice to control strong feeling.',
    'Comment on the poem\'s images of injury, silence and responsibility.',
    'Write about the poem\'s message with close reference to its details.',
  ],
  'class-9/a-work-of-artifice': [
    'Explain the extended image of the bonsai tree.',
    'Comment on how the poem presents limits placed on a girl\'s growth.',
    'Identify the poem\'s irony and its tone of controlled anger.',
    'Answer questions on theme and image with quoted evidence.',
  ],
  'class-10/composition-writing': [
    'Choose the mode that fits a composition topic.',
    'Plan and write a composition of about 300–350 words.',
    'Organise paragraphs so that each carries one idea.',
    'Edit for relevance, vocabulary, grammar and punctuation.',
  ],
  'class-10/letter-writing': [
    'Use the correct layout for formal and friendly letters.',
    'Sustain a suitable tone for the chosen reader.',
    'Cover every content point in the question.',
    'Check format, accuracy and completeness before submission.',
  ],
  'class-10/notice-and-email-writing': [
    'Write a notice in the correct format and about 50 words.',
    'Write a consistent email with a subject line and clear action.',
    'Keep all facts identical across the two documents.',
    'Adapt the wording for readers inside and outside the school.',
  ],
  'class-10/comprehension-skills': [
    'Answer unseen-prose questions in your own words where required.',
    'Support answers with evidence from the passage.',
    'Explain vocabulary and inference from context.',
    'Write a summary of selected main points within the word limit.',
  ],
  'class-10/functional-grammar-and-usage': [
    'Apply rules of agreement, tense and prepositions accurately.',
    'Join sentences so that the relationship between ideas is clear.',
    'Change voice and speech forms without changing meaning.',
    'Correct errors in a short passage and explain the correction.',
  ],
  'class-10/vocabulary-and-summary-writing': [
    'Explain a word or phrase precisely as the passage uses it.',
    'Select only the main points a summary question asks for.',
    'Rewrite selected points in your own sentence structures.',
    'Control the word limit and remove opinion and example.',
  ],
  'class-10/integrated-paper-1-mock': [
    'Attempt all five Paper 1 task areas in one sitting.',
    'Keep the notice and email facts consistent.',
    'Answer comprehension questions with evidence and a summary.',
    'Apply functional grammar rules accurately under time pressure.',
  ],
  'class-10/julius-caesar-acts-3-5': [
    'Explain how the assassination and its aftermath unfold in Acts III to V.',
    'Analyse Brutus\'s and Antony\'s speeches and their effect on the crowd.',
    'Describe the causes of the tragedy and the role of fate and character.',
    'Answer extract and essay questions with close textual reference.',
  ],
  'class-10/with-the-photographer': [
    'Retell the narrator\'s visit to the photographer.',
    'Explain how Leacock satirises vanity and photographic retouching.',
    'Comment on the story\'s comic exaggeration and its ending.',
    'Answer questions on humour and theme with evidence.',
  ],
  'class-10/the-elevator': [
    'Trace how suspense is built in the story.',
    'Explain Martin\'s fear and his relationship with his father.',
    'Comment on the significance of the open ending.',
    'Answer questions on setting and character with textual support.',
  ],
  'class-10/the-girl-who-can': [
    'Explain Adjoa\'s relationship with her grandmother and mother.',
    'Comment on how the story treats gender expectations.',
    'Describe how Adjoa\'s voice and confidence develop.',
    'Answer questions on character and theme with evidence.',
  ],
  'class-10/the-pedestrian': [
    'Describe the city and its people as Bradbury presents them.',
    'Explain how Leonard Mead is treated by the automated police car.',
    'Comment on the story\'s warning about technology and conformity.',
    'Answer questions on setting and theme with textual support.',
  ],
  'class-10/the-last-lesson': [
    'Explain the change in the classroom and the village.',
    'Describe Franz\'s change of attitude towards his language.',
    'Comment on Daudet\'s treatment of identity and loss.',
    'Answer extract questions with close reference to the text.',
  ],
  'class-10/haunted-houses': [
    'Explain the poem\'s idea that houses hold the memory of their people.',
    'Comment on Longfellow\'s use of contrast between fear and memory.',
    'Identify the images that carry the poem\'s meaning.',
    'Answer questions on theme and tone with quoted evidence.',
  ],
  'class-10/the-glove-and-the-lions': [
    'Retell the story the poem tells, including the lady\'s test.',
    'Explain the contrast between courage and vanity.',
    'Comment on Leigh Hunt\'s use of narrative and dialogue in verse.',
    'Answer questions on character and theme with textual support.',
  ],
  'class-10/when-great-trees-fall': [
    'Explain the comparison between great trees and great people.',
    'Describe how the poem moves from shock to lasting grief.',
    'Comment on Angelou\'s imagery and use of the natural world.',
    'Answer questions on theme and feeling with quoted lines.',
  ],
  'class-10/a-considerable-speck': [
    'Explain the poet\'s changing attitude to the tiny creature.',
    'Comment on how the poem makes a small event significant.',
    'Identify Frost\'s use of tone, imagery and understatement.',
    'Answer questions on theme and detail with textual evidence.',
  ],
  'class-10/the-power-of-music': [
    'Retell the comic events of the poem.',
    'Explain how sound and exaggeration create humour.',
    'Comment on what the poem suggests about music and its listeners.',
    'Answer questions on tone and comic technique with quoted lines.',
  ],
};

let updated = 0;
for (const classSlug of ['class-9', 'class-10']) {
  const subjectPath = path.join(BASE, classSlug, 'english', 'subject.json');
  const subject = JSON.parse(fs.readFileSync(subjectPath, 'utf8'));
  for (const section of subject.sections) {
    for (const group of section.groups) {
      for (const chapter of group.chapters) {
        const outcomes = OUTCOMES[`${classSlug}/${chapter.slug}`];
        if (!outcomes) throw new Error(`No learning outcomes defined for ${classSlug}/${chapter.slug}`);
        const filePath = path.join(BASE, classSlug, 'english', chapter.file);
        const lesson = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        lesson.learningOutcomes = outcomes;
        fs.writeFileSync(filePath, JSON.stringify(lesson, null, 2) + '\n');
        updated += 1;
      }
    }
  }
}
console.log(`added learning outcomes to ${updated} ICSE English chapters`);
